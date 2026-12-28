/* ---------- les films : l'intro, l'entrée de la phase I ----------
   Fabriqué par tools/c7_films.py d'après les planches validées (docs/planches/src-c7-films), ne pas retoucher ici. */
const C7FI=IM=>{'use strict';
const LC=[];
const CAL=(...a)=>{const e=TARD(...a);LC.push(e);return e};
const NEUF=()=>{const e=document.createElement('canvas');LC.push(e);return e};
const rends=()=>{for(const e of LC)LB.mem.zero(e);LC.length=0};
const K4=(()=>{const D=LB.da,
 V=LB.vol,
 {TAU,cl,ez,lp,rn,lg,poly,brush:B}=D,
 {ramp,css,mx}=V;
const E=170;
const R={
  pierre:['#071229','#10244a','#1d3d6b','#356391','#5f96b8','#a3cfdc','#e8f5ee'],
  loin:['#214a7c','#386a9a','#5a8fb5','#86b6cb','#b5d6dc','#e6f1e6'],
  glace:['#0d3565','#1c5f94','#3f96bf','#86cfe0','#c9f0f2','#fbfff6'],
  neige:['#3b6f9f','#6ba0c2','#a2cbdb','#d6ebec','#f8fcf1'],
  fer:['#050b18','#0d1a2e','#1a3048','#31506c','#6f9db6','#cfe6ea'],
  robe:['#050d1e','#0b1c36','#142f52','#214a74','#3c7299','#8fc0d2','#e2f3ee'],
  bois:['#0b0d16','#1a1b28','#2e2c38','#4a4248','#75645c','#b39a80'],
  or:['#1d1410','#4a3320','#7d5a32','#b48a4c','#e6c886','#fff3cf'],
  chaud:['#3a1c12','#8a4a20','#d98a38','#ffc768','#fff0c0']};
const T=(r,v,a)=>css(ramp(R[r],v),a==null?1:a);
const lisse=(c,P,ferme)=>{const n=P.length;c.beginPath();if(ferme){c.moveTo((P[n-1][0]+P[0][0])/2,(P[n-1][1]+P[0][1])/2);for(let i=0;i<n;i++){const q=P[(i+1)%n];c.quadraticCurveTo(P[i][0],P[i][1],(P[i][0]+q[0])/2,(P[i][1]+q[1])/2)}c.closePath()}
  else{c.moveTo(P[0][0],P[0][1]);for(let i=1;i<n-1;i++)c.quadraticCurveTo(P[i][0],P[i][1],(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2);c.lineTo(P[n-1][0],P[n-1][1])}};
const ligne=(c,P,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';lisse(c,P);c.stroke()};
const brise=(c,P,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()};
function rangs(c,p,b,hh,sw,vf,seed,o){o=o||{};const r=rn(seed),rr=o.r||'pierre',J=o.j||1.4;c.save();if(p)c.clip(p);c.fillStyle=T(rr,o.joint==null?.06:o.joint);c.fillRect(b[0],b[1],b[2],b[3]);
  for(let y=b[1]-r()*hh*.4;y<b[1]+b[3];){const h=hh*(.84+r()*.32);for(let x=b[0]-r()*sw;x<b[0]+b[2];){const w=sw*(.6+r()*.8),m=x+w/2,v=vf(m,y+h/2)+(r()-.5)*(o.bruit==null?.1:o.bruit),j=J/2;
      const q=[[x+j,y+j+r()],[x+w-j,y+j+r()],[x+w-j-r(),y+h-j],[x+j+r(),y+h-j]];poly(c,q,T(rr,v));
      c.fillStyle=T(rr,v+.2,.75);c.fillRect(x+j+1,y+j+.3,w-J-2,J*.8);if(r()<.6){c.fillStyle=T(rr,v-.12,.6);c.fillRect(x+j+1,y+h-J*1.6,w-J-2,J)}
      if(r()<.35){const u=x+w*(.2+r()*.5);c.fillStyle=T(rr,v+(r()<.5?.12:-.12),.6);poly(c,[[u,y+h*.35],[u+w*.24,y+h*.3],[u+w*.18,y+h*.6],[u-2,y+h*.62]],c.fillStyle)}
      x+=w}y+=h}
  B(c,null,b,Math.round(b[2]*b[3]/900),T(rr,.95,o.touche==null?.13:o.touche),seed*3+1,o.an==null?-.3:o.an,hh*1.6,hh*.16);B(c,null,b,Math.round(b[2]*b[3]/800),T(rr,0,.2),seed*5+1,o.an==null?-.3:o.an,hh*1.8,hh*.22);c.restore()}
function neige(c,x0,x1,y,h,seed,s){const r=rn(seed),w=x1-x0,n=Math.max(3,Math.round(w/16)),H=[],L=[];for(let i=0;i<=n;i++){const u=i/n,e=Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,u*.96+.02))),.35);H.push([x0-3+(w+6)*u,y-h*e*(.65+r()*.5)]);L.push([x1+3-(w+6)*u,y+h*(.12+r()*.42)])}
  const P=H.concat(L);lisse(c,P,1);c.fillStyle=T('neige',.42);c.fill();c.save();c.clip();c.translate((s||1)*-1.2,-h*.3);lisse(c,P,1);c.fillStyle=T('neige',.74);c.fill();c.translate((s||1)*2,-h*.26);lisse(c,P,1);c.fillStyle=T('neige',.98);c.fill();c.restore()}
function glacons(c,x0,x1,y,len,seed,pas){const r=rn(seed);for(let x=x0+r()*6;x<x1;x+=(pas||7)*(.5+r()*1.2)){const l=len*(.25+r()*r()*1.1),w=1.4+l*.07;poly(c,[[x-w,y],[x+w,y],[x+.3,y+l]],T('glace',.5));poly(c,[[x,y],[x+w,y],[x+.3,y+l]],T('glace',.86));if(l>len*.6){c.fillStyle=T('glace',1,.9);c.fillRect(x+w*.3,y,.8,l*.45)}}}
function tour(c,x,by,s,o){o=o||{};const side=o.side||1,Rp=o.R||R.pierre,Rt=o.Rt||R.pierre,base={eye:-60,D:420,side,R:Rp},f=o.fin||1;c.save();c.translate(x,by-8*s);c.scale(s,s);let v;
  const lum=(k,b)=>a=>b+.1*Math.cos(a)+k*Math.pow(Math.max(0,(Math.sin(a)*side-.1)/.9),1.3);
  V.revol(c,{...base,prof:y=>27-(8-y)*.08,y0:8,y1:-6,hh:6.5*f,sw:11*f,seed:3+x|0,lum:lum(.62,.2)});
  V.revol(c,{...base,prof:y=>15+(y+80)/76*6.5,y0:-5,y1:-81,hh:7.4*f,sw:10*f,seed:13+x|0,lum:lum(.7,.17)});
  v=V.revol(c,{...base,prof:y=>22,y0:-84,y1:-92,hh:4,sw:7*f,seed:23+x|0,lum:lum(.6,.26)});V.arete(c,v,-92,Rp,side,1.1,1.1);
  V.revol(c,{...base,prof:y=>14.6,y0:-92,y1:-123,hh:5.4*f,sw:7*f,seed:33+x|0,lum:lum(.7,.17)});
  c.fillStyle=o.baie||T('pierre',.02);c.fill(new Path2D('M-6 -97V-111Q-6 -119 0 -119Q6 -119 6 -111V-97Z'));c.strokeStyle=css(ramp(Rp,.8));c.lineWidth=1.1;c.stroke(new Path2D('M'+(side*6)+' -97V-111Q'+(side*6)+' -119 0 -119'));
  v=V.revol(c,{...base,R:Rt,prof:y=>20,y0:-124,y1:-128,hh:4,sw:6*f,seed:43+x|0,lum:lum(.6,.16)});
  V.revol(c,{...base,R:Rt,prof:y=>{const u=(-127-y)/49;return Math.max(.8,20*(1-u)*(1-.42*Math.sin(Math.PI*u)*.55))},y0:-127,y1:-176,hh:4.1*f,sw:4.6*f,j:.35,bruit:.16,ecaille:1,seed:53+x|0,lum:lum(.62,.14)});
  if(o.neige!==0){/* neige sur le versant du toit, sur la collerette ; glaçons dessous */
    c.fillStyle=T('neige',.95);c.fill(new Path2D(side>0?'M0 -178Q3 -160 12 -141Q17 -132 20 -129Q12 -131 9 -127Q6 -133 3 -129Q0 -138 -3 -134Q-2 -160 0 -178Z':'M0 -178Q-3 -160 -12 -141Q-17 -132 -20 -129Q-12 -131 -9 -127Q-6 -133 -3 -129Q0 -138 3 -134Q2 -160 0 -178Z'));
    c.fillStyle=T('neige',.45);c.fill(new Path2D(side>0?'M0 -178Q-3 -160 -9 -144Q-6 -146 -3 -136Q-1 -160 0 -178Z':'M0 -178Q3 -160 9 -144Q6 -146 3 -136Q1 -160 0 -178Z'));
    glacons(c,-20,20,-123.5,9,77+x|0,3.2);neige(c,-21,21,-92.5,3.4,91+x|0,side);glacons(c,-21,21,-84,12,97+x|0,3.6)}
  c.restore()}
const lueur=D.glow;
const voile=(c,y0,y1,col,a0,a1,x0,x1)=>{c.fillStyle=lg(c,0,y0,0,y1,[[0,css(col,a0)],[1,css(col,a1)]]);c.fillRect(x0==null?-E:x0,Math.min(y0,y1),(x1==null?1300:x1-x0),Math.abs(y1-y0))};
return{E,R,T,D,V,TAU,cl,ez,lp,rn,lg,poly,B,css,ramp,mx,ligne,brise,rangs,neige,tour,lueur,voile}})();
const K6=(()=>{const {TAU,cl,ez,lp,rn,lg,poly,brush:B}=LB.da,
 {ramp,css}=LB.vol,
 {ligne,brise}=K4;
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
const T=(r,v,a)=>css(ramp(R[r],v),a==null?1:a),
 P=d=>typeof d==='string'?new Path2D(d):d,
 kM=m=>Math.min(LB.dpr,m||2);
const boite=d=>{const n=(d.match(/-?\d*\.?\d+/g)||[]).map(Number);let a=1e9,b=1e9,e=-1e9,f=-1e9;for(let i=0;i+1<n.length;i+=2){a=Math.min(a,n[i]);e=Math.max(e,n[i]);b=Math.min(b,n[i+1]);f=Math.max(f,n[i+1])}return[a,b,e-a,f-b]};
function piece(c,d,v,o){o=o||{};const p=P(d),bb=o.bb||boite(d),r=o.r||'acier',n=o.n||4,s=o.w||Math.min(bb[2],bb[3])*.085,f=o.far?.55:1,sx=o.sx||-1,sd=(Math.abs(bb[0]*7+bb[1]*3)+301)|0;
  c.fillStyle=T(r,v-.3*f);c.fill(p);c.save();c.clip(p);for(let k=1;k<=n;k++){c.save();c.translate(sx*k*s,-k*s*.55);c.fillStyle=T(r,v-.3*f+k/n*.42*f);c.fill(p);c.restore()}
  const q=o.t==null?1:o.t;if(q){B(c,null,bb,Math.round(q*bb[2]*bb[3]/190)+3,T(r,1,.09),sd,o.an==null?-1.2:o.an,15,2.2);B(c,null,bb,Math.round(q*bb[2]*bb[3]/220)+3,T(r,0,.2),sd+9,o.an==null?-1.05:o.an,13,2.6)}
  const g=[bb[0]-60,bb[1]-60,bb[2]+120,bb[3]+120],band=(dx,dy,col)=>{const z=new Path2D();z.rect(...g);z.addPath(p,new DOMMatrix().translate(dx,dy));c.fillStyle=col;c.fill(z,'evenodd')},e=o.e||1.6;
  band(sx*e,-e*.65,T(r,v-.34*f,.8));band(-sx*e,e*.65,T(r,Math.min(1,v+.34*f),o.ar==null?.9:o.ar));if(o.sur)o.sur();c.restore();return p}
const cale=(w,h,ox,oy,f,k)=>{const L=CAL(w,h,c=>{c.translate(ox,oy);f(c)},{k:kM(k)});L._b=[-ox,-oy,w,h];return L};
const pose=(c,L,x,y,a,sx,sy)=>{if(x==null){c.drawImage(L,...L._b);return}c.save();c.translate(x,y);if(a)c.rotate(a);if(sx)c.scale(sx,sy||sx);c.drawImage(L,...L._b);c.restore()};
const bz=(r,k)=>{const q=1-k,a=q*q*q,b=3*q*q*k,d=3*q*k*k,e=k*k*k;return[a*r[0][0]+b*r[1][0]+d*r[2][0]+e*r[3][0],a*r[0][1]+b*r[1][1]+d*r[2][1]+e*r[3][1]]};
const galon=(c,L,w,v,r)=>{r=r||'laiton';v=v||.5;ligne(c,L,T(r,.05),w+1.6);ligne(c,L,T(r,v),w);ligne(c,L.map(q=>[q[0]-.4,q[1]-w*.26]),T(r,v+.34),w*.34)};
const fen=(c,L,w,r)=>{r=r||'acier';ligne(c,L,T(r,.01),w||2.2);ligne(c,L.map(q=>[q[0]-.5,q[1]+(w||2.2)*.8]),T(r,.86,.7),1)};
const lueur=(c,x,y,r,a,rgb)=>{rgb=rgb||'154,92,255';LB.da.glow(c,x,y,r,rgb,a)};
function chaineT(x,y,a,l,o){const n=o.n||18,s=l/n,t=o.t||0,P=[[x,y,a]];let A=a;for(let i=1;i<=n;i++){const u=i/n;A=a+(o.curl||0)*Math.pow(u,o.pw||1.6)+(o.amp==null?.35:o.amp)*u*Math.sin(t*(o.vit||1.5)-u*(o.k||4)+(o.ph||0))+(o.s||0)*Math.sin(u*Math.PI);x+=Math.cos(A)*s;y+=Math.sin(A)*s;P.push([x,y,A])}return P}
function ruban(c,P,w,o){const n=P.length-1,r=o.r||'ombre',v=o.v==null?.4:o.v,L=o.lum||[-.6,-.8],W=i=>w*Math.pow(1-i/n,o.eff||.8)*(o.bulb?1+.18*Math.sin(i*1.9):1)*(o.wi?o.wi[i]:1)+(o.min||.5),
  bord=(k0,k1,col)=>{c.fillStyle=col;c.beginPath();for(let i=0;i<=n;i++){const p=P[i],z=W(i)*k0;i?c.lineTo(p[0]-Math.sin(p[2])*z,p[1]+Math.cos(p[2])*z):c.moveTo(p[0]-Math.sin(p[2])*z,p[1]+Math.cos(p[2])*z)}for(let i=n;i>=0;i--){const p=P[i],z=W(i)*k1;c.lineTo(p[0]-Math.sin(p[2])*z,p[1]+Math.cos(p[2])*z)}c.fill()};
  bord(-1,1,T(r,v-.3));
  /* modelé : la bande claire reste du côté de la source, quel que soit l'enroulement */
  for(const [k,z,dv,al] of [[.86,.05,-.1,1],[.8,.42,.1,1],[.7,.56,.3,.9]]){c.fillStyle=T(r,v+dv,al);c.beginPath();const S=P.map((p,i)=>{const nx=-Math.sin(p[2]),ny=Math.cos(p[2]),d=nx*L[0]+ny*L[1],q=Math.max(-1,Math.min(1,d*3));return[p,nx*q,ny*q,W(i),Math.min(1,Math.abs(d)*3)]});S.forEach(([p,a,b,w],i)=>i?c.lineTo(p[0]+a*w*k,p[1]+b*w*k):c.moveTo(p[0]+a*w*k,p[1]+b*w*k));for(let i=n;i>=0;i--){const [p,a,b,w]=S[i];c.lineTo(p[0]+a*w*z,p[1]+b*w*z)}c.fill()}
  if(o.suc&&w>2.4){const s=o.suc;for(let i=2;i<n-1;i+=w>7?1:2){const p=P[i],z=W(i),q=z*.36;if(q<.7)continue;const X=p[0]-Math.sin(p[2])*z*.66*s,Y=p[1]+Math.cos(p[2])*z*.66*s;c.fillStyle=T(r,v+.34);c.beginPath();c.ellipse(X,Y,q*1.1,q*.72,p[2],0,TAU);c.fill();c.fillStyle=o.lueS?T('lum',.5+.4*o.lueS):T(r,.03);c.beginPath();c.ellipse(X,Y,q*.62,q*.38,p[2],0,TAU);c.fill()}}
  /* reflets mouillés : courts, posés sur le dos */
  if(o.mou!==0){c.strokeStyle=T(r,1,.75);c.lineCap='round';for(let i=1;i<n-2;i+=4){const p=P[i],q=P[i+1],nx=-Math.sin(p[2]),ny=Math.cos(p[2]),d=nx*L[0]+ny*L[1]>0?1:-1,z=W(i)*.62*d;if(W(i)<1.6)break;c.lineWidth=Math.max(.6,W(i)*.13);c.beginPath();c.moveTo(p[0]+nx*z,p[1]+ny*z);c.lineTo(q[0]-Math.sin(q[2])*W(i+1)*.62*d,q[1]+Math.cos(q[2])*W(i+1)*.62*d);c.stroke()}}
  return P}
function oeil(c,x,y,s,ou,rx,ry,a,o){o=o||{};c.save();c.translate(x,y);c.rotate(a||0);c.scale(s,s);c.fillStyle=T('ombre',.1);c.beginPath();c.ellipse(0,0,13,10.5,0,0,TAU);c.fill();c.strokeStyle=T('ombre',.62);c.lineWidth=1.5;c.beginPath();c.ellipse(0,0,12.4,9.8,0,Math.PI*1.02,Math.PI*1.8);c.stroke();
  const h=7.6*ou;if(h>.4){const F=new Path2D('M-10.5 0Q0 '+(-h*1.5)+' 10.5 0Q0 '+h*1.5+' -10.5 0Z');c.save();c.clip(F);c.fillStyle='#e9ddf2';c.fillRect(-12,-12,24,24);c.fillStyle='rgba(60,20,90,.4)';c.fillRect(-12,-12,24,8.6-h*.4);
    c.fillStyle=T('lum',.12);c.beginPath();c.arc(rx*4,ry*2,6,0,TAU);c.fill();c.fillStyle=T('lum',.5);c.beginPath();c.arc(rx*4,ry*2,5,0,TAU);c.fill();c.fillStyle=T('lum',.74);c.beginPath();c.arc(rx*4-1,ry*2-1.2,3.4,0,TAU);c.fill();c.fillStyle='#06030c';c.beginPath();c.ellipse(rx*4,ry*2,1.5,4.8,0,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(rx*4-2.2,ry*2-2.4,1.2,0,TAU);c.fill();c.restore();c.strokeStyle=T('ombre',.02);c.lineWidth=1.5;c.stroke(F)}
  else{c.strokeStyle=T('ombre',.01);c.lineWidth=1.8;c.beginPath();c.moveTo(-10,0);c.quadraticCurveTo(0,3,10,0);c.stroke()}c.restore()}
function eclat(c,L,m,v,o){o=o||{};const n=L.length,lx=-.62,ly=-.78,r=o.r||'obs';for(let i=0;i<n;i++){const a=L[i],b=L[(i+1)%n],ex=b[0]-a[0],ey=b[1]-a[1],l=Math.hypot(ex,ey)||1;let nx=ey/l,ny=-ex/l;const q=[(a[0]+b[0])/2-m[0],(a[1]+b[1])/2-m[1]];if(nx*q[0]+ny*q[1]<0){nx=-nx;ny=-ny}const d=nx*lx+ny*ly,k=(d>0?.16+.4*d*d:.1*d)*(o.ct==null?1:o.ct);const col=T(r,cl(v+k+((i*7)%5-2)*.018));c.fillStyle=col;c.strokeStyle=col;c.lineWidth=.6;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(m[0],m[1]);c.closePath();c.fill();c.stroke();
    if(d>.25){c.strokeStyle=T(r,Math.min(1,v+.5*(o.ct||1)),.55+.45*d);c.lineWidth=o.ar||1.2;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}}
  /* reflet de verre */if(o.ref!==0){const a=L[0],b=L[1];c.fillStyle=T(r,.9,.32);c.beginPath();c.moveTo(lp(a[0],m[0],.25),lp(a[1],m[1],.25));c.lineTo(lp(b[0],m[0],.35),lp(b[1],m[1],.35));c.lineTo(lp(b[0],m[0],.6),lp(b[1],m[1],.6));c.closePath();c.fill()}}
function chaine(c,L,s,n,v){v=v||.45;for(let i=0;i<n;i++){const u=(i+.5)/n,p=bz(L,u),q=bz(L,Math.min(1,u+.02)),b=bz(L,Math.max(0,u-.02)),a=Math.atan2(q[1]-b[1],q[0]-b[0]);c.save();c.translate(p[0],p[1]);c.rotate(a);const f=i%2;for(const [w,z,d] of [[s*.62,.03,0],[s*.38,v,0],[s*.12,v+.42,-s*.1]]){c.strokeStyle=T('fer',z);c.lineWidth=w;c.beginPath();c.ellipse(0,d,s*1.05,f?s*.2:s*.62,0,0,TAU);c.stroke()}c.restore()}}
const seg=(c,x,y,a,l,w0,w1,m,v)=>{c.save();c.translate(x,y);c.rotate(a);const up=Math.cos(a+.6)>=0?-1:1,g=(k,dy)=>{c.beginPath();c.moveTo(-w0*.55,-w0*k+dy);c.quadraticCurveTo(l*.3,-w0*k*.86+dy,l*.86,-w1*k*1.06+dy);c.quadraticCurveTo(l+w1*.8,0+dy,l*.86,w1*k*1.06+dy);c.quadraticCurveTo(l*.3,w0*k*.86+dy,-w0*.55,w0*k+dy);c.quadraticCurveTo(-w0*1.1,dy,-w0*.55,-w0*k+dy);c.fill()};
  c.fillStyle=T(m,v-.34);g(1,0);c.fillStyle=T(m,v-.04);g(.72,up*w0*.22);c.fillStyle=T(m,v+.2);c.beginPath();c.ellipse(l*.42,up*w0*.5,l*.42,w0*.22,0,0,TAU);c.fill();c.restore()};
const griffe=(c,x,y,a,l,w,k,m,v)=>{c.save();c.translate(x,y);c.rotate(a);const d=(q,z)=>{c.beginPath();c.moveTo(-w*.6,-w*q);c.quadraticCurveTo(l*.5,-w*q*.9,l,k*l*.34);c.quadraticCurveTo(l*.4,w*q*.7+k*l*.06,-w*.6,w*q);c.fill()};c.fillStyle=T(m,v-.3);d(1);const up=Math.cos(a+.6)>=0?-1:1;c.translate(0,up*w*.18);c.fillStyle=T(m,v+.22);d(.5);c.restore()};
function main(c,x,y,a,s,o){const m=o.m||'peau',v=o.v==null?.6:o.v,L=o.L||1,ep=o.ep||1,G=o.G||0,f=o.f==null?.5:o.f,e=o.e==null?.5:o.e,t=o.t||0,k=o.k||1;c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);
  const doigt=(px,py,b,l,w,pl,dv)=>{const S=[[px,py,b]];for(let i=0;i<3;i++){const q=S[i],A=q[2]+pl[i];S[i]=[q[0],q[1],A];S.push([q[0]+Math.cos(A)*l[i],q[1]+Math.sin(A)*l[i],A])}const z=S[3];if(G)griffe(c,z[0],z[1],z[2]+Math.sign(pl[2]||1)*.1,G,w*.72,Math.sign(pl[2]||1),o.g||'corne',.62);for(let i=2;i>=0;i--)seg(c,S[i][0],S[i][1],S[i][2],l[i],w*(1-i*.13),w*(.86-i*.12),m,v+dv-.03*i)};
  /* pouce sous la paume */doigt(4,s*6*ep,s*(.75+.35*e),[8*L,7*L,5*L],3*ep,[0,-s*.25*f,-s*.35*f],-.08);
  const D=[[16,-6.4*s,.86,2.5],[18.4,-2.3*s,1,2.8],[18.6,2.2*s,1.04,2.9],[16.6,6.4*s,.94,2.8]];
  for(let i=0;i<4;i++){const [X,Y,l,w]=D[i],q=f+.07*Math.sin(t*1.2-i*.7)*(o.vie==null?1:o.vie),r=(i-1.5)*s*(.06+.17*e);doigt(X,Y,r,[9.4*l*L,7.4*l*L,5.6*l*L],w*ep,[s*.2*q,s*.8*q,s*.75*q],-.05+.03*i)}
  /* dos : un os par doigt */const p='M-7 -5.6Q4 -9.4 16 -9Q21 -6 21.4 0Q21 7 16.6 9Q4 9.4 -7 5.6Q-9 0 -7 -5.6Z';c.save();c.scale(1,ep);piece(c,p,v,{r:m,w:1.5,n:4,t:.3,e:1});for(let i=0;i<4;i++){const y=D[i][1]*.96;c.strokeStyle=T(m,v-.34,.6);c.lineWidth=1.1;c.beginPath();c.moveTo(1,(y+1.9)*.55);c.lineTo(13.5,y+1.9);c.stroke();c.fillStyle=T(m,v+.26,.8);c.beginPath();c.ellipse(16.6,y-.5,2.1,1.7,0,0,TAU);c.fill()}c.restore();c.restore()}
return{R,T,P,piece,cale,pose,galon,fen,lueur,chaineT,ruban,oeil,eclat,chaine,seg,main,TAU,cl,ez,lp,rn,lg,poly,B,ligne,brise}})();
const BL=(()=>{const {T,poly,cl,lp,rn}=K6;
function fente(c,L,w,un){const q=rn(Math.round(Math.abs(L[0][0]*13+L[0][1]*7+L[1][0]*3))+3),S=[L[0]];for(let i=1;i<L.length;i++){const a=L[i-1],b=L[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),k=(q()-.5)*l*.22,u=.35+q()*.3;S.push([lp(a[0],b[0],u)-(b[1]-a[1])/(l||1)*k,lp(a[1],b[1],u)+(b[0]-a[0])/(l||1)*k],b)}
  const n=S.length-1,W=S.map((_,i)=>{const u=i/n;return un?Math.pow(1-u,.8)*(.8+.4*q()):Math.pow(Math.sin(Math.PI*cl(.06+u*.94)),.7)*(.75+.5*q())}),N=S.map((p,i)=>{const a=S[Math.max(0,i-1)],b=S[Math.min(n,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[-(b[1]-a[1])/l,(b[0]-a[0])/l]}),f=(k,dx,dy,col,e)=>{const m=e?Math.max(2,Math.round(n*e)):n,z=i=>W[i]*w*k*(e?Math.max(0,1-i/m*(un?1:0)):1);poly(c,S.slice(0,m+1).map((p,i)=>[p[0]+N[i][0]*z(i)+dx,p[1]+N[i][1]*z(i)+dy]).concat(S.slice(0,m+1).map((p,i)=>[p[0]-N[i][0]*z(i)+dx,p[1]-N[i][1]*z(i)+dy]).reverse()),col)};
  f(.8,.7,.9,T('acier',.7,.3));f(1,0,0,T('ombre',0));const A=S[0],Z=S[n],g=c.createLinearGradient(...A,...Z),h=c.createLinearGradient(...A,...Z);if(un){g.addColorStop(0,T('lum',.4));g.addColorStop(.5,T('lum',.18,.8));g.addColorStop(1,T('lum',.1,0));h.addColorStop(0,T('lum',.74));h.addColorStop(.45,T('lum',.5,.2));h.addColorStop(1,T('lum',.4,0))}else for(const [G,a] of [[g,.32],[h,.7]]){G.addColorStop(0,T('lum',a,0));G.addColorStop(.3,T('lum',a,.95));G.addColorStop(.6,T('lum',a,.8));G.addColorStop(1,T('lum',a,0))}
  f(.62,0,.2,g,un?.85:0);f(.24,0,.3,h,un?.6:0)}
function arbre(c,x,y,a,l,w,o){o=o||{};const q=rn(Math.round(Math.abs(x*17+y*31+l*7))+(o.s||1)),go=(x,y,a,l,w,g)=>{const n=Math.max(3,Math.round(l/8)),P=[[x,y]];let A=a;for(let i=0;i<n;i++){A=a+(i%2?1:-1)*(.2+.55*q())+(q()-.5)*.3;const d=l/n*(.6+.8*q());x+=Math.cos(A)*d;y+=Math.sin(A)*d;P.push([x,y])}if(g)for(const i of n>5?[1,3,4]:[1,2]){const s=q()<.5?-1:1;go(...P[i],a+s*(.6+.6*q()),l*(.28+.25*q()),w*.62,g-1)}fente(c,P,w,1)};go(x,y,a,l,w,o.g==null?2:o.g)}
return{arbre,fente}})();
{const {T,poly,rn,lp}=K6;
BL.fente=(c,L,w,un)=>{const q=rn(Math.round(Math.abs(L[0][0]*13+L[0][1]*7+L[1][0]*3))+3),S=[L[0]];for(let i=1;i<L.length;i++){const a=L[i-1],b=L[i],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,k=(q()-.5)*l*.34,u=.35+q()*.3;S.push([lp(a[0],b[0],u)-(b[1]-a[1])/l*k,lp(a[1],b[1],u)+(b[0]-a[0])/l*k],b)}
  const n=S.length-1,W=S.map((_,i)=>{const u=i/n;return(un?Math.pow(1-u,1.1):Math.pow(Math.sin(Math.PI*Math.min(1,.06+u*.94)),.8))*(.55+.75*q())}),N=S.map((p,i)=>{const a=S[Math.max(0,i-1)],b=S[Math.min(n,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[-(b[1]-a[1])/l,(b[0]-a[0])/l]}),
   f=(g,d,k0,k1,dx,dy,col)=>poly(g,S.map((p,i)=>[p[0]+N[i][0]*W[i]*w*k0+dx,p[1]+N[i][1]*W[i]*w*k0+dy]).concat(S.map((p,i)=>[p[0]-N[i][0]*W[i]*w*k1+dx,p[1]-N[i][1]*W[i]*w*k1+dy]).reverse()),col);
  c.save();f(c,0,2.1,2.1,-.3,-.4,'rgba(5,3,12,.2)');f(c,0,.9,.9,.75,.85,T('acier',.72,.42));f(c,0,1,1,0,0,T('ombre',.01));
  const A=S[0],Z=S[n],g=c.createLinearGradient(...A,...Z);if(un){g.addColorStop(0,T('lum',.4,.9));g.addColorStop(.3,T('lum',.26,.5));g.addColorStop(.6,T('lum',.2,0))}else{g.addColorStop(0,T('lum',.2,0));g.addColorStop(.5,T('lum',.34,.7));g.addColorStop(1,T('lum',.2,0))}f(c,0,.1,.62,.2,.3,g);c.restore()};
/* le bord de deux plaques : on voit le fond luire entre elles, plus fort au milieu ; en haut et en bas, elles se touchent. k : force */
BL.sillon=(c,L,w,k)=>{const n=L.length-1,z=i=>w*Math.pow(Math.sin(Math.PI*(.08+.84*i/n)),.8)*(i%2?1.15:.85),f=(a,b,dx,col)=>poly(c,L.map((p,i)=>[p[0]-z(i)*a+dx,p[1]]).concat(L.map((p,i)=>[p[0]+z(i)*b+dx,p[1]+.8]).reverse()),col),A=L[0],Z=L[n],g=c.createLinearGradient(...A,...Z);for(const [u,v,a] of [[0,.2,0],[.3,.4,.8],[.55,.56,1],[.8,.36,.7],[1,.2,0]])g.addColorStop(u,T('lum',v+.12*k,a));f(1.3,1.3,0,T('ombre',.01));f(.35,.95,.3,g)};
BL.arbre=(c,x,y,a,l,w,o)=>{o=o||{};const q=rn(Math.round(Math.abs(x*17+y*31+l*7))+(o.s||1)),go=(x,y,a,l,w,g)=>{const n=Math.max(3,Math.round(l/9)),P=[[x,y]];let A=a;for(let i=0;i<n;i++){A=a+(q()-.5)*1.1;const d=l/n*(.5+q());x+=Math.cos(A)*d;y+=Math.sin(A)*d;P.push([x,y])}if(g){const i=n>4?2:1,s=q()<.5?-1:1;go(...P[i],a+s*(.5+.5*q()),l*(.25+.2*q()),w*.55,0)}BL.fente(c,P,w,1)};go(x,y,a,l*.86,w,o.g==null?2:o.g)}}
const B6=(()=>{const {T,TAU,cl,lp,rn,lg,poly,ligne,brise,piece}=K6;
const chem=L=>{const p=new Path2D();L.forEach((q,i)=>i?p.lineTo(...q):p.moveTo(...q));p.closePath();return p};
const mur=(c,p,b,hh,sw,vf,s,o)=>{K4.R.pc6=K6.R.pierre;K4.R.tu6=['#130b20','#2b1a45','#4b3170','#7253a0','#9f83c8','#cdbbe6','#f1eafa'];K4.rangs(c,p,b,hh,sw,vf,s,{r:'pc6',j:Math.min(1.400,.35+hh*.075),bruit:.09,touche:.1,joint:.03,...o})};
const bb=L=>{const x=L.map(q=>q[0]),y=L.map(q=>q[1]),a=Math.min(...x),b=Math.min(...y);return[a,b,Math.max(...x)-a,Math.max(...y)-b]};
const pan=(c,L,hh,sw,vf,s,o)=>mur(c,chem(L),bb(L),hh,sw,typeof vf==='number'?()=>vf:vf,s,o);
function bloc(c,xa,xb,d,ya,yb,hh,sw,v,s,f){f=f||0;const F=[[xa-f,ya],[xa,yb],[xb,yb],[xb+f,ya]],S=[[xb+f,ya],[xb,yb],[xb+d,yb+d*.12],[xb+d+f,ya-d*.12]],w=xb-xa;
  pan(c,F,hh,sw,(x,y)=>v+.24*Math.pow(cl(1-(x-xa)/w),1.500)-.05*(x-xa)/w,s);pan(c,S,hh,sw*.6,()=>v-.24,s+1);/* l'arête prend la lune pierre par pierre, usée, jamais en bande */const r=rn((xa*13+s*7)|0),X=(u,e)=>[lp(xa-f,xa,u)+e,lp(ya,yb,u)],L=Math.max(1,Math.abs(yb-ya)/hh);for(let i=0;i<L;i++){const a=(i+.08+.1*r())/L,b=Math.min(1,(i+.72+.24*r())/L),e=hh*(.12+.2*r()),k=r();if(k<.18)continue;poly(c,[X(a,0),X(b,0),X(b-.12/L,e),X(a+.1/L,e*(.6+.5*r()))],T('pierre',cl(v+.3+.14*k),.34+.3*k))}for(let i=0;i<L;i++)if(r()<.6){const a=(i+.1)/L,b=(i+.5+.4*r())/L,Z=u=>[lp(xb+f,xb,u),lp(ya,yb,u)];ligne(c,[Z(a),Z(b)],T('pierre',v+.2,.5),Math.max(.7,hh*.06))}}
function corniche(c,xa,xb,d,y,h,v){const r=rn(((xa*7+xb*3+h*11)|0)+9001),n=Math.max(4,Math.round((xb-xa)/(h*1.900))),q=(x0,x1,y0,y1,k,a)=>poly(c,[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],T('pierre',cl(k),a));
  /* l'ombre que la saillie jette sur le mur */c.fillStyle=lg(c,0,y,0,y+h*1.9,[[0,'rgba(6,3,16,.72)'],[.4,'rgba(6,3,16,.36)'],[1,'rgba(6,3,16,0)']]);c.fillRect(xa,y,xb-xa,h*1.900);
  /* les corbeaux : deux pierres en encorbellement, leur joue, leur dessous */for(let i=0;i<n;i++){const x=lp(xa+h*.12,xb-h*.82,i/(n-1)),w=h*.7,k=v-.1+.1*r(),e=h*.13;if(r()<.05&&i&&i<n-1)continue;q(x+w*.12,x+w*.86,y+h*.5,y+h*.98,k-.1);q(x+w*.12,x+w*.12+e*.7,y+h*.5,y+h*.98,k+.08,.8);q(x+w*.12,x+w*.86,y+h*.88,y+h*.98,.03);q(x,x+w,y,y+h*.52,k);q(x,x+e,y,y+h*.52,k+.16,.8);q(x+w-e*.7,x+w,y,y+h*.52,k-.16);q(x,x+w,y+h*.44,y+h*.54,.04);q(x,x+w,y,y+h*.16,.03,.55)}
  /* le bandeau, en pierres jointes, chacune son ton ; la lune sur le dessus, par morceaux */const x0=xa-h*.3,x1=xb+h*.2,m=Math.max(2,Math.round((x1-x0)/(h*3.400)));for(let i=0;i<m;i++){const a=lp(x0,x1,(i+(i?.3*(r()-.5):0))/m),b=lp(x0,x1,(i+1)/m)+h*.6,k=v+.06+.09*r();q(a,Math.min(x1,b),y-h*.8,y,k);if(i)ligne(c,[[a,y-h*.76],[a,y]],T('ombre',.04,.8),Math.max(.7,h*.07));if(r()<.4){const z=lp(a,Math.min(x1,b),.2+.5*r());poly(c,[[z,y],[z+h*.2,y-h*.2],[z+h*.5,y-h*.14],[z+h*.7,y]],T('ombre',.06,.7))}}
  q(x0,x1,y-h*.14,y,.05,.45);for(let x=x0;x<x1;){const l=h*(.7+2.4*r());if(r()<.8)q(x,Math.min(x1,x+l),y-h*.8,y-h*(.7-.06*r()),.78+.14*r(),.45+.35*r());x+=l+h*.14}
  poly(c,[[x1,y],[x1,y-h*.8],[xb+d+h*.2,y-h*.8+d*.12],[xb+d+h*.2,y+d*.1]],T('pierre',v-.24))}
const ogive=(x,y,w,h)=>new Path2D(`M${x-w} ${y}L${x-w} ${y-h*.52}Q${x-w*.9} ${y-h*.84} ${x} ${y-h}Q${x+w*.9} ${y-h*.84} ${x+w} ${y-h*.52}L${x+w} ${y}Z`);
function tourelle(c,x,y,q,h,v,s,o){o=o||{};const g=o.g||1;/* g : taille des pierres */c.save();c.translate(x,y);const base={eye:-60,D:420,side:-1,R:K6.R.pierre},lum=(k,b)=>a=>b+.1*Math.cos(a)+k*Math.pow(Math.max(0,(-Math.sin(a)-.1)/.9),1.300);let z;
  LB.vol.revol(c,{...base,prof:()=>q,y0:0,y1:-h,hh:q*.42*g,sw:q*.62*g,seed:s,lum:lum(.6,v)});z=LB.vol.revol(c,{...base,prof:()=>q*1.220,y0:-h,y1:-h-q*.5,hh:q*.25*g,sw:q*.4*g,seed:s+3,lum:lum(.6,v+.06)});LB.vol.arete(c,z,-h-q*.5,K6.R.pierre,-1,1,1);
  /* la couronne porte sur des corbeaux, tout autour du fût ; le pied s'élargit et suit le rond */if(q>=20){const by=th=>-h+q*1.22*(60-h)/420*Math.cos(th),n=11;{/* le dessous de la couronne, plein, derrière les corbeaux : on voyait le ciel entre eux */const L=[],M=[];for(let i=0;i<=16;i++){const t=-PI/2+PI*i/16;L.push([Math.sin(t)*q*1.19,by(t)-2]);M.push([Math.sin(t)*q*1.0,by(t)+q*.16])}poly(c,L.concat(M.reverse()),T('ombre',.1))}for(let i=0;i<=n;i++){const t0=-1.5+3*i/(n+1)+.03,t1=t0+3/(n+1)*.56,m=(t0+t1)/2,H_=q*.24,p=(t,R_,dy)=>[Math.sin(t)*R_,by(t)+dy];poly(c,[p(t0,q*1.17,-1),p(t1,q*1.17,-1),p(t1,q*1.02,H_),p(t0,q*1.02,H_)],T('pierre',cl(v+.12-.2*Math.sin(m))));poly(c,[p(t1,q*1.17,-1),p(t1+.07,q*1.17,-1),p(t1+.07,q*1.0,H_),p(t1,q*1.02,H_)],T('ombre',.05,.75))}{const L=[],M=[];for(let i=0;i<=14;i++){const t=-PI/2+PI*i/14;L.push([Math.sin(t)*q*1.2,by(t)-1]);M.push([Math.sin(t)*q*1.03,by(t)+q*.1])}poly(c,L.concat(M.reverse()),'rgba(5,3,14,.42)')}}
  if(o.pied)LB.vol.revol(c,{...base,prof:()=>q*1.08,y0:0,y1:-11,hh:12,sw:q*.22,seed:s+11,lum:lum(.6,v+.08)});
  LB.vol.revol(c,{...base,R:K4.R.tu6,prof:Y=>{const u=(-h-q*.5-Y)/(q*2.900);return Math.max(.6,q*1.260*(1-u)*(1-.2*Math.sin(Math.PI*u)))},y0:-h-q*.5,y1:-h-q*3.400,hh:q*.3*g,sw:q*.34*g,j:.35,bruit:.14,ecaille:1,seed:s+7,lum:lum(.62,.14)});
  if(o.fen){/* une baie creusée : cintre de pierre, joue éclairée du dedans, la lumière au fond */const X=-q*.24,Y=-h*.7+q*.6,w=q*.2,H_=q*.92;c.fillStyle=T('pierre',.62);c.fill(ogive(X,Y+1.5,w*1.55,H_*1.16));c.fillStyle=T('pierre',.12);c.fill(ogive(X,Y,w*1.08,H_));c.save();c.clip(ogive(X,Y,w*1.08,H_));c.fillStyle=T('lum',.3);c.fillRect(X+w*.45,Y-H_,w,H_);const g=c.createLinearGradient(0,Y-H_,0,Y);g.addColorStop(0,T('lum',.34));g.addColorStop(.7,T('lum',.74));g.addColorStop(1,T('lum',.6));c.fillStyle=g;c.fill(ogive(X-w*.12,Y-1.5,w*.66,H_*.84));c.fillStyle=T('ombre',.03);c.fillRect(X-w*.2,Y-H_,w*.18,H_);c.restore();c.fillStyle=T('pierre',.8);c.fillRect(X-w*1.7,Y,w*3.4,2)}c.restore()}
const TOIT=['#130b20','#2b1a45','#4b3170','#7253a0','#9f83c8','#cdbbe6','#f1eafa'];
const REP={};
function tour(c,x,by,s,o){o=o||{};const T_=LB.vol.tour6(c,{x,y:by,s,hy:by-84*s,porte:o.pt,R:{...K6.R,toit:TOIT},...o});REP[o.lieu||'']=T_;return T_}
function rempart(c,H,Bs,v,s,o){o=o||{};for(let i=0;i<H.length-1;i++){const a=H[i],b=H[i+1],p=Bs[i],q=Bs[i+1],ha=p[1]-a[1],hb=q[1]-b[1],m=(ha+hb)/2,vi=typeof v==='function'?v(i):v;pan(c,[a,b,q,p],Math.max(2.400,m/(o.r||9)),Math.max(5,m/(o.r||9)*2.100),(x,y)=>vi+.12*(1-(y-Math.min(a[1],b[1]))/(m+30)),s+i*3);
    /* créneaux */let x=a[0];const d=b[0]-a[0],g=Math.sign(d);while((b[0]-x)*g>0){const u=(x-a[0])/d,h=lp(ha,hb,u)*(o.cr||.13),w=h*1.250,y=lp(a[1],b[1],u),y2=lp(a[1],b[1],u+w/Math.abs(d));poly(c,[[x,y+1],[x,y-h],[x+g*w,y2-h],[x+g*w,y2+1]],T('pierre',vi+.14));poly(c,[[x,y-h],[x+g*w,y2-h],[x+g*w,y2-h*.74],[x,y-h*.74]],T('pierre',.95,.8));x+=g*w*1.900}brise(c,[a,b],T('pierre',.9,.8),Math.max(.8,m*.02));brise(c,[[a[0],a[1]+ha*.12],[b[0],b[1]+hb*.12]],T('ombre',.04,.6),Math.max(.8,m*.03))}}
function statue(c,x,y,s,v,o){o=o||{};c.save();c.translate(x,y);c.scale(s*(o.mir?-1:1),s);const R={r:'pierre',t:.7},g=o.mir?1:-1;c.fillStyle='rgba(6,5,16,.5)';c.beginPath();c.ellipse(4,1,34,5,0,0,TAU);c.fill();
  piece(c,'M-24 0L-22 -8L22 -8L24 0Z',v,{...R,w:2,sx:g});piece(c,'M-19 -8L-18 -34L18 -34L19 -8Z',v-.06,{...R,w:3,sx:g});piece(c,'M-23 -34L-21 -40L21 -40L23 -34Z',v+.08,{...R,w:2,sx:g});/* la plaque de bronze : son nom est usé, on n'en devine plus que des creux */{const r=rn(83);c.fillStyle='rgba(6,4,16,.6)';c.fillRect(-9,-26,20,12);const G=c.createLinearGradient(-10,-28,10,-15);for(const [u,k] of [[0,.56],[.4,.34],[1,.16]])G.addColorStop(u,T('laiton',k));c.fillStyle=G;c.fillRect(-10,-27.5,20,12.5);for(let i=0;i<16;i++){c.fillStyle=T(i%3?'laiton':'pierre',.12+.4*r(),.3);c.beginPath();c.ellipse(-9+18*r(),-26.500+10*r(),1+2.5*r(),.5+r(),0,0,TAU);c.fill()}for(const Y of [-23.5,-20.8])for(let X=-6.5;X<6;){const l=1+2.6*r();if(r()<.7){ligne(c,[[X,Y],[X+l,Y]],T('ombre',.05,.6),.9);ligne(c,[[X,Y+.7],[X+l,Y+.7]],T('laiton',.7,.35),.5)}X+=l+.9}for(const [X,Y] of [[-8.6,-26],[8.6,-26],[-8.6,-16.500],[8.6,-16.500]]){c.fillStyle=T('ombre',.05,.8);c.beginPath();c.arc(X+.3,Y+.4,1.1,0,TAU);c.fill();c.fillStyle=T('laiton',.66);c.beginPath();c.arc(X,Y,.8,0,TAU);c.fill()}ligne(c,[[-10,-27.300],[6,-27.300]],T('laiton',.86,.7),.6)}
  piece(c,'M-16 -40Q-19 -70 -13 -90Q-9 -100 0 -101Q11 -100 14 -88Q20 -66 17 -40Z',v,{...R,w:3.400,sx:g});for(const [a,b] of [[-9,-11],[-2,-3],[6,8]]){ligne(c,[[a*.7,-84],[(a+b)/2,-62],[b,-41]],T('pierre',v-.3),1.800);ligne(c,[[a*.7-1.200,-84],[(a+b)/2-1.200,-62],[b-1.200,-41]],T('pierre',v+.26,.7),.9)}
  piece(c,'M-11 -92Q-14 -112 -2 -120Q11 -118 12 -102Q12 -92 7 -88Q-4 -84 -11 -92Z',v+.05,{...R,w:2.600,sx:g});c.fillStyle=T('pierre',.03);c.beginPath();c.ellipse(-3,-101,6,9,-.1,0,TAU);c.fill();
  piece(c,'M-15 -80Q-4 -72 9 -79L8 -71Q-4 -65 -14 -71Z',v+.1,{...R,w:1.600,sx:g});/* sa crosse, taillée dans le même bloc : ombre portée sur la robe, puis trois tons de pierre */ligne(c,[[-3.6,-41],[-3.6,-98]],'rgba(6,4,16,.4)',3.4);for(const [d,w,k] of [[0,4.2,v-.16],[-.5,2.9,v+.06],[-1.3,1,v+.32]]){ligne(c,[[-6+d,-40],[-6.300+d,-84],[-6+d,-128]],T('pierre',cl(k)),w);c.strokeStyle=T('pierre',cl(k));c.lineWidth=w;c.lineCap='round';c.beginPath();c.arc(-13,-128.500+d*.4,7+d,-1.900,.1);c.stroke()}for(const [y,e] of [[-58,1.3],[-73,-1.2],[-112,1.4]])poly(c,[[-6+e*1.6,y-3],[-6+e*.2,y],[-6+e*1.6,y+2]],T('pierre',.12));c.restore()}
const {poteau6:poteau}=LB.vol.matieres6(K6);
function reverbere(c,x,y,s,k,g){c.save();c.translate(x,y);c.scale(s*(g||1)*.82,s*.82);poteau(c,k);c.restore()}
const pilier=(c,x,y,w,h,v)=>{piece(c,`M${x-w} ${y}L${x-w} ${y-h}L${x+w} ${y-h}L${x+w} ${y}Z`,v,{r:'pierre',w:w*.3});piece(c,`M${x-w*1.250} ${y-h}L${x-w*1.150} ${y-h-w*.6}L${x+w*1.150} ${y-h-w*.6}L${x+w*1.250} ${y-h}Z`,v+.14,{r:'pierre',w:w*.2});piece(c,`M${x-w*1.250} ${y}L${x-w*1.150} ${y-w*.5}L${x+w*1.150} ${y-w*.5}L${x+w*1.250} ${y}Z`,v+.04,{r:'pierre',w:w*.2})};
function maison(c,x,y,w,h,s,v,o){o=o||{};const m=h*.66,e=w/130,F=[];mur(c,chem([[x,y],[x,y-h],[x+w,y-h],[x+w,y]]),[x,y-h,w,h],11*e,23*e,X=>v+.16*(1-(X-x)/w)*(o.g||1),s);for(const X of [0,.33,.66,1])poly(c,[[x+w*X-3.500*e,y],[x+w*X+3.500*e,y],[x+w*X+3.500*e,y-h],[x+w*X-3.500*e,y-h]],T('corne',v-.06));poly(c,[[x-3*e,y-h*.52],[x+w+3*e,y-h*.52],[x+w+3*e,y-h*.52+6*e],[x-3*e,y-h*.52+6*e]],T('corne',v));for(const X of [.02,.68])brise(c,[[x+w*X,y-h*.5],[x+w*(X+.3),y-h*.96]],T('corne',v-.04),4*e);
  const P=[[x-16*e,y-h+7*e],[x+w*.2,y-h-m],[x+w*.84,y-h-m-5*e],[x+w+16*e,y-h+7*e]];K4.R.tu6=K6.R.etole;K4.rangs(c,chem(P),[x-18*e,y-h-m-8*e,w+36*e,m+17*e],8*e,14*e,(X,Y)=>v*.7+.12+.24*(1-(Y-(y-h-m))/m),s+9,{r:'pc6',bruit:.13});brise(c,P,T('etole',.9,.75),1.700*e);poly(c,[P[0],P[3],[x+w,y-h+18*e],[x,y-h+18*e]],'rgba(6,4,16,.6)');
  /* arr : ardoises arrachées, toujours du même côté, les restes rabattus vers la gauche : le souffle vient du rempart */if(o.arr){const r=rn(s*7+3),R=(u,k)=>[lp(lp(P[0][0],P[3][0],u),lp(P[1][0],P[2][0],u),k),lp(lp(P[0][1],P[3][1],u),lp(P[1][1],P[2][1],u),k)],a=.5+r()*.12,H=[R(a+.1,1.010),R(.98,1.010),R(1,.62),R(.96,.3),R(.88,.4),R(.83,.18),R(.75,.36),R(.67,.27),R(a+.1,.52),R(a,.64),R(a+.05,.82)];poly(c,H,T('ombre',.03));c.save();c.clip(chem(H));for(let i=0;i<5;i++){const u=.56+i*.1;brise(c,[R(u,0),R(u+.01,1.050)],T('corne',.2),4.500*e);brise(c,[R(u-.006,0),R(u+.004,1.050)],T('corne',.55),1.300*e)}for(const k of [.42,.74])brise(c,[R(.4,k),R(1.050,k)],T('corne',.3),2.600*e);c.restore();brise(c,H.slice(2),T('etole',.8,.8),1.300*e);
    for(let i=0;i<6;i++){const k=.4+i*.11,q=R(a+(i%2?.04:.0)+(i<1?.1:0),k),z=(8+r()*6)*e;poly(c,[q,[q[0]-z,q[1]-z*.75],[q[0]-z*1.250,q[1]-z*.2],[q[0]-z*.2,q[1]+z*.45]],T('etole',.3+.25*r()));brise(c,[q,[q[0]-z,q[1]-z*.75]],T('etole',.85,.7),1*e)}}
  /* cheminée, lucarne */mur(c,chem([[x+w*.62,y-h-m-20*e],[x+w*.62+15*e,y-h-m-20*e],[x+w*.62+15*e,y-h-m+14*e],[x+w*.62,y-h-m+14*e]]),[x+w*.62,y-h-m-20*e,15*e,34*e],7*e,9*e,()=>v+.1,s+5);poly(c,[[x+w*.62-2*e,y-h-m-20*e],[x+w*.62+17*e,y-h-m-20*e],[x+w*.62+17*e,y-h-m-24*e],[x+w*.62-2*e,y-h-m-24*e]],T('pierre',.8));
  for(const [a,b] of o.f||[[.2,.24],[.66,.24],[.2,.78]])F.push([x+w*a,y-h*b,e*1.150]);if(o.p!=null){const X=x+w*o.p;c.fillStyle=T('corne',.08);c.fill(ogive(X,y,17*e,62*e));c.fillStyle=T('corne',.26);c.fill(ogive(X,y,14*e,57*e))}F.ch=[x+w*.62+7*e,y-h-m-24*e];return F}
const lourde=(c,A,Z,f,l,v)=>{const n=Math.max(3,Math.round((Math.hypot(Z[0]-A[0],Z[1]-A[1])+f*.6)/(l*1.500)));K6.chaine(c,[A,[lp(A[0],Z[0],.3),lp(A[1],Z[1],.3)+f],[lp(A[0],Z[0],.7),lp(A[1],Z[1],.7)+f],Z],l,n,v)};
return{chem,mur,bloc,corniche,ogive,tourelle,tour,rempart,statue,reverbere,pilier,maison,lourde,bb}})();
const D6=(()=>{const {T,TAU,cl,lp,rn,lg,poly,B,ligne,brise,piece,lueur,eclat,chaine,cale,pose,main}=K6,
 W=960,
 H=540,
 GY=452,
 AI=170,
 F={};
const {banniere,ombre6,bois6,fer6,clou6,vantaux6,cleMuette6,crochet6,anneauMur6,anneauSol6,poids6,rais6}=LB.vol.matieres6(K6);
const plein=(f,k)=>CAL(W+2*AI,H,c=>{c.translate(AI,0);f(c)},{jet:true,k:Math.min(LB.dpr,k||1.500)}),
 met=(c,L,dx,dy)=>c.drawImage(L,-AI+(dx||0),dy||0,W+2*AI,H);
const ciel=(c,S,o)=>{o=o||{};c.fillStyle=lg(c,0,0,0,o.h||420,S);c.fillRect(-AI,0,1300,H);B(c,null,[-AI,0,1300,o.h||420],46,'rgba(255,220,255,.05)',o.s||3,-.12,240,22);B(c,null,[-AI,0,1300,o.h||420],46,'rgba(8,4,30,.13)',(o.s||3)+4,-.1,260,26);if(o.et)LB.da.stars(c,0,o.et,o.h*.7,o.s||5,.8)};
function sol(c,y0,vf,seed,o){o=o||{};const r=rn(seed),fx=o.fx||500;c.fillStyle=T('pierre',.04);c.fillRect(-AI,y0,1300,H-y0);let y=y0+1;for(let j=0;y<H;j++){const h=(o.h||9)+j*(o.dh||6.500);let x=-AI-r()*90;while(x<W+AI){const w=(56+r()*46)*(1+j*.2),k=(a,b)=>a+(a-fx)*b*.0016*h,v=vf(x+w/2,y+h/2)+(r()-.5)*.08,q=[[x+1.300,y+1],[x+w-1.300,y+1],[k(x+w-1.300,1),y+h-1.500],[k(x+1.300,1),y+h-1.500]];poly(c,q,T('pierre',v));poly(c,[q[0],q[1],[q[1][0],q[1][1]+1.500],[q[0][0],q[0][1]+1.500]],T('pierre',v+.24,.8));if(r()<.3)poly(c,[[x+w*.2,y+h*.4],[x+w*.5,y+h*.3],[x+w*.42,y+h*.7]],T('pierre',v+(r()<.5?.08:-.08),.7));if(r()<.12)brise(c,[[x+w*.3,y+2],[x+w*.44,y+h*.5],[x+w*.36,y+h-2]],T('pierre',.03,.8),1.200);x+=w}y+=h}
  B(c,null,[-AI,y0,1300,H-y0],130,T('pierre',.95,.09),seed+7,-.03,74,5);B(c,null,[-AI,y0,1300,H-y0],110,T('ombre',.05,.2),seed+9,-.03,84,7)}
;
const {mur,chem}=B6;
const herbe=(c,x,y,n,s,f)=>{f=f||1;const r=rn(s),w=n*1.25;c.save();c.translate(x,y);c.scale(1,.22);const g=c.createRadialGradient(0,0,0,0,0,w*1.7);g.addColorStop(0,'rgba(5,3,12,.75)');g.addColorStop(1,'rgba(5,3,12,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,w*1.7,0,TAU);c.fill();c.restore();
 for(let i=0,m=n*2;i<m;i++){const u=(r()-.5)*2,X=x+u*w*.55,l=(5+10*r())*(1-.35*Math.abs(u)),d=u*l*.9+(r()-.5)*5,q=.8+.8*r(),fo=i/m,v=.1+.26*fo+.08*r(),A=[X+d*.35,y-l*.8],Z=[X+d,y-l*(.55+.4*r())];for(const [k,z] of [[0,v],[1,v+.09]]){c.fillStyle=T(i%3&&f===1?'etole':'corne',cl(z*f));c.beginPath();const yb=y+3*(fo-.5)-1.6*u*u;c.moveTo(X-(k?.1:q),yb);c.quadraticCurveTo(A[0]-(k?0:q*.9),A[1],Z[0],Z[1]);c.quadraticCurveTo(A[0]+q*.9,A[1]+q,X+q,yb);c.quadraticCurveTo(X+q*.4,yb+2,X-(k?.1:q),yb);c.fill()}}};
const moellon6=(c,x,y,w,h,s,v,a)=>{const r=rn(s*61+13),g=r()<.5?-1:1,d=h*(.45+.3*r()),k=()=>(r()-.5),e=Math.min(w,h);c.save();c.translate(x,y);c.rotate(a||0);const A=[-w,k()*h*.08],Z=[w,k()*h*.08],B=[w*(.93+.1*k()),-h*(.95+.12*k())],G=[-w*(.95+.1*k()),-h*(.97+.12*k())],o=[g*d*.75,-d*.42],P=p=>[p[0]+o[0],p[1]+o[1]],q=e*(.18+.3*r()),co=(p,u,z)=>[[lp(p[0],u[0],q/Math.max(1,Math.hypot(u[0]-p[0],u[1]-p[1]))),lp(p[1],u[1],q/Math.max(1,Math.hypot(u[0]-p[0],u[1]-p[1])))],[p[0]+(u[0]+z[0]-2*p[0])*.09,p[1]+(u[1]+z[1]-2*p[1])*.13],[lp(p[0],z[0],q*.8/Math.max(1,Math.hypot(z[0]-p[0],z[1]-p[1]))),lp(p[1],z[1],q*.8/Math.max(1,Math.hypot(z[0]-p[0],z[1]-p[1])))]];
 const F_=g>0?[A,G,...co(B,G,Z),Z]:[A,...co(G,A,B),B,Z],H=[G,B,P(B),P(G)],J=g>0?[Z,B,P(B),P(Z)]:[A,G,P(G),P(A)];poly(c,J,T('pierre',cl(v-.12)));poly(c,H,T('pierre',cl(v+.2)));poly(c,F_,T('pierre',cl(v)));
 c.save();c.clip(chem(F_));c.fillStyle=lg(c,0,-h,0,0,[[0,'rgba(8,5,20,0)'],[1,'rgba(8,5,20,.42)']]);c.fillRect(-w*1.2,-h*1.3,w*2.400,h*1.500);for(let i=0;i<4+e*.3;i++){c.fillStyle=T('pierre',cl(v+(r()<.5?.09:-.1)),.4);c.beginPath();c.ellipse(-w+2*w*r(),-h*r(),e*(.08+.2*r()),e*(.04+.07*r()),-.3,0,TAU);c.fill()}if(e>9)brise(c,[[w*(.1+.3*k()),-h],[w*.05,-h*.62],[w*(.22+.2*k()),-h*.3]],T('ombre',.02,.7),Math.max(.8,e*.04));c.restore();
 /* la lumière ne tient que par endroits à l'arête du dessus */const M=u=>[lp(G[0],B[0],u),lp(G[1],B[1],u)];for(let u=.06;u<.86;){const l=.1+.25*r();if(r()<.7)ligne(c,[M(u),M(Math.min(.86,u+l))],T('etole',.86,.5),Math.max(.7,e*.045));u+=l+.06}c.restore()};
const rocher=(c,x,y,w,h,s,v)=>{const r=rn(s*17+3),V=cl(v*.78),n=w<11?1:w<20?2:w<40?3:7;{c.save();c.translate(x,y);c.scale(w*1.35,Math.max(3,w*.24));const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(5,3,12,.8)');g.addColorStop(.6,'rgba(5,3,12,.4)');g.addColorStop(1,'rgba(5,3,12,0)');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()}
 const L=n===1?[[0,0,.8,.72]]:n===2?[[-.42,0,.55,.62],[.5,.02,.4,.42]]:n===3?[[.1,-.03,.5,.86],[-.55,.02,.42,.5],[.62,.05,.34,.36]]:[[.16,-.42,.34,.4],[-.3,-.36,.36,.34],[.5,-.1,.36,.42],[-.62,-.06,.34,.44],[-.05,.02,.36,.44],[.8,.08,.22,.24],[-.95,.1,.2,.2]];for(const [u,z,p,q] of L)moellon6(c,x+u*w+(r()-.5)*w*.1,y+z*h*.8,p*w*(.88+.24*r()),q*h*(.86+.28*r()),s*7+((u*50)|0)+60,cl(V+(r()-.5)*.09),(r()-.5)*.3);
 for(let i=0;i<n+2;i++)moellon6(c,x+(r()-.5)*w*2.500,y+2+r()*w*.1,1.2+w*.05*r()+r()*1.5,1.2+w*.04*r()+r(),s+i*3+200,cl(V+.04),r()-.5)};
const ROND={};
LB.mem.onLost(()=>{for(const k in ROND)delete ROND[k]});
const brume=(c,y,h,a,off,rgb,s)=>LB.da.mist(c,y,h,rgb||'150,120,190',a,off,s||3);
const lavis=(c,x,y,r,k,rgb,a)=>{c.save();c.globalCompositeOperation='overlay';c.translate(x,y);c.scale(1,k);const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(.55,`rgba(${rgb},${a*.45})`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore()};
const sceau=(c,x,y,r,a)=>{const q=rn(77);c.save();c.translate(x,y);c.scale(1,.2);c.lineCap='butt';for(const [k,w] of [[1,8],[.84,3.4],[.4,4.4]]){const n=Math.round(54*k)+10;for(let i=0;i<n;i++){const b=i/n*TAU,e=b+TAU/n+.012,u=q(),z=w*(.62+.6*q());if(u<.07)continue;const f=u<.24?.35:1;c.strokeStyle=T('pierre',.03,.82*a*f);c.lineWidth=z;c.beginPath();c.arc(0,0,r*k,b,e);c.stroke();c.strokeStyle=T('pierre',.72,(.2+.34*Math.abs(Math.sin(b)))*a*f);c.lineWidth=1.3+z*.12;c.beginPath();c.arc(0,z*.95,r*k,b,e);c.stroke()}}
 for(let i=0;i<14;i++){const b=i/14*TAU,k0=.82,k1=i%2?.58:.43,m=lp(k0,k1,.4+.4*q());for(const [p,g] of q()<.4?[[k0,m],[m-.05,k1]]:[[k0,k1]]){const A=[Math.cos(b)*r*p,Math.sin(b)*r*p],Z=[Math.cos(b)*r*g,Math.sin(b)*r*g];ligne(c,[A,Z],T('pierre',.03,.62*a),3+2*q());ligne(c,[[A[0]+1,A[1]+5],[Z[0]+1,Z[1]+5]],T('pierre',.66,.26*a),1.3)}}c.restore()};
const bornes=(c,L,v)=>{for(let i=0;i<L.length-1;i++)B6.lourde(c,[L[i][0],L[i][1]-34],[L[i+1][0],L[i+1][1]-34],30,11,.2);for(const [x,y] of L)B6.pilier(c,x,y,15,52,v)};
const PX=655,
 PW=150,
 PH=26;
const OG=(m,h)=>{const L=[];L.push([PX-PW-m,404]);L.push([PX-PW-m,190-h*.2]);for(let i=1;i<10;i++){const u=i/10;L.push([PX-(PW+m)*Math.pow(1-u,.62),190-h*.2-(164+h)*Math.pow(u,.8)])}L.push([PX,PH-h]);for(let i=9;i>0;i--){const u=i/10;L.push([PX+(PW+m)*Math.pow(1-u,.62),190-h*.2-(164+h)*Math.pow(u,.8)])}L.push([PX+PW+m,190-h*.2]);L.push([PX+PW+m,404]);return L};
const maison=(c,x,y,s,v,feu,d)=>{const w=15*s,h=11*s;poly(c,[[x-w,y],[x+w*.35,y],[x+w*.35,y-h],[x-w,y-h]],T('pierre',v));poly(c,[[x+w*.35,y],[x+w,y-h*.25],[x+w,y-h*1.150],[x+w*.35,y-h]],T('pierre',v-.12));poly(c,[[x-w*1.150,y-h*.9],[x-w*.5,y-h*2.200],[x+w*.75,y-h*2.300],[x+w*.45,y-h*.85]],T('bure',v+.1));poly(c,[[x+w*.45,y-h*.85],[x+w*.75,y-h*2.300],[x+w*1.150,y-h*1.050]],T('bure',v-.1));brise(c,[[x-w*1.150,y-h*.9],[x-w*.5,y-h*2.200],[x+w*.75,y-h*2.300]],T('etole',.85,.7),1);if(feu){c.fillStyle='#ffd28a';c.fillRect(x-w*.5,y-h*.7,3*s,4.200*s)}};
const LP=[262,96];
function porteFond(c,pl){const P=k=>pl==null||pl===k;if(P(0)){ciel(c,[[0,'#0f0f30'],[.35,'#2b2760'],[.7,'#7a5196'],[1,'#e0a3ae']],{h:400,et:130,s:5});if(pl!==0)LB.vol.lune(c,LP[0],LP[1],82,['#fbeaee','#e6c9dc','#b796c8','#71579a'],9);
  for(const q of [[-70,196,320,50,11],[250,120,300,44,13],[960,110,320,48,23],[1040,210,260,40,29]])LB.da.banc(c,...q,'#4b3a78','#f0b8c8','#352a5e',LP)}
  if(P(1)){LB.vol.crete(c,-AI,1130,316,60,17,['#46386f','#61508c','#8a72ab','#ba99c0','#f2c4cc'],LP[0],H);c.fillStyle=lg(c,0,280,0,404,[[0,'rgba(226,160,190,0)'],[1,'rgba(226,160,190,.5)']]);c.fillRect(-AI,280,1300,124);
  /* ce qui bat derrière le rempart, à droite */{const g=c.createRadialGradient(1010,300,10,1010,300,260);g.addColorStop(0,'rgba(170,110,255,.42)');g.addColorStop(1,'rgba(170,110,255,0)');c.fillStyle=g;c.fillRect(750,40,520,420)}
  /* le rempart part au loin, des deux côtés */B6.rempart(c,[[418,70],[318,176],[214,240],[104,280],[-20,304],[-170,318]],[[418,420],[318,410],[214,398],[104,386],[-20,376],[-170,368]],i=>.4+.035*i,81,{r:10});B6.rempart(c,[[880,70],[986,168],[1080,226],[1140,250]],[[880,420],[986,412],[1080,404],[1140,398]],i=>.3-.02*i,91,{r:10});
  for(const [x,y,q,h,v] of [[318,408,25,262,.2],[104,386,12,122,.24],[-20,378,8,84,.27]])B6.tourelle(c,x,y,q,h,v,x+400,{fen:1});B6.tourelle(c,1066,410,22,214,.1,55,{fen:1});
  for(const x of [370,268,166])/* contreforts */{const u=(418-x)/200,yb=lp(420,398,u),h=lp(210,110,u),w=lp(15,8,u);poly(c,[[x-w,yb],[x-w*.7,yb-h],[x+w*.5,yb-h-w],[x+w,yb]],T('pierre',.32));poly(c,[[x-w,yb],[x-w*.7,yb-h],[x-w*.2,yb-h-w*.4],[x-w*.3,yb]],T('pierre',.72))}
  c.fillStyle=lg(c,0,300,0,404,[[0,'rgba(200,150,200,0)'],[1,'rgba(200,150,200,.34)']]);c.fillRect(-AI,300,560,104);lavis(c,LP[0],250,420,.6,'255,190,200',.35)}}
const HO=330;
const PE=.21,
 FO=900,
 RG=[[1152,300,215,7,.36],[822,330,240,12,.62],[482,340,232,5,.36]],
 fuite=(Z,h)=>{const e=FO/Z;return[PX-e*(GY-HO)/PE,HO+(GY-HO)*e-h*e,e]},
 FM=i=>i%2?[[.24,.76],[.76,.76],[.24,.3]]:[[.24,.76],[.76,.76],[.76,.3]],
 FA=RG.flatMap(([Z,w,h],i)=>FM(i).map(([a,b],j)=>{const q=fuite(Z+w*a,h*b);return[q[0],q[1],w/130*1.150*q[2],i*3+j]}));
const fenP=(c,k,a)=>{const i=k/3|0,[Z,w,h]=RG[i],[u,b]=FM(i)[k%3],s=w/130*1.150,X=Z+w*u,Y=h*b,q=(x0,y0,x1,y1,f)=>poly(c,[[x0,y0],[x1,y0],[x1,y1],[x0,y1]].map(([x,y])=>fuite(X+x*s,Y+y*s)),f);q(-11,17,11,-15,T('corne',.1));q(-8,14,8,-12,a>0?`rgba(255,206,134,${.18+.82*a})`:'#17132a');if(a>0){const o=FA[k];LB.da.glow(c,o[0],o[1],46*o[2],'255,180,100',.36*a)}q(-1,14,1,-12,T('corne',.3));q(-8,2,8,0,T('corne',.3))};
function village(c,arr){FE.length=CH.length=0;/* l'ombre des murs sur les dalles */{const A=fuite(1470,0),D=fuite(560,0);poly(c,[[A[0],A[1]-2],[A[0]+16,A[1]+5],[D[0]+120,D[1]+26],[D[0],D[1]]],'rgba(6,4,16,.5)')}
  RG.forEach(([Z,w,h,s,p],i)=>{const m=70,Wt=w+2*m,e=w/130,Ht=Math.ceil(h*1.660+34*e),k=2.200;/* la maison peinte de face, puis couchée dans la fuite, colonne par colonne */const L=NEUF();L.width=Wt*k;L.height=Ht*k;const g=L.getContext('2d');g.scale(k,k);const f=B6.maison(g,m,Ht-2,w,h,s,.42-.02*i,{p,f:FM(i),g:-.6,arr});
    /* pas de porte, linteau */const X=m+w*p;poly(g,[[X-20*e,Ht-2],[X+20*e,Ht-2],[X+20*e,Ht-2-5*e],[X-20*e,Ht-2-5*e]],T('pierre',.62));for(let j=0;j<3;j++)brise(g,[[X-7*e+j*7*e,Ht-6*e],[X-7*e+j*7*e,Ht-46*e]],T('corne',.08),1.200*e);g.fillStyle=T('laiton',.7);g.beginPath();g.arc(X+8*e,Ht-24*e,1.800*e,0,TAU);g.fill();
    const x0=Math.max(-AI,fuite(Z-m,0)[0]),x1=fuite(Z+w+m,0)[0],pas=.5;for(let x=x0;x<x1;x+=pas){const q=(PX-x)*PE/(GY-HO),q2=(PX-x-pas)*PE/(GY-HO),t0=FO/q-Z+m,t1=FO/q2-Z+m;if(t0<0||t1>Wt)continue;c.drawImage(L,t0*k,0,Math.max(.5,(t1-t0)*k),L.height,x,HO+(GY-HO)*q-(Ht-2)*q,pas+.35,Ht*q)}
    const ch=fuite(Z+f.ch[0]-m,Ht-2-f.ch[1]);CH.push([ch[0],ch[1]])});
  /* l'air de la nuit entre la rue et nous : plus clair au loin */c.save();c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,60,0,300,0,[[0,'rgba(120,84,160,0)'],[1,'rgba(120,84,160,.2)']]);c.beginPath();c.rect(60,150,238,256);c.restore();
  FA.forEach((q,k)=>{const on=(k*7+3)%9<6;if(on)FE.push(q);fenP(c,k,on?1:0)});herbe(c,284,408,5,31);herbe(c,212,424,6,33)}
const FE=[],
 CH=[];
const raisP=()=>F.rais||(F.rais=rais6(PX));
function porteMur(c){/* contrefort en retrait, puis le rempart, dont on ne voit pas le haut */
  const p1=chem([[398,410],[410,-10],[906,-10],[918,410]]),lum=(x,y)=>.2+.3*Math.pow(Math.max(0,1-Math.abs(x-420)/150),1.300)+.16*Math.pow(Math.max(0,1-Math.hypot((x-PX)/330,(y-330)/260)),1.500)+.05*(1-y/400);
  mur(c,p1,[396,-10,750,420],27,60,lum,21);poly(c,[[398,410],[410,-10],[418,-10],[407,410]],T('pierre',.9,.8));for(const y of [150,300]){c.fillStyle=T('ombre',.02);c.fill(B6.ogive(900,y,3.500,40))}
  /* deux tours carrées qui serrent la porte */for(const [a,b,k] of [[432,492,1],[820,884,0]]){mur(c,chem([[a-8,410],[a,-10],[b,-10],[b+8,410]]),[a-8,-10,b-a+16,420],27,40,(x,y)=>(k?.5:.3)-.24*(x-a)/(b-a)+.05*(1-y/400),31+k);poly(c,[[a-8,410],[a,-10],[a+4,-10],[a-3,410]],T('pierre',k?.98:.7,.85));poly(c,[[b+8,410],[b,-10],[b+16,-10],[b+26,410]],T('ombre',.04,.5));for(const y of [96,250]){piece(c,`M${a-6} ${y}L${b+6} ${y}L${b+10} ${y+13}L${a-10} ${y+13}Z`,k?.62:.42,{r:'pierre',w:2});poly(c,[[a-9,y+13],[b+10,y+13],[b+8,y+22],[a-8,y+22]],T('ombre',.03,.55))}}
  /* arc : trois voussures en retrait */for(const [m,h,v] of [[46,26,.44],[32,17,.3],[17,8,.5]]){const p=chem(OG(m,h));c.fillStyle=T('pierre',v-.24);c.fill(p);c.save();c.clip(p);const N=26,L=OG(m-8,h-6);for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/20));for(let j=0;j<n;j++){const q=[lp(a[0],b[0],(j+.5)/n),lp(a[1],b[1],(j+.5)/n)],d=q[0]<PX?.12:-.06;c.save();c.translate(...q);c.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));c.fillStyle=T('pierre',v+d+((i*3+j)%3-1)*.05);c.fillRect(-9.300,-10,18.600,20);c.fillStyle=T('pierre',v+d+.26,.8);c.fillRect(-9.300,-10,18.600,1.600);c.restore()}}c.restore();c.strokeStyle=T('pierre',v+.36,.75);c.lineWidth=1.400;c.stroke(p)}
  vantaux6(c,chem(OG(0,0)),PX,PW)
}
const muet=(c,x,y,s,a,v,m)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);const g=(d,z)=>{c.fillStyle=T('pierre',z);c.fill(K6.P(d))},l=(d,w,z,al)=>{c.strokeStyle=T('pierre',z,al);c.lineWidth=w;c.lineCap='round';c.stroke(K6.P(d))};
  g('M-19 22Q-19 5 -9 1L9 1Q19 5 19 22Z',v-.06);g('M-13 4Q-15 -14 -2 -25Q13 -16 13 4Q7 11 0 12Q-8 11 -13 4Z',v+.05);l('M-19 22Q-19 5 -11 2Q-15 -13 -2 -25',1.500,v+.36,.9);l('M19 22Q19 5 11 2Q14 -14 -2 -25',1.500,v-.3,.9);
  g('M-8 2Q-9 -13 0 -15Q9 -13 8 2Q5 9 0 10Q-5 9 -8 2Z',v-.3);g('M-7 0Q-8 -11 0 -12.500Q8 -11 7 0Q5 7 0 8.500Q-5 7 -7 0Z',v+.22);g('M-7 -4Q-7 -11 0 -12.500Q7 -11 7 -4Q0 -8 -7 -4Z',v-.12);l('M-5.200 -3.600Q-3.400 -1.900 -1.600 -3.400M1.600 -3.400Q3.400 -1.900 5.200 -3.600',1.300,v-.38,1);l('M0 -3L-.8 .6L.6 .8',.9,v-.12,.9);
  if(m){/* bouche martelée : la pierre éclatée, le doigt cassé */g('M-7 -1L-3 -3L1 -1L6 -3L8 3L4 8L0 6L-4 9L-8 5Z',v-.34);for(const d of ['M-7 -1L-3 -3L1 -1L6 -3','M-3 2L0 5L3 1','M-6 4L-3 6'])l(d,1,v+.5,.85)}else l('M-3.400 3.600L3.400 3.600',1.200,v-.36,1);
  /* la main, l'index */if(!m)g('M-.8 13L-1 2.500Q.3 .8 1.700 2.500L2.300 13Z',v-.3);g('M-1.200 13L-1.100 '+(m?8:2)+'Q0 '+(m?7:.7)+' 1.100 '+(m?8.500:2)+'L1.400 13Z',v+.46);g('M-5 11Q-5 9 -1 9L3 9.500Q7 11 6 15L4 22L-5 22Z',v+.24);l('M-1.500 13L4 13.400M-1.500 16L4 16.400',.8,v-.3,.8);c.restore()};
const friseV=c=>cleMuette6(c,PX);
function porteSol(c,arr){sol(c,404,(x,y)=>.27+.36*Math.pow(Math.max(0,1-Math.abs(x-PX)/(150+(y-404)*2.200)),1.200)*(1-(y-404)/210)+.2*Math.pow(Math.max(0,1-Math.abs(x-60)/440),1.500),15);sceau(c,PX-20,468,236,1);
  village(c,arr);
  /* trois degrés */for(let i=0;i<3;i++){const w=172+i*22,y=398+i*10;piece(c,`M${PX-w} ${y}L${PX+w} ${y}L${PX+w+8} ${y+10}L${PX-w-8} ${y+10}Z`,.56-.05*i,{r:'pierre',w:3});poly(c,[[PX-w,y],[PX+w,y],[PX+w,y+1.600],[PX-w,y+1.600]],T('etole',.98,.8))}
  /* stalles des trois Doyens, sous leurs gâbles */for(const [x,v] of [[944,.4],[1010,.36],[1076,.32]]){piece(c,`M${x-29} 412L${x-29} 300L${x} 262L${x+29} 300L${x+29} 412Z`,v,{r:'pierre',w:4});piece(c,`M${x-34} 302L${x} 252L${x+34} 302L${x+27} 302L${x} 266L${x-27} 302Z`,v+.16,{r:'pierre',w:2});c.fillStyle=T('ombre',.03);c.fill(B6.ogive(x,384,20,98));c.strokeStyle=T('pierre',v+.3);c.lineWidth=1.600;c.stroke(B6.ogive(x,384,20,98));for(const [w,z] of [[2.800,.14],[2,.46]]){c.strokeStyle=T('laiton',z);c.lineWidth=w;c.beginPath();c.moveTo(x-5,316);c.lineTo(x-7,303);c.lineTo(x,294);c.lineTo(x+7,303);c.lineTo(x+5,316);c.closePath();c.stroke()}
    piece(c,`M${x-17} 384L${x-15} 340L${x+15} 340L${x+17} 384Z`,v-.12,{r:'corne',w:3});piece(c,`M${x-31} 380L${x+31} 380L${x+33} 418L${x-33} 418Z`,v+.08,{r:'pierre',w:3});for(const X of [x-31,x+31]){piece(c,`M${X-5} 380L${X-4} 292L${X} 276L${X+4} 292L${X+5} 380Z`,v+.1,{r:'pierre',w:1.500})}}
  /* gardiens de pierre de part et d'autre, réverbères */B6.statue(c,462,424,1.220,.5);B6.statue(c,850,424,1.220,.36,{mir:0});B6.reverbere(c,60,466,1.900,.8,1);B6.reverbere(c,906,428,1.360,.7,1);
  /* contrepoids de la porte */B6.lourde(c,[414,-10],[414,196],0,7,.5);poids6(c);
  herbe(c,398,420,9,3);herbe(c,880,432,9,5);const r=rn(6);for(let i=0;i<16;i++){const x=-150+r()*1260,y=432+r()*70,z=2+r()*5;if(x>420&&x<880&&y<450)continue;eclat(c,[[x-z,y],[x-z*.4,y-z],[x+z*.6,y-z*.8],[x+z,y]],[x,y-z*.5],.34,{r:'pierre',ref:0,ar:.8})}
  lavis(c,PX,430,330,.34,'190,130,255',.75);lavis(c,150,450,360,.3,'255,190,205',.4);
  /* premier plan */c.fillStyle=lg(c,0,470,0,540,[[0,'rgba(6,4,18,0)'],[1,'rgba(6,4,18,.6)']]);c.fillRect(-AI,470,1300,70);for(const [L,v] of [[[[-190,534],[-40,529],[120,535]],.24],[[[930,535],[1080,529],[1200,534]],.22]]){/* entières, posées sur les dalles, avec leur ombre */for(const [x,y] of L)ombre6(c,x+3,y+1,34,8,.8);bornes(c,L,v)}}
const forme=c=>{c.save();c.translate(866,446);c.fillStyle='rgba(6,4,14,.55)';c.beginPath();c.ellipse(46,2,58,5.500,0,0,TAU);c.fill();
  /* jambes, bottes */piece(c,'M30 -1Q18 -11 4 -9Q-7 -9 -9 -3Q-8 1 2 1Z',.16,{r:'corne',w:2});piece(c,'M-9 -11L-3 -11L1 1L-12 1Q-13 -5 -9 -11Z',.2,{r:'corne',w:1.500});
  /* bras tendu, main ouverte */piece(c,'M72 -8Q84 -4 92 -4L93 0L74 0Z',.24,{r:'bure',w:1.500});main(c,92,-2,.02,-1,{v:.42,k:.36,f:.55,e:.5,t:0,vie:0});
  /* cape bleue passée, plis depuis l'épaule */const M=K6.P('M10 1Q12 -12 26 -17Q36 -19 46 -14Q56 -24 68 -21Q78 -16 80 -4L78 1Z');c.fillStyle='#1c2340';c.fill(M);c.save();c.clip(M);c.fillStyle='#2f3a63';c.fill(K6.P('M10 -6Q24 -20 46 -13Q58 -25 74 -20L72 -13Q56 -17 47 -7Q28 -13 12 1Z'));for(const L of [[[64,-20],[50,-8],[30,1]],[[68,-19],[60,-6],[50,1]],[[72,-17],[70,-6],[68,1]],[[44,-14],[32,-8],[18,1]]]){ligne(c,L,'rgba(9,11,26,.9)',2.200);ligne(c,L.map(q=>[q[0]-1.500,q[1]-1]),'rgba(120,136,186,.5)',.9)}c.restore();brise(c,[[10,0],[13,-10],[26,-17],[36,-18.500],[46,-14],[56,-22.500],[68,-21]],'rgba(170,184,226,.75)',1.200);
  /* capuche, tournée vers les sièges */{const h=K6.P('M64 -20Q70 -25 79 -23Q89 -20 91 -9Q91 -2 84 0L68 1Q62 -8 64 -20Z');c.fillStyle='#1a2140';c.fill(h);c.save();c.clip(h);c.fillStyle='#34406c';c.fill(K6.P('M64 -21Q74 -27 88 -17L86 -12Q76 -20 66 -12Z'));ligne(c,[[70,-19],[73,-9],[70,1]],'rgba(9,11,26,.9)',2);ligne(c,[[68.500,-19],[71.500,-9],[68.500,1]],'rgba(120,136,186,.5)',.9);c.restore();brise(c,[[64,-20],[71,-23.500],[79,-23],[87,-17]],'rgba(170,184,226,.8)',1.200);c.fillStyle='#07060f';c.beginPath();c.ellipse(87,-7.500,3.400,6,-.2,0,TAU);c.fill();c.fillStyle=T('peau',.4);c.beginPath();c.ellipse(88.200,-6.500,1.700,3.800,-.2,0,TAU);c.fill()}
  /* la chaîne : du mur au poignet ; l'anneau au nom effacé */c.restore();anneauMur6(c,907,405.500,.34);chaine(c,[[907,417],[901,436],[905,451],[922,452]],4.200,10,.44);chaine(c,[[930,453],[942,456],[950,451],[956,446]],4.200,5,.44);VH.anneau(c,926,453,8,.04)};
const crochet=c=>crochet6(c,870,308,.36);
const poudre=c=>{for(const x of [1010,1076]){const r=rn(x);poly(c,[[x-31,379],[x-22,376],[x-6,377.500],[x+9,375],[x+24,377],[x+31,379.500],[x+31,382],[x-31,382]],T('lin',.72,.85));for(let i=0;i<26;i++){c.fillStyle=T('lin',.6+.3*r(),.55);c.fillRect(x-31+r()*62,383+r()*r()*30,1+r()*2.200,1)}c.fillStyle=lg(c,0,340,0,384,[[0,T('lin',.6,0)],[1,T('lin',.6,.34)]]);c.fillRect(x-17,340,34,40);
  /* toile, dans l'angle de l'ogive */c.strokeStyle=T('lin',.9,.5);c.lineWidth=.8;const o=[x-19,322],Z=[[x-19,350],[x-8,346],[x+2,334],[x+4,318],[x-6,300]];for(const z of Z){c.beginPath();c.moveTo(...o);c.lineTo(...z);c.stroke()}for(const k of [.35,.6,.85])for(let i=0;i<Z.length-1;i++){const a=[lp(o[0],Z[i][0],k),lp(o[1],Z[i][1],k)],b=[lp(o[0],Z[i+1][0],k),lp(o[1],Z[i+1][1],k)];c.beginPath();c.moveTo(...a);c.quadraticCurveTo(lp((a[0]+b[0])/2,o[0],.22),lp((a[1]+b[1])/2,o[1],.22),...b);c.stroke()}}
  /* le siège qui sert : pierre polie, coussin */piece(c,'M922 380Q924 373 944 373Q964 373 966 380Q944 384 922 380Z',.46,{r:'etole',w:1.800})};
const vols=(c,t,x,y,n,s)=>{for(let i=0;i<n;i++){const a=t*(.16+.02*i)+i*1.700,X=x+Math.cos(a)*(90+i*16)*s,Y=y+Math.sin(a)*24*s+i*7,b=Math.sin(t*7+i*2)*4*s,z=6*s*(1+.2*Math.sin(a));c.strokeStyle='rgba(18,12,40,.9)';c.lineWidth=2*s;c.lineCap='round';c.beginPath();c.moveTo(X-z,Y-b);c.quadraticCurveTo(X-z*.3,Y-b*.6-1,X,Y);c.quadraticCurveTo(X+z*.3,Y-b*.6-1,X+z,Y-b);c.stroke()}};
const pulse=t=>.55+.45*Math.pow(.5+.5*Math.sin(t*1.300),1.500);
function porte(c,t,o){o=o||{};const p=o.pu==null?pulse(t):o.pu;const ind=o.ind!==0;if(o.fond)o.fond(c);else{met(c,F.p0);brume(c,372,46,.16,t*9,'210,160,200',3)}met(c,F.p1);if(o.surMur)o.surMur(c);
  /* la lumière derrière : fente du milieu, joints des planches, bas de porte */c.save();c.globalCompositeOperation='screen';lueur(c,PX,250,250,.34*p);lueur(c,PX,404,190,.55*p);c.restore();
  const fe=(x,y0,y1,w,a)=>{c.fillStyle=T('lum',.45,.5*a);c.fillRect(x-w,y0,w*2,y1-y0);c.fillStyle=T('lum',.82,a);c.fillRect(x-w*.36,y0,w*.72,y1-y0)};fe(PX,34,243,3.400,p);fe(PX,306,398,3.400,p);for(const [x,a,b] of [[603,130,196],[628,232,250],[706,130,250],[731,228,256],[603,300,320],[706,345,396],[628,346,398]])fe(x,a,b,1.300,p*.75);
  c.fillStyle=T('lum',.7,p);c.fillRect(PX-PW,395,PW*2,3);if(ind)met(c,F.pI);
  /* rais couchés sur le sol */met(c,ind&&!o.avant?F.p2:F.p2a);c.save();c.globalCompositeOperation='screen';c.globalAlpha*=Math.min(1,p*1.15);c.drawImage(raisP(),355,404,600,136);c.restore();
  if(ind){met(c,F.pK);if(!o.avant&&!o.vide)met(c,F.pJ)}banniere(c,462,118,38,104,t,.54,0);banniere(c,852,118,38,104,t,.4,1.400);
  /* fumées du village */if(!o.sansF)CH.forEach(([x,y],s)=>{for(let i=0;i<9;i++){const u=((t*.07+i/9+s*.3)%1);LB.da.glow(c,x+Math.sin(u*5+s+t*.3)*8*u+u*26,y-u*90,5+u*20,'225,185,220',.34*Math.sin(Math.PI*u))}});
  /* oiseaux de nuit, au loin */vols(c,t,300,150,5,1);
  brume(c,430,30,.13,-t*12,'170,130,220',9)}
const LU=[676,206];
const TOUR_R={lieu:'rempart',hy:334,a:.5,jour:1,pt:0,k:.9,air:Z=>['#8a5f9e',.55*cl((Z-60)/900)],murs:{g:[[-900,500],[-26,-8]],d:[[2300,380],[1700,900],[1180,1050],[640,520],[250,190],[50,22]]}};
function rempFond(c,pl){const P=k=>pl==null||pl===k;if(P(0))ciel(c,[[0,'#0f0d2e'],[.4,'#322463'],[.75,'#8a559c'],[1,'#eaaab2']],{h:410,et:110,s:9});if(P(3)){LB.vol.lune(c,LU[0],LU[1],158,['#fbeaee','#ead0df','#c8a5cd','#9270ad'],9)}if(P(1)){
  LB.vol.crete(c,-AI,W+AI,330,58,37,['#45326d','#604a88','#8a68a6','#c094be','#f6c4cb'],LU[0],H);c.fillStyle=lg(c,0,270,0,380,[[0,'rgba(232,160,190,0)'],[1,'rgba(232,160,190,.55)']]);c.fillRect(-AI,270,1300,110);
  LB.vol.crete(c,-AI,W+AI,366,36,41,['#2c2352','#40316b','#5d4a8a','#8b6ba8','#d3a5c4'],LU[0],H)}if(!P(2))return;
  /* la tour : elle porte le rempart */B6.tour(c,70,404,1.060,TOUR_R);
  c.fillStyle=lg(c,0,300,0,410,[[0,'rgba(214,150,195,0)'],[1,'rgba(214,150,195,.5)']]);c.fillRect(-AI,300,1300,110);lavis(c,LU[0],300,520,.7,'255,190,205',.35)}
const nuA=c=>{for(const q of [[-40,120,360,54,11],[430,92,330,46,13],[980,150,360,58,17]])LB.da.banc(c,...q,'#3d2c68','#e2aecb','#2a2050',LU)},
 nuB=c=>{for(const q of [[130,300,420,54,23],[640,330,380,44,25],[1010,290,320,52,29]])LB.da.banc(c,...q,'#6a4a8a','#f0bccb','#4b3877',LU)};
const CR=[[-150,0],[-58,0],[34,0],[126,0],[392,1],[484,1],[576,1],[760,1],[852,1],[944,0],[1036,0]];
const creneau=(c,s)=>{s=typeof s==='number'?s:5;const r=rn(s*71+3),z=[...Array(9)].map(()=>r()),L=-31+z[0]*1.5,R=31-z[1]*1.5,ec=(x,y,sx,a)=>[[x,y+a],[x+sx*a*.45,y+a*.7],[x+sx*a*.6,y+a*.15],[x+sx*a*1.2,y]];
 mur(c,chem([[-33,0],[-32.4,-14],[-33+z[2]*3,-20],[-32,-29],[L,-44],[R,-44],[32,-30],[33-z[3]*3,-22],[32.5,-13],[33,0]]),[-34,-46,68,48],[15,12.5,16.5,14][s%4],[28,35,25,31][s%4],(x,y)=>.27+.06*z[4]+.004*Math.abs(x),s);
 /* l'arête tournée vers la lune, usée par endroits */for(let y=-43;y<-3;){const l=4+9*r();if(r()<.72)poly(c,[[-33,y],[-32,y+l],[-27-2*r(),y+l-1],[-27-2*r(),y+1]],T('pierre',.55+.16*r(),.6));y+=l+1+3*r()}
 /* l'eau a coulé sous le chaperon */for(let i=0;i<4;i++){const x=-26+52*r(),h=8+24*r(),w=2+4*r();c.fillStyle=lg(c,0,-44,0,-44+h,[[0,'rgba(9,6,20,.5)'],[1,'rgba(9,6,20,0)']]);c.beginPath();c.moveTo(x-w,-44);c.lineTo(x+w,-44);c.lineTo(x+w*.4,-44+h);c.lineTo(x-w*.3,-44+h);c.fill()}
 c.fillStyle=lg(c,0,-44,0,-37,[[0,'rgba(6,3,16,.75)'],[1,'rgba(6,3,16,0)']]);c.fillRect(-32,-44,64,7);
 /* le chaperon */const j=-10+20*z[5],d=.4+1.6*z[6],cg=z[7]<.55?3+4*z[8]:0,cd=z[8]>.4?3+5*z[7]:0;
 for(const [P,v] of [[[[-37,-44],...(cg?ec(-34.5,-52.5,1,cg):[[-33,-53]]),[j-4,-53],[j-1,-51.6],[j-.6,-44]],.6+.08*z[2]],[[[j+.6,-44+d*.3],[j+.4,-52.4+d*.6],[j+3,-53+d],...(cd?ec(34,-52.5+d,-1,cd).reverse():[[33,-53+d]]),[37,-44]],.5+.08*z[3]]]){poly(c,P,T('pierre',v));c.save();c.clip(chem(P));for(let i=0;i<5;i++){const x=P[0][0]+(P[P.length-1][0]-P[0][0])*r(),y=-52+8*r();c.fillStyle=T('pierre',cl(v+(r()<.5?.12:-.13)),.4);c.beginPath();c.ellipse(x,y,3+5*r(),.8+1.2*r(),-.1,0,TAU);c.fill()}c.fillStyle='rgba(8,5,20,.42)';c.fillRect(-40,-46.6,80,3);c.restore();
  /* la lune sur le dessus, en morceaux */for(let i=1;i<P.length-2;i++){const a=P[i],b=P[i+1];if(Math.abs(b[0]-a[0])<8){ligne(c,[a,b],T('pierre',.86,.6),1);continue}for(let u=0;u<1;){const e=Math.min(1,u+.12+.3*r());ligne(c,[[lp(a[0],b[0],u),lp(a[1],b[1],u)+.5],[lp(a[0],b[0],e),lp(a[1],b[1],e)+.5]],T('etole',.95,.45+.4*r()),1.1+.5*r());u=e+.03+.12*r()}}}
 ligne(c,[[j-.4,-51.5],[j,-44]],T('ombre',.02,.9),1.1);if(z[0]>.55){const x=-22+44*z[5];brise(c,[[x,-44],[x+3,-37],[x-1,-31],[x+2,-24]],T('ombre',.02,.8),1.2);brise(c,[[x+1.2,-43],[x+4,-37],[x,-31]],T('pierre',.62,.5),.7)}
 /* lichen, serré au pied du chaperon et sur une pierre */for(let i=0;i<2;i++){const X=-24+48*r(),Y=-40+34*r();for(let k=0;k<8;k++){c.fillStyle=T(k%3?'pierre':'corne',.5+.3*r(),.3);c.beginPath();c.ellipse(X+(r()-.5)*11,Y+(r()-.5)*5,.7+1.7*r(),.5+1.1*r(),r()*3,0,TAU);c.fill()}}};
function rempSol(c){mur(c,chem([[-AI,374],[1130,374],[1130,408],[-AI,408]]),[-AI,374,1300,34],16,48,(x)=>.3+.18*Math.max(0,1-Math.abs(x-LU[0])/420),7);c.fillStyle=T('pierre',.9);c.fillRect(-AI,370,1300,4);sol(c,407,(x,y)=>.32+.4*Math.pow(Math.max(0,1-Math.abs(x-LU[0]+(y-407)*.3)/(220+(y-407)*2)),1.300),25);sceau(c,650,470,250,.9);
  /* ombres portées des créneaux */for(const [x] of CR){const d=(x-LU[0])*.5;poly(c,[[x-30,408],[x+30,408],[x+44+d,470],[x-44+d,470]],'rgba(20,12,44,.3)')}
  herbe(c,322,410,8,5);herbe(c,940,424,9,8);
  /* anneaux de fer scellés au sol */for(const x of [330,1000])anneauSol6(c,x,471.500,.36);B6.lourde(c,[330,474],[214,500],10,6,.4);
  lavis(c,LU[0],440,420,.3,'255,195,205',.6);lavis(c,170,440,190,.3,'180,120,255',.4);lavis(c,910,440,190,.3,'180,120,255',.4);
  /* premier plan : le parapet du côté du village */c.fillStyle=lg(c,0,470,0,540,[[0,'rgba(6,4,18,0)'],[1,'rgba(6,4,18,.6)']]);c.fillRect(-AI,470,1300,70);for(const [x,w,h] of [[-190,96,54],[-60,80,40],[952,80,40],[1066,96,56]]){mur(c,chem([[x,545],[x,540-h],[x+w,540-h],[x+w,545]]),[x,540-h,w,h+6],20,44,()=>.22,x);poly(c,[[x-4,540-h],[x+w+4,540-h],[x+w+4,533-h],[x-4,533-h]],T('pierre',.52))}}
function rempMeubles(c){/* échauguette : elle ferme le cadre à droite */{const x=1064,y=414;B6.tourelle(c,x,y,56,150,.2,47,{pied:1});c.fillStyle=T('pierre',.62);c.fill(B6.ogive(x-16,y-2,20,84));c.fillStyle=T('ombre',.02);c.fill(B6.ogive(x-13,y-2,16,76));c.fillStyle=lg(c,0,340,0,412,[[0,T('lum',.2,0)],[1,T('lum',.36,.8)]]);c.fill(B6.ogive(x-13,y-2,16,76));{/* trois marches droites devant la porte : un dessus, une contremarche */const X=x-13;for(let i=0;i<3;i++){const w=27+i*7,Y=y-2+i*7,z=w-4;poly(c,[[X-z,Y-5],[X+z,Y-5],[X+w,Y],[X-w,Y]],T('pierre',.6-.03*i));poly(c,[[X-w,Y],[X+w,Y],[X+w,Y+6],[X-w,Y+6]],T('pierre',.26-.03*i));for(let j=1;j<3;j++){const u=X-w+2*w*(j/3+.08*((i+j)%2));ligne(c,[[u,Y+.5],[u,Y+6]],T('ombre',.03,.8),1.1)}ligne(c,[[X-w,Y],[X+w,Y]],T('etole',.9,.7),1.2);ligne(c,[[X-z,Y-5],[X+z,Y-5]],'rgba(5,3,14,.6)',1.6)}}}
  /* gardiens, râtelier de lances, cloche d'alarme sous sa potence */B6.statue(c,-112,420,1.340,.44);
  /* le râtelier : quatre lances de garnison, aucune en même état */{const x=0,y=418,L=[[-24,150,.05,1],[-9,156,.036,2],[6,99,.055,3],[20,152,.03,4]];
   /* l'ombre du râtelier sur le mur, puis au sol */c.save();c.globalAlpha=.42;for(const X of [-34,34])poly(c,[[x+X+3,y-10],[x+X+5,y-94],[x+X+12,y-94],[x+X+11,y-10]],T('ombre',.01));for(const Y of [-88,-26])poly(c,[[x-30,y+Y],[x+44,y+Y],[x+44,y+Y+9],[x-30,y+Y+9]],T('ombre',.01));c.restore();for(const [a] of L)ombre6(c,x+a,y+1,8,2.6,.7);for(const X of [-34,34])ombre6(c,x+X+1,y+1,13,4,.85);
   for(const [a,h,g,s] of L){c.save();c.translate(x+a,y);c.rotate(g);bois6(c,-2.3,-h,4.6,h,.38+.05*(s%3),s+20);if(s===3){/* rompue : il n'en reste que la hampe, fendue */poly(c,[[-2.6,-h+3],[-2.3,-h-7],[-1.2,-h-2],[-.3,-h-13],[.7,-h-4],[1.6,-h-9],[2.4,-h+3]],T('corne',.5));poly(c,[[.2,-h+3],[.7,-h-4],[1.6,-h-9],[2.4,-h+3]],T('corne',.22));c.restore();continue}
    /* la ligature de cuir */for(let i=0;i<5;i++){ligne(c,[[-2.7,-h+17-i*3],[2.7,-h+15-i*3]],T('ombre',.05),2.4);ligne(c,[[-2.5,-h+16.4-i*3],[1,-h+15.2-i*3]],T('corne',.46),1.1)}
    /* le fer : douille, deux pans de lame, le fil ébréché */const y0=-h+3,n=s*1.7%3;fer6(c,`M-3 ${y0}L-2 ${y0-10}L2 ${y0-10}L3 ${y0}Z`,[-3,y0-10,6,10],.34,s);poly(c,[[0,y0-37],[-3,y0-29],[-3.4,y0-25-n],[-5,y0-22],[-5.2,y0-17],[-2,y0-9],[0,y0-9]],T('fer',.62));poly(c,[[0,y0-37],[3,y0-28],[4.6,y0-22],[3.7,y0-19-n],[4.9,y0-17],[2,y0-9],[0,y0-9]],T('fer',.27));poly(c,[[0,y0-37],[-3,y0-29],[-3.4,y0-25-n],[-2,y0-26]],T('fer',.86));ligne(c,[[0,y0-35],[0,y0-11]],T('fer',.8,.7),.7);const r=rn(s+70);for(let i=0;i<9;i++){c.fillStyle=T('rouille',.35+.35*r(),.55);c.beginPath();c.ellipse((r()-.5)*6,y0-10-12*r()*r(),.6+1.3*r(),.5+.8*r(),r()*3,0,TAU);c.fill()}c.restore()}
   /* les montants et les traverses, chevillés, par-dessus */for(const X of [-34,34]){bois6(c,x+X-4.5,y-101,9,101,X<0?.36:.3,X<0?31:32);poly(c,[[x+X-4.5,y-101],[x+X+4.5,y-101],[x+X+6,y-104],[x+X-3,y-104]],T('corne',.62));poly(c,[[x+X+4.5,y-101],[x+X+6,y-104],[x+X+6,y-2],[x+X+4.5,y]],T('corne',.14))}
   for(const [Y,k] of [[-30,33],[-92,34]]){c.fillStyle='rgba(6,3,14,.55)';c.fillRect(x-30,y+Y+8,60,3.5);bois6(c,x-38,y+Y,77,8.5,.42,k);poly(c,[[x-38,y+Y],[x+39,y+Y],[x+40,y+Y-1.8],[x-37,y+Y-1.8]],T('corne',.7));for(const X of [-34,34])clou6(c,x+X,y+Y+4.2,2,.4,k+X)}}
  B6.reverbere(c,150,424,1.360,.8,1);B6.reverbere(c,892,424,1.360,.8,1);}
const potence=c=>{for(const x of [-34,34]){piece(c,`M${x-5} 0L${x-4} -124L${x+4} -124L${x+5} 0Z`,.32,{r:'corne',w:3});piece(c,`M${x} -92L${x-Math.sign(x)*24} -120L${x-Math.sign(x)*17} -122L${x} -102Z`,.28,{r:'corne',w:2})}piece(c,'M-50 -124L50 -124L46 -134L-46 -134Z',.42,{r:'corne',w:3});piece(c,'M-46 -136L0 -160L46 -136L40 -133L0 -152L-40 -133Z',.34,{r:'corne',w:2})},
 clocheA=c=>{const r=rn(77),Q=K6.P('M-10 11Q0 5.500 10 11Q13 13.500 13.400 20Q14.600 32 19 39Q22 43.500 26.500 46.500L25.500 49.500Q0 54 -25.500 49.500L-26.500 46.500Q-22 43.500 -19 39Q-14.600 32 -13.400 20Q-13 13.500 -10 11Z'),V=(u,y)=>{const y0=y<20?lp(11,13.4,(y-10)/10):y<39?lp(13.4,19,Math.pow((y-20)/19,1.5)):lp(19,26,(y-39)/8);return[u*y0,y+3.6*(1-u*u)]};
 for(const [w,v] of [[4.6,.05],[3,.34]]){c.strokeStyle=T('fer',v);c.lineWidth=w;c.beginPath();c.moveTo(-4.3,0);c.lineTo(-4,7);c.moveTo(4.3,0);c.lineTo(4,7);c.stroke()}for(const [w,v] of [[5,.08],[3.4,.4]]){c.strokeStyle=T('laiton',v);c.lineWidth=w;for(const x of [-4,4]){c.beginPath();c.ellipse(x,7,2.8,4.2,0,0,TAU);c.stroke()}}
 c.save();c.clip(Q);c.fillStyle=lg(c,-24,0,24,8,[[0,T('laiton',.2)],[.2,T('laiton',.5)],[.36,T('laiton',.68)],[.55,T('laiton',.38)],[.8,T('laiton',.14)],[.93,T('laiton',.08)],[1,T('laiton',.26)]]);c.fillRect(-30,0,60,60);
 /* patine et coups de brosse, dans le sens de la fonte */for(let i=0;i<46;i++){const u=-1+2*r(),y=12+34*r(),[x,Y]=V(u,y),k=r();c.fillStyle=k<.4?T('rouille',.22+.2*r(),.3):k<.7?T('laiton',.12,.3):T('laiton',.8,.16);c.beginPath();c.ellipse(x,Y,1+3.4*r(),.5+1.1*r(),u*.35,0,TAU);c.fill()}
 const fil=(y,e,v)=>{for(const [d,k,w] of [[e*.8,.03,e*.9],[0,v,e]]){c.strokeStyle=k<.1?T('ombre',k,.7):lg(c,-22,0,22,0,[[0,T('laiton',v*.6)],[.33,T('laiton',cl(v+.3))],[.6,T('laiton',v*.8)],[1,T('laiton',v*.3)]]);c.lineWidth=w;c.beginPath();for(let i=0;i<=12;i++){const [x,Y]=V(-1.05+2.1*i/12,y);i?c.lineTo(x,Y+d):c.moveTo(x,Y+d)}c.stroke()}};fil(15,1.3,.5);fil(18.5,1.9,.55);fil(34,1.3,.5);fil(37,1,.45);
 /* la lèvre : une bande épaisse, usée où le battant l'a frappée */{const P=[],Z=[];for(let i=0;i<=14;i++){const u=-1.05+2.1*i/14;P.push(V(u,41.6));Z.push([u*27,47.5+3.8*(1-u*u)])}poly(c,P.concat(Z.reverse()),lg(c,-26,0,26,0,[[0,T('laiton',.34)],[.3,T('laiton',.86)],[.5,T('laiton',.56)],[.8,T('laiton',.24)],[1,T('laiton',.36)]]));brise(c,P,T('ombre',.04,.7),1);for(let i=2;i<12;i++)if(i!==7&&i!==4)ligne(c,[[P[i][0],P[i][1]+1.3],[P[i+1][0],P[i+1][1]+1.3]],T('laiton',i<7?.98:.6,.7),.8)}
 /* son dessous, dans le noir */c.fillStyle=T('ombre',.01);c.beginPath();c.moveTo(-25.5,49);c.quadraticCurveTo(0,52.6,25.5,49);c.quadraticCurveTo(0,57,-25.5,49);c.fill();
 /* l'ombre du toit */c.fillStyle=lg(c,0,4,0,27,[[0,'rgba(6,3,16,.8)'],[1,'rgba(6,3,16,0)']]);c.fillRect(-30,0,60,30);c.restore()};
const vol=(t,i,m)=>[Math.sin(t*.7+i*1.900)*8*m,-(46+((i*37)%70))*m+Math.sin(t*1.25+i*2.300)*14*m,(.08+.2*Math.sin(t*.8+i*1.7))*m*(i%2?1:-1)];
const friseR=c=>{poly(c,[[384,378],[532,378],[532,406],[384,406]],T('pierre',.23));poly(c,[[384,378],[532,378],[532,379.500],[384,379.500]],T('ombre',.03));poly(c,[[384,404.500],[532,404.500],[532,406],[384,406]],T('pierre',.66));[402,440,477,515].forEach((x,i)=>muet(c,x,394.500,.54,0,.4+.05*i,i===2))};
const loin6=(c,g)=>c.loin6?c.loin6(g):g();
const battant6=(c,x,y)=>{ligne(c,[[x*.6,y-14],[x,y]],T('fer',.12),3.4);c.fillStyle=T('fer',.12);c.beginPath();c.ellipse(x,y,4.4,5,0,0,TAU);c.fill();c.fillStyle=T('fer',.4);c.beginPath();c.ellipse(x-1,y-.6,2.7,3.3,.2,0,TAU);c.fill();c.fillStyle=T('fer',.75,.8);c.beginPath();c.ellipse(x-1.8,y-1.6,1,1.2,0,0,TAU);c.fill()};
function rempart(c,t,o){o=o||{};const m=o.lev==null?0:o.lev;if(o.fond)o.fond(c);else{met(c,F.r0);loin6(c,()=>lueur(c,LU[0],LU[1],260,.16));met(c,F.rA,Math.sin(t*.05)*34);
  vols(c,t,430,130,6,1.100);/* la chambre de la tour bat */loin6(c,()=>{const p=pulse(t);lueur(c,64,158,96,.7*p);lueur(c,64,160,34,.7*p)});met(c,F.rB,Math.sin(t*.07+1)*44)}
  /* ce qui bat derrière le rempart */if(m>0){c.save();c.globalCompositeOperation='screen';const g=c.createLinearGradient(0,372,0,180);g.addColorStop(0,T('lum',.4,.55*m*(.7+.3*pulse(t))));g.addColorStop(1,T('lum',.2,0));c.fillStyle=g;c.fillRect(360,170,560,204);c.restore()}
  met(c,F.r2);if(o.ind!==0)met(c,F.rI);CR.forEach(([x,k],i)=>{const [dx,dy,a]=k?vol(t,i,m):[0,0,0];if(k&&m>.02){c.fillStyle=T('lum',.5,.8*m);c.fillRect(x-31,369,62,3);}pose(c,F.cr,x+dx,371+dy,a)});met(c,F.r3);
  if(m>0){const r=rn(43);for(let i=0;i<26;i++){const x=330+r()*620,h=20+r()*230,z=3+r()*r()*13,Y=lp(408,400-h+Math.sin(t*.8+i)*8,m);c.save();c.translate(x+Math.sin(t*.5+i)*6,Y);c.rotate(t*.2*(r()-.5)+i);eclat(c,[[-z,z*.3],[-z*.5,-z*.8],[z*.4,-z*.8],[z,0],[z*.4,z*.8]],[0,0],.42,{r:'pierre',ref:0,ar:1});c.restore()}}
  /* bannières au vent, sur hampe */for(const [x,p] of [[-150,0]]){for(const [d,w,v] of [[0,5.6,.14],[-.5,3.8,.34],[-1.7,1.1,.68]])ligne(c,[[x+d,372],[x+d,212]],T('fer',v),w);poly(c,[[x,198],[x-4,209],[x,214]],T('fer',.66));poly(c,[[x,198],[x+4,209],[x,214]],T('fer',.28));const N=10,q=[];for(let i=0;i<=N;i++){const u=i/N;q.push([x-u*92,220+u*10+Math.sin(t*2.600+p-u*4.200)*9*u])}for(let i=0;i<N;i++){const h0=48*(1-.25*i/N),h1=48*(1-.25*(i+1)/N),d=Math.cos(t*2.600+p-i/N*4.200)*.12;const z=q[i+1][0]-.8;poly(c,[q[i],[z,q[i+1][1]],[z,q[i+1][1]+h1],[q[i][0],q[i][1]+h0]],T('etole',.46+d));poly(c,[[q[i][0],q[i][1]+h0-4],[z,q[i+1][1]+h1-4],[z,q[i+1][1]+h1],[q[i][0],q[i][1]+h0]],T('laiton',.6+d))}}
  {const a=(.05+.1*m)*Math.sin(t*1.300);pose(c,F.po,236,420);c.save();c.translate(236,296);c.rotate(a);battant6(c,-a*46,53);pose(c,F.cl,0,0);c.restore()}
  brume(c,440,26,.12,t*16,'190,140,215',9)}
const BX=610,
 BY=196;
function brFond(c,pl){if(pl!==1)ciel(c,[[0,'#07051c'],[.5,'#251547'],[1,'#6c3590']],{h:430,et:70,s:13});
  /* tourbillon de nuées : longues traînées peintes, claires vers le centre, chacune avec son ventre d'ombre */const r=rn(31);if(pl!==1)for(let j=11;j>=0;j--){const R=118+j*42;for(let i=0;i<20;i++){const a=i/20*TAU+j*.43+r()*.3,l=.5+r()*.62,q=R*(1+r()*.16),w=9+r()*13+j*2.200,arc=(k0,k1,dq)=>{const P=[],Z=[];for(let k=0;k<=12;k++){const u=k/12,b=a+l*u,z=w*Math.pow(Math.sin(Math.PI*u),.7),R2=q-u*22+dq;P.push([BX+Math.cos(b)*(R2+z*k0)*1.280,BY+Math.sin(b)*(R2+z*k0)*.8]);Z.push([BX+Math.cos(b)*(R2+z*k1)*1.280,BY+Math.sin(b)*(R2+z*k1)*.8])}return[P,Z]};const v=.12+.62*Math.pow(1-j/12,1.900)+(r()-.5)*.1;let [P,Z]=arc(-.6,.7,0);poly(c,P.concat(Z.reverse()),T('etole',v*.7,.85));[P,Z]=arc(-.6,.15,0);poly(c,P.concat(Z.reverse()),T('etole',v*.95+.04,.8));if(i%2)brise(c,arc(-.6,0,0)[0],T('lum',.3+v*.7,.25+.6*Math.pow(1-j/12,1.500)),1.700)}}
  /* au-delà : une terre morte ; deux crêtes érodées dont le pied se perd dans la brume, jamais des pics de papier */if(!pl||pl===1)for(const [y,h,s,v,z] of [[376,74,5,.3,.62],[402,44,8,.16,.5]]){const q=rn(s),P=[];let x=-190,k=.5;while(x<1180){k=cl(k+(q()-.5)*.7);const b=.3+.8*cl(Math.abs(x-BX)/430),hh=h*b*(.25+k*.9),l=14+34*q();P.push([x,y-hh]);if(q()<.55)P.push([x+l*.5,y-hh-2-5*q()]);else P.push([x+l*.3,y-hh*.86],[x+l*.6,y-hh*.8]);x+=l}const top=y-h*1.050;poly(c,[[-190,436],...P,[1180,436]],lg(c,0,top,0,436,[[0,T('etole',v)],[.55,T('etole',lp(v,z,.4))],[1,T('etole',z)]]));for(let i=1;i<P.length-1;i+=3)if(P[i+1][1]>P[i][1])poly(c,[P[i],P[i+1],[P[i+1][0]+7,P[i+1][1]+22],[P[i][0]+9,P[i][1]+30]],T('ombre',v*.4,.22))}if(pl===1)return;
  const g=c.createRadialGradient(BX,BY+40,20,BX,BY+40,460);g.addColorStop(0,'rgba(176,112,255,.5)');g.addColorStop(.5,'rgba(130,70,220,.18)');g.addColorStop(1,'rgba(10,4,30,.35)');c.fillStyle=g;c.fillRect(-AI,0,1300,H)}
const chicot=(c,L)=>{c.save();c.globalCompositeOperation='destination-out';poly(c,L,'#000');c.restore()};
const teteTour=c=>{B6.tourelle(c,0,52,46,92,.2,53,{g:.72});c.save();c.globalCompositeOperation='destination-over';c.fillStyle=T('ombre',.05);c.beginPath();c.ellipse(0,-42,53,13,0,0,TAU);c.fill();c.restore();
  for(const [x,y] of [[-14,-6]]){c.fillStyle=T('ombre',.02);c.fill(B6.ogive(x,y,2.8,26));brise(c,[[x-3.8,y],[x-3.8,y-22]],T('pierre',.85,.7),1)}
  chicot(c,[[-80,90],[-80,47],[-30,46],[-28,34],[-9,33],[-7,40],[9,41],[11,21],[30,20],[32,8],[80,8],[80,90]]);for(const [x,y,s] of [[-20,56,7],[12,68,6],[34,48,6],[-2,86,4]])eclat(c,[[x-s,y],[x-s*.3,y-s],[x+s*.8,y-s*.6],[x+s,y+s*.4],[x,y+s]],[x,y],.4,{r:'pierre',ref:0,ar:1})};
const panRemp=(c,q)=>{q=typeof q==='number'?q:13;B6.bloc(c,-86,58,26,40,-46,q,q*2.200,.36,5,0);B6.corniche(c,-86,58,26,-46,10,.4);for(let i=0;i<4;i++)B6.bloc(c,-88+i*40,-66+i*40,12,-54,-76,9,14,.44,i+3,0);/* des meurtrières, pas de porte : une porte donnerait à ce pan la taille d'un jouet */for(const X of [-58,-14,30]){c.fillStyle=T('ombre',.02);c.fill(B6.ogive(X,14,2.600,26));brise(c,[[X-3.600,14],[X-3.600,-8]],T('pierre',.85,.7),1)}chicot(c,[[-120,60],[-120,8],[-86,8],[-70,30],[-52,18],[-34,46],[-14,36],[8,50],[26,30],[44,44],[62,16],[90,30],[90,80],[-120,80]])};
const escal=c=>{for(let i=0;i<6;i++)B6.bloc(c,-52+i*17,-34+i*17,10,26-i*3,8-i*13,8,15,.4,i+9,0);chicot(c,[[-60,40],[-60,20],[-40,30],[-20,16],[0,28],[20,12],[40,24],[70,6],[70,40]])};
function ruines(c){for(const [L,b,k,s] of [[[[-AI,430],[-AI,66],[-136,48],[-104,84],[-66,74],[-40,130],[-2,140],[18,196],[66,206],[88,262],[140,276],[160,330],[214,348],[240,392],[262,430]],[-AI,40,440,392],1,51],[[[884,430],[902,372],[948,356],[956,280],[1006,262],[1018,160],[1072,140],[1084,60],[1140,40],[1140,430]],[880,30,270,402],-1,53]]){
    /* tranche du mur : le blocage éventré, éclairé par la brèche */const D_=k>0?26:-26,E=L.slice(1,-1);for(let i=0;i<E.length-1;i++){const a=E[i],z=E[i+1];if(k>0?z[0]<a[0]:z[0]<a[0])continue;poly(c,[a,z,[z[0]+D_,z[1]+9],[a[0]+D_,a[1]+9]],T('etole',i%2?.5:.32));for(let q=0;q<4;q++){const u=(q+.2+((i*7+q*5)%6)*.1)/4,m=.6+((i*3+q*7)%5)*.22,x=lp(a[0],z[0],u)+D_*.5,y=lp(a[1],z[1],u)+5;eclat(c,[[x-7*m,y+3*m],[x-3*m,y-5*m],[x+4*m,y-4*m],[x+8*m,y+2*m],[x,y+6*m]],[x,y],.36,{r:'pierre',ref:0,ar:.8})}}
    const vf=(x,y)=>{const d=k>0?(x+AI)/420:(1140-x)/270;return .2+.4*Math.pow(cl(d),1.400)};mur(c,chem(L),b,22,48,vf,s);brise(c,E,T('etole',.98,.9),2.400)}
  lavis(c,170,330,240,1,'190,120,255',.8);lavis(c,950,320,220,1,'190,120,255',.8);
  /* arc de la porte : il en reste une naissance, avec son vantail pendu */c.save();c.beginPath();c.rect(846,60,120,360);c.clip();c.restore();
  const V=[];for(let i=0;i<9;i++){const a=i/12*1.571,x=936-Math.sin(a)*0-(1-Math.cos(a))*118,y=236-Math.sin(a)*150;V.push([x,y])}for(let i=0;i<7;i++){const a=V[i],z=V[i+1],n=Math.atan2(z[1]-a[1],z[0]-a[0]);c.save();c.translate((a[0]+z[0])/2,(a[1]+z[1])/2);c.rotate(n);piece(c,'M-12 -17L12 -14L12 14L-12 17Z',.5+.05*(i%3),{r:'pierre',w:3});c.restore()}piece(c,'M916 236L956 236L956 412L916 412Z',.42,{r:'pierre',w:5});for(const y of [276,318,360])brise(c,[[916,y],[956,y]],T('ombre',.03),2);piece(c,'M908 236L964 236L960 222L912 222Z',.58,{r:'pierre',w:3});
  /* gardiens : l'un debout, l'autre décapité ; réverbère couché */B6.statue(c,-108,424,1.360,.4);{c.save();c.beginPath();c.rect(960,330,160,120);c.clip();B6.statue(c,1052,428,1.360,.34);c.restore();eclat(c,[[1036,332],[1044,318],[1060,322],[1074,330],[1072,340],[1040,340]],[1056,330],.5,{r:'pierre',ref:0});c.save();c.translate(980,424);c.rotate(-1.350);piece(c,'M-14 0Q-17 -20 -4 -30Q12 -28 14 -10Q14 2 7 6Q-6 8 -14 0Z',.44,{r:'pierre',w:3});c.fillStyle=T('ombre',.02);c.beginPath();c.ellipse(-4,-10,7,10,0,0,TAU);c.fill();c.restore()}
  /* un vantail de la porte, arraché, planté de biais */c.save();c.translate(262,404);c.rotate(-.42);for(let i=0;i<4;i++)piece(c,`M${i*21} -150L${i*21+20} ${-158+i*13}L${i*21+20} 6L${i*21} 6Z`,.36+.05*i,{r:'corne',w:2.200,an:1.570,t:.6});piece(c,'M-4 -112L86 -106L86 -90L-4 -95Z',.44,{r:'fer',w:2.600});piece(c,'M-4 -40L86 -34L86 -18L-4 -23Z',.44,{r:'fer',w:2.600});c.restore()}
function brSol(c){sol(c,404,(x,y)=>.25+.52*Math.pow(Math.max(0,1-Math.abs(x-BX)/(280+(y-404)*2)),1.200)*(1-(y-404)/230),35);
  /* le sol se rompt au bord du vide : morsures et dalles soulevées */const r=rn(19),M=[[330,403]];for(let i=1;i<20;i++)M.push([330+i*30,404+((i*7)%5)*4+(i%2?7:0)*Math.sin(Math.PI*i/20)]);M.push([930,403]);chicot(c,[[330,398],...M,[930,398]]);brise(c,M,T('etole',.95,.95),2.200);poly(c,M.concat(M.slice().reverse().map(q=>[q[0],q[1]+7])),T('pierre',.12));
  for(const L of FS){brise(c,L,T('ombre',.01),9);brise(c,L.map(q=>[q[0]-3,q[1]+3]),T('pierre',.9,.75),1.600)}
  for(const [x,y,w,a,v] of [[394,424,54,-.14,.5],[846,426,60,.12,.46],[210,434,50,-.08,.4]]){c.save();c.translate(x,y);c.rotate(a);poly(c,[[-w,4],[w*.9,4],[w,15],[-w*.9,17]],T('pierre',.08));poly(c,[[-w,2],[-w*.7,-9],[w*.8,-10],[w,1],[w,5],[-w,7]],T('pierre',v));poly(c,[[-w,2],[-w*.7,-9],[w*.8,-10],[w*.8,-9],[-w*.68,-8],[-w,3.4]],T('etole',.8,.4));c.restore()}
  for(let i=0;i<30;i++){const x=-150+r()*1260;if(x>350&&x<880&&i%4)continue;rocher(c,x,414+r()*22,7+r()*22,7+r()*20,i+3,.4+.2*r())}
  /* chaînes scellées, tirées vers la brèche */
  lavis(c,BX,420,380,.36,'186,120,255',.85);c.fillStyle=lg(c,0,470,0,540,[[0,'rgba(6,4,18,0)'],[1,'rgba(6,4,18,.6)']]);c.fillRect(-AI,470,1300,70);
  for(const q of [[-90,556,150,104,7,.24],[1080,556,140,120,9,.24]])rocher(c,...q);B6.lourde(c,[-180,500],[40,552],16,11,.24);B6.lourde(c,[936,556],[1150,496],16,11,.24)}
const FS=[[[610,412],[596,424],[630,446],[604,480],[640,540]],[[596,424],[540,436],[500,470],[440,486]],[[630,446],[700,456],[760,490],[850,500]]];
let NU=null;
function nuit(c,n,x,y,S){if(n<=0)return;NU=NU||LB.da&&NEUF();const w=650,h=330,k=.5,B=60;/* B : débord en haut et en bas, pour une caméra qui tremble */if(NU.width!==w){NU.width=w;NU.height=h}const q=NU.getContext('2d');q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='copy';q.fillStyle=`rgba(4,2,12,${.93*n})`;q.fillRect(0,0,w,h);q.setTransform(k,0,0,k,AI*k,B*k);q.globalCompositeOperation='destination-out';const tr=(X,Y,R,a)=>{const g=q.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(.45,`rgba(0,0,0,${a*.72})`);g.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g;q.fillRect(X-R,Y-R,2*R,2*R)};if(x!=null)tr(x,y,250,1);for(const [X,Y,R,a] of S||[])tr(X,Y,R,a);c.drawImage(NU,-AI,-B,W+2*AI,H+2*B)}
const voileL=(c,f,a)=>{f(c);c.globalCompositeOperation='source-atop';c.fillStyle=`rgba(92,54,156,${a})`;c.fillRect(-400,-400,800,800);c.globalCompositeOperation='source-over'};
function init(){F.p0=plein(c=>porteFond(c));F.p1=plein(porteMur);F.p2a=plein(c=>porteSol(c,0));F.p2=plein(c=>porteSol(c,1));F.pI=plein(friseV);F.pJ=plein(forme);F.pK=plein(c=>{crochet(c);poudre(c)});F.rI=plein(friseR);F.r0=plein(rempFond);F.rA=plein(nuA,1);F.rB=plein(nuB,1);F.r2=plein(rempSol);F.r3=plein(rempMeubles);F.cr=cale(90,70,45,60,creneau);F.po=cale(120,170,60,164,potence);F.cl=cale(64,72,32,14,clocheA);F.b0=plein(brFond,1);F.b1=plein(ruines);F.b2=plein(brSol);F.ft=cale(180,300,90,220,teteTour);F.fp=cale(230,170,120,90,panRemp);F.fpl=cale(230,170,120,90,c=>voileL(c,c=>panRemp(c,22),.42));F.fel=cale(160,120,70,70,c=>voileL(c,escal,.5));F.fe=cale(160,120,70,70,escal)}
return{vol,ombre6,bois6,fer6,clou6,anneauSol6,vols,init,porte,rempart,nuit,brume,ciel,sol,mur,maison,banniere,lueur,plein,chem,LU,F,W,H}})();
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
const TE={I:['#6a2408','#c65a18','#ff9a3c','#ffc874','#fff0cf','#ffffff'],II:['#064048','#0f8890','#35cfc8','#8ff0e2','#dcfff8','#ffffff'],III:['#2f4208','#6c8c1c','#a9cc40','#d6ec86','#f7ffd8','#ffffff'],IV:['#1f4f86','#4f94c8','#94cdea','#cbeaf8','#f4fcff','#ffffff'],V:['#3c3e46','#787c86','#b4b8c0','#dcdfe4','#f8f9fa','#ffffff'],VI:['#2a0f5c','#5a25b0','#8f4ff0','#bb8bff','#e2cbff','#ffffff'],VII:['#4a5a98','#93a6de','#d3defa','#f4f7ff','#ffffff','#ffffff']};
const HA={I:'255,150,70',II:'70,220,210',III:'180,220,90',IV:'150,210,245',V:'205,208,216',VI:'170,110,255',VII:'232,240,255'};
const embleme=(c,x,y,s,v,r)=>{c.save();c.translate(x,y);c.scale(s,s);c.lineJoin='round';for(const [w,q] of [[3.400,.06],[1.800,v||.62]]){c.strokeStyle=T(r||'or7',q);c.lineWidth=w;c.beginPath();c.moveTo(-5,8);c.lineTo(-7,-6);c.lineTo(0,-14);c.lineTo(7,-6);c.lineTo(5,8);c.closePath();c.moveTo(0,-5);c.lineTo(0,3);c.stroke()}c.restore()};
const TISSU={l:[[[[-5,8],[-7,-6],[0,-14],[7,-6],[5,8]],1],[[[0,-5],[0,3]],0]],w:2,pas:1.2,ton:l=>T('or7',cl(.44+l*.8)),creux:'rgba(48,34,34,.7)'};
return{TE,HA,embleme,TISSU}})();
const S7=(()=>{const {T,TAU,lp,rn,lg,poly,B,brise,piece,galon}=K6,
 {embleme,TISSU}=K7,
 W=960,
 H=540,
 AI=170,
 F={};
const plein=(f,k)=>CAL(W+2*AI,H,c=>{c.translate(AI,0);f(c)},{jet:true,k:Math.min(LB.dpr,k||1.600)}),
 met=(c,L,dx,dy)=>c.drawImage(L,-AI+(dx||0),dy||0,W+2*AI,H);
const LU=[785,214],
 RL=132,
 CX=785;
function ciel(c){D6.ciel(c,[[0,'#070a22'],[.3,'#141c48'],[.58,'#3a4a82'],[.8,'#8d9cc4'],[1,'#f0e2d2']],{h:400,et:190,s:21});
  /* la lune éclaire l'air autour d'elle : trois lavis, pas un halo */for(const [q,a] of [[430,.2],[300,.22],[205,.26]]){const g=c.createRadialGradient(LU[0],LU[1],RL*.8,LU[0],LU[1],q);g.addColorStop(0,`rgba(226,226,240,${a})`);g.addColorStop(1,'rgba(226,226,240,0)');c.fillStyle=g;c.fillRect(-AI,0,1300,480)}
  for(const q of [[-60,150,330,40,11],[150,84,260,30,13],[720,120,330,42,17],[640,226,260,30,19],[230,250,300,30,23]])LB.da.banc(c,...q,'#4a5a92','#fbe9d6','#2c3970',LU);
  LB.vol.lune(c,LU[0],LU[1],RL,['#fffaf0','#efe6e0','#c9c6da','#7f86b4'],9)}
const NAC=['#26305f','#4c5890','#8791bd','#c0c1d6','#e9e0de','#fff8ec'];
const HN=40,
 nue=(z,sd,b,h,larg)=>CAL(1500,h+HN,c=>{/* marge : les crêtes montent au-dessus de la bande */c.translate(0,HN);LB.vol.nuee(c,{w:1500,h,z,R:NAC,seed:sd,b,lx:LU[0]+270,larg:larg||620,dos:2,fond:'#2a3568'});
  c.save();c.globalCompositeOperation='source-atop';for(const [x,rgb,a] of [[120,'255,170,110',.4],[330,'90,215,205',.3],[540,'190,225,120',.26],[850,'150,205,245',.3],[1090,'255,205,190',.3],[1290,'180,130,255',.4]]){const g=c.createRadialGradient(x,h*.25,4,x,h*.25,170);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.fillRect(x-170,-HN,340,h+HN)}c.restore()},{jet:true,k:1.300});
const CO=[[-40,376,.62,'VI',1],[262,358,.5,'I',1],[348,342,.4,'II',0],[568,338,.42,'III',1],[892,344,.44,'V',0],[455,340,.4,'IV',0]];
const tours=c=>{for(const [x,y,s,n,k] of CO){K4.tour(c,x,y+20*s,s,{side:x<LU[0]?1:-1,R:['#141b42','#232d5e','#3d4a80','#6b78a8','#a8b0cd','#e4dfe2','#fff8ec'],Rt:['#101638','#1c2552','#344074','#5c699c','#98a1c4','#d6d3de','#fff6ea'],neige:0,fin:1.500,baie:k?K7.TE[n][3]:'#0c1130'})}
  c.save();c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,0,250,0,372,[[0,'rgba(150,165,205,.12)'],[1,'rgba(190,195,220,.62)']]);c.fillRect(-AI,150,1300,240);c.restore()};
const arc=(x,w,yb,yn,ys)=>new Path2D(`M${x-w} ${yb}L${x-w} ${yn}Q${x-w} ${lp(yn,ys,.62)} ${x} ${ys}Q${x+w} ${lp(yn,ys,.62)} ${x+w} ${yn}L${x+w} ${yb}Z`);
const PROF=y=>{const u=y/214;return u<.1?38+u*120:u<.62?lp(50,74,(u-.1)/.52)+6*Math.sin((u-.1)/.52*Math.PI)*-.6:74+44*Math.pow((u-.62)/.38,1.700)};
const contour=k=>{const D=[],G=[];for(let i=0;i<=40;i++){const y=214*i/40;D.push([PROF(y)*k,y]);G.push([-PROF(y)*k,y])}const p=new Path2D();p.moveTo(-26,-3);p.quadraticCurveTo(0,-10,26,-3);D.forEach(q=>p.lineTo(...q));p.quadraticCurveTo(PROF(214)*k,222,PROF(214)*k*.93,224);p.quadraticCurveTo(0,250,-PROF(214)*k*.93,224);p.quadraticCurveTo(-PROF(214)*k,222,-PROF(214)*k,214);G.reverse().forEach(q=>p.lineTo(...q));p.closePath();return p};
const GLY=['M-4 8L0 -8L4 8M-3 3H3','M-3 8V-8L4 -2L-2 1','M-4 -7L4 7M4 -7L-1 1','M-3 8V-7H3L0 -1','M0 -8L5 0L0 8L-5 0Z','M-4 7L-1 -8L2 2L5 -7','M-4 -6H4M0 -6V8M-4 3L4 1'].map(d=>new Path2D(d));
const RU=(c,x,y,h,s,col,w)=>{const k=h/17;c.save();c.translate(x,y);c.scale(k,k);c.strokeStyle=col;c.lineWidth=w/k;c.lineCap='round';c.lineJoin='round';c.stroke(GLY[(s*5+(s*s>>2))%7]);c.restore()};
function gravure(c,y,h,s,ef){const Rr=PROF(y),L=[];let th=-.74;const r=rn(s*17+3),n=ef?10:8+Math.floor(r()*3);for(let i=0;i<n;i++)L.push(-.72+1.440*(i+.5)/n);c.save();
  L.forEach((a,i)=>{const X=Math.sin(a)*Rr,Y=y+Math.cos(a)*7-7,k=Math.cos(a);c.save();c.translate(X,Y);c.scale(k,1);if(ef&&i%4===2){}RU(c,-2,1.400,h,s*20+i,T('or7',.96,ef?.16:.5),1.100);RU(c,-2,0,h,s*20+i,ef?'rgba(8,8,22,.34)':'rgba(6,6,18,.92)',1.900);c.restore()});
  if(ef){/* effacée au burin : coups obliques, métal à nu */const q=rn(77);for(let i=0;i<46;i++){const a=-.8+q()*1.600,X=Math.sin(a)*Rr,Y=y+Math.cos(a)*7-7+(q()-.5)*h*1.300,l=5+q()*10,g=-.5+q()*.5;brise(c,[[X-l*.5,Y-l*g*.5],[X+l*.5,Y+l*g*.5]],q()<.5?T('or7',.74,.5):'rgba(6,6,18,.5)',.8+q()*1.300)}}c.restore()}
const cloche=()=>CAL(270,280,c=>{c.translate(135,16);const p=contour(1);
  /* anses */for(const x of [-18,0,18]){c.strokeStyle=T('or7',.03);c.lineWidth=9;c.beginPath();c.arc(x,-4,9,Math.PI,TAU);c.stroke();c.strokeStyle=T('or7',.4);c.lineWidth=5.500;c.stroke();c.strokeStyle=T('or7',.9);c.lineWidth=1.400;c.beginPath();c.arc(x,-5.500,10,Math.PI*1.050,Math.PI*1.600);c.stroke()}
  c.fillStyle=T('or7',.1);c.fill(p);c.save();c.clip(p);
  /* contre-jour : corps sombre, deux flancs ourlés par la lune, reflet du sol dessous */const Rr=['#0d0d1e','#1f1a2a','#3f3238','#75593f','#b98f58','#f0d8a4','#fffaf0'],tn=(v,a)=>K4.css(K4.ramp(Rr,v),a==null?1:a);
  for(let j=0;j<112;j++){const y=-8+j*2.150,q=PROF(Math.max(0,Math.min(214,y)));const N=72;for(let i=0;i<N;i++){const a=-Math.PI/2+Math.PI*i/N,b=a+Math.PI/N,m=(a+b)/2,bo=Math.pow(Math.abs(Math.sin(m)),7),v=.2+.1*Math.cos(m)+.62*bo+.16*Math.pow(Math.max(0,Math.cos(m+.55)),10)+(y>176?.1:0);poly(c,[[Math.sin(a)*q-.4,y],[Math.sin(b)*q+.4,y],[Math.sin(b)*q+.4,y+2.600],[Math.sin(a)*q-.4,y+2.600]],tn(v))}}
  B(c,null,[-120,-8,240,240],150,tn(.62,.12),31,1.400,44,4);B(c,null,[-120,-8,240,240],120,tn(0,.22),37,1.400,50,6);/* patine */B(c,null,[-120,20,240,200],46,'rgba(120,190,190,.10)',41,1.500,40,7);
  /* filets et frises */const an=(y,w,v)=>{for(const [d,z,l] of [[0,.02,w+2.400],[-.6,v,w],[-w*.45,v+.34,w*.3]]){c.strokeStyle=tn(z);c.lineWidth=l;c.beginPath();c.ellipse(0,y+d-9,PROF(y),9,0,0,Math.PI);c.stroke()}};an(16,2.600,.5);an(30,1.500,.42);an(146,1.600,.42);an(170,3.600,.56);an(180,1.500,.44);an(212,4.600,.6);
  /* frise : la Couronne, six points et un septième */for(let i=0;i<7;i++){const a=-.96+i*.32,X=Math.sin(a)*PROF(23),Y=23+Math.cos(a)*9-9;c.save();c.translate(X,Y);c.scale(Math.cos(a),1);c.fillStyle=tn(.02);c.beginPath();c.arc(0,1,i===3?4.600:3.200,0,TAU);c.fill();c.fillStyle=tn(i===3?.98:.66);c.beginPath();c.arc(-.4,.2,i===3?3.200:2,0,TAU);c.fill();c.restore()}
  for(let i=0;i<15;i++){const a=-1.260+i*.18,X=Math.sin(a)*PROF(196),Y=191+Math.cos(a)*9-9;c.save();c.translate(X,Y);c.scale(Math.cos(a),1);embleme(c,0,1,.5,.62);c.restore()}
  c.restore();
  /* sept noms, et une huitième ligne effacée */for(let i=0;i<8;i++)gravure(c,46+i*13.200,8,i+3,i===7);
  /* bouche : on voit l'intérieur */c.fillStyle='#090a1a';c.beginPath();c.ellipse(0,221,PROF(214)*.94,16,0,0,Math.PI);c.ellipse(0,221,PROF(214)*.94,5,0,Math.PI,0,true);c.fill();
  /* liseré de lune */for(const g of [-1,1]){const L=[];for(let i=1;i<=30;i++){const y=214*i/30;L.push([g*(PROF(y)-1.300),y])}brise(c,L,'rgba(255,248,232,.95)',2.400);brise(c,L.map(q=>[q[0]-g*3,q[1]]),'rgba(214,190,150,.45)',3)}
  c.strokeStyle='rgba(255,240,214,.75)';c.lineWidth=1.600;c.beginPath();c.ellipse(0,214,PROF(214)-1,22,0,.12,Math.PI-.12);c.stroke()},{k:Math.min(LB.dpr,2)*1.200});
function sonne(c,b,son){b=Math.max(-1,Math.min(1,b));b*=(.3+.7*(u=>u*u*(3-2*u))(Math.max(0,Math.min(1,(Math.abs(b)-.35)/.55))));c.drawImage(F.cloche,-135,-16,270,280);const Y=219,X=PROF(214)-3,h=19,E=(d,f0,f1)=>{c.beginPath();c.ellipse(0,Y+d,X,h,0,f0==null?0:f0,f1==null?TAU:f1)};
  c.fillStyle=T('or7',.06);c.beginPath();c.ellipse(0,Y+1.5,X+4,h+4.5,0,0,TAU);c.fill();c.fillStyle=T('or7',.5);c.beginPath();c.ellipse(0,Y,X+3,h+3.2,0,0,TAU);c.fill();
  /* dedans : la paroi du fond prend la lumière du sol */c.save();E(0);c.clip();c.fillStyle=lg(c,0,Y-h,0,Y+h,[[0,'#05050f'],[.45,'#15101c'],[1,'#5a4330']]);c.fillRect(-X,Y-h,2*X,2*h);for(const [d,v,w] of [[-5,.3,2],[-10,.2,1.6]]){c.strokeStyle=T('or7',v);c.lineWidth=w;c.beginPath();c.ellipse(0,Y+d,X*.96,h,0,.1,Math.PI-.1);c.stroke()}if(son>0){c.fillStyle=`rgba(255,246,222,${.4*son})`;c.fillRect(-X,Y-h,2*X,2*h)}c.restore();
  c.strokeStyle=T('or7',.95);c.lineWidth=1.8;E(2,.06,Math.PI-.06);c.stroke();
  /* battant : tige forgée, boule, bout */c.save();/* tout ce qui remonte dans la cloche est caché par la lèvre avant */c.beginPath();c.moveTo(-X-9,Y+80);c.lineTo(-X-9,Y);c.ellipse(0,Y-1.5,X+1,h,0,Math.PI,TAU);c.lineTo(X+9,Y);c.lineTo(X+9,Y+80);c.closePath();c.clip();const LT=1600;c.translate(0,Y-1-LT);c.rotate(-Math.asin(b*(X-19)/LT));c.translate(0,LT-139);const M=lg(c,-5,0,5,0,[[0,T('fer',.72)],[.4,T('fer',.36)],[1,T('fer',.08)]]);{const d=b*(X-19)*.8;poly(c,[[-3.4-d,60],[3.4-d,60],[5,130],[-5,130]],M)}piece(c,'M-15 139Q-15 124 0 123Q15 124 15 139Q14 153 0 154Q-14 153 -15 139Z',.42,{r:'fer',w:4,n:6});piece(c,'M-5 152L5 152L5 157Q0 160 -5 157Z',.34,{r:'fer',w:1.6});c.fillStyle=T('fer',.98,.85);c.beginPath();c.ellipse(-6,132,3.4,2.3,-.6,0,TAU);c.fill();c.restore();
  /* la lèvre avant repasse sur la tige */c.lineCap='butt';for(const [d,v,w] of [[-1.4,.08,6],[-1.6,.56,4],[-3,.96,1.3]]){c.strokeStyle=T('or7',v);c.lineWidth=w;E(d,Math.PI+.03,TAU-.03);c.stroke()}}
function toile(c,t,o){const w=66,h=107;c.save();c.beginPath();c.rect(-w,-h,2*w,2*h);c.clip();c.drawImage(F.toile,-w,-h,2*w,2*h);c.translate(17,146);PR.premier(c,0,0,t,{s:.94,cr:'nuit',j:1,sansC:1,vent:.15,h:[-14,-108],lev:.35,a:.06,mn:1,...o});c.restore();c.save();c.beginPath();c.rect(-w,-h,2*w,2*h);c.clip();c.drawImage(F.vernis,-w,-h,2*w,2*h);c.restore()}
const fondToile=()=>CAL(132,214,c=>{c.fillStyle=lg(c,0,0,0,214,[[0,'#1a2148'],[.5,'#56608a'],[1,'#c9b8a4']]);c.fillRect(0,0,132,214);B(c,null,[0,0,132,214],70,'rgba(255,236,206,.14)',5,-.5,60,12);B(c,null,[0,0,132,214],60,'rgba(14,18,50,.26)',9,-.6,60,14);K4.tour(c,22,206,.62,{side:1,neige:0,R:['#1a2148','#2c3664','#4c5888','#7f88ac','#b9b8c8','#ece2d6','#fff6e4'],Rt:['#1a2148','#2c3664','#4c5888','#7f88ac','#b9b8c8','#ece2d6','#fff6e4'],baie:'#fff6e0'})},{k:3});
const vernis=()=>CAL(132,214,c=>{const r=rn(9);c.strokeStyle='rgba(20,16,30,.2)';c.lineWidth=.6;for(let i=0;i<34;i++){let x=r()*132,y=r()*214;c.beginPath();c.moveTo(x,y);for(let j=0;j<4;j++){x+=(r()-.5)*16;y+=(r()-.5)*16;c.lineTo(x,y)}c.stroke()}const g=c.createRadialGradient(60,90,40,66,107,140);g.addColorStop(0,'rgba(255,230,180,.07)');g.addColorStop(1,'rgba(16,10,26,.55)');c.fillStyle=g;c.fillRect(0,0,132,214);poly(c,[[0,0],[40,0],[0,70]],'rgba(255,255,255,.08)')},{k:3});
function cadre(c,w,h,e,v,om){/* baguette de laiton moulurée, coins à l'emblème */const V=v||.5;if(om!==0){c.fillStyle='rgba(6,8,24,.5)';c.fillRect(-w-e+7,-h-e+9,2*(w+e),2*(h+e))}
  for(const [d,k,dv] of [[e,e*.4,0],[e*.6,e*.35,-.2],[e*.25,e*.25,.18]]){const a=w+d,b=h+d,i=w+d-k,j=h+d-k;poly(c,[[-a,-b],[a,-b],[i,-j],[-i,-j]],T('or7',V+dv+.28));poly(c,[[-a,-b],[-i,-j],[-i,j],[-a,b]],T('or7',V+dv+.2));poly(c,[[a,-b],[a,b],[i,j],[i,-j]],T('or7',V+dv-.22));poly(c,[[-a,b],[a,b],[i,j],[-i,j]],T('or7',V+dv-.12))}
  brise(c,[[-w-e,h+e],[-w-e,-h-e],[w+e,-h-e]],T('or7',1,.8),1.200);for(const [X,Y] of [[-1,-1],[1,-1],[-1,1],[1,1]]){const x=X*(w+e*.5),y=Y*(h+e*.5),q=e*.95;piece(c,`M${x-q} ${y}L${x} ${y-q}L${x+q} ${y}L${x} ${y+q}Z`,V+.1,{r:'or7',w:2,t:0});c.fillStyle=T('nuit',.3);c.beginPath();c.arc(x,y,q*.34,0,TAU);c.fill();c.fillStyle='rgba(255,255,255,.8)';c.fillRect(x-q*.2,y-q*.2,q*.14,q*.14)}
  const q=e*1.500;piece(c,`M${-q} ${-h-e}Q${-q*.8} ${-h-e-q*1.300} 0 ${-h-e-q*1.700}Q${q*.8} ${-h-e-q*1.300} ${q} ${-h-e}Z`,V+.06,{r:'or7',w:3});embleme(c,0,-h-e-q*.55,e*.062,.95)}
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
function fond(c,t,o){o=o||{};met(c,F.ciel);const d=Math.sin(t*.05)*40;
  c.drawImage(F.n0,-270-70+d*.4,284-HN,1500,250+HN);met(c,F.tours);
  /* fanaux de la Couronne */for(const [x,y,s,n,k] of CO)if(k){const Y=y+12*s-109*s,rp=o.rep?o.rep(x):0,p=Math.min(1,.6+.4*Math.sin(t*1.300+x)*(1-rp)+.4*rp);LB.da.glow(c,x,Y,(40*s+14)*(1+1.600*rp),K7.HA[n],Math.min(1,.85*p+.15*rp));if(rp>.02){for(let i=0;i<2;i++){const q=(1-rp)*46*s*2+i*9;c.strokeStyle=`rgba(${K7.HA[n]},${rp*(.8-.35*i)})`;c.lineWidth=2.200-i;c.beginPath();c.ellipse(x,Y,12+q*1.250,6+q*.6,0,0,TAU);c.stroke()}}c.fillStyle='#fff';c.globalAlpha=.8*p;c.fillRect(x-1.200,Y-3*s,2.400,7*s);c.globalAlpha=1}
  c.drawImage(F.n1,-270+20-d,322-HN,1500,220+HN);D6.vols(c,t,250,214,6,.8);c.drawImage(F.n2,-270-30+d*1.600,362-HN,1500,190+HN);
  /* le son passe sur la mer de nuages : des crêtes claires, qui s'éloignent */for(const e of o.ondes||[])if(e>0&&e<1){const R_=70+e*860,a=Math.pow(1-e,1.300);c.save();c.beginPath();c.rect(-AI,296,1300,130);c.clip();for(const [dr,w,al] of [[0,7,.5],[-10,2.500,.95],[-34,4,.26]]){c.strokeStyle=`rgba(255,250,238,${al*a})`;c.lineWidth=w*(1+e);c.beginPath();c.ellipse(CX,352,Math.max(1,R_+dr),Math.max(1,(R_+dr)*.15),0,0,TAU);c.stroke()}c.restore()}}
function avant(c,t){const r=rn(51);for(let i=0;i<44;i++){const x=-AI+((r()*1300+t*(5+r()*9))%1300),y=((r()*H-t*(2+r()*5))%H+H)%H,z=.7+r()*1.700,s=.5+.5*Math.sin(t*(1+r())+i),q=Math.max(0,1-Math.abs(x-CX)/520);c.fillStyle=`rgba(255,248,232,${(.12+.6*q)*s})`;c.fillRect(x+Math.sin(t*.6+i)*9,y,z,z)}
  D6.brume(c,500,34,.1,t*9,'210,215,240',5)}
function init(){F.ciel=plein(ciel);F.haut=CAL(1300,142,c=>{c.fillStyle=lg(c,0,0,0,142,[[0,'#04061a'],[1,'#070a22']]);c.fillRect(0,0,1300,142);const r=rn(6);for(let i=0;i<60;i++){c.fillStyle=`rgba(255,250,236,${.2+.5*r()})`;c.fillRect(r()*1300,r()*142,1.3,1.3)}});
  F.n0=nue(26,5,.34,250);F.n1=nue(38,8,.28,220);F.n2=nue(54,13,.2,190,560);F.tours=plein(tours);F.cloche=cloche();F.toile=fondToile();F.vernis=vernis();
  F.cadre=CAL(200,300,c=>{c.translate(100,160);const p=new Path2D();p.rect(-100,-160,200,300);p.rect(-66,-107,132,214);c.clip(p,'evenodd');cadre(c,66,107,15,null,0)/* son ombre est peinte sur le mur, dans salle.js */},{k:2});}
return{init,fond,avant,sonne,cadre,toile,plein,oriflamme,F,LU,arc}})();
const NB=K6.R.nuit;
const SL=(()=>{const {T,TAU,cl,ez,lp,rn,lg,poly,B,ligne,brise,piece,chaine,lueur}=K6,
 AI=170,
 VX=785,
 HY=330,
 DC=1100,
 R0=820,
 EP=78,
 HS=300,
 HC=560,
 Q={};
const pj=(X,h,Z)=>{const s=DC/(DC-Z);return[VX+(X-VX)*s,HY+(132-h)*s,s]},
 pa=(a,r,h)=>pj(VX+Math.cos(a)*r,h,Math.sin(a)*r);
const DEG=Math.PI/180,
 AX=[-123.75,-101.25,-78.75,-56.25,-33.75,-18.5,18.5,37.5,60,82.5,105,127.5],
 AC=i=>(AX[i+6]-90)*DEG,
 PB=i=>AC(i+1)-AC(i),
 MUR=0;
const M=(v,a)=>T('marbre',cl(v),a),
 clip=(c,L,f,rule)=>{c.save();c.beginPath();L.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.clip(rule||'nonzero');f();c.restore()};
const met=(c,L)=>c.drawImage(L,-AI,-140,960+2*AI,680);
let FERME=0;
const TROU=[785,453,39,11],
 EL=(a,k,d)=>{const [px,py,rx,ry]=UM.PUITS;return[px+Math.cos(a)*rx*k,py+Math.sin(a)*ry*k+(d||0)]},
 ov=(c,k,d)=>{const [px,py,rx,ry]=UM.PUITS;c.beginPath();c.ellipse(px,py+(d||0),rx*k,ry*k,0,0,TAU)};
function collier(c){const [x,y,rx,ry]=TROU,e=(r,q,d)=>{c.beginPath();c.ellipse(x,y+d,r,q,0,0,TAU)};
  e(rx+19,ry+7,13);c.fillStyle='rgba(4,5,14,.6)';c.fill();
  const mur=(r,q,d0,d1,col)=>{c.beginPath();c.ellipse(x,y+d0,r,q,0,Math.PI,0,true);c.ellipse(x,y+d1,r,q,0,0,Math.PI);c.closePath();c.fillStyle=col;c.fill()},g=lg(c,x-rx-14,0,x+rx+14,0,[[0,T('fer',.62)],[.3,T('fer',.34)],[.75,T('fer',.16)],[1,T('fer',.3)]]);
  mur(rx+15,ry+5,6,11,T('fer',.05));mur(rx+14,ry+4.6,6,9.5,g);mur(rx+11,ry+3.6,0,8,T('fer',.05));mur(rx+10,ry+3.2,0,7,g);
  for(const [w,v] of [[2.8,.08],[1.8,.55],[.7,.95]]){c.strokeStyle=T('or7',v);c.lineWidth=w;c.beginPath();c.ellipse(x,y+4,rx+10.4,ry+3.3,0,.05,Math.PI-.05);c.stroke()}
  e(rx+11,ry+3.6,0);c.fillStyle=T('fer',.06);c.fill();e(rx+10,ry+3,0);c.fillStyle=lg(c,0,y-14,0,y+14,[[0,T('fer',.72)],[1,T('fer',.4)]]);c.fill();
  for(let i=0;i<14;i++){const a=(i+.5)*TAU/14,X=x+Math.cos(a)*(rx+5.6),Y=y+Math.sin(a)*(ry+1.7);c.fillStyle=T('fer',.06);c.beginPath();c.ellipse(X+.4,Y+.7,2.2,1.2,0,0,TAU);c.fill();c.fillStyle=T('fer',.95);c.beginPath();c.ellipse(X,Y,1.5,.8,0,0,TAU);c.fill()}
  e(rx+1,ry+.6,0);c.fillStyle=T('fer',.04);c.fill();e(rx,ry,0);c.fillStyle='#04040c';c.fill();
  c.save();e(rx,ry,0);c.clip();c.strokeStyle=T('fer',.3);c.lineWidth=5;e(rx,ry,4);c.stroke();c.restore();
  c.strokeStyle=T('fer',.98,.9);c.lineWidth=1.1;c.beginPath();c.ellipse(x,y,rx+10,ry+3,0,Math.PI*1.05,Math.PI*1.95);c.stroke()}
function doigts(c,t,tir,lum,A){const [x,y,rx,ry]=TROU;A.forEach((a,i)=>{const X=x+Math.cos(a)*(rx-5),Y=y+Math.sin(a)*(ry-2)+3,l=(13+((i*7)%4)*4+(24+((i*5)%3)*9)*tir)*(1-.5*lum*(1-tir))*(.85+.15*Math.sin(t*1.1+i*2));
  K6.ruban(c,K6.chaineT(X,Y,-1.57+.75*Math.cos(a)+.2*Math.sin(t*.9+i),l,{t,n:10,amp:.5,vit:1.5,ph:i*1.7,curl:.9*(Math.cos(a)<0?-1:1)}),4.4+2.4*tir,{r:'nuit',v:.05,pointe:.1,bord:0,om:0})})}
function devantTrou(c,t,tir){const [x,y,rx,ry]=TROU;c.save();c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.clip();c.fillStyle=lg(c,0,y-4,0,y+ry,[[0,'rgba(5,4,14,0)'],[1,'rgba(5,4,14,.92)']]);c.fillRect(x-rx,y-ry,2*rx,2*ry);c.restore();
  c.save();c.beginPath();c.ellipse(x,y,rx,ry,0,Math.PI,0,true);c.lineTo(x+90,y);c.lineTo(x+90,y+50);c.lineTo(x-90,y+50);c.lineTo(x-90,y);c.closePath();c.clip();collier(c);c.restore();if(tir>.15)doigts(c,t+4,tir*.8,0,[.7,2.5])}
function filets(c,t,lum,coup){const f=(1-.8*lum)*(1+.8*(coup||0));for(let i=0;i<13;i++){const a=i*TAU/13+.3,k=[.955,.51,.97][i%3],[X,Y]=EL(a,k,2),l=(13+((i*7)%5)*6)*f*(.6+.4*Math.sin(t*.9+i*2));if(l>2)K6.ruban(c,K6.chaineT(X,Y,-1.57+.35*Math.sin(t*.7+i),l,{t,n:9,amp:.6,vit:1.3,ph:i*1.3,curl:.7*(i%2?1:-1)}),2.6,{r:'nuit',v:.05,pointe:.1,bord:0,om:0})}}
const tour=t=>(((t*2.7+1.571)/TAU-.72)%1+1)%1;
function serment(c,t,k,coup){const u=tour(t),fi=u>.86?1-(u-.86)/.14:1;c.save();c.globalCompositeOperation='screen';
  if(k>0){const v=(u-.12)/.16;if(v>0&&v<1){const [x,y]=TROU;LB.da.glow(c,x,y,30+80*v,'236,242,255',.9*Math.sin(Math.PI*v)*k);for(const [w,al] of [[9,.2],[2.4,.8]]){c.strokeStyle=`rgba(236,242,255,${al*(1-v)*k})`;c.lineWidth=w;ov(c,lp(.24,1,v));c.stroke()}}
    const arcs=(f,a,m)=>{if(a<=0)return;for(const [w,al] of [[17,.16],[7,.38],[2.2,.95]]){c.strokeStyle=`rgba(232,240,255,${al*fi*k})`;c.lineWidth=w*m;c.lineCap='round';for(const g of [-1,1]){c.beginPath();for(let j=0;j<=40;j++){const p=f(g*Math.PI*a*j/40);j?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}c.stroke()}}};
    arcs(b=>EL(b,1.0,1),cl((u-.22)/.3),1);arcs(b=>pa(b,330,0),cl((u-.42)/.34),1.1)}
  if(coup>0)for(const r of [330,604]){const R=r*lp(1.12,1,coup);for(const [w,al] of [[14,.18],[5,.45],[1.8,.9]]){c.strokeStyle=`rgba(236,242,255,${al*coup})`;c.lineWidth=w;c.beginPath();for(let j=0;j<=60;j++){const p=pa(j*TAU/60,R,0);j?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}c.stroke()}}
  c.restore()}
const NAM=AC(MUR)+PB(MUR)/2,
 NO=[Math.cos(NAM),Math.sin(NAM)],
 NT=[-Math.sin(NAM),Math.cos(NAM)],
 ND=52,
 nw=(x,d)=>[VX+NO[0]*(R0+EP+d)+NT[0]*x,NO[1]*(R0+EP+d)+NT[1]*x],
 npt=(x,h,d)=>{const p=nw(x,d);return pj(p[0],h,p[1])};
const P7X=-19,
 P7H=374,
 P7Z=.58;
let OM=null;
const MB=[-150,150,-200,180];
function surMur(c,f){const m=c.getTransform(),z=Math.hypot(m.a,m.b),k=Math.min(4,Math.max(1,z*P7Z*.62)),W=Math.ceil((MB[1]-MB[0])*k),H=Math.ceil((MB[3]-MB[2])*k);OM=OM||NEUF();if(OM.width!==W||OM.height!==H){OM.width=W;OM.height=H}
  const x=OM.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);x.setTransform(k,0,0,k,-MB[0]*k,-MB[2]*k);x.save();f(x);x.restore();
  const n=50,b=(MB[1]-MB[0])/n;for(let i=0;i<n;i++){const u0=MB[0]+i*b,u1=u0+b,um=(u0+u1)/2,a=npt(P7X+u0*P7Z,0,ND-5),e=npt(P7X+u1*P7Z,0,ND-5),t=npt(P7X+um*P7Z,P7H-MB[2]*P7Z,ND-5),d=npt(P7X+um*P7Z,P7H-MB[3]*P7Z,ND-5),re=i<n-1?.5/z:0,sw=b*k;c.drawImage(OM,i*sw,0,Math.min(W-i*sw,sw*(1+re/(e[0]-a[0]))),H,a[0],t[1],e[0]-a[0]+re,d[1]-t[1])}}
const EC=[VX+NO[0]*(R0+34),NO[1]*(R0+34)];
function colonne(c,X,Z,ray,h1,o){o=o||{};const b=pj(X,0,Z),s=b[2],x=b[0],q=rn(Math.round(X*3+Z)|0),r=ray*s,y=h=>b[1]-h*s,D=x<VX?1:-1,som=o.som||.0,L0=1-som;if(x<-330||x>1290)return;
  /* base : plinthe, deux tores */const bl=(w0,w1,h0,h_,v)=>{piece(c,`M${x-w0*r} ${y(h0)}L${x-w1*r} ${y(h_)}L${x+w1*r} ${y(h_)}L${x+w0*r} ${y(h0)}Z`,v*L0,{r:'marbre',w:4*s,sx:D>0?1:-1});ligne(c,[[x-w1*r,y(h_)],[x+w1*r,y(h_)]],M((v+.36)*L0,.9),1.4*s)};bl(1.62,1.6,-4,16,.34);bl(1.44,1.36,16,27,.46);bl(1.2,1.22,27,33,.24);bl(1.3,1.16,33,43,.5);
  /* fût */const n=16,top=o.casse||h1;for(let k=0;k<n;k++){const a0=-Math.PI/2+Math.PI*k/n,a1=a0+Math.PI/n,x0=x+Math.sin(a0)*r,x1=x+Math.sin(a1)*r,m=Math.sin((a0+a1)/2)*D,v=(.17+.1*Math.cos(a0*1.3)+.66*Math.pow(Math.max(0,m),5)+(k%2?.07:-.05)+.1*Math.pow(Math.max(0,-m),6))*L0;c.fillStyle=lg(c,0,y(top),0,y(40),[[0,M(v-.04)],[.5,M(v+.03)],[1,M(v+.07)]]);c.fillRect(x0-.3,y(top),x1-x0+.6,y(42)-y(top))}
  const pf=[[x-r,y(top)-9],[x+r,y(top)-9],[x+r,y(42)],[x-r,y(42)]];clip(c,pf,()=>{B(c,null,[x-r,y(top),2*r,y(42)-y(top)],16,M(.62*L0,.12),(X|0)+5,1.45,80*s,4*s);B(c,null,[x-r,y(top),2*r,y(42)-y(top)],16,M(.02,.22),(X|0)+9,1.45,70*s,5*s);for(let h=42+74;h<top;h+=74+q()*10){c.strokeStyle=M(.03);c.lineWidth=2.2*s;c.beginPath();c.ellipse(x,y(h),r,r*.12*(h>132?-1:1)<0?r*.12:r*.1,0,h>132?Math.PI:0,h>132?TAU:Math.PI);c.stroke();c.strokeStyle=M(.6*L0,.6);c.lineWidth=.9*s;c.beginPath();c.ellipse(x,y(h)+2*s,r,r*.11,0,h>132?Math.PI:0,h>132?TAU:Math.PI);c.stroke();if(q()<.6){const u=(q()-.5)*1.4;poly(c,[[x+u*r-6*s,y(h)],[x+u*r+7*s,y(h)-1],[x+u*r+3*s,y(h)+9*s],[x+u*r-3*s,y(h)+6*s]],M(.5*L0))}}
    /* fêlure */if(q()<.7){const L=[];let u=(q()-.5)*1.2;for(let k=0;k<6;k++){L.push([x+u*r,y(70+k*30+q()*14)]);u+=(q()-.5)*.5}brise(c,L,M(.02,.9),2*s);brise(c,L.map(p=>[p[0]+D*1.4*s,p[1]]),M(.8*L0,.5),.9*s)}});
  brise(c,[[x+D*(r-1),y(top)],[x+D*(r-1),y(44)]],`rgba(255,246,228,${.92*L0+.05})`,1.8*s);
  if(o.casse){/* rompue */const L=[[x-r,y(top)+2]];for(let k=1;k<8;k++)L.push([x-r+2*r*k/8,y(top)-(k%2?16:3)*s*(.6+q())]);L.push([x+r,y(top)-6*s]);poly(c,[...L,[x+r,y(top)+9*s],[x-r,y(top)+9*s]],M(.3*L0));brise(c,L,M(.95*L0+.05),1.8*s);return}
  /* bague de laiton et chapiteau : deux rangs de feuilles, tailloir */for(const [h,w] of [[h1-6,5],[h1+1,2.4]]){c.strokeStyle=T('or7',.08);c.lineWidth=(w+2)*s;c.beginPath();c.moveTo(x-r*1.06,y(h));c.lineTo(x+r*1.06,y(h));c.stroke();c.strokeStyle=T('or7',.5*L0);c.lineWidth=w*s;c.stroke();ligne(c,[[x-r*1.04,y(h)-w*.3*s],[x+r*1.04,y(h)-w*.3*s]],T('or7',.9*L0),1.1*s)}
  const Hc=46;piece(c,`M${x-r} ${y(h1+3)}Q${x-r*1.02} ${y(h1+26)} ${x-r*1.62} ${y(h1+Hc)}L${x+r*1.62} ${y(h1+Hc)}Q${x+r*1.02} ${y(h1+26)} ${x+r} ${y(h1+3)}Z`,.3*L0,{r:'marbre',w:4*s,sx:D>0?1:-1});for(const [n_,h0,hh,e,v] of [[5,h1+20,26,1.5,.4],[4,h1+3,25,1.12,.52]])for(let k=0;k<n_;k++){const u=(k+.5)/n_*2-1,X0=x+u*r*.86,X1=x+u*r*e,w=r*.3,y0=y(h0),y1=y(h0+hh);piece(c,`M${X0-w*.7} ${y0}Q${X1-w*1.2} ${lp(y0,y1,.6)} ${X1} ${y1}Q${X1+w*1.2} ${lp(y0,y1,.6)} ${X0+w*.7} ${y0}Z`,(v+.16*u*D)*L0,{r:'marbre',w:2*s,t:0,sx:D>0?1:-1});ligne(c,[[X0,y0],[X1,y1+3*s]],M((v+.36)*L0,.8),1*s)}
  piece(c,`M${x-r*1.74} ${y(h1+Hc)}L${x-r*1.78} ${y(h1+Hc+14)}L${x+r*1.78} ${y(h1+Hc+14)}L${x+r*1.74} ${y(h1+Hc)}Z`,.5*L0,{r:'marbre',w:3*s,sx:D>0?1:-1});
  /* colonnette qui file jusqu'à la nervure */if(!o.nue)for(const [d,w,v] of [[0,11,.3],[D*4,3.4,.74]]){c.fillStyle=M(v*L0);c.fillRect(x+(d-w/2)*s,y(HC-2),w*s,y(h1+Hc+12)-y(HC-2))}
  /* médaillon à l'emblème, scellé sur la colonnette */if(!o.nue){c.save();c.translate(x,y(462));c.scale(s,s);c.fillStyle=M(.05);c.beginPath();c.arc(1.5,3,29,0,TAU);c.fill();for(const [rr,col] of [[27,M(.52)],[23.5,T('or7',.12)],[22.5,T('or7',.56)],[19,T('nuit',.3)]]){c.fillStyle=col;c.beginPath();c.arc(0,0,rr,0,TAU);c.fill()}c.strokeStyle=T('or7',.95);c.lineWidth=1.3;c.beginPath();c.arc(0,0,22,D>0?-1.2:1.9,D>0?.9:4.3);c.stroke();K7.embleme(c,0,2.5,1.02,.72);c.restore()}}
function cloche(c,t,son,cy,ba,bt){const a=ba!=null?ba:son*Math.sin((cy-2)*Math.PI/.95+1.57)*.1+.012*Math.sin(t*.7),k=1.18;c.save();c.translate(VX,-174);
  for(const g of [-1,1])chaine(c,[[g*120,-20],[g*60,-10],[g*40,0],[g*30,14]],7,8,.5);c.rotate(a);c.scale(k,k);const p=.36+.1*Math.sin(t*1.6)+.6*son;lueur(c,0,226,110+90*son,.5*p,'255,248,232');
  /* le battant frappe la lèvre à chaque bout de course, rebondit et traverse */const ph=Math.cos((cy-2)*Math.PI/.95);S7.sonne(c,bt!=null?bt:son>0?-Math.min(1,son*1.1)*Math.asin(ph)*2/Math.PI:-a*7,son);if(son>0){c.save();c.globalCompositeOperation='screen';c.globalAlpha=.4*son;c.drawImage(S7.F.cloche,-135,-16,270,280);c.restore()}c.restore()}
const RAIS=[[452,330,46,112,.2,0],[492,424,20,56,.16,1.3],[404,238,16,48,.12,2.1]];
function rais(c,t,s){c.save();c.globalCompositeOperation='screen';RAIS.forEach((q,i)=>{c.globalAlpha=(.82+.18*Math.sin(t*.45+q[5]))*(1-.45*(s.roi||0));c.drawImage(Q.r[i],110,-150,480,640)});c.restore();
  const r=rn(19);for(let i=0;i<40;i++){const u=((r()+t*(.012+r()*.02))%1),z=r()*2-1,x=lp(452,330,u)+z*lp(40,100,u)+8*Math.sin(t*.5+i),y=-20+u*480;c.fillStyle=`rgba(255,250,236,${(.2+.6*r())*Math.sin(Math.PI*u)*(.5+.5*Math.sin(t*(.8+r())+i))})`;const q=.8+r()*1.6;c.fillRect(x,y,q,q)}}
function voiles(c,t){for(const [i,h,ph,v] of [[-5,150,0,.5],[-4,126,1.7,.54],[-3,112,3.1,.58]]){const z=pa(AC(i),R0-60,HS+190),s=z[2];S7.oriflamme(c,z[0],z[1],34*s*1.15,h*s*1.5,t*.8+ph,ph,v)}}
function gorge(c,t,s){const [px,py,rx,ry]=UM.PUITS;c.save();c.beginPath();c.ellipse(px,py,rx,ry,0,0,TAU);c.clip();const g=c.createRadialGradient(px,py+26,8,px,py+26,rx);g.addColorStop(0,`rgba(132,104,220,${.3+.12*Math.sin(t*1.2)})`);g.addColorStop(1,'rgba(132,104,220,0)');c.fillStyle=g;c.fillRect(px-rx,py-ry,2*rx,2*ry);c.restore()}
const LO=[['VI',1,2.66],['I',1,2.93],['II',0,3.3],['III',1,2.4],['IV',0,5.95],['V',0,.42]];
function logements(c,t,rep){for(const [n,on,a] of LO){const z=pa(a,609,0),x=z[0],y=z[1],s=z[2],p=on?.5+.2*Math.sin(t*1.3+a*3)+.5*rep(x):0;if(x<-200||x>1160)continue;if(on)LB.da.glow(c,x,y,(26+30*rep(x))*s,K7.HA[n],.5*p);c.save();c.translate(x,y);c.scale(s,s*.24);for(const [r,col] of [[21,T('or7',.06)],[18.5,T('or7',.6)],[14,T('or7',.14)],[12.5,on?K7.TE[n][2]:'#0a0c22']]){c.fillStyle=col;c.beginPath();c.arc(0,0,r,0,TAU);c.fill()}if(on){c.fillStyle='rgba(255,255,255,.8)';c.beginPath();c.arc(-3.5,-4,3,0,TAU);c.fill()}else{c.strokeStyle='rgba(120,128,170,.5)';c.lineWidth=1.6;c.beginPath();c.moveTo(-9,-4);c.lineTo(0,3);c.lineTo(8,-6);c.stroke()}c.restore()}}
function lune(c,t,s){/* halo derrière lui : il se découpe */lueur(c,S7.LU[0],S7.LU[1],300,.13+.02*Math.sin(t*.6),'214,220,250')}
function portrait7(c,t,o){if(o.toile===0)return;surMur(c,g=>{S7.toile(g,t*.8,o.po);g.drawImage(S7.F.cadre,-100,-160,200,300)})}
const W0=[EC[0]-40,EC[1]+14],
 pose=(X,h,Z)=>{const p=pj(X,h,Z);return{x:p[0],y:p[1],s:1.18*p[2]/.924}},
 sur=()=>pose(W0[0],28,W0[1]);
return{colonne,pj,pose,sur,surMur,init(){K6.R.nuit=NB},fond(c,t,s,o){c.fillStyle='#0a0e28';c.fillRect(-AI,-140,1300,680);c.save();c.beginPath();c.rect(-AI,-140,1300,680);c.clip();/* parallaxe : le lointain suit un peu la caméra */c.save();c.translate((SL.cx-480)*.16,0);c.drawImage(S7.F.haut,-AI,-140,1300,142);S7.fond(c,t,o);lune(c,t,s);c.restore();met(c,Q.sol);const r0=o&&o.rep||(()=>0);if(FERME){const k=o.sc==null?1:o.sc,u=tour(t),e=k*(u>.72?ez((u-.72)/.1)*(1-cl((u-.88)/.12)):0);serment(c,t,k,o.coup||0);logements(c,t,x=>Math.max(r0(x),.8*e))}else logements(c,t,r0);met(c,Q.bati);voiles(c,t);
  if(FERME)filets(c,t,(o.sc==null?1:o.sc)*Math.sin(Math.PI*cl((tour(t)-.2)/.8)),o.coup);else gorge(c,t,s);portrait7(c,t,o||{});c.restore()},tir:0,avant(c,t,pres){if(FERME)devantTrou(c,t,SL.tir);if(!pres)SL.cadre(c);S7.avant(c,t);const g=c.createRadialGradient(560,250,300,560,250,760);g.addColorStop(0,'rgba(8,7,22,0)');g.addColorStop(1,'rgba(8,7,22,.55)');c.fillStyle=g;c.fillRect(-AI,-140,1300,680)},cloche,rais,cadre(c){c.save();c.translate(-(SL.cx-480)*.3,0);met(c,Q.cadre);c.restore()},cx:480}})();
const TP=(()=>{const {TAU,cl,lp,rn,lg,poly,ligne}=K6;
Object.assign(K6.R,{temple:['#17152f','#312e5a','#5d5683','#94859f','#cdb9b2','#f1dfc6','#fffaf0'],orT:['#2a1420','#5a3222','#94602a','#cf9a45','#f3cf85','#fff3cf']});
Object.assign(K4.R,{temple:K6.R.temple,orT:K6.R.orT});
const T=(r,v,a)=>K6.T(r,cl(v),a),
 VX=600,
 VY=345,
 F=900,
 OE=164.4;
const CAM={x:0,h:0,z:0,vx:0,vy:0},
 P=(X,h,Z)=>{const s=F/(F+Z+CAM.z);return[VX+CAM.vx+(X-CAM.x)*s,VY+CAM.vy+(OE+CAM.h-h)*s,s]};
function pose(c,e,x0,x1,su,h0,h1,z){const d=1/z;for(let x=x0;x<x1;x+=d){const r=su(x+d/2);if(!r)continue;const [s,u]=r,r2=su(x+d*1.5)||r,w=Math.max(.6,Math.min(60,Math.abs(r2[1]-u)));if(u<0||u>e.l)continue;const y1=VY+((OE+CAM.h)-h1)*s,y0=VY+((OE+CAM.h)-h0)*s;c.drawImage(e,Math.max(0,Math.min(e.width-w*e.q,(u-w/2)*e.q)),0,w*e.q,e.height,x,y1,d*1.35,y0-y1)}}
const M0=K6.R.temple;
function pierre(c,b,hh,sw,vf,sd,o){const r=rn(sd),J=o.j,V=v=>T('temple',v);c.fillStyle=V(o.joint);c.fillRect(b[0],b[1],b[2],b[3]);
 /* un appareil de maçon : assises hautes et basses, longues et courtes pierres, parfois deux petites l'une sur l'autre, quelques blocs plus sombres ou plus clairs */
 const bloc=(x,y,w,h)=>{const j=J/2,v=vf(x+w/2,y+h/2)+(r()-.5)*2.6*o.bruit+(r()<.14?(r()<.5?-.09:.07):0);poly(c,[[x+j,y+j+r()],[x+w-j,y+j+r()],[x+w-j-r(),y+h-j],[x+j+r(),y+h-j]],lg(c,x,y,x+w*(r()-.3),y+h,[[0,V(v+.05*r())],[1,V(v-.06*r())]]));c.fillStyle=T('temple',v+.2,.7);c.fillRect(x+j+1,y+j+.3,w-J-2,J*.8);if(r()<.6){c.fillStyle=T('temple',v-.14,.6);c.fillRect(x+j+1,y+h-J*1.6,w-J-2,J)}
  /* usure : une ou deux plaques aux bords irréguliers, prises dans la pierre */c.save();c.beginPath();c.rect(x+j+1,y+j+1,w-J-2,h-J-2);c.clip();for(let m=r()*2.6|0;m>0;m--){const X=x+r()*w,Y=y+r()*h,A=r()*Math.PI,l=(.1+.55*r()*r())*w,k=l*(.18+.5*r()),n=9,Q=[];for(let i=0;i<n;i++){const a=i/n*TAU,q=.6+.55*r(),X_=Math.cos(a)*l*q,Y_=Math.sin(a)*k*q;Q.push([X+X_*Math.cos(A)-Y_*Math.sin(A),Y+X_*Math.sin(A)+Y_*Math.cos(A)])}c.fillStyle=T('temple',v+(r()<.5?.16:-.17),.14+.2*r());c.beginPath();Q.forEach((q,i)=>{const s=Q[(i+1)%n],mx=(q[0]+s[0])/2,my=(q[1]+s[1])/2;i?c.quadraticCurveTo(q[0],q[1],mx,my):c.moveTo(mx,my)});c.quadraticCurveTo(Q[0][0],Q[0][1],(Q[0][0]+Q[1][0])/2,(Q[0][1]+Q[1][1])/2);c.fill()}if(r()<.4)for(let i=0;i<3+6*r();i++){c.fillStyle=T('temple',v-.24,.5);c.beginPath();c.arc(x+r()*w,y+r()*h,.4+.9*r(),0,TAU);c.fill()}c.restore();};
 let pre=1;for(let y=b[1]-r()*hh*.4;y<b[1]+b[3];){let q=.58+Math.pow(r(),1.3)*1;if(Math.abs(q-pre)<.18)q=pre>1?q-.3:q+.34;pre=q;const h=hh*Math.max(.5,q);for(let x=b[0]-r()*sw*1.4;x<b[0]+b[2];){const w=sw*(q>1.1?.55+r()*1.15:.4+r()*1.1);if(h>hh*1.15&&r()<.3){const k=h*(.38+.24*r()),m=w*(.35+.3*r());bloc(x,y,w,k);if(r()<.5)bloc(x,y+k,w,h-k);else{bloc(x,y+k,m,h-k);bloc(x+m,y+k,w-m,h-k)}}else bloc(x,y,w,h);x+=w}y+=h}}
function marbre(c,p,b,hh,sw,vf,sd,o){o=o||{};c.save();if(p)c.clip(p);const K={bruit:.045,joint:.022,j:Math.min(.9,.25+hh*.02),...o};if(K6.R.temple!==M0)pierre(c,b,hh,sw,vf,sd,K);else B6.mur(c,p,b,hh,sw,vf,sd,{r:'temple',bruit:.045,touche:.06,joint:.022,j:Math.min(.9,.25+hh*.02),...o});veines(c,b,Math.round(b[2]*b[3]/5200),sd+3,o.va==null?.3:o.va);c.restore()}
function veines(c,b,n,sd,a){const r=rn(sd);c.save();c.lineCap='round';for(let i=0;i<n;i++){let x=b[0]+r()*b[2],y=b[1]+r()*b[3],an=.7+r()*1.1+(r()<.3?1.5:0);const l=14+r()*46,k=4+(r()*4|0);c.strokeStyle=r()<.55?T('temple',.36,a*(.4+r()*.6)):T('orT',.55,a*(.3+r()*.5));for(let j=0;j<k;j++){c.lineWidth=.5+1.3*r();c.beginPath();c.moveTo(x,y);an+=(r()-.5)*1.1;const X=x+Math.cos(an)*l/k,Y=y+Math.sin(an)*l/k;c.quadraticCurveTo((x+X)/2+r()*4-2,(y+Y)/2+r()*4-2,X,Y);c.stroke();x=X;y=Y}}c.restore()}
function moulure(c,x0,x1,y,h,v,o){o=o||{};const r=o.r||'temple';c.fillStyle=lg(c,0,y,0,y+h,[[0,T(r,v+.34)],[.16,T(r,v+.14)],[.5,T(r,v)],[.8,T(r,v-.18)],[1,T(r,v-.34)]]);c.fillRect(x0,y,x1-x0,h);c.fillStyle=T(r,v-.5,.8);c.fillRect(x0,y+h,x1-x0,h*.14)}
function colonne(c,X,Z,r,H,o){o=o||{};const v0=o.v==null?.5:o.v,[x,,s]=P(X,0,Z),y=h=>P(X,h,Z)[1],pl=h=>.9*Math.abs((OE+CAM.h)-h)*s/F*(1+0)+.012,R=r*s,cap=o.cap||r*2.1,hb=r*1.15,E=(h,q,a0,a1,dir)=>c.ellipse(x,y(h),R*q,R*q*pl(h),0,a0,a1,dir),dv=(OE+CAM.h);
 const clair=o.clair||(u=>.34*Math.pow(Math.max(0,Math.cos((u+.62)*1.75)),1.4)-.24*Math.max(0,u)+.3*Math.pow(Math.max(0,-u),7));
 /* un tambour : tranche de colonne entre deux hauteurs, éclairée en rond */
 const fut=(h0,h1,q0,q1,v,mat,cannel)=>{const p=new Path2D();const e=(h,q,s0,s1,d)=>p.ellipse(x,y(h),R*q,Math.max(.01,R*q*pl(h)),0,s0,s1,d);/* bas : bord avant ; haut : bord avant ou arrière selon la hauteur */if(h0<dv)e(h0,q0,0,Math.PI,false);else e(h0,q0,0,Math.PI,true);/* en haut, toujours l'arc du dessus : le bord arrière sous l'œil, le bord avant au-dessus */e(h1,q1,Math.PI,TAU,false);p.closePath();const g=c.createLinearGradient(x-R*q0,0,x+R*q0,0);for(let i=0;i<=16;i++){const u=i/8-1;g.addColorStop(i/16,T(mat||'temple',v+clair(Math.asin(cl((u+1)/2)*2-1)/1.571)))}c.fillStyle=g;c.fill(p);
  if(cannel){c.save();c.clip(p);const n=9;for(let i=-n+1;i<n;i++){const a=i/n*1.571,a2=(i+.62)/n*1.571,sx=Math.sin(a),s2=Math.sin(a2),u=a/1.571,Y0=y(h0)+2,Y1=y(h1)-2;c.fillStyle=T('temple',v+clair(u)-.2);c.beginPath();c.moveTo(x+R*q0*sx,Y0);c.lineTo(x+R*q1*sx,Y1);c.lineTo(x+R*q1*s2,Y1);c.lineTo(x+R*q0*s2,Y0);c.fill();const k=.68;c.fillStyle=T('temple',v+clair(u)+.05);c.beginPath();c.moveTo(x+R*q0*lp(sx,s2,.45),Y0);c.lineTo(x+R*q1*lp(sx,s2,.45),Y1);c.lineTo(x+R*q1*s2,Y1);c.lineTo(x+R*q0*s2,Y0);c.fill()}veines(c,[x-R,y(h1),R*2,y(h0)-y(h1)],Math.round((h1-h0)/26),(X*3+Z)|0,.13);c.restore()}return p};
 const dalle=(h0,h1,q,v,mat)=>{const d=r*q;/* bloc carré, vu en vraie perspective */const A=P(X-d,h0,Z-d),B=P(X+d,h0,Z-d),C=P(X+d,h1,Z-d),D=P(X-d,h1,Z-d),A2=P(X-d,h0,Z+d),B2=P(X+d,h0,Z+d),C2=P(X+d,h1,Z+d),D2=P(X-d,h1,Z+d);if(h1<(OE+CAM.h))poly(c,[D,C,C2,D2],T(mat||'temple',v+.22));if(h0>(OE+CAM.h))poly(c,[A,B,B2,A2],T(mat||'temple',v-.3));if(X>0)poly(c,[A,D,D2,A2],T(mat||'temple',v+.24));else poly(c,[B,C,C2,B2],T(mat||'temple',v-.16));poly(c,[A,B,C,D],T(mat||'temple',v));ligne(c,[D,C],T(mat||'temple',v+.36),Math.max(.5,1.6*s));ligne(c,[A,B],T(mat||'temple',v-.34),Math.max(.5,1.4*s))};
 /* ombre au sol, portée vers nous et la droite */if(!o.nu){c.save();c.globalCompositeOperation='multiply';const a=P(X-r*1.3,0,Z),b=P(X+r*1.5,0,Z),d=P(X+r*4.2,0,Z-330),e=P(X+r*1.2,0,Z-330);c.fillStyle=lg(c,0,a[1],0,d[1],[[0,'rgba(120,104,170,.75)'],[1,'rgba(150,130,190,0)']]);c.beginPath();for(const q of [a,b,d,e])c.lineTo(q[0],q[1]);c.fill();c.restore()}
 /* base ronde, deux tores : aucun socle carré qui avance */fut(0,hb*.3,1.5,1.5,v0-.02);fut(hb*.3,hb*.42,1.36,1.36,v0-.2);fut(hb*.42,hb*.72,1.42,1.36,v0+.02);fut(hb*.72,hb*.82,1.2,1.16,v0-.2);fut(hb*.8,hb*1.02,1.24,1.24,v0+.02,'orT');fut(hb*1.02,H-cap,1.02,.9,v0,null,1);
 /* le dessous de la bague, de chaque côté du fût */{const h=H-cap-r*.2,q=R*1.07;c.save();c.beginPath();c.rect(x-q,y(h)-q,q-R*.9,2*q);c.rect(x+R*.9,y(h)-q,q-R*.9,2*q);c.clip();c.beginPath();c.ellipse(x,y(h),q,q*pl(h),0,0,TAU);c.fillStyle=T('orT',.16);c.fill();c.restore()}
 for(const [h,q,e] of [[H-cap-r*.2,1.07,.34],[lp(hb,H-cap,.3),1.06,.2]])fut(h,h+r*e,q,q,.5,'orT');
 /* chapiteau : la corbeille s'évase, deux rangs de feuilles */fut(H-cap+r*.1,H-r*.42,.9,1.18,v0-.16);
 const feuille=(u,h0,h1,q0,q1,v)=>{const a=u*1.571,sx=Math.sin(a),ca=Math.cos(a),X0=x+R*q0*sx,X1=x+R*q1*sx,Y0=y(h0)+R*q0*pl(h0)*ca*(h0<(OE+CAM.h)?1:-1),Y1=y(h1),wd=R*.3*(.35+.65*ca),V=v+clair(u);c.fillStyle=T('orT',V-.3);c.beginPath();c.moveTo(X0-wd,Y0);c.bezierCurveTo(X0-wd*1.2,lp(Y0,Y1,.6),X1-wd*1.1,Y1,X1+(sx)*wd*.8,Y1-wd*.2);c.bezierCurveTo(X1+wd*1.1,Y1,X0+wd*1.2,lp(Y0,Y1,.6),X0+wd,Y0);c.fill();c.fillStyle=T('orT',V+.08);c.beginPath();c.moveTo(X0-wd*.7,Y0);c.bezierCurveTo(X0-wd*.9,lp(Y0,Y1,.6),X1-wd*.8,Y1+wd*.2,X1,Y1+wd*.1);c.bezierCurveTo(X1+wd*.1,Y1+wd*.4,X0+wd*.2,lp(Y0,Y1,.5),X0,Y0);c.fill();c.fillStyle=T('orT',V+.36);c.beginPath();c.ellipse(X1,Y1+wd*.12,wd*.72,wd*.28,sx*.4,0,TAU);c.fill();c.strokeStyle=T('orT',V-.42,.8);c.lineWidth=Math.max(.4,wd*.1);c.beginPath();c.moveTo(X0,Y0);c.lineTo(X1,Y1+wd*.4);c.stroke()};
 for(const u of [-.98,.98,-.66,.66,-.33,.33,0])feuille(u,H-cap+r*.55,H-r*.55,1,1.32,.46);for(const u of [-.84,.84,-.5,.5,-.17,.17])feuille(u,H-cap+r*.1,H-cap+r*1.1,.94,1.2,.56);
 for(const d of [-1,1]){const X1=x+d*R*1.22,Y1=y(H-r*.62),z=R*.27;for(const [q,v] of [[1,.12],[.86,.56],[.5,.2],[.34,.86]]){c.fillStyle=T('orT',v+(d<0?.08:-.06));c.beginPath();c.arc(X1,Y1,z*q,0,TAU);c.fill()}}
 /* le tailloir : une dalle mince, centrée sur le fût, à peine plus large que les volutes ; la poutre passe dessus */
 const tail=(h0,h1,q,v)=>{const f=h=>P(X,h,Z-r*.55),A=f(h0),B=f(h1),w=r*q*A[2],w2=r*q*s;poly(c,[[x-w,A[1]],[x+w,A[1]],[x+w2,y(h0)],[x-w2,y(h0)]],T('temple',v-.34));c.fillStyle=lg(c,x-w,0,x+w,0,[[0,T('temple',v+.12)],[.35,T('temple',v+.04)],[1,T('temple',v-.12)]]);c.fillRect(x-w,B[1],2*w,A[1]-B[1]);ligne(c,[[x-w,B[1]],[x+w,B[1]]],T('temple',v+.36),Math.max(.5,1.5*s));ligne(c,[[x-w,A[1]],[x+w,A[1]]],T('temple',v-.34),Math.max(.5,1.2*s))};
 tail(H-r*.4,H-r*.24,1.3,v0-.06);tail(H-r*.24,H,1.52,v0+.1)}
const profil=(W,HS,M,e)=>{const a0=Math.acos(e/(W+e)),k=M/((W+e)*Math.sin(a0));return(u,ex)=>{const g=u<0,q=1-Math.abs(u),a=q*a0,X=(W+e-(ex||0))*Math.cos(a)-e,h=(W+e-(ex||0))*Math.sin(a)*k;return[(g?-1:1)*Math.max(0,X),HS+h]}};
function bloc(c,X,Z,an,l,e,h0,h1,v,r,o){r=r||'temple';o=o||{};const C=Math.cos(an),S=Math.sin(an),q=(a,b,h)=>[X+a*C+b*S,h,Z-a*S+b*C],f=[[[-l,-e],[l,-e],-S,-C],[[l,-e],[l,e],C,-S],[[l,e],[-l,e],S,C],[[-l,e],[-l,-e],-C,S]];if(h0>(OE+CAM.h))poly(c,[q(-l,-e,h0),q(l,-e,h0),q(l,e,h0),q(-l,e,h0)].map(p=>P(...p)),T(r,v-.28));if(h1<(OE+CAM.h))poly(c,[q(-l,-e,h1),q(l,-e,h1),q(l,e,h1),q(-l,e,h1)].map(p=>P(...p)),T(r,v+.26));for(const [A,B,nx,nz] of f){const a=q(A[0],A[1],0),b=q(B[0],B[1],0),mx=(a[0]+b[0])/2,mz=(a[2]+b[2])/2;if(mx*nx+(mz+F)*nz>=0)continue;const k=v+.12*(-nz)-.12*nx*(1)+.0,G=[P(a[0],h0,a[2]),P(b[0],h0,b[2]),P(b[0],h1,b[2]),P(a[0],h1,a[2])],y0=Math.min(G[2][1],G[3][1]),y1=Math.max(G[0][1],G[1][1]);poly(c,G,lg(c,0,y0,0,y1,[[0,T(r,k+.07)],[1,T(r,k-.1)]]));ligne(c,[G[3],G[2]],T(r,k+.36),Math.max(.6,2*G[3][2]))}}
function rai(c,W,S,col,a){c.save();c.globalCompositeOperation='screen';const g=c.createLinearGradient((W[0][0]+W[1][0])/2,(W[0][1]+W[1][1])/2,(S[0][0]+S[1][0])/2,(S[0][1]+S[1][1])/2);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(.55,`rgba(${col},${a*.42})`);g.addColorStop(1,`rgba(${col},${a*.12})`);c.fillStyle=g;for(const k of [1,.72,.4]){c.beginPath();const m=(A,B,u)=>[lp((A[0]+B[0])/2,A[0],u),lp((A[1]+B[1])/2,A[1],u)];for(const p of [m(W[0],W[1],k),m(W[1],W[0],k),m(S[1],S[0],k),m(S[0],S[1],k)])c.lineTo(p[0],p[1]);c.fill()}c.restore()}
return{CAM,P,T,F,VX,pose,marbre,veines,moulure,colonne,profil,bloc,rai}})();
const GB=(()=>{const {TAU,lp}=K6,
 {P,F,VX}=TP;
const teinte=(p,f)=>{const o=[];for(const R of [K6.R,K4.R])for(const k in p){o.push([R,k,R[k]]);R[k]=p[k]}try{return f()}finally{for(const [R,k,v] of o)R[k]=v}};
const mur=(R,Zc,N,U)=>x=>{const d=x-VX,A=d*d+F*F,q=2*F*(F+Zc),C=(F+Zc)*(F+Zc)-R*R,D=q*q-4*A*C;if(D<0)return null;const k=(q+Math.sqrt(D))/(2*A),X=d*k,Z=F*k-F;return[1/k,Math.atan2(X,Z-Zc)*(U||R)+N/2]};
function dome(c,o){const p=(a,b,ex)=>{const R=o.R-(ex||0);return P(R*Math.cos(b)*Math.sin(a),o.h+R*o.k*Math.sin(b),o.Zc+R*Math.cos(b)*Math.cos(a))};for(let J=o.m-1;J>=0;J--)for(let i=0;i<o.n;i++){const j=o.monte?o.m-1-J:J,a=lp(-o.A,o.A,i/o.n),b=o.B*j/o.m,q=p(a+o.A/o.n,b);if(q[1]<-110||q[0]<-190||q[0]>1150)continue;o.piece(p,i,j,a,b,2*o.A/o.n,o.B/o.m,q)}return p}
const ronde=(x,w,yb,yn,k)=>{const p=new Path2D();p.moveTo(x-w,yb);p.lineTo(x-w,yn);p.ellipse(x,yn,w,w*(k||1),0,Math.PI,TAU);p.lineTo(x+w,yb);p.closePath();return p};
return{teinte,mur,dome,ronde}})();
const CL7=(()=>{const {T,TAU,cl,lp,rn,lg,poly,ligne,brise,piece,cale,chaine,lueur}=K6,PI=Math.PI,Sn=Math.sin,Cs=Math.cos,sm=v=>{v=cl(v);return v*v*(3-2*v)},w=(x,a,b)=>cl((x-a)/(b-a)),F={};
const PROF=y=>{const u=y/214;return u<.1?38+u*120:u<.62?lp(50,74,(u-.1)/.52)+6*Math.sin((u-.1)/.52*Math.PI)*-.6:74+44*Math.pow((u-.62)/.38,1.700)};
const GLY=['M-4 8L0 -8L4 8M-3 3H3','M-3 8V-8L4 -2L-2 1','M-4 -7L4 7M4 -7L-1 1','M-3 8V-7H3L0 -1','M0 -8L5 0L0 8L-5 0Z','M-4 7L-1 -8L2 2L5 -7','M-4 -6H4M0 -6V8M-4 3L4 1'].map(d=>new Path2D(d));
const RU=(c,x,y,h,s,col,w)=>{const k=h/17;c.save();c.translate(x,y);c.scale(k,k);c.strokeStyle=col;c.lineWidth=w/k;c.lineCap='round';c.lineJoin='round';c.stroke(GLY[(s*5+(s*s>>2))%7]);c.restore()};
const RO=y=>lp(.32,.23,y/214),RL_=121,RI=101,EL=RO(214),BY=214;/* aplatissement des cercles à la hauteur y ; lèvre, dehors et dedans */
/* le profil avec ses moulures : elles accrochent la lumière toutes seules */
const MOU=[[16,3.2,2.8],[30,2.2,2],[146,2.6,2.2],[170,4.2,3.4],[180,2.2,2],[207,4,4.6]],R1=y=>y<0?38*Math.sqrt(Math.max(0,1-(y/10)*(y/10))):PROF(Math.min(214,y))+MOU.reduce((m,[a,h,l])=>m+h*Math.exp(-((y-a)/l)*((y-a)/l)),0);
const P=(a,y,e)=>{const r=R1(y)+(e||0);return[Sn(a)*r,y-RO(y)*r*Cs(a)]};
const bruit=(x,y)=>{const h=(i,j)=>{const v=Sn(i*127.1+j*311.7)*43758.5453;return v-Math.floor(v)},i=Math.floor(x),j=Math.floor(y),u=sm(x-i),v=sm(y-j);return lp(lp(h(i,j),h(i+1,j),u),lp(h(i,j+1),h(i+1,j+1),u),v)};
/* des tons posés, fondus sur un petit bord : la touche d'un pinceau, pas un dégradé */
const pose_=(v,q)=>{const k=v/q,i=Math.floor(k);return(i+sm((k-i-.3)/.4))*q};
const ramp=(L,v)=>{v=cl(v)*(L.length-1);const i=Math.min(L.length-2,Math.floor(v)),k=v-i,h=(s,n)=>parseInt(s.substr(1+2*n,2),16);return`rgb(${[0,1,2].map(n=>Math.round(lp(h(L[i],n),h(L[i+1],n),k))).join()})`};
const BRONZE=['#0b0a1a','#1a1628','#30262f','#4f3b33','#7b5b3d','#b08a56','#ead2a4'],OEIL=['#000000','#1d1440','#4a3796','#8f7ae0','#d3c8ff','#ffffff'],LUNE=['#000000','#141830','#454e7c','#949ec4','#dfe1f0','#ffffff'],FEU=['#000000','#2a1408','#6b3a16','#b8702c','#f0b060'];
/* la robe : f(angle, hauteur, normale) rend une valeur, L la met en couleur */
const robe=(c,L,f)=>{const N=104,H=1.5;for(let y=-9;y<213.9;y+=H){const y1=Math.min(214,y+H+.7),pe=(R1(y+1)-R1(y-1))/2,l=Math.hypot(1,pe);for(let i=0;i<N;i++){const a=-PI/2+PI*i/N,b=a+PI/N+.012,m=(a+b)/2;poly(c,[P(a,y),P(Math.min(b,PI/2),y),P(Math.min(b,PI/2),y1),P(a,y1)],ramp(L,f(m,y,[Sn(m)/l,-pe/l,Cs(m)/l])))}}};
const dot=(n,x,y,z)=>Math.max(0,n[0]*x+n[1]*y+n[2]*z);
/* gravé dans la panse : le signe suit la courbe, son creux est sombre, son bord bas prend le jour */
const rang=(c,y,h,s,ef)=>{const r=rn(s*17+3),n=ef?10:8+Math.floor(r()*3);for(let i=0;i<n;i++){const a=-.72+1.44*(i+.5)/n,p=P(a,y+h/2);c.save();c.translate(p[0],p[1]);c.transform(Cs(a),RO(y)*Sn(a),0,1,0,0);RU(c,-1.1,1.5,h,s*20+i,T('or7',.98,ef?.14:.62),1.3);RU(c,0,0,h,s*20+i,ef?'rgba(8,8,22,.34)':'rgba(5,4,16,.94)',2);c.restore()}
 if(ef){const q=rn(77);for(let i=0;i<46;i++){const p=P(-.8+q()*1.6,y+h/2+(q()-.5)*h*1.3),l=5+q()*10,g=-.5+q()*.5;brise(c,[[p[0]-l*.5,p[1]-l*g*.5],[p[0]+l*.5,p[1]+l*g*.5]],q()<.5?T('or7',.74,.5):'rgba(6,6,18,.5)',.8+q()*1.3)}}};
/* gravé au burin : le creux garde l'ombre et le vert-de-gris, son bord bas prend la lumière. d(c) trace le signe, l son trait ; f 0 à 1, sa force (il s'éteint vers les bords de la cloche) */
const burin=(c,d,l,f,v)=>{const t=(x,y,w,col)=>{c.save();c.translate(x,y);c.lineWidth=w;c.strokeStyle=col;c.lineCap='round';c.lineJoin='round';d(c);c.stroke();c.restore()};t(l*.34,l*.46,l*1.05,T('or7',.93,.62*f));t(-l*.2,-l*.26,l*1.05,`rgba(26,14,22,${.5*f})`);t(0,0,l,T('or7',v==null?.17:v,.92*f));t(l*.1,l*.16,l*.46,`rgba(74,112,108,${.42*f})`)};
/* les sept noms et le huitième, martelé : deux par ligne, chacun ses signes, larges, posés sur la courbe */
const SIG7=['M-4 8L0 -8L4 8M-3 3H3','M-3 8V-8L4 -2L-2 1','M-4 -7L4 7M4 -7L-1 1','M-3 8V-7H3L0 -1','M0 -8L5 0L0 8L-5 0Z','M-4 7L-1 -8L2 2L5 -7','M-4 -6H4M0 -6V8M-4 3L4 1'].map(d=>d.match(/[MLHVZ][^MLHVZ]*/g)),tr7=(c,S)=>{let x=0,y=0,a=0,b=0;c.beginPath();for(const q of S){const n=(q.slice(1).match(/-?[\d.]+/g)||[]).map(Number);if(q[0]==='M'){[x,y]=n;[a,b]=n;c.moveTo(x,y)}else if(q[0]==='L'){[x,y]=n;c.lineTo(x,y)}else if(q[0]==='H'){x=n[0];c.lineTo(x,y)}else if(q[0]==='V'){y=n[0];c.lineTo(x,y)}else{c.lineTo(a,b);c.closePath()}}};
const SUI7=[[0,5,4],[2,1,6,3],[3,4,0],[5,2,6],[6,0,1,4],[1,3,5],[4,6,2],[2,5,0,3]];
const noms7=c=>{for(let g=0;g<4;g++)for(const s of [0,1]){const nom=g*2+s,ef=nom===7,y=49+g*25,n=[3,4,3,3,4,3,3,4][nom],h=15,r=rn(nom*13+5);for(let i=0;i<n;i++){const a=(s?.13:-1.05)+(i+.5)*.92/n,p=P(a,y),f=.35+.65*Math.pow(Cs(a),.8);c.save();c.translate(p[0],p[1]);c.transform(Cs(a),RO(y)*Sn(a),0,1,0,0);c.scale(h/17,h/17);if(!ef)burin(c,c=>tr7(c,SIG7[SUI7[nom][i]]),2.5,f);else{/* poncé : le bronze est revenu dessus, on devine encore le signe */const g=c.createRadialGradient(0,0,1,0,0,13);g.addColorStop(0,T('or7',.6,.34));g.addColorStop(.6,T('or7',.55,.2));g.addColorStop(1,T('or7',.5,0));c.fillStyle=g;c.fillRect(-13,-13,26,26);burin(c,c=>tr7(c,SIG7[SUI7[nom][i]]),1.5,.2,.34)}c.restore()}}};
/* la frise : neuf lanternes de l'ordre, creusées, serrées par la courbe */
const frise7=c=>{for(let i=0;i<9;i++){const a=-1.12+i*.28,p=P(a,193),f=.4+.6*Math.pow(Cs(a),.8);c.save();c.translate(...p);c.transform(Cs(a),EL*Sn(a),0,1,0,0);c.scale(.82,.82);burin(c,c=>{c.beginPath();c.moveTo(-5,9);c.lineTo(-6.6,-3);c.lineTo(0,-10.5);c.lineTo(6.6,-3);c.lineTo(5,9);c.closePath();c.moveTo(0,-1);c.lineTo(0,4)},1.9,f);c.restore()}};
const cadre=f=>cale(290,300,145,34,f,2.4);
const ovale=(c,rx,ry,y,a,b,r)=>c.ellipse(0,y,rx,ry,0,a==null?0:a,b==null?TAU:b,!!r);
function init(){if(F.nuit)return;
 F.nuit=cadre(c=>{/* les anses, dessous et derrière l'épaule */for(const x of [-19,19,0]){for(const [r,v,l] of [[10,.05,9],[10,.34,5.6],[11,.8,1.5]]){c.strokeStyle=T('or7',v);c.lineWidth=l;c.beginPath();c.arc(x,-12,r,l<2?PI*1.02:PI*.96,l<2?PI*1.55:TAU*1.02);c.stroke()}}
  /* jour froid du ciel, en haut à gauche ; l'ombre propre à droite et sous l'évasement */robe(c,BRONZE,(a,y,n)=>{const k=bruit(a*9+3,y/46),g=bruit(a*26,y/15);return pose_(.1+.66*Math.pow(dot(n,-.66,-.4,.64),3)+.07*Cs(a)+.13*(k-.5)+.06*(g-.5)-.12*w(y,150,204)*(1-w(y,204,212))+.1*(w(y,204,210)),.075)});
  /* vert-de-gris, coulé sous les moulures */const r=rn(41);for(let i=0;i<34;i++){const y=[33,33,149,183,20][i%5],a=-1.35+r()*2.7,l=8+r()*(y<40?44:18),e=.02+r()*.035;poly(c,[P(a-e,y),P(a+e,y),P(a+e*.7,y+l*.7),P(a,y+l),P(a-e*.6,y+l*.6)],`rgba(104,164,164,${.08+.12*r()})`)}
  /* coups de pinceau dans le sens du galbe */for(let i=0;i<70;i++){const a=-1.4+r()*2.8,y=34+r()*150,l=10+r()*26,v=r();brise(c,[P(a,y),P(a,y+l*.5),P(a,Math.min(210,y+l))],v<.5?T('or7',.72,.1):'rgba(10,8,24,.16)',1+r()*2.4)}
  noms7(c);
  /* la Couronne : six points et un septième */for(let i=0;i<7;i++){const a=-.96+i*.32,p=P(a,23);c.save();c.translate(...p);c.scale(Cs(a),1);for(const [x,y,k,v] of [[.8,1,1.4,.02],[0,0,1,i===3?.95:.6]]){c.fillStyle=T('or7',v);c.beginPath();c.arc(x,y,(i===3?3.2:2.1)*k,0,TAU);c.fill()}c.restore()}
  frise7(c);});
 /* la bouche : le dessous de la lèvre a son épaisseur, puis la paroi du fond monte dans le noir */
 const bouche=(c,tr,fd,bl)=>{for(let i=0;i<120;i++){const a=i*TAU/120,b=a+TAU/120+.02,q=(r,z)=>[Cs(z)*r,BY+Sn(z)*r*EL];poly(c,[q(RL_,a),q(RL_,b),q(RI-2,b),q(RI-2,a)],tr((a+b)/2))}
  c.save();c.beginPath();ovale(c,RI,RI*EL,BY);c.clip();c.fillStyle=fd(0);c.fillRect(-RI,BY-40,2*RI,80);for(let i=0;i<=22;i++){const k=i/22,y=BY-64*k,r=RI-34*Math.pow(k,.7);c.fillStyle=fd(k);c.beginPath();ovale(c,r,r*lp(EL,RO(y),1),y);c.fill()}if(bl)bl(c);c.restore()};
 /* l'œil est derrière elle, plus bas : il prend la tranche droite, le dessous des moulures et le bord de la lèvre */
 for(const [n,R_,fil] of [['oeil',OEIL,'190,172,255'],['lune',LUNE,'214,220,246']]){F[n]=cadre(c=>robe(c,R_,(a,y,n)=>{const b=Math.pow(Math.max(0,Sn(a)),6.5)*(.6+.4*w(y,20,150)),g=.34*Math.pow(Math.max(0,-Sn(a)),12),d=dot(n,.5,.86,-.1);return pose_(.98*b+g+.8*Math.pow(d,1.1)+.34*w(y,206,214)*(.6+.4*Sn(a))+.04*bruit(a*20,y/12)-.03,.1)}));F[n+'B']=cadre(c=>bouche(c,a=>ramp(R_,pose_(.5+.42*Cs(a-.62),.12)),k=>ramp(R_,.24*Math.pow(1-k,5)),c=>{c.strokeStyle=`rgba(${fil},.6)`;c.lineWidth=1.6;c.beginPath();ovale(c,RI-1,(RI-1)*EL,BY,.1,1.5);c.stroke()}))}
 /* la lanterne, loin en bas à gauche : un peu d'or sur la lèvre */
 F.feu=cadre(c=>robe(c,FEU,(a,y,n)=>pose_(.75*Math.pow(dot(n,-.78,.36,.5),2.2)*w(y,70,214),.09)));
 F.bouche=cadre(c=>bouche(c,a=>ramp(BRONZE,pose_(.3+.16*Cs(a+2.4)+.05*Sn(a*7),.07)),k=>ramp(BRONZE,.17*Math.pow(1-k,2.6)),c=>{for(const [y,r,v] of [[205,96,.3],[196,91,.16]]){c.strokeStyle=T('or7',v);c.lineWidth=1.8;c.beginPath();ovale(c,r,r*EL,y,.12,PI-.12);c.stroke()}}));
 /* sa forme seule, pour l'ombre qu'elle jette : floue, cuite au quart */
 F.ombre=cale(420,430,210,100,c=>{c.filter='blur(16px)';c.fillStyle='#03020c';c.beginPath();for(let i=0;i<=20;i++)c.lineTo(R1(214*i/20),214*i/20);ovale(c,RL_,RL_*EL,BY,0,PI);for(let i=20;i>=0;i--)c.lineTo(-R1(214*i/20),214*i/20);c.fill()},.5)}
/* le battant : tige forgée, boule, bout ; b de -1 à 1, il touche la lèvre à chaque bout. L'œil l'éclaire par-dessous */
const battant=(c,b,o)=>{b*=(.3+.7*(u=>u*u*(3-2*u))(Math.max(0,Math.min(1,(Math.abs(b)-.35)/.55))));const X=b*(RI-21),Y=BY-1,a=-Math.atan2(X,100);c.save();c.translate(X,Y);c.rotate(a);poly(c,[[-3.2,-90],[3.2,-90],[4.8,-10],[-4.8,-10]],lg(c,-5,0,5,0,[[0,T('fer',.5)],[.4,T('fer',.26)],[1,T('fer',.06)]]));piece(c,'M-15 0Q-15 -15 0 -16Q15 -15 15 0Q14 14 0 15Q-14 14 -15 0Z',.3,{r:'fer',w:4,n:6});piece(c,'M-5 13L5 13L5 19Q0 22 -5 19Z',.26,{r:'fer',w:1.6});
 if(o>0){c.globalCompositeOperation='lighter';c.globalAlpha*=o;for(const [l,z,k] of [[4.4,1.25,.3],[2,.95,.6]]){c.strokeStyle=`rgba(190,174,255,${k})`;c.lineWidth=l;c.beginPath();c.arc(0,0,14.6-l/2,.62-z,.62+z);c.stroke()}}c.restore()};
/* la cloche entière, sommet en 0, 0. L : { o : la lumière de l'œil, f : celle de la lanterne } */
function dessin(c,b,son,L){init();const add=(I,a)=>{if(a<=.01)return;c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=Math.min(1,a);c.drawImage(I,...I._b);c.restore()};
 c.drawImage(F.bouche,...F.bouche._b);add(L.lune?F.luneB:F.oeilB,L.o);if(son>0){c.save();c.beginPath();ovale(c,RI,RI*EL,BY);c.clip();c.fillStyle=`rgba(255,240,206,${.4*son})`;c.fillRect(-RI,BY-40,2*RI,80);c.restore()}
 battant(c,b,L.o);c.drawImage(F.nuit,...F.nuit._b);add(L.lune?F.lune:F.oeil,L.o);add(F.feu,L.f+.8*son);if(son>0)add(F.nuit,.5*son)}
/* ---------- elle flotte ---------- t : le temps qui ne s'arrête pas ; q : celui du sort ; sec : ses chocs [instant, force] */
const PIV=96,choc=(q,sec)=>{let a=0,y=0,x=0;for(const [h,k] of sec||[]){const d=q-h;if(d<=0||d>8)continue;const A=Math.min(1.2,k/8),e=sm(d/.09);a+=.13*A*e*Math.exp(-d*.55)*Sn(d*2.5);y-=15*A*Math.exp(-d*.9)*Sn(d*2.9);x+=2.4*A*Math.exp(-d*6)*Sn(d*52)}const mou=(v,m)=>m*Math.tanh(v/m);return[mou(a,.15),mou(y,15),x]};
const angle=(t,q,sec)=>.036*Sn(t*.62+.4)+.014*Sn(t*1.03+2)+choc(q,sec)[0];
/* l'œil : [x, y, grandeur]. partie3.js le déplace : build.py branche ici P3.oeilA */
const O={oeil:()=>[...CO.E,1]};
/* sa place : au-dessus de la salle, à gauche de l'œil, entière. Quand l'œil est clos (le choix), elle revient au-dessus du puits */
function place(t,q,s){const r=1-sm(w(s.ou,0,.5)),k=lp(.58,.8,r),[ex,ey,f]=O.oeil(),h=choc(q,s.sec),x=lp(584,800,r)+6*Sn(t*.43+1)+h[2];let y=lp(92,120,r)+7*Sn(t*.74)+2.5*Sn(t*1.31+1)+h[1];
 /* le visage vient à nous : il la pousse vers le haut, elle ne couvre jamais l'œil */const R=141*f*(1-r),d=Math.max(0,Math.abs(ex-x)-RL_*k);if(d<R){const m=y+7-(ey-Math.sqrt(R*R-d*d));y-=5*Math.log(1+Math.exp(Math.min(60,m/5)))}
 return{x,y,k,ex,ey,r}}
function scene(c,t,s){init();const q=s.c,p=place(t,q,s),a=angle(t,q,s.sec),ou=cl(s.ou),b=(a-.5*angle(t-.5,q-.5,s.sec))*4.6,k=p.k,L={ang:a,b,p,o:ou*(.86+.1*Sn(t*1.4)),f:.42+.06*Sn(t*2.4)};
 if(p.y<-110)return;const cx=p.x,cy=p.y-118*k,dx=cx-p.ex,dy=cy-p.ey,l=Math.hypot(dx,dy)||1;
 /* son ombre part à l'opposé de l'œil, sur la chair derrière elle ; entre les deux, de l'air */
 c.save();c.globalAlpha*=.5+.3*ou;c.translate(cx+dx/l*34,p.y+dy/l*30);c.rotate(a);c.scale(k*1.1,k*1.1);c.translate(0,-BY);c.drawImage(F.ombre,...F.ombre._b);c.restore();
 for(const [x,y,r,al] of [[16,10,150,.2],[-46,-40,110,.13],[60,54,92,.2]])voile(c,cx+x*k*1.4+8*Sn(t*.21+y),cy+y*k*1.4,r,.62,'124,112,196',al*(.35+.65*ou));
 bouts(c,t,q,s,p,a,-1);SL.cloche(c,t,s.son,q,null,null,L);bouts(c,t,q,s,p,a,1);
 /* une écharpe de brume passe devant, lentement */for(let i=0;i<3;i++){const u=((t*.035+i/3)%1+1)%1;voile(c,cx+lp(-190,190,u),p.y-lp(14,120,[.1,.62,.95][i])*k*1.2,84,.3,'150,142,206',.17*Sn(PI*u)*(.4+.6*ou))}
 /* poussière prise dans la lumière, qui monte vers sa bouche */if(ou>.05){const r=rn(63);for(let i=0;i<16;i++){const u=((t*(.05+.05*r())+r())%1+1)%1,x=lp(p.ex-60,cx,u)+(r()-.5)*110,y=lp(p.ey-150,p.y+8,u)+(r()-.5)*36,z=1+1.3*r();c.fillStyle=`rgba(226,218,255,${.6*ou*Sn(PI*u)})`;c.fillRect(x,y,z,z)}}}
const voile=(c,x,y,r,h,rgb,a)=>{if(a<.01)return;c.save();c.translate(x,y);c.scale(1,h);const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(.5,`rgba(${rgb},${a*.45})`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore()};
/* ses chaînes sont rompues : deux bouts courts pendent de ses anses, mous, en retard sur elle. Celui de droite passe derrière */
function bouts(c,t,q,s,p,a,g){const v=angle(t-.35,q-.35,s.sec),u=angle(t-.8,q-.8,s.sec);c.save();c.translate(p.x,p.y);c.scale(p.k,p.k);c.translate(0,PIV-BY);c.rotate(a);c.translate(0,-PIV);const G=-g,H=G<0?92:64;/* repère de la cloche, redressé par l'écart d'angle : ils tombent droit */const D=(a-v)*120,Z=(a-u)*230;chaine(c,[[G*19,-18],[G*56,-36],[G*76+D,14],[G*(76+4*Sn(t*.9+g))+Z,H]],7.4,G<0?14:11,.42);c.restore()}
/* la même entrée qu'avant. libre : posée par scene ; sinon pendue sous le dôme, à sa place, éclairée par la lune (parties 1 et 2) */
const cloche=(c,t,son,cy,ba,bt,libre)=>{const p=libre&&libre.p;c.save();
 if(p){/* son branle, demandé par l'attaque, s'ajoute au flottement : une masse pareille ne s'emballe pas */const e=.45*(ba||0);c.translate(p.x,p.y);c.scale(p.k,p.k);c.translate(0,PIV-BY);c.rotate(libre.ang+e);c.translate(0,-PIV);dessin(c,Math.max(-1,Math.min(1,libre.b+e*5)),son||0,libre)}
 else{const a=ba!=null?ba:(son||0)*Sn((cy-2)*PI/.95+1.57)*.1+.012*Sn(t*.7),ph=Cs((cy-2)*PI/.95);c.translate(785,-174);for(const g of [-1,1])chaine(c,[[g*120,-20],[g*60,-10],[g*40,0],[g*30,14]],7,8,.5);c.rotate(a);c.scale(1.18,1.18);dessin(c,Math.max(-1,Math.min(1,bt!=null?bt:son>0?-Math.min(1,son*1.1)*Math.asin(ph)*2/PI:a*7)),son||0,{o:.6,f:.35,lune:1})}c.restore()};
return Object.assign(O,{init,scene,cloche,dessin,place,F})})();
const HUB7=(()=>{let W=1300,
 H=731,
 D=1.6,
 T=0,
 geo=null,
 stale=false;
const shown={1:'done',2:'done',3:'done',4:'done',5:'done',6:'done',7:'done'},
 glow=(...a)=>LB.da.glow(...a);
const RV_T={leve:[0,1],bat:[0,0,0],cloche:0,onde:1,voile:[0,1,2,3]},
 RV={on:false,out:true,t:0,up:()=>1,blanc:()=>0,seg:()=>1,L:()=>1,nuit:()=>0,onde:()=>0,monte:()=>1};
const HB=(()=>{const {TAU,cl,lp,rn,mk,lg,poly,B,mx,css,ramp,teinte,revol,arete,piton,crete,lune}=LB.vol;
const PIERRE=['#0a0e1d','#161d33','#2a3452','#4c5a82','#8d9bc4','#dbe3f8'],
 ARDOISE=['#080b18','#11172b','#212a48','#3d4a73','#7885b2','#c9d3f0'],
 ROC=['#0b1020','#161d34','#28324f','#46547a','#7685ae','#c3cdeb'];
const MER=['#161e38','#212b4b','#35426a','#5a6a94','#93a2ca','#e3eafb'],
 LOIN=['#232c4b','#2f3a5d','#445174','#6b789d','#a0abcb','#e4e9f7'];
const ETEINT=['#2c3244','#4e566b','#7b8396'];
let sky=null,
 twr=null;
const can=(w,h,draw,k)=>{k=k||D;const e=mk(Math.max(1,Math.round(w*k)),Math.max(1,Math.round(h*k))),c=e.getContext('2d');c.scale(k,k);draw(c);e.w=w;e.h=h;return veille(e)};
const veille=e=>{for(const v of ['contextlost','contextrestored'])e.addEventListener(v,()=>{if(e.width)stale=true});return e};
const M=()=>{if(geo.aff)return{x:geo.mx,y:geo.my,r:geo.mr};const mr=Math.min(W,H)*.21;return{x:W/2,y:geo.hz-mr*.15,r:mr}};
function dome(r,x,y,w,h){const S=new Path2D(),n=Math.max(4,Math.round(w/h*1.5)+1),p=.3+r()*.4;for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,e=Math.pow(1-u*u*.94,.7)*(.5+.5*Math.exp(-Math.pow((u-(p*2-1))/.5,2)))*(.82+r()*.3),q=Math.max(h*.12,Math.min(h*.5,w/n*.72)*(.62+.5*e)),a=x+u*w*.46,b=y-Math.max(0,h*e-q);S.moveTo(a+q*1.25,b);S.ellipse(a,b,q*1.25,q,0,0,TAU);
    if(b<y-q*.6){S.moveTo(a+q*1.5,y);S.rect(a-q*1.2,b,q*2.4,y-b)}
    const v=r()<.5?-1:1,d=q*(.42+r()*.2);S.moveTo(a+v*q*.95+d*1.2,b-q*.42);S.ellipse(a+v*q*.95,b-q*.42+d*.3,d*1.2,d,0,0,TAU)}
  S.moveTo(x+w*.52,y);S.ellipse(x,y,w*.52,h*.16,0,0,TAU);return S}
function amas(c,x,y,w,h,seed,R,v,k,L,F){const r=rn(seed),d=Math.hypot(L[0]-x,L[1]-y)||1,ux=(L[0]-x)/d*.8,uy=Math.min(-.55,(L[1]-y)/d),m=Math.hypot(ux,uy),dx=ux/m,dy=uy/m,V=[[0,1,1,0,1],[-.24+r()*.1,.56,.62,.03,.7],[.2+r()*.12,.6,.5,.05,.62],[-.02+r()*.1,.72,.27,.07,.4]];
  for(const [o,a,b,p,f] of V){const X=x+o*w,Y=y+p*h,ww=w*a,hh=h*b,S=dome(r,X,Y,ww,hh),e=h*.052*(.6+.4*b),kk=k*f,st=(q,t,al)=>{c.save();c.translate(-dx*e*q,-dy*e*q);c.fillStyle=css(ramp(R,t),al);c.fill(S);c.restore()};
    c.save();c.clip(S);c.fillStyle=css(ramp(R,v+kk));c.fillRect(X-ww,Y-hh*2,ww*2,hh*3);st(1,v+kk*.6);st(2.6,v+kk*.3);st(5.2,v+kk*.1,.8);
    B(c,null,[X-ww*.5,Y-hh,ww,hh*.55],Math.round(5+ww/hh*2),css(ramp(R,v+kk*.55),.16),(r()*900|0)+3,dx*.35,hh*.34,hh*.04);B(c,null,[X-ww*.5,Y-hh*.6,ww,hh*.45],Math.round(5+ww/hh*2),css(ramp(R,v*.72),.18),(r()*900|0)+5,.04,hh*.5,hh*.05);
    if(!F)c.globalCompositeOperation='destination-out';const fo=F||'#000000';c.fillStyle=lg(c,0,Y-hh*.62,0,Y+hh*.06,[[0,css(fo,0)],[.55,css(fo,.5)],[1,css(fo,1)]]);c.fillRect(X-ww,Y-hh*.62,ww*2,hh*2);c.restore()}}
function bancN(c,x,y,w,h,seed,R,v,k,L){const e=mk(Math.ceil(w*1.3*D),Math.ceil(h*2.4*D)),q=e.getContext('2d');q.scale(D,D);amas(q,w*.65,h*1.7,w,h,seed,R,v,k,[L[0]-x+w*.65,L[1]-y+h*1.7],ramp(R,v));q.globalCompositeOperation='destination-out';
  q.fillStyle=lg(q,0,h*1.05,0,h*1.72,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);q.fillRect(0,h*1.05,w*1.3,h*2);q.fillStyle=lg(q,w*.1,0,w*1.2,0,[[0,'rgba(0,0,0,1)'],[.2,'rgba(0,0,0,0)'],[.8,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);q.fillRect(0,0,w*1.3,h*3);c.drawImage(e,x-w*.65,y-h*1.7,w*1.3,h*2.4);e.width=0}
function ciel(){const hz=geo.hz,m=M(),mg=24;sky=can(W+mg*2,hz+H*.12,c=>{c.translate(mg,0);const h2=hz+H*.12;
  c.fillStyle=lg(c,0,0,0,hz,[[0,'#080c20'],[.34,'#18224a'],[.7,'#3a4a7c'],[.9,'#6a7bab'],[1,'#8d9bc4']]);c.fillRect(-mg,0,W+mg*2,h2);
  /* ciel brossé : longues touches qui suivent la lune et s'éteignent en s'éloignant */
  {const q=rn(41);c.lineCap='round';for(let i=0;i<0;i++){const d=m.r*(1.08+q()*2.2),a=q()*TAU,l=.16+q()*.3,f=1-cl((d/m.r-1)/3.8);c.strokeStyle=i%3?'rgba(140,162,222,'+(.03*f*f)+')':'rgba(6,10,30,'+(.045*f)+')';c.lineWidth=(4+q()*11)*geo.cen.u;c.beginPath();c.ellipse(m.x,m.y,d*1.25,d,0,a,a+l);c.stroke()}}
  const r=rn(7);for(let i=0;i<190;i++){const x=-mg+r()*(W+mg*2),y=r()*r()*hz*.95,z=r()<.88?1.1:1.9;if(Math.hypot(x-m.x,y-m.y)<m.r*1.1)continue;c.fillStyle=i%7?'#eef0fb':'#ffe9c4';c.globalAlpha=.18+r()*.6;c.beginPath();c.arc(x,y,z*.6,0,TAU);c.fill()}c.globalAlpha=1;
  lune(c,m.x,m.y,m.r,['#fdfbf3','#dfe3ef','#aab4d2','#6f7ca6'],9);
  /* cumulus dressés à l'horizon, de part et d'autre : ils tiennent les bords et laissent la lune seule au milieu ; un banc étiré devant elle */
  const L=[m.x,m.y],CR=['#141b3a','#26315a','#435180','#7b8ab8','#bcc8ea','#f6f7ff'],fd='#7887b4';
  for(const [d,w,h,s,v,k] of [[-4.7,3,1.05,41,.2,.4],[4.9,3,1,43,.2,.4],[-3.2,2.9,1.12,11,.24,.5],[3.1,2.3,.86,37,.24,.5],[-2,1.9,.62,23,.3,.55],[2.05,1.7,.56,31,.3,.55],[-1.3,1.3,.26,47,.38,.5],[1.35,1.2,.26,53,.38,.5]]){const x=m.x+d*m.r;if(x+w*m.r<-mg||x-w*m.r>W+mg)continue;amas(c,x,hz+H*.03,m.r*w,m.r*h,s,CR,v,k,L,fd)}
  bancN(c,m.x-m.r*.62,m.y+m.r*.3,m.r*1.9,m.r*.24,5,CR,.36,.5,L);bancN(c,m.x+m.r*.95,m.y-m.r*.2,m.r*1.5,m.r*.18,11,CR,.36,.5,L);
  crete(c,-mg,W+mg,hz+H*.012,H*.075,11,teinte(LOIN,'#7f8db4',.5),m.x,h2);
  c.fillStyle=lg(c,0,hz-H*.06,0,hz+H*.03,[[0,'rgba(150,164,204,0)'],[1,'rgba(158,172,212,.7)']]);c.fillRect(-mg,hz-H*.06,W+mg*2,H*.18);
  crete(c,-mg,W+mg,hz+H*.05,H*.05,29,teinte(LOIN,'#5c6a92',.36),m.x,h2);
  c.fillStyle=lg(c,0,hz,0,hz+H*.08,[[0,'rgba(128,143,186,0)'],[1,'rgba(128,143,186,.6)']]);c.fillRect(-mg,hz,W+mg*2,H*.12)});sky.mg=mg}
const prof=n=>{const h=(n%3)*5;return{h,roof:y=>{const u=cl((-128-y)/(50+h));return 20.5*Math.pow(1-u,1.55)+.7*(1-u)},tip:-178-h}};
const PORTE='M-7.4 -95V-111.5Q-7.4 -120.5 0 -120.5Q7.4 -120.5 7.4 -111.5V-95Z';
const THEME={1:['#b4482a',.34],2:['#2f9a8e',.36],3:['#5f7f33',.4]};
function fenetre(c,n,st,eye){const on=st==='play'||st==='done',col=LB.vol.rgb(LB.CH_COL[n]||'#8a8a9a'),C=on?[mx(col,'#1a0d18',.62),mx(col,'#2a1420',.2),mx(col,'#fff6dc',.45)]:ETEINT;
  const p=new Path2D(PORTE);c.fillStyle='#05070f';c.save();c.translate(0,0);c.lineWidth=2.6;c.strokeStyle='#070a15';c.stroke(p);c.restore();
  c.save();c.clip(p);c.fillStyle=css(C[0]);c.fillRect(-9,-123,18,30);c.fillStyle=css(C[1]);c.beginPath();c.ellipse(0,-99,9,13,0,0,TAU);c.fill();c.fillStyle=css(C[2]);c.beginPath();c.ellipse(0,-95,6,6.5,0,0,TAU);c.fill();
  c.restore();
  /* deux baies de côté, vues de biais */
  for(const s of[-1,1]){const x=s*11.9;c.fillStyle=css(C[1]);c.beginPath();c.moveTo(x-1.5,-96);c.lineTo(x-1.5,-110);c.quadraticCurveTo(x,-119,x+1.5,-110);c.lineTo(x+1.5,-96);c.closePath();c.fill();c.strokeStyle='#070a15';c.lineWidth=.9;c.stroke()}
  return on?col:null}
function tour(t){const {n,s,depth}=t,st=shown[n],side=t.x<M().x?1:-1,eye=(geo.hz-t.y)/s,D_=430,P=prof(n),brume=(1-depth)*.42,f=a=>teinte(a,'#5d6b93',brume),RP=f(PIERRE),RR=f(ROC),on=st==='play'||st==='done'||st==='soon',th=THEME[n]&&on?THEME[n]:null,RT=f(th?ARDOISE.map((a,i)=>mx(a,mx(th[0],a,.25+.1*i),th[1]*1.6)):ARDOISE);
  const w=130,h=300,e=can(w*s,h*s,c=>{c.scale(s,s);c.translate(w/2,205);
    const ru=ramp(teinte(MER,'#101628',.08+.25*depth),.42);
    piton(c,{seed:50+n*7,w:33,h:88,y:4,n:9,side,R:RR,fond:ru});
    /* socle, fût, ombre portée du chapiteau */
        const o={eye,D:D_,side,R:RP};
    revol(c,{...o,prof:y=>27.5-(8-y)*.08,y0:8,y1:-5,hh:6.5,sw:11,seed:n*3+1});let v=revol(c,{...o,prof:y=>26,y0:-5,y1:-7.5,hh:3,sw:14,seed:n*3+2,lum:th2=>.45+.5*Math.max(0,Math.sin(th2)*side)});arete(c,v,-7.4,RP,side,1.05,.9);
    v=revol(c,{...o,prof:y=>21+(y+7)/73*6,y0:-7,y1:-81,hh:8.2,sw:11,seed:n*5+3,lum:(a,y)=>{const m=Math.sin(a)*side;return(.15+.12*Math.cos(a)+.82*Math.pow(Math.max(0,(m-.16)/.84),1.45))*(y<-70?.5:1)}});
    /* bandeau de pierre à mi-hauteur */
    v=revol(c,{...o,prof:y=>18.9,y0:-42,y1:-45,hh:3,sw:9,seed:n+61,lum:a=>.32+.62*Math.max(0,Math.sin(a)*side)});
    /* meurtrière */
    c.fillStyle='#05070f';c.fill(new Path2D('M-2.6 -20V-32Q0 -37 2.6 -32V-20Z'));c.strokeStyle=css(ramp(RP,.6),.7);c.lineWidth=.8;c.beginPath();c.moveTo(-side*3.1,-20);c.lineTo(-side*3.1,-32);c.stroke();
    /* corbeaux sous la galerie */
    for(let i=0;i<9;i++){const a=-1.35+i*.3375,x=Math.sin(a),k=Math.sin(a)*side;poly(c,[[x*15.6-1.5*Math.cos(a)-.5,-79],[x*22-1.7*Math.cos(a)-.5,-86],[x*22+1.7*Math.cos(a)+.5,-86],[x*15.6+1.5*Math.cos(a)+.5,-79]],css(ramp(RP,.2+.55*Math.max(0,k))))}
    v=revol(c,{...o,prof:y=>23.4,y0:-85,y1:-93,hh:4.2,sw:8,seed:n*7+5});
    /* plancher de la galerie, vu d'en haut quand l'œil est au-dessus */
    const fl=Math.abs(23.4*(-93-eye)/D_);if(-93>eye){c.fillStyle=css(ramp(RP,.5));c.beginPath();c.ellipse(0,-93,23.4,fl,0,0,TAU);c.fill();c.fillStyle='rgba(5,7,17,.45)';c.beginPath();c.ellipse(-side*3,-93,18,fl*.8,0,0,TAU);c.fill()}
    /* beffroi */
    revol(c,{...o,prof:y=>15,y0:-92,y1:-123,hh:5.4,sw:7,seed:n*11+7});const lum=fenetre(c,n,st,eye);
    if(lum){const l=mx(lum,'#fff0cc',.25);c.strokeStyle=css(l,.85);c.lineWidth=.9;c.stroke(new Path2D('M-8.2 -95V-111.5Q-8.2 -121.4 0 -121.4Q8.2 -121.4 8.2 -111.5V-95'));
      /* la lumière sort de la baie et se pose sur la galerie et le fût, en aplats */
      c.fillStyle=css(l,.42);c.beginPath();c.ellipse(0,-92.4,11,Math.max(1.4,fl*.7),0,0,TAU);c.fill();c.fillStyle=css(lum,.2);poly(c,[[-9,-85],[9,-85],[12,-62],[-12,-62]],css(lum,.12));poly(c,[[-6,-85],[6,-85],[7,-72],[-7,-72]],css(lum,.16))}
    v={pt:(a,y)=>[Math.sin(a)*23.4,y+Math.cos(a)*23.4*(y-eye)/D_]};arete(c,v,-93,RP,side,1.15,1);
    /* toit d'ardoises */
    revol(c,{...o,R:RT,prof:y=>20.5,y0:-124,y1:-128,hh:4,sw:6,seed:n+71,lum:a=>.08+.5*Math.max(0,Math.sin(a)*side)});
    v=revol(c,{...o,R:RT,prof:P.roof,y0:-127,y1:P.tip,hh:4.1,sw:4.6,j:.35,bruit:.2,ecaille:1,seed:n*13+9});
    v={pt:(a,y)=>[Math.sin(a)*20.6,y+Math.cos(a)*20.6*(y-eye)/D_]};arete(c,v,-127,RT,side,1.1,1);
    /* liseré de lune : le profil tourné vers elle */
    c.strokeStyle=css(mx('#eef3ff','#7e8cb4',brume),.62+.3*depth);c.lineWidth=1.25;c.lineCap='round';c.lineJoin='round';c.beginPath();for(let i=0;i<=16;i++){const y=lp(P.tip,-127.5,i/16);c[i?'lineTo':'moveTo'](side*P.roof(y),y)}c.stroke();
    c.beginPath();c.moveTo(side*15,-122);c.lineTo(side*15,-93.5);c.moveTo(side*23.4,-92.5);c.lineTo(side*23.4,-85.5);c.moveTo(side*15.2,-80);c.lineTo(side*20.8,-9);c.moveTo(side*27.2,-3);c.lineTo(side*27.6,7);c.stroke();
    c.strokeStyle='#0d1120';c.lineWidth=1.1;c.beginPath();c.moveTo(0,P.tip+3);c.lineTo(0,P.tip-15);c.stroke();c.fillStyle='#c9a45e';c.beginPath();c.arc(0,P.tip-15.5,1.3,0,TAU);c.fill();
    if(st==='soon'){c.strokeStyle=LB.CH_COL[n];c.lineWidth=1.2;c.stroke(new Path2D(PORTE))}
  });return{e,ox:-w/2*s,oy:-205*s,w:w*s,h:h*s,n,side}}
function fanion(c,t,x,y,s,n,st){const h=prof(n).h,on=st!=='closed'&&LB.CH_COL[n],col=on?mx(LB.CH_COL[n],'#1c2240',.28):mx('#566287','#1c2240',.2),N=6,L=21;c.save();c.translate(x,y);c.scale(s,s);c.translate(0,-192-h);
  const w=i=>Math.sin(T*3.4+n*1.9-i*.95)*(.35+i*.42),pt=[];for(let i=0;i<=N;i++)pt.push([i/N*L,w(i)+i*.35]);
  c.beginPath();c.moveTo(0,0);for(let i=1;i<=N;i++)c.lineTo(pt[i][0],pt[i][1]+i*.12);c.lineTo(L*.82,pt[N][1]+4.2);for(let i=N;i>=0;i--)c.lineTo(pt[i][0]*(i===N?.98:1),pt[i][1]+8-i*.32);c.closePath();c.fillStyle=css(col);c.fill();
  c.save();c.clip();for(let i=0;i<N;i++){const d=w(i+1)-w(i);c.fillStyle=d>0?'rgba(6,8,22,'+Math.min(.42,d*.32)+')':'rgba(236,240,255,'+Math.min(.34,-d*.3)+')';c.fillRect(i/N*L,-8,L/N+.3,24)}c.restore();c.restore()}
const DOME=['#070b1e','#0f1a40','#1b2d66','#34498f','#7a90cd','#dbe5fb'],
 OR=['#3a2a1c','#7a5a30','#c49a52','#f3dca0'];
const A7={R:35,sol:-250,nais:-281,cle:-302,cor:-311,dome:-364,hw:.3,pas:Math.PI/4,cl:-270};
const pt7=(eye,a,y,R,f)=>[Math.sin(a)*R,y+(f||1)*Math.cos(a)*R*(y-eye)/430];
function arche7(eye,a,f,g){const p=new Path2D(),h=A7.hw-(g||0)/A7.R,N=10,P=(u,y)=>pt7(eye,a+u*h,y,A7.R,f);p.moveTo(...P(-1,A7.sol+2));for(let i=0;i<=N;i++){const u=i/N*2-1;p.lineTo(...P(u,A7.nais-(A7.nais-A7.cle-(g||0))*Math.pow(1-Math.abs(u),.6)))}p.lineTo(...P(1,A7.sol+2));p.closePath();return p}
function tour7(t){const s=t.s,eye=(geo.hz-t.y)/s,D_=430,w=170,h=490,oy=378,R=teinte(teinte(PIERRE,'#c9cfe4',.05),'#5d6b93',.1),RD=teinte(DOME,'#5d6b93',.06),seed=77;
  const lum=k=>(a,y)=>{const m=Math.abs(Math.sin(a));return(.17+.1*Math.cos(a)+.05*Math.sin(a)+.74*Math.pow(Math.max(0,(m-.55)/.45),1.7))*(k||1)},o={eye,D:D_,side:1,R},vide=f=>can(w*s,h*s,c=>{c.scale(s,s);c.translate(w/2,oy);f(c)});
  const pt=(a,y,r)=>pt7(eye,a,y,r),anneau=(c,y,r,k,l)=>{for(let i=0;i<18;i++){const a=-Math.PI/2+Math.PI*i/18,b=a+Math.PI/18,m=Math.abs(Math.sin((a+b)/2));c.strokeStyle=css(ramp(R,(.42+.58*Math.pow(m,2))*k));c.lineWidth=l;c.lineCap='round';c.beginPath();c.moveTo(...pt(a,y,r));c.lineTo(...pt(b,y,r));c.stroke()}};
  const bord=(c,f,y0,y1,l)=>{for(const z of[-1,1]){c.strokeStyle=css('#eef3ff',z>0?.92:.74);c.lineWidth=l||1.3;c.lineCap='round';c.beginPath();for(let i=0;i<=10;i++){const y=lp(y0,y1,i/10);c[i?'lineTo':'moveTo'](z*f(y),y)}c.stroke()}};
  /* derrière : rocher, contreforts, trois étages de fût, galerie, fond de l'arcade */
  const e=vide(c=>{const ru=ramp(teinte(MER,'#101628',.16),.42);piton(c,{seed:431,w:58,h:104,y:6,n:13,side:1,R:teinte(ROC,'#5d6b93',.12),fond:ru});
    const f1=y=>43+(y+40)/46*3,f2=y=>31+(y+140)/96*4.5,f3=y=>26+(y+222)/76*2.5;
    /* contreforts de côté, derrière le fût : ils élargissent le pied */
    const contrefort=(a,k)=>{const q=(r,y)=>pt(a,y,r),z=Math.sin(a)<0?-1:1,l=5.5*Math.cos(a)+2.2;
      for(let i=0;i<9;i++){const y0=lp(4,-128,i/9),y1=lp(4,-128,(i+1)/9),r0=lp(60,34,Math.pow(i/9,.7)),r1=lp(60,34,Math.pow((i+1)/9,.7)),A=q(r0,y0),B_=q(r1,y1);
        poly(c,[[A[0]-l,A[1]],[B_[0]-l,B_[1]+.5],[B_[0]+l,B_[1]+.5],[A[0]+l,A[1]]],css(ramp(R,k+(i%2)*.035)));poly(c,[[A[0]+z*l,A[1]],[B_[0]+z*l,B_[1]+.5],[B_[0]+z*(l+1.8),B_[1]+1.2],[A[0]+z*(l+1.8),A[1]]],css(ramp(R,.86)));
        c.strokeStyle='rgba(6,9,22,.5)';c.lineWidth=.7;c.beginPath();c.moveTo(B_[0]-l,B_[1]);c.lineTo(B_[0]+l,B_[1]);c.stroke()}
      const H_=q(34,-128);poly(c,[[H_[0]-l-1,H_[1]],[H_[0],H_[1]-15],[H_[0]+l+1,H_[1]]],css(ramp(R,k+.12)));c.strokeStyle=css(ramp(R,1),.7);c.lineWidth=.9;c.beginPath();c.moveTo(H_[0],H_[1]-15);c.lineTo(H_[0]+z*(l+1),H_[1]);c.stroke()};
    contrefort(-1.18,.24);contrefort(1.18,.28);
    revol(c,{...o,prof:f1,y0:8,y1:-40,hh:8,sw:13,seed,lum:lum()});revol(c,{...o,prof:y=>46,y0:-40,y1:-44,hh:4,sw:12,seed:seed+1,lum:lum(1.5)});anneau(c,-44,46,.95,1.1);bord(c,f1,6,-38);
    revol(c,{...o,prof:f2,y0:-44,y1:-140,hh:8,sw:11,seed:seed+2,lum:lum()});bord(c,f2,-46,-138);
    revol(c,{...o,prof:y=>34.5,y0:-140,y1:-146,hh:3.4,sw:10,seed:seed+3,lum:lum(1.5)});anneau(c,-146,34.5,.95,1.1);
    revol(c,{...o,prof:f3,y0:-146,y1:-224,hh:7.6,sw:10,seed:seed+4,lum:lum()});bord(c,f3,-148,-222);
    contrefort(-.5,.2);contrefort(.5,.23);
    /* six meurtrières, éteintes, sur l'hélice de l'escalier : une par palier */
    [[-.72,-70],[-.1,-92],[.62,-114],[-.62,-164],[0,-184],[.66,-204]].forEach(([a,y])=>{const q=pt(a,y,y>-140?33:27),l=3*Math.cos(a);c.fillStyle='#04060e';c.beginPath();c.moveTo(q[0]-l,q[1]+7);c.lineTo(q[0]-l,q[1]-5);c.quadraticCurveTo(q[0],q[1]-12,q[0]+l,q[1]-5);c.lineTo(q[0]+l,q[1]+7);c.closePath();c.fill();c.strokeStyle=css(ramp(R,.66),.8);c.lineWidth=.9;c.stroke();poly(c,[[q[0]-l-1.4,q[1]+7],[q[0]+l+1.4,q[1]+7],[q[0]+l+.8,q[1]+9.4],[q[0]-l-.8,q[1]+9.4]],css(ramp(R,.7)))});
    /* porte et ses marches : la seule chose à la taille d'un homme */
    {c.fillStyle=css(ramp(R,.46));c.beginPath();c.moveTo(-10,3);c.lineTo(-10,-15);c.quadraticCurveTo(-9,-24,0,-30);c.quadraticCurveTo(9,-24,10,-15);c.lineTo(10,3);c.closePath();c.fill();c.fillStyle='#04060e';c.beginPath();c.moveTo(-6.4,3);c.lineTo(-6.4,-14);c.quadraticCurveTo(-5.5,-20,0,-24);c.quadraticCurveTo(5.5,-20,6.4,-14);c.lineTo(6.4,3);c.closePath();c.fill()}
    /* encorbellement et galerie */
    revol(c,{...o,prof:y=>25.5+(-222-y)/18*13.5,y0:-222,y1:-240,hh:18,sw:60,seed:seed+9,lum:()=>.07,bruit:.02});
    for(let i=0;i<13;i++){const a=-1.45+i*2.9/12,q=pt(a,-222,25.5),z=pt(a,-240,40),l=2.3*Math.cos(a)+.7;poly(c,[[q[0]-l,q[1]],[z[0]-l,z[1]],[z[0]+l,z[1]],[q[0]+l,q[1]]],css(ramp(R,.2+.5*Math.pow(Math.abs(Math.sin(a)),2.5)+(i%2)*.05)))}
    revol(c,{...o,prof:y=>42.5,y0:-239,y1:-248,hh:4.6,sw:9,seed:seed+5,lum:lum(1.15)});anneau(c,-239,42.5,.6,.9);
    /* fond de l'arcade : le mur du loin, percé des mêmes arches (on voit le ciel à travers) */
    const k=can(w*s,h*s,q=>{q.scale(s,s);q.translate(w/2,oy);const N=20,b=new Path2D();for(let i=0;i<=N;i++){const p=pt7(eye,-Math.PI/2+Math.PI*i/N,A7.sol,A7.R-1,-1);i?b.lineTo(...p):b.moveTo(...p)}for(let i=N;i>=0;i--)b.lineTo(...pt7(eye,-Math.PI/2+Math.PI*i/N,A7.cor,A7.R-1,-1));b.closePath();q.fillStyle=css(ramp(R,.1));q.fill(b);q.globalCompositeOperation='destination-out';for(let i=-2;i<=2;i++)q.fill(arche7(eye,i*A7.pas,-1,.6))});c.drawImage(k,-w/2,-oy,w,h);k.width=0;
    /* le pied se perd dans la brume */
    c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,0,-40,0,26,[[0,css('#7484b0',0)],[1,css('#7484b0',.5)]]);c.fillRect(-w/2,-40,w,160)});
  /* devant : arcade, balustrade, corniche, pinacles, dôme crevé */
  const av=vide(c=>{const k=vide(q=>{revol(q,{...o,prof:y=>A7.R,y0:A7.sol+1,y1:A7.cor,hh:6,sw:7,seed:seed+6,lum:lum(1.1)});q.globalCompositeOperation='destination-out';for(let i=-2;i<=2;i++)q.fill(arche7(eye,i*A7.pas,1))});c.drawImage(k,-w/2,-oy,w,h);k.width=0;
    for(let i=-2;i<=2;i++){c.strokeStyle=css(ramp(R,.62+.14*Math.abs(i)),.95);c.lineWidth=1.3;c.stroke(arche7(eye,i*A7.pas,1,-.4))}
    /* chapiteaux */
    for(const a of[-1.178,-.393,.393,1.178]){const q=pt(a,A7.nais,A7.R+1),l=3.4*Math.cos(a)+.8;poly(c,[[q[0]-l*.7,q[1]+3],[q[0]-l,q[1]-1.6],[q[0]+l,q[1]-1.6],[q[0]+l*.7,q[1]+3]],css(ramp(R,.72)));poly(c,[[q[0]-l*.7,q[1]+4],[q[0]+l*.7,q[1]+4],[q[0]+l*.7,q[1]+5.2],[q[0]-l*.7,q[1]+5.2]],css(OR[2],.9))}
    /* balustrade */
    for(let i=0;i<=26;i++){const a=-1.5+i*3/26,q=pt(a,-248,41.5),z=pt(a,-257,41.5);c.strokeStyle=css(ramp(R,.44+.4*Math.pow(Math.abs(Math.sin(a)),2)));c.lineWidth=.6+1.2*Math.cos(a);c.beginPath();c.moveTo(...q);c.lineTo(...z);c.stroke()}
    anneau(c,-248,42.5,.9,1.3);anneau(c,-258,42,1.05,2);
    /* corniche, frise d'or */
    revol(c,{...o,prof:y=>39,y0:A7.cor+3,y1:A7.cor-4,hh:4,sw:8,seed:seed+7,lum:lum(1.4)});anneau(c,A7.cor+3,39,.7,1);for(let i=0;i<13;i++){const a=-1.4+i*2.8/12,q=pt(a,A7.cor-.4,39.4),l=1.7*Math.cos(a)+.3;HUB7.pointe(c,q[0],q[1],l,1.75)}
    /* dôme : crevé en haut à droite. Dedans d'abord (la face du loin), puis la coque percée, puis l'épaisseur du bord */
    const Y0=A7.cor-4,H_=A7.dome-Y0,prof=y=>{const u=cl((y-Y0)/H_);return 36.5*Math.pow(1-Math.pow(u,2.1),.62)+.2},rd=can(w*s,h*s,q=>{q.scale(s,s);q.translate(w/2,oy);
      revol(q,{...o,R:RD,prof,y0:Y0,y1:A7.dome+1,hh:4.4,sw:5,j:.35,bruit:.14,ecaille:1,seed:seed+8,lum:(a,y)=>.2+.14*Math.cos(a)+.1*(Y0-y)/45+.7*Math.pow(Math.max(0,(Math.abs(Math.sin(a))-.55)/.45),1.8)});
      for(const a of[-1.15,-.55,0,.55,1.15]){q.strokeStyle=css(ramp(RD,.7),.9);q.lineWidth=1.7;q.beginPath();for(let i=0;i<=12;i++){const y=lp(Y0,A7.dome+2,i/12);q[i?'lineTo':'moveTo'](...pt(a,y,prof(y)+.4))}q.stroke()}
      const g=rn(23);for(let i=0;i<16;i++){const a=-1.2+g()*2.4,y=lp(Y0-5,A7.dome+12,g()),z=pt(a,y,prof(y));HUB7.clou(q,z[0],z[1],.85)}});
    const T_7=[[7,-384],[5,-362],[9.5,-355],[4.5,-349],[10,-343],[9.5,-339],[16.5,-342],[20,-336.5],[26.5,-338],[29.5,-330.5],[35,-329],[50,-334],[50,-384]],tr=new Path2D();T_7.forEach((p,i)=>i?tr.lineTo(...p):tr.moveTo(...p));tr.closePath();
    /* face intérieure du loin : plus basse que le bord de devant, vue par le trou */
    {const d=new Path2D();[[3,-352],[9,-353],[12,-347],[18,-347.5],[22,-341],[28,-340],[31,-334],[34,-333],[36,-318],[20,-316],[0,-320]].forEach((p,i)=>i?d.lineTo(...p):d.moveTo(...p));d.closePath();c.save();c.beginPath();c.moveTo(-60,-400);for(let i=0;i<=16;i++)c.lineTo(...pt(-Math.PI/2+Math.PI*i/16,Y0-1,37));c.lineTo(60,-400);c.closePath();c.clip();c.fillStyle=css(ramp(RD,.14));c.fill(d);c.strokeStyle=css(ramp(RD,.55),.8);c.lineWidth=1;c.stroke(d);c.restore()}
    {const q=rd.getContext('2d');q.globalCompositeOperation='destination-out';q.fill(tr)}c.drawImage(rd,-w/2,-oy,w,h);rd.width=0;
    /* tranche de la cassure : pierres claires, puis nervures nues qui continuent dans le vide */
    for(let i=1;i<10;i++){const a=T_7[i],b=T_7[i+1];poly(c,[a,b,[b[0]+1.5,b[1]-2.7],[a[0]+1.5,a[1]-2.7]],css(ramp(R,i%2?.78:.6)))}
    for(const [a,y1] of[[.5,-357],[1.05,-345]]){c.strokeStyle=css(ramp(R,.3));c.lineWidth=3;c.lineCap='butt';c.beginPath();for(let i=0;i<=8;i++){const y=lp(-324,y1,i/8);c[i?'lineTo':'moveTo'](...pt(a,y,prof(y)))}c.stroke();c.strokeStyle=css(ramp(R,.8),.8);c.lineWidth=.8;c.save();c.translate(1.1,-.3);c.stroke();c.restore()}
    c.strokeStyle=css('#eef3ff',.85);c.lineWidth=1.3;c.lineCap='round';c.beginPath();for(let i=0;i<=16;i++){const y=lp(Y0,-363,i/16);c[i?'lineTo':'moveTo'](-prof(y),y)}c.stroke();c.beginPath();for(let i=0;i<=3;i++){const y=lp(Y0,-322,i/3);c[i?'lineTo':'moveTo'](prof(y),y)}c.stroke();
    /* pinacles sur chaque pilier : la couronne */
    for(const a of[-1.45,-1.178,-.393,.393,1.178,1.45]){const q=pt(a,Y0,39);HUB7.pinacle(c,q[0],q[1],a)}
    bord(c,y=>39,A7.cor+2,A7.cor-3,1.2);bord(c,y=>42.5,-247,-240,1.3)});
  return{e,av,ox:-w/2*s,oy:-oy*s,w:w*s,h:h*s,n:7,side:1,eye}}
function bannieres(c,eye){for(const [a,k] of[[-.66,0],[.66,1]]){const q=pt7(eye,a,-240,43.2),N=10,L=74,l=5.4,v=i=>Math.sin(T*1.35-i*.55+k*1.7)*Math.pow(i/N,1.4)*3.2,col=(u0,u1,f)=>{const p=new Path2D(),X=(u,i)=>q[0]+v(i)+u*l*(1+.06*Math.sin(T*1.1+i*.7+k));for(let i=0;i<=N;i++)i?p.lineTo(X(u0,i),q[1]+i/N*L-(i===N?(1-Math.abs(u0))*8:0)):p.moveTo(X(u0,0),q[1]);for(let i=N;i>=0;i--)p.lineTo(X(u1,i),q[1]+i/N*L-(i===N?(1-Math.abs(u1))*8:0));p.closePath();c.fillStyle=f;c.fill(p)};
    col(-1,0,'#8d8a92');col(0,1,'#8d8a92');const d=.12*Math.sin(T*1.35+k);[[-1,-.78,'#c9c3b8'],[-.78,-.3+d,'#a39f9f'],[-.3+d,.05+d,'#77778a'],[.05+d,.62,'#aaa5a2'],[.62,1,k?'#e9e3d3':'#8b8995']].forEach(z=>col(...z));
    /* ombre de la galerie en haut, liseré d'or */
    c.fillStyle='rgba(12,16,40,.5)';c.fillRect(q[0]-l,q[1]-.5,l*2,7);c.fillStyle='rgba(12,16,40,.25)';c.fillRect(q[0]-l-.2,q[1]+6.5,l*2+.4,6);
    const y=q[1]+34,x=q[0]+v(4.6);c.strokeStyle='#7d5a26';c.lineWidth=1.2;c.lineJoin='round';c.beginPath();c.moveTo(x-2.6,y+6);c.lineTo(x-3,y-2);c.lineTo(x,y-7);c.lineTo(x+3,y-2);c.lineTo(x+2.6,y+6);c.closePath();c.stroke()}}
function dessine7(c,x,y,s,w){const I=twr[6],eye=I.eye;c.drawImage(I.e,x+I.ox,y+I.oy,I.w,I.h);HUB7.pierre(c,x,y,s);c.save();c.translate(x,y);c.scale(s,s);
  {c.save();const u=new Path2D();for(let i=-2;i<=2;i++)u.addPath(arche7(eye,i*A7.pas,1));c.clip(u);c.fillStyle='rgba(19,27,62,.62)';c.fillRect(-44,-340,88,100);const k=cl(w);c.fillStyle=lg(c,0,A7.sol-3,0,A7.cle,[[0,css('#ffffff',k)],[.3,css('#f4f7ff',k)],[.62,css('#b9c8f2',k*.8)],[1,css('#5a70b8',k*.55)]]);c.fillRect(-44,-340,88,100);c.restore()}
  HUB7.cloche(c);c.restore();c.drawImage(I.av,x+I.ox,y+I.oy,I.w,I.h);
  c.save();c.translate(x,y);c.scale(s,s);
  /* la lumière sort des arches : elle prend la balustrade par derrière et le dessous de la corniche, en aplats */
  if(w>.01){c.strokeStyle=css('#ffffff',.75*cl(w));c.lineWidth=1.1;c.beginPath();for(let i=0;i<=12;i++){const q=pt7(eye,-.85+i*1.7/12,-259,42);c[i?'lineTo':'moveTo'](...q)}c.stroke();for(let i=-1;i<=1;i++){c.strokeStyle=css('#ffffff',.6*cl(w));c.lineWidth=1;c.stroke(arche7(eye,i*A7.pas,1))}
    /* la porte s'entrouvre quand sa cloche a sonné */
    const p=RV.on?RV.seg(RV_T.cloche+.6,RV_T.cloche+2.2):1;if(p>.01){poly(c,[[1,3],[1,-22.6],[1+3.4*p,-20.2],[1+3.4*p,3]],lg(c,0,-23,0,3,[[0,css('#9db2ea',.55*cl(w))],[.55,css('#e6edff',.85*cl(w))],[1,css('#ffffff',cl(w))]]));poly(c,[[-6.4,3],[-6.4,-14],[-4,-19.5],[1,-22.6],[1,3]],lg(c,-6.4,0,1,0,[[0,'rgba(60,76,130,.25)'],[1,css('#7f95d6',.5*cl(w)*p)]]));poly(c,[[1,3],[1+3.2*p,3],[7+4*p,9],[-1,9]],css('#eef3ff',.4*cl(w)*p))}}
  HUB7.bannieres(c,eye,T);c.restore();
  glow(c,x,y-268*s,96*s,'226,234,255',.5*cl(w))}
return{amas,dome,ciel,tour,tour7,dessine7,bannieres,fanion,crete,lune,piton,A7,setT7(t){twr=[];twr[6]=t},sky:()=>sky}})();
return{HB,temps:()=>T,regle(o){if(o.W)W=o.W;if(o.H)H=o.H;if(o.D)D=o.D;if(o.geo)geo=o.geo;if(o.T!=null)T=o.T}}})();
const I7=(()=>{const {cl,lp,rn,lg,poly,css,ramp,teinte}=LB.vol,
 {HB}=HUB7,
 TAU=Math.PI*2,
 F=900,
 sm=v=>{v=cl(v);return v*v*(3-2*v)},
 w=(t,a,b)=>cl((t-a)/(b-a)),
 es=(t,a,b)=>sm(w(t,a,b)),
 so=v=>{v=cl(v);return v*v*v*(v*(v*6-15)+10)},
 X0=-170,
 X1=1130,
 LA=1300,
 FIN=LB.coarse?.62:1,
 toile=(l,h,q,f)=>{q*=FIN;const e=NEUF();e.width=Math.ceil(l*q);e.height=Math.ceil(h*q);const c=e.getContext('2d');c.imageSmoothingQuality='high';c.scale(q,q);f(c);e.l=l;e.h=h;return e};
const VU=13.6;
const CA={x:0,h:0,z:0,vx:480,vy:270,p(X,h,Z){const s=F/Math.max(1,Z-this.z);return[this.vx+(X-this.x)*s,this.vy+(this.h-h)*s,s]}};
const cam=o=>Object.assign(CA,{vx:480,vy:270},o);
let FEN=[X0,X1,-20,560];
const met=(c,e,x,y,l,h,g)=>{if(g){c.save();c.translate(2*x+l,0);c.scale(-1,1);c.drawImage(e,x,y,l,h);c.restore()}else c.drawImage(e,x,y,l,h)};
const pose=(c,e,X,h,Z,l,ht,o={})=>{const [x,y,s]=CA.p(X,h,Z);if(Z-CA.z<8)return;const L=l*s,T=ht*s,x0=x-L*(o.ax==null?.5:o.ax),y0=y-T*(o.ay==null?1:o.ay);if(x0>FEN[1]||x0+L<FEN[0]||y0>FEN[3]||y0+T<FEN[2])return;if(o.a!=null){if(o.a<=.004)return;c.globalAlpha=o.a}const u=e.gros?sm(cl((L-330)/220)):0;if(u<1)met(c,e,x0,y0,L,T,o.g);/* il grandit : ses bourgeons viennent en douceur, puis il ne reste qu'eux */if(u>0){c.globalAlpha*=u;met(c,e.gros,x0,y0,L,T,o.g)}c.globalAlpha=1};
let B=null;
const NUIT=['#10172f','#1f2a50','#3b4a78','#6b7bab','#aebce2','#f1f5ff'],
 AIR='#7d8cb9';
const NF=3,
 NL=300,
 NH=110,
 nuage=(ton,jour,f)=>toile(NL*1.36,NH*1.62,1.9,c=>HB.amas(c,NL*.68,NH*1.42,NL,NH*(.86+.14*(f%3)),f*97+ton*31+jour*7+11,teinte(NUIT,[AIR,'#3f4e80','#0c1126'][ton],[.42,.1,.16][ton]),[.44,.3,.2][ton],[.34,.5,.66][jour]+.06*ton,[NL*(1.5-.8*jour/2),-NH*3]));
const plein=(ton,jour,f)=>toile(NL*1.36,NH*1.62,1.9,c=>{const R=teinte(NUIT,[AIR,'#3f4e80','#0c1126'][ton],[.42,.1,.16][ton]),v=[.44,.3,.2][ton],L=[NL*(1.5-.8*jour/2),-NH*3],ht=NH*(.8+.14*(f%3)),sd=f*97+ton*31+jour*7+511,k=[.34,.5,.66][jour]+.06*ton,ve=css(ramp(R,v));
 const vh='#'+ve.match(/\d+/g).slice(0,3).map(n=>(+n).toString(16).padStart(2,'0')).join('');/* un second amas derrière, plus bas et large : le dôme n'a jamais un flanc coupé dans le vide */HB.amas(c,NL*.69,NH*1.34,NL*.98,ht*.72,sd+37,R,v,k*.9,L,vh);HB.amas(c,NL*.68,NH*1.34,NL,ht,sd,R,v,k,L,vh);
 /* le ventre : fermé, plein, fait de lobes qui pendent ; jamais un fondu, on verrait la lune à travers */
 const r=rn(sd),p=new Path2D();p.moveTo(-9,-9);p.lineTo(NL*1.4,-9);let x=NL*1.36,y=NH*1.24;p.lineTo(NL*1.4,y);p.lineTo(x,y);while(x>0){const l=NL*(.1+.12*r()),u=cl(1-Math.abs(x-l/2-NL*.68)/(NL*.52)),y1=NH*(1.22+.09*Math.sqrt(u)+.05*r()*u);p.bezierCurveTo(x-l*.1,Math.max(y,y1)+NH*.09*(.4+u),x-l*.9,Math.max(y,y1)+NH*.09*(.4+u),x-l,y1);x-=l;y=y1}p.lineTo(-9,y);p.closePath();
 c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,0,NH*.95,0,NH*1.4,[[0,'rgba(20,27,66,0)'],[1,'rgba(20,27,66,.5)']]);c.fillRect(0,NH*.9,NL*1.4,NH);
 c.globalCompositeOperation='destination-in';c.fillStyle='#000';c.fill(p);c.globalCompositeOperation='source-over'});
const gros=(e,ton,jour,f,fin)=>toile(NL*1.36,NH*1.62,2.2,c=>{c.imageSmoothingQuality='high';c.drawImage(e,0,0,NL*1.36,NH*1.62);const R=teinte(NUIT,[AIR,'#3f4e80','#0c1126'][ton],[.42,.1,.16][ton]),v=[.44,.3,.2][ton],k=[.34,.5,.66][jour]+.06*ton,L=[NL*(1.5-.8*jour/2),-NH*3],r=rn(f*131+ton*17+jour*5+3),ht=NH*(.8+.14*(f%3)),pied=NH*(fin?1.42:1.34),Q=[],vh='#'+css(ramp(R,v)).match(/\d+/g).slice(0,3).map(n=>(+n).toString(16).padStart(2,'0')).join('');
 /* agrandi, son bord de lune ferait un cerceau : il s'efface, celui des bourgeons le remplace */c.globalCompositeOperation='source-atop';c.fillStyle=css(ramp(R,v+k*.2),.62);c.fillRect(0,0,NL*1.4,NH*1.7);
 for(let j=0;j<3;j++){const n=[4,4,5][j],q=[fin?.66:.55,.3,.04][j];for(let i=0;i<n;i++){const u=((i+.5+(r()-.5)*.5)/n*2-1)*[.8,.92,.97][j];Q.push([u,q+(r()-.5)*.1,.25+.13*r()])}}
 for(const [u,q,l] of Q){const top=ht*Math.pow(Math.max(0,1-u*u),.62),X=NL*.68+u*NL*.5,Y=pied-top*q,w=NL*l,h=ht*(.26+.45*l)*(.75+.25*(1-Math.abs(u)));
  /* sur les flancs ils dépassent et cassent le contour ; dessus, le grand bord de lune reste entier */c.globalCompositeOperation=q>.15&&Math.abs(u)>.4?'source-over':'source-atop';HB.amas(c,X,Y,w,h,(r()*9e4)|0,R,v+.02*q,k*(.8+.3*q),L,fin?undefined:vh)}
 c.globalCompositeOperation='source-over'});
function bati(){if(B)return;B={N:[],P:[],T:{}};
 HUB7.regle({W:LA,H:731,D:LB.coarse?1:1.5,geo:{aff:true,hz:560,cen:{u:1,x:650,y:600},vp:{},towers:[],mx:650,my:392,mr:182}});HB.ciel();B.ciel=HB.sky();
 for(let t=0;t<3;t++){B.N[t]=[];for(let j=0;j<3;j++){B.N[t][j]=[];for(let f=0;f<NF;f++)B.N[t][j][f]=nuage(t,j,f)}
  B.P[t]=[0,1,2].map(j=>B.N[t][j].map((_,f)=>plein(t,j,f)))}
 /* ceux que l'on frôle */for(const [K,t,J,fin] of [[B.P,1,[1,2]],[B.P,2,[1,2]],...[0,1,2].map(t=>[B.N,t,[0,1,2],1])])for(const j of J)for(let f=0;f<NF;f++)K[t][j][f].gros=gros(K[t][j][f],t,j,f,fin);
 HUB7.regle({D:LB.coarse?.7:1,geo:{aff:true,hz:-150*7,cen:{u:1,x:0,y:0},vp:{},towers:[],mx:0,my:0,mr:1}});B.t7=HB.tour7({x:0,y:0,s:7,n:7});}
function tour7(c,X,h,Z,t,blanc=0){const [x,y,s]=CA.p(X,h,Z);HUB7.regle({T:t});HB.setT7(B.t7);c.save();c.translate(x,y);c.scale(s/7,s/7);HB.dessine7(c,0,0,7,blanc);c.restore()}
const COL=n=>LB.vol.rgb(LB.CH_COL[n]).join();
let tourN;
const vign=(c,a)=>{const g=c.createRadialGradient(480,260,300,480,270,760);g.addColorStop(0,'rgba(5,7,24,0)');g.addColorStop(1,`rgba(5,7,24,${a})`);c.fillStyle=g;c.fillRect(X0,0,LA,540)};
function oiseaux(c,t,X,h,Z,R,n,L){for(let i=0;i<n;i++){const a=t*.42+i*.37+(i%3)*.9,x=X+Math.cos(a)*R*(1+.13*(i%4)),z=Z+Math.sin(a)*R,y=h+Math.sin(t*.9+i*1.9)*6+i%5*5;L.push([z,()=>{const [q,p,s]=CA.p(x,y,z),k=3.6*s,b=.6*Math.sin(t*7+i*1.7)*(Math.sin(t*.8+i)>-.4?1:.12),v=-Math.sin(a);c.fillStyle='#0b1022';c.beginPath();c.moveTo(q-k,p-k*b);c.quadraticCurveTo(q-k*.4,p-k*.35,q,p+k*.12);c.quadraticCurveTo(q+k*.4,p-k*.35,q+k,p-k*b);c.quadraticCurveTo(q+k*.35,p+k*.05,q+v*k*.2,p+k*.34);c.quadraticCurveTo(q-k*.35,p+k*.05,q-k,p-k*b);c.fill()}])}}
const RANGS=(()=>{const L=[],r=rn(61);let Z=-1700,p=34;while(Z<8000){L.push({Z,p,i:L.length,sd:(r()*1e5)|0,v:(r()<.5?-1:1)*(2+r()*4)});Z+=p;p*=1.042+.03*(Z>0)}return L})();
function rang(c,R,t,o){const d=R.Z-CA.z,D0=o.pres||26;if(d<D0||R.Z<(o.Zm||-1e9))return;const s=F/d,l=R.p*2.7,ht=l*NH/NL*(o.haut||.74),loin=cl(d/5200),d_=o.ref?Math.max(30,R.Z-o.ref.z):d,ton=d_<620?2:d_<2300?1:0,y=CA.vy+(CA.h-o.h)*s;if(y-ht*s*1.6>560)return;const flux=(R.i%7)===3;
 const v=lp(.24,.5,Math.pow(loin,.55)),bas=(1-sm(cl((d-D0)/110)))*ht*1.6;{const K=ramp(teinte(NUIT,AIR,.4*loin),v),a=1,b=ht*s;const Y=y+bas*s;c.fillStyle=lg(c,0,Y-b*.3,0,Y+b*.75,[[0,css(K,0)],[1,css(K,a)]]);c.fillRect(X0,Y-b*.3,LA,560-Y+b)}
 const pas=l*.62,dr=R.v*t,x0=CA.x+(X0-CA.vx)/s-l,x1=CA.x+(X1-CA.vx)/s+l,i0=Math.floor((x0-dr)/pas),i1=Math.ceil((x1-dr)/pas);const L=[];for(let i=i0;i<=i1;i++){const g=rn(1+Math.abs(R.sd+i*7919)%99991);g();const x_=i*pas+(g()-.5)*pas*.7;L.push([x_+dr,.62+g()*.75,(g()*NF)|0,g(),g(),x_])}
 L.sort((a,b)=>b[1]-a[1]);for(const [x,z,f,a,b,x_] of L){const e=x-(o.lune||0)*(1),xe=o.ref?CA.vx+(x_-o.ref.x)*F/d_:CA.vx+(x-CA.x)*s,/* le côté éclairé d'un nuage est choisi une fois par plan : il ne saute pas quand l'œil avance */dl=Math.abs(xe-(o.lx==null?480:o.lx))/620,jour=dl<.36?2:dl<.8?1:0,E=B.N[ton][jour][f],h=o.h-bas+Math.sin(t*.5+a*9)*ht*.03-(1-z)*ht*.1+o.h*0+(o.ronde>0?onde(x,R.Z,o.ronde):0)+R.p*.34*Math.sin(x*.0042+R.Z*.0037+t*.05)*Math.sin(x*.0017-R.Z*.0021);pose(c,E,x,h-ht*.12,R.Z+b,l*z*1.36,ht*z*1.62*.95,{g:xe>(o.lx==null?480:o.lx),a:1})}
 /* la brume dort dans les creux, un rang sur sept : c'est elle qui sépare les plans */if(flux&&d>160){const g=lg(c,0,y-ht*s*.9,0,y+ht*s*.9,[[0,'rgba(150,166,214,0)'],[.6,`rgba(150,166,214,${.26*(1-.4*loin)})`],[1,'rgba(150,166,214,0)']]);c.fillStyle=g;c.fillRect(X0,y-ht*s*.9,LA,ht*s*1.8)}}
const onde=(x,z,r)=>{const d=Math.hypot(x,z)-r;return d>90||d<-260?0:(d>0?1-d/90:Math.exp(d/90))*30*Math.min(1,200/Math.max(60,r)+.5)};
function ciel(c,o={}){const e=B.ciel,z=o.z||1,hy=CA.vy;c.save();c.translate(o.lx==null?480:o.lx,hy);c.scale(z,z);c.drawImage(e,-e.w/2,-560,e.w,e.h);c.restore();c.fillStyle='#6a7bab';c.fillRect(X0,hy+(e.h-560)*z-1,LA,600)}
function scene(c,t,L,o){const A=RANGS.map(R=>[R.Z,()=>rang(c,R,t,o)]).concat(L);A.sort((a,b)=>b[0]-a[0]);for(const q of A)if(q[0]>CA.z+8&&(o.max==null||q[0]<o.max))q[1]()}
const RECETTES={},
 manque=nom=>{const b=B[nom]||(B[nom]={}),R=RECETTES[nom];for(const k in R){if(typeof R[k]==='function'){if(!b[k])return()=>{b[k]=R[k]()}}else{const L=b[k]||(b[k]=[]);if(L.length<R[k].length)return()=>{L.push(R[k][L.length]())}}}return null};
const cuit=nom=>{for(let f=manque(nom);f;f=manque(nom))f();return B[nom]},
 prepare=nom=>{const f=manque(nom);if(f)f();return!!f},
 oublie=nom=>{const v=x=>{if(x)x.getContext?LB.mem.zero(x):typeof x==='object'&&Object.values(x).forEach(v)};v(B[nom]);delete B[nom]};
const pierres=(c,b,hh,sw,f,sd,o={})=>{const r=rn(sd),m=o.m||((x,y)=>[x,y]),[bx,by,bl,bh]=b,J=o.j==null?hh*.028:o.j,n=o.m?4:1,
 face=(x0,y0,x1,y1,col)=>{c.fillStyle=col;c.beginPath();for(let i=0;i<=n;i++){const p=m(lp(x0,x1,i/n),y0);i?c.lineTo(...p):c.moveTo(...p)}for(let i=n;i>=0;i--)c.lineTo(...m(lp(x0,x1,i/n),y1));c.fill()};
 let y=by,j=0;while(y<by+bh-.01){let h=hh*(.84+.34*r());if(by+bh-y-h<hh*.55)h=by+bh-y;let x=bx-r()*sw*.9;const L=[];while(x<bx+bl){const l=sw*(.55+.85*r());L.push([x,l,r(),r(),r(),r()]);x+=l}
  for(const [x_,l_,a,q,u,z] of L){const x0=Math.max(bx,x_),x1=Math.min(bx+bl,x_+l_);if(x1-x0<J*2)continue;const cx=(x0+x1)/2,cy=y+h/2,v=f(cx,cy)*(1+(a-.5)*.3)+(q>.93?.05:q<.08?-.045:0),e=Math.min(h*.1,hh*.09);
   face(x0,y,x1,y+h,TT('temple',v*.3));/* le joint */const X0=x0+J*(.6+u*.5),X1=x1-J*(.6+z*.5),Y0=y+J*(.5+z*.6),Y1=y+h-J*(.5+u*.6);if(X1<=X0)continue;
   face(X0,Y0,X1,Y1,TT('temple',v));/* l'arête du haut, celle de gauche ; le dessous et la droite à l'ombre */face(X0,Y0,X1,Y0+e,TT('temple',v+.12+.05*u));face(X0,Y0,X0+e*.8,Y1,TT('temple',v+.06));face(X0,Y1-e*1.1,X1,Y1,TT('temple',v*.66));face(X1-e*.8,Y0+e,X1,Y1,TT('temple',v*.78));
   /* la face n'est pas lisse : deux passes de ciseau, un éclat à l'angle, parfois une fente */const w_=X1-X0,H_=Y1-Y0;for(let k=0;k<3;k++){const s=r(),g=r(),d=r();if(w_<hh*.5)continue;const xa=lp(X0+e,X1-e-w_*.3,s),ya=lp(Y0+e*1.4,Y1-e*2,g),la=w_*(.16+.26*d),ha=H_*(.05+.12*r());c.fillStyle=TT('temple',k===1?v*.86:v+.045,.7);c.beginPath();const P=[[xa,ya],[xa+la*.6,ya-ha*.4],[xa+la,ya+ha*.3],[xa+la*.7,ya+ha],[xa+la*.2,ya+ha*.8]].map(p=>m(...p));P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.fill()}
   if(z>.74){const s=z>.87?1:-1,ax=s>0?X1:X0,t=hh*(.1+.14*u);c.fillStyle=TT('temple',v*.42);c.beginPath();[[ax,Y0],[ax-s*t*1.3,Y0],[ax-s*t*.5,Y0+t*.5],[ax,Y0+t*1.1]].forEach((p,i)=>{const g=m(...p);i?c.lineTo(...g):c.moveTo(...g)});c.fill()}
   if(u>.9&&w_>hh){const xa=lp(X0,X1,.3+.4*q);c.strokeStyle=TT('temple',v*.45,.9);c.lineWidth=Math.max(.3,hh*.022);c.beginPath();[[xa,Y0],[xa+hh*.12,Y0+H_*.3],[xa+hh*.03,Y0+H_*.52],[xa+hh*.16,Y0+H_*.8]].forEach((p,i)=>{const g=m(...p);i?c.lineTo(...g):c.moveTo(...g)});c.stroke()}}
  y+=h;j++}};
const grave=(c,p,l,v)=>{c.save();c.lineJoin='miter';c.translate(l*.22,l*.26);c.strokeStyle=TT('temple',v+.34);c.lineWidth=l;c.stroke(p);c.restore();c.save();c.lineJoin='miter';c.strokeStyle=TT('temple',v*.22);c.lineWidth=l;c.stroke(p);c.translate(-l*.16,-l*.2);c.clip();c.restore();c.save();c.translate(l*.14,l*.16);c.strokeStyle=TT('temple',v*.5);c.lineWidth=l*.42;c.stroke(p);c.restore()};
const FT={l:136,h:236,y:222};
const pied4=()=>toile(FT.l,FT.h,6.4,c=>GB.teinte(MN,()=>{c.translate(FT.l/2,FT.y);const oe=-14,D_=430,Sn=Math.sin,Cs=Math.cos,pt=(a,y,r)=>[r*Sn(a),oe+(y-oe)*(1+r*Cs(a)/D_*1.5)],
  lum=a=>.2+.05*Cs(a)+.1*Sn(a)+.42*Math.pow(Math.max(0,(Math.abs(Sn(a))-.6)/.4),1.8)*(a>0?1:.72),f1=y=>43+(y+40)/46*3,f2=y=>31+(y+140)/96*4.5,f3=y=>26+(y+222)/76*2.5,
  tambour=(f,y0,y1,hh,sw,sd,k=1)=>{const R=f((y0+y1)/2),A=Math.PI/2*.998;pierres(c,[-A*R,y1,2*A*R,y0-y1],hh,sw,(x,y)=>lum(x/R)*k*(1-.16*cl((y-y1)/(y0-y1))),sd,{m:(x,y)=>pt(x/R,y,f(y)),j:hh*.035})},
  boudin=(y,r,h,k)=>{for(const [o,q,z] of [[0,.4,1],[.2,1.05,.62],[.44,1.7,.34],[.72,.5,.3]]){c.lineCap='butt';for(let i=0;i<30;i++){const z0=r>40?1.12:Math.PI/2,a=-z0+2*z0*i/30,b=a+2*z0/30+.01;c.strokeStyle=TT('temple',Math.min(.78,lum((a+b)/2)*q*k));c.lineWidth=h*z;c.beginPath();c.moveTo(...pt(a,y+h*(o-.36),r));c.lineTo(...pt(b,y+h*(o-.36),r));c.stroke()}}},
  /* l'ombre que porte ce qui dépasse */ombre=(f,y,h,al)=>{for(let k=0;k<5;k++){c.fillStyle=`rgba(5,7,26,${al/5})`;c.beginPath();for(let i=0;i<=20;i++){const p=pt(-Math.PI/2+Math.PI*i/20,y,f(y));i?c.lineTo(...p):c.moveTo(...p)}for(let i=20;i>=0;i--)c.lineTo(...pt(-Math.PI/2+Math.PI*i/20,y+h*(k+1)/5,f(y)));c.fill()}};
  /* un contrefort : trois étages, chacun plus mince, son glacis en pente ; la face et le flanc sont pleins */
  const cft=(a,sd)=>{const z=a<0?-1:1,dv=Math.abs(a)<1,fa=5.4*Cs(a)+2.3,E=[[4,-52,58],[-52,-94,49],[-94,-126,41]];E.forEach(([y0,y1,r],i)=>{const X=r*Sn(a),fl=dv?z*lp(9,5,i/2):-z*(r-32)*.72,k=a>0?1.08:.8,xf=X+z*fa*(dv?1:1),A=pt(a,y0,r),B_=pt(a,y1,r),ya=A[1],yb=B_[1];
     /* flanc */const xa=dv?X+z*fa:X-z*fa,xb=xa+fl;pierres(c,[Math.min(xa,xb),yb,Math.abs(fl),ya-yb],5.6,9,()=>(dv?(z>0?.4:.24):(z>0?.15:.2))*k,sd+i*7,{j:.2});
     /* face */pierres(c,[X-fa,yb,fa*2,ya-yb],5.6,11,(x)=>(dv?.24+.03*z:z>0?.52:.36)*k,sd+i*7+3,{j:.2});
     /* glacis : la pente qui rend l'eau, son larmier et son ombre */const r2=i<2?E[i+1][2]:33,X2=r2*Sn(a),h=i<2?6:15,p=i<2?[[X-fa-.8,yb+1],[X2-fa,yb-h],[X2+fa,yb-h],[X+fa+.8,yb+1]]:[[X-fa-.8,yb+1],[X2,yb-h],[X+fa+.8,yb+1]];poly(c,p,lg(c,0,yb-h,0,yb,[[0,TT('temple',(z>0?.5:.36)*k)],[1,TT('temple',(z>0?.64:.48)*k)]]));if(!dv||i<2){const q=[[xa,yb+1],[xa+fl,yb+1],[xa+fl*.9,yb-h*.5],[X2+(xa-X),yb-h]];poly(c,q,TT('temple',(z>0?.4:.26)*k))}
     c.fillStyle=TT('temple',(z>0?.92:.7)*k);c.fillRect(X-fa-1,yb+.7,fa*2+2,.8);c.fillStyle='rgba(5,7,26,.42)';c.fillRect(X-fa,yb+1.5,fa*2,1.7)})};
  cft(-1.18,211);cft(1.18,223);
  tambour(f3,-146,-222,6.4,11,331);tambour(y=>34.5,-140,-146,3,10,337,1.5);boudin(-146,34.8,1.8,1.5);
  tambour(f2,-44,-140,6.8,12,341);ombre(f2,-140,7,.5);tambour(f1,8,-40,7.2,14,347);boudin(-42,45.4,3.6,1.45);ombre(f1,-39,7,.55);
  /* six meurtrières, profondes : l'embrasure tourne au bord de la nuit */for(const [a,y] of [[-.72,-70],[-.1,-92],[.62,-114],[-.62,-164],[0,-184],[.66,-204]]){const q=pt(a,y,y>-140?33:27),k=Cs(a),og=(d,o=0)=>{const l=(3+d)*k,p=new Path2D(),x=q[0]+o;p.moveTo(x-l,q[1]+7+d);p.lineTo(x-l,q[1]-5);p.quadraticCurveTo(x-l*.9,q[1]-10,x,q[1]-13-d);p.quadraticCurveTo(x+l*.9,q[1]-10,x+l,q[1]-5);p.lineTo(x+l,q[1]+7+d);p.closePath();return p},v=lum(a);c.fillStyle=TT('temple',v*.5);c.fill(og(2.4));c.fillStyle=TT('temple',v*1.7);c.fill(og(1.9));c.strokeStyle=TT('temple',v*.8);c.lineWidth=.28;for(let i=-2;i<=6;i+=2.6){c.beginPath();c.moveTo(q[0]-4.9*k,q[1]+i);c.lineTo(q[0]-3*k,q[1]+i);c.moveTo(q[0]+4.9*k,q[1]+i);c.lineTo(q[0]+3*k,q[1]+i);c.stroke()}c.fillStyle=TT('temple',v*.7);c.fill(og(.2));c.save();c.clip(og(0));c.fillStyle=TT('temple',v*1.2);c.fill(og(0));c.fillStyle='#050714';c.fill(og(-.2,-1.5*k));c.restore();c.fillStyle=TT('temple',v*2.1);c.fillRect(q[0]-5.4*k,q[1]+8.4,10.8*k,1.5);c.fillStyle='rgba(5,7,26,.5)';c.fillRect(q[0]-4.9*k,q[1]+9.9,9.8*k,1.3)}
  cft(-.5,233);cft(.5,239);
  /* la nuit du sol, l'air près des nuages */c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,0,-60,0,6,[[0,'rgba(8,12,38,0)'],[1,'rgba(8,12,38,.42)']]);c.fillRect(-FT.l/2,-60,FT.l,90);
  c.globalCompositeOperation='destination-out';c.fillStyle=lg(c,0,-FT.y,0,-FT.y+30,[[0,'#000'],[1,'rgba(0,0,0,0)']]);c.fillRect(-FT.l/2,-FT.y-1,FT.l,31)}));
HUB7.pierre=(c,x,y,s)=>{const e=B.pied||(B.pied=pied4());c.drawImage(e,x-FT.l/2*s,y-FT.y*s,FT.l*s,FT.h*s)};
HUB7.clou=(c,x,y,r,nu)=>GB.teinte(MN,()=>{if(!nu){c.fillStyle='rgba(4,6,30,.55)';c.beginPath();c.arc(x-.18*r,y+.4*r,r*1.12,0,TAU);c.fill()}for(const [k,v,d] of [[1,.16,0],[.86,.34,.1],[.62,.52,.24],[.34,.78,.4],[.14,1,.5]]){c.fillStyle=TT('orT',v);c.beginPath();c.arc(x+d*r,y-d*r,r*k,0,TAU);c.fill()}});
HUB7.pointe=(c,x,y,l,h)=>GB.teinte(MN,()=>{const p=[[x-l,y],[x,y-h],[x+l,y],[x,y+h]],m=[x+l*.08,y-h*.1],k=(q,e)=>[q[0]+(q[0]-x)*e,q[1]+(q[1]-y)*e];/* son logement creusé dans la corniche */poly(c,p.map(q=>k(q,.42)),TT('temple',.07));poly(c,[k(p[3],.42),k(p[2],.42),k(p[2],.24),k(p[3],.24)],TT('temple',.6));[[0,1,.36],[1,2,.82],[2,3,.44],[3,0,.14]].forEach(([i,j,v])=>poly(c,[p[i],p[j],m],TT('orT',v)));c.strokeStyle=TT('orT',.95);c.lineWidth=.12;c.beginPath();c.moveTo(...p[1]);c.lineTo(...m);c.lineTo(...p[2]);c.stroke()});
HUB7.pinacle=(c,x,y,a)=>GB.teinte(MN,()=>{const m=3.4,r=rn(Math.round(a*100)+400),u=x+lp(.9,-.9,.5+a/3),k=a>0?1.12:.86,L=h=>h<8?m:m*(1-(h-8)/14.6),S=[-1,2,5,8,10.6,13,15.4,17.6,19.6,21.4];for(let i=0;i<S.length-1;i++){const h0=S[i],h1=S[i+1],e=h0<8?u:lp(u,x,(h0-8)/14.6),f=h1<=8?u:lp(u,x,(h1-8)/14.6),v=(r()-.5)*.1;for(const [p,q,s,t,z] of [[x-L(h0),e,f,x-L(h1),.24],[e,x+L(h0),x+L(h1),f,.6]]){poly(c,[[p,y-h0],[q,y-h0],[s,y-h1],[t,y-h1]],TT('temple',z*.4));poly(c,[[p+.12,y-h0-.14],[q-.08,y-h0-.14],[s-.08,y-h1],[t+.12,y-h1]],TT('temple',(z+v)*k));poly(c,[[lp(t,p,.2)+.12,y-h1+(h1-h0)*.2],[lp(s,q,.2)-.08,y-h1+(h1-h0)*.2],[s-.08,y-h1],[t+.12,y-h1]],TT('temple',Math.min(.97,(z+v)*k+.14)))}}
 /* tablette et larmier au pied de l'aiguille */for(const [h,l,t,v] of [[8.3,4.1,1.1,.5],[-.6,4.1,1.3,.4]]){poly(c,[[x-l,y-h],[x+l,y-h],[x+l,y-h-t],[x-l,y-h-t]],lg(c,x-l,0,x+l,0,[[0,TT('temple',v*.5)],[.6,TT('temple',v)],[1,TT('temple',v*1.5)]]));poly(c,[[x-l,y-h-t],[x+l,y-h-t],[x+l,y-h-t+.22],[x-l,y-h-t+.22]],TT('temple',.88));c.fillStyle='rgba(5,7,28,.5)';c.fillRect(x-l+.6,y-h,2*l-1.2,.45)}
 c.strokeStyle=TT('temple',.94);c.lineWidth=.16;c.beginPath();c.moveTo(x+m-.1,y);c.lineTo(x+m-.1,y-8);c.lineTo(x+.2,y-22);c.stroke();HUB7.clou(c,x,y-23,1.6,1)});
const RP_=()=>K6.R.marbre;
const futS=(c,x,y0,y1,ra,o={})=>{const {T}=K6,R=o.R||RP_(),hh=o.hh||31,sd=o.sd||1;c.save();c.translate(x,0);c.beginPath();c.rect(-ra-.4,y1-30,2*ra+.8,y0-y1+80);c.clip();const prof=y=>ra*(1-.06*cl((y0-y)/400)),v=LB.vol.revol(c,{eye:o.eye==null?250:o.eye,D:900,side:1,R,prof,y0,y1,hh,sw:o.sw||27,j:o.j||1.3,bruit:.1,seed:sd,lum:a=>.24+.07*Math.cos(a)+.44*Math.pow(Math.max(0,(Math.sin(a)-.1)/.9),1.4)});
 c.clip(v.S);const h=y0-y1;LB.da.brush(c,null,[-ra,y1-6,2*ra,h+12],Math.round(h/9),css(ramp(R,.95),.1),sd*3,1.35,46,4);LB.da.brush(c,null,[-ra,y1-6,2*ra,h+12],Math.round(h/8),css(ramp(R,0),.2),sd*5,1.4,54,6);
 /* pierres en saillie, éclats : le mur a vécu */const r=rn(sd*7+3);for(let i=0;i<h/130;i++){const a=-1.1+2.1*r(),y=y0-14-r()*(h-30),w=.32+.2*r(),H=11+7*r(),l=.2+.45*Math.pow(Math.max(0,Math.sin(a+w/2)),1.3),P=[[a,y],[a+w,y],[a+w,y-H],[a,y-H]].map(([b,z])=>{const q=v.pt(b,z);return[q[0]*1.01,q[1]]});poly(c,P.map(q=>[q[0]+1.6,q[1]+2]),css(ramp(R,0),.4));poly(c,P,css(ramp(R,l)));c.strokeStyle=css(ramp(R,l+.24));c.lineWidth=.9;c.beginPath();c.moveTo(...P[3]);c.lineTo(...P[2]);c.lineTo(...P[1]);c.stroke()}
 /* le modelé */const q=Math.max(ra,1),g=lg(c,-q,0,q,0,[[0,'rgba(8,8,34,.5)'],[.12,'rgba(8,8,34,.72)'],[.36,'rgba(8,8,34,.5)'],[.62,'rgba(8,8,34,.12)'],[.8,'rgba(8,8,34,0)'],[.95,'rgba(8,8,34,.06)'],[1,'rgba(8,8,34,.3)']]);c.fillStyle=g;c.fillRect(-q-2,y1-20,2*q+4,h+40);c.globalCompositeOperation='soft-light';c.fillStyle=lg(c,-q,0,q,0,[[.6,'rgba(255,240,214,0)'],[.84,'rgba(255,240,214,.6)'],[.97,'rgba(255,240,214,.2)']]);c.fillRect(-q-2,y1-20,2*q+4,h+40);/* le ciel renvoie un peu de bleu dans l'ombre */c.globalCompositeOperation='screen';c.fillStyle=lg(c,-q,0,q,0,[[0,'rgba(96,112,190,.34)'],[.16,'rgba(96,112,190,0)']]);c.fillRect(-q-2,y1-20,2*q+4,h+40);c.restore();return v};
const nuitS=c=>{c.globalCompositeOperation='source-atop';c.fillStyle='rgba(58,82,168,.2)';c.fillRect(0,0,170,470);c.globalCompositeOperation='source-over'};
const colS=(n=0,casse=0,q=2.2)=>toile(170,470,q,c=>{const X=60,[x,y]=SL.pj(X,0,0),bout=(y0,y1)=>{c.save();c.beginPath();c.rect(0,y0,170,y1-y0);c.clip();c.translate(85-x,460-y);SL.colonne(c,X,0,33,398,{nue:1});c.restore()},r=rn(90+n*13);
 if(casse){/* des pierres sont parties : ce qui reste monte en marches, plus haut d'un côté ; le cœur de blocage se voit */const Y=460-casse,s=r()<.5?-1:1,P=[],N=5;for(let i=0;i<=N;i++){const u=i/N*2-1,k=Math.round(((s*u+1)*1.1+(r()-.5)*1.3))*15;P.push([85+u*34,Y-k+22])}const L=[[40,470],[40,P[0][1]]];for(let i=0;i<P.length;i++){const a=P[i];L.push([a[0],a[1]]);if(i<N)L.push([P[i+1][0]-3+4*r(),a[1]+(r()-.5)*5])}L.push([130,P[N][1]],[130,470]);
  {/* le cœur : gravats sombres, un cran plus bas */const m=Math.min(...P.map(p=>p[1]));c.save();c.beginPath();c.rect(53,m+8,64,60);c.clip();c.save();c.beginPath();L.forEach((p,i)=>i?c.lineTo(p[0]*.86+85*.14,p[1]+4-8*r()):c.moveTo(p[0],p[1]));c.closePath();c.clip();futS(c,85,Y+60,m,30,{sd:40+n,hh:12,sw:13});c.fillStyle='rgba(6,6,26,.5)';c.fillRect(40,m-20,90,120);c.restore();c.restore()}
  c.save();c.beginPath();L.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.clip();futS(c,85,420,Math.min(...P.map(p=>p[1]))-6,33,{sd:20+n*3});c.restore();
  /* le dessus de chaque pierre rompue prend la lune */const {T}=K6;for(let i=0;i<N;i++){const a=P[i],b=L[3+i*2]||a,x1=P[i+1][0];poly(c,[[a[0],a[1]],[x1,a[1]+(r()-.5)*3],[x1-2,a[1]+5+3*r()],[a[0]+3,a[1]+4+3*r()]],T('marbre',.5+.34*(i/N)))}
  bout(416,470);nuitS(c);return}
 futS(c,85,420,66,33,{sd:20+n*3});/* le chapiteau pose son ombre sur le fût */{const g=lg(c,0,70,0,112,[[0,'rgba(8,8,34,.62)'],[1,'rgba(8,8,34,0)']]);c.fillStyle=g;c.fillRect(53,70,64,42)}bout(0,72);bout(416,470);nuitS(c)});
function brides7(c,y0,y1){const f=v=>K6.T('fer',v);for(const x of [-19,19]){c.fillStyle='rgba(4,5,18,.5)';c.fillRect(x-6,y0+2,13,-12-y0);for(const [a,b,v] of [[-6,6,.1],[-5,-1.5,.26],[-1.5,2.5,.42],[2.5,5,.62]]){c.fillStyle=f(v);c.beginPath();c.moveTo(x+a,y0);c.lineTo(x+b,y0);c.lineTo(x+b,-13+(b>0?0:1));c.quadraticCurveTo(x+(a+b)/2,-8.5,x+a,-13+(a>0?0:1));c.fill()}/* deux têtes de boulon sur le joug */for(const y of [lp(y0,y1,.3),lp(y0,y1,.72)])for(const [r,v,d] of [[3.6,.05,0],[3,.34,.2],[2,.6,.6],[.9,.88,1]]){c.fillStyle=f(v);c.beginPath();c.arc(x+d,y-d,r,0,TAU);c.fill()}}}
let M6=null;
const mat6=()=>M6||(M6=LB.vol.matieres6(K6));
const bat7=(t,k=1)=>.085*k*Math.sin(t*1.9);
HUB7.cloche=c=>{const t=HUB7.temps(),A=HB.A7,y0=-296,a=bat7(t),b=Math.max(-1,Math.min(1,-Math.sin((t-.3)*1.9)*.8)),Q=B.ch7||(B.ch7={
  /* la chambre : le mur du fond, un jour de lune, la charpente */f:toile(76,62,7,c=>{c.translate(38,312);const g=c.createRadialGradient(0,-276,2,0,-276,40);g.addColorStop(0,'rgba(150,170,236,.6)');g.addColorStop(.5,'rgba(92,112,186,.32)');g.addColorStop(1,'rgba(30,40,92,0)');c.fillStyle=g;c.fillRect(-38,-312,76,62)}),
  j:toile(76,16,9,c=>{const {bois6,fer6}=mat6();c.translate(38,3);bois6(c,-31,0,62,6.5,.42,7);c.fillStyle='rgba(6,8,30,.45)';c.fillRect(-31,4.6,62,2);c.fillStyle='rgba(196,208,255,.35)';c.fillRect(-31,0,62,.6)})});
 CL7.init();c.drawImage(Q.f,-38,-312,76,62);c.drawImage(Q.j,-38,y0-9,76,16);c.save();c.imageSmoothingQuality='high';c.translate(0,y0);c.rotate(a);const {bois6}=mat6(),J=B.jg7||(B.jg7=toile(24,8,9,c=>{bois6(c,1,1,22,5,.36,3);}));c.drawImage(J,-12,-2,24,8);c.translate(0,5.6);const k=.112;c.scale(k,k);CL7.dessin(c,b,0,{o:.9,f:.55,lune:1});brides7(c,-60,-20);c.restore()};
const CR7=['#3b3a4e','#625f70','#8d8890','#b5ada6','#d8cfbd','#f2ead6'],
 ORT=['#4a3520','#7d5a26','#b08436','#d8b25a'],
 BAN7={l:[[[[-2.1,3.6],[-2.8,-2.3],[0,-5.6],[2.8,-2.3],[2.1,3.6]],1],[[[0,-1.9],[0,1.3]],0]]},
 LIS7={l:[[[[-4.5,-29],[-4.5,30.500],[0,37],[4.5,30.500],[4.5,-29]],0]]};
const tonO=l=>LB.vol.css(LB.vol.ramp(ORT,cl(.52+l)));
HUB7.bannieres=(c,eye,T)=>{for(const [a,g] of [[-.66,0],[.66,1]]){const x0=43.2*Math.sin(a),y0=eye+(-240-eye)*(1+43.2*Math.cos(a)/430),L=76,l=5.6,
  /* le vent la prend par le bas ; trois plis en long, qui voyagent */w_=(u,v)=>Math.sin(T*1.35-v*5.2+g*1.7)*Math.pow(v,1.4)*3.4,pli=(u,v)=>Math.sin(u*4.6+v*2.2-T*.9+g*2)*(.35+.65*v),
  P=(u,v)=>[x0+w_(u,v)+u*l*(1+.05*Math.sin(T*1.1+v*6+g)),y0+v*L-(v>.86?(v-.86)/.14*(1-Math.abs(u))*8:0)+pli(u,v)*.5],lu=(u,v)=>.6+.2*pli(u+.22,v)+(g?.1:-.06)*u-.42*Math.max(0,1-v*8)+(u<-.8||u>.8?.04:0);
  const N=14,M=18;for(let i=0;i<N;i++){const u0=-1+2*i/N,u1=u0+2/N+.02;for(let j=0;j<M;j++){const v0=j/M,v1=(j+1)/M+.004;poly(c,[P(u0,v0),P(Math.min(1,u1),v0),P(Math.min(1,u1),Math.min(1,v1)),P(u0,Math.min(1,v1))],css(ramp(CR7,lu((u0+u1)/2,v0+.5/M))))}}
  const f=(x,y)=>{const u=x/l,v=(y+38)/L,p=P(u,cl(v));return[p[0],p[1],lu(u,cl(v))-.6]};LB.tisse(c,LIS7,f,{w:1,ton:tonO,pas:3,cran:.1});{const X0_=x0-l-2.2,X1_=x0+l+2.2,yb=y0-.6;for(const [h,v] of [[2.2,.06],[1.7,.3],[1.1,.5],[.45,.8]]){c.fillStyle=K6.T('fer',v);c.fillRect(X0_,yb-h/2-(1.7-h)*.12,X1_-X0_,h)}for(let i=0;i<5;i++){const X=x0-l+.9+i*(2*l-1.8)/4;c.fillStyle=K6.T('fer',.08);c.fillRect(X-.75,yb-1.5,1.5,3.4);c.fillStyle=tonO(.12);c.fillRect(X-.45,yb-1.35,.9,3.1)}for(const X of [X0_,X1_])HUB7.clou(c,X,yb,1.5,1)}LB.tisse(c,BAN7,f,{w:.9,ton:tonO,creux:'rgba(40,30,40,.5)',pas:1.2,cran:.08})}};
const SIX=[[1,-222,-440],[2,-505,90],[3,-330,640],[4,372,760],[5,575,170],[6,268,-400]];
const PILE=(()=>{const r=rn(23),L=[];for(let j=0;j<9;j++){const h=j*46,n=j<3?6:j<6?5:3,la=lp(230,70,j/8);for(let i=0;i<n;i++){const u=n>1?i/(n-1)*2-1:0;L.push({x:u*la+(r()-.5)*40,h:h+(r()-.5)*26,z:-70-(1-Math.abs(u))*60-r()*40+(8-j)*-4,k:lp(1.05,.72,j/8)*(.85+r()*.3),f:(r()*NF)|0,g:r()<.5,t:lp(3.3,1.5,j/8)+r()*.8+Math.abs(u)*.25,sx:(u+(r()-.5)*.5)*(50+r()*70),ph:r()*6})}
 /* et derrière la tour, pour que la masse soit pleine */if(j<8)for(let i=0;i<3;i++)L.push({x:(i-1)*la*.75,h:h+20*r(),z:90+r()*50,k:.95,f:(r()*NF)|0,g:i>1,t:lp(3.8,2.3,j/8)+r()*.7,sx:(i-1)*70,ph:r()*6})}return L})();
const tombe=u=>u<=0?0:u<1.1?46*u*u:46*1.21+101*(u-1.1);
const RESS=[[311,38,2.3],[250,43,2.7],[144,35,3.4],[44,46,4]];
const COUL=(()=>{const r=rn(77),L=[];RESS.forEach(([h,R,t0],j)=>{for(let i=0;i<34;i++){const a=(r()*2-1)*1.45;L.push({a,h,R,b:t0+Math.pow(r(),1.5)*5.4,v:.8+r()*.5,z:.5+r()*.6,f:(r()*NF)|0,g:r()<.5})}});return L})();
function coule(c,t,X,h0,Z,dev,k=1){for(const q of COUL){const u=t-q.b;if(u<0||u>2.6||Math.abs(Math.sin(q.a))>.8||(Math.cos(q.a)>0)!==dev)continue;const y=q.h-(16*u+62*u*u*q.v),f=Math.min(cl(u*4),cl((2.6-u)/.9),cl((y+26)/34));if(f<=0)continue;const l=lp(26,64,cl(u/1.6))*q.z*k;pose(c,B.N[1][2][q.f],X+(Math.sin(q.a)*q.R+q.a*u*13),h0+y-l*.12,Z-(dev?44:-44),l*1.36,l*(.5+.42*cl(u))*1.0,{a:f*.95,g:q.g})}}
function plan1(c,t){const e=so(t/9.4);cam({x:lp(-90,14,e),z:lp(-1560,-1040,e),h:lp(290,158,e),vy:lp(190,268,e)});
 /* la lune est derrière la tour, à l'infini : elle suit l'axe de la tour, à peine en retard */const xt=CA.p(0,0,0)[0],lx=lp(480,xt,.72);ciel(c,{lx,z:lp(.98,1.05,e)});
 const L=[];for(const [n,x,z] of SIX)L.push([z,()=>tourN(c,n,x,z>500?26:-10,z,t,1)]);
 L.push([2,()=>coule(c,t,0,-14,0,false)],[1,()=>tour7(c,0,-14,0,t)],[-46,()=>coule(c,t,0,-14,0,true)]);
 for(const q of PILE){const u=t-q.t,d=tombe(u),h=q.h-d,plat=cl((40-h)/70);if(h<-120)continue;const a=cl((h+110)/80),x=q.x+q.sx*(1-Math.exp(-Math.max(0,u)*.8))+Math.sin(t*.35+q.ph)*4,ka=q.k*(1+.35*cl(u/2)),l=250*ka*(1+.35*plat*cl(u)),ht=120*ka*(1-.4*plat*cl(u))*(1+.03*Math.sin(t*.7+q.ph));L.push([q.z,()=>pose(c,B.P[1][Math.abs(x)<120?2:1][q.f],x,h-26,q.z,l*1.2,ht*1.5,{a,g:q.g})])}
 scene(c,t,L,{h:0,lx,ref:{x:0,z:-1250}});
 air(c,t);vign(c,.42)}
const GRAINS=(()=>{const r=rn(5);return Array.from({length:46},()=>[r(),r(),r(),r()])})();
function air(c,t,a=1){for(const [x,y,z,p] of GRAINS){const Z=CA.z+60+z*760,s=F/(Z-CA.z),X=CA.x+(((x*1500+t*(6+9*p)-CA.x*.0)%1500)-750)*(.3+z*.9),h=CA.h+(((y*700+t*(5+7*p))%700)-350)*(.25+z*.75),q=CA.p(X,h,Z);c.globalAlpha=a*(.12+.4*p)*(.6+.4*Math.sin(t*1.3+p*20));c.fillStyle='#e6ecff';c.beginPath();c.arc(q[0],q[1],.7+.9*p*s*.35,0,TAU);c.fill()}c.globalAlpha=1}
const PASSE=(()=>{const r=rn(131),L=[];for(let i=0;i<30;i++){const j=i%4;L.push({z:[-70,-120,95,-300][j]+(r()-.5)*40,h:j===2?lp(20,300,r()):j===3?lp(-30,40,r()):lp(-10,150,Math.pow(r(),1.4)),x:(r()-.5)*900,v:(r()<.5?-1:1)*(9+r()*12),k:[.8,1,1.1,.62][j]*(.7+.6*r()),f:(r()*NF)|0,g:r()<.5,j})}return L})();
function plan2(c,t){const e=so(t/8);cam({x:lp(-110,34,e),z:lp(-500,-268,e),h:lp(58,284,e),vy:lp(352,300,e),vx:lp(590,452,e)});const xt=CA.p(0,0,0)[0],lx=lp(480,xt,.8)+26;
 ciel(c,{lx,z:1.25});const L=[];for(const [n,x,z] of SIX)if(z>0)L.push([z+500,()=>tourN(c,n,x*1.4,-6,z+500,t,1)]);
 L.push([0,()=>tour7(c,0,-14,0,t)]);oiseaux(c,t,0,330,0,120,7,L);
 for(const q of PASSE){const x=((q.x+q.v*t+2700)%1800)-900,l=250*q.k,b=cl(1-Math.abs(q.h-CA.h)/520);L.push([q.z,()=>pose(c,B.P[q.j===3?2:1][Math.abs(x)<200?2:1][q.f],x,q.h-24,q.z,l*1.36,l*.5+6*Math.sin(t*.5+q.x),{g:q.g,a:cl((900-Math.abs(x))/200)})])}
 scene(c,t,L,{h:0,lx,pres:150,ref:{x:0,z:-360}});air(c,t);vign(c,.5)}
const UT=155/VU,
 MN={temple:['#0a0f2a','#1c254b','#3a4670','#66739a','#9aa5c4','#ced6ea','#f6f8ff'],orT:['#241a22','#54401f','#8c6c25','#caa03e','#f1d583','#fff5cf']},
 TT=TP.T;
const AC={Z:430,ep:96,w:122,pas:330,hn:330,hs:520,ht:1250,la:2300};
const arc3=(x,q,Y)=>{const W=AC.w+q,hn=AC.hn,H=AC.hs-hn+q*.95,p=[[x-W,Y(-4)],[x-W,Y(hn)]];for(let i=1;i<30;i++){const a=Math.PI/2*i/30;p.push([x-W*Math.pow(Math.cos(a),.92),Y(hn+H*Math.pow(Math.sin(a),1.12))])}p.push([x,Y(hn+H)]);for(let i=29;i>0;i--){const a=Math.PI/2*i/30;p.push([x+W*Math.pow(Math.cos(a),.92),Y(hn+H*Math.pow(Math.sin(a),1.12))])}p.push([x+W,Y(hn)],[x+W,Y(-4)]);return p};
const HZ3=i=>{const v=Math.sin(i*91.7+4.1)*43758.5453;return v-Math.floor(v)},
 brise6=(c,P,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineJoin='round';c.beginPath();P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke()};
const mur3=(k,face)=>toile(AC.la,AC.ht,face?1.7:.8,c=>GB.teinte(MN,()=>{const m=AC.la/2,Y=h=>AC.ht-h,p=new Path2D(),N3=[-3,-2,-1,0,1,2,3];p.rect(0,0,AC.la,AC.ht);for(const i of N3)p.addPath(che(arc3(m+i*AC.pas,0,Y)));c.clip(p,'evenodd');
 if(!face){/* l'embrasure : la lune y entre par le fond ; ses pierres filent en profondeur, leurs joints sont les mêmes sur chaque tranche */const v=.2+.42*Math.pow(k,1.4);c.fillStyle=lg(c,0,Y(AC.hs),0,Y(0),[[0,TT('temple',v*1.12)],[.4,TT('temple',v)],[1,TT('temple',v*.55)]]);c.fillRect(0,0,AC.la,AC.ht);/* chaque assise a son ton, le même sur toutes les tranches */for(let y=24-58,i=0;y<AC.ht;y+=58,i++){const z=HZ3(i);c.fillStyle=z>.5?TT('temple',cl(v*1.3),.5*(z-.5)*2):TT('temple',v*.5,.55*(.5-z)*2);c.fillRect(0,y,AC.la,58);c.fillStyle=TT('temple',cl(v*1.5),.5);c.fillRect(0,y+3,AC.la,2)}c.fillStyle=TT('temple',v*.36);for(let y=24;y<AC.ht;y+=58)c.fillRect(0,y,AC.la,3.4);return}
 pierres(c,[0,0,AC.la,AC.ht],58,112,(x,y)=>{const h=AC.ht-y,u=((x-m)/AC.pas%1+1.5)%1-.5;return .12+.12*Math.exp(-Math.pow((h-AC.hs*.86)/230,2))*(.6+.4*Math.cos(u*TAU))+.03*Math.sin(x*.006+h*.004)},63);
 /* la lune déborde des arches et lèche les pierres voisines */c.save();c.globalCompositeOperation='screen';for(const i of N3){const x=m+i*AC.pas,g=c.createRadialGradient(x,Y(350),90,x,Y(350),330);g.addColorStop(0,'rgba(120,146,226,.34)');g.addColorStop(.5,'rgba(90,112,190,.13)');g.addColorStop(1,'rgba(60,80,150,0)');c.fillStyle=g;c.fillRect(x-340,Y(720),680,720)}c.restore();
 for(const i of N3){const x=m+i*AC.pas,ar=q=>che(arc3(x,q,Y));for(let z=0;z<6;z++){c.lineWidth=118-z*7;c.strokeStyle='rgba(5,7,28,.07)';c.stroke(ar(0))}voussoirsP(c,x,arc3(x,14,Y),arc3(x,50,Y),.3,37+i,21);/* un chanfrein taillé dans chaque pierre : le creux, le pan, l'arête usée */const bd=(q,l,v)=>{c.lineWidth=l;c.strokeStyle=TT('temple',v*.3);c.stroke(ar(q));c.setLineDash([44,2.4]);c.lineWidth=l*.7;c.strokeStyle=TT('temple',v*.8);c.stroke(ar(q));c.setLineDash([]);c.setLineDash([31,5,52,7,18,4]);c.lineWidth=l*.16;c.strokeStyle=TT('temple',Math.min(.9,v*1.9),.8);c.stroke(ar(q-l*.3));c.setLineDash([])};bd(54,12,.4);bd(7,14,.36)}
 /* un cordon de pierre sur ses modillons ; l'ombre dessous */{const y=Y(676);c.fillStyle=lg(c,0,y+18,0,y+96,[[0,'rgba(4,6,24,.62)'],[1,'rgba(4,6,24,0)']]);c.fillRect(0,y+18,AC.la,80);for(let x=22;x<AC.la;x+=66){c.fillStyle='rgba(4,6,24,.5)';c.fillRect(x-15,y+16,34,46);poly(c,[[x-14,y+16],[x+14,y+16],[x+14,y+30],[x+7,y+52],[x-7,y+52],[x-14,y+30]],TT('temple',.2));poly(c,[[x+8,y+16],[x+14,y+16],[x+14,y+30],[x+7,y+52],[x+3,y+50],[x+8,y+30]],TT('temple',.4));poly(c,[[x-14,y+30],[x+14,y+30],[x+7,y+52],[x-7,y+52]],'rgba(5,7,28,.38)')}pierres(c,[0,y-16,AC.la,34],34,150,()=>.34,91);c.fillStyle=TT('temple',.6);c.fillRect(0,y-17,AC.la,3);c.fillStyle='rgba(4,6,24,.5)';c.fillRect(0,y+14,AC.la,5)}
 /* la salle s'enfonce dans le noir vers le haut et vers les côtés */c.fillStyle=lg(c,0,0,0,Y(600),[[0,'rgba(5,6,24,.86)'],[.45,'rgba(5,6,24,.5)'],[1,'rgba(5,6,24,0)']]);c.fillRect(0,0,AC.la,Y(600));TP.moulure(c,0,AC.la,Y(24),24,.3)}));
const voussoirsP=(c,m,A,B_,v,sd,N)=>{const n=A.length,r=rn(sd),long=[0];for(let i=1;i<n;i++)long.push(long[i-1]+Math.hypot(B_[i][0]-B_[i-1][0],B_[i][1]-B_[i-1][1]));const L=long[n-1],at=(P,d)=>{let i=1;while(i<n-1&&long[i]<d)i++;const u=cl((d-long[i-1])/(long[i]-long[i-1]||1));return[lp(P[i-1][0],P[i][0],u),lp(P[i-1][1],P[i][1],u)]};
 for(let i=0;i<N;i++){const cle=i===(N>>1),d0=L*i/N+1.3,d1=L*(i+1)/N-1.3,w_=v*(1+(r()-.5)*.34)*(cle?1.3:1),bande=(k0,k1,e0,e1,t)=>{const p=[];for(let j=0;j<=5;j++){const d=lp(d0+e0,d1-e1,j/5),P=at(A,d),Q=at(B_,d);p.push([lp(P[0],Q[0],k0),lp(P[1],Q[1],k0)])}for(let j=5;j>=0;j--){const d=lp(d0+e0,d1-e1,j/5),P=at(A,d),Q=at(B_,d);p.push([lp(P[0],Q[0],k1),lp(P[1],Q[1],k1)])}poly(c,p,TT('temple',t))};bande(0,1,-1.4,-1.4,w_*.28);bande(.03,.97,0,0,w_);bande(.84,.97,0,0,w_*.7);bande(.03,.14,0,0,w_+.16);const k=r();bande(.25+.3*k,.36+.3*k,4+10*r(),6+10*r(),w_*(k>.5?.88:1.12))}};
const col3=(q)=>colS(0,0,q);
const bal3=()=>toile(AC.la,92,2.2,c=>{const T=(v,a)=>K6.T('marbre',v,a),r=rn(19);for(let x=10;x<AC.la;x+=27){const v=.26+.1*r();for(const [z,k] of [[1,0],[-1,.3]]){poly(c,[[x,14],[x+z*3,14],[x+z*7.6,40],[x+z*3,58],[x+z*5,72],[x,72]],T(z>0?v+.28:v-.1))}poly(c,[[x-3,14],[x+3,14],[x+7.6,40],[x-7.6,40]],'rgba(6,7,30,.3)');brise6(c,[[x+3,16],[x+7.4,40],[x+3,58]],T(.86,.85),1.1);poly(c,[[x-7,70],[x+7,70],[x+7,80],[x-7,80]],T(v));poly(c,[[x-7,70],[x+7,70],[x+7,72],[x-7,72]],T(v+.36))}
 GB.teinte(MN,()=>{pierres(c,[0,1,AC.la,15],15,96,()=>.46,71);pierres(c,[0,79,AC.la,13],13,84,()=>.3,73)});c.fillStyle=T(.92);c.fillRect(0,1,AC.la,1.8);c.fillStyle='rgba(5,6,26,.5)';c.fillRect(0,14,AC.la,3)});
const DS={l:1900,p:1800},
 PU={r:172,m:36,h:26};
const dal3=()=>toile(DS.l,DS.p,.95,c=>GB.teinte(MN,()=>{const m=DS.l/2;pierres(c,[0,0,DS.l,DS.p],104,128,(x,y)=>.2+.05*Math.sin(x*.01+y*.007)+.07*Math.max(0,1-y/900),9,{j:3});/* usé en rond autour du puits */const y=DS.p-1100;c.save();c.globalCompositeOperation='screen';const g=c.createRadialGradient(m,y,200,m,y,420);g.addColorStop(0,'rgba(120,140,210,.16)');g.addColorStop(1,'rgba(120,140,210,0)');c.fillStyle=g;c.fillRect(m-440,y-440,880,880);c.restore()}));
const cercle3=(r,h,n=48,a0=0,a1=TAU)=>{const L=[];for(let i=0;i<=n;i++){const a=lp(a0,a1,i/n);L.push(CA.p(Math.cos(a)*r,h,Math.max(CA.z+30,Math.sin(a)*r)))}return L};
function puits3(c,son){if(CA.z>-PU.r-PU.m-60)return;const T=(v,a)=>TT('temple',v,a),{r,m,h}=PU;GB.teinte(MN,()=>{const O_=cercle3(r+m,0),o1=cercle3(r+m,h),i1=cercle3(r,h);/* son ombre au sol */poly(c,cercle3(r+m+34,0),'rgba(4,6,24,.34)');poly(c,cercle3(r+m+14,0),'rgba(4,6,24,.4)');
  /* la face de devant, pierre par pierre */const N=26;for(let i=0;i<N;i++){const a0=Math.PI+Math.PI*i/N,a1=Math.PI+Math.PI*(i+1)/N,q=(a,z)=>CA.p(Math.cos(a)*(r+m),z,Math.max(CA.z+30,Math.sin(a)*(r+m)));const v=.16+.08*((i*7)%5)/5+.14*Math.pow(Math.abs(Math.cos((a0+a1)/2)),2);poly(c,[q(a0,0),q(a1,0),q(a1,h),q(a0,h)],T(v*.35));poly(c,[q(a0+.012,2),q(a1-.012,2),q(a1-.012,h),q(a0+.012,h)],T(v))}
  /* le dessus */poly(c,o1,T(.4));for(let i=0;i<N*2;i++){const a=TAU*i/(N*2),b=a+TAU/(N*2)-.02,q=(a,R)=>CA.p(Math.cos(a)*R,h,Math.max(CA.z+30,Math.sin(a)*R));poly(c,[q(a,r+m-1),q(b,r+m-1),q(b,r+1),q(a,r+1)],T(.36+.1*((i*11)%7)/7+.14*Math.max(0,Math.sin((a+b)/2))))}
  /* dedans */const cle=che(i1);c.save();c.clip(cle);c.fillStyle='#04050f';c.fill(cle);for(let k=0;k<13;k++){const H=h-k*30,v=.3*Math.pow(1-k/13,1.7);poly(c,cercle3(r,H),T(v*.4));poly(c,cercle3(r,H-3),T(v));/* joints montants, au fond */c.strokeStyle=T(v*.35);c.lineWidth=1;c.beginPath();for(let i=0;i<9;i++){const a=.3+(i+(k&1)*.5)*.31;if(a>2.9)continue;const p=CA.p(Math.cos(a)*r,H-3,Math.sin(a)*r),q=CA.p(Math.cos(a)*r,H-30,Math.sin(a)*r);c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1])}c.stroke()}poly(c,cercle3(r,h-390),'#04050f');if(son>0){const g=CA.p(0,h-60,0);LB.da.glow(c,g[0],g[1],r*g[2]*1.3,'255,214,150',.5*son)}c.restore()})}
const CH={h:648,e:62,x:268,l:52,Z:86},
 bois3=(l,h,v,s)=>toile(l,h,1.6,c=>{const {bois6}=mat6(),L=Math.max(l,h),n=Math.ceil(L/180);c.fillStyle='#1b1626';c.fillRect(0,0,l,h);for(let i=0;i<n;i++){const a=L*i/n,d=L/n+.5;l>h?bois6(c,a,0,d,h,v,s+i*5):bois6(c,0,a,l,d,v,s+i*5);if(i){c.fillStyle='rgba(8,6,20,.8)';l>h?c.fillRect(a-1,0,2.4,h):c.fillRect(0,a-1,l,2.4)}}c.globalCompositeOperation='multiply';c.fillStyle='#aaa4cc';c.fillRect(0,0,l,h);c.globalCompositeOperation='screen';c.fillStyle=l>h?lg(c,0,0,0,h,[[0,'rgba(150,172,240,.3)'],[.2,'rgba(90,110,190,.06)'],[1,'rgba(0,0,0,0)']]):lg(c,0,0,l,0,[[0,'rgba(140,164,240,.26)'],[.24,'rgba(90,110,190,.04)'],[1,'rgba(0,0,0,0)']]);c.fillRect(0,0,l,h);c.globalCompositeOperation='source-over'});
function piece3(c,e,A,B_,l,p,sj,v=.16){const n=10;let P=[];for(let i=0;i<=n;i++){const u=i/n,X=lp(A[0],B_[0],u),h=lp(A[1],B_[1],u),Z=lp(A[2],B_[2],u);if(Z-CA.z<40)return;P.push([X,h,Z])}const J=[],K=[];for(const [X,h,Z] of P){J.push(CA.p(X+sj*l/2,h,Z));K.push(CA.p(X+sj*l/2,h,Z+p))}poly(c,[...J,...K.reverse()],v>.09?'#1c1729':'#14111f');
 for(let i=0;i<n;i++){const a=CA.p(...P[i]),b=CA.p(...P[i+1]),la=l*a[2],q=e.height/n;c.save();c.transform((b[2]+a[2])/2*l/e.width,0,(a[0]-b[0])/q,(a[1]-b[1])/q,b[0]-l*(b[2]+a[2])/4,b[1]);c.drawImage(e,0,e.height-(i+1)*q,e.width,q,0,0,e.width,q*1.04);c.restore()}}
function charpente(c,Q,av){const {h,e,x,l,Z}=CH,z=av?-Z:Z;if(z-CA.z<60)return;const W=1120;
 for(const d of [-1,1])piece3(c,Q.jb,[d*(x+26),0,z+(av?-70:70)],[d*x,h+4,z],l,av?46:40,-d,av?.1:.07);
 /* le sommier : son dessous, puis sa face */const a=CA.p(-W,h,z),b=CA.p(W,h,z),p=CA.p(-W,h,z+44),q=CA.p(W,h,z+44);poly(c,[a,b,q,p],av?'#171227':'#120f22');const t=CA.p(-W,h+e,z);c.drawImage(Q.sm,t[0],t[1],2*W*t[2],e*t[2]);
 /* les liens en écharpe */for(const d of [-1,1])piece3(c,Q.ec,[d*(x+3),h-196,z-4],[d*(x-168),h+8,z-4],34,26,-d,.09);
 /* ferrures : étriers sur les jambes, chevilles */for(const d of [-1,1]){const o=CA.p(d*x,h+e,z-3);c.drawImage(Q.fe,o[0]-34*o[2],o[1]-6*o[2],68*o[2],84*o[2])}
 if(av){/* le palier : l'axe du joug y tourne */const o=CA.p(0,h+e,z-6);c.drawImage(Q.pa,o[0]-46*o[2],o[1]-14*o[2],92*o[2],92*o[2])}}
const fer3=()=>toile(68,84,2.4,c=>{const {fer6,clou6}=mat6();fer6(c,'M6 2L62 2L62 70L46 70L46 80L22 80L22 70L6 70Z',[6,2,56,78],.42,4);for(const [x,y] of [[15,14],[53,14],[15,58],[53,58]])clou6(c,x,y,3.6,.5,x+y);c.globalCompositeOperation='source-atop';c.fillStyle='rgba(38,50,120,.3)';c.fillRect(0,0,68,84)});
const palier3=()=>toile(92,92,2.4,c=>{const {fer6,clou6}=mat6();c.fillStyle='#2a2f4c';c.fillRect(9,23,74,60);fer6(c,'M8 22L84 22L84 84L8 84Z',[8,22,76,62],.4,9);for(const [x,y] of [[17,31],[75,31],[17,75],[75,75]])clou6(c,x,y,4,.5,x*y);/* le bout de l'axe : un bossage forgé à huit pans, sa clavette */{const X=46,Y=54,p=(r,i)=>[X+r*Math.cos((i+.5)*TAU/8),Y+r*Math.sin((i+.5)*TAU/8)];c.fillStyle='rgba(4,5,18,.55)';c.beginPath();c.ellipse(X-2,Y+5,24,22,0,0,TAU);c.fill();for(const [R0,R1,b] of [[22,15,0],[15,13,-.12]])for(let i=0;i<8;i++){const n=(i+1)*TAU/8,l=.34+b+.3*Math.cos(n+.9);poly(c,[p(R0,i),p(R0,i+1),p(R1,i+1),p(R1,i)],K6.T('fer',Math.max(.08,l)))}poly(c,[0,1,2,3,4,5,6,7].map(i=>p(13,i)),lg(c,X-12,Y+12,X+12,Y-12,[[0,K6.T('fer',.2)],[1,K6.T('fer',.52)]]));poly(c,[[X-9,Y-2.5],[X+9,Y-4.5],[X+9,Y+1.5],[X-9,Y+3.5]],K6.T('fer',.08));poly(c,[[X-9,Y-3.5],[X+9,Y-5.5],[X+9,Y-3.500],[X-9,Y-1.5]],K6.T('fer',.72))}c.globalCompositeOperation='source-atop';c.fillStyle='rgba(38,50,120,.26)';c.fillRect(0,0,92,92)});
function sol(c,e,o){const pz=c.getTransform().a||1,d=1/pz,H=CA.h-o.h;if(H<=1)return;const y0=Math.max(CA.vy+H*F/Math.max(1,(o.Z1==null?1e9:o.Z1)-CA.z),o.y0||-9),q=e.width/e.l;for(let y=Math.max(y0,CA.vy+.6);y<541;y+=d){const s=(y+d/2-CA.vy)/H,s2=(y+d*1.5-CA.vy)/H,Z=CA.z+F/s,Z2=CA.z+F/s2,u=e.h-(Z-o.Z);if(u<0)continue;if(u>e.h)break;const n=Math.max(.8,(Z-Z2)*q);c.drawImage(e,0,Math.max(0,Math.min(e.height-n,u*q-n/2)),e.width,n,CA.vx+(o.X-e.l/2-CA.x)*s,y,e.l*s,d*1.3)}}
const S3=[[1,-250,620,1.92,24],[6,254,640,1.92,29],[2,-184,860,2.1,-14],[5,190,880,2.1,-18],[3,-68,1080,2.3,-32],[4,78,1050,2.25,-28]],
 COUP=2.1,
 VON=350;
const coup=(t,f=1)=>{let a=.15*Math.sin(t*2.55-5.36+Math.PI)*es(t,-1.2,.6);return a*f};
RECETTES.p3={m:[0,1,2,3,4,5,6,7].map(k=>()=>mur3(k/7,0)),f:()=>mur3(0,1),c:()=>col3(4),b:()=>bal3(),s:()=>dal3(),jb:()=>bois3(52,652,.3,5),sm:()=>bois3(2240,62,.34,9),ec:()=>bois3(34,262,.32,3),fe:()=>fer3(),pa:()=>palier3(),jg:()=>bois3(150,52,.36,6)};
function plan3(c,t){const Q=cuit('p3');CL7.init();
 const e=lp(sm(w(t,.2,8.5)),so(w(t,.6,8.4)),.4),k=1.32,son=t>COUP?Math.exp(-(t-COUP)*1.5):0,rep=es(t,COUP+.3,7);
 const V={x:lp(170,0,so(w(t,0,6.4))),z:lp(-1370,640,.94*e+.06*w(t,0,8.6)),h:lp(232,186,so(w(t,1,5)))+16*so(w(t,5.5,8.4)),vx:480,vy:lp(344,246,so(w(t,1.2,7)))};
 /* dehors */cam({x:V.x/UT,z:V.z/UT,h:128+V.h/UT,vx:V.vx,vy:V.vy});ciel(c,{lx:560,z:1.18});
 /* le jour qui vient avec elle : une bande chaude à l'horizon */{const y=CA.vy;c.save();c.globalCompositeOperation='screen';c.fillStyle=lg(c,0,y-190,0,y+60,[[0,'rgba(255,170,110,0)'],[.78,`rgba(255,176,120,${.1+.42*rep})`],[1,'rgba(255,170,130,0)']]);c.fillRect(X0,y-190,LA,250);c.restore()}
 const L=[],ro=(t-COUP)*VON;for(const [n,x,z,k,bas] of S3){const q=t-COUP-Math.hypot(x,z)/VON;L.push([z,()=>beffroi(c,n,x,146-bas-108*k,z,t,k,q)])}
 RONDE.r=ro;scene(c,t,L,{h:0,lx:560,ronde:ro,Zm:300});
 if(rep>0){c.save();c.globalCompositeOperation='soft-light';c.fillStyle=lg(c,0,CA.vy-60,0,540,[[0,'rgba(255,200,150,0)'],[.16,`rgba(255,200,150,${.5*rep})`],[1,`rgba(255,180,140,${.1*rep})`]]);c.fillRect(X0,CA.vy-60,LA,700);c.restore()}
 /* dedans */cam({x:V.x,z:V.z,h:V.h,vx:V.vx,vy:V.vy});const S=(e,h,Z,o)=>pose(c,e,0,h,Z,e.l,e.h,o);
 if(CA.z<AC.Z+AC.ep+60)S(Q.b,0,AC.Z+AC.ep+70);sol(c,Q.s,{X:0,Z:-1100,h:0,Z1:AC.Z+AC.ep+50});
 {const n=CA.z>-700?26:10;for(let i=n-1;i>=0;i--)S(Q.m[i*8/n|0],0,AC.Z+AC.ep*(i+.5)/n)};S(Q.f,0,AC.Z);for(const x of [-3.5,-2.5,-1.5,-.5,.5,1.5,2.5,3.5]){const [X,Y,s]=CA.p(x*AC.pas,0,AC.Z-30);if(s>0&&AC.Z-30-CA.z>10){poly(c,[CA.p(x*AC.pas-44,0,AC.Z-30),CA.p(x*AC.pas+44,0,AC.Z-30),CA.p(x*AC.pas*1.1+64,0,Math.max(CA.z+60,AC.Z-330)),CA.p(x*AC.pas*1.1-64,0,Math.max(CA.z+60,AC.Z-330))],lg(c,0,Y,0,CA.p(0,0,Math.max(CA.z+60,AC.Z-330))[1]+.1,[[0,'rgba(4,6,24,.6)'],[1,'rgba(4,6,24,0)']]));c.drawImage(Q.c,X-85*s,Y-460*s,170*s,470*s)}}
 /* la lune entre par les arches et se couche sur les dalles */if(CA.z<AC.Z-60){c.save();c.globalCompositeOperation='screen';for(const i of [-2,-1,0,1,2])for(const [u,al] of [[1,.5],[.8,.5]]){const a=CA.p(i*AC.pas-AC.w*u,0,AC.Z-4),b=CA.p(i*AC.pas+AC.w*u,0,AC.Z-4),z=Math.max(CA.z+90,-420),g=CA.p(i*AC.pas*1.25+AC.w*1.5*u,0,z),f=CA.p(i*AC.pas*1.25-AC.w*1.5*u,0,z);poly(c,[a,b,g,f],lg(c,0,a[1],0,g[1],[[0,`rgba(150,172,240,${(.34+.16*rep)*al})`],[1,'rgba(130,152,226,0)']]))}c.restore()}
 const a=coup(t),b=-Math.sin((t-.28)*2.55-5.36+Math.PI)*.9*es(t,-1.2,.6);
 /* l'ombre qu'elle jette vers nous, sur les dalles : elle balance avec elle */if(CA.z<-520){const n=7;for(let i=0;i<n;i++){const L=[];for(let j=0;j<=28;j++){const z=j/28*TAU,r=1-i*.08;L.push(CA.p(-a*420+Math.cos(z)*210*r,0,Math.max(CA.z+60,-395+Math.sin(z)*150*r)))}poly(c,L,'rgba(4,6,24,.075)')}}
 puits3(c,son);charpente(c,Q,0);
 /* elle : pendue à son joug, entre les deux sommiers */const [bx,by,bs]=CA.p(0,330,0),[jx,jy]=CA.p(0,CH.h+6,0);if(CA.z<-70&&by>-90){
  /* son halo quand elle sonne : la lumière sort de sa bouche */if(son>.01)LB.da.glow(c,bx,by,360*bs*k*.7,'255,224,160',.5*son);
  c.save();c.translate(jx,jy);c.rotate(a);c.translate(-jx,-jy);const s=bs;/* le joug et ses brides de fer, d'une pièce avec elle */const yj=by-k*bs*(214*.985+18);c.fillStyle='#171227';c.fillRect(jx-9*s,yj-80*s,18*s,40*s);c.drawImage(Q.jg,jx-75*s,yj-46*s,150*s,46*s);
  c.translate(jx,by-k*bs*214*.985);c.scale(bs*k,bs*k);CL7.dessin(c,Math.max(-1,Math.min(1,b)),son,{o:.85,f:.34+.5*son,lune:1});brides7(c,-18-52/k,-18);c.restore()}
 charpente(c,Q,1);poudre(c,t,son);vign(c,.5)}
const RONDE={r:-1};
function poudre(c,t,son){const r=rn(303);for(let i=0;i<54;i++){const a=r()*TAU,q=60+r()*620,u=r(),h=r()*420,T=Math.max(0,t-COUP),R=q+150*(1-Math.exp(-T*1.4))*(1-q/800),Z=Math.sin(a)*R*1.1-150,X=Math.cos(a)*R+Math.sin(t*.4+i)*12,[x,y,s]=CA.p(X,h+Math.sin(t*.5+i*2)*14,Z);if(Z-CA.z<40||s>12)continue;c.globalAlpha=(.16+.5*u)*(.7+.3*Math.sin(t*2+i))*(1+son);c.fillStyle=i%3?'#dfe8ff':'#ffe7b8';c.beginPath();c.arc(x,y,Math.min(3.4,(.5+u)*s),0,TAU);c.fill()}c.globalAlpha=1}
const BF={l:96,h:236,y:14,sol:-88,nais:-113,cle:-127.5,w:11.6,cor:-133},
 TOIT={1:['#1c1220','#3c2027','#66332f','#944b38','#c17a55','#f0c9a4'],2:['#0f1c2c','#183a46','#236461','#3f9486','#7fc7b0','#dff6e6'],3:['#141a20','#26341f','#42532c','#667a3c','#9bab62','#e3e8b8'],4:['#121a34','#22325a','#3a5486','#6286b4','#a5c6e2','#f2fbff'],5:['#15161f','#2a2b36','#45464f','#6c6d74','#a3a2a4','#ece9e4'],6:['#171029','#2a1d4a','#46307a','#6c4fa8','#a487d6','#ecdcff']};
const arcB=(w,y0,o=0)=>{const p=new Path2D(),W=w+o;p.moveTo(-W,y0);p.lineTo(-W,BF.nais);p.bezierCurveTo(-W,BF.nais-8-o*.4,-W*.52,BF.cle+3-o,0,BF.cle-1.5-o);p.bezierCurveTo(W*.52,BF.cle+3-o,W,BF.nais-8-o*.4,W,BF.nais);p.lineTo(W,y0);p.closePath();return p};
const tete6=n=>{const h=(n%3)*5,tip=-178-h,C6_=TOIT[n],Sn=Math.sin,Cs=Math.cos,tint=(q)=>LB.vol.css(LB.vol.ramp(C6_,q)),lum=a=>.24+.06*Cs(a)+.12*Sn(a)+.34*Math.pow(Math.max(0,(Math.abs(Sn(a))-.62)/.38),1.8)*(Sn(a)>0?1:.7),
 tamb=(c,r,y0,y1,hh,sw,sd,k=1,am=1)=>{const R=(r(y0)+r(y1))/2,A=Math.PI/2*.998;pierres(c,[-A*R,y1,2*A*R,y0-y1],hh,sw,x=>lum(x/R)*k,sd,{m:(x,y)=>{const a=x/R;return[r(y)*Sn(a),y+am*Cs(a)*1.6]},j:.22})},
 bandeau=(c,y,r,e,k=1)=>{for(const [o,q,z] of [[0,.45,1],[.22,1,.6],[.42,1.6,.3]]){for(let i=0;i<20;i++){const a=-Math.PI/2+Math.PI*i/20,b=a+Math.PI/20+.02;c.strokeStyle=TT('temple',Math.min(.86,lum((a+b)/2)*1.35*q*k));c.lineWidth=e*z;c.beginPath();c.moveTo(r*Sn(a),y+Cs(a)*1.6+e*(.36-o));c.lineTo(r*Sn(b),y+Cs(b)*1.6+e*(.36-o));c.stroke()}}};
 const av=toile(BF.l,BF.h,5,c=>{c.translate(BF.l/2,BF.h-BF.y);GB.teinte(MN,()=>{const r=rn(n*97+5);
  /* le fût, l'encorbellement et ses corbeaux */tamb(c,y=>15+(y+80)/90*3.4,12,-76,6,10,n*31+2);for(let i=0;i<9;i++){const a=-1.3+i*2.6/8,x=q=>q*Sn(a),l=1.9*Cs(a)+.5;poly(c,[[x(15)-l,-73],[x(20.5)-l,-82],[x(20.5)+l,-82],[x(15)+l,-73]],TT('temple',lum(a)*1.15));poly(c,[[x(15)-l,-73],[x(20.5)-l,-82],[x(20.5)-l*.2,-82],[x(15)-l*.2,-73]],TT('temple',lum(a)*.6))}
  c.fillStyle='rgba(5,7,26,.4)';c.fillRect(-15.5,-76,31,4);tamb(c,y=>21,-80,-88,4,8,n*31+7,1.12);bandeau(c,-88.5,21.6,2.2);
  /* le beffroi : quatre piliers, la grande baie de face, deux baies fuyantes de côté */c.save();const mu=new Path2D();mu.rect(-30,-134,60,48);mu.addPath(arcB(BF.w,BF.sol+2));for(const z of [-1,1]){mu.moveTo(z*15.6,BF.sol+2);mu.lineTo(z*15.6,-114);mu.quadraticCurveTo(z*16.4,-121,z*17.1,-122);mu.quadraticCurveTo(z*17.9,-120,z*18,-114);mu.lineTo(z*18,BF.sol+2);mu.closePath()}c.clip(mu,'evenodd');tamb(c,y=>18.7,-88,-133,4.6,6.4,n*31+13,1.05,.6);c.restore();
  /* l'arc : voussoirs, puis l'arête claire du dedans */{const N=13,P=(k,o)=>{const u=k*2-1,W=BF.w+o,a=Math.min(1,Math.abs(u)*1.02);/* piédroits puis cintre */const t=Math.PI/2*(1-a);return[Math.sign(u)*W*Math.pow(Cs(t),.9),lp(BF.nais,BF.cle-1.5-o*.9,Math.pow(Sn(t),1.1))]};for(let i=0;i<N;i++){const k0=(i+.06)/N,k1=(i+.94)/N,k=(k0+k1)/2,v=(.36+.1*r())*(k>.5?1.35:.86);poly(c,[P(k0-.01,.1),P(k,.1),P(k1+.01,.1),P(k1+.01,3.6),P(k,3.7),P(k0-.01,3.6)],TT('temple',v*.35));poly(c,[P(k0,.4),P(k,.4),P(k1,.4),P(k1,3.2),P(k,3.3),P(k0,3.2)],TT('temple',v));poly(c,[P(k0,2.6),P(k,2.7),P(k1,2.6),P(k1,3.2),P(k,3.3),P(k0,3.2)],TT('temple',v+.16))}}
  for(const z of [-1,1]){c.fillStyle=TT('temple',z>0?.62:.36);c.fillRect(z*BF.w+(z>0?0:-1.2),BF.nais,1.2,BF.sol-BF.nais+1);c.fillStyle=TT('temple',z>0?.7:.44);c.fillRect(z*(BF.w+1.6)-2.2,BF.nais-1,4.4,1.8)}
  /* la corniche, son ombre */c.fillStyle='rgba(5,7,26,.46)';c.fillRect(-18.6,-131,37.2,3.4);bandeau(c,-132.4,20.4,2.6,1.1);
  /* appui de la baie : une balustrade basse */for(let x=-9.4;x<10;x+=3.1){c.fillStyle=TT('temple',.3+.012*x);c.fillRect(x-.55,-95,1.1,7);c.fillStyle=TT('temple',.52);c.fillRect(x+.2,-95,.35,7)}c.fillStyle=TT('temple',.4);c.fillRect(-BF.w,-96.4,BF.w*2,1.9);c.fillStyle=TT('temple',.68);c.fillRect(-BF.w,-96.4,BF.w*2,.5)});
  /* le toit : des ardoises posées rang par rang, chacune mord sur celle du dessous ; la lune sur la droite */const re=u=>23.4*Math.pow(1-u,1.28)+.5,Y=u=>lp(-133.6,tip,u),r=rn(n*53+9),NR=17;c.fillStyle=tint(.02);c.beginPath();c.ellipse(0,-132.6,23.4,2.9,0,0,TAU);c.fill();
  for(let j=0;j<NR;j++){const u0=j/NR,u1=Math.min(1,(j+1.35)/NR),R=re(u0),nb=Math.max(4,Math.round(R*Math.PI/4.1));for(let i=-1;i<nb;i++){const a0=-Math.PI/2+Math.PI*cl((i+(j&1)*.5)/nb),a1=-Math.PI/2+Math.PI*cl((i+1+(j&1)*.5)/nb);if(a1-a0<.02)continue;const m=(a0+a1)/2,manque=n===5&&r()>.9,v=.3+.1*Cs(m)+.16*Sn(m)+.44*Math.pow(Math.max(0,(Sn(m)-.45)/.55),1.6)+(r()-.5)*.13-(manque?.26:0),p=(a,u,d)=>[re(u)*Sn(a),Y(u)+Cs(a)*2.7*(1-u)+d],q=(r()-.5)*.5;
    poly(c,[p(a0,u0,.7),p(m,u0,1.1),p(a1,u0,.7),p(a1,u1,0),p(a0,u1,0)],tint(v*.34));poly(c,[p(a0+.012,u0,q),p(m,u0,.5+q),p(a1-.012,u0,q),p(a1-.012,u1,0),p(a0+.012,u1,0)],tint(v));poly(c,[p(a0+.012,u0,q),p(m,u0,.5+q),p(a1-.012,u0,q),p(a1-.012,u0,q-.6),p(m,u0,q-.1),p(a0+.012,u0,q-.6)],tint(v+.17))}}
  c.save();c.strokeStyle=tint(.98);c.lineCap='round';c.lineWidth=.8;c.beginPath();for(let i=0;i<=14;i++){const u=i/14;c[i?'lineTo':'moveTo'](re(u)-.35,Y(u))}c.stroke();c.restore();
  /* le poinçon */c.fillStyle='#141a30';c.fillRect(-.7,tip-15,1.4,17);c.fillStyle='#8fa0cf';c.fillRect(.2,tip-15,.5,17);for(const [y,q,k] of [[tip+1,2.2,.4],[tip-15,1.5,.7]]){c.fillStyle='#6b4d20';c.beginPath();c.arc(0,y,q,0,TAU);c.fill();c.fillStyle='#e2bd66';c.beginPath();c.arc(.35*q,y-.35*q,q*.5,0,TAU);c.fill()}
  /* ce que chaque chapitre y a laissé */const bou=(x,y,a,b,col)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,0,0,TAU);c.fill()};
  if(n===1){/* la braise a noirci le bord du toit et couve encore dessous */for(let i=0;i<9;i++){const x=-19+i*4.7+r()*2;c.fillStyle='rgba(16,8,14,.5)';c.beginPath();c.moveTo(x-2.6,-131.5);c.quadraticCurveTo(x-.5,-139-r()*7,x+2.6,-131.5);c.fill()}for(let i=0;i<7;i++)bou(-17+i*5.6+r()*2,-131.2+r(),.75,.4,i%2?'#ffb45e':'#f0762c')}
  if(n===2){/* le vert-de-gris coule, des algues pendent à la galerie */for(let i=0;i<13;i++){const x=-19+i*3.2+r()*1.5,l=5+r()*13;c.strokeStyle=i%3?'#2f6f62':'#4f9c83';c.lineWidth=.9+r()*.7;c.beginPath();c.moveTo(x,-81);c.quadraticCurveTo(x+1.6,-81+l*.5,x-.6,-81+l);c.stroke()}}
  if(n===3){/* mousse sur les pierres, lierre qui tombe */for(let i=0;i<60;i++){const x=(r()-.5)*42,y=-88+r()*r()*10;bou(x,y,.4+r()*.7,.3+r()*.4,['#2c3d22','#47602e','#6d863f'][(r()*3)|0])}lierre3(c,r)}
  if(n===4){/* la neige tient au toit et à la galerie ; des glaçons au bord */c.fillStyle='#c9dcf2';c.beginPath();c.moveTo(-22.6,-133);c.quadraticCurveTo(-17,-146,-10,-146);c.quadraticCurveTo(-8,-139,-3,-141);c.quadraticCurveTo(1,-150,7,-149);c.quadraticCurveTo(13,-148,22.6,-133);c.quadraticCurveTo(0,-126.5,-22.6,-133);c.fill();c.fillStyle='#f6fbff';c.beginPath();c.moveTo(2,-141);c.quadraticCurveTo(4,-148.500,7,-148.500);c.quadraticCurveTo(13,-147,22,-133.500);c.quadraticCurveTo(14,-135,2,-141);c.fill();c.fillStyle='rgba(84,116,176,.5)';c.beginPath();c.moveTo(-22.6,-133);c.quadraticCurveTo(-12,-137.5,0,-136);c.quadraticCurveTo(12,-137,22.6,-133);c.quadraticCurveTo(0,-126.5,-22.6,-133);c.fill();c.fillStyle='rgba(240,248,255,.75)';for(const [x,y,l] of [[-14,-142,5],[-6,-142,3],[8,-145,6]]){c.beginPath();c.ellipse(x,y,l*.5,.8,-.5,0,TAU);c.fill()}for(let i=0;i<11;i++){const x=-20+i*4,l=2.5+r()*6;poly(c,[[x-.9,-131.4],[x+.9,-131.4],[x,-131.4+l]],i%2?'#dff0ff':'#9fc0e2')}c.fillStyle='#e6f1fd';c.beginPath();c.moveTo(-22,-88);c.quadraticCurveTo(-12,-92.500,0,-90);c.quadraticCurveTo(12,-92.500,22,-88);c.quadraticCurveTo(0,-84.500,-22,-88);c.fill()}
  if(n===5){/* la cendre s'est couchée sur chaque rebord */for(const [y,w_,e] of [[-88.6,21,1.5],[-133,22.6,1.7]]){c.fillStyle='#8f8e95';c.beginPath();c.ellipse(0,y,w_,e,0,0,TAU);c.fill();c.fillStyle='#cfccca';c.beginPath();c.ellipse(4,y-.5,w_*.72,e*.55,0,0,TAU);c.fill()}}
  if(n===6){/* quelques ardoises plus pâles : ce qui dort dessous luit encore au travers */for(const [x,y] of [[6,-150],[9.4,-145],[3,-157],[-7,-141]]){const g=c.createRadialGradient(x,y,0,x,y,5);g.addColorStop(0,'rgba(206,176,255,.5)');g.addColorStop(1,'rgba(160,120,240,0)');c.save();c.globalCompositeOperation='screen';c.fillStyle=g;c.fillRect(x-5,y-5,10,10);c.restore()}}
  /* le pied se perd dans les nuages */c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,0,-60,0,12,[[0,'rgba(96,112,168,0)'],[1,'rgba(96,112,168,.55)']]);c.fillRect(-48,-60,96,76);c.globalCompositeOperation='destination-out';c.fillStyle=lg(c,0,-74,0,-48,[[0,'rgba(0,0,0,0)'],[1,'#000']]);c.fillRect(-48,-74,96,90)});
 /* derrière : le mur du fond, la charpente */const ar=toile(BF.l,BF.h,5,c=>{c.translate(BF.l/2,BF.h-BF.y);c.fillStyle='#0b0f26';c.fillRect(-18.4,-131,36.8,45);GB.teinte(MN,()=>{c.save();c.beginPath();c.rect(-18.4,-131,36.8,45);c.clip();pierres(c,[-19,-131,38,45],5,8,(x,y)=>.13-.05*Math.abs(x)/19,n*7+3);const p=arcB(5,-92);c.restore()});const {bois6}=mat6();bois6(c,-18.4,-127.4,36.8,4,.36,n);c.fillStyle='rgba(5,7,26,.5)';c.fillRect(-18.4,-123.6,36.8,1.4)});
 return{av,ar,sp:LB.cloches.sprite({grp:n,g:null},{on:true,nue:true,k:1.6})}};
const feui3=(c,x,y,s,a,v)=>{const T=['#1f2f1c','#31462a','#4a6732','#6b8a40','#93ad58'],P=[[0,1.05],[.42,.62],[1.02,.66],[.74,.16],[.98,-.38],[.4,-.32],[0,-.62],[-.4,-.32],[-.98,-.38],[-.74,.16],[-1.02,.66],[-.42,.62]];c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);const f=(Q,k)=>{c.fillStyle=k;c.beginPath();Q.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()};f(P.map(p=>[p[0]*1.1,p[1]*1.1]),T[Math.max(0,v-2)]);f(P,T[v]);/* la moitié à l'ombre, la nervure */f([[0,1.05],[-.42,.62],[-1.02,.66],[-.74,.16],[-.98,-.38],[-.4,-.32],[0,-.62]],T[v-1]);c.strokeStyle=T[Math.min(4,v+1)];c.lineWidth=.1;c.beginPath();c.moveTo(0,-.6);c.lineTo(0,.8);c.moveTo(0,-.2);c.lineTo(.7,.42);c.moveTo(0,-.2);c.lineTo(-.7,.42);c.stroke();c.restore()};
function lierre3(c,r){const F_=[],tige=(x,y,l,d,e)=>{const n=Math.ceil(l/1.7),P=[];let a=Math.PI/2+d;for(let i=0;i<=n;i++){P.push([x,y]);a+=(r()-.5)*.55+(Math.PI/2-a)*.16;x+=Math.cos(a)*1.7;y+=Math.sin(a)*1.7}
  for(const [k,w,o] of [['rgba(8,10,30,.4)',.9,.9],['#2a2a1c',.55,0],['#5c5a34',.2,-.1]]){c.strokeStyle=k;c.lineWidth=w*e;c.lineCap='round';c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0]-o,p[1]+o):c.moveTo(p[0]-o,p[1]+o));c.stroke()}
  P.forEach((p,i)=>{if(r()<.16)return;const u=i/n,g=i&1?1:-1,s=(1.75-.95*u)*(.7+.6*r())*e;F_.push([p[0]+g*(.5+r())*e,p[1]+(r()-.5),s,-g*(.35+.7*r())+(r()-.5)*.5,1+Math.min(3,(r()*2.2+(p[0]>0?.9:.1))|0)])});return P};
 for(const [x,l,e] of [[-19,19,1],[-15.5,8,.85],[-11.5,27,1.1],[-6.5,11,.9],[-3,18,1],[2.5,7,.8],[6,24,1.1],[10.4,12,.9],[14.6,30,1.05],[18.6,14,1]]){const P=tige(x+r()*1.6,-87.4,l*(.85+.3*r()),(r()-.5)*.9,e);if(l>17){const q=P[P.length*.4|0];tige(q[0],q[1],l*.4,(x>0?-1:1)*.9,e*.8)}}
 /* sur la corniche, il est plus serré */for(let i=0;i<34;i++){const x=(i/33-.5)*43+(r()-.5)*2;F_.push([x,-88.4+(r()-.5)*3.2,1.1+r()*1.1,(r()-.5)*2.4,1+Math.min(3,(r()*2.3+(x>0?.8:0))|0)])}
 c.fillStyle='rgba(8,10,30,.34)';for(const [x,y,s] of F_){c.beginPath();c.ellipse(x-.9,y+1,s*.95,s*.8,0,0,TAU);c.fill()}for(const q of F_)feui3(c,...q)}
function beffroi(c,n,X,h,Z,t,k,q,et=0,qui){if(Z-CA.z<30)return;const I=(B.tt||(B.tt={}))[n]||(B.tt[n]=tete6(n)),[x,y,s0]=CA.p(X,h,Z),s=s0*k,L=es(q,0,.45)*(1-et),v=Math.exp(-Math.max(0,q-.2)*.42),a=q>0?.34*L*v*Math.sin(q*3.3):.025*Math.sin(t*.9+n),re=q>0?-.5*L*v*Math.sin((q-.24)*3.3):0,co=COL(n);
 if(x+60*s<X0||x-60*s>X1)return;const D_=e=>c.drawImage(e,x-BF.l/2*s,y-(BF.h-BF.y)*s,BF.l*s,BF.h*s);D_(I.ar);c.save();c.translate(x,y);c.scale(s,s);
 if(L>0){c.save();c.beginPath();c.rect(-18.2,-131,36.4,44);c.clip();c.globalCompositeOperation='screen';const g=c.createRadialGradient(0,-104,1,0,-104,27);g.addColorStop(0,`rgba(${co},${.95*L})`);g.addColorStop(.45,`rgba(${co},${.6*L})`);g.addColorStop(1,`rgba(${co},${.16*L})`);c.fillStyle=g;c.fillRect(-13.4,-131,26.8,45);c.globalAlpha=.34;c.fillRect(-19,-131,5.6,45);c.fillRect(13.4,-131,5.6,45);c.restore()}
 /* sa poutre, son étrier : elle pend à quelque chose */{const P=B.po6||(B.po6=toile(30,8,9,c=>{const {bois6}=mat6();bois6(c,1,1,28,4.2,.46,5);c.fillStyle='rgba(6,8,30,.55)';c.fillRect(1,4.6,28,1.2)}));c.save();c.beginPath();c.rect(-13.6,-131,27.2,20);c.clip();c.drawImage(P,-15,-125.6,30,8);c.restore()}
 LB.cloches.pose(c,I.sp,0,-120.2,.212,a,re);for(const [x,l,v] of [[-1.5,3,.08],[-1.1,1.1,.3],[0,1.1,.55]]){c.fillStyle=K6.T('fer',v);c.fillRect(x,-125.4,l,6)}if(L<1){c.save();c.beginPath();c.rect(-18.2,-131,36.4,44);c.clip();c.fillStyle=`rgba(10,14,40,${.36*(1-L)})`;c.fillRect(-19,-131,38,45);c.restore()}
 c.restore();/* qui veille se tient dans la baie, derrière la balustrade */if(qui)qui(x,y,s);D_(I.av);HB.fanion(c,{},x,y,s,n,'done');
 if(L>0){LB.da.glow(c,x,y-104*s,(44+60*v*L)*s,co,(.3+.34*v)*L);}}
tourN=(c,n,X,h,Z,t,k=1,lum=1)=>beffroi(c,n,X,h,Z,t,k,lum>0?60+t:-1);
const PT={w:150,H:378,ep:120,se:78,lb:330,pi:252,gab:760,q:1.7},
 OG4=(m,h,x0=0,y0=0)=>{const X=x0,Y=y0,W=PT.w+m,p=[[X-W,Y],[X-W,Y-(214+h*.2)]];for(let i=1;i<40;i++){const u=Math.pow(i/40,1.9);p.push([X-W*Math.pow(1-u,.62),Y-(214+h*.2)-(164+h*.8)*Math.pow(u,.8)])}p.push([X,Y-PT.H-h]);for(let i=39;i>0;i--){const u=Math.pow(i/40,1.9);p.push([X+W*Math.pow(1-u,.62),Y-(214+h*.2)-(164+h*.8)*Math.pow(u,.8)])}p.push([X+W,Y-(214+h*.2)],[X+W,Y]);return p};
const che=p=>{const q=new Path2D();p.forEach((a,i)=>q[i?'lineTo':'moveTo'](a[0],a[1]));q.closePath();return q};
let V6=null;
function vantail(){V6=V6||LB.vol.matieres6(K6);const e=toile(300,PT.H+4,2,c=>{c.translate(-505,-26+4);const F_={},base=c.restore.bind(c),sv=c.save.bind(c);let n=0;c.save=()=>{n++;sv()};c.restore=()=>{base();if(--n===0)throw F_};try{V6.vantaux6(c,che(OG4(0,0,655,404)),655,150)}catch(x){if(x!==F_)throw x}delete c.save;delete c.restore});return e}
const boudin4=(c,ar,q,h,l,v,r='temple')=>{c.lineJoin='round';for(const [z,k,o] of [[1,.42,0],[.8,.74,-.04],[.56,1,-.1],[.3,1.34,-.16],[.12,1.7,-.2]]){c.lineWidth=l*z;c.strokeStyle=TT(r,Math.min(.97,v*k));c.stroke(ar(q+l*o,h+l*o*.75))}};
const voussoirs=(c,m,y0,a,b,ha,hb,v,sd)=>{const A=OG4(a,ha,m,y0),B_=OG4(b,hb,m,y0),n=A.length,r=rn(sd),long=[0];for(let i=1;i<n;i++)long.push(long[i-1]+Math.hypot(B_[i][0]-B_[i-1][0],B_[i][1]-B_[i-1][1]));const L=long[n-1],at=(P,d)=>{let i=1;while(i<n-1&&long[i]<d)i++;const u=cl((d-long[i-1])/(long[i]-long[i-1]||1));return[lp(P[i-1][0],P[i][0],u),lp(P[i-1][1],P[i][1],u)]};const N=23;
 for(let i=0;i<N;i++){const cle=i===(N>>1),d0=L*i/N+1.6,d1=L*(i+1)/N-1.6,w_=v*(1+(r()-.5)*.34)*(cle?1.3:1)*(.84+.34*cl((at(B_,(d0+d1)/2)[0]-m)/260+.5)),bande=(k0,k1,e0,e1,t)=>{const p=[];for(let j=0;j<=5;j++){const d=lp(d0+e0,d1-e1,j/5),P=at(A,d),Q=at(B_,d);p.push([lp(P[0],Q[0],k0),lp(P[1],Q[1],k0)])}for(let j=5;j>=0;j--){const d=lp(d0+e0,d1-e1,j/5),P=at(A,d),Q=at(B_,d);p.push([lp(P[0],Q[0],k1),lp(P[1],Q[1],k1)])}poly(c,p,TT('temple',t))};
  bande(0,1,-1.7,-1.7,w_*.28);bande(.03,.97,0,0,w_);bande(.85,.97,0,0,w_+.15);bande(.03,.13,0,0,w_*.62);const k=r();bande(.25+.3*k,.36+.3*k,4+14*r(),6+14*r(),w_*(k>.5?.88:1.12))}};
const porche=(k)=>toile(PT.lb*2+120,PT.gab+90,PT.q,c=>GB.teinte(MN,()=>{const m=PT.lb+60,Y=h=>PT.gab+60-h,ar=(a,b)=>che(OG4(a,b,m,Y(PT.se)));
 if(k>=0){/* tranche : l'anneau de l'ébrasement seulement ; trois boudins et leurs gorges, le même arc partout */const p=new Path2D(),a=lp(26,0,k),b=lp(18,0,k);p.addPath(ar(40,26));p.addPath(ar(a,b));c.clip(p,'evenodd');const o=.5+.5*Math.cos(k*Math.PI*6),v=lp(.36,.1,k)*(.62+.75*o);c.fillStyle=lg(c,m-190,0,m+190,0,[[0,TT('temple',v*.6)],[.45,TT('temple',v*.9)],[1,TT('temple',v*1.25)]]);c.fillRect(0,0,PT.lb*2+120,Y(PT.se));return}
 const corps=che([[m-PT.lb,Y(0)],[m-PT.lb,Y(500)],[m,Y(PT.gab)],[m+PT.lb,Y(500)],[m+PT.lb,Y(0)]]),vide=ar(26,18),d=new Path2D();d.addPath(corps);d.addPath(vide);c.save();c.clip(d,'evenodd');
 pierres(c,[m-PT.lb,Y(PT.gab),PT.lb*2,PT.gab],46,92,(x,y)=>.3+.1*(x-m)/PT.lb+.05*Math.sin(x*.013+y*.009)-.05*cl((y-Y(200))/200),71);
 /* l'ombre de la corniche sur le mur, celle de l'arc, la nuit au ras du sol */for(const z of [-1,1])for(let i=0;i<6;i++){c.fillStyle='rgba(5,7,28,.1)';poly(c,[[m+z*(PT.lb+40),Y(486)-10],[m,Y(PT.gab+22)-10],[m,Y(PT.gab+22)+36+i*7],[m+z*(PT.lb+40),Y(486)+36+i*7]],'rgba(5,7,28,.1)')}
 for(let i=0;i<7;i++){c.lineWidth=150-i*6;c.strokeStyle='rgba(5,7,28,.07)';c.stroke(ar(26,22))}
 c.fillStyle=lg(c,0,Y(150),0,Y(0),[[0,'rgba(6,8,28,0)'],[1,'rgba(6,8,28,.5)']]);c.fillRect(0,Y(150),900,160);
 /* l'arc : larmier, voussoirs, boudins, un seul filet d'or */voussoirs(c,m,Y(PT.se),46,88,32,63,.4,19);boudin4(c,ar,92,66,13,.5);boudin4(c,ar,40,28,13,.42);c.lineWidth=5;c.strokeStyle=TT('temple',.09);c.stroke(ar(46.500,32.5));
 boudin4(c,ar,30,20.500,5.5,.52,'orT');
 c.restore();
 /* le gâble : rampants de pierre, posés assise par assise, crochets et fleuron taillés */for(const z of [-1,1]){const A=[m+z*(PT.lb+30),Y(484)],Z=[m,Y(PT.gab+20)],l=Math.hypot(Z[0]-A[0],Z[1]-A[1]),u=[(Z[0]-A[0])/l,(Z[1]-A[1])/l],nn=[z*-u[1]*-1,z*u[0]*-1],q=(d,e)=>[A[0]+u[0]*d+nn[0]*e*-1*0,A[1]+u[1]*d-e],g=z>0?1.25:.86,r=rn(31+z),n=9;
  for(let i=0;i<n;i++){const d0=l*i/n,d1=l*(i+1)/n-.8,v=(.42+.08*r())*g;poly(c,[q(d0,-14),q(d1,-14),q(d1,20),q(d0,20)],TT('temple',v*.3));poly(c,[q(d0+1,-13),q(d1-1,-13),q(d1-1,-6),q(d0+1,-6)],TT('temple',v*.5));poly(c,[q(d0+1,-6),q(d1-1,-6),q(d1-1,9),q(d0+1,9)],TT('temple',v));poly(c,[q(d0+1,9),q(d1-1,9),q(d1-1,19),q(d0+1,19)],TT('temple',Math.min(.95,v*1.6)))}
  for(let i=1;i<7;i++){const [x,y]=q(l*i/7,17),v=.5*g;/* un crochet : une feuille enroulée, en trois plans */c.save();c.translate(x,y);c.scale(z,1);for(const [p,t] of [['M-13 6C-12 -8 -4 -22 10 -25C20 -26 24 -16 16 -12C10 -10 8 -14 11 -17C2 -14 2 -2 8 6Z',.34],['M-10 5C-9 -8 -2 -20 10 -23C17 -23 20 -17 15 -14C12 -13 11 -16 12 -19C0 -16 -3 -3 2 5Z',1],['M-9 1C-8 -9 -1 -19 9 -22C3 -17 -3 -9 -5 2Z',1.55]]){c.fillStyle=TT('temple',Math.min(.96,v*t));c.fill(new Path2D(p))}c.restore()}}
 /* fleuron */{const y=Y(PT.gab+38);c.save();c.translate(m,y);for(const z of [-1,1])for(const [p,t] of [['M0 8C6 4 22 2 24 -12C26 -20 16 -22 13 -15C12 -20 4 -26 0 -44Z',z>0?.7:.36],['M3 4C8 2 19 -1 21 -11C22 -16 17 -17 14 -11C10 -14 4 -22 2 -34Z',z>0?.92:.5]]){c.save();c.scale(z,1);c.fillStyle=TT('temple',t);c.fill(new Path2D(p));c.restore()}TP.moulure(c,-19,19,4,9,.5);c.restore()}
 /* le signe des lumens : creusé dans une seule grande pierre, au milieu du gâble */{const y=Y(PT.gab-190),q=z=>new Path2D(`M${m-30*z} ${y+40*z}L${m-34*z} ${y-14*z}L${m} ${y-54*z}L${m+34*z} ${y-14*z}L${m+30*z} ${y+40*z}Z`);c.save();const R=new Path2D();R.arc(m,y-3,78,0,TAU);c.fillStyle='rgba(5,7,28,.45)';c.save();c.translate(-3,5);c.fill(R);c.restore();
  for(const [r,v] of [[78,.16],[75,.58],[70,.36],[66,.14],[63,.34]]){const g=c.createLinearGradient(m-r,y+r,m+r,y-r);g.addColorStop(0,TT('temple',v*.72));g.addColorStop(1,TT('temple',Math.min(.95,v*1.45)));c.fillStyle=g;c.beginPath();c.arc(m,y-3,r,0,TAU);c.fill()}
  /* le creux : fond à l'ombre, parois en biseau, chacune selon la lune */const P=z=>[[m-30*z,y+40*z],[m-34*z,y-14*z],[m,y-54*z],[m+34*z,y-14*z],[m+30*z,y+40*z]],O_=P(1),I_=P(.72),t=[.52,.7,.12,.09,.2];for(let i=0;i<5;i++){const j=(i+1)%5;poly(c,[O_[i],O_[j],I_[j],I_[i]],TT('temple',[.5,.62,.1,.12,.7][i]))}c.fillStyle=lg(c,0,y-40,0,y+30,[[0,TT('temple',.05)],[1,TT('temple',.2)]]);c.fill(q(.72));grave(c,new Path2D(`M${m} ${y-22}V${y+16}`),6,.2);c.restore()}
 /* l'imposte : un bandeau de pierre de part et d'autre de l'arc, à l'aplomb des colonnes */for(const [a,b] of [[m-PT.lb-10,m-206],[m+206,m+PT.lb+10]]){c.fillStyle='rgba(5,7,28,.4)';c.fillRect(a+4,Y(292),b-a-8,14);TP.moulure(c,a,b,Y(306),13,.5);TP.moulure(c,a+5,b-5,Y(293),7,.34);TP.moulure(c,a,b,Y(34),34,.3)}}));
const TR={n:16};
const pave=(l,p,sd)=>toile(l,p,1.1,c=>GB.teinte(MN,()=>{const r=rn(sd);c.fillStyle=TT('temple',.1);c.fillRect(0,0,l,p);for(let y=0,j=0;y<p;y+=62,j++){let x=-r()*90;while(x<l){const b=70+r()*80,v=.3+(r()-.5)*.09;c.fillStyle=TT('temple',v);c.fillRect(x+1.2,y+1.2,b-2.4,59.6);c.fillStyle=TT('temple',v+.16,.8);c.fillRect(x+2,y+2,b-4,2);c.fillStyle=TT('temple',v-.14,.8);c.fillRect(x+2,y+57,b-4,3);TP.veines(c,[x+4,y+4,b-8,52],2,sd+j*17+(x|0),.3);x+=b}}/* usé au milieu, là où l'on marche */const g=lg(c,0,0,l,0,[[0,'rgba(6,8,28,.5)'],[.3,'rgba(6,8,28,0)'],[.5,'rgba(190,205,250,.12)'],[.7,'rgba(6,8,28,0)'],[1,'rgba(6,8,28,.5)']]);c.fillStyle=g;c.fillRect(0,0,l,p)}));
function route(c,e,X,Z0,Z1,h){const d=1/(c.getTransform().a||1),H=CA.h-h;if(H<=1)return;const zn=Math.max(Z0,CA.z+20),y0=CA.vy+H*F/(Z1-CA.z),y1=Math.min(541,CA.vy+H*F/(zn-CA.z)),q=e.width/e.l;for(let y=Math.max(-9,y0);y<y1;y+=d){const s=(y+d/2-CA.vy)/H,Z=CA.z+F/s,Z2=CA.z+F/((y+d*1.5-CA.vy)/H),n=Math.min(e.height*.5,Math.max(.8,(Z-Z2)*q));let u=((-Z)%e.h+e.h)%e.h*q;c.drawImage(e,0,Math.max(0,Math.min(e.height-n,u-n/2)),e.width,n,CA.vx+(X-e.l/2-CA.x)*s,y,e.l*s,d*1.3)}}
function flanc(c,X,h0,h1,Z0,Z1,v,p){Z0=Math.max(Z0,CA.z+24);if(Z0>=Z1)return;const a=CA.p(X,h0,Z0),b=CA.p(X,h1,Z0),d=CA.p(X,h1,Z1),e=CA.p(X,h0,Z1);poly(c,[a,b,d,e],lg(c,a[0],0,e[0],0,[[0,TT('temple',v*.8)],[1,TT('temple',v*1.25)]]));if(!p)return;/* un appareil : assises, joints croisés, chaque pierre son ton et son arête claire */const n=Math.max(2,Math.round((h1-h0)/36)),H=(h1-h0)/n,sg=Math.abs(X|0)%97;for(let j=0;j<n;j++){const y0=h0+j*H,y1=y0+H;for(let Z=Math.floor(Z0/p)*p-(j%2)*p*.5;Z<Z1;Z+=p){const za=Math.max(Z0,Z),zb=Math.min(Z1,Z+p);if(zb<=za)continue;const A=CA.p(X,y0,za),k=A[2];if(k<.09)break;const B_=CA.p(X,y1,za),C=CA.p(X,y1,zb),D=CA.p(X,y0,zb);if(Math.max(A[0],C[0])<X0||Math.min(A[0],C[0])>X1)continue;const q=((Math.sin(Z*.013+j*7.7+sg)*43758.5)%1+1)%1,a=cl((k-.09)*6),m=Math.max(.25,1.3*k);poly(c,[A,B_,C,D],q<.5?`rgba(5,7,30,${.22*(1-2*q)*a})`:`rgba(170,190,245,${.16*(2*q-1)*a})`);c.lineWidth=m;c.strokeStyle=`rgba(6,8,30,${.6*a})`;c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B_[0],B_[1]);c.lineTo(C[0],C[1]);c.stroke();c.strokeStyle=`rgba(196,210,252,${.3*a})`;c.lineWidth=m*.8;c.beginPath();c.moveTo(B_[0],B_[1]+m*1.1);c.lineTo(C[0],C[1]+m*1.1);c.stroke()}}}
const plan_=(c,x0,x1,h,Z0,Z1,f,p)=>{Z0=Math.max(Z0,CA.z+24);if(Z0>=Z1)return;poly(c,[CA.p(x0,h,Z0),CA.p(x1,h,Z0),CA.p(x1,h,Z1),CA.p(x0,h,Z1)],f);/* les dalles de couverture : joints et tons */if(p)for(let Z=Math.floor(Z0/p)*p;Z<Z1;Z+=p){const za=Math.max(Z0,Z),zb=Math.min(Z1,Z+p),A=CA.p(x0,h,za),B_=CA.p(x1,h,za);if(A[2]<.12)break;const q=((Math.sin(Z*.017)*43758.5)%1+1)%1;poly(c,[A,B_,CA.p(x1,h,zb),CA.p(x0,h,zb)],`rgba(20,28,78,${.3*q})`);c.strokeStyle='rgba(8,12,40,.55)';c.lineWidth=Math.max(.3,1.6*A[2]);c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B_[0],B_[1]);c.stroke()}};
const PNT={l:290,par:640,ZP:-820,Z0:-9000,ht:70,ep:34,pas:760};
const borne4=()=>toile(110,270,3,c=>GB.teinte(MN,()=>{c.translate(55,262);pierres(c,[-30,-112,46,112],36,40,(x,y)=>.24+.05*(-y/112),411);pierres(c,[16,-112,14,112],36,30,()=>.56,421);c.fillStyle=lg(c,0,-112,0,-84,[[0,'rgba(5,7,28,.6)'],[1,'rgba(5,7,28,0)']]);c.fillRect(-30,-112,60,28);TP.moulure(c,-38,38,-126,15,.5);TP.moulure(c,-36,36,-12,12,.36);
 /* l'aiguille : une face à l'ombre, une à la lune, ses assises, ses arêtes ébréchées */const Yh=h=>-126-h,l=h=>h<30?24-1.5*h/30:lp(22.5,1.8,(h-30)/72),ar_=h=>lp(9,1.5,cl(h/102)),r=rn(47),H_=[0,15,30,45,59,72,84,94,102];for(let i=0;i<H_.length-1;i++){const a=H_[i],b=H_[i+1],v=(r()-.5)*.07;for(const [x0,x1,x2,x3,t] of [[-l(a),ar_(a),ar_(b),-l(b),.25+v],[ar_(a),l(a),l(b),ar_(b),.66+v]]){poly(c,[[x0,Yh(a)],[x1,Yh(a)],[x2,Yh(b)],[x3,Yh(b)]],TT('temple',t*.45));poly(c,[[x0+.7,Yh(a)-.8],[x1-.4,Yh(a)-.8],[x2-.4,Yh(b)+.3],[x3+.7,Yh(b)+.3]],TT('temple',t));poly(c,[[lp(x3,x0,.22)+.7,lp(Yh(b),Yh(a),.22)],[lp(x2,x1,.22)-.4,lp(Yh(b),Yh(a),.22)],[x2-.4,Yh(b)+.3],[x3+.7,Yh(b)+.3]],TT('temple',t+.12));const q=r();poly(c,[[lp(x0,x1,.2+.3*q),lp(Yh(a),Yh(b),.3)],[lp(x0,x1,.55+.3*q),lp(Yh(a),Yh(b),.38)],[lp(x0,x1,.4+.3*q),lp(Yh(a),Yh(b),.6)]],TT('temple',t*.85))}if(r()>.45){const y=Yh(a),x=ar_(a);poly(c,[[x-1.5,y],[x+2.6,y-1],[x+.6,y-5]],TT('temple',.4))}}
 c.strokeStyle=TT('temple',.94);c.lineWidth=.9;c.beginPath();c.moveTo(l(0)-.5,Yh(0));c.lineTo(l(30)-.5,Yh(30));c.lineTo(l(102)-.4,Yh(102));c.stroke();TP.moulure(c,-7,7,Yh(104),5,.5);
 /* la boule : du bronze tourné, terni dessous */const by=Yh(113);for(const [r_,v,x,y] of [[10.4,.1,0,0],[9.6,.26,.5,-.4],[7.9,.44,1.5,-1.5],[5.4,.62,2.7,-2.8],[3,.8,3.6,-3.9],[1.3,1,4.1,-4.6]]){c.fillStyle=TT('orT',v);c.beginPath();c.arc(x,by+y,r_,0,TAU);c.fill()}c.strokeStyle='rgba(186,204,255,.55)';c.lineWidth=1;c.beginPath();c.arc(0,by,9,2.3,3.5);c.stroke();c.strokeStyle=TT('orT',.2);c.lineWidth=.8;c.beginPath();c.ellipse(0,by+1,9.6,2.2,0,.1,Math.PI-.1);c.stroke()}));
function rai4(c,l0,ev,a,Zf=-900){const Z0=PT.ep,L=Z=>l0+(Z0-Z)*ev;c.save();c.globalCompositeOperation='screen';const pan=(za,ha,zb,hb,k)=>{if(Math.min(za,zb)-CA.z<18)return;for(const [q,p] of [[1,.2],[.82,.24],[.62,.28],[.42,.28]]){const A=CA.p(-L(za)*q,ha,za),A2=CA.p(L(za)*q,ha,za),C=CA.p(-L(zb)*q,hb,zb),C2=CA.p(L(zb)*q,hb,zb);poly(c,[A,A2,C2,C],`rgba(255,226,174,${a*k*p})`)}};
 const at=Z=>1/(1+Math.pow((Z0-Z)/330,1.7));pan(Z0,PT.se,-26,PT.se,1);for(let i=5;i>=0;i--){const h=PT.se*(i+1)/6,b=PT.se*i/6,Z=-26-(5-i)*30;/* contremarche : la lumière rase la laisse presque à l'ombre */pan(Z,h,Z,b,at(Z)*.3);if(i)pan(Z,b,Z-30,b,at(Z)*.95)}
 const Zs=-176,n=9,z1=Math.max(Zf,CA.z+30);for(let i=0;i<n;i++){const za=lp(Zs,Zf,i/n),zb=lp(Zs,Zf,(i+1)/n);if(zb<z1)break;pan(za,0,zb,0,at((za+zb)/2)*(1-i/n)*.9)}c.restore()}
function vantO(c,e,s,a,Z,lum){const q=e.width/e.l,N=Math.max(8,Math.min(60,Math.ceil(CA.p(0,0,Z)[2]*40))),ca=Math.cos(a),sa=Math.sin(a);/* de la fente (loin) vers le gond (près) */for(let i=N-1;i>=0;i--){const u0=150*i/N,u1=150*(i+1)/N,A=CA.p(s*(150-u0*ca),PT.se,Z+u0*sa),B_=CA.p(s*(150-u1*ca),PT.se,Z+u1*sa);if(Z-CA.z<14)return;const x=Math.min(A[0],B_[0]),l=Math.abs(A[0]-B_[0])+.8,sc=(A[2]+B_[2])/2,y=(A[1]+B_[1])/2;/* le vantail gauche va de x 0 à 150, le droit de 300 à 150 */const sx=s<0?u0:300-u1;c.drawImage(e,sx*q,0,150/N*q,e.height,x,y-(PT.H)*sc,l,PT.H*sc);if(sa>.02){c.fillStyle=`rgba(5,6,22,${.55*sa})`;c.fillRect(x,y-PT.H*sc,l,PT.H*sc)}}
 /* la tranche du bois, prise par la lumière */if(a>.01){const E=CA.p(s*(150-150*ca),PT.se,Z+150*sa),G=CA.p(s*(150-150*ca)-s*9*sa,PT.se,Z+150*sa+9*ca),y0=E[1]-PT.H*E[2]*.995;poly(c,[[E[0],E[1]],[E[0],y0],[G[0],G[1]-PT.H*G[2]*.995],[G[0],G[1]]],lg(c,E[0],0,G[0]+.01,0,[[0,`rgba(255,226,170,${.5+.4*lum})`],[.18,'#8a6148'],[1,'#4a3038']]))}}
const front4=()=>toile(1348,632,1.3,c=>GB.teinte(MN,()=>{pierres(c,[0,0,1348,72],36,84,(x,y)=>.36,611);pierres(c,[0,72,1348,560],46,92,(x,y)=>.32-.0004*(y-72)+.03*Math.sin(x*.011),617);c.fillStyle=lg(c,0,72,0,100,[[0,'rgba(5,7,28,.55)'],[1,'rgba(5,7,28,0)']]);c.fillRect(0,72,1348,28);c.fillStyle=lg(c,0,200,0,632,[[0,'rgba(14,20,56,0)'],[1,'rgba(14,20,56,.75)']]);c.fillRect(0,200,1348,432)}));
RECETTES.p4={v:()=>vantail(),f:()=>porche(-1),e:Array.from({length:TR.n},(_,i)=>()=>porche(i/(TR.n-1))),c:()=>col3(),b:()=>borne4(),r:()=>pave(PNT.l*2,1240,5),g:()=>pave(PNT.par*2,1240,8),m:()=>front4(),t:()=>terre4()};
function parvis(c,t,o){const Q=cuit('p4'),{l,par,ZP,Z0,ht,ep}=PNT,cy=Q.f.l,ch=Q.f.h,face=(e,Z)=>{if(Z-CA.z<14)return;const [x,y,s]=CA.p(0,-30,Z);c.drawImage(e,x-cy/2*s,y-ch*s,cy*s,ch*s)};
 GB.teinte(MN,()=>{/* terrasse : son front dans les nuages, son dallage */const Zt=o.Zt||210;if(CA.z<ZP-10){const a=CA.p(-par-ep,0,ZP),b=CA.p(par+ep,-560,ZP);c.drawImage(Q.m,0,72*1.3,1348*1.3,560*1.3,a[0],a[1],b[0]-a[0],b[1]-a[1]);plan_(c,-par-ep,par+ep,0,ZP-12,ZP,TT('temple',.7))}
 if(CA.z<ZP-10){if(Math.abs(CA.x)>l+ep){const s=Math.sign(CA.x);flanc(c,s*(l+ep),-420,ht,Z0,ZP,s<0?.36:.24,150)}if(o.mer)o.mer()}
 route(c,Q.g,0,ZP,Zt,0);
 for(const s of [-1,1]){flanc(c,s*par,0,ht,ZP,Zt,s<0?.42:.26,150);plan_(c,s*par,s*(par+ep),ht,ZP,Zt,TT('temple',.66),110);}
 /* front du parapet de la terrasse */if(CA.z<ZP-10)for(const s of [-1,1]){const a=CA.p(s*l,ht,ZP),b=CA.p(s*(par+ep),0,ZP);{const x0=s<0?0:(674+l)*1.3,w_=(674-l)*1.3;c.drawImage(Q.m,x0,0,w_,72*1.3,Math.min(a[0],b[0]),a[1],Math.abs(b[0]-a[0]),b[1]-a[1])}plan_(c,s*l,s*(par+ep),ht,ZP,ZP+ep,TT('temple',.7))}
 /* le dedans, puis les vantaux, l'ébrasement, la face */{/* l'épaisseur du mur, dans le noir : rien du dehors ne passe entre le vantail et l'arc */const Z=PT.ep+14;if(Z-CA.z>12){const a=CA.p(-300,PT.se+PT.H+90,Z),b=CA.p(300,PT.se-4,Z);c.fillStyle=lg(c,0,a[1],0,b[1],[[0,TT('temple',.05)],[1,TT('temple',.1)]]);c.fillRect(a[0],a[1],b[0]-a[0],b[1]-a[1])}}if(o.dans)o.dans();const Zv=PT.ep+4;vantO(c,Q.v,-1,o.ou,Zv,o.lum);vantO(c,Q.v,1,o.ou,Zv,o.lum);if(o.fente)o.fente(Zv);for(let i=TR.n-1;i>=0;i--)face(Q.e[i],PT.ep*(i+.5)/TR.n);face(Q.f,0);
 for(const s of [-1,1]){const Z=-46,[x,y,k]=CA.p(s*PT.pi,0,Z);if(Z-CA.z>14){const K=k*.72;c.drawImage(Q.c,x-85*K,y-460*K,170*K,470*K)}}
 /* six marches, chacune à sa place */for(let i=5;i>=0;i--){const h=PT.se*(i+1)/6,b=PT.se*i/6,Z=-26-(5-i)*30,X=232+(5-i)*16;if(Z-CA.z<16)continue;plan_(c,-X,X,h,Z,i===5?PT.ep:Z+32,TT('temple',.5+.02*i));const p=CA.p(-X,h,Z),q=CA.p(X,b,Z);c.fillStyle=lg(c,p[0],0,q[0],0,[[0,TT('temple',.2)],[.5,TT('temple',.3)],[1,TT('temple',.36)]]);c.fillRect(p[0],p[1],q[0]-p[0],q[1]-p[1]);c.fillStyle=TT('temple',.9);c.fillRect(p[0],p[1]-.4*p[2],q[0]-p[0],1.7*p[2]);/* chaque marche est faite de blocs, usés au nez */for(let u=-X,k=0;u<X;k++){const l=54+58*HZ3(i*7+k),v_=Math.min(X,u+l),A=CA.p(u,h,Z),E_=CA.p(v_,b,Z),G=CA.p(v_,h,Z+30),s_=A[2],t=HZ3(i*11+k+3);c.fillStyle=t>.5?`rgba(190,204,244,${.16*(t-.5)*2})`:`rgba(6,8,32,${.5*(.5-t)*2})`;c.fillRect(A[0],A[1]+1.4*s_,E_[0]-A[0],E_[1]-A[1]);poly(c,[A,CA.p(v_,h,Z),G,CA.p(u,h,Z+30)],c.fillStyle);c.fillStyle='rgba(5,7,28,.7)';c.fillRect(E_[0]-.7*s_,A[1],1.4*s_,E_[1]-A[1]);if(t>.62)poly(c,[[E_[0]-9*s_,A[1]-.6*s_],[E_[0]+1*s_,A[1]-.6*s_],[E_[0]-1*s_,A[1]+3.4*s_],[E_[0]-6*s_,A[1]+2.4*s_]],TT('temple',.2));u=v_}}
 if(o.rai)o.rai();
 /* le pont */const L=[];for(let Z=ZP;Z>Z0;Z-=PNT.pas)L.push([Z,()=>{for(const s of [-1,1])pose(c,Q.b,s*(l+ep/2),0,Z-10,110,270,{g:s<0})}]);if(CA.z<ZP)L.push([ZP-1,()=>{route(c,Q.r,0,Z0,ZP,0);for(const s of [-1,1]){flanc(c,s*l,0,ht,Z0,ZP,s<0?.44:.28,150);plan_(c,s*l,s*(l+ep),ht,Z0,ZP,TT('temple',s<0?.6:.72),110)}}]);
 for(const [Z,f] of o.plus||[])L.push([Z,()=>f(c)]);if(o.qui)L.push([o.qui[0],o.qui[1]]);L.sort((a,b)=>b[0]-a[0]);for(const q of L)if(q[0]>CA.z+20)q[1]()})}
function veil4(c,t,X,Z,h,v){const [x,y,s]=CA.p(X,h,Z);LB.da.glow(c,x+30*s,y-52*s,150*s,'255,208,130',.42);c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='rgba(4,5,18,.5)';c.beginPath();c.ellipse(0,1,40,7,0,0,TAU);c.fill();const ph=t*TAU/1.05,p=v?Math.sin(ph):0;LB.drawWatcher(c,0,0,v?'walk':'idle',t,{id:'v4',dos:1,pas:v?[p,-p]:[0,0],houle:v?Math.abs(Math.cos(ph))*2.4:0,vent:.5,scale:1,lanternCol:LB.WATCHER_T.lantern.idle});c.restore()}
const P4T={d:17.8,dep:3.1,arr:17,vit:.2},
 her=(u,a)=>((a-2)*u+3-2*a)*u*u+a*u;
function plan4(c,t){const u=w(t,P4T.dep,P4T.arr),e=her(u,P4T.vit),d=1500*Math.pow(.0708,e),V={x:-3.2-34*Math.sin(Math.PI*Math.pow(e,.8)),z:-d,h:lp(24,15.5,e)+50*Math.pow(Math.sin(Math.PI*Math.pow(e,.52)),2),vx:480,vy:lp(318,218,sm(w(e,0,.8)))};
 FEN=fenetre4(t);c.save();c.beginPath();c.rect(FEN[0],FEN[2],FEN[1]-FEN[0],FEN[3]-FEN[2]);c.clip();
 cam(V);const lx=lp(640,540,e);ciel(c,{lx,z:lp(1.26,1.4,e)});const L=[];for(const [n,x,z] of SIX)if(z>0)L.push([z+600,()=>tourN(c,n,x*1.7,-40,z+600,t,1)]);L.push([0,()=>{tour7(c,0,-12,0,t)}]);oiseaux(c,t,0,318,0,110,7,L);
 scene(c,t,L,{h:-66,lx,pres:60});
 const T=q=>q*UT;cam({x:T(V.x),z:T(V.z),h:T(V.h),vx:V.vx,vy:V.vy});const lu=.62+.1*Math.sin(t*1.7),ar=P4T.arr-.8,zq=-430-(ar-Math.min(ar,t))*168+110*Math.pow(w(t,ar-2.4,ar),2)*(1-w(t,ar-2.4,ar))*1.2;
 parvis(c,t,{ou:.045,lum:lu,mer(){const S={...CA};cam(V);for(const R of RANGS.slice().reverse())if(R.Z<-74&&R.Z>CA.z+60)rang(c,R,t,{h:-66,lx,pres:60});Object.assign(CA,S)},dans(){const [x,y,s]=CA.p(0,PT.se,PT.ep+60);c.fillStyle='#fff6dc';c.fillRect(x-16*s,y-PT.H*.985*s,32*s,PT.H*.985*s)},
  fente(Z){const [x,y,s]=CA.p(0,PT.se,Z);LB.da.glow(c,x,y-150*s,230*s,'255,238,200',.5*lu)},
  rai(){rai4(c,9,.12,.95*lu)},
  plus:CA.z<PNT.Z0?plateau4():0,
  qui:[zq,()=>veil4(c,t,34,zq,0,t<ar)]});
 air(c,t);c.restore();FEN=[X0,X1,-20,560];reste4(c,t);breche4(c,t);vign(c,.5)}
const BR={e:[610,196],fin:4.7,z:3.7,bord:[.35,1.8],q:1.3};
const I6={},
 m6=n=>I6[n],
 nuit6=(m,k)=>toile(m.width,m.height,1,c=>{/* la nuit bleue de ce côté-ci */c.drawImage(m,0,0);c.globalCompositeOperation='source-atop';c.fillStyle='rgba(28,40,112,.3)';c.fillRect(0,0,m.width,m.height)});
let TB_=null;
const trou4=t=>{const u=t/BR.fin,G=Math.exp(BR.z*Math.pow(u,1.85)),k=cl((G-1)*1.6);return{G,ex:lp(BR.e[0],484,sm(k)),ey:lp(BR.e[1],246,sm(k)),r:(7+20*es(t,...BR.bord))*G*es(t,.15,1.1)}};
const fenetre4=t=>{if(t>=BR.fin)return[X0,X1,-20,560];const {ex,ey,r}=trou4(t),l=r*2.05+4,h=r*1.45+4;return[Math.max(X0,ex-l),Math.min(X1,ex+l),Math.max(-20,ey-h),Math.min(560,ey+h)]};
function breche4(c,t){if(t>=BR.fin)return;const {G,ex,ey,r}=trou4(t);
 TB_=TB_||toile(LA,540,BR.q,()=>{});const o=TB_.getContext('2d');{const q=BR.q*FIN;o.setTransform(q,0,0,q,-X0*q,0)};o.globalCompositeOperation='source-over';o.globalAlpha=1;o.fillStyle='#0a0620';o.fillRect(X0,0,LA,540);
 let g=o.createRadialGradient(ex,ey,0,ex,ey,240*G);g.addColorStop(0,'rgba(206,176,255,.9)');g.addColorStop(.4,'rgba(112,80,190,.6)');g.addColorStop(1,'rgba(20,10,50,0)');o.fillStyle=g;o.fillRect(X0,0,LA,540);
 const N=8,L=[],ph=t*.05;for(let i=0;i<N;i++)L.push([(((i+ph*N)/N)%1+1)%1,i]);L.sort((a,b)=>a[0]-b[0]);
 const an=(d,i,a)=>{const s=.2*Math.pow(17,d)*G;if(s>7)return;o.save();o.translate(ex,ey);o.scale(1.28,.82);o.rotate(t*.24*(1.5-d)+i*1.3);o.scale(s,s);o.globalAlpha=a*Math.min(1,d*5)*(1-cl((d-.86)/.14))*(1-cl((s-4)/3));o.drawImage(m6(i%2?'m6a1':'m6a2'),-450,-450,900,900);o.restore()};
 for(const [d,i] of L)an(d,i,1);
 g=o.createRadialGradient(ex,ey+20,60*G,ex,ey+20,520*G);g.addColorStop(0,'rgba(8,4,26,0)');g.addColorStop(.42,'rgba(8,4,26,.3)');g.addColorStop(.8,'rgba(6,3,20,.86)');g.addColorStop(1,'rgba(5,3,16,.95)');o.fillStyle=g;o.fillRect(X0,0,LA,540);
 /* le trou : son bord est fait des lames du tourbillon, jamais un rond net */if(r>1){o.save();o.globalCompositeOperation='destination-out';o.translate(ex,ey);o.scale(1.28,.9);g=o.createRadialGradient(0,0,r*.62,0,0,r*1.5);g.addColorStop(0,'#000');g.addColorStop(.45,'rgba(0,0,0,.8)');g.addColorStop(1,'rgba(0,0,0,0)');o.fillStyle=g;o.fillRect(-r*1.6,-r*1.6,r*3.2,r*3.2);o.restore();
  for(const [f,i,a] of [[2.6,1,.9],[2.05,2,1]]){const s=r*f/190/1.9;if(s>7)continue;o.save();o.translate(ex,ey);o.scale(1.28,.9);o.rotate(t*(.3+.12*i)+i*2);o.scale(s,s);o.globalAlpha=a*(1-cl((s-4)/3));o.drawImage(m6(i%2?'m6a1':'m6a2'),-450,-450,900,900);o.restore()}}
 c.drawImage(TB_,X0,0,LA,540);
 /* la lueur du tourbillon, puis la salle : le sol, les murs éventrés */c.save();c.globalCompositeOperation='screen';LB.da.glow(c,ex,ey,Math.min(1500,330*G),'150,92,235',.42*(1-es(t,3.4,BR.fin)));c.restore();
 if(G<9)c.drawImage(m6('m6bf'),ex-(610+170)*G,ey-(196+70)*G,1300*G,680*G)}
const reste4=(c,t)=>{const a=1-es(t,3,7);if(a<=.01)return;c.save();c.globalCompositeOperation='screen';c.fillStyle=`rgba(96,52,170,${.34*a})`;c.fillRect(X0,0,LA,540);c.restore()};
const PLT={Z0:-18200,Z1:PNT.Z0,lb:1750};
const terre4=()=>toile(PLT.lb*2,1500,.8,c=>GB.teinte(MN,()=>{const r=rn(913),W=PLT.lb*2;c.fillStyle=TT('temple',.15);c.fillRect(0,0,W,1500);
 for(let i=0;i<520;i++){const x=r()*W,y=r()*1500,l=30+r()*120,h=l*(.35+r()*.3),v=.1+r()*.13,p=[];for(let j=0;j<7;j++){const a=j/7*TAU;p.push([x+Math.cos(a)*l*(.7+.4*r()),y+Math.sin(a)*h*(.7+.4*r())])}poly(c,p,TT('temple',v));poly(c,[p[4],p[5],p[6],[lp(p[5][0],x,.2),lp(p[5][1],y,.25)]],TT('temple',v+.07))}
 for(let i=0;i<420;i++){const x=r()*W,y=r()*1500,l=5+r()*17,v=.22+r()*.18;c.fillStyle='rgba(5,7,28,.5)';c.beginPath();c.ellipse(x+3,y+l*.4,l*1.2,l*.5,0,0,TAU);c.fill();poly(c,[[x-l,y+l*.4],[x-l*.6,y-l*.4],[x+l*.5,y-l*.5],[x+l,y+l*.3],[x,y+l*.6]],TT('temple',v));poly(c,[[x-l*.1,y],[x+l*.5,y-l*.5],[x+l,y+l*.3],[x+l*.2,y+l*.4]],TT('temple',v+.2))}}));
const RIM=(()=>{const L=[],r=rn(37),n=16;for(const s of [-1,1]){const A=[];for(let i=0;i<=n;i++){const u=i/n,Z=lp(PLT.Z1,PLT.Z0,u);A.push([s*lp(360,PLT.lb*.93,Math.pow(cl(u*1.5),.55))*(1+(r()-.5)*.16),Z+(r()-.5)*160*(i&&i<n)])}L.push(s<0?A:A.reverse())}return[...L[1],...L[0]]})();
const PI6={m6st:[110,190,180],m6c1:[60,150,140],m6c2:[60,150,140],m6re:[150,260,250],m6pi:[40,60,52]},
 DEC6=[['m6st',-560,-13300,1.75],['m6st',560,-13300,1.75,1],['m6re',-410,-12300,1.45],['m6re',410,-12300,1.45,1],['m6st',-520,-10700,1.6],['m6st',520,-10700,1.6,1],['m6re',-400,-9900,1.4],['m6re',400,-9900,1.4,1],['m6pi',-345,-9120,2.6],['m6pi',345,-9120,2.6],['m6pi',-345,-11500,2.4],['m6pi',345,-11500,2.4],['m6c1',-820,-13000,3.4],['m6c2',-1080,-13350,3.8],['m6c1',-1350,-12900,3.5],['m6c2',-760,-11900,3.0],['m6c1',-1000,-11650,3.4],['m6c2',-1250,-11900,3.7],['m6c1',-700,-10250,2.7],['m6c2',-860,-10050,3.0],['m6c1',790,-12750,3.5],['m6c2',1050,-13100,3.8],['m6c1',1300,-12650,3.4],['m6c2',740,-11750,3.0],['m6c1',980,-11950,3.5],['m6c2',1220,-11600,3.6],['m6c1',690,-10350,2.8],['m6c2',850,-10150,3.1],['m6c1',-1500,-12300,3.6],['m6c2',1480,-12150,3.7]];
function plateau4(){const q=cuit('p4').t,r=B.p4.r;const L=[[PLT.Z1-1,c=>{const zc=CA.z+26,P=[];/* le bord coupé juste devant l'œil */for(let i=0;i<RIM.length;i++){const a=RIM[i],b=RIM[(i+1)%RIM.length];if(a[1]>zc)P.push(CA.p(a[0],0,a[1]));if((a[1]>zc)!==(b[1]>zc)){const u=(zc-a[1])/(b[1]-a[1]);P.push(CA.p(lp(a[0],b[0],u),0,zc))}}if(P.length<3)return;
  c.save();c.clip(che(P));route(c,q,0,PLT.Z0,PLT.Z1,0);/* les ombres restent sur la terre, couchées loin de la lune */for(const [n,X,Z,k] of DEC6){if(Z<zc+20)continue;const l=PI6[n][0]*k,[x,y,s]=CA.p(X,0,Z),f=Math.min(.3,CA.h/(Z-CA.z));c.fillStyle=`rgba(4,5,20,${.5*cl((Z-CA.z-40)/160)})`;c.beginPath();c.ellipse(x-l*.22*s,y+1,l*.62*s,Math.max(.6,l*.62*s*f),0,0,TAU);c.fill()}c.restore();/* le bord : une lèvre de roche cassée, des blocs de toute taille, leur dessus à la lune */{const g=rn(71),K=[];for(let i=0;i<RIM.length-1;i++){const a=RIM[i],b=RIM[i+1];if(a[0]*b[0]<0)continue;const N=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/54);for(let j=0;j<N;j++){const u=(j+g())/N,z=g()*g()*g(),l=16+120*z+10*g(),h=5+72*z*(.6+.6*g()),v=g();if(v>.72&&z<.2)continue;K.push([lp(a[0],b[0],u)*(1-.05*g()),lp(a[1],b[1],u),l,h,v])}}K.sort((a,b)=>b[1]-a[1]);for(const [X,Z,l,h,v] of K){if(Z<zc+30)continue;const p=(x,y,z)=>CA.p(X+x,y,Z+z),t=.2+.1*v;poly(c,[p(-l,-14,-l*.3),p(-l*.8,h*.7,-l*.3),p(-l*.1,h,-l*.4),p(l*.8,h*.6,-l*.3),p(l,-14,-l*.3)],TT('temple',t));poly(c,[p(l*.15,-14,-l*.4),p(-l*.1,h,-l*.4),p(l*.8,h*.6,-l*.3),p(l,-14,-l*.3)],TT('temple',t+.12));poly(c,[p(-l*.8,h*.7,-l*.3),p(-l*.1,h,-l*.4),p(l*.8,h*.6,-l*.3),p(l*.5,h*.8,l*.5),p(-l*.5,h*.85,l*.5)],TT('temple',t+.36))}}
  route(c,B.p4.r,0,PLT.Z0,PLT.Z1,0);/* la terre mord sur les dalles */const g=rn(5);for(let Z=PLT.Z1-60;Z>zc;Z-=95)for(const s of [-1,1]){const l=50+g()*70,x=s*(PNT.l+14-g()*26),A=CA.p(x-l*.5,0,Z),D=CA.p(x+l*.5,0,Z),E_=CA.p(x+l*.3*s,0,Z-l),F_=CA.p(x-l*.3*s,0,Z+l*.8);if(Z-l<zc)continue;poly(c,[A,F_,D,E_],TT('temple',.17))}}]];
 for(const [n,X,Z,k,mi] of DEC6){const [l,h,p]=PI6[n];L.push([Z,c=>{const [x,y,s]=CA.p(X,0,Z),a=cl((Z-CA.z-40)/160);pose(c,m6(n),X,0,Z,l*k,h*k,{ay:p/h,g:mi,a})}])}
 return L.map(([Z,f])=>[Z,f])}
const PZ=-1960,
 HDEC=-228,
 hoeil=d=>-150*Math.pow(sm(cl(d/1750)),.8)+8*Math.sin(Math.min(1,d/600)*Math.PI);
const CLE=[2560,2080,1760,1550,1380,1261,1184,1110,1039,970,904,839,778,718,660,605,551,499,449,401,355,288,204,126,53,0].map(z=>[z,hoeil(z)]);
let VUES=null,
 FV=null;
async function pret(){C7M.HALL.prepare();SL.init();for(const n in IM)if(n.startsWith('m6')&&!I6[n])I6[n]=PI6[n]?nuit6(IM[n],n):IM[n];VUES=CLE.map((_,i)=>IM['c'+String(i).padStart(2,'0')])}
const PFO=TP.profil(620,560,440,260);
const HP=(X,h,Z,d,H)=>{const s=900/Math.max(4,900+Z+d);return[600+X*s,345+(164.4+H-h)*s,s]};
const coupe=(Z,d,H)=>{const L=[],so_=Z<-75?-150:Z<61?lp(-150,0,cl((Z+75)/136)):0;L.push(HP(-604,so_,Z,d,H),HP(-604,300,Z,d,H));for(let i=0;i<=16;i++){const q=PFO(-1+i/8,-20);L.push(HP(q[0],q[1],Z,d,H))}L.push(HP(604,300,Z,d,H),HP(604,so_,Z,d,H));return L};
const TRAN=d=>{const L=[1590];let q=900+1500+d;while(q>420){L.push(q-900-d);q/=1.055}return L};
function vue(c,i,d,H,al){const im=VUES[i],[d0,h0]=CLE[i];c.globalAlpha=al;if(Math.abs(d-d0)<.5){c.drawImage(im,-170,-70,1300,680);c.globalAlpha=1;return}
 const TN=TRAN(d);for(let k=0;k<TN.length;k++){const Z=TN[k],Zn=TN[k+1],zm=k?(Z+(Zn==null?Z:Zn))/2:1590;if(900+Z+d<60)break;const s0=900/(900+zm+d0),s1=900/(900+zm+d),q=s1/s0,y=345+(345-0)*0+(164.4+H)*s1-(164.4+h0)*s0*q;/* point (600,345) de l'ancienne vue -> 600, 345 + décalage */
  c.save();if(k){const p=new Path2D();p.rect(-400,-300,2000,1300);const L=coupe(Z,d,H);L.forEach((a,j)=>j?p.lineTo(a[0],a[1]):p.moveTo(a[0],a[1]));p.closePath();c.clip(p,'evenodd')}
  c.translate(600,345+(164.4+H)*s1-(164.4+h0)*s0*q);c.scale(q,q);c.drawImage(im,-770,-415,1300,680);c.restore()}c.globalAlpha=1}
function hallA(c,d){const H=hoeil(d);if(!VUES){c.fillStyle='#a78f86';c.fillRect(X0,0,LA,540);return H}let i=0;while(i<CLE.length-2&&CLE[i+1][0]>=d)i++;{const n=VUES[i+3];if(n&&n.decode&&!n.vu7){n.vu7=1;n.decode().catch(()=>0)}}/* la vue d'où l'on vient, puis celle où l'on va, qui prend la place en douceur */const a=CLE[i][0],b=CLE[i+1][0],u=cl((a-d)/(a-b));if(d>=a){vue(c,i,d,H,1);return H}vue(c,i,d,H,1);/* l'autre vue est peinte à part, pleine, puis posée d'un coup : ses tranches se recouvrent, les fondre une par une salissait les couleurs et la netteté du bord */const al=sm(u);if(al>.004){const m=LB.plein.m(c),lv=LB.plein.w(c),hv=c.canvas.height;if(!FV||FV.width!==lv||FV.height!==hv){FV=NEUF();FV.width=lv;FV.height=hv}const x=FV.getContext('2d');x.imageSmoothingQuality='high';x.setTransform(m);vue(x,i+1,d,H,1);c.save();LB.plein.raw(c);c.globalAlpha=al;c.drawImage(FV,0,0);c.restore()}return H}
function tableau(c,t,D,H,ev){const k=2045/(2045+D),dy=(H)*900/(2045+D);c.save();c.translate(600,345+dy);c.scale(k,k);c.translate(-600,-345);C7M.HALL.toile(c,t,ev);c.restore()}
function hallVie(c,t,d,H,a=1){const C=TP.CAM;Object.assign(C,{h:H,z:d});try{const r=rn(77);c.save();c.globalCompositeOperation='screen';for(const [X,Z,h] of [[-400,955,150],[-440,975,120],[400,955,150],[440,975,120],[-300,935,110],[300,935,110],[-250,1230,470],[250,1230,470],[-330,640,470],[330,640,470]]){const [x,y,s]=TP.P(X,h+8,Z),f=1+.12*Math.sin(t*9+X);LB.da.glow(c,x,y,60*s*f,'255,190,100',.55*a)}c.restore();
  for(let i=0;i<120;i++){const X=(r()-.5)*1100,Z=-1500+r()*2700,h=-120+(r()*520+t*(5+r()*9))%520,u=r();if(900+Z+d<150)continue;const [x,y,s]=TP.P(X+22*Math.sin(t*.3+i),h,Z);c.fillStyle=`rgba(255,234,186,${a*(.2+.6*Math.pow(.5+.5*Math.sin(t*(.5+u)+i),2))})`;c.beginPath();c.arc(x,y,Math.min(3.2,(.8+1.5*u)*s),0,7);c.fill()}}finally{Object.assign(C,{h:0,z:0})}}
const solH=Z=>lp(-150,0,cl((Z+78)/139));
const E_T={d:16.4,pousse:[.7,3],retard:[1.3,3],tour:[11.8,14.1],toile:14.2},
 TZ=[[1.9,-2170],[2.7,-2050],[9.4,-150],[10,-62],[11.2,72],[11.8,150],[12.4,212]];
const suit=t=>{const L=TZ,n=L.length-1;if(t<=L[0][0])return L[0][1];if(t>=L[n][0])return L[n][1];let i=0;while(L[i+1][0]<t)i++;const pe=k=>k<=0||k>=n?0:(()=>{const a=(L[k][1]-L[k-1][1])/(L[k][0]-L[k-1][0]),b=(L[k+1][1]-L[k][1])/(L[k+1][0]-L[k][0]);return 2*a*b/(a+b)})(),[a,p]=L[i],[b,q]=L[i+1],h=b-a,u=(t-a)/h,m=pe(i)*h,z=pe(i+1)*h;return(2*u**3-3*u*u+1)*p+(u**3-2*u*u+u)*m+(3*u*u-2*u**3)*q+(u**3-u*u)*z};
const cote_=Z=>-499*sm(w(Z,-1500,212)),
 phase=Z=>Z<-78?(Z+2170)/240:Z<61?2092/240+(Z+78)/70:2092/240+139/70+(Z-61)/150;
function plan6(c,t){const E=E_T;let zc=0;/* devant les marches, l'œil attend un peu plus loin : le Veilleur reste entier dans le cadre */const re_=lp(...E.retard,sm(w(t,6.4,9.6)));for(let i=0;i<10;i++)zc+=suit(t-re_*(i+.5)/10)/10;const Zv=suit(t),Xv=cote_(Zv),D=Math.max(0,lp(2560,0,cl((zc+2170)/2382))),H=D>1750?hoeil(1750):hoeil(D),ou=.05+1.28*so(w(t,...E.pousse)),lum=sm(w(t,.7,2.4));
 /* œil du hall : Z = -900 - D ; la porte (face) est en PZ-124 */const zp=-900-D-(PZ-124);
 const vz=(suit(t+.05)-suit(t-.05))/.1,am=sm(cl(vz/110)),ph=phase(Zv)*TAU,tr=w(t,...E.tour);
 const qui=()=>{const [x,y,s]=HP(Xv,solH(Zv),Zv,D,H);const k=s*lp(1,1.16*1112/900,sm(w(Zv,-2100,-700)));c.save();c.translate(x,y);if(Zv<=PZ)LB.da.glow(c,30*s,-52*s,150*s,'255,208,130',.35*(1-lum));c.scale(k,k);
  c.fillStyle='rgba(20,14,50,.42)';c.beginPath();c.ellipse(lp(0,2.6,tr),1,lp(42,39.600,tr),lp(6,4.3,tr),0,0,TAU);c.fill();const T=tr>0&&tr<1?Math.sin(tr*TAU*1.5)*Math.sin(Math.PI*tr):0,p=am*Math.sin(ph)+T*.8,mont=Zv>-90&&Zv<70?1.5:1;
  const mv={pas:[p*mont,-p*mont],houle:am*Math.abs(Math.cos(ph))*2.4+Math.abs(T)*1.2,vent:.35*am+.15*Math.sin(Math.PI*tr)};LB.drawWatcher(c,0,tr<=0?-mv.houle:0,'idle',t,Object.assign({id:'v7',lanternCol:LB.WATCHER_T.lantern.idle},tr<=0?{dos:1,pas:mv.pas,vent:mv.vent}:tr<1?{volte:LB.watcherVolte(tr,mv)}:{}));c.restore();if(D<2)C7M.HALL.devant(c)};
 if(zp<100){/* dehors : la nuit, la porte */const h=H-HDEC+164.4;cam({x:0,z:zp/UT,h:h/UT,vx:600,vy:345});ciel(c,{lx:640,z:1.5});if(zp<-250)scene(c,t,zp<-330?[[0,()=>{tour7(c,0,-12,0,t)}]]:[],{h:-66,lx:640,pres:60});cam({x:0,z:zp,h,vx:600,vy:345});
  parvis(c,t,{ou,lum:.7+.3*lum,Zt:PT.ep,dans(){const a=CA.p(-150,PT.se,PT.ep+8),b=CA.p(150,PT.se+PT.H,PT.ep+8);c.save();const p=new Path2D();OG4(0,0,0,0).forEach((v,i)=>{const s=a[2];const X=600+v[0]*s,Y=a[1]+v[1]*s;i?p.lineTo(X,Y):p.moveTo(X,Y)});c.clip(p);hallA(c,D);tableau(c,t,D,H,0);hallVie(c,t,D,H,.6);/* la clarté du hall, trop vive au premier regard */c.fillStyle=`rgba(255,240,206,${1-.96*sm(w(t,1.3,4))})`;c.fillRect(a[0],b[1],b[0]-a[0],a[1]-b[1]);if(Zv>PZ)qui();c.restore()},
   fente(Z){const [x,y,s]=CA.p(0,PT.se,Z);LB.da.glow(c,x,y-170*s,(200+260*lum)*s,'255,232,190',(.35+.3*lum)*(1-.85*sm(w(ou,.2,1.1))))},
   rai(){const o_=Math.sin(ou);rai4(c,lp(9,150,o_),lp(.12,.34,o_),(.95-.35*o_)*(.7+.3*lum))},
   qui:Zv<=PZ?[Zv-PZ+PT.ep,()=>qui()]:null})}
 else{hallA(c,D);tableau(c,t,D,H,t>E_T.toile?Math.max(0,Math.sin((t-E_T.toile)*2.6))*.75:0);hallVie(c,t,D,H,1);qui()}
 /* l'éblouissement du seuil */{const b=sm(w(zp,-520,40))*(1-sm(w(zp,40,560)));if(b>0){c.save();c.globalCompositeOperation='screen';const g=c.createRadialGradient(600,250,20,600,290,760);g.addColorStop(0,`rgba(255,226,170,${.4*b})`);g.addColorStop(.5,`rgba(255,206,150,${.22*b})`);g.addColorStop(1,`rgba(255,190,140,${.06*b})`);c.fillStyle=g;c.fillRect(X0,0,LA,540);c.restore()}}
 vign(c,.5*(1-sm(w(zp,-600,60))))}
function plan5(c,t){const e=so(w(t,-2,7.5));cam({x:lp(-40,20,e),z:lp(-1180,-1330,e),h:lp(150,205,e),vx:480,vy:lp(404,436,e)});ciel(c,{lx:480,z:.77});
 {c.fillStyle=lg(c,0,0,0,330,[[0,'rgba(9,13,40,.93)'],[.62,'rgba(12,17,48,.74)'],[1,'rgba(14,20,56,0)']]);c.fillRect(X0,0,LA,330)}
 const L=[[0,()=>tour7(c,0,-14,0,t)]];for(const [n,x,z] of SIX)L.push([z-60,()=>tourN(c,n,x*1.25,-10,z-60,t,1)]);oiseaux(c,t,0,330,0,120,7,L);scene(c,t,L,{h:0,lx:480,Zm:-1000,ref:{x:0,z:-1250}});air(c,t);vign(c,.55);
}
const FILMS={intro:[[9.4,plan1],[8,plan2],[8.6,plan3],[17.8,plan4],[6.5,plan5]],entree:[[16.4,plan6]],
 };
return{films:FILMS,bati,pret,prepare,oublie}})();
const APPELS=()=>[I7.films,I7.bati,I7.pret,I7.prepare,I7.oublie];
return {I7,rends,APPELS}};
