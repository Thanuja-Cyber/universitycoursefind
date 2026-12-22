"""Read only public UGC admissions material. No visitor parameters are forwarded."""
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime,timezone
from html.parser import HTMLParser
from http.server import BaseHTTPRequestHandler
from urllib.parse import urljoin,urlsplit
from urllib.request import build_opener,HTTPRedirectHandler,Request
import re,json,time,hashlib,threading
pdf_lock=threading.Lock()
from lib.parse import extract,check,handbook_year
BASE='https://www.ugc.ac.lk/'
FOLDER=BASE+'downloads/admissions/'
def book(y):return FOLDER+f'Handbook_{y}_{(y+1)%100:02d}/student_handbook_english.pdf'
def cutoff(y):return FOLDER+f'cutoff_{y+1}/COP_{y}_{y+1}-ENGLISH_Final.pdf'
def safe(url):
    u=urlsplit(url)
    return u.scheme=='https' and u.netloc in ('ugc.ac.lk','www.ugc.ac.lk') and u.path.startswith(('/index.php','/downloads/admissions/','/handbook/')) or url in (BASE,'https://ugc.ac.lk/')
class Redirect(HTTPRedirectHandler):
    def redirect_request(self,req,fp,code,msg,headers,newurl):
        check(safe(newurl),'unexpected redirect')
        return super().redirect_request(req,fp,code,msg,headers,newurl)
def fetch(url):
    check(safe(url),'unexpected host')
    with build_opener(Redirect()).open(Request(url,headers={'User-Agent':'UniFind/1.0 (UGC admissions reader)'}),timeout=8) as r:
        limit=(40 if '.pdf' in url.lower() else 2)*1024**2
        data=r.read(limit+1)
        check(len(data)<=limit,'response too large')
        return data
class Links(HTMLParser):
    def __init__(self):
        super().__init__();self.links=[]
    def handle_starttag(self,tag,attrs):
        if tag!='a':return
        a=dict(attrs); url=urljoin(BASE,a.get('href') or '').replace('http://','https://',1)
        if safe(url):self.links.append((url,a.get('title') or ''))
def links(url):
    p=Links();p.feed(fetch(url).decode('utf8','replace'));return p.links
def discover(kind,home):
    handbook=kind=='book'
    pattern=r'handbook.*english.*\.pdf' if handbook else r'(?:cutoff|cop_).*english.*\.pdf'
    section=r'admissions? handbooks?' if handbook else r'min\.?\s*z[- ]score'
    section_urls=[u for u,t in home if re.search(section,t,re.I)]
    items=home[:]
    if not section_urls:
        article='1801&Itemid=258' if handbook else '2021&Itemid=163'
        section_urls=[BASE+'index.php?option=com_content&view=article&id='+article+'&lang=en']
    if section_urls:
        try:items+=links(section_urls[0].replace('https://ugc.ac.lk/',BASE))
        except Exception as e:print(kind,'section unavailable',type(e).__name__)
    choices=[u for u,t in items if re.search(pattern,u,re.I) and 'special' not in u.lower()]
    year=datetime.now(timezone.utc).year
    build=book if handbook else cutoff
    def rank(u):
        yrs=re.findall(r'20\d\d',urlsplit(u).path)
        return max(map(int,yrs),default=0)
    urls=sorted(set(choices),key=rank,reverse=True)
    # Probe predictable annual URLs if the UGC menu is temporarily unavailable.
    return list(dict.fromkeys(urls[:1]+[build(v) for v in range(year,max(2024,year-3),-1)]))
BUNDLED={'book':'8b9cc7b24ed2a10ed19c22a1e12d0a9336c0db15f1623ea2aca35334e005c93d','cut':'e1914bfbd287774c7879b7758eff9349c7a4ea40df4ca2ae9db92ac605e88ba0'}
def read(kind,home):
    isbook=kind=='book'
    urls=discover(kind,home)
    failed=False
    for url in urls:
        try:
            data=fetch(url)
            check(data.startswith(b'%PDF-'),'expected PDF')
            if hashlib.sha256(data).hexdigest()==BUNDLED[kind]:
                return {'failed':failed,'url':url,'year':2025,'table':2024 if isbook else 2025,'courses':None}
            with pdf_lock:
                try:
                    by,y,courses=extract(data,isbook)
                except ValueError:
                    if not isbook: raise
                    # A new edition can omit the appendix. Keep its verified link independently.
                    by=handbook_year(data)
                    y,courses=0,None
            year=by if isbook else y
            check(year and 2025<=year<=datetime.now(timezone.utc).year+1 and y<=year,'unexpected year')
            return {'failed':failed,'url':url,'year':year,'table':y,'courses':courses}
        except Exception as e:
            if getattr(e,'code',0)!=404:failed=True
            print(kind,url,type(e).__name__,str(e)[:120])
    return None
def refresh():
    try:home=links(BASE)
    except Exception:home=[]
    with ThreadPoolExecutor(max_workers=2) as pool:
        b,c=pool.map(lambda kind:read(kind,home),['book','cut'])
    out={'checked':datetime.now(timezone.utc).isoformat(),'complete':bool(b and c and not b.get('failed') and not c.get('failed'))}
    if b:out.update(bookYear=b['year'],book=b['url'])
    tables=[t for t in [c,b] if t and t['table']>=2025]
    if tables:
        t=max(tables,key=lambda x:x['table'])
        out.update(year=t['table'],source=t['url'],courses=t['courses'])
    return out
cache=None
cache_lock=threading.Lock()
class handler(BaseHTTPRequestHandler):
    def do_GET(self):
        global cache
        with cache_lock:
            if cache is None or time.monotonic()-cache[0]>890:
                cache=(time.monotonic(),refresh())
        payload=json.dumps(cache[1],separators=(',',':')).encode()
        self.send_response(200)
        self.send_header('Content-Type','application/json; charset=utf-8')
        self.send_header('Cache-Control','public, max-age=0, must-revalidate')
        self.send_header('Vercel-CDN-Cache-Control','public, s-maxage=900')
        self.send_header('Content-Length',str(len(payload)))
        self.end_headers();self.wfile.write(payload)
