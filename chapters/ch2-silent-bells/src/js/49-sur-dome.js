/* ---------- par-dessus le dôme : le dessin des sorts tenus, aux trois phases (planches c2-dessus, c2-tenirs, c2-tenir-tot ; docs/decisions/2026-12-23-c2-tenirs.md) ----------
   Dôme levé, le sort monte sur la courbe, passe par-dessus et redescend de l'autre côté ; rien n'entre dans le dôme. Dôme brisé (39-tenirs.js), la courbe tombe avec lui (z, 1 à 0) et le sort s'abat.
   Le dôme se forme en 0,27 s : la courbe à franchir monte avec lui, donc rien ne saute.
   Repère des maquettes (sol G = 424, tour TX = 686) ; X = le centre du dôme dans ce repère. H(x) : hauteur à franchir en x ; coupe(c) : interdit l'intérieur du dôme au dessin.
   Réglages (px, s, rad) : mord, la nappe mord sur le bord ; monte, elan, large, coupe : le rayon qui grimpe ; pied, bosse : la pente d'approche ; pente, fond : l'eau quitte le dôme en douceur ;
   ancre : son contour, passe : le temps qu'elle met à passer, corps : où elle en est quand elle touche le Veilleur, reprend : pour finir sa course ; roue : son rayon ; leve, coule, coupeG, pont : le faisceau géant ; queue, queueF : part de la vague sortie du dôme à la fin du tenir (en hauteurs) ; tasse : ce que la lame de fond perd en passant. */
const SUR=(()=>{const{TAU,PI,cl,lp,G,H1,lueur}=NV,R=DOME_R;
const Z={marge:3,sol:11,mord:9,monte:.5,elan:1.45,large:1.5,coupe:.14,pied:46,bosse:30,pente:.66,fond:26,ancre:[[28,18],[8,56],[-20,98],[-42,124],[-86,124],[-66,-104],[-24,-96],[14,-22],[-132,34],[-132,-34],[-202,8]],passe:.4,corps:.56,reprend:.24,roue:116,leve:.2,coule:.24,coupeG:.2,pont:32,queue:.9,queueF:1.5,tasse:[.25,.5],
  nappe:[[34,'rgba(96,214,240,.42)'],[21,'rgba(150,240,255,.62)'],[10,'rgba(240,255,255,.92)']]};
/* l'état du dôme, lu une fois par image (au combat, et dans l'entrée de la phase III où le Veilleur montre le geste) : k, dôme levé (0 à 1) ; z, sa hauteur s'il tombe ; r, son rayon ; X, son centre ; pa, le sort qui vient de passer (le dôme reste sous lui, il ne retombe pas) */
let E={t:null};
function etat(){if(E.t===gt&&E.s===S&&E.h===S.held)return E;
  const tombe=domeTombe(),u=S.brise?(gt-S.brise.t)/TENIR.chute:1,en=DEC.RECIFS.passe(),fin=en?S.cine.t0+CINE_P3.guard.passe:0,pa=en?(gt>=fin&&gt<fin+TENIR.apres?{okT:fin}:null):S.cine?null:S.threats.find(h=>h.hold&&h.res==='ok'&&gt<(h.ts!=null?h.ts+h.D:h.k==='giant'?h.tb:-9)+TENIR.apres);
  const k=S.cine&&!en?0:tombe?S.brise.k:Math.max(domeAlpha(),pa?1-cl((gt-pa.okT)/TENIR.apres):0);
  return E={t:gt,s:S,h:S.held,k,z:u>=1?1:1-u*u,r:R*(1-Math.pow(1-k,3)),X:HX-(LX-NV.TX),pa}}
const pt=(a,r)=>{const e=etat();return[e.X+Math.cos(a)*r,G-Math.sin(a)*r*e.z]};
function H(x,m=0){const e=etat(),r=e.r;if(r<8)return 0;const d=Math.abs(x-e.X),q=r+m,p=cl(1-Math.abs(d-q)/Z.pied);return(Math.sqrt(Math.max(0,q*q-d*d))+Z.bosse*e.k*p*p*(3-2*p)*(d>q?1:cl(1-(q-d)/Z.pied)))*e.z}
/* rien ne se dessine dans le dôme, ni sur le pont qu'il couvre (son pied est une ellipse) */
function coupe(c,r=etat().r,sol=Z.sol){const{X,z}=etat();c.beginPath();c.rect(-400,-500,2000,1200);if(r>8){c.moveTo(X-r,G+2);c.ellipse(X,G+2,r,r*z,0,PI,TAU);c.ellipse(X,G+2,r,sol,0,0,PI);c.closePath()}c.clip('evenodd')}
const sur=x=>{const e=etat();return e.k>.05&&Math.abs(x-e.X)<R};
/* ce qui coule sur le dôme se dessine devant lui : poser(f) range le dessin, avant() le pose une fois le dôme peint (18-hero-draw.js) */
let AV=[],avT=null;
function poser(c,f){if(avT!==gt){avT=gt;AV=[]}const m=c.getTransform(),a=c.globalAlpha;AV.push(()=>{c.save();c.setTransform(m);c.globalAlpha=a;f();c.restore()})}
function avant(){if(avT===gt)AV.forEach(f=>f());AV=[]}
/* la nappe : une seule épaisseur de lumière qui épouse la courbe de b0 à b1 et mord sur le bord du dôme ; pleine sous le rayon (h), elle s'amincit en s'éloignant et ondule en courant.
   g : épaisseur ; p0, p1 : ce bout finit en pointe, sinon il s'appuie sur le pont */
function nappe(c,r,b0,b1,h,g,p0,p1,t){if(b1-b0<.04)return;const n=44,cv=cl((b1-b0)/1.3),bout=lp(1.6,5,cv);g*=.12+.88*cv;
  for(const[w,col]of Z.nappe){c.fillStyle=col;c.beginPath();const bas=[];
    for(let i=0;i<=n;i++){const v=i/n,a=lp(b0,b1,v),d=Math.abs(a-h),f=(p0?1-Math.pow(1-cl(v/.4),3):1)*(p1?1-Math.pow(v,bout):1),e=w*g*f*(.5+.5*Math.exp(-d*d*2.2))*(1+.13*Math.sin(d*9-t*19)+.07*Math.sin(d*21-t*31)),p=pt(a,r+e);bas.push(pt(a,r-Z.mord*f));i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}
    for(let i=n;i>=0;i--)c.lineTo(bas[i][0],bas[i][1]);c.closePath();c.fill()}}
/* rayon qui balaie vers la gauche : dès que sa tache touche le bord, la lumière monte sur la courbe et court devant lui. Le rayon se lève avec elle jusqu'à frôler le sommet, puis passe de l'autre côté et reprend le pont.
   Rend faux tant qu'il n'est pas au dôme : le dessin du jeu suffit */
function versGauche(c,s,tx,w1,al,t){const e=etat(),X=e.X,fini=e.pa,r=(fini?R:e.r)+Z.marge,z0=fini?cl((gt-fini.okT)/Z.coupe):0;if(e.k<.06&&!fini||tx>X+r+w1)return false;
  const[ox,oy]=s,sx=ox-X,sy=G-oy,d=Math.hypot(sx,sy),ras=sy<60,aT=ras?.16:Math.atan2(sy,sx)+Math.acos(cl(r/d)),q=cl((X+r-tx)/(2*r)),h=RPR.haut(aT)*(1-Math.pow(1-cl(q/Z.monte),2)),u=cl((X+r+w1-tx)/(2*r+w1)),
    tete=PI*Math.min(1,Math.max(q,u*Z.elan)),dz=e.z,px=(1-dz)*(tx-X-Math.cos(h)*r);   // px : dôme brisé, le pied du rayon rejoint le pont là où il en est
  if(tx>X+r){/* il touche encore le pont, au bord du dôme */c.save();coupe(c);NV.cone(c,s,tx,13,w1,al,t);c.restore()}
  else{c.save();c.globalAlpha*=al*(1-z0);coupe(c);const B=pt(h,r),g=c.createLinearGradient(ox,oy,B[0],B[1]),
      P=(u,v)=>RPR.pied(c,ox,oy,[B[0]+px,B[1]],w1,u,v);
    c.globalCompositeOperation='screen';g.addColorStop(0,'rgba(96,214,240,.62)');g.addColorStop(1,'rgba(96,214,240,.3)');P(1.15,1);c.fillStyle=g;c.fill();P(.8,.68);c.fillStyle='rgba(150,240,255,.36)';c.fill();P(.42,.3);c.globalCompositeOperation='source-over';c.fillStyle='rgba(238,255,255,.82)';c.fill();
    c.fillStyle='#f4ffff';c.beginPath();for(let i=0;i<16;i++){const u=(H1(i,1)+t*(.10+.12*H1(i,2)))%1,q=(H1(i,3)*2-1)*lp(10,30,u),x=lp(ox,B[0],u)+q*.4,y=lp(oy,B[1],u)+q,z=(.5+1.2*H1(i,4))*Math.sin(PI*u);c.moveTo(x+z,y);c.arc(x,y,z,0,TAU)}c.fill();c.restore()}
  if(tx<X-r){/* sorti de l'autre côté : il court sur le pont */c.save();coupe(c);c.globalAlpha*=al*dz;const y=G+3,x0=lp(X-r+6,Math.min(X-r+6,tx+130),z0),L=x0-tx;
    for(const[w,col]of Z.nappe){c.fillStyle=col;c.beginPath();c.moveTo(x0,y-w*.4*(1-z0));c.quadraticCurveTo(x0-L*.5,y-w*.3,tx-14,y);c.quadraticCurveTo(x0-L*.5,y+w*.24,x0,y+w*.28*(1-z0));c.fill()}
    c.fillStyle='rgba(150,240,255,.42)';c.beginPath();c.ellipse(tx,y+1,w1,w1*.15+2,0,0,TAU);c.fill();c.fillStyle='rgba(242,255,255,.85)';c.beginPath();c.ellipse(tx,y+1,w1*.5,w1*.07+1.4,0,0,TAU);c.fill();c.restore()}
  poser(c,()=>{c.globalAlpha*=al;
    /* du bord où il est monté jusqu'à la tête, qui court devant lui ; le rayon parti, la queue suit */
    const b0=lp(0,PI,z0);nappe(c,r,b0,tete,h,Z.large*(.5+.5*dz),z0>0,tete<PI-.02,t);
    c.fillStyle='#eaffff';c.beginPath();for(let i=0;i<18;i++){const f=(t*2.3+i/18)%1,a=lp(Math.max(b0,h*.7),tete,H1(i,7))+f*.3,p=pt(Math.min(PI,a),r+10+Math.sin(PI*f)*(14+34*H1(i,8))),z=(1-f)*2.6;c.moveTo(p[0]+z,p[1]);c.arc(p[0],p[1],z,0,TAU)}c.fill();
    const p=pt(Math.max(h,.05),r+6);lueur(c,p[0]+px,p[1],52,'214,250,255',.7*(1-z0))});
  lueur(c,ox,oy,35,'200,250,255',.85*al*(1-z0));return true}
/* rayon qui balaie vers la droite (il part de derrière le Veilleur) : le dôme l'arrête là où il le touche, la lumière monte dans son dos, court par-dessus et redescend devant */
function versDroite(c,s,tx,w1,al,t){const e=etat(),X=e.X,fini=e.pa,r=(fini?R:e.r)+Z.marge,z0=fini?cl((gt-fini.okT)/Z.coupe):0;if(e.k<.06&&!fini||tx>X+r+w1&&!fini)return false;
  c.save();coupe(c);NV.cone(c,s,tx,13,w1,al,t);c.restore();if(tx<X-r-w1)return true;
  const q=cl((tx-X+r)/(2*r)),u=cl((tx-X+r+w1)/(2*r+w1)),tete=PI*(1-Math.min(1,Math.max(q,u*Z.elan))),h=PI*(1-q);
  poser(c,()=>{c.globalAlpha*=al;nappe(c,r,tete,lp(PI,0,z0),h,Z.large*(.5+.5*e.z),tete>.02,z0>0,t);
    c.fillStyle='#eaffff';c.beginPath();for(let i=0;i<18;i++){const f=(t*2.3+i/18)%1,a=lp(lp(PI,0,z0),tete,H1(i,7))-f*.3,p=pt(Math.max(0,a),r+10+Math.sin(PI*f)*(14+34*H1(i,8))),z=(1-f)*2.6;c.moveTo(p[0]+z,p[1]);c.arc(p[0],p[1],z,0,TAU)}c.fill()});
  return true}
const rayon=(c,s,tx,w1,al,t)=>(S.threats.some(h=>h.k==='beam'&&h.dir===1&&gt>=h.ts&&gt<=h.ts+h.D+TENIR.apres)?versDroite:versGauche)(c,s,tx,w1,al,t);
/* faisceau géant : il ne bouge pas, il s'écrase sur le dôme tant qu'on tient. Rien n'entre : la lumière coule par-dessus, redescend dans son dos et court sur le pont ; le reste glisse devant */
let GE=0;
function geant(c,s,tx,w1,t,th){const e=etat(),fini=th.res==='ok'&&gt>=th.tb;if(e.k<.06&&!fini)return false;if(S.domeT0!=null&&!fini)GE=Math.max(th.ta,S.domeT0+Z.leve);
  const X=e.X,r=(fini?R:e.r)+Z.marge,al=1-(fini?cl((gt-th.tb)/Z.coupeG):0),u=cl((gt-GE)/Z.coule),k=u*u*(3-2*u),[ox,oy]=s,dx=tx-ox,dy=G-oy,l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l,fx=ox-X,fy=oy-G,b=fx*ux+fy*uy,q=Math.sqrt(Math.max(0,b*b-(fx*fx+fy*fy-r*r))),h=Math.atan2(-(fy+uy*(-b-q)),fx+ux*(-b-q));   // h : où l'axe du faisceau touche le dôme
  if(al>0){c.save();coupe(c,r,Z.pont);NV.cone(c,s,tx,24,w1,al,t,G+6);c.restore()}
  c.save();coupe(c,r-1);c.globalAlpha*=al;
  /* la nappe : épaisse sous le choc, elle s'amincit au sommet et descend dans son dos ; une autre, plus courte, glisse vers l'avant */
  poser(c,()=>{c.globalAlpha*=al;nappe(c,r,lp(h,0,k),lp(h,PI,k),h,Z.large*k*(.5+.5*e.z),k<1,k<1,t)});
  /* elle court ensuite sur le pont, des deux côtés */
  const v=cl((gt-GE-Z.coule*.8)/.3);if(v>0)for(const[d,L]of[[-1,250],[1,120]]){const x0=X+d*(r-3);for(const[w,col]of Z.nappe){const x1=x0+d*L*v*(.7+.3*w/34)*(1+.05*Math.sin(t*13+w)),y=G+5;c.fillStyle=col;c.beginPath();c.moveTo(x0,y-w*.62);c.quadraticCurveTo(lp(x0,x1,.45),y-w*.22-3*Math.sin(t*17),x1,y);c.quadraticCurveTo(lp(x0,x1,.5),y+w*.3,x0,y+w*.34);c.fill()}}
  /* gouttes de lumière arrachées au choc et le long de la courbe */
  c.fillStyle='#eaffff';c.beginPath();for(let i=0;i<30;i++){const f=(t*(1.5+H1(i,2))+i*.618)%1,a=lp(h+(H1(i,7)-.5)*.5,H1(i,9)<.68?PI:0,f*.8*k),p=pt(a,r+8+Math.sin(PI*f)*(18+44*H1(i,8))),y=(1-f)*2.8;c.moveTo(p[0]+y,p[1]);c.arc(p[0],p[1],y,0,TAU)}c.fill();c.restore();
  const p=pt(h,r+4);lueur(c,p[0],p[1],120,'214,250,255',.75*al);return true}
/* ancre : elle s'appuie sur le dôme et glisse dessus. Son vrai contour (Z.ancre, repère de la croisée, verge vers -x) : le point le plus enfoncé touche la courbe, rien ne descend dessous.
   g : la prise ; sh : son angle ; l : de la prise à la croisée. Rend de combien la soulever ; leve.p : le point qui frotte */
function leve(g,sh,l){leve.p=null;const e=etat();if(e.r<8)return 0;const a=Math.cos(sh),b=Math.sin(sh),x0=g[0]+a*l,y0=g[1]+b*l;let h=0;
  for(const[u,v]of Z.ancre){const x=x0+u*a-v*b,y=y0+u*b+v*a,d=x-e.X,k=(e.r+Z.marge)**2-d*d;if(k<=0)continue;const m=Math.sqrt(k)*e.z-(G-y);if(m>h){h=m;leve.p=[x,G-Math.sqrt(k)*e.z]}}return h}
/* l'avance de l'ancre sur le dôme (u : 0 au bord, 1 passée ; libre(u) : sa course sans dôme). Tenue, elle racle à vitesse égale. Dôme brisé, elle retombe et arrive sur lui quand le coup compte, puis reprend sa course */
function racle(u,libre,th){const e=etat(),q=libre(u);if(!th||e.k<.02&&th.br==null)return q;const tenu=v=>lp(libre(v),v,cl(e.k*1.3));if(th.br==null)return tenu(u);
  const ub=cl((th.br-th.ta)/Z.passe),de=ub,vers=Math.max(Z.corps,Math.min(ub,Z.corps+.12)),v=(gt-th.br)/TENIR.chute;return v<1?lp(de,vers,v*v):lp(vers,1,cl((v-1)*TENIR.chute/Z.reprend)**.7)}
/* roue : son moyeu reste à un rayon de la courbe, cloches comprises ; ce qu'il faut lui ajouter en hauteur */
function roue(x,h){const e=etat();if(e.r<8)return 0;const q=e.r+Z.roue,d=x-e.X;return Math.max(0,Math.sqrt(Math.max(0,q*q-d*d))-h)*e.z}
/* vague : la même vague, portée par la courbe du dôme ; elle s'amincit au sommet et se referme derrière lui. L'eau quitte le dôme en pente douce, jamais à pic ; ce qui est sous elle se remplit de sa propre masse.
   porte(c, g, z, haut, ep, peins) : tout dessin tenu entre g et z, haut au-dessus du pont ; ep(x), sa hauteur à cet endroit. Colonnes calées sur les pixels de l'écran, inclinées selon la courbe : aucun joint */
const PROF=[[-.6,0],[-.5,.5],[-.3,.92],[.2,1.07],[.45,1],[.7,.8],[1.05,.36],[1.4,.18],[1.8,.08],[2.7,0]];
const profil=v=>{if(v<=PROF[0][0]||v>=2.7)return 0;let i=1;while(v>PROF[i][0])i++;const a=PROF[i-1],b=PROF[i];return lp(a[1],b[1],(v-a[0])/(b[0]-a[0]))};
function pente(x){const e=etat(),r=e.r;if(r<8)return 0;const q=r+Z.marge,d=Math.abs(x-e.X),a=Z.pente,d0=q*Math.cos(a);if(d<=d0)return Math.sqrt(q*q-d*d)*e.z;const y=q*Math.sin(a)-(d-d0)/Math.tan(a),w=Z.fond*e.k;return(y>w?y:y<-w?0:(y+w)*(y+w)/(4*w))*e.z}
const calque=NV.reserve(new Map()),toile=(n,w,h)=>{let e=calque.get(n);if(!e)calque.set(n,e=NV.toile(w,h));if(e.width<w)e.width=w;if(e.height<h)e.height=h;return e};
function porte(c,g,z,haut,ep,peins){const e=etat(),X=e.X,M=R*1.62;if(e.k<.06||z<X-M||g>X+M)return false;
  const m=c.getTransform(),s=Math.hypot(m.a,m.b),px=u=>Math.round(m.a*u+m.e),un=q=>(q-m.e)/m.a,q0=px(g),bw=px(z)-q0+1,bas=26,bh=Math.ceil((haut+bas)*s),V=toile('vague',bw,bh),o=V.getContext('2d');
  o.setTransform(1,0,0,1,0,0);o.clearRect(0,0,V.width,V.height);o.setTransform(s,0,0,s,m.e-q0,(haut-G)*s);peins(o);
  c.save();coupe(c);const f=e.pa?cl(e.k*1.15):1,qa=Math.max(q0,px(X-M)),qb=Math.min(q0+bw-1,px(X+M)),plat=(a,b)=>{if(b>a)c.drawImage(V,a-q0,0,b-a,bh,un(a),G-haut,(b-a)/m.a,haut+bas)};plat(q0,qa);plat(qb,q0+bw-1);
  /* en dessous de la mi-hauteur, la masse est étirée jusqu'au pont ; au-dessus, la vague garde sa forme.
     Les colonnes se posent sur un second calque en additionnant (lighter) : deux bords voisins font un plein, donc aucune raie. L'écume au pied n'est pas étirée */
  const pas=3,B=R+Z.marge+4,hh=Math.ceil((haut+B+bas)*s),lw=qb-qa;
  if(lw>0){const W2=toile('courbe',lw,hh),v=W2.getContext('2d'),mince=h=>1-.38*cl(h/R),Y=y=>(haut+B+y)*s;v.setTransform(1,0,0,1,0,0);v.globalAlpha=1;v.globalCompositeOperation='source-over';v.clearRect(0,0,W2.width,W2.height);v.globalCompositeOperation='lighter';
    /* chaque colonne est inclinée selon la ligne de crête (h, sa hauteur ici) : c'est elle qui doit être continue */
    let e0=pente(un(qa));for(let a=qa;a<qb;a+=pas){const n=Math.min(pas,qb-a),e1=pente(un(a+n)),h=ep(un(a+n/2)),sy=Math.round((haut-.5*h)*s),k0=mince(e0),k1=mince(e1),k=(k0+k1)/2,y0=Y(-e0-h*k0),i=(Y(-e1-h*k1)-y0)/n,t=y0-(haut-h)*k*s,b=t+sy*k;v.globalAlpha=1-(1-f)*cl(Math.max(e0,e1)/40);
      v.setTransform(1,i,0,1,a-qa,t);v.drawImage(V,a-q0,0,n,sy,0,0,n,b-t);v.globalAlpha*=cl((h-4)/14);v.setTransform(1,i,0,1,a-qa,b);if(h>4)v.drawImage(V,a-q0,sy,n,bh-sy,0,0,n,Math.max(1,hh-b));e0=e1}
    c.drawImage(W2,0,0,lw,hh,un(qa),G-haut-B,lw/m.a,hh/s)}
  c.restore();return true}
/* la vague du Phare (42-p3-da.js) */
const vague=(c,x,h,peins)=>porte(c,x-h*1.1,x+h*3.3,h*1.45,u=>h*profil((u-x)/h),peins);
/* les vagues des phases I et II se dessinent dans le repère du jeu : f() peint, la vague est posée sur la courbe du dôme, ou telle quelle s'il n'y en a pas */
const DX=()=>LX-NV.TX,DY=()=>GY-G;
function portee(g,z,haut,ep,f){ctx.save();ctx.translate(DX(),DY());const ok=porte(ctx,g-DX(),z-DX(),haut,u=>ep(u+DX()),o=>{const c=ctx;ctx=o;o.save();o.translate(-DX(),-DY());try{f()}finally{o.restore();ctx=c}});ctx.restore();if(!ok)f()}
function hors(f){ctx.save();ctx.translate(DX(),DY());if(etat().k>.06)coupe(ctx);ctx.translate(-DX(),-DY());f();ctx.restore()}
/* l'eau qui claque au bord du dôme quand elle monte dessus */
function bord(th,t0,s){const u=(gt-t0)/.5;if(u<0||u>1||etat().k<.2)return;const d=th.dir===1?-1:1,x=HX+d*(R+4);ctx.save();ctx.fillStyle=th.k==='wail'?'#e9e1ff':'#dff6ee';ctx.beginPath();
  for(let i=0;i<16;i++){const a=PI*.5-d*(.1+.9*H1(i,3)),v=(90+150*H1(i,4))*s,X=x+Math.cos(a)*v*u,Y=GY-6-Math.sin(a)*v*u+260*u*u*s,r=(1.2+2.6*H1(i,5))*(1-u)*s;LB.matiere.petale(ctx,X,Y,r*1.7,Math.atan2(-Math.sin(a)*v+520*u*s,Math.cos(a)*v),.55)}ctx.fill();ctx.restore()}
/* la vague de larmes : à la vitesse du sort jusqu'à lui, puis au pas du tenir */
function larmes(th){const Wl=SP.wail,sc=wailSrc(th),x0=sc.x0,d=-th.dir,m=Wl.reach+Wl.edge,xe=HX+d*m,k=(gt-th.tl)/(th.ti-th.tl),h1=128,v=(m+R+Z.queue*h1)/th.pas,x=k<1?lerp(x0,xe,k):xe-d*v*(gt-th.ti),fin=th.dir===1?1-eio(clamp((x-HX-R-h1)/300,0,1)):1,hw=lerp(36,h1,eout(clamp((gt-th.tl)/.6,0,1)))*fin;if(hw<5||x<-h1*2||x>W+h1*2)return;
  for(let i=0;i<2;i++)wxRide(x0,(gt-th.tl)/.9-i*.16,70,.9,'200,170,255');hors(()=>WX.wail(th,x,hw,fin));
  const s=hw/100,p=33*s*d,g=x+p+(d>0?-150:-300)*s,z=x+p+(d>0?300:150)*s;portee(g,z,hw*1.75,u=>hw*profil((u-x-p)*d/hw),()=>tearWave(x,hw,th.ill,Math.min(1,fin*2),gt));bord(th,th.ti-.12,1)}
/* la vague de rouille : elle ralentit en touchant le dôme, passe, et sort à gauche */
function rouille(th){const h1=86*(th.big?1.35:1),T=th.ti-th.tl,k=clamp((gt-th.tl)/T,0,1),x1=HX+40,v=(40+R+Z.queue*h1)/th.pas,a=650,m0=(x1-a)*.7,m1=-v*T,k2=k*k,k3=k2*k,x=gt<th.ti?(2*k3-3*k2+1)*a+(k3-2*k2+k)*m0+(3*k2-2*k3)*x1+(k3-k2)*m1:x1-v*(gt-th.ti),h=lerp(14,h1,eout(k));if(x+h*2.8<0)return;
  portee(x-h*1.2,x+h*3.2,h*1.5,u=>h*profil((u-x)/h),()=>drawWave(x,h,1));bord(th,th.ti-.16,1.1);if(th.res==='hit'&&!th.wf){th.wf=1;S.shake=Math.max(S.shake,13);MUSIC.fx('rumble')}}
/* lame de fond : i, 0 la première vague, 1 la grande ; w l'heure de la scène, h l'impact ; front et gr : sa course et sa hauteur avant l'impact (36-ancien-sorts.js). Rend 1 : elle passe, 2 : elle l'a touché */
function lameFond(c,L,i,w,h,front,gr){const th=L.th.find(q=>q.vg===i&&q.hold);if(!th)return 0;const e=(w-h)*L.f,g0=e<0?gr:(i?330:180)*.88,q=clamp(e/th.pas,0,1),v=(83+R+Z.queueF*g0*(1-Z.tasse[i]))/th.pas;gr=g0*(1-Z.tasse[i]*q*q*(3-2*q));const x=(e<0?front:HX+83-v*e)+gr*.5;
  if(x+gr*2.8>0){c.save();c.translate(0,-6);const f=ctx;ctx=c;portee(x-gr*1.2,x+gr*3.2,gr*1.5,u=>gr*profil((u-x)/gr),()=>drawWave(x,gr,1));bord(th,th.ti-.08,i?1.9:1.4);ctx=f;c.restore()}
  return th.res==='hit'?2:1}
/* la planche que porte la grande lame retombe plus tard (vaguesTenues) : u, l'heure de la scène ralentie de l'impact de la lame jusqu'à elle */
function retard(L,u){const p=L.th.find(q=>q.pousse&&q.k==='lame');return p&&u>6.8?6.8+(u-6.8)/(1+p.pousse/L.f):u}
/* ce qui reste du dôme sous le sort qui vient de passer, et ce que le dôme porte (0 : rien, le sort va sur le Veilleur) */
const reste=()=>{const e=etat();return e.pa?1-cl((gt-e.pa.okT)/TENIR.apres):0},porteur=()=>{const e=etat();return e.k*e.z},centre=()=>etat().X;
const tenuPar=(th,fin)=>{if(gt<fin||th.kd==null)th.kd=porteur();return th.kd};   // ce que le dôme porte est gardé à la fin : le sort finit sur ce qu'il a trouvé
/* un souffle (ou une aspiration : inv) de la Sans-Fond : une nappe d'eau et d'écume (LB.matiere.flot, la coulée commune à tout le jeu) sur le trajet de LB.flot. Dôme levé, elle l'épouse par-dessus ; absent ou brisé, elle traverse le Veilleur.
   o : source, contact, fin, fronts (heures où une vague touche le bord : la nappe s'y gonfle), coul (planches emportées) ; ce que le dôme porte est gardé à la fin, le sort finit sur ce qu'il a trouvé */
const SF_T={D:[.3,.28,.3],ep:78,mi:.44,corps:36,bec:.3,v:560,ton:.46,al:.96,embruns:[22,15,.8],ecume:13,gonfle:.5,filets:5,long:.2,gouttes:40};let FL=null;
function souffle(c,th,o){const D=SF_T.D,X=centre();if(!FL||FL.X!==X)FL=Object.assign(LB.flot(X,G,R,D,TENIR.passe),{X});if(gt<o.contact-D[0]-.05||gt>o.fin+D[1]+D[2])return;
  const k=tenuPar(th,o.fin),T=FL.fin,S0=o.source,M=LB.matiere,at=(l,a)=>FL.chemin(S0,l,SF_T.ep,cl((o.inv?T-a:a)/T)*T,k),av=o.inv?D[2]+D[1]:D[0]+.05;   // av : de sa sortie au bord du dôme
  const d0=o.contact-av,d1=o.fin-(o.inv?D[1]+D[2]-.12:D[0]-.14),a1=Math.min(T,gt-d0),a0=Math.max(0,gt-Math.max(d1,d0+.2));if(a1-a0<.05)return;
  /* épaisseur : fine à la bouche, pleine au dôme ; effilée à la tête et à la queue ; chaque vague la gonfle en passant */
  const bout=a=>{const h=cl((a1-a)/SF_T.bec),q=cl((a-a0)/.2);return(a1<T?Math.sqrt(h)*(1.18-.18*h):1)*(a0>0?q:1)},bosse=a=>{let g=0;for(const f of o.fronts||[]){const e=(gt-f+av-a)/.07;g=Math.max(g,Math.exp(-e*e))}return 1+SF_T.gonfle*g},
    pres=a=>{const e=(o.inv?T-a:a)/D[0];return.3+.7*cl(e)},W=a=>SF_T.corps*bout(a)*bosse(a)*pres(a),lig=(l,w)=>M.trajet(u=>at(l,lp(a0,a1,u)),u=>w(lp(a0,a1,u)),0,1,22);
  /* la nappe, d'un seul dessin : par-dessus le dôme quand il est levé ; sans dôme, derrière le Veilleur, qui garde sa silhouette dans l'eau (il ne passe devant lui que de l'écume) */
  const nappe=f=>{const g0=c.globalAlpha;c.save();if(k>.06)coupe(c,etat().r+1);c.globalAlpha=g0*SF_T.al*f;
    M.flot(c,lig(SF_T.mi,W),gt,'mer',SF_T.ton,SF_T.v,5);
    /* l'écume : sur le dos de la nappe, et une lisière plus fine au ras du dôme */
    const e=['#9adccb','#d6f4e9','#ffffff'];M.flot(c,lig(.93,a=>SF_T.ecume*bout(a)*bosse(a)*pres(a)*(.8+.3*Math.sin(a*31-gt*13))),gt,e,.7,SF_T.v,0);M.flot(c,lig(.04,a=>SF_T.ecume*.5*bout(a)*pres(a)),gt,e,.6,SF_T.v,0);
    if(a1<T-.02){/* la tête se déchire en écume */const B=[];for(let i=0;i<14;i++){const l=H1(i,11),p=at(l,Math.max(0,a1-.02-.09*H1(i,12)-.1*Math.pow(Math.abs(l-.5)*2,2)));B.push([p[0],p[1],(8+13*H1(i,13))*(.8+.2*Math.sin(gt*17+i*2))*pres(a1)])}M.nuage(c,e,B,.75,.9)}
    c.restore()};
  if(k<.98)nappe(1-k);
  poser(c,()=>{const g0=c.globalAlpha;if(k>.02)nappe(k);
    /* sans dôme : l'eau se fend sur lui ; l'écume jaillit de son côté frappé, passe au-dessus de sa tête et à ses pieds, et se referme derrière lui */
    if(k<.98){const[n,ray,al]=SF_T.embruns,sens=o.inv?1:-1,lieu=D[0]+D[1]/2,f=cl((a1-lieu)/.05)*cl((lieu+.1-a0)/.12);
      if(f>0){const B=[];for(let i=0;i<n;i++){const b=gt*3.2+H1(i,21),u=b-Math.floor(b),x=-34+150*u*(.7+.5*H1(i,22)),h=i%3?1:-1,o_=Math.exp(-Math.pow((x-6)/52,2)),y=h>0?G-46-(24+34*o_)*(.85+.4*H1(i,23)):G-3-7*H1(i,23);
          B.push([X+sens*x,y,ray*(.45+.7*H1(i,24))*(h>0?1:.7)*Math.sqrt(Math.sin(PI*Math.min(1,u*.97+.03)))])}
        c.save();c.globalAlpha=g0*(1-k)*al*f;M.nuage(c,['#9adccb','#d6f4e9','#ffffff'],B,.8,.9);c.restore()}}
    /* tenu : quelques filets sur le dos de la nappe ; puis des gouttes */
    if(k>.3)for(let i=0;i<SF_T.filets;i++){const pe=.44+.3*H1(i,1),l=1+.16*H1(i,2),h0=d0+pe*H1(i,3);for(let n=Math.max(0,Math.floor((gt-h0-T-.4)/pe));;n++){const de=h0+n*pe;if(de>gt||de>d1)break;const a=gt-de,q=SF_T.long,P=[];
        for(let j=0;j<=12;j++){const e=a-q*(1-j/12);if(e<0||e>T)continue;const p=at(l,e);P.push([p[0],p[1],(1+2*H1(i,4))*Math.sin(PI*j/12)*Math.min(1,e*9,(T-e)*7)])}
        if(P.length>3)FL.lame(c,P,.9*cl((k-.3)/.6),'rgba(232,255,248,.7)')}}
    c.fillStyle='rgba(236,255,250,.9)';c.beginPath();for(let i=0;i<SF_T.gouttes;i++){const de=d0+(Math.max(.1,d1-d0))*H1(i,5),a=gt-de;if(a<0||a>T)continue;const h=H1(i,6),p=at(h<.75?.9+.5*h:-.03,a),z=(1+2.2*H1(i,7))*Math.min(1,a*8,(T-a)*5);c.moveTo(p[0]+z,p[1]);c.arc(p[0],p[1],z,0,TAU)}c.fill();
    if(o.coul)for(let i=0;i<o.coul;i++){const a=gt-(d0+Math.max(.1,d1-d0)*(i+.5*H1(i,8))/o.coul);if(a<0||a>T)continue;const p=at(.35+.6*H1(i,9),a);c.save();c.globalAlpha=g0*Math.min(1,a*6,(T-a)*4);NV.planche(c,p[0],p[1],gt*5+i,34+22*H1(i,3));c.restore()}
  })}
/* le son des cloches qui l'encerclent : de chaque gueule partent des ondes qui touchent le bord du dôme à l'heure du coup, s'y écrasent et courent dessus ; sans dôme, elles se referment sur lui.
   L : [{m, h}] gueule et heure du coup */
const lame=LB.flot(0,0,R,[1,1,1]).lame,CL_T={vol:.34,n:3,pas:.06,ouv:.5,court:.3,ferme:.1};
function cloches(c,th,L,fin){const k=tenuPar(th,fin)*(gt<fin?1:reste()),X=centre(),Y=G-34;
  L.forEach((q,n)=>{const u=gt-q.h;if(u<-CL_T.vol||u>CL_T.court+.1||th.res==='hit'&&q.h-CL_T.vol>th.okT)return;const B=th.gueules||(th.gueules=[]);if(u<.04||!B[n])B[n]=[...q.m];const[mx,my]=B[n],   /* l'onde garde son point de départ : la cloche peut repartir */
    d=Math.hypot(X-mx,Y-my),a=Math.atan2(Y-my,X-mx),A=Math.atan2(G-my,mx-X),r=R+Z.marge,E=pt(cl(A/PI)*PI,r),dE=Math.max(26,Math.hypot(E[0]-mx,E[1]-my));
    poser(c,()=>{for(let i=0;i<CL_T.n;i++){const w=u-i*CL_T.pas,v=(w+CL_T.vol)/CL_T.vol;if(v<=0)continue;
        /* l'onde vole : un arc épais au milieu, effilé aux bouts */
        const trav=th.kd<.5,fr=v<1?lp(10,dE,v):trav?lp(dE,d,Math.min(1,w/CL_T.ferme)):dE,al=v<1?Math.min(1,v*3):trav?1-cl((w-CL_T.ferme*.6)/.12):1-cl(w/.09);if(al>0){const P=[];for(let j=0;j<=16;j++){const b=a+(j/8-1)*CL_T.ouv*(1.15-.35*Math.min(1,v))*(trav?1.3:1),s=Math.sin(PI*j/16);P.push([mx+Math.cos(b)*fr,my+Math.sin(b)*fr,((trav?8.5:6)-i*1.3)*s])}lame(c,P,1.7,`rgba(150,240,255,${.34*al})`);lame(c,P,.8,`rgba(244,255,255,${.9*al})`)}
        /* puis elle court sur la courbe, des deux côtés du choc */
        if(k>.05&&w>0&&w<CL_T.court){const f=w/CL_T.court,e=1-Math.pow(1-f,2),h=cl(A/PI)*PI;for(const s of[-1,1]){const P=[];for(let j=0;j<=16;j++){const b=h+s*lp(Math.max(0,e-.45),e,j/16)*1.7;if(b<0||b>PI)continue;const p=pt(b,r+3+i*5);P.push([p[0],p[1],6.4*Math.sin(PI*j/16)*(1-f)])}if(P.length>3){lame(c,P,1.6,`rgba(150,240,255,${.4*k})`);lame(c,P,.8,`rgba(244,255,255,${.95*k})`)}}}}
      if(u>0&&u<.25){const p=k>.5?E:[X,Y];lueur(c,p[0],p[1],70,'214,250,255',.7*(1-u/.25))}})})}
return{souffle,coupe,cloches,reste,porteur,centre,H,sur,rayon,geant,leve,racle,roue,vague,larmes,rouille,lameFond,retard,avant}})();
