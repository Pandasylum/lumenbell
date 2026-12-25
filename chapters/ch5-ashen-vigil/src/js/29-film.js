/* ---------- outils des scènes de phase : entrées, fins, passages (planche docs/planches/c5-cines.html, validée) ----------
   Un temps de film étire, retient ou presse un plan (temps) ; la nuit se perce autour des lanternes (noirceur) ; un corps se découpe sur le jour (contreJour) ; la cendre passe devant l'objectif.
   Une scène de film E = { p plan, r son rendu, len, tf temps de film, SEC secousses, gr(T) tremblement, cj(T) contre-jour [ombre, liseré], nuit(T), trous(T, t) lumières [x, y, rayon, force], apres(c, T, t), pres(c, T) tout près de l'objectif, cam(T) }.
   Communs aux trois phases : les prendre dans SC5, jamais les recopier. */
const SC5=(()=>{
/* une lueur d'argent */const lueur=(c,x,y,r,a)=>{const g=c.createRadialGradient(x,y,2,x,y,r);g.addColorStop(0,'rgba(244,246,248,'+a+')');g.addColorStop(.4,'rgba(214,220,226,'+a*.4+')');g.addColorStop(1,'rgba(201,206,211,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};
/* rayons qui sortent d'une brèche : larges, doux, ils tournent à peine */
const rayons=(c,x,y,A,t,l,a)=>A.forEach((g,i)=>{const r=g+.07*Math.sin(t*.7+i*2.1),w=.05+.035*(i%3),L=l*(.72+.28*Math.sin(t*1.3+i*1.7)),g0=c.createRadialGradient(x,y,6,x,y,L);g0.addColorStop(0,'rgba(248,250,252,'+a+')');g0.addColorStop(.4,'rgba(226,232,238,'+a*.42+')');g0.addColorStop(1,'rgba(214,221,228,0)');c.fillStyle=g0;c.beginPath();c.moveTo(x+Math.cos(r+1.57)*5,y+Math.sin(r+1.57)*5);c.lineTo(x+Math.cos(r-w)*L,y+Math.sin(r-w)*L);c.lineTo(x+Math.cos(r+w)*L,y+Math.sin(r+w)*L);c.lineTo(x-Math.cos(r+1.57)*5,y-Math.sin(r+1.57)*5);c.fill()});
/* cadre, dans les limites du décor */
const cadre=(T,t)=>{let a=T[0],b=T[0];for(let i=0;i<T.length;i++)if(T[i][0]<=t){a=T[i];b=T[Math.min(i+1,T.length-1)]}const u=a===b?0:ez(S01(t,a[0],b[0]-a[0])),k=lp(a[1],b[1],u),m=599.5*(1-1/k);return[k,Math.max(480-m,Math.min(480+m,lp(a[2],b[2],u))),Math.max(270/k,Math.min(540-270/k,lp(a[3],b[3],u)))]};

const temps=K=>T=>{for(let i=1;i<K.length;i++)if(T<=K[i][0]){const a=K[i-1],b=K[i];return lp(a[1],b[1],(T-a[0])/(b[0]-a[0]))}const a=K[K.length-2],b=K[K.length-1];return b[1]+(T-b[0])*(b[1]-a[1])/(b[0]-a[0])};
/* contre-jours en cours, [ombre, liseré] : CJ le géant, AJ le vieil homme ; tous deux passent par ici dès qu'une scène le demande */let CJ=null,AJ=null;
{const d0=GT.draw,a0=AV.draw;GT.draw=(c,P,t,o)=>CJ&&CJ[0]+CJ[1]>.01?contreJour(c,CJ[0],CJ[1],z=>d0(z,P,t,o)):d0(c,P,t,o);AV.draw=(c,P,...r)=>AJ?contreJour(c,AJ[0],AJ[1],z=>a0(z,P,...r)):a0(c,P,...r)}
/* la nuit, percée de lumières */
const noirceur=(c,n,H,col)=>{if(n<.01)return;const M=brut.m(c),z=Math.hypot(M.a,M.b),o=toile(2,c),A=o.canvas;o.fillStyle=col||'#05060d';o.fillRect(0,0,A.width,A.height);o.globalCompositeOperation='destination-out';for(const [x,y,r,k] of H||[]){if(!(r>1)||!(k>0))continue;const q=new DOMPoint(x,y).matrixTransform(M),g=o.createRadialGradient(q.x,q.y,0,q.x,q.y,r*z);g.addColorStop(0,'rgba(0,0,0,'+Math.min(1,k)+')');g.addColorStop(.35,'rgba(0,0,0,'+Math.min(1,k)*.8+')');g.addColorStop(1,'rgba(0,0,0,0)');o.fillStyle=g;o.fillRect(q.x-r*z,q.y-r*z,2*r*z,2*r*z)}
  c.save();brut.id(c);c.globalAlpha=n;c.drawImage(A,0,0);c.restore()};
/* deux plans : la masse roule derrière les corps (dv 0), un filet bas passe devant leurs pieds (dv 1), plus près donc plus bas à l'image */
const ondeCendre=(c,x,y,d,k,seed,dv)=>{if(d<0||d>1.8)return;const bas=[0,7,2,9,4,8];for(let i=0;i<6;i++)for(const s of [-1,1]){const j=(i+(s>0?3:0))%6;if(dv)CD.bouffee(c,x+s*(70+i*104),y+13+bas[j],d-i*.075,86,17*k*(1-i*.09),seed+40+i*2+(s>0?1:0),{dur:.95,n:9,vx:s*120});else CD.bouffee(c,x+s*(46+i*92),y-20+bas[j],d-i*.065,100,64*k*(1-i*.1),seed+i*2+(s>0?1:0),{dur:1.1,n:17,vx:s*110})}
  if(!dv)for(let i=0;i<2;i++)LB.fx.onde(c,x,y,60+760*(1-Math.pow(1-cl((d-i*.09)/.7),2)),10+50*cl((d-i*.09)/.7),cl((d-i*.09)/.7),12-4*i,['#77808c','#eef1f2'],i*2)};
/* le Veilleur est poussé : il glisse, les pieds dans la cendre */
const pousse=(E,L)=>{const p=E.p,m0=p.mil,dx=T=>{let x=0;for(const [t0,k,d] of L)x-=k*ez(S01(T,t0,d||.4));return x};E.dx=dx;p.sansV=1;p.mil=(c,t,X)=>{if(m0)m0.call(p,c,t,X);const x=dx(E.T);for(const [t0,k] of L)CD.bouffee(c,HX+x+34,HY+5,E.T-t0-.04,30+k*1.6,12+k*.4,61,{dur:.9,n:9,vx:-40});c.save();c.translate(x,0);dessVeilleur(c,t,p,X);c.restore()}};
/* la cendre qu'un corps secoue : des flocons qui se détachent et tombent, jamais un ruban posé sur lui */
let EFFR=0;{const c0=D5.coulee;D5.coulee=(c,x,y,h,t,p,s)=>{if(!EFFR)return c0(c,x,y,h,t,p,s);s=s||1;const G=[],n=Math.round(9*Math.min(3,s)+1);for(let i=0;i<n;i++){const u=(t*(.75+.3*H2(i,71))+H2(i,72)+p*.37)%1,d=u*.95,Y=y-44+14*H2(i,73)+560*d*d;if(Y>y+h)continue;G.push([x+(H2(i,74)-.5)*46+(H2(i,75)-.5)*70*d,Y,(1.3+2.2*H2(i,76))*Math.min(1,s)*(1-u*.45),i+t*5])}CD.grains(c,G,.92,.95)}}
/* un choc en l'air, sur un corps : la poussière part de tous côtés, puis retombe. Aucune base plate */
const nuee=(c,x,y,d,r,seed,dur)=>{const D=dur||1.1,u=d/D;if(u<=0||u>=1)return;const e=1-Math.pow(1-u,3),B=[],G=[];for(let i=0;i<20;i++){const a=TAU*H2(i,seed),R=r*(.1+.75*H2(i,seed+1))*(.25+.75*e),k=(r*.3+7)*(.45+.9*H2(i,seed+2))*Math.sin(PI*Math.min(1,.28+u*.78));if(k>1)B.push([x+Math.cos(a)*R*1.1,y+Math.sin(a)*R*.85-r*.12*e+r*.75*u*u,k,i,Math.cos(a)<0?-1:1])}B.sort((p,q)=>p[1]-q[1]);CD.nuage(c,B,CD.jour(x)+.06,Math.min(.72,(1-u)*1.3));/* sa poudre fine, sans bord */{const X=x,Y=y+r*.5*u*u,q=r*(.7+.9*e),g=c.createRadialGradient(X,Y,0,X,Y,q),m=.34*Math.sin(PI*Math.min(1,.2+.8*u));g.addColorStop(0,'rgba(150,146,152,'+m+')');g.addColorStop(1,'rgba(150,146,152,0)');c.fillStyle=g;c.fillRect(X-q,Y-q,2*q,2*q)}for(let i=0;i<34;i++){const a=TAU*H2(i,seed+5),R=r*(.6+1.2*H2(i,seed+6))*e;G.push([x+Math.cos(a)*R,y+Math.sin(a)*R+r*1.7*u*u,(1.2+2.2*H2(i,seed+7))*(1-u*.6),i+d*8])}CD.grains(c,G,.85,Math.min(1,(1-u)*2))};
/* ce qui est posé au sol passe sous les corps ; ce qui vole passe devant. E.ondes [départ, x, force, graine], E.pous [départ, nombre, graine, trou], E.tas [départ, dessin(c, âge)] */
const plans=E=>{if(E.pl)return;E.pl=1;const p=E.p,s0=p.sol,v0=p.dev,W={};const X0=(o,X)=>W[o[0]]||(E.T<o[0]?0:W[o[0]]=typeof o[1]==='function'?o[1](X):o[1]);
  p.sol=(c,t,X)=>{if(s0)s0.call(p,c,t,X);const T=E.T;POUS.ici=1;for(const [a,n,g,z] of E.pous||[])poussiere(c,T,a,n,g,z);POUS.ici=0;for(const o of E.ondes||[])ondeCendre(c,X0(o,X),HY+5,T-o[0],o[2],o[3],0);for(const [a,f] of E.tas||[])if(T-a>=1.15)f(c,T-a)};
  p.dev=(c,t,X)=>{const T=E.T;EFFR=1;v0.call(p,c,t,X);EFFR=0;for(const [a,f] of E.tas||[])if(T>=a&&T-a<1.15)f(c,T-a);for(const o of E.ondes||[])ondeCendre(c,X0(o,X),HY+5,T-o[0],o[2],o[3],1)}};
/* le coup et la suite n'ont pas tout à fait la même pose : la fin du coup s'efface en un quart de seconde, sans saut */
const FONDU=.26;let TOILE=null;const fonduAv=(c,d,f)=>{if(d>=FONDU)return;const q=TOILE||(TOILE=document.createElement('canvas')),w=brut.l(c),h=c.canvas.height;if(q.width!==w||q.height!==h){q.width=w;q.height=h}const o=q.getContext('2d');o.setTransform(1,0,0,1,0,0);o.clearRect(0,0,w,h);o.setTransform(brut.m(c));o.save();f(o);o.restore();c.save();brut.id(c);c.globalAlpha=1-S01(d,0,FONDU);c.drawImage(q,0,0);c.restore()};
/* contre-jour : f est peint à part, assombri, et sa crête reprend la lumière du ciel */
const LC=[];const toile=(i,c)=>{const o=LC[i]||(LC[i]=document.createElement('canvas'));if(o.width!==brut.l(c)||o.height!==c.canvas.height){o.width=brut.l(c);o.height=c.canvas.height}const x=o.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,o.width,o.height);return x};
const contreJour=(c,om,re,f)=>{if(om<.01&&re<.01)return f(c);const M=brut.m(c),a=toile(0,c),b=toile(1,c),z=Math.hypot(M.a,M.b),A=a.canvas,B=b.canvas;a.save();a.setTransform(M);f(a);a.restore();a.setTransform(1,0,0,1,0,0);a.globalCompositeOperation='source-atop';
  b.drawImage(A,0,0);b.globalCompositeOperation='source-in';b.fillStyle='#f4f6f3';b.fillRect(0,0,B.width,B.height);b.globalCompositeOperation='destination-out';b.drawImage(A,-1.6*z,3.6*z);b.drawImage(A,1.2*z,3.6*z);
  a.fillStyle='rgba(13,15,26,'+om+')';a.fillRect(0,0,A.width,A.height);a.globalAlpha=re;a.drawImage(B,0,0);c.save();brut.id(c);c.drawImage(A,0,0);c.restore()};
/* ses yeux restent allumés dans l'ombre */
const regard=(c,G,P,t,k,h)=>{if(k<.05)return;const q=G.M(G.R([-56+Math.sin(t*.47)*2.2+P.tx,-306+Math.sin(t*1.15-.35)*3.2+P.ty]));c.save();c.translate(q[0],q[1]);c.rotate(P.tr+.018*Math.sin(t*.8));c.scale(P.s*.94,P.s*.94);lueur(c,-26,-32,h||90,.42*k);for(const E of [[[-57,-37],[-42,-30],[-43,-26.5],[-56,-32]],[[-24,-29],[9,-40.5],[8,-36],[-17,-25.5]]]){const my=E.reduce((a,z)=>a+z[1],0)/4;poly(c,E.map(z=>[z[0],my+(z[1]-my)*Math.min(1.12,k*1.12)]),'#fbfcfa')}c.restore()};
/* la cendre qui passe devant l'objectif : grosse, floue de vitesse, plus rapide que le décor */
const devantObjectif=(c,T,a,vx,vy,n,v)=>{if(a<=0)return;const G=[];for(let i=0;i<n;i++){const z=7+13*H2(i,71),k=.6+z*.05,x=((H2(i,72)*1400+vx*k*T)%1400+1400)%1400-220,y=((H2(i,73)*700+vy*k*T)%700+700)%700-80;G.push([x,y,z*.55,i+T*2.2*k])}c.save();c.globalAlpha*=a;CD.grains(c,G,v,.55);c.restore()};

/* la vue d'une scène : place [zoom, x, y] (repère de la planche) au milieu de l'écran, à la suite exacte de la place du combat (SCENE) quand le zoom vaut 1 */
const vue=(c,q)=>{const k=LB.motion.reduced()?1:q[0],x=k>1?q[1]:480,y=k>1?q[2]:270;c.translate(480+SCENE.dx,270+SCENE.dy);c.scale(k,k);c.translate(-x,-y)};
/* une scène entière, à l'instant T */
function peint(c,E,T,amb){plans(E);const vo=E.vo==null?-34:E.vo;POUS.y=vo;POUS.l=408-vo;POUS.ici=0;E.T=T;const t=E.tf(T),p=E.p,gr=E.gr?E.gr(T):0,[sx,sy]=secoue(T,E.SEC||[]);c.save();c.translate(sx+Math.sin(T*61)*gr,sy+Math.cos(T*73)*gr*.7);if(E.cj)CJ=E.cj(T);
  E.r(c,p,t,amb);CJ=null;
  if(gr>.1)gravier(c,T,gr,60,33,30,50);
  if(E.nuit)noirceur(c,E.nuit(T),E.trous(T,t,c));if(E.apres)E.apres(c,T,t,amb);c.restore();
  if(E.pres)pres(c,E.cam(T),()=>E.pres(c,T));POUS.y=70;POUS.l=310;POUS.ici=1}
/* tout près de l'objectif : plus grand et plus vite que le décor */
const pres=(c,q,f)=>{c.save();c.translate(q[1],q[2]);const k=Math.pow(q[0],.35)/q[0];c.scale(k,k);c.translate(-480,-270);f();c.restore()};
/* gravillons qui sautent sur les dalles quand la salle tremble (gr) : n, depuis x0, tous les dx, sur h de profondeur */
const gravier=(c,u,gr,x0,dx,n,h)=>{for(let i=0;i<n;i++){const x=x0+i*dx+9*H2(i,5),y=HY-14+h*H2(i,6),s=Math.abs(Math.sin(u*(17+6*H2(i,7))+i))*gr*(3+4*H2(i,8));c.fillStyle='rgba(5,6,11,.5)';c.fillRect(x-2,y+1,5,1.6);poly(c,[[x-2.6,y-s],[x,y-s-3],[x+2.8,y-s-.6],[x+.6,y-s+1.4]],T('pierre',.8))}};
return{lueur,rayons,cadre,temps,noirceur,ondeCendre,pousse,nuee,fonduAv,contreJour,regard,devantObjectif,pres,gravier,vue,peint,
  /* f dessine, la cendre tombe des corps en flocons */flocons(f){EFFR=1;f();EFFR=0},argente(q){AJ=q}}})();
