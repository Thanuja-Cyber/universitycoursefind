const marks={"Eastern University, Sri Lanka": "eusl.png", "Gampaha Wickramarachchi University of Indigenous Medicine, Sri Lanka": "gwuim.png", "Rajarata University of Sri Lanka": "rjt.png", "Sabaragamuwa University of Sri Lanka": "sab.png", "South Eastern University of Sri Lanka": "seu.png", "Swami Vipulananda Institute of Aesthetic Studies": "eusl.png", "Trincomalee Campus, Eastern University, Sri Lanka": "eusl.png", "University of Colombo": "cmb.gif", "University of Colombo - Sri Palee Campus": "cmb.gif", "University of Colombo School of Computing": "ucsc.png", "University of Jaffna": "jfn.png", "University of Kelaniya": "kln.png", "University of Moratuwa": "uom.png", "University of Peradeniya": "pdn.png", "University of Ruhuna": "ruh.ico", "University of Sri Jayewardenepura": "sjp.png", "University of Vavuniya, Sri Lanka": "vau.png", "University of the Visual & Performing Arts": "vpa.png", "Uva Wellassa University of Sri Lanka": "uwu.jpg", "Wayamba University of Sri Lanka": "wyb.jpg"};
function badge(uni){
 const file=marks[uni];
 if(!file)return '';
 const wide=file==='uom.png'||file==='jfn.png';
 return '<span class="badge '+(wide?'wide ':'')+(file==='uom.png'?'navy':'')+'"><img loading="lazy" src="logos/'+file+'" alt=""></span>';
}
