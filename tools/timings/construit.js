/* Bâtit docs/planches/timings.html, le tableau des temps des sorts (C1 à C4) que Kevin règle. Usage, dans l'ordre : releve.js (relève le jeu), construit.js, verifie.js chN pour chaque chapitre (essaie chaque − et +), construit.js encore. */
const fs=require('fs'),path=require('path'),{chapitre,R}=require('./page_chapitre');const rd=f=>fs.readFileSync(path.join(__dirname,f),'utf8'),r2=x=>Math.round(x*1000)/1000;
const D={},H=[];for(const ch of ['ch1','ch2','ch3','ch4']){const J=JSON.parse(fs.readFileSync(path.join(R,'build/out/timings',ch+'.json'),'utf8')),idx=new Map(),V=[],m={};
  const no=p=>{if(!idx.has(p.p)){idx.set(p.p,V.length);V.push([p.p,p.v])}return idx.get(p.p)},rond=(v,i,L)=>{let x=v;const e=ch==='ch1'||i===L.length-1?.17:.03;   /* C1 et sort suivant : comptés en images de 1/60 s */
      for(const k of [0,.5,1,2,3])if(Math.abs(x-k)<=e||Math.abs(x+k)<=e){x=x<0?-k:k;break}if(ch==='ch3'&&i===L.length-1&&x>1)x=1;return x};
  for(const k in J.m){const {B,C,P}=J.m[k];if(B.vide)throw new Error(ch+' '+k+' : rien mesuré');m[k]={c:B.coups,n:B.suiv,r:C.vide?null:C.recup,p:P.map(p=>[no(p),p.o&&p.o.map(rond),p.r?rond(p.r[p.r.length-1],0,[1,2]):0])}}
  D[ch]={sorts:J.sorts,phases:J.phases,fichiers:J.fichiers,V,m};
  H.push('<script type="text/plain" id="page-'+ch+'">'+chapitre(ch,rd('rejoue.js')).replace(/<(\/?)script/gi,'<$1§cript').replace(/<!--/g,'<§--')+'</script>')}
const version=new Date().toLocaleDateString('fr-FR',{day:'numeric',month:'long',timeZone:'Europe/Paris'});
/* réglages que verifie.js a vus sans effet dans le jeu : verrouillés */
const refus=['ch1','ch2','ch3','ch4'].flatMap(c=>{const f=path.join(R,'build/out/timings/refus-'+c+'.json');return fs.existsSync(f)?JSON.parse(fs.readFileSync(f,'utf8')):[]});
let s=rd('page.html').replace('/*POLICES*/',()=>fs.readFileSync(path.join(R,'site/fonts.css'),'utf8')).replace('/*DONNEES*/',()=>'const D='+JSON.stringify(D).replace(/</g,'\\u003c')+',REFUS='+JSON.stringify(refus)+',VERSION='+JSON.stringify(version)+';').replace('<!--PAGES-->',()=>H.join('\n'));
const o=process.argv[2]||path.join(R,'docs/planches/timings.html');fs.writeFileSync(o,s);console.log(o,Math.round(s.length/1024)+' Ko');
