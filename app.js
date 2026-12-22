const el=s=>document.querySelector(s),form=el('form'),stream=el('#stream'),district=el('#district'),score=el('#score'),find=el('.find'),results=el('#results'),initial=results.innerHTML;
[...districts].sort().forEach(d=>district.add(new Option(d,d)));
const numeric=s=>/^-?(?:\d+|\d*\.\d+)$/.test(s)&&Number.isFinite(Number(s));
const picks=[1,2,3].map(i=>{
 const label=document.createElement('label');
 label.innerHTML='<span class="drop"><select required aria-label="Subject '+i+'" id="subject'+i+'"></select></span>';
 el('.choices').append(label);
 return label.querySelector('select');
});
let last='',shown=null;
const selection=()=>picks.map(p=>p.value);
function populate(s){
 shown=s;
 el('#subjects').hidden=!s;
 picks.forEach((p,i)=>{
  p.disabled=!s;
  const keys=s?words(options[s]).sort((a,b)=>names[a].localeCompare(names[b])):[];
  p.replaceChildren(new Option('Subject '+(i+1),''),...keys.map(k=>new Option(names[k],k)));
 });
}
function validate(){
 if(shown!==stream.value)populate(stream.value);
 const a=selection();
 picks.forEach(p=>Array.from(p.options).forEach(o=>o.disabled=!!o.value&&o.value!==p.value&&a.includes(o.value)));
 const issue=problem(stream.value,a);
 el('#hint').textContent=a.every(Boolean)?issue:stream.value==='T'?'Select ET or BST, Science for Technology and one other subject.':'Select your three A/L subjects in any order.';
 el('#hint').style.color=a.every(Boolean)&&issue?'#a33c51':'';
 const invalid=!/^-?\d*\.?\d*$/.test(score.value);
 if(invalid)score.value=last;
 last=score.value;
 el('#msg').textContent=invalid?'Use numbers only, e.g. 1.8500.':'';
 find.disabled=!!issue||!stream.value||!district.value||!numeric(last);
 if(!results.querySelector('.empty'))results.innerHTML=initial;
}
form.oninput=validate;
form.onchange=validate;
window.onpageshow=validate;
validate();
function matches(s,d,z,a){
 return courses.filter(c=>c[4][d]!=null&&c[4][d]<=z&&subjectMatch(c,s,a)).sort((a,b)=>b[4][d]-a[4][d]);
}
function group(title,items,d){
 if(!items.length)return '';
 return '<h3 class="group">'+title+' ('+items.length+')</h3><div class="grid">'+items.map(([name,uni,s,test,v])=>{
  const info=[note(courseId[name]),test?'Aptitude or practical test':''].filter(Boolean).join(' · ');
  const delta=(+score.value-v[d]).toFixed(4);
  const margin=Number(delta)===0?'At cut-off':'+'+delta+' above';
  return '<article><div class="university">'+badge(uni)+'<span>'+escapeHTML(uni)+'</span></div><h3>'+escapeHTML(name)+'</h3>'+(info?'<small>'+info+'</small>':'')+'<div class="metrics"><span>Min. Z-score <strong>'+v[d].toFixed(4)+'</strong></span><span>'+margin+'</span></div></article>';
 }).join('')+'</div>';
}
form.onsubmit=e=>{
 e.preventDefault();validate();if(find.disabled)return;
 const a=selection(),d=districts.indexOf(district.value),list=matches(stream.value,d,+score.value,a);
 const common=c=>shared.has(courseId[c[0]]);
 results.innerHTML='<div class="head"><h2>'+list.length+' course '+(list.length===1?'match':'matches')+'</h2><button class="link" type="button">Reset</button></div>'+
 '<small>'+stream.selectedOptions[0].text+' · '+district.value+' · Z-score '+score.value+' · '+labelYear(active)+'</small>'+
 '<p>'+a.map(k=>escapeHTML(names[k])).join(' · ')+'</p>'+
 (list.length?'<p>These options match your subjects and cut-off. Check grades, language, O/L requirements and tests in the <a href="'+escapeHTML(el('.links a').href)+'" target="_blank" rel="noopener">UGC handbook</a>.</p>':'<p>No matching course has a published cut-off at or below this score. NQC entries are excluded.</p>')+
 '<small>Subject rules use the 2025/26 handbook. Admission is not guaranteed.</small>'+
 group('Your stream and subjects',list.filter(c=>!common(c)),d)+group('Common courses · Any three subjects',list.filter(common),d);
 results.querySelector('button').onclick=()=>{form.reset();validate();stream.focus()};
 if(results.getBoundingClientRect().top>innerHeight*.6)results.scrollIntoView({block:'start'});
};
