const years=el('#year'), statusText=el('#sync');
const labelYear=y=>y+'/'+String(y+1).slice(-2);
const escapeHTML=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sets=new Map([[2024,{courses:previous,source:'https://www.ugc.ac.lk/downloads/admissions/cutoff_2025/COP_2024_2025-ENGLISH_Final.pdf'}],[2025,{courses:current,source:el('footer a').href}]]);
let active=2025,bookYear=2025,manual=false;
function choose(y){
 const item=sets.get(y);
 active=y; courses=item.courses;
 years.replaceChildren(...[...sets.keys()].sort((a,b)=>b-a).map(k=>new Option(labelYear(k),k,false,k===y)));
 el('#cycle').textContent=labelYear(y)+' cut-offs';
 el('footer a').href=item.source;
 if(results.querySelector('article,button')&&!find.disabled)form.requestSubmit();
}
years.onchange=()=>{manual=true;choose(Number(years.value))};
choose(active);
const validURL=s=>typeof s==='string'&&/^https:\/\/(www\.)?ugc\.ac\.lk\/downloads\/admissions\/[^?#]*\.pdf(?:\?.*)?$/i.test(s);
const goodYear=y=>Number.isInteger(y)&&y>=2025&&y<=new Date().getFullYear()+1;
function applyUpdate(data){
 if(goodYear(data.bookYear)&&data.bookYear>=bookYear&&validURL(data.book)){
   bookYear=data.bookYear;el('.links a').href=data.book;
   el('#bookTitle').textContent='Handbook '+labelYear(bookYear);
 }
 if(goodYear(data.year)&&validURL(data.source)&&data.courses){
   const a=data.courses;
   if(!Array.isArray(a)||a.length<250||!a.every(r=>Array.isArray(r)&&r.length===5&&r.slice(0,3).every(x=>typeof x==='string')&&/^[MBCTA]*$/.test(r[2])&&typeof r[3]==='boolean'&&Array.isArray(r[4])&&r[4].length===25&&r[4].every(x=>x===null||Number.isFinite(x))))throw Error('Incomplete update');
   sets.set(data.year,{courses:a,source:data.source});
   if(!manual&&data.year>=active)choose(data.year);else choose(active);
 }
}
const savedKey='unifind.ugc.v2';
let saved={};
try{saved=JSON.parse(localStorage.getItem(savedKey)||'{}');applyUpdate(saved)}catch{saved={}}
let busy=false;
async function sync(){
 if(busy||document.hidden)return;
 busy=true;
 try{
   const response=await fetch('/api/updates',{signal:AbortSignal.timeout(58000)});
   if(!response.ok)throw Error();
   const data=await response.json();
   if(!Number.isFinite(Date.parse(data.checked)))throw Error();
   applyUpdate(data);
   if(data.bookYear===bookYear)saved={...saved,bookYear,book:data.book};
   if(data.courses&&data.year>=Math.max(...sets.keys()))saved={...saved,year:data.year,source:data.source,courses:data.courses};
   try{localStorage.setItem(savedKey,JSON.stringify(saved))}catch{}
   const latest=Math.max(...sets.keys());
   statusText.textContent=(!data.complete?'Partial update · ': 'UGC checked · ')+new Date(data.checked).toLocaleString('en-GB',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Colombo'})+' SL'+(bookYear>latest?' · Latest cut-offs '+labelYear(latest):'');
 }catch{statusText.textContent='UGC check unavailable · Using saved data'}
 finally{busy=false}
}
sync();
setInterval(sync,900000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
