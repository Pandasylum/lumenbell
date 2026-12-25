/* Points de branchement dans le jeu : la liste de ce qu'il faudra coder. [ancien, nouveau] ; RC.on faux = le jeu d'aujourd'hui. */
const fs=require('fs'),path=require('path'),lire=n=>fs.readFileSync(path.join(__dirname,n),'utf8');
module.exports=[
 ['const G4=(()=>{','window.RC={on:true};\n'+lire('fente.js')+'const G4=(()=>{'],
 /* déferlantes */
 ['PX,S,LU,VP,YA,YF,SA,SF,HS,E,Q}})();','PX,S,LU,VP,YA,YF,SA,SF,HS,E,Q,RG,TL,PAL}})();\n'],
 ["const tide=(c,T,ph)=>{",lire('deferlantes.js')+"const tide=(c,T,ph)=>{"],
 ['ys.forEach((y,j)=>{if(j%2&&!tall)return;','ys.forEach((y,j)=>{if(RC.on||j%2&&!tall)return;'],
 ['const gaps=(c,T,cam)=>{','const gaps=(c,T,cam,lan)=>{'],
 ['const rc=rnd(850+gi);if(op<1)for(let k=0;k<3;k++){','const rc=rnd(850+gi);if(RC.on&&op<1){const r=rnd(sd),L=[],D=[];for(let i=0;i<=8;i++){const y=lerp(YT,YB,i/8);L.push([PG(g.u+(r()-.5)*11+(i%2)*6,y,cam),y]);D.push([PG(g.u+g.w+(r()-.5)*11-(i%2)*6,y,cam),y])}DF.annonce(c,S.f,g,cam,a,lan,[L,D],T)}else if(op<1)for(let k=0;k<3;k++){'],
 ['G4.poudre(c,xm,VY+10,T-(tq-1.3),90,50,gi,1.2);G4.bris(c,xm,VY,T-(tq-1.3),18,150,900+gi,1);if(op<=.02)','if(!RC.on){G4.poudre(c,xm,VY+10,T-(tq-1.3),90,50,gi,1.2);G4.bris(c,xm,VY,T-(tq-1.3),18,150,900+gi,1)}else DF.saute(c,g,cam,T-(tq-1.3));if(op<=.02)'],
 ["const y1=tall?VY+2:463;c.fillStyle='#bfe6ea';c.beginPath();const f=(y)=>PG(Uf,y,cam);","const y1=tall?VY+2:463,f=(y)=>PG(Uf,y,cam);c.fillStyle=RC.on?LB.vol.lg(c,f(415)+40,0,Math.max(f(415)+70,Math.min(PG(Ua,415,cam)-20,f(415)+290)),0,[[0,'rgba(191,230,234,1)'],[.5,'rgba(191,230,234,.6)'],[1,'rgba(191,230,234,0)']]):'#bfe6ea';c.beginPath();"],
 ['SCN4.dos(c);gaps(c,T,cam);',"SCN4.dos(c);if(RC.on){if(F.ult)for(const q of F.ult.q)if(T>=q.th-P1T.ult.vol)DF.note(F,q,T);DF.sol(c,F,T,cam,lan)}gaps(c,T,cam,lan);"],
 /* aileron */
 ['const SC5=(()=>{',lire('aileron.js')+'const SC5=(()=>{'],
 ['const tour=(av)=>{','const tour=(av)=>{if(RC.on)return av&&TOU.peint(c,t,T,true,O5,eclaire);'],
 ['  if(t>=5.95&&t<6.02)bond(c,t,T,true);','  if(RC.on)TOU.peint(c,t,T,false,O5,eclaire);   /* au large : devant la mer, derrière le ponton */\n  if(t>=5.95&&t<6.02)bond(c,t,T,true);'],
 /* givre de la table */
 ['const i3=(p,t,lt,st,c)=>{',lire('givre.js')+'const i3=(p,t,lt,st,c)=>{'],
 ["const pil=k=>[PL5.X+","if(RC.on)GT.peint(c,Math.pow(cl((lt-2.7)/1.7),1.15),t);const pil=k=>[PL5.X+"],
 ['  if(cour>0&&cour<=1){const R=40+980*cour',"  if(RC.on)lueur(c,lx,ly,260,.7*bo(lt,2.7,.3,1.2),'190,232,248');else if(cour>0&&cour<=1){const R=40+980*cour"],
 /* glace qui cède */
 ['const i4=(p,t,lt,st,c)=>{','let DG=null;\n'+lire('glace.js')+'const i4=(p,t,lt,st,c)=>{'],
 ['c.drawImage(q.sol,-E,392,1300,150);\n','c.drawImage(q.sol,-E,392,1300,150);if(RC.on&&DG)DG(c,lt,t);\n'],
 ["brise(c,L,'#f4ffff',1.8)}c.restore()}","if(!RC.on)brise(c,L,'#f4ffff',1.8)}c.restore()}"],
 ['const n4=(p,t,lt,st,c)=>{','DG=(c,lt,t)=>{dessousGlace(c,lt,t);GF.peint(c,lt)};\nconst n4=(p,t,lt,st,c)=>{'],
 ['cadre(c,C4,lt);dessousGlace(c,lt,t);','cadre(c,C4,lt);if(!RC.on)dessousGlace(c,lt,t);']];
