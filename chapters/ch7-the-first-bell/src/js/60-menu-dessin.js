/* ---------- le menu : le sommet vide sous la lune ----------
   Fabriqué par tools/c7_menu.py d'après les planches validées (docs/planches/src-menus-c5-c7), ne pas retoucher ici. */
const C7N=(()=>{'use strict';
const K6=(()=>{const {TAU,cl,lp,rn,lg,poly}=LB.da,
 {ramp,css}=LB.vol;
const R={
  bure:['#0d0a13','#1e1826','#372e40','#594d61','#83768a','#b1a5b2','#e2d9e0'],
  etole:['#130b20','#2b1a45','#4b3170','#7253a0','#9f83c8','#cdbbe6','#f1eafa'],
  ombre:['#07050d','#150e24','#2b1c47','#4c3278','#7552ae','#b096e2','#f3eaff'],
  lum:['#2a0f5c','#5a25b0','#8f4ff0','#bb8bff','#e2cbff','#ffffff'],
  acier:['#07060b','#16141e','#2b2937','#4a495d','#75768d','#b0b3c6','#f0f1f8'],
  obs:['#040309','#0c0a17','#191829','#2d2f4c','#535a88','#9aa4d8','#f4f6ff'],
  fer:['#09080d','#191820','#302f3a','#53525f','#878794','#c4c5ce','#f1f1f5'],
  rouille:['#1a0f12','#36201f','#573730','#7c5245','#a07a66','#c7a690'],
  laiton:['#1a1318','#3c2e33','#66514c','#937a68','#bfa78c','#e8d9bb'],
  peau:['#2a1f2b','#554351','#8a7078','#b79a99','#d9c2ba','#f4e6dc'],
  poil:['#4d485a','#7f7a8c','#aeaab8','#d7d4de','#f5f3f7','#ffffff'],
  lin:['#2b2530','#544b57','#857a82','#b4a9ab','#dbd2cf','#f3ede8'],
  corne:['#120e18','#2a2230','#4b3f4d','#776874','#a99ba0','#dccfcb'],
  pierre:['#0b0c18','#191b2c','#2c3047','#474c66','#6d7189','#a2a3b4','#e9e6ea']};
const T=(r,v,a)=>css(ramp(R[r],v),a==null?1:a);
let LA_;
const galon=(c,L,w,v,r)=>(LA_||(LA_=LB.laiton(T))).filet(c,L,w,v,r);
const lueur=(c,x,y,r,a,rgb)=>{rgb=rgb||'154,92,255';LB.da.glow(c,x,y,r,rgb,a)};
return{R,T,galon,lueur,TAU,cl,lp,rn,lg,poly}})();
const K7=(()=>{const {R,T,cl}=K6;
Object.assign(R,{
  ivoire:['#15172b','#343852','#666980','#9f9ca2','#d2c8b8','#f1e8d5','#fffdf5'],
  marbre:['#0c0e1d','#1f2339','#3b405e','#666c88','#9b9bab','#d0c7bd','#fbf3e3'],
  nuit:['#070917','#111736','#202d63','#3a4d92','#6c84c2','#bccaea','#f3f6ff'],
  acier7:['#090b18','#1b2036','#363d58','#5f6883','#959db0','#cfd2d6','#fdfaf0'],
  or7:['#1d1511','#46331f','#7b5b31','#b48c4c','#e2c484','#fff2cd'],
  peau7:['#2b2030','#5b4450','#946f70','#c69c8c','#e8c8b0','#fbe9d6'],
  brun:['#120c10','#2a1c1e','#4a322c','#70503e','#9c7858','#cdae88','#f2e2c4'],
  blanc:['#3c4a86','#8296d2','#c6d3f4','#eef3ff','#ffffff','#ffffff']});
const HA={I:'255,150,70',II:'70,220,210',III:'180,220,90',IV:'150,210,245',V:'205,208,216',VI:'170,110,255',VII:'232,240,255'};
const TISSU={l:[[[[-5,8],[-7,-6],[0,-14],[7,-6],[5,8]],1],[[[0,-5],[0,3]],0]],w:2,pas:1.2,ton:l=>T('or7',cl(.44+l*.8)),creux:'rgba(48,34,34,.7)'};
return{HA,TISSU}})();
const BRUME=(c,y,h,a,off,rgb,s)=>LB.da.mist(c,y,h,rgb,a,off,s);
const S7=(()=>{const {T,TAU,lp,rn,lg,poly,galon}=K6,
 {TISSU}=K7,
 H=540,
 AI=170,
 F={};
const LU=[785,214],
 CX=785;
const HN=40;
const CO=[[-40,376,.62,'VI',1],[262,358,.5,'I',1],[348,342,.4,'II',0],[568,338,.42,'III',1],[892,344,.44,'V',0],[455,340,.4,'IV',0]];
const arc=(x,w,yb,yn,ys)=>new Path2D(`M${x-w} ${yb}L${x-w} ${yn}Q${x-w} ${lp(yn,ys,.62)} ${x} ${ys}Q${x+w} ${lp(yn,ys,.62)} ${x+w} ${yn}L${x+w} ${yb}Z`);
const FANAL={l:[TISSU.l[0],[[[0,-7],[0,4.5]],0]]};
const oriflamme=(c,x,y,w,h,t,ph,v)=>{const X=(u,s)=>x+s*w/2+Math.sin(t*1.250+ph-u*3.400)*12*u*u+u*u*16,Y=u=>y+h*u,BAS=1+24/h,N=26,
    onde=u=>Math.cos(t*1.250+ph-u*3.400)*Math.min(1,u),pd=u=>.12*Math.sin(t*1.250+ph-u*3.400)*Math.min(1,u),
    bord=(f,a,b)=>{const P=[];for(let i=0;i<=N;i++){const u=a+(b-a)*i/N;P.push([X(u,f(u)),Y(u)])}return P},
    pan=(f,g,col)=>poly(c,bord(f,0,BAS).concat(bord(g,0,BAS).reverse()),col),
    ton=(r,k)=>lg(c,0,y,0,Y(BAS),Array.from({length:9},(_,i)=>[i/8,T(r,k+onde(BAS*i/8)*.16)])),
    DE=[[1,10],[.5,5],[0,16],[-.5,5],[-1,22]],PL_=[[-.62,-.2,.13],[.2,.52,.1]];
  c.save();c.beginPath();const S=bord(()=>1,0,1+DE[0][1]/h).concat(DE.slice(1,4).map(([s,d])=>[X(1+d/h,s),Y(1+d/h)]),bord(()=>-1,0,1+DE[4][1]/h).reverse());S.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.clip();
  pan(()=>-1.1,()=>1.1,ton('ivoire',v));pan(()=>-1.1,()=>-.5,ton('ivoire',v-.16));
  /* deux plis souples, qui vont jusqu'aux pointes */for(const [a,b,o] of PL_)pan(u=>a+pd(u),u=>b+pd(u)-.1*u,`rgba(40,40,84,${o})`);
  pan(()=>.86,()=>1.1,ton('nuit',.46));pan(()=>-1.1,()=>-.86,ton('nuit',.34));c.restore();
  /* l'emblème tissé dedans : il suit la même onde que l'étoffe */
  {const k=w/22;LB.tisse(c,FANAL,(a,b)=>{const u=.42+b*k/h,s=a*k*2/w,d=pd(u);let l=onde(u)*.3;for(const [p,q,o] of PL_)if(s>p+d&&s<q+d-.1*u)l-=o*1.3;return[X(u,s),Y(u),l]},{...TISSU,w:1.3*k})}galon(c,[[x-w*.66,y],[x+w*.66,y]],4,.5,'fer')};
function fond(c,t,o){c.drawImage(F.ciel,-AI,40,1300,370);o=o||{};const d=Math.sin(t*.05)*40;
  c.drawImage(F.n0,-270-70+d*.4,284-HN,1500,164);c.drawImage(F.tours,-AI,236,1300,170);
  /* fanaux de la Couronne */for(const [x,y,s,n,k] of CO)if(k){const Y=y+12*s-109*s,rp=o.rep?o.rep(x):0,p=Math.min(1,.6+.4*Math.sin(t*1.300+x)*(1-rp)+.4*rp);LB.da.glow(c,x,Y,(40*s+14)*(1+1.600*rp),K7.HA[n],Math.min(1,.85*p+.15*rp));if(rp>.02){for(let i=0;i<2;i++){const q=(1-rp)*46*s*2+i*9;c.strokeStyle=`rgba(${K7.HA[n]},${rp*(.8-.35*i)})`;c.lineWidth=2.200-i;c.beginPath();c.ellipse(x,Y,12+q*1.250,6+q*.6,0,0,TAU);c.stroke()}}c.fillStyle='#fff';c.globalAlpha=.8*p;c.fillRect(x-1.200,Y-3*s,2.400,7*s);c.globalAlpha=1}
  c.drawImage(F.n1,-270+20-d,322-HN,1500,126);VOLS(c,t,250,214,6,.8);c.drawImage(F.n2,-270-30+d*1.600,362-HN,1500,86);
  /* le son passe sur la mer de nuages : des crêtes claires, qui s'éloignent */for(const e of o.ondes||[])if(e>0&&e<1){const R_=70+e*860,a=Math.pow(1-e,1.300);c.save();c.beginPath();c.rect(-AI,296,1300,130);c.clip();for(const [dr,w,al] of [[0,7,.5],[-10,2.500,.95],[-34,4,.26]]){c.strokeStyle=`rgba(255,250,238,${al*a})`;c.lineWidth=w*(1+e);c.beginPath();c.ellipse(CX,352,Math.max(1,R_+dr),Math.max(1,(R_+dr)*.15),0,0,TAU);c.stroke()}c.restore()}}
function avant(c,t){const r=rn(51);for(let i=0;i<44;i++){const x=-AI+((r()*1300+t*(5+r()*9))%1300),y=((r()*H-t*(2+r()*5))%H+H)%H,z=.7+r()*1.700,s=.5+.5*Math.sin(t*(1+r())+i),q=Math.max(0,1-Math.abs(x-CX)/520);c.fillStyle=`rgba(255,248,232,${(.12+.6*q)*s})`;c.fillRect(x+Math.sin(t*.6+i)*9,y,z,z)}
  BRUME(c,500,34,.1,t*9,'210,215,240',5)}
return{fond,avant,oriflamme,F,LU,arc}})();
const NB=K6.R.nuit;
const VOLS=(c,t,x,y,n,s)=>{for(let i=0;i<n;i++){const a=t*(.16+.02*i)+i*1.700,X=x+Math.cos(a)*(90+i*16)*s,Y=y+Math.sin(a)*24*s+i*7,b=Math.sin(t*7+i*2)*4*s,z=6*s*(1+.2*Math.sin(a));c.strokeStyle='rgba(18,12,40,.9)';c.lineWidth=2*s;c.lineCap='round';c.beginPath();c.moveTo(X-z,Y-b);c.quadraticCurveTo(X-z*.3,Y-b*.6-1,X,Y);c.quadraticCurveTo(X+z*.3,Y-b*.6-1,X+z,Y-b);c.stroke()}};
const SL=(()=>{const {T,TAU,lp,rn,poly,lueur}=K6,
 AI=170,
 VX=785,
 HY=330,
 DC=1100,
 R0=820,
 HS=300,
 Q={};
const pj=(X,h,Z)=>{const s=DC/(DC-Z);return[VX+(X-VX)*s,HY+(132-h)*s,s]},
 pa=(a,r,h)=>pj(VX+Math.cos(a)*r,h,Math.sin(a)*r);
const DEG=Math.PI/180,
 AX=[-123.75,-101.25,-78.75,-56.25,-33.75,-18.5,18.5,37.5,60,82.5,105,127.5],
 AC=i=>(AX[i+6]-90)*DEG;
const RAIS=[[452,330,46,112,.2,0],[492,424,20,56,.16,1.3],[404,238,16,48,.12,2.1]],
 lame=([x0,x1,w0,w1,a])=>LB.cacheLayer(480,640,c=>{c.translate(-110,150);const g=c.createLinearGradient(x0,-20,x1,476);g.addColorStop(0,`rgba(236,236,255,${a*1.5})`);g.addColorStop(.6,`rgba(220,224,255,${a*.8})`);g.addColorStop(1,'rgba(210,216,255,0)');c.globalAlpha=.26;for(const e of [1.25,1,.78,.55,.34])poly(c,[[x0-w0*e,-150],[x0+w0*e,-150],[x1+w1*e,480],[x1-w1*e,480]],g);c.globalAlpha=1;if(a===.2){c.translate(336,458);c.scale(1,.13);const h=c.createRadialGradient(0,0,10,0,0,190);h.addColorStop(0,'rgba(226,228,255,.34)');h.addColorStop(1,'rgba(226,228,255,0)');c.fillStyle=h;c.fillRect(-190,-190,380,380)}},{jet:true,k:.7});
function rais(c,t,s){c.save();c.globalCompositeOperation='screen';RAIS.forEach((q,i)=>{c.globalAlpha=(.82+.18*Math.sin(t*.45+q[5]))*(1-.45*(s.roi||0));c.drawImage(Q.r[i],110,-150,480,640)});c.restore();
  const r=rn(19);for(let i=0;i<40;i++){const u=((r()+t*(.012+r()*.02))%1),z=r()*2-1,x=lp(452,330,u)+z*lp(40,100,u)+8*Math.sin(t*.5+i),y=-20+u*480;c.fillStyle=`rgba(255,250,236,${(.2+.6*r())*Math.sin(Math.PI*u)*(.5+.5*Math.sin(t*(.8+r())+i))})`;const q=.8+r()*1.6;c.fillRect(x,y,q,q)}}
function voiles(c,t){for(const [i,h,ph,v] of [[-5,150,0,.5],[-4,126,1.7,.54],[-3,112,3.1,.58]]){const z=pa(AC(i),R0-60,HS+190),s=z[2];S7.oriflamme(c,z[0],z[1],34*s*1.15,h*s*1.5,t*.8+ph,ph,v)}}
const LO=[['VI',1,2.66],['I',1,2.93],['II',0,3.3],['III',1,2.4],['IV',0,5.95],['V',0,.42]];
const eclat=n=>{const h=K7.HA[n].split(',').map(Number);return[[0,.3],[0,.62],[0,1],[.42,1],[.8,1]].map(([b,k])=>'#'+h.map(v=>Math.round((v*k)*(1-b)+255*b).toString(16).padStart(2,'0')).join(''))};
const MUET=['#0a0c1c','#161a30','#262b46','#3f4666','#6a7190'],
 loge=(n,on)=>S7.F['loge'+n]||(S7.F['loge'+n]=LB.cacheLayer(52,52,c=>{c.fillStyle='rgba(6,6,20,.6)';c.beginPath();c.arc(26,29,21,0,TAU);c.fill();LB.joyau.serti(c,26,26,12.4,{e:7,k:1.6,T:v=>T('or7',v),v:.46,n:14,droit:1,g:0,sd:5,tons:on?eclat(n):MUET})},{k:1.6}));
function logements(c,t,rep){for(const [n,on,a] of LO){const z=pa(a,609,0),x=z[0],y=z[1],s=z[2],p=on?.5+.2*Math.sin(t*1.3+a*3)+.5*rep(x):0;if(x<-200||x>1160)continue;if(on)LB.da.glow(c,x,y,(26+30*rep(x))*s,K7.HA[n],.5*p);c.save();c.translate(x,y);c.scale(s,s*.24);c.drawImage(loge(n,on),-26,-26,52,52);c.restore()}}
function lune(c,t,s){/* halo derrière lui : il se découpe */lueur(c,S7.LU[0],S7.LU[1],300,.13+.02*Math.sin(t*.6),'214,220,250')}
return{pj,init(I){K6.R.nuit=NB;Object.assign(S7.F,I);Q.salle=I.salle;Q.r=RAIS.map(lame)},rends(){for(const e of Q.r||[])LB.mem.zero(e);Q.r=null;Q.salle=null;for(const n in S7.F){LB.mem.zero(S7.F[n]);delete S7.F[n]}},fond(c,t){c.save();c.translate((SL.cx-480)*.16,0);S7.fond(c,t);lune(c,t);c.restore();c.drawImage(Q.salle,-AI,48,1300,542);logements(c,t,()=>0);voiles(c,t)},avant(c,t,pres){S7.avant(c,t);const g=c.createRadialGradient(560,250,300,560,250,760);g.addColorStop(0,'rgba(8,7,22,0)');g.addColorStop(1,'rgba(8,7,22,.55)');c.fillStyle=g;c.fillRect(-AI,-140,1300,740)},rais,cx:480}})();
const MENU7=(()=>{const cl=u=>Math.max(0,Math.min(1,u)),
 lp=(a,b,u)=>a+(b-a)*u;
const place=A=>168-146*Math.min(1,A.E/120);
function ombre(A,dessin,o){const v=A.calque(dessin,o),e=v.e,w=e.width,h=e.height,k=o.k||A.S;
    const plein=LB.vol.mk(w,h),p=plein.getContext('2d');p.drawImage(e,0,0);p.globalCompositeOperation='source-in';p.fillStyle='#000';p.fillRect(0,0,w,h);
    const s=A.lisere(plein,o.fond,o.rive,o.dx*k,o.dy*k,o.a),q=s.getContext('2d');q.globalCompositeOperation='source-atop';q.globalAlpha=o.mat||.1;q.drawImage(e,0,0);q.globalAlpha=1;
    q.globalCompositeOperation='destination-in';q.scale(k,k);q.translate(-v.x,-v.y);(o.masque||[]).forEach(f=>{q.fillStyle=f(q);q.fillRect(v.x,v.y,v.w,v.h)});
    LB.mem.zero(plein);LB.mem.zero(e);return{...v,e:s,bx:LB.vol.decoupe(s)}}
const nuit=(rgb,a)=>LB.cacheLayer(480,270,c=>{const g=c.createRadialGradient(0,0,.25,0,0,1);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},0)`);c.translate(240,100);c.scale(170,86);c.fillStyle=g;c.fillRect(-1,-1,2,2)},{k:.5});
function veilleur(c,x,y,t,R,rgb){
    /* sa lanterne éclaire la dalle où il se tient */c.save();c.globalCompositeOperation='screen';c.translate(x+30,y+4);c.scale(104,17);{const g=c.createRadialGradient(0,0,0,0,0,1),a=.3+.03*Math.sin(t*1.3);g.addColorStop(0,`rgba(255,196,104,${a})`);g.addColorStop(.5,`rgba(255,180,90,${a*.4})`);g.addColorStop(1,'rgba(255,180,90,0)');c.fillStyle=g;c.fillRect(-1,-1,2,2)}c.restore();
    c.fillStyle=`rgba(${rgb},.36)`;c.beginPath();c.moveTo(x-20,y);c.quadraticCurveTo(x,y-5,x+20,y);c.lineTo(x-24,y+40);c.quadraticCurveTo(x-44,y+46,x-62,y+40);c.closePath();c.fill();
    LB.watcherShadow(c,x,y);LB.drawWatcher(c,x,y,'idle',t,{glow:.45,breath:!R})}
return{cl,lp,place,ombre,nuit,veilleur}})();
const APPELS=()=>[SL.init,SL.rends,SL.fond,SL.rais,SL.avant,SL.pj,MENU7.nuit,MENU7.veilleur,MENU7.place];
return {SL,MENU7,APPELS}})();
