/* ===== Contres : un par sort, à l'ambre, chacun détruit l'élément du sort ===== */
const fa=(c,p,col,al)=>{c.save();c.globalAlpha*=cl(al);fill(c,p,col);c.restore()};
const gold=(c,L,w,al)=>{if(al<=0||L.length<2)return;c.save();c.globalAlpha*=cl(al);rim(c,L,'rgba(232,151,58,.45)',w*2.6);rim(c,L,AMB.b,w);rim(c,L,AMB.l,w*.4);c.restore()};
function along(L,u){let tot=0;const d=[0];for(let i=1;i<L.length;i++){tot+=Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]);d.push(tot)}const g=cl(u)*tot;let i=1;while(i<L.length-1&&d[i]<g)i++;const q=(g-d[i-1])/Math.max(1e-6,d[i]-d[i-1]);return{i,p:[lp(L[i-1][0],L[i][0],q),lp(L[i-1][1],L[i][1],q)]}}
const part=(L,a,b)=>{const A=along(L,a),B=along(L,b);return[A.p].concat(L.slice(A.i,B.i),[B.p])};
/* langue de feu découpée (aplats) */
function flame(c,x,y,h,w,T,ph,al){if(h<=0||al<=0)return;c.save();c.globalAlpha*=al;const sw=Math.sin(T*11+ph)*w*.5;for(const [k,col] of [[1,AMB.d],[.7,AMB.b],[.38,AMB.l]]){const p=new Path2D();p.moveTo(x-w*k,y);p.quadraticCurveTo(x-w*k*1.1,y-h*k*.5,x+sw*k,y-h*k);p.quadraticCurveTo(x+w*k*1.1,y-h*k*.45,x+w*k,y);p.quadraticCurveTo(x,y+w*.6*k,x-w*k,y);fill(c,p,col)}c.restore()}
/* 1 · la mèche : l'encre du fouet prend feu, le feu remonte le trait jusqu'à la plume */
const FUSE=[[VX+64,414],[380,420],[470,426],[548,424],[576,400],[588,360],[598,328]],FUSE2=[[598,328],[640,316],[672,286],[704,262],[700,300],[660,330],[640,352]];
function cMeche(c,u,e,T){if(e<0){const h=ez(u),L=part(FUSE,0,1);inkBand(c,L,()=>4,.9*(1-u*.3));const B=part(FUSE,Math.max(0,h-.5),h),p=B[B.length-1];gold(c,B,5,1);for(let i=0;i<7;i++){const q=along(FUSE,Math.max(0,h-i*.07)).p;flame(c,q[0],q[1]+3,58-i*6,13-i*1.2,T,i*2,1-i*.12)}star8g(c,p[0],p[1],20,T*5,1)}
  else{const a=1-S01(e,.5,.6);gold(c,part(FUSE2,0,S01(e,.02,.35)),4,a);for(let i=0;i<8;i++){const q=along(FUSE2,i/8*S01(e,.02,.35)).p;flame(c,q[0],q[1]+4,(30+i%3*9)*a,8,T,i*3,a)}hitFx(c,e,[598,322],1,1)}}
function star8g(c,x,y,r,rot,a){LB.impact.star(c,x,y,r,8,rot,'rgba(255,190,80,'+.9*a+')',.35);LB.impact.star(c,x,y,r*.55,8,rot+.3,'rgba(255,251,234,'+a+')',.4)}
/* 2 · l'oiseau : la page qui s'est abattue se plie en oiseau de lumière et fond sur lui */
function bird(c,x,y,s,f,T,rot,al){const fl=.62+.38*Math.sin(T*12),up=lp(.12,fl,f),e=lp(.2,1,f);c.save();c.globalAlpha*=al;c.translate(x,y);c.rotate(rot);c.scale(s,s);
  if(f<.45){const k=1-f/.45;/* la page se plie en deux, puis en pointe */const h=lp(6,58,k);quad(c,[[-62,-h*.6],[62,-h],[62,h*.2],[-62,h*.5]],AMB.b);quad(c,[[-62,h*.5],[62,h*.2],[lp(0,62,k),h],[lp(-20,-62,k),h]],AMB.d);rim(c,[[-62,-h*.6],[62,-h],[62,h*.2]],'#fffbea',1.8)}
  c.globalAlpha*=S01(f,.25,.25);
  const wing=(dx,k,A1,B1,C1)=>{const R1=[26*e+dx,-4],R2=[-20*e+dx,2],E1=[34*e+dx,-52*up*k],Tp=[-14*e+dx,-124*up*k],Q1=[-46*e+dx,-86*up*k],Q2=[-52*e+dx,-44*up*k];quad(c,[R1,E1,R2],A1);quad(c,[E1,Tp,Q1,R2],B1);quad(c,[Q1,Q2,R2],C1);rim(c,[R1,E1,Tp],'#fffbea',1.8);rim(c,[E1,R2],'rgba(140,70,20,.45)',1.1);rim(c,[Q1,R2],'rgba(140,70,20,.45)',1.1)};
  wing(12,.86,'#b9641f','#c9752a','#a9581c');
  quad(c,[[-18*e,0],[-84*e,-16],[-70*e,2],[-88*e,14],[-14*e,14]],AMB.d);quad(c,[[-18*e,0],[-84*e,-16],[-70*e,2]],AMB.b);                      /* queue */
  quad(c,[[-26*e,2],[26*e,-10],[40*e,-4],[10*e,20]],AMB.b);quad(c,[[-26*e,2],[10*e,20],[12*e,2]],AMB.d);                                       /* corps */
  quad(c,[[24*e,-9],[70*e,-40],[78*e,-34],[38*e,-2]],AMB.l);quad(c,[[70*e,-40],[108*e,-30],[76*e,-28]],AMB.b);quad(c,[[70*e,-40],[108*e,-30],[82*e,-37]],'#fffbea');  /* cou, bec */
  wing(0,1,AMB.b,AMB.l,AMB.b);c.restore()}
function cOiseau(c,u,e,T){const A=[VX+70,HY-150],B=[672,268];if(e<0){const f=ez(S01(u,.12,.38)),k=ez(S01(u,.45,.55)),x=lp(A[0],B[0],k*k*.6+k*.4),y=lp(A[1],B[1],k)-Math.sin(Math.PI*k)*62-10*S01(u,0,.4),s=.5+.6*ez(S01(u,0,.3))+.5*k;
    for(let i=1;i<9;i++){const q=Math.max(0,k-i*.05);if(k>0){const px=lp(A[0],B[0],q*q*.6+q*.4),py=lp(A[1],B[1],q)-Math.sin(Math.PI*q)*62;glyph(c,px+Math.sin(i*3)*18,py+Math.cos(i*5)*18,5,i,'rgba(255,214,130,'+(1-i/9)+')',i)}}
    bird(c,x,y,s,f,T,(1-f)*u*2+(k>0?lp(-.5,.55,k):0),1)}
  else{hitFx(c,e,B,1.05,2);for(let i=0;i<16;i++){const a=i*2.4,v=140+i*14,d=e;if(d>1.1)break;fa(c,PP(tri(B[0]+Math.cos(a)*v*d,B[1]+Math.sin(a)*v*d*.7+240*d*d,13,a+d*7)),[AMB.b,AMB.d,AMB.l][i%3],1-d/1.1)}}}
const tri=(x,y,s,r)=>[0,2.3,4.1].map(a=>[x+Math.cos(a+r)*s,y+Math.sin(a+r)*s*.8]);
/* 3 · la rature : la lanterne écrit, deux grands traits d'or le barrent */
function strokeB(c,A,M,B,u,w,al){if(u<=0||al<=0)return;const n=28,t=[],b=[];for(let i=0;i<=n;i++){const q=i/n*ez(u),v=1-q,x=v*v*A[0]+2*v*q*M[0]+q*q*B[0],y=v*v*A[1]+2*v*q*M[1]+q*q*B[1],dx=2*v*(M[0]-A[0])+2*q*(B[0]-M[0]),dy=2*v*(M[1]-A[1])+2*q*(B[1]-M[1]),l=Math.hypot(dx,dy)||1,W2=w*(Math.pow(Math.sin(Math.PI*(.08+.86*q)),.6))*(1+.14*Math.sin(i*2.3));t.push([x-dy/l*W2,y+dx/l*W2]);b.push([x+dy/l*W2,y-dx/l*W2])}
  c.save();c.globalAlpha*=al;const mid=t.map((p,i)=>[(p[0]+b[i][0])/2,(p[1]+b[i][1])/2]);fill(c,PP(t.concat(b.slice().reverse())),AMB.d);fill(c,PP(t.map((p,i)=>[lp(p[0],b[i][0],.14),lp(p[1],b[i][1],.14)]).concat(b.slice().reverse())),AMB.b);fill(c,PP(mid.concat(b.map((p,i)=>[lp(p[0],mid[i][0],.4),lp(p[1],mid[i][1],.4)]).reverse())),AMB.l);
  rim(c,b,'#fffbea',1.4);const h=mid[n];if(u<1)star8g(c,h[0],h[1],26,u*9,1);c.restore()}
function cRature(c,u,e,T,wo){const al=1-S01(e,.35,.5);if(e<0&&u<.3)gold(c,[[wo.lx,wo.ly],[lp(wo.lx,556,ez(u/.3)),lp(wo.ly,160,ez(u/.3))]],2.4,1);
  strokeB(c,[556,160],[740,190],[872,404],S01(u,.26,.34),17,al);strokeB(c,[866,150],[700,240],[570,396],S01(u,.64,.36),17,al);hitFx(c,e,[716,276],1.1,3)}
/* rage du Scribe · les lettres rendues : la lanterne allume les copies une à une, leurs lettres d'or reviennent dans la plume */
function cDelie(c,u,e,T,wo,P,t){const al=1-S01(e,.25,.45);if(al>0){c.save();c.globalAlpha=al;star8g(c,wo.lx,wo.ly,46*ez(S01(u,0,.25)),T,1);const Q=[];for(let j=0;j<9;j++)Q.push(copieP(j,t));const arc=[[wo.lx,wo.ly]].concat(Q),k=e<0?S01(u,.1,.42):1;if(u<.75)gold(c,part(arc,Math.max(0,k-.45),Math.max(.02,k)),3.4,1-S01(u,.55,.2));
    for(let j=0;j<9;j++)for(let i=0;i<4;i++){const s0=.2+j*.045+i*.03,q=S01(u,s0,.36);if(q<=0||q>=1&&e<0||e>=0)continue;const v=q*q*(1.5-.5*q),A=[Q[j][0]-14+(i%2)*28,Q[j][1]-18+((i/2)|0)*28],M=[lp(A[0],P[0],.5)+30,Math.min(A[1],P[1])-50+j*8],w=1-v,x=w*w*A[0]+2*w*v*M[0]+v*v*P[0],y=w*w*A[1]+2*w*v*M[1]+v*v*P[1];glyph(c,x,y,8.5*(1-.35*v),i+q*5,i%3?AMB.l:'#fffbea',i+j)}
    star8g(c,P[0],P[1],(e<0?44*ez(S01(u,.5,.5)):44*(1-S01(e,.1,.5))),-T*2,1);c.restore()}hitFx(c,e,P,1.15,3)}
/* 4 · la colonne : la page d'où il a jailli s'allume, les lettres montent en colonne d'or et le soulèvent */
function cColonne(c,u,e,T,bx,by,P){const k=e<0?ez(S01(u,.15,.85)):1,al=1-S01(e,.35,.5),yt=lp(by,P[1],k),xt=lp(bx,P[0],k);if(al<=0){hitFx(c,e,P,1,4);return}
  c.save();c.globalAlpha=al;for(const [w,col,a] of [[62,AMB.d,.5],[44,AMB.b,.6],[20,AMB.l,.85]])fa(c,PP([[bx-w,by],[bx+w,by],[xt+w*.62,yt],[xt,yt-w*.7],[xt-w*.62,yt]]),col,a);
  for(let i=0;i<34;i++){const q=(i/34+T*1.5)%1;if(q>k)continue;const x=lp(bx,P[0],q)+Math.cos(q*16+i*2)*(56-14*q),y=lp(by,P[1],q);glyph(c,x,y,7,Math.sin(i+T*3)*.5,i%2?'#fffbea':AMB.b,i)}
  ring(c,bx,by,90*ez(S01(u,0,.3)),14*ez(S01(u,0,.3)),AMB.l,2.5);c.restore();hitFx(c,e,P,1,4)}
/* 5 · la couture : un fil de lumière recoud le flanc ouvert et le serre */
function cCouture(c,u,e,T,S,wo){const n=13,L=[];for(let i=0;i<=n;i++)L.push(sPt(S,T,lp(.36,.74,i/n),i%2?-.34:.42));const k=e<0?S01(u,.22,.72):1,al=1-S01(e,.55,.5);
  if(e<0&&u<.24){const q=ez(u/.22),p=[lp(wo.lx,L[0][0],q),lp(wo.ly,L[0][1],q)-Math.sin(q*Math.PI)*50];gold(c,[[wo.lx,wo.ly],p],2,1);star8g(c,p[0],p[1],16,T*6,1)}
  if(k>0){const B=part(L,0,k);c.save();c.globalAlpha=.6*al;rim(c,B.map(p=>[p[0]+2,p[1]+3]),'#05090f',5);c.restore();gold(c,B,3.6,al);for(let i=0;i<=n*k;i++){c.save();c.globalAlpha=al;fill(c,PP([[L[i][0]-5,L[i][1]],[L[i][0],L[i][1]-5],[L[i][0]+5,L[i][1]],[L[i][0],L[i][1]+5]]),AMB.l);c.restore()}
    if(k<1){const h=B[B.length-1],g=B[B.length-2]||h,an=Math.atan2(h[1]-g[1],h[0]-g[0]);c.save();c.translate(h[0],h[1]);c.rotate(an);quad(c,[[-26,-2.6],[14,0],[-26,2.6]],AMB.l);quad(c,[[-26,0],[14,0],[-26,2.6]],AMB.d);c.restore();gold(c,[[wo.lx,wo.ly],h],1.2,.5)}}
  hitFx(c,e,sPt(S,T,.55,0),1,5)}
/* 6 · la comète : la larme rendue en or, dans l'orbite d'où elle est tombée */
function cComete(c,u,e,T,wo,P){if(e<0){const A=[wo.lx,wo.ly-24],g=S01(u,0,.3),k=ez(S01(u,.32,.68)),Q=q=>{const v=1-q,mx=(A[0]+P[0])/2-60,my=Math.min(A[1],P[1])-120;return[v*v*A[0]+2*v*q*mx+q*q*P[0],v*v*A[1]+2*v*q*my+q*q*P[1]]};
    if(k>0){const t=[],b=[];for(let i=0;i<=14;i++){const q=Math.max(0,k-i*.032),p=Q(q),p2=Q(Math.max(0,q-.01)),dx=p[0]-p2[0],dy=p[1]-p2[1],l=Math.hypot(dx,dy)||1,w=20*(1-i/14);t.push([p[0]-dy/l*w,p[1]+dx/l*w]);b.push([p[0]+dy/l*w,p[1]-dx/l*w])}fa(c,PP(t.concat(b.reverse())),AMB.d,.8);for(let i=1;i<12;i++){const p=Q(Math.max(0,k-i*.05));star8g(c,p[0]+Math.sin(i*7)*16,p[1]+Math.cos(i*4)*16,9-i*.6,i+T*4,1-i/12)}}
    const p=Q(k);orb(c,p[0],p[1],8+14*g,true,1);star8g(c,p[0],p[1],34*g,T*4,.8)}
  hitFx(c,e,P,1.05,6)}
/* 7 · le livre animé : le livre se rouvre, un Veilleur de papier doré s'en dresse et frappe de sa lanterne */
let PAPV=null,PAPL=[60,-190];
function mkPap(){const mk=(col,k)=>{const e=D.mk(640,640),x=e.getContext('2d');x.scale(2,2);const w=LB.drawWatcher(x,140,300,'raise',1,{id:'pap'+col,k:1,fx:false,scale:1.42,glow:0,lamp:0});if(w)PAPL=[w.lx-140,w.ly-300];x.setTransform(1,0,0,1,0,0);if(k<1){x.globalCompositeOperation='saturation';x.fillStyle='#808080';x.fillRect(0,0,640,640);x.globalCompositeOperation='screen';x.fillStyle='#5a3a10';x.fillRect(0,0,640,640);x.globalCompositeOperation='source-over'}
    const m=D.mk(640,640),y=m.getContext('2d');y.scale(2,2);LB.drawWatcher(y,140,300,'raise',1,{id:'papm'+col,k:1,fx:false,scale:1.42,glow:0,lamp:0});y.setTransform(1,0,0,1,0,0);
    if(k<1){x.globalCompositeOperation='destination-in';x.drawImage(m,0,0);x.globalCompositeOperation='source-atop'}else x.globalCompositeOperation='source-atop';x.globalAlpha=k;x.fillStyle=col;x.fillRect(0,0,640,640);return e};PAPV=[mk('#8a4a14',1),mk('#d98a34',1),mk('#ffcf74',.6)]}
function cLivre(c,u,e,T,P){if(!PAPV)mkPap();const bx=440,by=HY+6,op=ez(S01(u,0,.25)),up=S01(u,.22,.34),st=up<=0?0:1+Math.sin(up*Math.PI*1.4)*.12*(1-up)-Math.pow(1-up,3),al=1-S01(e,.7,.5);if(al<=0){hitFx(c,e,P,1,7);return}
  c.save();c.globalAlpha=al;c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(bx,by+14,130*op,9,0,0,TAU);c.fill();for(const d of [-1,1]){quad(c,[[bx,by-10],[bx+d*112*op,by-22],[bx+d*124*op,by+8],[bx,by+18]],d<0?AMB.b:AMB.l);rim(c,[[bx,by-10],[bx+d*112*op,by-22]],'#fffbea',1.6);for(let i=0;i<4;i++){c.strokeStyle='rgba(150,80,20,.5)';c.lineWidth=1.2;c.beginPath();c.moveTo(bx+d*20*op,by-4+i*5);c.lineTo(bx+d*(98-i*5)*op,by-12+i*6);c.stroke()}}
  /* décor de papier plié : deux collines de pages, puis le Veilleur en trois épaisseurs */
  if(st>0){for(const [dx,h,w,col] of [[-62,64,46,'#c77a2a'],[66,78,52,'#d98a34'],[-30,44,40,AMB.b]])quad(c,[[bx+dx-w,by-6],[bx+dx-w*.3,by-6-h*st],[bx+dx+w*.4,by-6-h*.8*st],[bx+dx+w,by-6]],col);
    PAPV.forEach((im,i)=>{c.save();c.translate(bx+5-i*4,by+1-i*1.4);c.scale(1,Math.max(.001,st));c.drawImage(im,-140,-300,320,320);c.restore()})}
  const L0=[bx+PAPL[0]-3,by+PAPL[1]];if(u>.62||e>=0){const k=e<0?ez(S01(u,.66,.34)):1,a2=e<0?1:1-S01(e,.12,.35),dx=P[0]-L0[0],dy=P[1]-L0[1],l=Math.hypot(dx,dy)||1,w=30;const E1=[L0[0]+dx*k,L0[1]+dy*k];fa(c,PP([[L0[0]-2,L0[1]-5],[E1[0]-dy/l*w*k,E1[1]+dx/l*w*k],[E1[0]+dy/l*w*k,E1[1]-dx/l*w*k],[L0[0]+2,L0[1]+5]]),AMB.b,.62*a2);fa(c,PP([[L0[0],L0[1]-2],[E1[0]-dy/l*w*.5*k,E1[1]+dx/l*w*.5*k],[E1[0]+dy/l*w*.5*k,E1[1]-dx/l*w*.5*k],[L0[0],L0[1]+2]]),AMB.l,.85*a2);star8g(c,L0[0],L0[1],30,T*3,1)}
  c.restore();hitFx(c,e,P,1.05,7)}
/* 8 · de page en page : le rayon entre dans la page-miroir et ressort de toutes les autres */
const RIC=[[400,150],[560,70],[790,70],[900,190],[820,330],[520,330]];
function cPages(c,u,e,T,P,wo){const al=1-S01(e,.35,.5),pop=S01(u,0,.3);if(al>0){const N=RIC.length;c.save();c.globalAlpha=al;const seq=[[wo.lx,wo.ly]].concat(RIC),k=e<0?S01(u,.25,.5):1;
      if(k>0)gold(c,part(seq,0,k),3.4,1);
      if(u>.76||e>=0)for(const q of RIC){const h=e<0?ez(S01(u,.78,.22)):1;gold(c,[q,[lp(q[0],P[0],h),lp(q[1],P[1],h)]],5,1)}
      RIC.forEach((q,i)=>{const s=ez(S01(pop,i*.1,.5)),lit=k*N>i+.6?1:0,an=Math.atan2(P[1]-q[1],P[0]-q[0])*.3+Math.sin(T+i)*.08;c.save();c.translate(q[0],q[1]);c.rotate(an);c.scale(s,s);quad(c,[[-24,-34],[24,-30],[26,34],[-22,30]],lit?AMB.b:'#8ea4b3');quad(c,[[-24,-34],[-6,-32],[-4,32],[-22,30]],lit?AMB.l:'#b3c6d2');for(let j=0;j<6;j++){c.fillStyle=lit?'rgba(150,80,20,.5)':'rgba(22,32,44,.5)';c.fillRect(-14,-24+j*9,30-((j*5)%3)*6,1.8)}rim(c,[[-24,-34],[24,-30],[26,34]],lit?'#fffbea':COLD(.8),1.6);c.restore();if(lit)star8g(c,q[0],q[1],20,T*3+i,.9)});c.restore()}
  hitFx(c,e,P,1.1,8)}
/* 9 · l'hameçon : la lanterne lance un hameçon de lumière, il ferre la seconde mâchoire et tire */
function hook(c,x,y,s,rot,al){c.save();c.globalAlpha*=al;c.translate(x,y);c.rotate(rot);c.scale(s,s);for(const [w,col] of [[11,AMB.d],[7,AMB.b],[2.6,AMB.l]]){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(0,-34);c.lineTo(0,4);c.arc(-13,4,13,0,Math.PI*.98);c.stroke()}quad(c,[[-32,8],[-26,-12],[-18,6]],AMB.l);c.strokeStyle=AMB.b;c.lineWidth=3;c.beginPath();c.arc(0,-40,6,0,TAU);c.stroke();c.restore()}
function cHamecon(c,u,e,T,P,wo){const al=1-S01(e,.7,.4);if(al<=0)return;const k=e<0?ez(S01(u,.12,.4)):1,A=[wo.lx,wo.ly],q=[lp(A[0],P[0],k),lp(A[1],P[1],k)-Math.sin(Math.PI*k)*110],tight=e<0?S01(u,.62,.3):1,L=[];for(let i=0;i<=22;i++){const v=i/22;L.push([lp(A[0],q[0],v),lp(A[1],q[1]-24,v)+Math.sin(v*Math.PI)*(70*(1-tight)*k)+Math.sin(v*30+T*40)*2.4*tight*(e<0?1:0)])}
  gold(c,L,2.4,al);hook(c,q[0],q[1],.8+.35*k,lp(-2.4,.35,k),al);hitFx(c,e,P,1.05,9)}
/* 10 · la tempête s'embrase : les feuillets prennent feu et la spirale repart sur lui */
function cBrasier(c,u,e,T,P){if(e>=0){hitFx(c,e,P,1.15,10);for(let i=0;i<26;i++){const a=i*2.4+e*5,r=30+e*260*(.5+(i%5)/6);flame(c,P[0]+Math.cos(a)*r,P[1]+Math.sin(a)*r*.7,(26+i%3*8)*(1-e/.9),7,T,i,1-S01(e,.3,.6))}return}
  const k=ez(S01(u,.42,.58)),fire=S01(u,0,.4);for(let i=0;i<110;i++){const v=i/110,a=i*2.399+T*7,R=lp(118+18*Math.sin(i),70*(1-v*.5)+16,k),hx=VX+Math.cos(a)*R,hy=HY-10-v*190+Math.sin(a)*R*.24,wx=lp(VX,P[0],k)+Math.cos(a)*R*(.3+v*.7),wy=lp(HY-120,P[1],k)-Math.sin(Math.PI*k)*80+Math.sin(a)*R*(.3+v*.7)*.8,x=lp(hx,wx,ez(k*3)),y=lp(hy,wy,ez(k*3)),lit=fire>v;leaf(c,x,y,a*1.3,1.15,lit?(i%3?AMB.b:AMB.d):PAPER[i%4],!lit);if(lit&&i%2)flame(c,x,y+4,36,10,T,i,.95)}}
/* 11 · la constellation : l'étoile rendue s'ouvre en constellation (une lanterne), qui se referme sur lui */
const CST=[[0,-104],[-22,-120],[0,-142],[22,-120],[-62,-66],[62,-66],[-44,-60],[44,-60],[-50,56],[50,56],[-66,78],[66,78],[0,-40],[-19,14],[19,14],[0,40]],CSL=[[0,1],[1,2],[2,3],[3,0],[0,4],[0,5],[4,5],[6,8],[7,9],[8,9],[8,10],[9,11],[10,11],[12,13],[12,14],[13,15],[14,15]];
function cConst(c,u,e,T,P,wo){const al=1-S01(e,.4,.5),A=[wo.lx,wo.ly-20];if(al>0){const f=ez(S01(u,.05,.4)),ln=S01(u,.42,.3),sh=e<0?1-.12*ez(S01(u,.8,.2)):Math.max(.12,.88-e*2.6),q=i=>[P[0]+CST[i][0]*2.1*sh,P[1]+14+CST[i][1]*1.32*sh];c.save();c.globalAlpha=al;
      if(ln>0)CSL.forEach(([a,b],i)=>{const k=S01(ln,i*.042,.3);if(k>0){const s=q(a),t=q(b);gold(c,[s,[lp(s[0],t[0],k),lp(s[1],t[1],k)]],2.4,1)}});
      CST.forEach((_,i)=>{const s=q(i),k=ez(S01(f,i*.03,.7)),x=lp(A[0],s[0],k),y=lp(A[1],s[1],k)-Math.sin(k*Math.PI)*60;star8g(c,x,y,(i===12?11:14)+3*Math.sin(T*5+i),i+T,1)});c.restore()}
  hitFx(c,e,P,1.1,11)}
