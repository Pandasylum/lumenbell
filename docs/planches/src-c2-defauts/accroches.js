/* Points de branchement dans le jeu : la liste de ce qu'il faudra coder. [ancien, nouveau] ; D2.on faux = le jeu d'aujourd'hui. */
const fs=require('fs'),path=require('path'),lire=n=>fs.readFileSync(path.join(__dirname,n),'utf8');
module.exports=[
 ['const P3_OUTILS','window.D2=window.D2||{on:true};\n'+['eau.js','matiere.js','bras.js','eclats.js','cloches.js','rayon.js','ombre.js'].map(lire).join('\n')+'\nconst P3_OUTILS'],
 ['function endCine(){','const playCineV=playCine;function endCine(){'],
 /* 1. écume du quai (19-decor-recifs.js, vieAvant) */
 ['if(!R){const Gb=K.gerbe,','if(!R&&D2.on)D2.quai(c,tm,K.gerbe,PG,H);else if(!R){const Gb=K.gerbe,'],
 /* 2. gerbes de la mort de la Sans-Fond (86-cine-fond-mort.js, mer) */
 ['].forEach(q=>gerbeMer(c,q[1],q[0],q[2],q[3],t,q[4]));',"].forEach((q,i,L)=>{if(D2.on){if(!i)D2.merMort(c,G,L,t)}else gerbeMer(c,q[1],q[0],q[2],q[3],t,q[4])});"],

 /* 5. entrée du Phare : les bras sortent de la brèche (86-cine-phare-entree.js ; barreaux : dessin de l'épave) */
 ["c.scale(1,k*.96);put(c,n?'barB':'barreaux');","c.scale(1,k*.96);if(!(D2.cage&&D2.cage(c,{ENCRE,BR,rivet})))put(c,n?'barB':'barreaux');"],
 ["  if(t<BU){NV.dessineEpave(c,t);","  if(t<BU){const W_={C0,G,TX,gl,RB,t,corps:g=>monstreP(g,t,P,true),B:()=>{const B=corpsB(t);D2.exB(B,t);B.def=defD(B);return B},monde:mondeB,pointe:i=>{const e=TOT[i];return{t:e.t,x:e.x(t),y:e.y(t)}}},ex_=D2.on&&t>1.55;if(ex_)D2.exEpave(c,TX,G,W_);NV.dessineEpave(c,t);D2.cageOn=0;if(ex_)c.restore();"],
 ["function dehors(c,t){for(const e of TOT)","function dehors(c,t){if(!D2.on)for(const e of TOT)"],
 ["if(t>1.75&&t<BU)gl(c,C0.x,C0.y+3","if(!D2.on&&t>1.75&&t<BU)gl(c,C0.x,C0.y+3"],
 [".25+.45*sg(t,1.6,1.9));dehors(c,t)}","(D2.on?.45:1)*(.25+.45*sg(t,1.6,1.9)));if(ex_)D2.extirpe(c,W_);dehors(c,t)}"],
 ["{const B=corpsB(t);B.def=defD(B);const o=t<4.05?.15","{const B=corpsB(t);D2.exB(B,t);B.def=defD(B);const o=D2.exO(t)?D2.exO(t):t<4.05?.15"],
 ["x=lp(x,TX-150,k);y=lp(y,G-60,k)}","const z_=D2.on?1-ez(sg(t,BU,.35)):0;x=lp(x,lp(TX-150,TX-66,z_),k);y=lp(y,lp(G-60,G-158,z_),k)}"],
 /* 8. le Phare garde une seule matière (48-p3-tour.js, 86-cine-phare-entree.js, 86-cine-fond-mort.js) */
 ["NV.ROT=ROT;NV.lambeau=lambeau;","NV.ROT=ROT;NV.lambeau=lambeau;{const K_={TX,G,ROT,vifEtage,vifTete,plateau,griffes,crochet,rivets};NV.vifP=(c,p,q)=>D2.matP(K_,NV,c,p,q);NV.consP=(c,d)=>D2.consP(NV,c,d);NV.griffP=(c,g,q)=>griffes(c,g,q,NV.thT||0);NV.rouesP=(c,p,q)=>D2.rouesP(K_,NV,c,p,q)}"],
 ["lum=(1-nuit)*(1-bas);let dx=","lum=(1-nuit)*(1-bas);NV.tT=t;NV.thT=LQ.th+NV.spin;let dx="],
 ["const b=NV.piece(n);if(!b)return false;c.save();c.translate(q.x,q.y);","const b=NV.piece(n);if(!b)return false;NV.rouesP(c,p,q);c.save();c.translate(q.x,q.y);"],
 ["c.drawImage(b.img,b.ox,b.oy,b.w,b.h);c.restore();if(NV.flash2>0)NV.blanc(c,n,q,.55*NV.flash2);return true}","c.drawImage(b.img,b.ox,b.oy,b.w,b.h);c.restore();NV.vifP(c,p,q);if(NV.flash2>0)NV.blanc(c,n,q,.55*NV.flash2);return true}"],
 ["A(80,-262,.05,1)","A(82,-223,0,1)"],
 ["function piecesP(c,P,t){const dans=t>9.62;for(const[n,cal]of LISTE)","function piecesP(c,P,t){const dans=t>9.62;NV.tT=Math.max(AL,t);NV.thT=0;D2.tn=t;D2.grifP=1;for(const[n,cal]of D2.on?D2.ordreP(LISTE):LISTE)"],
 ["mettre(c,PC.cageFace,q);continue}mettre(c,PC[cal],q)}}","mettre(c,PC.cageFace,q);continue}mettre(c,PC[cal],q);if(n==='tete'&&D2.on&&P.cage)NV.griffP(c,P.cage,q)}D2.grifP=0}"],
 ["console_(c,-d*34,2,d*34,2,0);c.restore();return true}","D2.on?NV.consP(c,d):console_(c,-d*34,2,d*34,2,0);c.restore();return true}"],
 ["(t,AL,.12,.4),'140,244,248',.40+.22*pic(t,AL,.1,.4))","(t,AL,.12,.4),'140,244,248',D2.on?.13*ez(sg(t,AL,.25))*(1-sg(t,AL+.3,1.1)):.40+.22*pic(t,AL,.1,.4))"],
 ["function socleP(c,t){","function socleP(c,t){D2.lumP=n=>1-eio(seg01(t,MZ.fenetres+(n==='t2'?0:n==='t1'?.5:1),.9));"],
 ["else if(t<AL+DA_){const k=sg(t,AL,DA_)","else if(t<(D2.on?AL:AL+DA_)){D2.tAl=null;const k=sg(t,AL,DA_)"],
 ["else NV.montee(c,t,(c,t,s,l)=>{s.cast=l;sceneTour(c,t,s)});","else{D2.tAl=D2.on?t-AL:null;try{NV.montee(c,t,(c,t,s,l)=>{s.cast=l;sceneTour(c,t,s)})}finally{D2.tAl=null}}"],
 ["if(pose[n])vifEtage(c,pose[n],n,t,lum)}","if(pose[n])vifEtage(c,pose[n],n,t,lum*D2.allum(n))}"],
 ["s.eteinte&&s.eteinte(t,i)?0:1}","s.eteinte&&s.eteinte(t,i)?0:D2.allum('lampe')}"],
 ["if(t>11.2)lam.push(","if(t>(D2.on?10.8:11.2))lam.push("],

 /* 3. gouffre : d'où viennent les cloches (45-p3-form2-da.js) */
 ["gl(c,x,y,34*sz,'255,214,140',.4*S01(t,.2,.5));bronze(c,x,y,sz,an,S01(t,.2,.5))}","if(D2.on)D2.cloche(c,i,t,{x,y,sz,an,k,a,x0,y0,tl},G,bronze);else{gl(c,x,y,34*sz,'255,214,140',.4*S01(t,.2,.5));bronze(c,x,y,sz,an,S01(t,.2,.5))}}"],
 /* 4. faisceau : la lampe qui éclaire (45-p3-form2-da.js, spotsPose et balaiS) */
 ["pop();if(!o)return;NV.allume(nm,k);const[px,py]=POSTE[i];","pop();if(!o)return;const L_=list.filter(b=>b.side===i),fe=D2.on?k*D2.feuB(t,L_):k;NV.allume(nm,fe);const[px,py]=D2.POSTE(POSTE[i],i,TX,G);"],
 ["src=bouche(q);oeil(c,q,.9);if(t>=B.ts-pre","src=bouche(q);if(!D2.on||t>=B.ts-pre&&t<B.ts+B.D+.2)oeil(c,q,.9);if(t>=B.ts-pre"],
 /* 6. ombre de l'Ancien (86-cine-ancien.js, shadow) */
 ["AX=700,GR=GY-205;","AX=700,GR=GY-205;if(D2.on)return D2.ombreA(t,v,g,bras,LB.ailes.X,D2.trou&&D2.trou(0,0));"],
 ["const trou=(k,st)=>{const p=new Path2D(),pose=","const trou=(window.D2=window.D2||{on:true}).trou=(k,st)=>{const p=new Path2D(),pose="],
 /* 7. éclats de la salle (16-backgrounds.js, 38-spells.js) */
 ["mirSalle(s.s);roomCrack(si,s.s)","D2.on?D2.eclat(si,s.s):mirSalle(s.s);roomCrack(si,s.s)"],
 ["function mirAllume(si,m,a){if(a<=0)return;","function mirAllume(si,m,a){if(a<=0)return;if(D2.on)return;"],
 ["try{b2();SHARDS.forEach(","try{if(D2.on)SHARDS.forEach((s,i)=>{const k=cl(vise(i,u));if(k>.02)D2.force(i,k*(u>E2?.72:.35))});b2();SHARDS.forEach("],
 ["c=ctx,F=MIR_FORME,x=lp(-1.15","c=ctx,F=D2.on?D2.P:MIR_FORME,x=lp(-1.15"],
 ["EV.passante(s,st);","EV.passante(s,st);if(D2.on)return D2.lanterne(s,on,off,gl);"],
 /* la lampe garde sa forme sous sa lueur (49-p3-sorts.js, 49-sur-dome.js) */
 ["lueur(c,ox,oy,w0*3.6+16,'200,250,255',.85*al)};","lueur(c,ox,oy,D2.on?w0*2.1+8:w0*3.6+16,'200,250,255',.85*al)};"],
 ["lueur(c,ox,oy,13*3.6+16,","lueur(c,ox,oy,D2.on?35:13*3.6+16,"],
];
