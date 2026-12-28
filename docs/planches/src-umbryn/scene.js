const veil=(c,x,t,col)=>LB.drawWatcher(c,x,452,'idle',t,{id:'p',lanternCol:col||'#ffe066'});
const {ez,cl,lp}=K6;
const VUES=[['Il le tient',''],['Il sort du puits','surgit'],['La cloche sonne','cloche'],['Seul face à lui','seul']];
const corps=(c,s,o)=>{UM.contact(c,s);UM.draw(c,s);const p=UM.premier(c,s);UM.fils(c,s,p.att);UM.agrippe(c,s);UM.tetes(c,s)};
/* caméra : centre et zoom ; ne sort jamais du décor peint */
const cam=(i,s)=>{const c=s.cy,t=s.t;let q=[480,270,1];if(i===1){const a=ez(cl((c-1.9)/4))*(1-ez(cl((c-11.8)/1.2))),b=ez(cl((c-6.4)/1)),d=ez(cl((c-9.3)/1.6)),z=lp(lp(1.75,1,a),1.2,b*(1-d));q=[lp(lp(620,480,a),530,b*(1-d)),lp(lp(400,270,a),215,b*(1-d)),z]}
  if(i===3){const a=ez(cl((c-1.2)/.7))*(1-ez(cl((c-2.9)/.9))),b=s.roi;q=[lp(480,410,a),lp(lp(270,330,a),248,b),lp(lp(1,1.5,a),.925,b)]}
  if(i===0){const z=1.03+.03*Math.sin(t*.25);q=[500+14*Math.sin(t*.2),262,z]}if(i===2){const b=s.son;q=[lp(480,520,b),270,1+.05*b]}
  let sh=0;if(i===1){const u=c-1.6;if(u>0)sh+=9*Math.exp(-u*3.2);const v=c-1.95;if(v>0&&v<4)sh+=1.6*Math.sin(Math.PI*v/4)}sh+=s.cri*4+(i===2&&c>2?6*Math.exp(-((c-2)%.95)*4)*s.son:0);q[0]+=Math.sin(t*47)*sh;q[1]+=Math.cos(t*39)*sh*.7;
  const hw=600/q[2],hh=270/q[2];q[0]=hw>=650?480:Math.max(-170+hw,Math.min(1130-hw,q[0]));q[1]=Math.max(-140+hh,Math.min(540-hh,q[1]));return q};
const mixte=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(lp(parseInt(a.substr(i,2),16),parseInt(b.substr(i,2),16),k)).toString(16).padStart(2,'0')).join('');
function draw(c,i,t,o){o=o||{};const s=UM.etat(t,VUES[i][1]),L=UM.LIB(s),q=o.pres?[610,190,2.05]:cam(i,s);c.save();c.translate(480,270);c.scale(q[2],q[2]);c.translate(-q[0],-q[1]);
  LI.fond(c);LI.feux(c,t,s);LI.nuit(c,t,s,L.T);LI.cloche(c,t,s.son,i===2?s.cy:null);LI.brume(c,t);if(i===2)LI.onde(c,s.cy);LI.souffle(c,t,s);LI.pierres(c,t,s,0);LI.grains(c,t,s);corps(c,s,o);LI.pierres(c,t,s,1);LI.cadre(c);
  /* la lanterne du héros vire au blanc quand tout s'éteint */const w=s.roi;if(w>0){LB.da.glow(c,206,304,190,'255,255,255',.42*w);c.save();c.translate(182,457);c.scale(1,.13);const g=c.createRadialGradient(0,0,10,0,0,190);g.addColorStop(0,`rgba(255,255,255,${.42*w})`);g.addColorStop(.5,`rgba(240,242,255,${.2*w})`);g.addColorStop(1,'rgba(240,242,255,0)');c.fillStyle=g;c.fillRect(-190,-190,380,380);c.restore()}
  c.fillStyle='rgba(3,2,8,.4)';c.beginPath();c.ellipse(150,453,42,5,0,0,7);c.fill();veil(c,150,t,mixte('#ffe066','#ffffff',w));
  if(s.son>0){c.fillStyle=`rgba(255,255,255,${.1*s.son*(.6+.4*Math.sin(t*7))})`;c.fillRect(-170,-140,1300,680)}c.restore();
  const g=c.createRadialGradient(560,250,300,560,250,760);g.addColorStop(0,'rgba(8,7,16,0)');g.addColorStop(1,'rgba(8,7,16,.66)');c.fillStyle=g;c.fillRect(-170,0,1300,540)}
/* silhouettes : j 0 éclipse, 1 marionnettiste (le vrai dessin, noirci), 2 serpent. Cadre 640 x 540 */
let tmp;function sil(cv,j,t){const c=cv.getContext('2d'),w=cv.width,h=cv.height,k=h/540;tmp=tmp||document.createElement('canvas');if(tmp.width!==w||tmp.height!==h){tmp.width=w;tmp.height=h}const x=tmp.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.clearRect(0,0,w,h);x.setTransform(k,0,0,k,0,0);
  c.setTransform(k,0,0,k,0,0);const g=c.createLinearGradient(0,0,0,540);g.addColorStop(0,'#aeb1bd');g.addColorStop(.8,'#dcdde2');g.addColorStop(1,'#c4c6ce');c.fillStyle=g;c.fillRect(0,0,640,540);
  const gl=LB.da.glow;LB.da.glow=()=>{};const noir=()=>{x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#07060c';x.fillRect(0,0,w,h);x.globalCompositeOperation='source-over';c.setTransform(1,0,0,1,0,0);c.drawImage(tmp,0,0);c.setTransform(k,0,0,k,0,0)};
  if(j===1){const s=UM.etat(t,'');x.save();x.translate(-44,184);x.scale(.62,.62);corps(x,s,{});x.restore();noir();c.save();c.translate(-44,184);c.scale(.62,.62);UM.fente(c,s,'#cfd1d9');c.restore()}
  else{c.save();c.translate(j?415:372,464);if(j)c.scale(.9,.9);if(j)ID.serpent(c,t);else ID.eclipse(c,t);c.restore()}
  c.fillStyle='#07060c';c.fillRect(0,462,640,90);x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,w,h);x.setTransform(k,0,0,k,0,0);x.save();x.translate(-10,184);x.scale(.62,.62);veil(x,130,t);x.restore();noir();LB.da.glow=gl}
return{plans:VUES,init(){LB.dpr=Math.max(2,LB.dpr||1);UM.init();LI.init()},draw,sil,UM};
