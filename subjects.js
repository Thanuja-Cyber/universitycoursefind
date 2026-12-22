// UGC 2025/26 handbook §2.2. Identifiers refer to names in the bundled catalog, never PDF column order.
const names={
 ict:'ICT (Information & Communication Technology)',media:'Communication & Media Studies',om:'Oriental Music',cmu:'Carnatic Music',wm:'Western Music',art:'Art',ds:'Dancing (Sinhala)',db:'Dancing (Bharatha)',dram:'Drama & Theatre (Sinhala)',drt:'Drama & Theatre (Tamil)',dre:'Drama & Theatre (English)',
 eco:'Economics',geo:'Geography',his:'History',home:'Home Economics',ag:'Agricultural Science',math:'Mathematics',cm:'Combined Mathematics',hm:'Higher Mathematics',acc:'Accounting',stat:'Business Statistics',biz:'Business Studies',pol:'Political Science',logic:'Logic & Scientific Method',phy:'Physics',chem:'Chemistry',bio:'Biology',et:'Engineering Technology',bst:'Biosystems Technology',sft:'Science for Technology',
 civil:'Civil Technology',elec:'Electrical, Electronic & Information Technology',agro:'Agro Technology',mech:'Mechanical Technology',food:'Food Technology',res:'Bio-Resource Technology',
 bud:'Buddhism',hin:'Hinduism',chr:'Christianity',isl:'Islam',bc:'Buddhist Civilization',hc:'Hindu Civilization',cc:'Christian Civilization',ic:'Islamic Civilization',gr:'Greek & Roman Civilization',
 si:'Sinhala',ta:'Tamil',en:'English',ar:'Arabic',pa:'Pali',san:'Sanskrit',zh:'Chinese',fr:'French',de:'German',hi:'Hindi',ja:'Japanese',ms:'Malay',ru:'Russian',ko:'Korean'
};
const words=s=>s.split(' '), music='om cmu wm',dance='ds db',drama='dram drt dre',arts='art '+music+' '+dance+' '+drama;
const tech='civil elec agro mech food res',social='eco geo his home ag math cm media ict acc stat pol logic '+tech;
const religion='bud hin chr isl bc hc cc ic gr',national='si ta en',classic='ar pa san',languages=national+' '+classic+' zh fr de hi ja ms ru ko';
const core='biz eco acc',commercial=core+' ag geo stat de cm math his pol en logic fr ict',science='cm hm phy chem bio ag',techThird='ict eco geo home en media art biz ag acc math';
const options={A:social+' '+arts+' '+religion+' '+languages,M:science+' ict math',B:'bio chem phy ag math hm cm food res agro',T:'et bst sft '+techThird,C:commercial+' phy ko'};
function facts(a){
 const count=s=>a.filter(x=>words(s).includes(x)).length;
 return {count,any:s=>count(s)>0,all:s=>words(s).every(x=>a.includes(x)),only:s=>count(s)===3};
}
function problem(s,a){
 if(!options[s]||a.length!==3||new Set(a).size!==3||a.some(x=>!words(options[s]).includes(x)))return 'Choose three different subjects.';
 const {count,all,any,only}=facts(a);
 if(s==='T'&&!(all('sft')&&count('et bst')===1&&count(techThird)===1))return 'Choose ET or BST, Science for Technology and one other subject.';
 if(s==='C'&&count(core)<2)return 'Select at least two of Accounting, Business Studies and Economics.';
 if(s==='M'&&!(any('cm hm')&&any('phy chem')))return 'Include Combined or Higher Mathematics and Physics or Chemistry.';
 if(s==='B'&&!(all('chem')&&(any('bio')||all('ag')&&any('phy math'))))return 'Choose Chemistry with Biology, or Agricultural Science with Physics or Mathematics.';
 if(s==='A'){
  if([tech,music,dance,drama,'ag math cm','acc stat','bud bc','hin hc','chr cc','isl ic'].some(g=>count(g)>1)||count(religion)>2||count(arts)>2)return 'Check the Arts subject baskets. These subjects cannot be combined.';
  if(!(any(social)||count(languages)===2||(only(national+' '+classic)&&any(national))))return 'Include a social or applied subject, or a permitted language combination.';
 }
 return '';
}
const courseId={"Medicine": 0, "Dental Surgery": 12, "Veterinary Science": 14, "Biochemistry & Molecular Biology": 15, "Agricultural Technology & Management": 16, "Agriculture": 17, "Food Science & Nutrition": 22, "Food Science & Technology": 23, "Biological Science": 26, "Applied Sciences (Bio.SC)": 34, "Engineering": 37, "Engineering (EM)": 43, "Engineering (TM)": 44, "Quantity Surveying": 45, "Computer Science": 46, "Physical Science": 52, "Surveying Science": 60, "Applied Sciences (Phy.SC)": 61, "Management": 66, "Real Estate Management & Valuation": 77, "Commerce": 78, "Management and Public Policy": 83, "Business Information Systems (Honours) (BIS)": 84, "Financial Engineering": 85, "Banking & Insurance": 86, "Service Management": 87, "Law": 88, "Arts": 91, "Arts (SP) / Mass Media": 100, "Arts (SP) / Performing Arts": 101, "Arts (SAB) - A  [Arts Stream]": 102, "Arts (SAB) - B  [Commerce Stream]": 103, "Arts-Information Technology": 104, "Aquatic Bioresources": 105, "Urban Bioresources": 106, "Social Work": 107, "Human Resource Development": 109, "Primary Education": 110, "Management Studies (TV) - A [Commerce Stream]": 111, "Management Studies (TV) - B [Any Subject Combination]": 113, "Communication Studies": 115, "Financial Economics": 116, "Creative Music Technology & Production": 117, "Peace & Conflict Resolution": 118, "Islamic Studies": 119, "Arabic Language": 120, "Architecture": 121, "Design": 122, "Landscape Architecture": 123, "Urban Informatics and Planning": 124, "Fashion Design & Product Development": 125, "Artificial Intelligence": 126, "Information Technology (IT)": 127, "Information Technology & Management": 128, "Facilities Management": 129, "Transport Management & Logistics Engineering (TMLE)": 130, "Business Science": 131, "Management and Information Technology (MIT) (Bio Science Stream)": 132, "Management and Information Technology (MIT) (Other Stream)": 133, "Industrial Statistics & Mathematical Finance": 134, "Financial Mathematics and Industrial Statistics": 135, "Statistics & Operations Research": 136, "Geographical Information Science": 137, "Information and Communication Technology (ICT)": 138, "Information Systems": 140, "Software Engineering": 143, "Ayurveda Medicine & Surgery": 146, "Unani Medicine & Surgery": 148, "Siddha Medicine & Surgery": 149, "Indigenous Medicinal Resources": 151, "Health Information and Communication Technology": 152, "Health Tourism and Hospitality Management": 153, "Biomedical Technology": 154, "Indigenous Pharmaceutical Technology": 155, "Yoga and Parapsychology": 156, "Social Studies in Indigenous Knowledge": 157, "Health Promotion": 158, "Nursing": 159, "Pharmacy": 165, "Medical Laboratory Sciences": 169, "Radiography": 173, "Medical Imaging Technology": 174, "Physiotherapy": 175, "Occupational Therapy": 177, "Optometry": 178, "Environmental Conservation & Management": 179, "Applied Chemistry": 180, "Electronics and Computer Science": 181, "Accounting Information Systems": 182, "Fisheries & Marine Sciences": 183, "Marine and Freshwater Sciences": 184, "Animal Science & Fisheries": 185, "Food Production & Technology Management": 186, "Food Business Management [Biological / Physical Science Stream]": 187, "Food Business Management [Commerce Stream]": 188, "Management and Information Technology (SEUSL)": 189, "Data Science": 190, "Physical Education": 191, "Sports Science & Management": 193, "Speech and Hearing Sciences": 196, "Tourism & Hospitality Management": 197, "Agricultural Resource Management and Technology": 199, "Agri Business Management": 200, "Green Technology": 201, "Science and Technology": 202, "Computer Science & Technology": 203, "Entrepreneurship and Management": 204, "Animal Production and Food Technology": 205, "Export Agriculture": 206, "Industrial Information Technology": 207, "Mineral Resources and Technology": 208, "Aquatic Resources Technology": 209, "Hospitality, Tourism and Events Management": 210, "English Language & Applied Linguistics": 211, "Plantation Management and Technology": 212, "Polymer Science and Industrial Management": 213, "Engineering Technology (ET)": 214, "Biosystems Technology (BST)": 223, "Information Communication Technology": 234, "Physical Science -ICT": 243, "Translation Studies": 245, "Film & Television Studies": 249, "Project Management": 250, "Teaching English As A Second Language (Tesl)": 251, "Visual Arts": 254, "Music": 255, "Dance": 257, "Drama & Theatre": 258, "Art & Design": 259, "Visual & Technological Arts": 262, "Electronic and Intelligent Systems Engineering": 266, "Geographical Information Systems": 267, "Sports Science": 268};
const shared=new Set([109,110,113,117,118,122,125,156,157,189,191,193,211,249,268]);
function subjectMatch(course,s,a){
 const id=courseId[course[0]];
 if(id===undefined||!course[2])return false;
 const {count,all,any,only}=facts(a);
 const pcb=all('phy chem bio'),pcm=all('phy chem cm'),bc=all('bio chem'),mp=any('cm hm')&&any('phy chem');
 const physical=mp&&only(science),biological=bc&&any('ag hm math cm phy');
 const artsLaw='acc pol ag geo bio hm stat his biz logic chem eco phy math cm media ict';
 const architecture='art chem hm bio cm phy geo';
 if(shared.has(id))return true;
 switch(id){
  case 115:return any(national);
  case 251:return all('en');
  case 245:return any('si ta');
  case 119:return any('isl ic');
  case 120:return all('ar');
  case 254:case 259:case 262:return all('art');
  case 255:return any(music);
  case 257:return any(dance);
  case 258:return any(drama);
  case 88:return any(artsLaw)&&only(artsLaw+' '+religion+' '+languages.replace(' ms',''));
  case 121:case 123:return any(architecture+(id===123?' ag':''))&&only(architecture+' ag acc math stat ict pol his biz media eco home logic bc hc cc ic gr '+languages.replace(' ms ru',''));
  case 124:return any('cm chem phy bio')&&only('cm chem phy bio acc geo ag hm biz logic stat math ict bst sft eco et pol');
  case 45:return count('cm hm')===1&&only('cm hm acc eco stat biz phy chem ict');
  case 127:return any('hm cm math phy');
  case 128:return count('hm chem cm acc math stat phy ict')>=2;
  case 129:return pcm||s==='C'&&all('acc')&&count(core)>=2&&only(core+' ag geo de cm his pol en logic fr phy ict ko');
  case 135:return all('cm');
  case 138:case 140:case 207:return any('cm phy ict');
  case 175:case 180:return all('chem phy')&&any('bio math hm cm');
  case 197:return 'MCB'.includes(s)||s==='A'&&any('eco geo stat');
  case 250:return count('acc math cm biz bio stat ag eco et geo bst ict')>=2;
 }
 if(!course[2].includes(s))return false;
 switch(id){
  case 91:case 102:case 104:case 107:case 105:case 106:case 137:case 267:case 204:case 210:case 153:case 152:case 154:case 87:return true;
  case 100:case 101:return count(languages)<=2&&count(religion)<=1&&count('acc stat eco')<=1;
  case 116:return all('eco');
  case 214:return all('et');
  case 223:return all('bst');
  case 234:return all('ict');
  case 66:case 77:case 78:case 83:case 103:case 111:return only(commercial);
  case 84:return only(core+' ict cm logic stat phy');
  case 85:return all('eco acc')&&any('biz cm ict his stat pol ag phy geo logic');
  case 86:return all('acc eco')&&only(commercial);
  case 182:return all('acc')&&any('stat ict');
  case 188:return only(core);
  case 0:case 12:case 14:case 15:case 23:case 146:case 148:case 149:case 159:case 165:case 169:case 173:case 174:case 177:case 178:case 183:case 196:return pcb;
  case 16:case 17:case 22:case 186:case 199:return all('chem')&&((any('phy math')&&any('bio ag'))||all('bio ag'));
  case 26:case 34:case 158:case 205:case 206:case 209:return biological;
  case 179:return bc&&any('phy cm math ag');
  case 185:case 212:return pcm||bc&&any('ag phy');
  case 200:case 201:return bc&&any('phy ag food res agro');
  case 37:case 43:case 44:case 130:case 266:return pcm;
  case 46:case 126:return only('cm hm math phy chem ict')&&any('cm phy hm');
  case 52:case 61:return physical;
  case 60:return all('phy cm');
  case 131:return s==='M'||only(commercial);
  case 132:case 133:return any('hm cm math phy');
  case 134:return all('cm')&&only('cm hm phy chem ict');
  case 136:return all('cm');
  case 143:return all('cm phy')&&any('chem hm ict');
  case 181:return all('phy')&&any('cm hm')&&only('phy cm hm chem ict');
  case 184:case 208:case 213:return pcb||pcm;
  case 187:return only('chem bio phy cm ag');
  case 190:return only('cm phy hm chem ict');
  case 202:return biological||physical;
  case 203:return bc&&any('hm math cm phy')||mp&&only('cm bio hm chem phy ict');
  case 243:return all('cm phy ict');
  case 151:return pcb||bc&&any('ag');
  case 155:return s==='T'||only('bio chem phy cm');
  default:return false;
 }
}
function note(id){
 if([138,140,207].includes(id))return 'A/L C in ICT, Physics or Combined Mathematics';
 if(id===104)return 'O/L Mathematics C required';
 if([254,255,257,258,259,262].includes(id))return 'A/L C in the relevant arts subject';
 if(id===0||id===88)return 'A/L minimum 2 C and 1 S';
 if(id===116)return 'A/L Economics B required';
 if(id===115)return 'A/L C in Sinhala, Tamil or English';
 if(id===165)return 'A/L Chemistry C required';
 if([128,250].includes(id))return 'Two qualifying A/L C grades required';
 return '';
}
