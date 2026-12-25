/* Points de branchement dans le jeu : la liste de ce qu'il faudra coder. [ancien, nouveau] ; RC.on faux = le jeu d'aujourd'hui. */
const fs=require('fs'),path=require('path'),lire=n=>fs.readFileSync(path.join(__dirname,n),'utf8');
module.exports=[
 ['const G4=(()=>{','window.RC={on:true};\n'+lire('fente.js')+'const G4=(()=>{'],
 /* déferlantes */
 ['PX,S,LU,VP,YA,YF,SA,SF,HS,E,Q}})();','PX,S,LU,VP,YA,YF,SA,SF,HS,E,Q,RG,TL,PAL}})();\n'],
 ["const tide=(c,T,ph)=>{",lire('deferlantes.js')+"const tide=(c,T,ph)=>{"],
 ['ys.forEach((y,j)=>{if(j%2&&!tall)return;','ys.forEach((y,j)=>{if(RC.on||j%2&&!tall)return;'],
 ['SCN4.dos(c);gaps(c,T,cam);',"SCN4.dos(c);if(RC.on){if(F.ult)for(const q of F.ult.q)if(T>=q.th-P1T.ult.vol)DF.note(F,q,T);DF.sol(c,F,T,cam,lan)}gaps(c,T,cam);"],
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
