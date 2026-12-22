/* ---- nuages peints : de grandes masses à la gouache. La lumière ne prend que le bord tourné vers la lune, le ventre se perd dans la brume ---- */
/* contour d'une masse : quelques gros dômes, des petits sur les bords ; pied en (x, y) */
function dome(r,x,y,w,h){const S=new Path2D(),n=Math.max(4,Math.round(w/h*1.5)+1),p=.3+r()*.4;for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,e=Math.pow(1-u*u*.94,.7)*(.5+.5*Math.exp(-Math.pow((u-(p*2-1))/.5,2)))*(.82+r()*.3),q=Math.max(h*.12,Math.min(h*.5,w/n*.72)*(.62+.5*e)),a=x+u*w*.46,b=y-Math.max(0,h*e-q);S.moveTo(a+q*1.25,b);S.ellipse(a,b,q*1.25,q,0,0,TAU);
    if(b<y-q*.6){S.moveTo(a+q*1.5,y);S.rect(a-q*1.2,b,q*2.4,y-b)}
    const v=r()<.5?-1:1,d=q*(.42+r()*.2);S.moveTo(a+v*q*.95+d*1.2,b-q*.42);S.ellipse(a+v*q*.95,b-q*.42+d*.3,d*1.2,d,0,0,TAU)}
  S.moveTo(x+w*.52,y);S.ellipse(x,y,w*.52,h*.16,0,0,TAU);return S}
/* un cumulus : v = ton du corps, k = force de la lumière, F = couleur de la brume où il se perd ; sans F, son pied s'efface */
function amas(c,x,y,w,h,seed,R,v,k,L,F){const r=rn(seed),d=Math.hypot(L[0]-x,L[1]-y)||1,ux=(L[0]-x)/d*.8,uy=Math.min(-.55,(L[1]-y)/d),m=Math.hypot(ux,uy),dx=ux/m,dy=uy/m,V=[[0,1,1,0,1],[-.24+r()*.1,.56,.62,.03,.7],[.2+r()*.12,.6,.5,.05,.62],[-.02+r()*.1,.72,.27,.07,.4]];
  for(const [o,a,b,p,f] of V){const X=x+o*w,Y=y+p*h,ww=w*a,hh=h*b,S=dome(r,X,Y,ww,hh),e=h*.052*(.6+.4*b),kk=k*f,st=(q,t,al)=>{c.save();c.translate(-dx*e*q,-dy*e*q);c.fillStyle=css(ramp(R,t),al);c.fill(S);c.restore()};
    c.save();c.clip(S);c.fillStyle=css(ramp(R,v+kk));c.fillRect(X-ww,Y-hh*2,ww*2,hh*3);st(1,v+kk*.6);st(2.6,v+kk*.3);st(5.2,v+kk*.1,.8);
    B(c,null,[X-ww*.5,Y-hh,ww,hh*.55],Math.round(5+ww/hh*2),css(ramp(R,v+kk*.55),.16),(r()*900|0)+3,dx*.35,hh*.34,hh*.04);B(c,null,[X-ww*.5,Y-hh*.6,ww,hh*.45],Math.round(5+ww/hh*2),css(ramp(R,v*.72),.18),(r()*900|0)+5,.04,hh*.5,hh*.05);
    if(!F)c.globalCompositeOperation='destination-out';const fo=F||'#000000';c.fillStyle=lg(c,0,Y-hh*.62,0,Y+hh*.06,[[0,css(fo,0)],[.55,css(fo,.5)],[1,css(fo,1)]]);c.fillRect(X-ww,Y-hh*.62,ww*2,hh*2);c.restore()}}
/* bande de mer de nuages : rangs de l'arrière vers l'avant ; o = {w,h,z,seed,R,lx,ly,larg,v,k,creux}. creux : la mer se creuse sous la lune, les masses montent sur les bords */
function bandeN(c,o){const {w,h,z,R}=o,r=rn(o.seed),K=x=>{const u=1-Math.min(1,Math.abs(o.lx-x)/o.larg);return u*u*(3-2*u)},ton=x=>ramp(R,o.v+.08+.42*o.k*K(x));let y=z*2.2,i=0;const tmp=mk(c.canvas.width,Math.ceil(z*3.4*c.getTransform().d)),qx=tmp.getContext('2d'),kk=c.getTransform().d;
  const G=al=>{const g=c.createLinearGradient(o.lx-o.larg,0,o.lx+o.larg,0);for(let j=0;j<=8;j++)g.addColorStop(j/8,css(ton(o.lx+(j/4-1)*o.larg),al));return g};
  for(;y<h+z*2;i++,y+=z*(1.02+r()*.3)){c.fillStyle=G(1);c.fillRect(0,y,w,h);
    const A=[];for(let x=-z*2+r()*z*3;x<w+z*3;){const b=1-o.creux*K(x)*.5,s=.55+Math.pow(r(),1.6)*1.1,W1=z*(4.2+r()*4)*(.7+.5*s);A.push([x,W1,Math.min(z*2.05,z*(.75+.85*s)*b*(i?.85:1)),(r()*9e4|0)+1,r()]);x+=W1*(.4+r()*.34)}
    A.sort((a,b)=>b[2]-a[2]);const y0=Math.floor((y-z*2.6)*kk)/kk;qx.setTransform(1,0,0,1,0,0);qx.clearRect(0,0,tmp.width,tmp.height);qx.setTransform(kk,0,0,kk,0,-y0*kk);A.forEach(([x,W1,h1,s,q],j)=>amas(qx,x,y+z*.3*(j/A.length),W1,h1,s,R,o.v*(.9+.16*q),o.k*(.32+.68*K(x)),[o.lx,o.ly]));c.drawImage(tmp,0,y0,tmp.width/kk,tmp.height/kk)}tmp.width=0}
/* banc étiré dans le ciel : sommet peint, base fondue ; il passe devant la lune sans bord coupé */
function bancN(c,x,y,w,h,seed,R,v,k,L){const e=mk(Math.ceil(w*1.3*D),Math.ceil(h*2.4*D)),q=e.getContext('2d');q.scale(D,D);amas(q,w*.65,h*1.7,w,h,seed,R,v,k,[L[0]-x+w*.65,L[1]-y+h*1.7],ramp(R,v));q.globalCompositeOperation='destination-out';
  q.fillStyle=lg(q,0,h*1.05,0,h*1.72,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);q.fillRect(0,h*1.05,w*1.3,h*2);q.fillStyle=lg(q,w*.1,0,w*1.2,0,[[0,'rgba(0,0,0,1)'],[.2,'rgba(0,0,0,0)'],[.8,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);q.fillRect(0,0,w*1.3,h*3);c.drawImage(e,x-w*.65,y-h*1.7,w*1.3,h*2.4);e.width=0}
