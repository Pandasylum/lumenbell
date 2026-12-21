/* Kit commun des effets de feu (LB.fx) : flamme découpée, fumée, braises, étincelle. Sortis du C1 (COLFX.flamme) et du hub (VFX_T) au lot 2 de la refonte VFX.
   Aplats nets, aucun flou, aucun canvas ni tableau créé pendant une image. Le temps t vient de l'appelant (0 = figé, mouvement réduit).
   Les réglages (nombre, durée, portée) restent dans la table de l'appelant (hub : VFX_T.fire, VFX_T.spark ; C1 : tables du boss). */
LB.fx=(()=>{
const cl=v=>v<0?0:v>1?1:v,TAU=Math.PI*2;
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
/* flamme découpée, trois tons et un cœur clair : (x, y) pied, w largeur, h hauteur, l inclinaison, ph phase du vacillement, a opacité (1 par défaut) */
function flamme(c,x,y,w,h,l,ph,a){if(h<2)return;c.save();c.globalAlpha=a==null?1:a;
  [[1,'#8e2418'],[.7,'#d4501f'],[.38,'#ff9a35'],[.16,'#ffe08a']].forEach(([s,col],j)=>{const q=Math.sin(ph+j)*w*.5,hh=h*(s*.75+.25),ww=w*s;
    c.fillStyle=col;c.beginPath();c.moveTo(x-ww,y);c.lineTo(x-ww*.85+q*.2,y-hh*.38);c.lineTo(x-ww*.25,y-hh*.34);c.lineTo(x+l*s+q,y-hh);c.lineTo(x+ww*.3+l*.4*s,y-hh*.55);c.lineTo(x+ww*.95,y-hh*.62);c.lineTo(x+ww*.7,y-hh*.3);c.lineTo(x+ww,y);c.closePath();c.fill()});
  c.restore()}
/* fumée mate : K = {n, life, rise, drift, r:[min,max]}, (x0, y0) pied de la colonne, f intensité (0 à 1), t horloge, s0 décalage horizontal de départ */
function fumee(c,K,t,x0,y0,f){for(let i=0;i<K.n;i++){const v=((t/K.life+i/K.n)%1),r=K.r[0]+v*(K.r[1]-K.r[0]),sx=x0+Math.pow(v,1.4)*K.drift+Math.sin(t*.7+i*2)*3*v,sy=y0-v*K.rise,a=Math.min(1,v*6)*(1-v)*f;
  c.globalAlpha=.75*a;c.fillStyle='#161a2b';c.beginPath();c.arc(sx,sy,r,0,TAU);c.fill();c.globalAlpha=.5*a;c.fillStyle='#39405c';c.beginPath();c.arc(sx-r*.25,sy-r*.3,r*.55,0,TAU);c.fill()}}
/* braises : carrés qui montent et s'éteignent. K = {n, life, rise, spread}, y0 : hauteur de départ, px : côté d'un carré (en pixels de l'écran / échelle), seed fixe */
function braises(c,K,t,x0,y0,f,px,seed){const r=rnd(seed||31);for(let i=0;i<K.n;i++){const v=((t/K.life+r())%1),ex=x0+(r()-.5)*K.spread+Math.sin(t*1.3+i)*4*v+v*10,ey=y0-v*K.rise-r()*24;
  c.globalAlpha=(1-v)*f;c.fillStyle=i%2?'#ffe08a':'#ff9a35';c.fillRect(ex,ey,px,px)}}
/* ---- le feu qui roule (refonte de la DA, 21 déc. 2026, planche docs/planches/c1-p1-da-plus.html) : jet, langue et ruban en quatre tons mats, bords en vagues.
   Aucun tableau ni canvas créé pendant une image (bords écrits dans EH / EB). Mode économe (LB.lowMem) : ni fumée ni langues détachées. */
const TONS=['#8e2418','#d4501f','#ff9a35','#ffe08a'],LARG=[1,.78,.54,.27],NV=7,EH=new Float32Array(32),EB=new Float32Array(32),
  BOUT=[.72,.34,.3,.22,.34,.62,-.08,.3,-.14,.56,-.5,.2,-.6,.36];   /* pointes du front : écart, avance (parts de la largeur) */
/* jet : nappe qui roule de o vers f (points), wd demi-largeur au front, t horloge (0 : figé), a opacité. Fumée mate au-dessus, chaque vague se casse vers la gueule */
function jet(c,o,f,wd,t,a){const dx=f[0]-o[0],dy=f[1]-o[1],L=Math.hypot(dx,dy);if(L<4)return;const ux=dx/L,uy=dy/L,nx=-uy,ny=ux,eco=LB.lowMem;
  c.save();c.globalAlpha=cl(a==null?1:a);
  if(!eco)for(let i=0;i<6;i++){const v=.24+i*.13,q=(t*1.6+i*.37)%1,w=wd*v*.7,r=(8+wd*.34*v)*(1-q*.35);c.fillStyle=i%2?'#3b1c36':'#54263a';c.beginPath();c.ellipse(o[0]+dx*v+nx*w-ux*q*14,o[1]+dy*v+ny*w-q*22-wd*.24*v,r*1.35,r,0,0,TAU);c.fill()}
  for(let j=0;j<4;j++){const w=LARG[j],l=1-j*.045,N=NV,fw=wd*w;
    for(let i=0;i<=N;i++){const v=i/N*l,ph=t*21-i*2.1+j*.6,W0=(5+Math.pow(v,.8)*wd)*w,sw=Math.sin(t*17-v*8)*7*v,h=W0*(1+.13*Math.sin(ph))+sw,b=-W0*(1+.13*Math.sin(ph+2.4))+sw,x=o[0]+dx*v,y=o[1]+dy*v;
      EH[i*2]=x+nx*h;EH[i*2+1]=y+ny*h;EB[i*2]=x+nx*b;EB[i*2+1]=y+ny*b}
    c.fillStyle=TONS[j];c.beginPath();c.moveTo(EH[0],EH[1]);
    for(let i=1;i<=N;i++){const k=fw*(.12+.2*i/N),x=EH[i*2],y=EH[i*2+1];c.quadraticCurveTo((EH[i*2-2]+x)/2+nx*k+ux*k*.5,(EH[i*2-1]+y)/2+ny*k+uy*k*.5,x+nx*k*.25-ux*k*.3,y+ny*k*.25-uy*k*.3);c.lineTo(x,y)}
    const s=Math.sin(t*17-l*8)*7*l,ex=o[0]+dx*l+nx*s,ey=o[1]+dy*l+ny*s;
    for(let i=0;i<14;i+=2){const p=BOUT[i],z=BOUT[i+1]*(1+.18*Math.sin(t*24+i+j));c.lineTo(ex+nx*fw*p+ux*fw*z,ey+ny*fw*p+uy*fw*z)}
    c.lineTo(EB[N*2],EB[N*2+1]);
    for(let i=N-1;i>=0;i--){const k=fw*(.12+.2*(i+1)/N),x=EB[i*2],y=EB[i*2+1];c.quadraticCurveTo((EB[i*2+2]+x)/2-nx*k+ux*k*.5,(EB[i*2+3]+y)/2-ny*k+uy*k*.5,x,y)}
    c.closePath();c.fill()}
  if(!eco)for(let i=0;i<8;i++){const q=(t*2.4+i*.29)%1,v=.25+.7*((i*.37+q*.3)%1),sd=i%2?1:-1,w=sd*(wd*v*(1.05+q*.5)+5),x=o[0]+dx*v+nx*w,y=o[1]+dy*v+ny*w,z=(11-q*9)*(.5+v*.6);
    c.fillStyle=TONS[i%3?1:2];c.beginPath();c.moveTo(x+ux*z,y+uy*z);c.quadraticCurveTo(x+nx*z*.6*sd,y+ny*z*.6*sd,x-ux*z*1.5+nx*z*sd,y-uy*z*1.5+ny*z*sd);c.quadraticCurveTo(x-ux*z*.2,y-uy*z*.2,x+ux*z,y+uy*z);c.fill()}
  c.restore()}
const bz=(P,k,u)=>{const v=1-u;return v*v*v*P[0][k]+3*v*v*u*P[1][k]+3*v*u*u*P[2][k]+u*u*u*P[3][k]};
/* langue de feu le long d'une courbe P (4 points) : part visible k0..k1, demi-largeur wd, z épaisseur (0 à 1). Un souffle paré se fend ainsi sur la garde */
const LTON=[1,.72,.46,.22];
function langue(c,P,wd,k0,k1,z,t){if(k1-k0<.05||z<.05)return;const N=9;
  for(let j=0;j<4;j++){const e1=k1-(k1-k0)*j*.07;
    for(let i=0;i<=N;i++){const x=i/N,u=k0+(e1-k0)*x,a=Math.min(1,u+.02),b=Math.max(0,u-.02),an=Math.atan2(bz(P,1,a)-bz(P,1,b),bz(P,0,a)-bz(P,0,b)),px=bz(P,0,u),py=bz(P,1,u),
        W=wd*LTON[j]*z*Math.pow(Math.sin(Math.min(1,.18+x*.82)*Math.PI),.7),h=W*(1+.22*Math.sin(t*22-i*1.9+j)),g=W*(1+.22*Math.sin(t*22-i*1.9+j+2.2)),s=Math.sin(an),o=Math.cos(an);
      EH[i*2]=px-s*h;EH[i*2+1]=py+o*h;EB[i*2]=px+s*g;EB[i*2+1]=py-o*g}
    contour(c,N,TONS[j])}}
/* contour lisse fermé : EH à l'aller, EB au retour */
function contour(c,N,col){const n=N+1,X=i=>i<n?EH[i*2]:EB[(2*n-1-i)*2],Y=i=>i<n?EH[i*2+1]:EB[(2*n-1-i)*2+1];c.fillStyle=col;c.beginPath();c.moveTo((X(0)+X(2*n-1))/2,(Y(0)+Y(2*n-1))/2);
  for(let i=0;i<2*n;i++){const k=(i+1)%(2*n);c.quadraticCurveTo(X(i),Y(i),(X(i)+X(k))/2,(Y(i)+Y(k))/2)}c.closePath();c.fill()}
/* ruban derrière un projectile : px(v), py(v) trajet (v de 0 à 1), de v0 (queue, fine) à v1 (tête), z épaisseur (0 à 1), tons [[demi-largeur, couleur, part de la longueur]] */
const RUBAN={or:[[11,'#a83c1c',1],[8,'#f2a43a',.8],[4,'#fff0b8',.55]],feu:[[13,'#8e2418',1],[9,'#d4501f',.82],[5,'#ff9a35',.6],[2.4,'#ffe08a',.4]]};
function ruban(c,px,py,v0,v1,z,t,tons){if(z<.05)return;const N=9;for(const [w,col,l] of tons||RUBAN.or){const s=v1-(v1-v0)*l;if(v1-s<.02)continue;
    for(let j=0;j<=N;j++){const v=s+(v1-s)*j/N,a=Math.min(1,v+.01),b=Math.max(0,v-.01),an=Math.atan2(py(a)-py(b),px(a)-px(b)),h=w*z*Math.pow(j/N,1.3)*(1+.2*Math.sin(j*2.3+t*20)),x=px(v),y=py(v),si=Math.sin(an)*h,co=Math.cos(an)*h;
      EH[j*2]=x-si;EH[j*2+1]=y+co;EB[j*2]=x+si;EB[j*2+1]=y-co}
    c.fillStyle=col;c.beginPath();c.moveTo(EH[0],EH[1]);for(let j=1;j<=N;j++)c.lineTo(EH[j*2],EH[j*2+1]);for(let j=N;j>=0;j--)c.lineTo(EB[j*2],EB[j*2+1]);c.closePath();c.fill()}}
/* traînée d'une arme : S = liste de segments [x1, y1, x2, y2], du plus ancien au plus récent ; trois tons de feu qui s'effilent vers la queue (aplats, pas de voile) */
function trainee(c,S){const n=S.length;if(n<2)return;for(let j=0;j<3;j++){const k=[1,.62,.3][j],m=(a,i,z)=>a[i+2]+(a[i]-a[i+2])*k*z;c.fillStyle=TONS[j+(j?1:0)];c.globalAlpha=[.55,.6,.7][j];c.beginPath();c.moveTo(S[0][2],S[0][3]);
    for(let i=1;i<n;i++)c.lineTo(S[i][2],S[i][3]);for(let i=n-1;i>=0;i--){const z=i/(n-1);c.lineTo(m(S[i],0,z),m(S[i],1,z))}c.closePath();c.fill()}c.globalAlpha=1}
/* le même pour un objet lancé ou balancé : P = points [x, y, …] du plus ancien au plus récent, w demi-largeur à la tête */
function filet(c,P,w){const n=Math.min(P.length,16),z=P.length-n;if(n<3)return;for(let j=0;j<3;j++){const k=[1,.62,.3][j];c.fillStyle=TONS[j+(j?1:0)];c.globalAlpha=[.55,.6,.7][j];
    for(let i=0;i<n;i++){const p=P[z+i],a=P[z+Math.max(0,i-1)],b=P[z+Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,h=w*k*i/(n-1);EH[i*2]=p[0]-dy/l*h;EH[i*2+1]=p[1]+dx/l*h;EB[i*2]=p[0]+dy/l*h;EB[i*2+1]=p[1]-dx/l*h}
    c.beginPath();c.moveTo(EH[0],EH[1]);for(let i=1;i<n;i++)c.lineTo(EH[i*2],EH[i*2+1]);for(let i=n-1;i>=0;i--)c.lineTo(EB[i*2],EB[i*2+1]);c.closePath();c.fill()}c.globalAlpha=1}
/* point + halo (le signe du hub) : glow(c,x,y,r,rgb,a) est la lueur de l'appelant */
function point(c,glow,x,y,r,halo,rgb,a){glow(c,x,y,halo,rgb,.55*a);c.globalAlpha=a;c.fillStyle='rgb('+rgb+')';c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.globalAlpha=1}
/* étincelle : comète de A à B par un arc de contrôle (Cx, Cy), e avancement lissé (0 à 1), K = {tail, r, halo}, U échelle, fade opacité */
function etincelle(c,glow,A,B,Cx,Cy,e,K,U,rgb,fade){for(let i=K.tail;i>=0;i--){const v=e-i*.012;if(v<0)continue;const q=1-v,px=q*q*A.x+2*q*v*Cx+v*v*B.x,py=q*q*A.y+2*q*v*Cy+v*v*B.y;
  if(i)point(c,glow,px,py,K.r*U*(1-i/K.tail)*.8,0,rgb,.5*(1-i/K.tail)*fade);else point(c,glow,px,py,K.r*U,K.halo*U,rgb,fade)}}
/* ---- changements d'écran glissés (lot 3 VFX) : un panneau monte de rise px en fondu (in s) et se retire plus vite (out s) ; le noir entre deux pages glisse.
   Réglages ici, jamais en dur chez l'appelant. Mouvement réduit : coupe sèche comme avant. Planche validée : docs/planches/ecrans-vfx.html */
const SCR={in:.26,out:.18,rise:10,black:{in:.3,out:.55},ease:{out:'cubic-bezier(.2,.8,.3,1)',in:'cubic-bezier(.5,0,1,1)'}};
const still=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const HID=Object.getOwnPropertyDescriptor(HTMLElement.prototype,'hidden');
/* glide(el, {noIn}) : el.hidden = bool glisse (le getter dit « masqué » dès que la sortie commence). Sans API d'animation : coupe sèche. */
function glide(el,o){if(!el||!el.animate||el.__glide)return el;el.__glide=1;o=o||{};let an=null,pend=false;
  Object.defineProperty(el,'hidden',{configurable:true,get(){return pend||HID.get.call(el)},set(v){v=!!v;
    if(still()){if(an){an.cancel();an=null}pend=false;HID.set.call(el,v);return}
    if(an){an.cancel();an=null}
    if(!v){pend=false;const was=HID.get.call(el);HID.set.call(el,false);if(!o.noIn&&was)an=el.animate([{opacity:0,translate:'0 '+SCR.rise+'px'},{opacity:1,translate:'0 0'}],{duration:SCR.in*1000,easing:SCR.ease.out});return}
    if(HID.get.call(el))return;pend=true;
    const a=an=el.animate([{opacity:1,translate:'0 0'},{opacity:0,translate:'0 '+SCR.rise/2+'px'}],{duration:SCR.out*1000,easing:SCR.ease.in,fill:'forwards'});
    a.onfinish=()=>{if(an!==a)return;a.cancel();an=null;pend=false;HID.set.call(el,true)}}});return el}
/* voile de page : noir qui glisse. arrive() : la page se lève du noir (appelé à la levée du voile premier rendu) ; leave(fn) : noir puis fn (changement de page). */
let vl=null;const veil=()=>{if(!vl){vl=document.createElement('div');vl.style.cssText='position:fixed;inset:0;background:#05060b;opacity:0;pointer-events:none;z-index:9999';document.body.appendChild(vl)}return vl};
function arrive(){if(still()||!document.body||!document.body.animate)return;const v=veil();v.style.opacity=1;const a=v.animate([{opacity:1},{opacity:0}],{duration:SCR.black.out*1000,easing:SCR.ease.out,fill:'forwards'});a.onfinish=()=>{v.style.opacity=0;a.cancel()}}
function leave(fn){if(still()||!document.body||!document.body.animate){fn();return}const v=veil(),a=v.animate([{opacity:0},{opacity:1}],{duration:SCR.black.in*1000,easing:SCR.ease.in,fill:'forwards'});a.onfinish=()=>{v.style.opacity=1;fn()}}
/* voile de nuit : à l'impact la nuit se referme derrière les personnages, à la place d'un éclair blanc plein écran (C1, lot 5 ; C2, lot 8). À appeler après le décor, avant les personnages.
   a force de l'éclair (0 à 1), N = {k, max, rgb} dans la table de l'appelant. En repère écran : couvre le cadre quels que soient la caméra et le tremblement. */
function nuit(c,a,N){if(!(a>0))return;c.save();c.setTransform(1,0,0,1,0,0);c.fillStyle='rgba('+N.rgb+','+Math.min(N.max,a*N.k)+')';c.fillRect(0,0,c.canvas.width,c.canvas.height);c.restore()}
/* temps forts (commun, décision du 19 déc. 2026, planche docs/planches/c1-dynamique.html) : la caméra se resserre d'un coup sec quand le boss est touché (coup),
   lentement pendant un cri de rage (rage), et une gerbe de braises mates jaillit du boss au contre. Dessin seul, heure réelle (ils vivent pendant l'arrêt sur image).
   TEMPS : z = resserrement (part de l'échelle), att / tenue / dec en secondes, k = force d'ensemble (0 coupe tout) ; gerbe : nombre, vie (s), vitesse (px/s), poids, rayon (px), vent.
   Un chapitre crée son objet une fois (LB.fx.temps()), appelle cam(c, fx, fy, fixe) après la secousse de son rendu (fx, fy : point visé, entre les deux combattants)
   et braises(c) avant de refermer la scène ; fixe = mouvement réduit (ni caméra ni gerbe). */
const TEMPS={k:1,coup:{z:.055,att:.05,dec:.5},rage:{z:.045,att:.45,tenue:.9,dec:.8},gerbe:{n:36,vie:[.55,1.2],v:[150,420],g:310,r:[1.8,4.2],vent:-90,teinte:[255,[140,212],60]}};   /* teinte [R,V,B] : un nombre, ou [min,max] qui varie d'une braise à l'autre ; défaut C1 (braise), C2 et C3 passent la leur à temps(teinte) */
function temps(teinte){const TN=teinte||TEMPS.gerbe.teinte,tv=(v,u)=>typeof v==='number'?v:Math.round(v[0]+(v[1]-v[0])*u);const P=[],now=()=>performance.now()/1000,sm=x=>{x=cl(x);return x*x*(3-2*x)};let tc=-9,tr=-9,kz=1;
  return LB.fx_tf={   /* LB.fx_tf : les temps forts du chapitre ouvert (un seul par page), pour LB.parfait */
    reset(){tc=tr=-9;kz=1;P.length=0},
    tape(k){if(!(TEMPS.k>0))return;tc=now();kz=k},   /* le même resserrement sans gerbe, k = part de la force du coup (parfait, second coup d'un critique : LB.parfait) */
    coup(x,y,fixe){if(!(TEMPS.k>0))return;tc=now();kz=1;if(fixe)return;const g=TEMPS.gerbe;
      for(let i=0;i<g.n;i++){const an=-Math.PI*(.12+.76*Math.random()),v=g.v[0]+(g.v[1]-g.v[0])*Math.random();
        P.push({x:x+(Math.random()-.5)*50,y:y+(Math.random()-.5)*60,vx:Math.cos(an)*v+g.vent,vy:Math.sin(an)*v,t0:tc,vie:g.vie[0]+(g.vie[1]-g.vie[0])*Math.random(),s:g.r[0]+(g.r[1]-g.r[0])*Math.random(),u:(i%5)/4})}},
    rage(){tr=now()},
    cam(c,fx,fy,fixe){if(fixe||!(TEMPS.k>0))return;const C=TEMPS.coup,R=TEMPS.rage,n=now(),e=n-tc,q=n-tr;
      const z=1+TEMPS.k*(C.z*kz*(e<0?0:e<C.att?e/C.att:Math.exp(-(e-C.att)/C.dec*3.2))+R.z*(q<0?0:sm(q/R.att)*(1-sm((q-R.att-R.tenue)/R.dec))));
      if(z<1.0005)return;c.translate(fx,fy);c.scale(z,z);c.translate(-fx,-fy)},
    braises(c){if(!P.length)return;const n=now(),g=TEMPS.gerbe;
      for(let i=P.length-1;i>=0;i--){const p=P[i],e=n-p.t0;if(e>p.vie){P.splice(i,1);continue}
        const u=e/p.vie;c.fillStyle='rgba('+tv(TN[0],p.u)+','+tv(TN[1],p.u)+','+tv(TN[2],p.u)+','+(1-u*u)+')';c.beginPath();c.arc(p.x+p.vx*e*(1-.35*u),p.y+p.vy*e+.5*g.g*e*e,p.s*(1-.5*u),0,TAU);c.fill()}}}}
return {jet,langue,ruban,RUBAN,trainee,filet,TONS,flamme,fumee,braises,point,etincelle,nuit,rnd,cl,SCR,glide,arrive,leave,temps,TEMPS};
})();
