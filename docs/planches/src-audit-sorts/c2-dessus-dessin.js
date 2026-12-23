/* Par-dessus le dôme (planche audit-c2-dessus, règle de Kevin, 23 déc. 2026) : un sort qui balaie ne s'arrête jamais net. Dôme levé, il monte sur la courbe, passe par-dessus et redescend de l'autre côté ;
   sans dôme, il traverse le Veilleur. Raté (relâché trop tôt, fatigue) : le dôme se brise, la courbe tombe avec lui (z, 1 à 0) et le sort s'abat sur le Veilleur, touché à ce moment-là. NV.D : k, dôme levé (0 à 1) ; X, son centre dans le repère des maquettes ; H(x), hauteur à franchir en x ; coupe(c), interdit l'intérieur du dôme au dessin.
   Le dôme se forme en 0,27 s : la courbe à franchir monte avec lui, donc rien ne saute. */
const DM={chute:.14,bord:.12,R:136,mord:9,monte:.5,elan:1.45,patte:[185,.9],pont:32,leve:.2,sol:11,coule:.24,coupeG:.2,large:1.5,marge:3,pied:46,bosse:30,spot:.34,apres:.3,coupe:.14,nappe:[[34,'rgba(96,214,240,.42)'],[21,'rgba(150,240,255,.62)'],[10,'rgba(240,255,255,.92)']]};
NV.D={passe:()=>S.threats.find(h=>h.hold&&h.res==='ok'&&h.ts!=null&&(h.dir!==1||h.vg!=null)&&gt<h.ts+h.D+DM.apres),   // le sort vient de passer : le dôme peut tomber, la vague se repose en douceur, le rayon ne retombe pas sur lui
  /* dôme brisé : S.brise {t, k}. rate(th) : 0 rien à signaler, 1 le sort tombe, 2 il touche. Il faut qu'un dôme existe quand le sort est sur lui ; sans dôme, la règle du jeu suit son cours */
  z:()=>{const u=S.brise?(gt-S.brise.t)/DM.chute:1;return u<1?1-u*u:1},tombe:()=>!!S.brise&&gt-S.brise.t<DM.chute,
  rate(th){if(th.safe)return 0;if(th.br==null){const a=domeAlpha();if(gt<th.ta-(th.ts!=null?DM.bord:0)||gt>th.tb)return 0;if(S.held&&a>.25){th.dk=a;return 0}if(!th.dk)return 0;th.br=gt;const fat=S.domeBurst!=null&&gt-S.domeBurst<.1;S.brise={t:gt,k:th.dk,h:NV.D.choc(th),bleu:!fat&&!domeWarn()};if(!fat){S.domeBurst=gt;play('shatter');burst(HX,GY-50,28,'#bff0ff',8,.7);burst(HX,GY-50,12,'#ffffff',5,.5)}}
    return gt<Math.max(th.ta,th.br+DM.chute)?1:2},
  /* trop tard : le sort l'a touché et passe encore ; l'appui lève un dôme qui éclate aussitôt. Un seul coup compté */
  tard(){const th=S.threats.find(h=>h.hold&&h.res==='hit'&&gt<=h.tb);if(!th)return false;if(th.tard)return true;th.tard=gt;S.brise={t:gt,k:0,h:NV.D.choc(th),bleu:true};S.domeBurst=gt;play('shatter');burst(HX,GY-50,28,'#bff0ff',8,.7);burst(HX,GY-50,12,'#ffffff',5,.5);return true},
  /* où le sort pesait sur le dôme : c'est de là qu'il éclate (angle, 0 à droite, PI à gauche) */
  choc:th=>th.k==='wheel'?PI*.5:th.ts==null?PI*.42:Math.acos((th.dir===1?-1:1)*lp(.65,-1,cl((gt-th.ta)/(th.tb-th.ta)))),
  k:()=>{if(!window.__AP)return 0;if(NV.D.tombe())return S.brise.k;const h=NV.D.passe();return Math.max(domeAlpha(),h?1-cl((gt-h.okT)/DM.apres):0)},X:()=>HX-(LX-686),r:()=>DM.R*(1-Math.pow(1-NV.D.k(),3)),
  pt:(a,r)=>[NV.D.X()+Math.cos(a)*r,G-Math.sin(a)*r*NV.D.z()],
  H(x,m=0){const r=NV.D.r();if(r<8)return 0;const d=Math.abs(x-NV.D.X()),R=r+m,p=cl(1-Math.abs(d-R)/DM.pied);return(Math.sqrt(Math.max(0,R*R-d*d))+DM.bosse*NV.D.k()*p*p*(3-2*p)*(d>R?1:cl(1-(R-d)/DM.pied)))*NV.D.z()},
  /* rien ne se dessine dans le dôme, ni sur le pont qu'il couvre (son pied est une ellipse) */
  coupe(c,r=NV.D.r(),sol=DM.sol){const X=NV.D.X();c.beginPath();c.rect(-400,-500,2000,1200);if(r>8){c.moveTo(X-r,G+2);c.ellipse(X,G+2,r,r*NV.D.z(),0,PI,TAU);c.ellipse(X,G+2,r,sol,0,0,PI);c.closePath()}c.clip('evenodd')},
  sur:x=>NV.D.k()>.05&&Math.abs(x-NV.D.X())<DM.R};
/* ce qui coule sur le dôme se dessine devant lui, après lui : la lumière le chevauche. poser(f) range le dessin, avant(c) le pose une fois le dôme peint (18-hero-draw.js) */
let AV={g:-1,L:[]};NV.D.poser=(c,f)=>{if(AV.g!==gt)AV={g:gt,L:[]};const m=c.getTransform(),a=c.globalAlpha;AV.L.push(()=>{c.save();c.setTransform(m);c.globalAlpha=a;f();c.restore()})};
NV.D.avant=()=>{if(AV.g===gt)AV.L.forEach(f=>f());AV.L=[]};
/* la nappe : une seule épaisseur de lumière qui épouse la courbe de b0 à b1 et mord sur le bord du dôme ; pleine sous le rayon (h), elle s'amincit en s'éloignant et ondule en courant.
   g : épaisseur ; p0, p1 : 1 si ce bout finit en pointe, 0 s'il s'appuie sur le pont */
NV.D.nappe=(c,r,b0,b1,h,g,p0,p1,t)=>{if(b1-b0<.04)return;const n=44,cv=cl((b1-b0)/1.3),bout=lp(1.6,5,cv);g*=.12+.88*cv;for(const[w,col]of DM.nappe){c.fillStyle=col;c.beginPath();const out=[];for(let i=0;i<=n;i++){const v=i/n,a=lp(b0,b1,v),d=Math.abs(a-h),f=(p0?1-Math.pow(1-cl(v/.4),3):1)*(p1?1-Math.pow(v,bout):1),e=w*g*f*(.5+.5*Math.exp(-d*d*2.2))*(1+.13*Math.sin(d*9-t*19)+.07*Math.sin(d*21-t*31)),p=NV.D.pt(a,r+e);out.push(NV.D.pt(a,r-DM.mord*f));i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}for(let i=n;i>=0;i--)c.lineTo(out[i][0],out[i][1]);c.closePath();c.fill()}};
/* rayon : dès que sa tache touche le bord, la lumière monte sur la courbe et court devant lui. Le rayon se lève avec elle jusqu'à frôler le sommet, puis passe de l'autre côté et reprend le pont */
NV.D.rayon=(c,s,tx,w1,al,t)=>{const D=NV.D,X=D.X(),fini=D.passe(),r=(fini?DM.R:D.r())+DM.marge,z0=fini?cl((gt-fini.okT)/DM.coupe):0;if(D.k()<.06&&!fini||tx>X+r+w1)return false;const[ox,oy]=s,sx=ox-X,sy=G-oy,d=Math.hypot(sx,sy),ras=sy<60,
    aT=ras?.16:Math.atan2(sy,sx)+Math.acos(cl(r/d)),q=cl((X+r-tx)/(2*r)),m=1-Math.pow(1-cl(q/DM.monte),2),h=aT*m,u=cl((X+r+w1-tx)/(2*r+w1)),e=DM.spot,a0=Math.max(0,h-e),a1=Math.min(aT+.05,h+e),tete=PI*Math.min(1,Math.max(q,u*DM.elan)),dz=D.z(),px=(1-dz)*(tx-X-Math.cos(h)*r);   // px : dôme brisé, le pied du rayon rejoint le pont là où il en est
  if(tx>X+r){/* il touche encore le pont, au bord du dôme */c.save();D.coupe(c);NV.cone(c,s,tx,13,w1,al,t);c.restore()}
  else{c.save();c.globalAlpha*=al*(1-z0);D.coupe(c);const ras0=cl((q*PI-aT+.7)/.7),P=(u,v)=>{c.beginPath();c.moveTo(ox,oy-13*u);for(let i=0;i<=8;i++){const p=D.pt(lp(h+(a1-h)*v,h-(h-a0)*v,i/8),r+1+30*v*ras0*(1-i/8));c.lineTo(p[0]+px,p[1])}c.lineTo(ox,oy+13*u);c.closePath()},B=D.pt(h,r),g=c.createLinearGradient(ox,oy,B[0],B[1]);
    c.globalCompositeOperation='screen';g.addColorStop(0,'rgba(96,214,240,.62)');g.addColorStop(1,'rgba(96,214,240,.3)');P(1.15,1);c.fillStyle=g;c.fill();P(.8,.68);c.fillStyle='rgba(150,240,255,.36)';c.fill();P(.42,.3);c.globalCompositeOperation='source-over';c.fillStyle='rgba(238,255,255,.82)';c.fill();
    c.fillStyle='#f4ffff';c.beginPath();for(let i=0;i<16;i++){const u=(H1(i,1)+t*(.10+.12*H1(i,2)))%1,q=(H1(i,3)*2-1)*lp(10,30,u),x=lp(ox,B[0],u)+q*.4,y=lp(oy,B[1],u)+q,z=(.5+1.2*H1(i,4))*Math.sin(PI*u);c.moveTo(x+z,y);c.arc(x,y,z,0,TAU)}c.fill();c.restore()}
  if(tx<X-r){/* sorti de l'autre côté : il court sur le pont */c.save();D.coupe(c);c.globalAlpha*=al*dz;const y=G+3,x0=lp(X-r+6,Math.min(X-r+6,tx+130),z0),L=x0-tx;for(const[w,col]of DM.nappe){c.fillStyle=col;c.beginPath();c.moveTo(x0,y-w*.4*(1-z0));c.quadraticCurveTo(x0-L*.5,y-w*.3,tx-14,y);c.quadraticCurveTo(x0-L*.5,y+w*.24,x0,y+w*.28*(1-z0));c.fill()}
    c.fillStyle='rgba(150,240,255,.42)';c.beginPath();c.ellipse(tx,y+1,w1,w1*.15+2,0,0,TAU);c.fill();c.fillStyle='rgba(242,255,255,.85)';c.beginPath();c.ellipse(tx,y+1,w1*.5,w1*.07+1.4,0,0,TAU);c.fill();c.restore()}
  D.poser(c,()=>{c.globalAlpha*=al;
    /* du bord où il est monté jusqu'à la tête, qui court devant lui ; le rayon parti, la queue suit */
    const b0=lp(0,PI,z0);D.nappe(c,r,b0,tete,h,DM.large*(.5+.5*dz),z0>0,tete<PI-.02,t);
    c.fillStyle='#eaffff';c.beginPath();for(let i=0;i<18;i++){const f=(t*2.3+i/18)%1,a=lp(Math.max(b0,h*.7),tete,H1(i,7))+f*.3,p=D.pt(Math.min(PI,a),r+10+Math.sin(PI*f)*(14+34*H1(i,8))),z=(1-f)*2.6;c.moveTo(p[0]+z,p[1]);c.arc(p[0],p[1],z,0,TAU)}c.fill();
    const p=D.pt(Math.max(h,.05),r+6);lueur(c,p[0]+px,p[1],52,'214,250,255',.7*(1-z0))});
  lueur(c,ox,oy,13*3.6+16,'200,250,255',.85*al*(1-z0));return true};
/* faisceau géant : il ne bouge pas, il s'écrase sur le dôme tant qu'on tient. Rien n'entre : la lumière coule par-dessus, redescend dans son dos et court sur le pont ; le reste glisse devant */
let GE=0;NV.D.geant=(c,s,tx,w1,t,th)=>{const D=NV.D,fini=th.res==='ok'&&gt>=th.tb;if(!window.__AP||D.k()<.06&&!fini)return false;if(S.domeT0!=null&&!fini)GE=Math.max(th.ta,S.domeT0+DM.leve);
  const X=D.X(),r=DM.R*(fini?1:1-Math.pow(1-D.k(),3))+DM.marge,z=fini?cl((gt-th.tb)/DM.coupeG):0,al=1-z,u=cl((gt-GE)/DM.coule),k=u*u*(3-2*u),[ox,oy]=s,dx=tx-ox,dy=G-oy,l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l,fx=ox-X,fy=oy-G,b=fx*ux+fy*uy,q=Math.sqrt(Math.max(0,b*b-(fx*fx+fy*fy-r*r))),h=Math.atan2(-(fy+uy*(-b-q)),fx+ux*(-b-q));
  if(al>0){c.save();D.coupe(c,r,DM.pont);NV.cone(c,s,tx,24,w1,al,t,G+6);c.restore()}
  c.save();D.coupe(c,r-1);c.globalAlpha*=al;
  /* la nappe : épaisse sous le choc, elle s'amincit au sommet et descend dans son dos ; une autre, plus courte, glisse vers l'avant */
  D.poser(c,()=>{c.globalAlpha*=al;D.nappe(c,r,lp(h,0,k),lp(h,PI,k),h,DM.large*k*(.5+.5*D.z()),k<1,k<1,t)});
  /* elle court ensuite sur le pont, des deux côtés */
  const v=cl((gt-GE-DM.coule*.8)/.3);if(v>0)for(const[d,L]of[[-1,250],[1,120]]){const x0=X+d*(r-3);for(const[w,col]of DM.nappe){const x1=x0+d*L*v*(.7+.3*w/34)*(1+.05*Math.sin(t*13+w)),y=G+5;c.fillStyle=col;c.beginPath();c.moveTo(x0,y-w*.62);c.quadraticCurveTo(lp(x0,x1,.45),y-w*.22-3*Math.sin(t*17),x1,y);c.quadraticCurveTo(lp(x0,x1,.5),y+w*.3,x0,y+w*.34);c.fill()}}
  /* gouttes de lumière arrachées au choc et le long de la courbe */
  c.fillStyle='#eaffff';c.beginPath();for(let i=0;i<30;i++){const f=(t*(1.5+H1(i,2))+i*.618)%1,a=lp(h+(H1(i,7)-.5)*.5,H1(i,9)<.68?PI:0,f*.8*k),p=D.pt(a,r+8+Math.sin(PI*f)*(18+44*H1(i,8))),y=(1-f)*2.8;c.moveTo(p[0]+y,p[1]);c.arc(p[0],p[1],y,0,TAU)}c.fill();c.restore();
  const p=D.pt(h,r+4);lueur(c,p[0],p[1],120,'214,250,255',.75*al);return true};
/* ancre : elle se soulève tout entière. Croisée, deux pattes, organeau : aucun de ces points ne descend sous la courbe. g : la prise ; sh : son angle ; l : de la prise à la croisée */
NV.D.leve=(g,sh,l)=>{const D=NV.D;if(D.r()<8)return 0;const K=[g[0]+Math.cos(sh)*l,g[1]+Math.sin(sh)*l],P=[[...K,34],[...g,30]];for(const a of[-1,1]){const b=sh+PI+a*DM.patte[1];P.push([K[0]+Math.cos(b)*DM.patte[0],K[1]+Math.sin(b)*DM.patte[0],8])}
  let h=0;for(const[x,y,m]of P){const v=D.H(x,m);if(v>0)h=Math.max(h,v-(G-y))}return h};
/* roue : son moyeu reste à un rayon de la courbe, cloches comprises ; ce qu'il faut lui ajouter en hauteur */
NV.D.roue=(x,h)=>{const r=NV.D.r();if(r<8)return 0;const R=r+116,d=x-NV.D.X();return Math.max(0,Math.sqrt(Math.max(0,R*R-d*d))-h)*NV.D.z()};
/* vague : la même vague, portée tranche par tranche par la courbe du dôme ; elle s'amincit au sommet et se referme derrière lui. porte(c, g, z, haut, peins) : tout dessin tenu entre g et z, haut au-dessus du pont */
let VD=null;NV.D.vague=(c,x,h,al,dir,peins)=>NV.D.porte(c,x-h*1.1,x+h*3.3,h*1.45,peins);
NV.D.porte=(c,g,z,haut,peins)=>{const D=NV.D,X=D.X(),M=DM.R+DM.pied+8;if(D.k()<.06||z<X-M||g>X+M)return false;
  const m=c.getTransform(),s=Math.hypot(m.a,m.b),bw=Math.ceil((z-g)*s),bas=26,bh=Math.ceil((haut+bas)*s);if(!VD)VD=document.createElement('canvas');if(VD.width<bw||VD.height<bh){VD.width=Math.max(VD.width,bw);VD.height=Math.max(VD.height,bh)}
  const o=VD.getContext('2d');o.setTransform(1,0,0,1,0,0);o.clearRect(0,0,VD.width,VD.height);o.setTransform(s,0,0,s,-g*s,(haut-G)*s);peins(o);
  c.save();D.coupe(c);const f=D.passe()?cl(D.k()*1.15):1,A=c.globalAlpha,tr=(a,b,dy,k)=>{a=Math.max(a,g);b=Math.min(b,z);if(b-a<=0)return;c.drawImage(VD,(a-g)*s,0,(b-a)*s,bh,a,G+bas-(haut+bas)*k-dy,b-a+.35,(haut+bas)*k)};
  tr(g,X-M,0,1);tr(X+M,z,0,1);for(let u=X-M;u<X+M;u+=2){const y=D.H(u+1,DM.marge);c.globalAlpha=y>DM.bosse?A*f:A;tr(u,u+2,y>0?y+bas*.5*cl(y/40):0,1-.38*cl(y/DM.R))}c.restore();return true};
