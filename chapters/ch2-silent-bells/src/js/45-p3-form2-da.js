/* Phase III · forme II (combat de la Sans-Fond) : dessin des maquettes « c2-combats » (P3 · la Sans-Fond, retouches du 28/11, ripostes revues,
   contres de rage). Même méthode que la forme I (42-p3-da.js) : le code de dessin des maquettes est repris tel quel (plages de lignes copiées,
   noms inchangés) ; le jeu garde ses règles, ses temps et ses poses. Tout ce qui ne bouge pas est pré-calculé une fois (calques de pièce, au premier
   appel de DA4()). Décor : celui de la forme I (DA3, 42-p3-da.js), non redessiné ici. Repère de maquette : sol G = 424, centre en TX = 686 ;
   le jeu décale le tout (46-p3-form2-da-game.js). */
const DA4=(()=>{let L=null;const TR=LB.mem.tracker();const bati=()=>{
const nouvCalque=()=>TR.add(document.createElement('canvas'));   // un seul point de création des calques de cette phase (suivis : LB.mem les libère)
const {W,H,G,TX,TAU,rnd,lg,glow,K,lisere,pc,tr,cl,lp,eio,eo,ei,seg01,piece,mettre,PC,LISTE,mix,SOUCHE,tentacule,sansFond,abs,P_,S01,IMP,LAMP,OR,gl,ln,ring,dot,sparks,bez,faisceau,key,geste,rot,aimR,OC,bouche,oeil,POSE0}=P3_OUTILS(nouvCalque);


function bolt(c,a,b,w,al,seed){NV.foudre(c,a,b,{w:w*1.2,al,seed:seed%97})}
/* tentacule en chair : mêmes teintes que le manteau de la méduse, volume, ventouses, lisière */
function chair(c,p,w,fin=.1,al=1,tour=false){SF.tent(c,p,w,al,0,fin,tour)}
/* ---------- le lambeau de cape coincé sous un pied ---------- */
function lambeau(c,t){NV.lambeau(c,t)}
function cerceau(c,x,y,r,s=1,o){NV.cerceau(c,x,y,r,o)}
/* >>> repris de la maquette c2-combats : orbite des pièces, méduse à découvert, outils d'ancre et de cloche */
const ORB=T=>{const cx=0,cy=-282,o={};
  const rings=['rR1','rR2'],bras=['brasLH','brasLB','brasRH'];
  rings.forEach((n,k)=>{const a=T*.55+k*TAU/2+.9,q=P_[n][3];o[n]={x:cx+Math.cos(a)*152,y:cy+4+Math.sin(a)*44,r:a*.5,sx:q.sx*.55,sy:q.sy*.8,z:Math.sin(a)}});
  bras.forEach((n,k)=>{const a=-T*.7+k*TAU/3;o[n]={x:cx+Math.cos(a)*214,y:cy+46+Math.sin(a)*50,r:a,sx:.74,sy:.74,z:Math.sin(a)}});
  o.epL={x:-196+Math.sin(T)*8,y:cy-66+Math.cos(T*1.2)*8,r:1.2,sx:.9,sy:.9,z:.5};o.epR={x:196-Math.sin(T)*8,y:cy-66+Math.cos(T*1.2+1)*8,r:-1.2,sx:.9,sy:.9,z:.5};
  o.yL={x:-150,y:cy-84+Math.sin(T*1.4)*6,r:-.7+T*.2,sx:.8,sy:.8,z:-.5};o.yR={x:156,y:cy-80+Math.cos(T*1.4)*6,r:.7-T*.2,sx:.8,sy:.8,z:-.5};
  o.tete={x:122,y:cy-84+Math.sin(T*1.3)*5,r:.55,sx:.66,sy:.66,z:-.4};
  o.cage={x:-116,y:cy-84+Math.sin(T*1.1)*5,r:-.5,sx:.72,sy:.72,z:-.4};
  o.ancre={x:Math.cos(T*.4+.6)*230,y:cy+100+Math.sin(T*.4+.6)*40,r:T*.4-1,sx:.46,sy:.46,z:Math.sin(T*.4+.6)};
  o.cape={x:-216,y:cy+20+Math.sin(T)*7,r:.5,sx:.8,sy:.8,z:.2};o.veilleuse={x:210,y:cy+30+Math.cos(T)*7,r:-.4,sx:.9,sy:.9,z:.2};
  return o};
const MED={x:TX,y:G-270,r:80};
const JC=JONC({pc,tr,lg,piece,mettre,TX,G,rnd});   /* jonctions du Phare (44-p3-jonctions.js) */
function eclatee(c,pose,med,t,tent,jonc){const noms=LISTE.map(l=>l[0]);const derriere=noms.filter(n=>pose[n]&&(pose[n].z??-1)<0),devant=noms.filter(n=>pose[n]&&(pose[n].z??-1)>=0);
  const lien=n=>{const q=pose[n];if(tent<=0||SOUCHE.has(n))return;SF.lien(c,n,q,med,tent,0,t)};   // le bras et le tour arrière (41-sans-fond.js)
  const une=n=>{une0(n);if(tent>0&&!SOUCHE.has(n)&&pose[n])SF.lien(c,n,pose[n],med,tent,1,t)};   // puis le tour avant, sur la pièce
  const une0=n=>{if(n==='cage'){mettre(c,PC.cageFond,pose[n]);mettre(c,PC.cageFace,pose[n])}else{if(n==='ancre'&&tent>0)RPR.ombrePiece(NV,c,n,pose[n]);mettre(c,PC[RPR.brasP(n,pose,P_)],pose[n])}};
  const socle=c0=>{const c1=c;c=c0;RPR.souche(NV,c,pose,derriere.filter(n=>SOUCHE.has(n)),mettre,PC,P_);if(jonc)NV.ceinture2(c);if(pose.harpon&&jonc)NV.harponPlante(c,pose.harpon);c=c1};if(!(NV.flash2>0))NV.lot('souche',c,[...NV.clePose(pose,derriere.filter(n=>SOUCHE.has(n))),jonc?1:0],TX-260,110,540,G-78,socle);else socle(c);NV.sansJupe=true;derriere.filter(n=>!SOUCHE.has(n)&&!(n==='tete'&&pose.tete.z===-2)).forEach(n=>{lien(n);une(n)});NV.sansJupe=false;
  /* un bras tient le harpon, passé dans son anneau */NV.tenirH=pose.harpon&&jonc?{q:pose.harpon,k:cl((tent-.35)/.35)}:null;
  if(med.dessin)med.dessin();else if(med.a!==0)sansFond(c,med.x,med.y,med.r,t,med.a??1,med.o??1);
  NV.tenirH=null;NV.sansJupe=false;if(tent>0&&devant.length){NV.sansJupe=true;devant.forEach(lien);NV.sansJupe=false;NV.jupe(c)}devant.forEach(une);if(pose.tete&&pose.tete.z===-2)une('tete')}
const gestes=(t,list,amp,a)=>list.reduce((v,h)=>{const g=geste(t,h,amp,a);return Math.abs(g)>Math.abs(v)?g:v},0);
function ancreDos(c,q){mettreP(c,PCs.ancre,{x:q[0],y:q[1],r:q[2],sx:q[3],sy:q[3]})}
const frappe=(tx,ty,r,s=.82)=>{const[dx,dy]=rot(r,0,150*s);return[tx-dx,ty-dy,r,s]};
const gripPt=q=>{const[dx,dy]=rot(q[2],80*q[3],-92*q[3]);return[q[0]+dx,q[1]+dy]};
const POSTE=[[TX-188,G-292],[TX+190,G-292]];
/* >>> la Sans-Fond (c2-combats « P3 · la Sans-Fond » + retouches du 28/11) : repère, état de scène, sorts.
   Les fonctions de sort prennent le temps de SCÈNE (celui de la maquette) ; la liaison au jeu (46-p3-form2-da-game.js) le déduit du temps
   de jeu avec warp() : les instants du jeu l'emportent, le dessin de la maquette est rejoué à leur rythme. */
const PCs=PC,mettreP=mettre;
const IM_=()=>FDG.bou(MED.x,MED.y-27);
const HXM=()=>IMP.x-30;                    // le Veilleur : la maquette le pose en 272 ; le jeu, sous son point d'impact (repère décalé)
const CINTRE=()=>[430,-10];
const ST={};                               // ce que la riposte reprend du sort (pose, tentacules, pièces), comme S_(3,nom).last / .pts / .T de la maquette
/* temps de jeu -> temps de scène : K = [[instant du jeu, instant de la maquette], …] croissants, pente 1 hors de la liste */
const warp=(t,K)=>{let P=K[0];if(t<=P[0])return P[1]+(t-P[0]);for(let i=1;i<K.length;i++){const Q=K[i];if(t<Q[0])return lp(P[1],Q[1],(t-P[0])/Math.max(1e-3,Q[0]-P[0]));P=Q}return P[1]+(t-P[0])};
const POSE1=T=>{const o=ORB(T),p={};LISTE.forEach(([n,,,Tp])=>{if(SOUCHE.has(n))p[n]=abs({...Tp});else if(o[n])p[n]=abs({...o[n]})});return p};
const orbAbs=(n,T)=>abs({...ORB(T)[n]});

/* la scène au repos et ses réactions : s = {T (phase d'orbite), med(m), pose4(p), tent, riposte (temps de rendu de l'impact)} ; t = temps de rendu */
function scene(c,t,s){const pose=POSE1(s.T);let med={x:MED.x+Math.sin(t*TAU/4.8)*5,y:MED.y+Math.sin(t*TAU/2.4)*6,r:MED.r*(1+.03*Math.sin(t*TAU/2.4)),o:.72+.2*Math.sin(t*TAU/4.8+1)};
  if(s.med)s.med(med);if(s.pose4)s.pose4(pose);
  if(med.clos||med.rot)med.dessin=()=>sansFond(c,med.x,med.y,med.r,t,1,med.o,{clos:med.clos,rot:med.rot});
  ST.last=pose;JC.ombre(c);
  delete pose.cape;lambeau(c,t);
  FDG.ronde(c,false);FDC.fond(c);eclatee(c,pose,med,t,s.tent!=null?s.tent:.75,true)}

/* ---------- Anneaux : les anneaux de la tour deviennent des projectiles (un seul exemplaire de chacun : il part, rebondit, est rattrapé) ----------
   o = {t0 (la tentacule saisit), tl (départ), ti (impact), okT (blocage ou null), i, orb(g) (pose de l'anneau dans son orbite à l'instant g)} */
function anneau(c,t,o){const I=[IMP.x,IMP.y],B=[MED.x-10,MED.y+14],vol=(a,b,k,h)=>[lp(a[0],b[0],k),lp(a[1],b[1],k)-Math.sin(Math.PI*k)*h];
  const un=(q,spin,tient,or)=>{if(tient>0){const b=[lp(B[0],q[0],tient),lp(B[1],q[1],tient)];chair(c,[B,[B[0]-70,B[1]+80],[b[0]+60,b[1]+50],b],22,.3)}cerceau(c,q[0],q[1],or.r+spin,1,or)};
  const fin=o.okT!=null?o.okT:o.ti+.05;
  if(t>o.t0&&t<o.tl){const P=o.orb(t);gl(c,P.x,P.y,70,'200,250,255',S01(t,o.t0,o.tl-o.t0));un([P.x,P.y],0,eio(S01(t,o.t0,o.tl-o.t0)),P)}
  else if(t>=o.tl&&t<fin){const e=Math.max(.05,o.ti-o.tl),P=o.orb(o.tl),k=ei(S01(t,o.tl,e));un(vol([P.x,P.y],I,k,40),k*TAU*1.5,1-eio(S01(t,o.tl+.2*e,.25)),P)}
  else if(o.okT!=null&&t>=o.okT&&t<o.okT+.5){const P=o.orb(o.okT+.5),k=eo(S01(t,o.okT,.5));un(vol(I,[P.x,P.y],k,130),-k*TAU,eio(S01(t,o.okT+.15,.25)),P)}
  sparks(c,IMP.x+8,IMP.y,(t-o.ti)/.3,12,50,'#9ff2ff',o.i)}

/* ---------- Ancre de lune : balancier tenu par une tentacule (retouche du 28/11) ---------- */
const LUNE=133,orbiteL=[[TX+200,300-LUNE],1.89];
const arcL=(a,m,b,sa,sb,k)=>[bez(a,m,b,k),lp(sa,sb,k)];
const luneTh=()=>S.threats&&S.threats.find(h=>h.k==='moon'&&gt<=h.tb+.8);
function etatLune(t){const T1=[IMP.x+6,IMP.y],P1=[T1[0]-Math.cos(2.95)*LUNE,T1[1]-Math.sin(2.95)*LUNE],P2=[T1[0]-Math.cos(2.2)*LUNE,T1[1]-Math.sin(2.2)*LUNE],ARM=[800,150],HAUT=[505,165],PASSE=[IMP.x-215,250],retour=t=>arcL(PASSE,[330,-10],HAUT,3.7+TAU,4.2,eio(S01(t,2.35,.65)));
  if(t<.8){const k=eio(S01(t,.3,.5));return arcL(orbiteL[0],[860,170],ARM,orbiteL[1],-.6,k)}
  if(t<1.5)return[[ARM[0]+Math.sin(t*50)*(t>1.2?3:0),ARM[1]],-.6-.12*S01(t,.8,.7)];
  /* premier coup (refonte du 1er décembre 2026) : l'ancre tournoie, rase le Veilleur et le dépasse (balayage à tenir), puis remonte par l'arrière */
  if(t<1.95){const k=ei(S01(t,1.5,.45));return arcL(ARM,[690,345],P1,-.72,2.95+TAU,k)}
  const th=luneTh(),passe=u=>arcL(P1,[IMP.x-40,IMP.y+40],PASSE,2.95+TAU,3.7+TAU,SUR.racle(u,eo,th));if(t<2.35)return passe(S01(t,1.95,.4));
  /* relâché tard : elle finit de tomber, puis rejoint sa remontée */const fin=th&&th.br!=null?cl((gt-th.br-TENIR.chute)/.24):1;if(fin<1&&t<3){const a=passe(1),b=retour(t);return[[lp(a[0][0],b[0][0],fin),lp(a[0][1],b[0][1],fin)],lp(a[1],b[1],fin)]}
  if(t<3)return retour(t);
  if(t<3.25)return[[HAUT[0]+Math.sin(t*55)*3,HAUT[1]],4.2];
  if(t<3.55){const k=ei(S01(t,3.25,.3));return arcL(HAUT,[470,90],P2,4.2,2.2,k)}
  if(t<4.65)return[[P2[0]+(t>4.1?Math.sin(t*70)*2:0),P2[1]],2.2];
  const k=eio(S01(t,4.65,.8));return arcL(P2,[520,130],orbiteL[0],2.2,orbiteL[1],k)}
const dessinLune=t=>{const[g0,sh]=etatLune(t),g=[g0[0],g0[1]-(t>1.5&&t<3?SUR.leve(g0,sh,LUNE):0)],tete=[g[0]+Math.cos(sh)*LUNE,g[1]+Math.sin(sh)*LUNE];return{g,sh,q:frappe(tete[0],tete[1],sh-1.89,.52),tete}};
function luneFx(c,t){if(t<.3||t>5.45)return;const D=dessinLune(t),g=gripPt(D.q),u=[Math.cos(D.sh),Math.sin(D.sh)],B=[MED.x-14,MED.y+22],P=[B,[B[0]-50,B[1]+70],/* il arrive par le travers de la verge, sous le jas : on le voit entrer dans ses tours */[g[0]-u[0]*34+(B[0]-g[0])*.3,g[1]-u[1]*34+(B[1]-g[1])*.1],g];{const k=FDG.cote(g[0]);if(k!=null){P[1]=[B[0]+50*k,B[1]+70+40*(1+k)];if(k>-.8)P[2][1]+=60*(k+.8);P.cote=k}}ST.lunePts=P;
   for(const h of[1.95,3.55])if(t>h-.2&&t<h+.02)for(const[r,al]of[[.07,.14],[.035,.28]]){c.save();c.globalAlpha=al*(SUR.sur(IMP.x)&&h<2?0:1);ancreDos(c,dessinLune(t-r).q);c.restore()}
   chair(c,P,34,.44);gl(c,...D.tete,60,'170,245,255',.4);ancreDos(c,D.q);/* il serre la verge : trois tours qui passent derrière elle, le dernier plus fin */{const z=D.q[3]/1;for(const[o,w]of[[-23,25],[0,27],[22,20]]){const p=NV.tampon(),n=9;for(let i=0;i<n;i++){const f=i/(n-1)*2-1,a=(o+4*f+3*(1-f*f))*z,b=f*17*z;p[i*2]=g[0]+u[0]*a-u[1]*b;p[i*2+1]=g[1]+u[1]*a+u[0]*b}NV.tentacule(c,p,n,w*z,w*z*.96,{sansVent:1,rond:1,rond2:1})}}
   /* le fer racle le dôme : étincelles au point qui frotte */{dessinLune(t);const p=t>1.5&&t<3?SUR.leve.p:null;if(p){gl(c,p[0],p[1],34,'214,250,255',.8);for(let i=0;i<4;i++)sparks(c,p[0],p[1],((t*5+i*.25)%1),6,54,i%2?'#ffd9a0':'#bff6ff',70+i)}else if(!SUR.sur(IMP.x))sparks(c,IMP.x+8,IMP.y,(t-1.95)/.4,18,80,'#bff6ff',61)}sparks(c,IMP.x+8,IMP.y,(t-3.55)/.4,26,110,'#bff6ff',62)}

/* ---------- Cloche piège et Tempête de cloches : ses pièces l'encerclent ---------- */
const PIEGE=()=>[['epL',HXM()-124,298,.9],['tete',HXM()-8,172,.82],['epR',HXM()+132,298,.9]];   // la maquette les place autour du Veilleur (272) : ici autour du sien
function piege(t,p,t0,hs,tOut,s_){const T=[];if(t<t0||t>tOut+.8){return null}
  PIEGE().forEach(([n,px,py,sz],i)=>{const o=p[n];if(!o)return;const h=hs[i%hs.length],[v,E_]=FDP.vol(t,t0,hs[0],tOut),Q=FDP.VOL.ecart[i];px+=Q[0]*E_;py+=Q[1]*E_;NV.allume(n,v);const u=t-h,sw=u>0&&u<.6?Math.sin(u*22)*.4*(1-u/.6):0;
    o.x=lp(o.x,px,v);o.y=lp(o.y,py,v);o.r=lp(o.r,aimR(px,py,IMP.x-30,IMP.y-6),v)+sw;{const g=FDG.coup(t,h)*v*(i===1?.55:1);o.x+=(IMP.x-o.x)*.22*g;o.y+=(IMP.y-o.y)*.22*g}o.sx=lp(o.sx,sz,v);o.sy=lp(o.sy,sz,v);o.z=1;
    const dx=o.x-(IMP.x-30),dy=o.y-(IMP.y-6),l=Math.hypot(dx,dy)||1,dos=[o.x+dx/l*26*v,o.y+dy/l*26*v],B=[MED.x-30+i*14,MED.y+8];
    T.push({x:o.x,y:o.y,h,v,e:E_,m:bouche(o),P:[B,[lp(B[0],dos[0],.3),Math.min(B[1],dos[1])-70-i*16],[dos[0]+dx/l*90,dos[1]+dy/l*90],dos]})});
  return T}
/* les deux phares restent allumés, tournés vers lui */
function lampe(c,m,v,fort){NV.lampion(c,m,v,fort,IMP)}
function piegeFx(c,t,T,t0,tOut){if(!T)return;const v=T[0].v;FDP.ombres(c,{HXM,G},T,t);
  T.forEach((q,i)=>{if(i!==1)lampe(c,q.m,v,t>q.h-.5&&t<q.h+.15);if(t>q.h-.5&&t<q.h)gl(c,...q.m,56,'200,250,255',S01(t,q.h-.5,.3));
    const w=(t-q.h)/.42;if(w>0&&w<1)FDP.coup(c,{IMP},q,w)})}

/* ---------- Faisceaux croisés : les cloches d'épaule se placent comme des projecteurs et pivotent avec leur faisceau ---------- */
/* k = présence des projecteurs (0..1) ; list = les balayages {side, ts, D, pre, x0, x1} en temps de scène ; x0 -> x1 = course du faisceau */
function spotsPose(t,p,list,k){['epL','epR'].forEach((nm,i)=>{const o=p[nm],B=list.filter(b=>b.side===i).pop();if(!o)return;NV.allume(nm,k*RPR.feuB(t,list.filter(b=>b.side===i)));const[px,py]=RPR.POSTE(POSTE[i],i,TX,G);
    let bx=B?B.x0:TX;if(B)bx=lp(B.x0,B.x1,S01(t,B.ts,B.D));o.x=lp(o.x,px,k);o.y=lp(o.y,py,k);o.r=lp(o.r,aimR(px,py,B&&t>B.ts-.8?bx:TX-120),k);o.sx=lp(o.sx,1.12,k);o.sy=lp(o.sy,1.12,k);o.z=1})}
const balaiS=(c,t,last,B)=>{const nm=B.side?'epR':'epL',q=last[nm];if(!q)return;const pre=B.pre??.6,bx=lp(B.x0,B.x1,S01(t,B.ts,B.D)),src=bouche(q);if(t>=B.ts-pre&&t<B.ts+B.D+.2)oeil(c,q,.9);if(t>=B.ts-pre&&t<B.ts)faisceau(c,src,B.x0,false,S01(t,B.ts-pre,.2));if(t>=B.ts&&t<B.ts+B.D)faisceau(c,src,bx,true,1)};
/* signature : l'éclair part du gouffre (crépitement, puis trait) */
function signature(c,t,t0,ti){if(t>t0&&t<ti-.15)gl(c,MED.x,MED.y-27,30+30*S01(t,t0,Math.max(.1,ti-.15-t0)),'190,250,255',.9);if(t>ti-.15&&t<ti+.12)bolt(c,[MED.x,MED.y-27],[IMP.x,IMP.y],4,1,5)}

/* ---------- Éclatement : tout se rassemble, la gueule se ferme, puis souffle (maquette, temps de scène : charge 0,4 s, souffle 1,6 s) ---------- */
function eclatMed(t,m){m.r*=key(t,[[.4,1],[1.55,.72],[1.75,1.28],[2.4,1]]);m.clos=key(t,[[.4,0],[1.2,.9],[1.6,.9],[1.75,0]])}
function eclatPose(t,p){const k=key(t,[[.4,0],[1.55,.55],[1.75,-.25],[2.7,0]]);for(const n in p)if(!SOUCHE.has(n)){p[n].x=lp(p[n].x,MED.x,k);p[n].y=lp(p[n].y,MED.y,k)}}
function eclatFx(c,t){const g=S01(t,.4,1.2)*(t<1.6?1:0);if(g>0){const pu=.55+.45*Math.cos(TAU*(2.2*g+5*g*g));gl(c,MED.x,MED.y,70+60*g,'220,255,255',g*.8*pu);gl(c,MED.x,MED.y,30+30*g,'255,255,255',.7*g*(1-pu));/* planche : la lueur bat de plus en plus vite avant le souffle */for(let i=0;i<6;i++){const a=i*TAU/6;ln(c,[[MED.x,MED.y],[MED.x+Math.cos(a)*90*g,MED.y+Math.sin(a)*70*g]],`rgba(220,255,255,${g})`,2)}}const u=(t-1.6)/.6;if(u>0&&u<1){for(let i=0;i<3;i++)ring(c,MED.x,MED.y,520*u-i*40,360*u-i*28,`rgba(200,250,255,${(1-u)*(1-i*.3)})`,12*(1-u))}}

/* ---------- Recomposition : pour un instant le Phare se refait ; k = part du chemin vers la tour (0..1) ---------- */
function recompPose(p,k){const P=POSE0();for(const n in p)if(!SOUCHE.has(n)&&P[n]){p[n]={x:lp(p[n].x,P[n].x,k),y:lp(p[n].y,P[n].y,k),r:lp(p[n].r,P[n].r,k),sx:lp(p[n].sx,P[n].sx,k),sy:lp(p[n].sy,P[n].sy,k),z:p[n].z}}}
function recompFragment(c,k){gl(c,lp(TX,IMP.x,k),lp(G-280,IMP.y,k),40,'200,250,255',1);dot(c,lp(TX,IMP.x,k),lp(G-280,IMP.y,k),9,'#fff')}

/* ---------- Tempête de cloches : les deux cloches d'épaule, à leur poste, mitraillent (retouche du 28/11) ---------- */
/* k = présence ; L = [{tau (temps de scène de l'anneau, impact à 2), side}] */
function tempetePose(p,k,L){['epL','epR'].forEach((nm,i)=>{const o=p[nm];if(!o)return;NV.allume(nm,k);const[px,py]=POSTE[i];o.x=lp(o.x,px,k);o.y=lp(o.y,py,k);o.sx=lp(o.sx,1.15,k);o.sy=lp(o.sy,1.15,k);o.z=1;
    let sw=0;L.forEach(q=>{if(q.side===i){const u=q.tau-1.5;if(u>-.25&&u<.35)sw=u<0?(u+.25)*1.2:Math.cos(u*30)*.3*(1-u/.35)}});o.r=lp(o.r,aimR(px,py,IMP.x,IMP.y),k)+sw})}
function tempeteFx(c,t,last,side){const h=2,q=last[side?'epR':'epL'];if(!q)return;const src=bouche(q),dx=IMP.x-src[0],dy=IMP.y-src[1];
  /* lisibilité (6/12) : la cloche qui va tirer se charge (lueur + anneau qui se resserre sur sa bouche), et un repère se resserre sur lui jusqu'à l'impact */
  if(t>h-.75&&t<h-.45){const k=S01(t,h-.75,.3);gl(c,...src,40+30*k,'200,250,255',.4+.6*k);ring(c,...src,34-22*k,34-22*k,`rgba(212,254,255,${.35+.6*k})`,2.5)}
  if(t>h-.75&&t<h+.05){const a=S01(t,h-.75,.2)*(1-S01(t,h-.05,.1));
    const k=S01(t,h-.75,.75),r=44-26*k*k;ring(c,IMP.x,IMP.y,r,r*1.15,`rgba(234,252,255,${(.3+.6*k)*a})`,2+k);if(t>h-.12)gl(c,IMP.x,IMP.y,46,'212,254,255',.6*S01(t,h-.12,.12))}
  if(t>h-.45&&t<h){const k=S01(t,h-.45,.45),a=Math.atan2(dy,dx);for(let j=2;j>=0;j--){const kk=cl(k-j*.08),x=src[0]+dx*kk,y=src[1]+dy*kk;c.save();c.translate(x,y);c.rotate(a);ring(c,0,0,8+8*kk,20+18*kk,`rgba(212,254,255,${1-j*.3})`,4-j);c.restore()}}
  const u=(t-h+.45)/.3;if(u>0&&u<1)ring(c,...src,14+40*u,14+40*u,`rgba(212,254,255,${1-u})`,3)}
/* la file de la tempête : sous chaque cloche d'épaule, une perle par anneau qu'elle doit encore tirer (on voit combien il en reste et de quel côté) ; L = [{tau, side}] */
function tempeteFile(c,last,L,k){if(k<=0)return;['epL','epR'].forEach((nm,i)=>{const q=last[nm];if(!q)return;const n=L.filter(o=>o.side===i&&o.tau<1.55).length;if(!n)return;const[bx,by]=bouche(q);
  for(let j=0;j<n;j++){const x=bx+(j-(n-1)/2)*13,y=by+22;gl(c,x,y,10,'200,250,255',.5*k);dot(c,x,y,3.2,`rgba(234,252,255,${.9*k})`)}})}

/* ---------- Cloches rendues et Glas : les trois pièces plongent à tour de rôle (retouche du 28/11) ----------
   t = temps de scène, h = instant de l'impact en temps de scène, i = rang de la cloche (la pièce qui plonge : épaule gauche, cloche, épaule droite) */
const NOMS3=['epL','tete','epR'];
function plongeon(t,p,h,i,vol){const o=p[NOMS3[i%3]];if(!o||t<h-.8||t>h+.8)return;const home=[o.x,o.y],r0=o.r,s0=o.sx,gu=IM_(),cible=[IMP.x+44,IMP.y-18-(i%3==1?16:0)];
  let q,r=r0,sz=s0,or=false,q0=null;
  if(t<h-.55){const k=eio(S01(t,h-.8,.25));q=[home[0]+22*k,home[1]-14*k];r=lp(r0,aimR(...home,...cible),k)}
  else if(t<h){const k=Math.pow(S01(t,h-.55,.55),1.35),de=[home[0]+22,home[1]-14],at=j=>bez(de,CINTRE(),cible,j);q=at(k);q0=at(cl(k-.12));r=aimR(...q,IMP.x,IMP.y);sz=lp(s0,.66,k)}
  else if(t<h+.55){const k=S01(t,h,.55),at=j=>bez(cible,[480,10],gu,j);q=at(eo(k));q0=at(eo(cl(k-.14)));r=aimR(...cible,IMP.x,IMP.y)-k*TAU;sz=lp(.66,.55,k);or=true}
  else{const k=eio(S01(t,h+.55,.25));q=[lp(gu[0],home[0],k),lp(gu[1],home[1],k)];r=lp(aimR(...cible,IMP.x,IMP.y)-TAU,r0-TAU,k);sz=lp(.55,s0,k)}
  o.x=q[0];o.y=q[1];o.r=r;o.sx=o.sy=sz;o.z=1;vol.push({q,q0,or,h,i,n:NOMS3[i%3],m:bouche(o),t})}
function plongeonFx(c,t,vol){vol.forEach(v=>{if(v.n!=='tete'&&t<v.h-.55)lampe(c,v.m,S01(t,v.h-.8,.2),t>v.h-.3);if(v.q0){ln(c,[v.q0,v.q],v.or?OC(.6):'rgba(180,248,255,.4)',9);gl(c,...v.q,v.or?52:40,v.or?OR:'170,245,255',v.or?.45:.3)}})}
function plongeonImpact(c,t,h){if(t>h-.8&&t<h-.55)gl(c,MED.x,MED.y-27,50,'200,250,255',.7);const u=(t-h)/.3;if(u>0&&u<1){ring(c,IMP.x,IMP.y,16+70*u,12+48*u,`rgba(200,250,255,${1-u})`,3);sparks(c,IMP.x+10,IMP.y-6,u,14,60,'#fff2b8',h*10)}
  const g=(t-h-.5)/.25;if(g>0&&g<1)ring(c,...IM_(),30+60*g,30+60*g,OC(1-g),3)}

/* ---------- Glas et implosion : la méduse se ferme et aspire, puis souffle (temps de scène : charge 4,2 s, souffle 5,9 s) ---------- */
function glasMed(t,m){m.r*=key(t,[[4.2,1],[5.5,.62],[5.9,1.35],[6.5,1]]);m.clos=key(t,[[4.2,0],[5,1],[5.9,1],[6,0]])}
function glasPose(t,p){const k=key(t,[[4.2,0],[5.5,.62],[5.95,-.2],[6.8,0]]);for(const n in p)if(!SOUCHE.has(n)){p[n].x=lp(p[n].x,MED.x,k);p[n].y=lp(p[n].y,MED.y,k)}}
function glasFx(c,t){if(t>4.4&&t<5.9){const k=S01(t,4.4,1.5);ring(c,MED.x,MED.y,230*(1-k)+30,170*(1-k)+22,`rgba(220,255,255,${k})`,2+5*k);gl(c,MED.x,MED.y,40+70*k,'230,255,255',k)}const u=(t-5.9)/.65;if(u>0&&u<1)for(let i=0;i<3;i++)ring(c,MED.x,MED.y,640*u-i*50,430*u-i*34,`rgba(220,255,255,${(1-u)*(1-i*.3)})`,14*(1-u))}

/* ---------- rages de la Sans-Fond (refonte du 1er décembre 2026, maquette c2-grands-sorts-fx SC.p4 pour le Gouffre) ---------- */
/* cloche de bronze (maquette) */
function bronze(c,x,y,s,rot,a,vif,an){if(a<=0)return;NV.bronze(c,x,y,s,rot,a,vif,an)}
function planche(c,x,y,a,L){NV.planche(c,x,y,a,L)}
/* la gueule ouverte du Gouffre : la gueule verticale de la Sans-Fond, distendue (41-sans-fond.js) */
function gueule(c,t,r,a,jour){if(a<=0||r<3)return;SF.gouffre(c,t,r,a,IM_(),jour)}
/* le Gouffre, phase d'aspiration (temps de scène de la maquette : ouverture .4, aspiration de 1,4 à 4,92, cloches avalées à 2,5 / 3,5 / 4,75, la gueule claque à 5) */
const GOUFFRE_B=[[1.5,2.5,110,90,1.9],[2.5,3.5,430,385,1.9],[3.4,4.75,925,345,4.2]];
function gouffre(c,t,rt_){const M_=IM_(),ouv=eio(S01(t,.4,1.1))*(1-eio(S01(t,4.94,.34))),asp=S01(t,1.5,.5)*(1-S01(t,4.92,.09)),R_=34+104*ouv;
 if(ouv>0)for(let i=0;i<10;i++){const sg=i<5?-1:1,j=i%5,an=-1.15+j*.55,L_=(240+(j%2)*40)*ouv,ra=.1+j*.31,bx=M_[0]+sg*R_*.45*Math.cos(ra),by=M_[1]+R_*.45*Math.sin(ra),onde=Math.sin(rt_*4+i)*26;
  /* leurs racines s'étagent autour de la gueule, qui les couvre : jamais toutes d'un point, en éventail */SF.tent(c,Object.assign([[bx,by],[bx+sg*L_*.45,by+Math.sin(an)*L_*.3+onde],[bx+sg*L_*.8,by+Math.sin(an)*L_*.9-onde],[bx+sg*L_,by+Math.sin(an)*L_+onde]],{libre:1}),20-j*1.5,S01(ouv,.03,.09),0,.12,false)}
 if(t<5)gueule(c,rt_,R_,t>4.9?S01(ouv,.02,.3):ouv>.14?Math.max(.85,ouv):0);
 const sp=(u,r0,a0)=>{const r=r0*Math.pow(1-u,1.35),a=a0+u*u*3.4;return[M_[0]+Math.cos(a)*r,M_[1]+Math.sin(a)*r*.78]};
 if(asp>0){for(let i=0;i<46;i++){const u=(rt_*(.55+R01(i,1)*.5)+R01(i,2))%1,r0=300+R01(i,3)*520,a0=R01(i,4)*TAU,p=[0,1,2,3].map(j=>sp(Math.max(0,u-j*.022),r0,a0));NV.souffle(c,p,`rgba(${i%5?'120,226,214':'236,255,250'},${asp*Math.min(1,u*2.5)*.75})`,(1-u)*(i%7?3:7.5)+.8);}
  for(let i=0;i<8;i++){const u=(rt_*.42+i/8)%1,[x,y]=sp(u,560,1.4+R01(i,6)*2.6);c.save();c.globalAlpha=asp*Math.min(1,u*4);planche(c,x,y,rt_*4+i,95*(1-u*.8));c.restore()}
  for(let i=0;i<22;i++){const u=(rt_*.8+R01(i,9))%1,sd=i%2?1:-1,y=i<11?386+R01(i,10)*34:G+3+R01(i,11)*22,x0=M_[0]+sd*(520+R01(i,12)*200),x=lp(x0,M_[0]+sd*40,u*u),l=(30+50*(1-u))*(i<11?.7:1);   // planche : de fines lignes d'eau filent vers la gueule
   c.strokeStyle=`rgba(214,255,244,${asp*Math.min(1,u*3)*(1-u)*.85})`;c.lineWidth=i<11?1.8:2.4;c.beginPath();c.moveTo(x+sd*l,y);c.lineTo(x,y);c.stroke()}
  for(let i=0;i<24;i++){const u=(rt_*1.1+R01(i,8))%1,x=lp(LAMP.x,M_[0],u*u),y=lp(LAMP.y,M_[1],u)+Math.sin(u*9+i)*22*(1-u);gl(c,x,y,14*(1-u)+4,'255,214,120',asp*(1-u*.6))}}   // la lumière du Veilleur est tirée vers elle
 GOUFFRE_B.forEach(([a,b,x0,y0,tl],i)=>{const k=cl((t-a)/(b-a));if(t<b){const q=k*k,tr=S01(t,a-.45,.45)*(1-k),an=Math.sin(rt_*30)*.18*tr+q*(i%2?-5:5),x=lp(x0,M_[0],q),y=lp(y0,M_[1],q)-Math.sin(Math.PI*q)*(i===1?110:i?90:-40),sz=tl*lp(1,.3,q*q);
   RPR.cloche(c,i,t,{x,y,sz,an,k,a,x0,y0,tl},G,bronze)}
  const e=t-b;if(e>0&&e<.35)RPR.avale(c,M_,R_,e,tl,NV.lueur)});
 const cl_=t-5.0;if(cl_>0)RPR.clape(c,M_,G,cl_)}
/* le Gouffre, une cloche recrachée : déjà avalée pendant l'aspiration, elle remonte du fond de la gueule (tl - av .. tl, sans être réaspirée), la gueule s'ouvre, elle est crachée (tl .. ti) ;
   i = rang, big = la dernière (la plus grosse) */
function crache(c,t,tl,ti,av,i,big,rt_){const M_=IM_(),taille=big?5.2:1.9,vol=(t-tl)/Math.max(.1,ti-tl);
 RPR.crach(c,NV,t,rt_);   // la gueule et la cloche derrière les crocs : RPR.bouche (40-fond-cloches.js)
 if(vol>=0&&vol<1){const k=cl(vol),x=lp(M_[0],IMP.x,k),y=lp(M_[1],IMP.y,k*k)-Math.sin(Math.PI*k)*60,sz=lp(taille*.7,taille,k)*(big?.6:1);
  NV.bave(c,u=>[lp(M_[0],IMP.x,u),lp(M_[1],IMP.y,u*u)-Math.sin(Math.PI*u)*60],k,13*sz);bronze(c,x,y,sz,k*(big?2.2:7),1,1,Math.atan2(2*k*(IMP.y-M_[1])-Math.PI*Math.cos(Math.PI*k)*60,IMP.x-M_[0]))}
 const e=(t-ti)/.6;if(e>0&&e<1){sparks(c,IMP.x,IMP.y,e,big?40:18,big?330:120,'#eafff8',3);ring(c,HXM(),G+4,e*(big?760:200),e*(big?150:44),`rgba(190,250,236,${1-e})`,(big?14:7)*(1-e)+1)}}
/* Pluie de cloches : la ronde autour d'elle (n cloches) ; pos(i,n,t) = place de la cloche i dans la ronde */
const rondePos=(i,n,t,v=1)=>{const a=i/n*TAU+t*1.1*v;return[MED.x+Math.cos(a)*175,MED.y+10+Math.sin(a)*62,Math.sin(a)]};
function ronde(c,t,n,a,skip,v){if(a<=0)return;for(let i=0;i<n;i++){if(skip&&skip[i])continue;const[x,y,z]=rondePos(i,n,t,v);gl(c,x,y,40,'200,250,255',.35*a);bronze(c,x,y,1.05+.15*z,Math.sin(t*6+i)*.25,a)}}
/* la roue de lumière : la ronde se resserre en une roue qui roule sur le Veilleur ; k = formation 0..1, x = abscisse du moyeu, a = opacité */
function roue(c,t,k,x,y,a){if(a<=0)return;const r=lp(175,95,k);return NV.roue(c,x,y,r,lp(.36,1,k),-t*9*k,false,a,k)}
const R01=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
/* ---------- cinématiques du Phare (refonte du 1er décembre 2026) ---------- */
/* la souche brisée là où elle s'est arrachée (A12 brisure) */
function brisure(c,a){if(a<=0)return;c.save();c.globalAlpha*=a;c.translate(TX,G-222);pc(c,'M-40 10L-34 -16L-25 -2L-17 -30L-8 -6L2 -14L8 2L19 -24L25 -4L35 -12L40 10Q0 -4 -40 10Z','#2a1a1c',[['M-40 10L-34 -16L-30 6Z','rgba(255,174,122,.4)'],['M-17 -30L-8 -6L-14 4Z','rgba(176,244,220,.35)']],6);c.restore()}
/* A12 : où chaque pièce reste au sol après la mort [x, y au repos, angle, instant de chute] ; tout reste au sol. Écart : brasRH et yL posés devant elle, côté Veilleur
   (ce sont les pièces que ses blessures font tomber en combat : elles doivent se voir) */
const CHUTE=(()=>{const o={},v={
 tete:[-222,-44,-1.5,5.2],cage:[-70,-28,1.45,4.9],epL:[150,-22,1.62,4.55],epR:[262,-22,-1.6,4.65],
 yL:[-150,-14,.3,4.45],yR:[118,-14,-.4,4.75],rR1:[190,-8,.1,4.7],rR2:[-120,-8,-.15,4.8],
 brasLH:[-126,-10,1.9,4.85],brasLB:[96,-6,-1.2,4.95],brasRH:[-320,-10,1.25,5.05],ancre:[206,-86,-.62,5.3],cape:[128,-8,1.5,5.6],veilleuse:[40,-10,1.5,5.1]};
 for(const k in v){const [x,y,r,ft]=v[k],q=P_[k][3];o[k]={x,y,r,sx:q.sx*(k==='tete'?.95:1),sy:q.sy*(k==='tete'?.95:1),ft}}
 o.ancre.sx=o.ancre.sy=.6;return o})();
const CLOCHE=[TX+CHUTE.tete.x,G+CHUTE.tete.y];
/* le Phare effondré (passage forme I -> II) : CHUTE pour les pièces de la maquette, la souche et les autres couchées entre elles ; la caisse (cage) au milieu, debout */
const SOL=(()=>{const o={};for(const k in CHUTE)o[k]={...CHUTE[k]};
 const v={t0:[-30,-16,1.5],t1:[62,-12,-1.45],t2:[-172,-10,1.52],piedL:[-58,-10,.4],piedR:[104,-10,-.3],rL0:[-150,-8,.2],rL1:[24,-6,-.2],rL2:[172,-6,.15],rR0:[-252,-8,-.1],harpon:[-196,-8,1.4],poing:[140,-14,-1.35]};
 for(const k in v){const [x,y,r]=v[k],q=P_[k][3];o[k]={x,y,r,sx:q.sx,sy:q.sy}}
 o.cage={x:8,y:-36,r:.08,sx:P_.cage[3].sx,sy:P_.cage[3].sy};delete o.cape;return o})();
/* passage forme I -> forme II : 86-cine-fond-naissance.js, avec les outils de cette liaison */
const NAI=FNA({G,TX,TAU,lp,ei,gl,mix,abs,P_,PC,LISTE,SOUCHE,SOL,POSE0,POSE1,MED,mettre,ring,lambeau});
/* mort : 86-cine-fond-mort.js */
const MORT=FMO({G,TX,TAU,W,H,cl,lp,ei,eo,eio,seg01,rnd,gl,abs,P_,PC,LISTE,SOUCHE,CHUTE,CLOCHE,LAMP,mettre,lambeau});
/* A12 plan final : la souche du Phare et les pièces au sol à contre-jour sur la lune, la cloche fêlée ; caméra (serré sur la fêlure, lent recul) : celle du jeu (outCam).
   Silhouette et liseré calculés une seule fois (mobile), l'assombrissement varie seul ; calques à la taille du sujet (PFB : cadre en pixels du plein cadre 1600 x 900). */
const PFB=[560,280,1040,570];let PF=null;
function planFinal(c,t,rt_){const k=eio(seg01(t,.6,5.6));
  if(!PF){const mk=()=>{const e=nouvCalque();e.width=PFB[2];e.height=PFB[3];return e},S0=mk(),x=S0.getContext('2d');x.setTransform(K,0,0,K,-PFB[0],-PFB[1]);
    const pose={};LISTE.forEach(([n,,,T])=>{if(SOUCHE.has(n))pose[n]=abs(T);else if(CHUTE[n]&&n!=='cape')pose[n]=abs(CHUTE[n])});
    [...LISTE.filter(l=>l[0]!=='tete'),P_.tete].forEach(([n])=>{if(!pose[n])return;if(n==='cage'){mettre(x,PC.cageFond,pose[n]);mettre(x,PC.cageFace,pose[n])}else mettre(x,PC[RPR.brasP(n,pose,P_)],pose[n])});
    brisure(x,1);MORT.fele(x,pose.tete,1);
    const D0=mk(),y=D0.getContext('2d');y.drawImage(S0,0,0);y.globalCompositeOperation='source-atop';y.fillStyle='rgb(1,12,18)';y.fillRect(0,0,PFB[2],PFB[3]);
    PF={S0,D0,RIM:lisere(S0,-1.6,1.4,'#d6fff0')}}
  c.fillStyle='rgba(1,8,12,.7)';c.beginPath();c.ellipse(TX,G+6,250,12,0,0,TAU);c.fill();lambeau(c,rt_);
  const pose=e=>c.drawImage(e,PFB[0]/K,PFB[1]/K,PFB[2]/K,PFB[3]/K);pose(PF.S0);c.save();c.globalAlpha=lp(.38,.8,k);pose(PF.D0);c.restore();pose(PF.RIM);
  CFX.air(c,t)}
const pts=(imp,lamp)=>{IMP.x=imp.x;IMP.y=imp.y;LAMP.x=lamp.x;LAMP.y=lamp.y};
return{SOUCHE,aimR,rot,frappe,gripPt,dessinLune,piece1:(c,n,q)=>{if(n==='cage'){mettre(c,PC.cageFond,q);mettre(c,PC.cageFace,q)}else mettre(c,PC[n==='brasLH'||n==='brasRH'?n+'c':P_[n][1]],q)},NAI,MORT,planFinal,CHUTE,CLOCHE,bronze,planche,gueule,gouffre,crache,rondePos,ronde,roue,ln,dot,glow,TX,G,MED,IMP,HXM,pts,ST,warp,scene,orbAbs,anneau,luneFx,piege,piegeFx,lampe,spotsPose,balaiS,signature,eclatMed,eclatPose,eclatFx,recompPose,recompFragment,tempetePose,tempeteFx,tempeteFile,plongeon,plongeonFx,plongeonImpact,glasMed,glasPose,glasFx,faisceau,gl,sparks,ring,bouche,key,geste,gestes,S01,eio,eo,ei,lp,cl,bolt};

};
/* mémoire (LB.mem) : les pièces de la Sans-Fond ne servent qu'à la phase III (et au menu ouvert pendant elle) ; libérées ailleurs, reconstruites au prochain DA4(). */
const get=()=>{LB.mem.use('sansfond');return L||(L=bati())};
LIS2.fr.push(()=>{L=null;TR.free()});LB.mem.set('sansfond',{uses:['p3','menu'],free:()=>{L=null;TR.free()}});
return get})();
