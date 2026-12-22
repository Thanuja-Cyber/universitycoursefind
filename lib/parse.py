"""Read the UGC landscape matrix, including its rotated handbook layout."""
import json,re
from pathlib import Path
import pymupdf as pdf
districts,catalog=json.loads(Path(__file__).with_name('catalog.json').read_text())
def key(s):
    return re.sub('[^a-z0-9]','',s.lower().replace('&','and').replace('university of jayewardenepura','university of sri jayewardenepura'))
known={key(n+u):(n,u,s) for n,u,s,_ in catalog}
def check(ok,msg):
    if not ok: raise ValueError(msg)
def matrix(page):
    lines=[]
    for b in page.get_text('dict',flags=pdf.TEXTFLAGS_DICT & ~pdf.TEXT_PRESERVE_IMAGES)['blocks']:
        for l in b.get('lines',[]):
            t=' '.join(''.join(s['text'] for s in l['spans']).split())
            if t: lines.append((t,l['dir'],l['bbox']))
    turns=next((v[1]<-.9 for t,v,_ in lines if t=='COLOMBO'),False)
    def coords(box):
        a,b,c,d=box
        return (-(b+d)/2,(a+c)/2) if turns else ((a+c)/2,(b+d)/2)
    rows={};labels=[];values=[]
    for t,(dx,dy),box in lines:
        x,y=coords(box)
        if (dx<-.9 if turns else dy<-.9):labels.append((x,t))
        elif t.title() in districts:rows[t.title()]=y
        elif re.fullmatch(r'NQC|-?\d\.\d{4}',t):values.append((x,y,t))
    check(len(rows)==25,'districts')
    gap=min(b-a for a,b in zip(sorted(rows.values()),sorted(rows.values())[1:]))
    grid=[sorted((x,t) for x,y,t in values if abs(y-rows[d])<gap*.46) for d in districts]
    cols=[x for x,t in grid[0]]
    check(1<=len(cols)<=40 and all(len(row)==len(cols) for row in grid),('row sizes',page.number,[len(r) for r in grid]))
    pitch=min((b-a for a,b in zip(cols,cols[1:])),default=35)
    check(pitch>12 and all(abs(x-cols[i])<pitch*.32 for row in grid for i,(x,t) in enumerate(row)),'alignment')
    result=[]
    for i,x in enumerate(cols):
        text=' '.join(t for a,t in labels if abs(a-x)<pitch*.5 and not re.fullmatch(r'\d{3}[A-Z]',t))
        clean=re.sub(r'\s+',' ',re.sub('[*#]','',text)).strip()
        hit=known.get(key(clean))
        if not hit:
            m=re.fullmatch(r'(.+?)\s*\(([^()]+)\)',clean)
            check(m and len(clean)<350,('header',page.number,i,text))
            hit=(m[1].strip().title(),m[2],'')
        scores=[None if r[i][1]=='NQC' else float(r[i][1]) for r in grid]
        result.append([*hit,'#' in text,scores])
    return result
def extract(data,book=False):
    with pdf.open(stream=data,filetype='pdf') as doc:
        check(1<=len(doc)<=450,'page limit')
        years=set();courses=[];bookyear=None
        for p in doc:
            text=' '.join(p.get_text().split())
            if book and p.number<12:
                m=re.search(r'ACADEMIC YEAR\s*[:\-]?\s*(20\d\d)\s*[/–-]\s*(20\d\d)',text,re.I)
                if m and int(m[2])==int(m[1])+1:bookyear=int(m[1])
            if 'KURUNEGALA' not in text or 'COLOMBO' not in text:continue
            m=re.search(r'UNIVERSITY ADMISSION\s*[-–]\s*ACADEMIC YEAR\s*(20\d\d)\s*/\s*(20\d\d)',text,re.I)
            if not m:
                check('NQC' not in text,'missing year')
                continue
            check(int(m[2])==int(m[1])+1,'year')
            years.add(int(m[1]))
            courses.extend(matrix(p))
        check(len(years)==1 and len(courses)>=250,'incomplete matrix')
        check(len({key(n+u) for n,u,*_ in courses})==len(courses),'duplicates')
        check(sum(bool(c[2]) for c in courses)>=240,'unrecognized layout')
        return bookyear,years.pop(),courses

def handbook_year(data):
    with pdf.open(stream=data,filetype='pdf') as doc:
        check(50<=len(doc)<=450,'handbook page limit')
        intro=' '.join(' '.join(doc[i].get_text().split()) for i in range(12)).upper()
        check('UNIVERSITY GRANTS COMMISSION' in intro and 'ADMISSION' in intro,'unknown publication')
        match=re.search(r'ACADEMIC YEAR\s*[:\-]?\s*(20\d\d)\s*[/–-]\s*(20\d\d)',intro)
        check(match and int(match[2])==int(match[1])+1,'handbook year')
        return int(match[1])
