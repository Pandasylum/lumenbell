/* ---------- Intro et outro du Chapitre II : cadre commun (CDA) ----------
   Planche validée par Kevin le 21 décembre 2026 : docs/planches/c2-fonds.html ; décision docs/decisions/2026-12-21-cines-c2.md. Plans : 83-cine-plans-intro.js et 83-cine-plans-outro.js.
   Tout le fixe est cuit dans des calques propres au plan (le plan suivant se cuit petit à petit, rien ne saute à la coupe) ; les plans de profondeur ne glissent pas à la même vitesse (dep).
   Durées (CINE_D), textes et sons : 80-cine-intro.js et 88-cine-outro.js ; fondus, légendes et coupes : LB.cine ; titre LB.title, carton « à suivre » LB.nextCard.
   Entrée : CDA.intro(i,t) (plans A à E) et CDA.outro(i,t) (cartons 1 à 5), t en secondes depuis le début du plan, dans le contexte courant (ctx) ; CDA.free rend les calques. */
const CDA=(()=>{const {TAU,cl,lp,rn,lg,rect,B,P,poly,line,ton,spr,puff,still}=DK;
  const PLANS={intro:[],outro:[]},LY=new Map();let K=1,cour='',tic=0;
  const M=()=>LB.cine.wing()+70,seg=(t,a,d)=>cl((t-a)/d),eio=k=>k<.5?2*k*k:1-(-2*k+2)**2/2;
  /* pièces des boss : l'Ancien à terre, l'ombre du Sans-nom (préparées au premier usage) */
  let PI=null;const X=()=>PI||(PI=pieces());
  /* calque : d = {b:[x0,y0,x1,y1] ou absent (plein cadre), z zoom le plus fort, k finesse, f dessin} */
  function cuit(nom,i,id){const key=nom+i+id,e0=LY.get(key);if(e0)return e0;const d=PLANS[nom][i].L[id],m=M(),b=d.b?d.b:[-m,d.y0==null?-70:d.y0,W+m,d.y1||H+30],k=Math.min(2.6,K*(d.z||1.14)*(d.k||1)),e=document.createElement('canvas');
    e.width=Math.max(2,Math.ceil((b[2]-b[0])*k));e.height=Math.max(2,Math.ceil((b[3]-b[1])*k));const q=e.getContext('2d');q.scale(k,k);q.translate(-b[0],-b[1]);q.lineJoin='round';q.lineCap='round';d.f(q,m,id2=>cuit(nom,i,id2));const o={e,x:b[0],y:b[1],w:e.width/k,h:e.height/k,d:d.dep==null?1:d.dep};LY.set(key,o);return o}
  const vide=garde=>{for(const [k,o] of LY)if(!garde||!garde.some(g=>k.startsWith(g))){o.e.width=o.e.height=0;LY.delete(k)}};
  /* un plan : cam pose la caméra pour une profondeur, L pose un calque ; prep (facultatif) est joué une fois à la coupe */
  function plan(nom,i,t,c){const D=PLANS[nom][i],C=D.cam(t),G={c,t,tm:still()?0:t,m:M(),seg,eio,
      dep(d,fn){c.save();const z=1+(C[2]-1)*d;c.translate(480,270);c.scale(z,z);c.translate(-(480+(C[0]-480)*d),-(270+(C[1]-270)*d));fn(c);c.restore()},
      L(id,a,dx,dy){const o=cuit(nom,i,id);c.save();const z=1+(C[2]-1)*o.d;c.translate(480,270);c.scale(z,z);c.translate(-(480+(C[0]-480)*o.d)+(dx||0),-(270+(C[1]-270)*o.d)+(dy||0));if(a!=null)c.globalAlpha*=a;c.drawImage(o.e,o.x,o.y,o.w,o.h);c.restore()}};D.f(c,t,G)}
  function cine(nom,i,t){const c=ctx;i=Math.max(0,Math.min(4,i|0));t=Math.max(0,Number.isFinite(t)?t:0);   /* t < 0 au rejeu : plan 1 */
    const tr=c.getTransform();K=Math.max(1,Math.min(2,Math.round(tr.a*100)/100));
    const id=nom+i;if(id!==cour){cour=id;vide([id,nom+(i+1)]);const p=PLANS[nom][i].prep;if(p)p()}
    c.save();rect(c,-M(),-20,W+2*M(),H+40,'#02060a');plan(nom,i,t,c);
    {const e=spr('vigC',240,136,q=>{const g=q.createRadialGradient(124,62,58,120,70,160);g.addColorStop(0,'rgba(2,6,14,0)');g.addColorStop(1,'rgba(2,6,14,.62)');q.fillStyle=g;q.fillRect(0,0,240,136)},1);const w=LB.cine.wing();c.drawImage(e,-w-12,-12,W+2*w+24,H+24)}c.restore();
    /* le plan suivant se prépare : un calque toutes les 9 images */
    const N=PLANS[nom][i+1];if(N&&t>.9&&++tic%9===0)for(const k in N.L)if(!LY.has(nom+(i+1)+k)){cuit(nom,i+1,k);break}}
  /* ---- pièces partagées ---- */
  const NUIT=[[0,'#071328'],[.34,'#0d2f48'],[.68,'#1c6070'],[.88,'#58ab9f'],[1,'#a9dcc6']],LIS='214,255,240';
  function etoiles(c,m,n,ymax,seed,evite){const r=rn(seed);for(let i=0;i<n*(W+2*m)/W;i++){const x=-m+r()*(W+2*m),y=-40+r()*r()*(ymax+40);if(evite&&Math.hypot(x-evite[0],y-evite[1])<evite[2]+6)continue;c.fillStyle='rgba(226,250,255,'+(.14+r()*.62)+')';const s=r()<.9?1.1:2;c.fillRect(x,y,s,s)}}
  /* un banc de nuit : le nuage commun, dont le ventre prend l'air de l'horizon puis se défait en lambeaux ; jamais une bande sombre coupée droit, même devant la lune */
  function nuee(c,x,y,w,h,s,L,T){T=T||['#235f6e','#93d2c2','rgba(14,56,74,.6)'];const air=T[3]||'96,170,160',d=T[3]?.16:0,/* T[3] : le nuage épais qui voile la lune, son ventre reste plein et prend ce ton */e=LB.cacheLayer(w*1.5,h*2.4,q=>{const r=rn(s+5);DK.cumulus(q,w*.75,h*1.8,w,h,s,T[0],T[1],T[2],[L[0]-x+w*.75,L[1]-y+h*1.8]);q.globalCompositeOperation='source-atop';rect(q,0,h*(1.05-2*d),w*1.5,h*1.7,lg(q,0,h*(1.05-2*d),0,h*1.6,[[0,'rgba('+air+',0)'],[.4,'rgba('+air+',.3)'],[1,'rgba('+air+',.95)']]));
      q.globalCompositeOperation='destination-out';rect(q,0,h*(1.02+d),w*1.5,h*1.4,lg(q,0,h*(1.02+d),0,h*1.8,[[0,'rgba(0,0,0,0)'],[.25,'rgba(0,0,0,.1)'],[.5,'rgba(0,0,0,.42)'],[.75,'rgba(0,0,0,.82)'],[1,'rgba(0,0,0,1)']]));
      for(let i=0;i<34;i++){const X=w*1.5*r(),Y=h*(1.28+d+.4*r()),R=h*(.2+.34*r())*(1-2*d);q.save();q.translate(X,Y);q.scale(2.6+2*r(),1);const g=q.createRadialGradient(0,0,0,0,0,R);g.addColorStop(0,'rgba(0,0,0,'+(.2+.3*r())+')');g.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g;q.fillRect(-R,-R,2*R,2*R);q.restore()}});c.drawImage(e,x-w*.75,y-h*1.8,w*1.5,h*2.4);LB.mem.zero(e)}
  /* ciel de nuit : longues touches, étoiles, lune mate derrière la brume, bancs, terres au loin ; hz horizon */
  function cielNuit(c,m,hz,L,o){o=o||{};rect(c,-m,-80,W+2*m,hz+90,lg(c,0,-40,0,hz,o.st||NUIT));B(c,null,[-m-60,-60,W+2*m+60,170],36,'rgba(90,130,200,.07)',41,-.06,260,16);B(c,null,[-m-60,90,W+2*m+60,130],34,'rgba(120,214,206,.08)',43,-.05,240,13);B(c,null,[-m-60,hz-120,W+2*m+60,110],30,'rgba(226,255,226,.1)',47,-.03,220,8);
    etoiles(c,m,o.n||150,hz*.62,22,L);if(L)DK.lune(c,L[0],L[1],L[2],['#eafbe8','#bfe6d2','#86c6b8','#3f8683'],{lueur:o.lueur||.34,rgb:'160,234,210'});
    for(const [x,y,w,h,s] of o.bancs||[])nuee(c,x,y,w,h,s,L||[W,0]);
    rect(c,-m,hz-90,W+2*m,92,lg(c,0,hz-90,0,hz,[[0,'rgba(200,242,220,0)'],[1,'rgba(206,244,222,.5)']]));
    if(o.terre!==0){const s=L&&L[0]<480?-1:1;DK.crete(c,-m,W+m,hz-11,13,8,['#8fcfbe','#5a9f9b','rgba(48,118,124,.8)','rgba(236,255,240,.6)'],s,hz+4);DK.crete(c,-m,W+m,hz-3,12,29,['#6cb5a8','#3b8288','rgba(28,88,100,.8)','rgba(224,255,238,.5)'],s,hz+4)}
    rect(c,-m,hz-16,W+2*m,20,lg(c,0,hz-16,0,hz+2,[[0,'rgba(214,248,224,0)'],[1,'rgba(214,248,224,.6)']]));rect(c,-m,hz+2,W+2*m,90,'#9ad8c6')}
  /* étoiles qui battent et nuages qui glissent (deux gouaches recopiées) */
  function cielVivant(G,L,Nu,o){const {c,tm,m}=G;o=o||{};const r=rn(77);c.fillStyle=o.etoile||'#f2fffb';if(o.n!==0){for(let i=0;i<12;i++){const x=-m+r()*(W+2*m),y=r()*150,f=.6+r()*1.4;if(L&&Math.hypot(x-L[0],y-L[1])<L[2]+8)continue;c.globalAlpha=.15+.75*Math.pow(.5+.5*Math.sin(tm*f+i*2),2);c.fillRect(x,y,1.9,1.9)}}
    const S=[DK.nuage(o.id||'a',o.cols||['#1b4a5c','#86c9bb','rgba(8,34,50,.4)'],3),DK.nuage((o.id||'')+'b',o.cols2||['#245c69','#a8dfca','rgba(8,40,54,.4)'],8)];Nu.forEach(([y,w,v,a,k],i)=>{const h=w/3,XW=W+2*m,sp=XW+w*1.3,x=-m+sp-((i*sp*.41+sp*(o.dec||.2)+tm*v)%sp)-w*1.15;c.globalAlpha=a;c.drawImage(S[k],x,y-h*.68,w,h)});c.globalAlpha=1}
  /* mer : même houle que la phase III, aux bords de l'image */
  const mer=(G,o)=>{o.x0=-G.m;o.x1=W+G.m;DK.houle(G.c,G.tm,o)};
  const brumes=(G,L,rgb)=>DK.brumes(G.c,L,rgb||'186,232,216',G.tm,-G.m,W+G.m);
  /* la brume : bancs épais qui glissent, chacun fait de trois souffles ; [y, largeur, hauteur, vitesse, opacité] */
  const brume=(G,L,rgb)=>{const {c,tm,m}=G,s=puff(rgb||'176,226,210'),o=c.globalAlpha,XW=W+2*m;for(let i=0;i<L.length;i++){const [y,w,h,v,a]=L[i],sp=XW+w*1.6;for(let j=0;j<4;j++){const x=-m-w*1.3+(((i*.29+j*.25)*sp+tm*v)%sp+sp)%sp,g=.75+.25*Math.sin(tm*.3+i+j*2);c.globalAlpha=o*a*g;c.drawImage(s,x,y-h*(.5+.12*(j%3)),w*(1+.16*(j%2)),h)}}c.globalAlpha=o};
  const mouettes=(G,n,x,y,rx,ry,z,col)=>{const {c,tm}=G;c.strokeStyle=col;c.lineWidth=z*.34;c.lineCap='round';for(let i=0;i<n;i++){const a=tm*(.22+i*.03)+i*TAU/n,X=x+Math.cos(a)*rx*(1+i%3*.12),Y=y+Math.sin(a)*ry+Math.sin(tm*.7+i)*5,s=z*(.8+.25*Math.sin(a)),w=.2+.5*Math.sin(tm*(5+i%3)+i*1.7)*(.4+.6*Math.abs(Math.sin(tm*.4+i)));c.beginPath();c.moveTo(X-s,Y-s*w);c.quadraticCurveTo(X-s*.4,Y-s*.12,X,Y);c.quadraticCurveTo(X+s*.4,Y-s*.12,X+s,Y-s*w);c.stroke()}};
  /* écume au pied d'une masse : lentilles qui s'ouvrent et se ferment */
  const ecume=(G,x,y,w,n,seed,rgb)=>{const {c,tm}=G,q=rn(seed);c.fillStyle='rgba('+(rgb||'226,255,244')+',1)';const o=c.globalAlpha;for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,X=x+u*w+(q()-.5)*10,s=.5+.5*Math.sin(tm*1.6+i*1.9),l=w/n*(.9+.9*s),Y=y+(1-u*u)*w*.05+s*1.6;c.globalAlpha=o*(.25+.5*s);c.beginPath();c.moveTo(X-l,Y);c.quadraticCurveTo(X,Y-2.6-s*2.4,X+l,Y);c.quadraticCurveTo(X,Y+2,X-l,Y);c.fill()}c.globalAlpha=o};
  /* sable : masse en plans qui suivent la rive ; pal [ombre, moyen, clair] ; lum(x, y) */
  function sable(c,F,box,pal,seed,lum,lis){const p=typeof F==='string'?P(F):F,r=rn(seed);c.save();c.clip(p);rect(c,box[0],box[1],box[2],box[3],ton(pal,.2));
    for(let y=box[1];y<box[1]+box[3];y+=9){const h=(y-box[1])/box[3];for(let x=box[0];x<box[0]+box[2];x+=44){const k=cl(lum(x+22,y)+(r()-.5)*.1);c.fillStyle=ton(pal,k);c.globalAlpha=.75;c.beginPath();c.ellipse(x+22+r()*20,y+4,34+r()*26,5+h*6,(r()-.5)*.1,0,TAU);c.fill()}}c.globalAlpha=1;
    const n=Math.round(box[2]*box[3]/900);for(let i=0;i<n;i++){const x=box[0]+r()*box[2],y=box[1]+r()*box[3],h=(y-box[1])/box[3],k=lum(x,y),l=(12+r()*34)*(.5+h);c.lineWidth=.8+h*1.8;c.strokeStyle=r()<.5?'rgba('+lis+','+(.05+k*.34)+')':'rgba(3,10,18,'+(.12+r()*.16)+')';c.beginPath();c.moveTo(x-l,y);c.quadraticCurveTo(x,y-2.5-h*3,x+l,y+1);c.stroke()}
    for(let i=0;i<n*.5;i++){const x=box[0]+r()*box[2],y=box[1]+r()*box[3],h=(y-box[1])/box[3],s=.8+r()*2*(.4+h);c.fillStyle='rgba(3,10,18,.4)';c.fillRect(x,y+s*.5,s*2.2,s*.7);c.fillStyle='rgba('+lis+','+(.12+lum(x,y)*.5)+')';c.fillRect(x,y,s*1.6,s*.7)}
    c.restore()}
  /* barque tirée au sec : bordé à clins, dedans visible, bancs, ombre au sol ; (x, y) milieu du fond ; s échelle ; a angle ; sl côté de la lumière */
  function barque(c,x,y,s,a,pal,lis,sl,om){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='rgba(2,8,14,.5)';c.beginPath();c.ellipse(4-sl*20,12,78,8,a*.6,0,TAU);c.fill();c.rotate(a);
    const N=P('M-64 -20Q-50 10 -8 11H20Q54 7 68 -26Q10 -6 -64 -20Z'),I=P('M-64 -20Q0 -41 68 -26Q10 -6 -64 -20Z');c.fillStyle=ton(pal,.05);c.fill(I);c.save();c.clip(I);poly(c,[[-70,-26],[0,-44],[72,-32],[70,-22],[0,-29],[-66,-17]],ton(pal,sl>0?.34:.5));for(let i=0;i<7;i++){const q=-46+i*16;line(c,[[q,-32],[q+4,-12]],ton(pal,.22),2.4);line(c,[[q+1.4,-32],[q+5.4,-12]],'rgba('+lis+',.22)',.8)}
      for(const q of[-26,18]){poly(c,[[q-6,-33],[q+4,-33],[q+12,-8],[q,-8]],ton(pal,.5));line(c,[[q+4,-33],[q+12,-8]],'rgba('+lis+',.5)',1)}c.restore();
    c.fillStyle=ton(pal,.3);c.fill(N);c.save();c.clip(N);for(let i=0;i<5;i++){const u=i/5,q=k=>`M-70 ${-20+k*9}Q${-44+k*3} ${-4+k*8} 0 ${-10+k*6}Q${48-k*2} ${-10+k*7} 74 ${-28+k*8}`;c.strokeStyle=ton(pal,.62-u*.42);c.lineWidth=8;c.stroke(P(q(i)));c.strokeStyle='rgba(2,8,14,.6)';c.lineWidth=1.4;c.save();c.translate(0,3.6);c.stroke(P(q(i)));c.restore();c.strokeStyle='rgba('+lis+','+(.34-u*.24)+')';c.lineWidth=.9;c.save();c.translate(0,-3);c.stroke(P(q(i)));c.restore()}
      B(c,null,[-66,-24,136,40],24,'rgba(3,10,16,.3)',5,.05,30,2.6);rect(c,sl>0?-70:20,-30,52,46,lg(c,sl>0?-70:72,0,sl>0?-18:20,0,[[0,'rgba(3,10,18,.6)'],[1,'rgba(3,10,18,0)']]));c.restore();
    c.strokeStyle=ton(pal,.12);c.lineWidth=4.4;c.stroke(P('M-64 -20Q10 -6 68 -26'));c.strokeStyle=ton(pal,.86);c.lineWidth=2.6;c.stroke(P('M-64 -20.6Q10 -6.6 68 -26.6'));c.strokeStyle=ton(pal,.6);c.lineWidth=2;c.stroke(P('M-64 -20Q0 -41 68 -26'));c.strokeStyle='rgba('+lis+',.7)';c.lineWidth=1;c.stroke(P(sl>0?'M10 -13.6Q44 -17 68 -27':'M-64 -21Q-30 -14 0 -13.6'));
    line(c,[[68,-28],[60,0]],ton(pal,.7),3);line(c,[[-64,-22],[-52,-2]],ton(pal,.24),3);c.restore()}
  /* l'ombre du Sans-nom : même silhouette, mêmes instants et même force que dans le jeu, sur un calque assez large pour les ailes du paysage (celui du jeu la coupe net à x = 960) */
  const SN=document.createElement('canvas'),ST=[0,6,13,20,27,33],SK=1.2;
  /* le corps du Sans-nom se cuit à son premier dessin : on le fait à la coupe, dans le noir, pas au milieu d'un plan */
  const chauffeSN=()=>{const e=document.createElement('canvas');e.width=e.height=2;X().sansFond(e.getContext('2d'),480,330,330,0,1,1,{lum:0})};
  function ombreSN(G,plan,t,px,py,r){const T=ST[plan]+t,a=.35*(still()?(T<22?0:1):eio(seg(T,22,11)));if(a<=0)return;const m=G.m+20,w=Math.round((W+2*m)*SK),h=Math.round((H+80)*SK);if(SN.width!==w||SN.height!==h){SN.width=w;SN.height=h}
    const q=SN.getContext('2d');q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.globalAlpha=1;q.clearRect(0,0,w,h);q.setTransform(SK,0,0,SK,m*SK,80*SK);q.save();X().sansFond(q,px,py,r,still()?0:T,1,1,{lum:0});q.restore();q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-in';q.fillStyle='#02080b';q.fillRect(0,0,w,h);
    const c=G.c;c.save();c.globalAlpha*=a;c.drawImage(SN,-m,-80,W+2*m,H+80);c.restore()}
  function pieces(){const {sansFond,K,G,TX,pc,mettre,PC,SOUCHE,LISTE,abs,P_,lisere}=DA3().X;
const CHUTE=(()=>{const o={},v={  /* [x, y au repos, angle, instant] ; tout reste au sol */
 tete:[-222,-44,-1.5,5.2],cage:[-70,-28,1.45,4.9],epL:[150,-22,1.62,4.55],epR:[262,-22,-1.6,4.65],
 yL:[-104,-14,.3,4.45],yR:[118,-14,-.4,4.75],rR1:[190,-8,.1,4.7],rR2:[-120,-8,-.15,4.8],
 brasLH:[-126,-10,1.9,4.85],brasLB:[96,-6,-1.2,4.95],brasRH:[226,-12,1.2,5.05],ancre:[206,-86,-.62,5.3],cape:[128,-8,1.5,5.6],veilleuse:[40,-10,1.5,5.1]};
 for(const k in v){const [x,y,r,ft]=v[k],q=P_[k][3];o[k]={x,y,r,sx:q.sx*(k==='tete'?.95:1),sy:q.sy*(k==='tete'?.95:1),ft}}
 o.ancre.sx=o.ancre.sy=.6;return o})();
function fele(c,q,k){if(k<=0)return;c.save();c.translate(q.x,q.y);c.rotate(q.r);c.scale(q.sx,q.sy);c.translate(0,30);
  const pts=[[2,-80],[10,-68],[22,-58],[16,-44],[30,-34],[24,-18],[36,-4]];let L=0;for(let i=1;i<pts.length;i++)L+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
  let rest=L*k;const chemin=()=>{let r=rest;c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length&&r>0;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]),f=Math.min(1,r/d);c.lineTo(lp(pts[i-1][0],pts[i][0],f),lp(pts[i-1][1],pts[i][1],f));r-=d}};
  c.lineJoin='miter';chemin();c.strokeStyle='#050208';c.lineWidth=5.4;c.stroke();c.translate(2.8,0);chemin();c.strokeStyle='rgba(230,255,244,.95)';c.lineWidth=1.5;c.stroke();c.restore()}
function brisure(c,a){if(a<=0)return;c.save();c.globalAlpha*=a;c.translate(TX,G-222);pc(c,'M-40 10L-34 -16L-25 -2L-17 -30L-8 -6L2 -14L8 2L19 -24L25 -4L35 -12L40 10Q0 -4 -40 10Z','#2a1a1c',[['M-40 10L-34 -16L-30 6Z','rgba(255,174,122,.4)'],['M-17 -30L-8 -6L-14 4Z','rgba(176,244,220,.35)']],6);c.restore()}
/* l'Ancien à terre : pièces du combat posées au sol, assombries par le contre-jour */
function decombres(c){const e=document.createElement('canvas');e.width=1600;e.height=900;const x=e.getContext('2d');x.setTransform(K,0,0,K,0,0);
    const pose={};LISTE.forEach(([n,,,T])=>{if(SOUCHE.has(n))pose[n]=abs(T);else if(CHUTE[n])pose[n]=abs(CHUTE[n])});
    [...LISTE.filter(l=>l[0]!=='tete'),P_.tete].forEach(([n])=>{if(!pose[n])return;if(n==='cage'){mettre(x,PC.cageFond,pose[n]);mettre(x,PC.cageFace,pose[n])}else mettre(x,PC[P_[n][1]],pose[n])});
    brisure(x,1);fele(x,pose.tete,1);
    x.save();x.globalCompositeOperation='source-atop';x.fillStyle='rgba(1,12,18,.38)';x.fillRect(0,0,W,H);x.restore();
    c.fillStyle='rgba(1,8,12,.7)';c.beginPath();c.ellipse(TX,G+6,250,12,0,0,TAU);c.fill();
    const l=lisere(e,-1.6,1.4,'#d6fff0');c.drawImage(e,0,0,W,H);c.drawImage(l,0,0,W,H);e.width=e.height=l.width=l.height=0}
return{sansFond,decombres}}
  /* ---- gestes (83-cine-intro-gestes.js, 83-cine-outro-gestes.js) : adoucis, à-coup qui retombe, hasard fixe, courbe par clés [instant, valeur] sans dépassement ---- */
  const ez=v=>{v=cl(v);return v*v*(3-2*v)},pic=(t,a,mo,de)=>t<a?0:t<a+mo?ez((t-a)/mo):Math.exp(-(t-a-mo)/de),alea=(i,j)=>{const v=Math.sin(i*127.1+j*311.7)*43758.5453;return v-Math.floor(v)};
  const piste=K=>{const n=K.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((K[i+1][1]-K[i][1])/(K[i+1][0]-K[i][0]));for(let i=0;i<n;i++)m.push(i===0||i===n-1?0:d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]));
    return t=>{if(t<=K[0][0])return K[0][1];if(t>=K[n-1][0])return K[n-1][1];let i=0;while(t>K[i+1][0])i++;const h=K[i+1][0]-K[i][0],u=(t-K[i][0])/h,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*K[i][1]+(u3-2*u2+u)*h*m[i]+(3*u2-2*u3)*K[i+1][1]+(u3-u2)*h*m[i+1]}};
  /* un bras : arc de cercle de la racine à la pointe, mou de longueur rho, une onde qui voyage, la pointe qui s'enroule ; posé exactement sur ses deux bouts */
  function arcB(out,x0,y0,x1,y1,rho,sn,t,ph,on,cu){const n=26,B=2*Math.sqrt(6*(1-1/rho))*sn,A=Math.atan2(y1-y0,x1-x0)-B/2;let X=0,Y=0;out[0]=0;out[1]=0;
    for(let i=1;i<n;i++){const u=(i-.5)/(n-1),h=A+B*u+on*Math.sin(u*6.2-t*3.3+ph)*u+(u>.8?-sn*cu*(u-.8)*5:0);X+=Math.cos(h);Y+=Math.sin(h);out[i*2]=X;out[i*2+1]=Y}
    const l=X*X+Y*Y||1,dx=x1-x0,dy=y1-y0,a=(dx*X+dy*Y)/l,b=(dy*X-dx*Y)/l;for(let i=0;i<n;i++){const p=out[i*2],q=out[i*2+1];out[i*2]=x0+p*a-q*b;out[i*2+1]=y0+p*b+q*a}return n}
  /* des oiseaux s'envolent : départ groupé, puis chacun sa route ; lar : largeur du perchoir */
  function envol(c,t,x,y,n,t0,col,lar){c.strokeStyle=col;c.lineCap='round';for(let i=0;i<n;i++){const u=t-t0-.05*i;if(u<=0)continue;const a=-2.7+2.3*(i+.5)/n+.3*(alea(i,2)-.5),v=46+44*alea(i,3),X=x+(alea(i,4)-.5)*(lar||70)+Math.cos(a)*v*u*(1+.12*u),Y=y+(alea(i,5)-.5)*10+Math.sin(a)*v*u*.9+4*Math.sin(u*3+i),s=(4.6+2.4*alea(i,6))*Math.max(.35,1-u*.09),b=Math.sin(u*(15-4*Math.min(1,u*.3))+i*2)*(.95-.3*Math.min(1,u*.3)),d=Math.cos(a)<0?-1:1;c.globalAlpha=Math.min(1,u*8)*Math.max(0,1-Math.max(0,u-3.4)/1.2);c.lineWidth=s*.3;c.beginPath();c.moveTo(X-s,Y-s*b);c.quadraticCurveTo(X-s*.45,Y-s*(.25+.35*b),X,Y);c.quadraticCurveTo(X+s*.45,Y-s*(.25+.35*b),X+s,Y-s*b);c.stroke();c.lineWidth=s*.42;c.beginPath();c.moveTo(X-d*s*.4,Y+.6);c.lineTo(X+d*s*.45,Y-.4);c.stroke()}c.globalAlpha=1}
  return{nuee,ez,pic,alea,piste,arcB,envol,intro:(i,t)=>cine('intro',i,t),outro:(i,t)=>cine('outro',i,t),cuit,ombreSN,chauffeSN,free:()=>{vide();cour='';PI=null;SN.width=SN.height=0},PLANS,X,seg,eio,M,cielNuit,cielVivant,etoiles,mer,brumes,brume,mouettes,ecume,sable,barque,LIS}})();
