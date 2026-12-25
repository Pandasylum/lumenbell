/* ===== 6 à 8. la Fonderie : le feu du dos, les tornades, le bras de lave ===== */
{const {S,ez,cl,lerp,sin,cos,TAU}=SP,HZ=LB.grands.HZ;
const jeu2=k=>()=>{SP.p2();Q.bhp=5;Q.enraged=true;for(let i=0;i<50;i++){SP.avance(1/60);Q.boss.wait=99}qLaunch(k)};
/* ---- 6. le feu de la rage sort de son dos : il part de derrière la nuque et les épaules, et penche avec lui. Les points sont sur le buste, les flammes montent droit ---- */
const DOS=[[-92,-206,17,70,-16,0],[-20,-246,26,118,-6,1.3],[20,-258,32,168,6,2.9],[56,-250,25,126,14,4.1],[92,-232,20,88,16,5.6]];
AV.feuDos=(c,M,t)=>{const f=AV.rf||0;if(f<=.01)return;const A=M.A,vx=reduce?0:sin(t*2.1)*5;DOS.forEach(([x0,y0,w,h,l,p])=>{const x=A[0]*x0+A[2]*y0+A[4],y=A[1]*x0+A[3]*y0+A[5],k=.84+.16*sin(t*8+p*2)+.08*sin(t*17+p),v=(t*1.1+p*.31)%1;FXN.flamme(c,x,y,w*(.8+.2*f),h*f*1.35*k,l+vx+6*sin(t*3+p),t*11+p*2);FXN.lambeau(c,x+l*(1+v)+sin(t*6+p)*6,y-h*f*(1+v*.7),w*.3*(1-v),h*.22*(1-v)*f,l*.2,t*13+p)})};
S.griffes={len:3.6,va(v){SP.rejoue('gq',v,jeu2('claws'),{garde:()=>{SP.pare();Q.php=4}})}};
/* ---- 7. la tornade : elle s'arrache à la lave, son pied y reste jusqu'au bloc, puis elle monte dessus ---- */
const LY=QLAKE+9;
AV.tornade=(c,x,y,h,w,t,d)=>{const u=Math.min(1,(d+.55)/.55),v=Math.max(0,d/.55),m=ez((QEDGE-4-x)/22),py=lerp(LY,y,m),k=d<0?ez(u*2.2):1-v,sur=(1-m)*(1-m);h+=(py-y)*k;
 if(sur>.02&&k>.02){/* la lave s'ouvre et tourne sous elle : creux clair, bourrelet, reflet qui s'étire vers nous */
  c.save();const r=w*(1.15+.1*sin(t*13));c.globalAlpha=sur*k;const G=c.createRadialGradient(x,py,4,x,py,r*3.2);G.addColorStop(0,'rgba(255,226,140,.62)');G.addColorStop(.4,'rgba(255,150,60,.3)');G.addColorStop(1,'rgba(255,110,40,0)');c.save();c.translate(0,py);c.scale(1,.24);c.translate(0,-py);c.fillStyle=G;c.fillRect(x-r*3.2,py-r*3.2,r*6.4,r*6.4);c.restore();
  [['#b8391a',1.5,.27,4],['#f07a2a',1.26,.22,2.6],['#ffc45e',.98,.17,1.6],['#fff0b4',.6,.1,1]].forEach(([col,a,b,dy],i)=>{c.fillStyle=col;c.beginPath();for(let q=0;q<=28;q++){const an=q/28*TAU,z=r*(1+.09*sin(an*3+t*10+i)+.05*sin(an*5-t*14));c[q?'lineTo':'moveTo'](x+cos(an)*z*a,py+dy+sin(an)*z*b)}c.fill()});
  /* l'anneau qui s'éloigne */for(let i=0;i<2;i++){const q=(t*1.5+i*.5)%1;c.globalAlpha=sur*k*(1-q)*.8;c.strokeStyle='#ffd98a';c.lineWidth=2.4*(1-q)+.4;c.beginPath();c.ellipse(x,py+3,r*(1.5+1.7*q),r*(.27+.32*q),0,0,TAU);c.stroke()}c.restore()}
 FXN.tornade(c,x,py,h,w,t,d<0?1:1-v*v);
 /* les gouttes arrachées par la rotation */if(sur>.02&&!reduce){c.save();c.globalAlpha=sur*k;for(let i=0;i<9;i++){const q=(t*1.7+HZ(i,3))%1,s=i%2?1:-1,X=x+s*(w*.8+q*(46+30*HZ(i,5))),Y=py-(70+50*HZ(i,7))*q+120*q*q,z=(2.2+2*HZ(i,8))*(1-q*.6);if(Y>py+3)continue;c.fillStyle='#d8501c';c.beginPath();c.ellipse(X,Y,z*1.2,z*1.5,s*.5,0,TAU);c.fill();c.fillStyle='#ffc862';c.beginPath();c.ellipse(X-.4,Y-.5,z*.62,z*.85,s*.5,0,TAU);c.fill()}c.restore()}
 /* sa naissance : la surface éclate */const n=(d+.55);if(n<.4){AV.gerbe(c,x+(n*20),LY+4,n/.4,54,74,Math.round(t*0)+5,t,.5);FONDE.gouttes(c,x,LY-6,n,12,240,33)}};
S.ailes={len:3.3,va(v){SP.rejoue('ai',v,jeu2('wings'),{garde:()=>{SP.pare();Q.php=4}})}};
/* au pied du bras, la lave se soulève et l'entoure : il sort d'elle ; elle s'efface quand le corps arrive */
AV.pied=(c,X,Y,u,t,G=1,fin=0)=>{const k=ez(u/.12)*(1-ez(fin));if(k<=.01)return;const w=66*G,g=Math.max(20,Math.min(w,X-QEDGE-4)),R=(i,s)=>LB.grands.HZ(i,s),W=q=>X+(q<0?q*g:q*w),n=(q,s)=>.5+.27*sin(q*5.3+s+t*3.1)+.17*sin(q*11.7+s*2-t*4.3)+.1*sin(q*23+s*3+t*5);
 c.save();c.globalAlpha*=k;
 /* la chaleur s'étale dans le lac sans bord */{c.save();c.translate(X+(w-g)*.3,Y+10);c.scale(1,.16);const r=w*1.25,d=c.createRadialGradient(0,0,r*.15,0,0,r);d.addColorStop(0,'rgba(255,190,96,.95)');d.addColorStop(.5,'rgba(246,146,56,.7)');d.addColorStop(1,'rgba(236,120,44,0)');c.fillStyle=d;c.beginPath();c.arc(0,0,r,0,TAU);c.fill();c.restore()}
 /* le bourrelet : la lave remonte contre lui en vaguelettes inégales, plus hautes au centre, qui meurent dans le lac */
 [['#c04a20',1,17,0],['#ee7f30',.93,14,2.5],['#fbb052',.74,9,5]].forEach(([col,z,h,dy],i)=>{c.fillStyle=col;c.beginPath();const N=36;for(let j=0;j<=N;j++){const q=j/N*2-1,e=Math.pow(1-q*q,1.5);c[j?'lineTo':'moveTo'](W(q*z),Y+8+dy*.6-h*e*(.35+.9*n(q,i*.35)))}for(let j=N;j>=0;j--){const q=j/N*2-1,e=Math.pow(1-q*q,1.2);c.lineTo(W(q*z),Y+8+dy*.6+(6-1.4*i)*e*(.2+1.5*n(q+3,i*.5+2)))}c.fill()});
 /* remous qui s'en éloignent : courts, effilés, jamais fermés */for(let i=0;i<7;i++){const v=(t*.7+R(i,81))%1,sg=i%2?1:-1,x=sg<0?X-g*(.35+.6*v):X+w*(.35+.85*v),y=Y+9+9*R(i,82),l=(9+15*R(i,83))*(.6+.6*G)*(1-.4*v),a=Math.sin(Math.PI*v);if(x-l<QEDGE)continue;c.globalAlpha=k*a*.85;c.fillStyle=i%3?'#ffd388':'#c04a20';c.beginPath();c.moveTo(x-l,y+1);c.quadraticCurveTo(x,y-2.4,x+l,y+.4);c.quadraticCurveTo(x,y+.6,x-l,y+1);c.fill()}
 c.restore()};
/* ---- 8. la lave qui le recouvre : une couche épaisse et opaque qui suit le bras, brille d'un côté, coule en langues, et se retire par plaques ; la pierre reparaît dessous ---- */
AV.enduit=(x,O,f,t)=>{const cv=x.canvas,A=SP.calque('end');A.canvas.width!==cv.width&&(A.canvas.width=cv.width);A.canvas.height!==cv.height&&(A.canvas.height=cv.height);
 const T=x.getTransform();A.setTransform(1,0,0,1,0,0);A.clearRect(0,0,cv.width,cv.height);A.setTransform(T);
 const X0=O[0]-230,X1=O[0]+240,Y0=O[1]-420,Y1=O[1]+70;
 /* 1. la couche */
 A.fillStyle='#d9531c';A.fillRect(X0-200,Y0-200,X1-X0+400,Y1-Y0+400);
 /* 2. des masses qui descendent, sombres et claires, arrondies : la lave qui coule, pas des rayures */
 A.globalCompositeOperation='source-atop';
 /* 2 a. le relief de ce qu'il y a dessous se devine : la couche épouse le poignet, le brassard, l'épaule */
 A.save();A.setTransform(1,0,0,1,0,0);A.globalCompositeOperation='luminosity';A.globalAlpha=lerp(.28,.09,ez((t-8.3)/.25));A.drawImage(cv,0,0);A.restore();A.globalCompositeOperation='source-atop';
 /* 2 b. une langue de lave : effilée derrière, gonflée devant, posée le long d'un chemin P(u) ; ombre dessous, éclat dessus */
 const langue=(P,u,l,r,cols)=>{const n=7,L=[],R=[];for(let i=0;i<=n;i++){const q=i/n,a=P(u-l*(1-q)),b=P(u-l*(1-q)+.012),dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,w=r*(q<.8?Math.pow(q/.8,.8)*.9+.06:Math.sqrt(Math.max(0,1-Math.pow((q-.8)/.2,2)))*.96+.02);L.push([a[0]-dy/d*w,a[1]+dx/d*w]);R.push([a[0]+dy/d*w,a[1]-dx/d*w])}
  const f=(k,ox,oy,col)=>{A.fillStyle=col;A.beginPath();const Z=L.map((p,i)=>[lerp((p[0]+R[i][0])/2,p[0],k)+ox,lerp((p[1]+R[i][1])/2,p[1],k)+oy]).concat(R.map((p,i)=>[lerp((p[0]+L[i][0])/2,p[0],k)+ox,lerp((p[1]+L[i][1])/2,p[1],k)+oy]).reverse());A.moveTo((Z[0][0]+Z[Z.length-1][0])/2,(Z[0][1]+Z[Z.length-1][1])/2);Z.forEach((p,i)=>{const e=Z[(i+1)%Z.length];A.quadraticCurveTo(p[0],p[1],(p[0]+e[0])/2,(p[1]+e[1])/2)});A.fill()};
  f(1.25,r*.22,r*.3,cols[0]);f(1,0,0,cols[1]);f(.5,-r*.14,-r*.12,cols[2])},CL=[['#a5311a','#ee7a2a','#ffb552'],['#a5311a','#f68f34','#ffd27a'],['#8c2717','#c8461a','#e2662a']];
 /* sur le corps, elles tombent ; sur le bras, elles courent de la main vers l'épaule en tournant autour */
 for(let i=0;i<96;i++){const X=X0+((i*37%96)+.7*HZ(i,21))/96*(X1-X0),v=(t*(.3+.2*HZ(i,23))+HZ(i,22))%1.25,r=4+9*HZ(i,24)*HZ(i,26)+3,m=i;langue(u=>[X+13*sin(u*7+m*1.7)+3*sin(t*1.6+m),Y0+u*(Y1-Y0)],v,.12+.16*HZ(i,25),r,CL[i%3])}
 if(AV.axe&&f<=.25){const [m,e]=AV.axe,dx=e[0]-m[0],dy=e[1]-m[1],d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d;for(let i=0;i<9;i++){const v=(t*(.55+.35*HZ(i,31))+HZ(i,32))%1.4,s0=(((i*5)%9)/8-.5)*1.7,r=3+3.4*HZ(i,33);langue(u=>{const w=(s0+.45*sin(u*5+i))*(13+9*u);return[m[0]+dx*(u*1.25-.2)+nx*w,m[1]+dy*(u*1.25-.2)+ny*w]},v,.22+.22*HZ(i,34),r,CL[[2,1,2,0,2,2,1,2,0][i]])}}
 A.globalAlpha=1;
 /* 3. elle cède par trous, d'en haut vers le bas : entre eux restent des plaques et des coulures qui glissent et s'amincissent */
 if(f>0){A.globalCompositeOperation='destination-out';A.fillStyle='#000';const P=25;for(let r=0,n=0;r*P<Y1-Y0+90;r++)for(let k=0;k*P<X1-X0+P;k++){n++;const h=r*P/(Y1-Y0),q=cl((f-.02-.5*h-.46*HZ(n,57))/.3);if(q<=0)continue;const X=X0+(k+(r%2)*.5+.7*(HZ(n,58)-.5))*P,Y=Y0+(r+.6*(HZ(n,53)-.5))*P+26*f,R=P*1.15*Math.pow(q,.8);A.beginPath();const Q=[];const al=.9+1.3*HZ(n,55);for(let j=0;j<11;j++){const a=j/11*TAU,z=R*(.5+.8*HZ(n*11+j,54));Q.push([X+cos(a)*z*.85+5*sin(Y*.05+n),Y+sin(a)*z*al])}for(let j=0;j<11;j++){const u=Q[j],w=Q[(j+1)%11];A[j?'quadraticCurveTo':'moveTo'](...(j?[u[0],u[1],(u[0]+w[0])/2,(u[1]+w[1])/2]:[(u[0]+w[0])/2,(u[1]+w[1])/2]))}A.closePath();A.fill()}}
 /* 4. seulement sur lui ; puis le volume : côté lave éclairé, l'autre dans l'ombre, tirés de sa propre silhouette */
 A.globalCompositeOperation='destination-in';A.setTransform(1,0,0,1,0,0);A.drawImage(cv,0,0);
 const B=SP.calque('enb');B.canvas.width=cv.width;B.canvas.height=cv.height;const z=T.a,ombre=(dx,dy,col,al)=>{B.setTransform(1,0,0,1,0,0);B.globalCompositeOperation='source-over';B.clearRect(0,0,cv.width,cv.height);B.drawImage(A.canvas,0,0);B.globalCompositeOperation='destination-out';B.drawImage(A.canvas,dx*z,dy*z);B.globalCompositeOperation='source-in';B.fillStyle=col;B.fillRect(0,0,cv.width,cv.height);A.globalCompositeOperation='source-atop';A.globalAlpha=al;A.drawImage(B.canvas,0,0);A.globalAlpha=1};
 ombre(-9,-3,'#7c2214',.55);ombre(-4.5,-1.5,'#541410',.5);{const m=f>0?.42:1;ombre(6*m,3*m,'#ffb04e',.8);ombre(2.4*m,1.4*m,'#ffe6a4',.95)}
 x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.drawImage(A.canvas,0,0);x.restore();};
const D8=7.2;S.bras={len:3.7,va(v){if(!Q||v<.02){SP.p2();Q.mode='lake';Q.boss.s='idle';Q.bhp=0;SP.seme(5)}Q.lt=D8+v;Q.time=v+17;FONDE.render(ctx,D8+v,0)}};
}
