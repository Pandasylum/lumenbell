/* ---------- P3 : les contres, un par sort ---------- */
const fa=(c,p,col,al)=>{c.save();c.globalAlpha*=cl(al);fill(c,p,col);c.restore()};
function along(L,u){let tot=0;const d=[0];for(let i=1;i<L.length;i++){tot+=Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]);d.push(tot)}const g=cl(u)*tot;let i=1;while(i<L.length-1&&d[i]<g)i++;const q=(g-d[i-1])/Math.max(1e-6,d[i]-d[i-1]);return{i,p:[lp(L[i-1][0],L[i][0],q),lp(L[i-1][1],L[i][1],q)]}}
const part=(L,a,b)=>{const A=along(L,a),B=along(L,b);return[A.p].concat(L.slice(A.i,B.i),[B.p])};
/* 1 · la mèche : l'encre du fouet prend feu, le feu remonte le trait jusqu'à la plume */
const FUSE=[[VX+64,414],[380,420],[470,426],[548,424],[576,400],[588,360],[598,328]];
const FUSE2=[[598,328],[640,316],[672,286],[704,262],[700,300],[660,330],[640,352]];
function star8g(c,x,y,r,rot,a){LB.impact.star(c,x,y,r,8,rot,'rgba(255,190,80,'+.9*a+')',.35);LB.impact.star(c,x,y,r*.55,8,rot+.3,'rgba(255,251,234,'+a+')',.4)}
const tri=(x,y,s,r)=>[0,2.3,4.1].map(a=>[x+Math.cos(a+r)*s,y+Math.sin(a+r)*s*.8]);
/* rage du Scribe · les lettres rendues : la lanterne allume les copies une à une, leurs lettres d'or reviennent dans la plume */
/* 5 · la couture : un fil de lumière recoud le flanc ouvert et le serre */
/* 6 · la comète : la larme rendue en or, dans l'orbite d'où elle est tombée */
/* 7 · le livre animé : le livre se rouvre, un Veilleur de papier doré s'en dresse et frappe de sa lanterne */
let PAPL=[60,-190];   /* lanterne de la silhouette */
const PAP=(()=>{const mk=(col,k)=>{const e=D.mk(640,640),x=e.getContext('2d');x.scale(2,2);const w=LB.drawWatcher(x,140,300,'raise',1,{id:'pap'+col,k:1,fx:false,scale:1.42,glow:0,lamp:0});if(w)PAPL=[w.lx-140,w.ly-300];x.setTransform(1,0,0,1,0,0);if(k<1){x.globalCompositeOperation='saturation';x.fillStyle='#6f94a9';x.fillRect(0,0,640,640);x.globalCompositeOperation='screen';x.fillStyle='#5a3a10';x.fillRect(0,0,640,640);x.globalCompositeOperation='source-over'}
    const m=D.mk(640,640),y=m.getContext('2d');y.scale(2,2);LB.drawWatcher(y,140,300,'raise',1,{id:'papm'+col,k:1,fx:false,scale:1.42,glow:0,lamp:0});y.setTransform(1,0,0,1,0,0);
    if(k<1){x.globalCompositeOperation='destination-in';x.drawImage(m,0,0);x.globalCompositeOperation='source-atop'}else x.globalCompositeOperation='source-atop';x.globalAlpha=k;x.fillStyle=col;x.fillRect(0,0,640,640);return e};return cuve('silhouette',{im:[()=>mk('#8a4a14',1),()=>mk('#d98a34',1),()=>mk('#ffcf74',.6)]})})();
function cLivre(c,u,e,T,P){const bx=440,by=HY+6,op=ez(S01(u,0,.25)),up=S01(u,.22,.34),st=up<=0?0:1+Math.sin(up*Math.PI*1.4)*.12*(1-up)-Math.pow(1-up,3),al=1-S01(e,.7,.5);if(al<=0){NS3.choc(c,e,P,1,7);return}
  c.save();c.globalAlpha=al;c.fillStyle='rgba(4,10,24,.4)';c.beginPath();c.ellipse(bx,by+14,130*op,9,0,0,TAU);c.fill();for(const d of [-1,1]){quad(c,[[bx,by-10],[bx+d*112*op,by-22],[bx+d*124*op,by+8],[bx,by+18]],d<0?AMB.b:AMB.l);rim(c,[[bx,by-10],[bx+d*112*op,by-22]],'#fffbea',1.6);for(let i=0;i<4;i++){c.strokeStyle='rgba(150,80,20,.5)';c.lineWidth=1.2;c.beginPath();c.moveTo(bx+d*20*op,by-4+i*5);c.lineTo(bx+d*(98-i*5)*op,by-12+i*6);c.stroke()}}
  /* décor de papier plié : deux collines de pages, puis le Veilleur en trois épaisseurs */
  if(st>0){for(const [dx,h,w,col] of [[-62,64,46,'#c77a2a'],[66,78,52,'#d98a34'],[-30,44,40,AMB.b]])quad(c,[[bx+dx-w,by-6],[bx+dx-w*.3,by-6-h*st],[bx+dx+w*.4,by-6-h*.8*st],[bx+dx+w,by-6]],col);
    PAP.im.forEach((im,i)=>{c.save();c.translate(bx+5-i*4,by+1-i*1.4);c.scale(1,Math.max(.001,st));c.drawImage(im,-140,-300,320,320);c.restore()})}
  const L0=[bx+PAPL[0]-3,by+PAPL[1]];if(u>.62||e>=0)NS3.jet(c,L0,P,u,e,T);
  c.restore();NS3.choc(c,e,P,1.05,7)}
/* 8 · de page en page : le rayon entre dans la page-miroir et ressort de toutes les autres */
const RIC=[[400,150],[560,70],[790,70],[900,190],[820,330],[520,330]];
/* 9 · l'hameçon : la lanterne lance un hameçon de lumière, il ferre la seconde mâchoire et tire */
function hook(c,x,y,s,rot,al){c.save();c.globalAlpha*=al;c.translate(x,y);c.rotate(rot);c.scale(s,s);for(const [w,col] of [[11,AMB.d],[7,AMB.b],[2.6,AMB.l]]){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(0,-34);c.lineTo(0,4);c.arc(-13,4,13,0,Math.PI*.98);c.stroke()}quad(c,[[-32,8],[-26,-12],[-18,6]],AMB.l);c.strokeStyle=AMB.b;c.lineWidth=3;c.beginPath();c.arc(0,-40,6,0,TAU);c.stroke();c.restore()}
/* 10 · la tempête s'embrase : TOUR3.brasier (46-p3-tours) */
/* 11 · la constellation : l'étoile rendue s'ouvre en constellation (une lanterne), qui se referme sur lui */
const CST=[[0,-104],[-22,-120],[0,-142],[22,-120],[-62,-66],[62,-66],[-44,-60],[44,-60],[-50,56],[50,56],[-66,78],[66,78],[0,-40],[-19,14],[19,14],[0,40]];
const CSL=[[0,1],[1,2],[2,3],[3,0],[0,4],[0,5],[4,5],[6,8],[7,9],[8,9],[8,10],[9,11],[10,11],[12,13],[12,14],[13,15],[14,15]];
