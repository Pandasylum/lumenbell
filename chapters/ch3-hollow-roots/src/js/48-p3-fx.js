/* ---------- Phase III · Le Bois-Sourd : dessin des sorts, des rages, des contres, des blessures, de la transition et de la chute (planche validée c3-boss-p3 v7, 8 déc. 2026) ----------
   Le boss (souche puis cerf de bois) est dans 44-p3-boss.js. Les sorts sont les scènes de la planche, jouées à l'heure du jeu : chaque sort de S.sps (20-p1-logic.js, plan) est une scène
   (SC, temps local lt depuis son départ) qui ne fait que déclarer ses calques (collecteur frame / sceneStump) ; draw() les superpose au décor, au Veilleur du jeu et aux blessures
   qui restent (S.wd). Les temps de jeu viennent de SP.p3a / SP.p3b (06-tables.js). Les contres de rage et d'ultime sont ceux de la planche (orage, foudre bleu-blanc, sol fendu, tornade) ;
   le contre d'un sort simple est propre à son sort (planche c3-contres v3, 13 déc. 2026), sans foudre, avec le coup porté commun (LB.impact). ---------- */
const D3=(()=>{
const {drawStag,stagPose,drawStump,stumpPose,arm,chunks,makeChunks,pg,bump,sm,ez,ei,cl,L2,rnd,beat,polyP,strip,bzp,fillP}=B3;
const W=960,H=540,VX=hx,GYW=HY,SHIELD=[hx+82,HY-76],DOME=LB.DOME_FX.r;   /* position du Veilleur : hx, HY (12-da.js) ; SHIELD en dépend (bouclier) */
const STX=700,STY=474;              /* pied de la souche */
const CX=700,CY=498;                /* sol sous le cerf */
const BELL=[451,136];               /* cloche de la tour (glas) */
const SPLIT_T=3.4;
const DEBRIS=makeChunks(404,26,STX,330,620,452,SPLIT_T,null);
const CLODS=makeChunks(505,18,STX,470,520,440,.9,'#141a10');
const TINE=[500,474],PIECE=[STX-250,STY-14];   /* l'andouiller cassé du chef (fin de la P2) et la couronne arrachée de la souche restent au sol */
const GS=()=>S,T3=Object.assign({},SP.p3a,SP.p3b),VIL={villageois};
const SC={};let LY=null,CAV=999,CRV=999,RAGESC=false;
const reg=(nm,d,fn)=>{SC[nm]={d,fn,rage:/^(rage|ult)/.test(nm)}};
const CRX=()=>CRV;   /* tenir raté : départ de la casse du dôme, en secondes depuis le départ de la scène (999 : pas de casse) ; le sort continue son geste sur le Veilleur */
const CA=()=>CAV;                    /* départ du contre de la scène, en secondes depuis son départ (999 : pas de contre) */
function frame(c,T,F){LY={F}}
const heroCombo=()=>null;            /* le Veilleur est celui du jeu (28-p1-render.js) */
/* ---------- effets (aplats du C1, ambre = Veilleur, sève = Bois-Sourd) ---------- */
function shards(c,x,y,d,n,cols,v,seed,dir,spr){if(d<0||d>.6)return;const r=rnd(seed),a0=dir==null?-Math.PI/2:dir,sp=spr==null?4:spr;for(let i=0;i<n;i++){const a=a0+(r()-.5)*sp,s=v*(.4+r()),px=x+Math.cos(a)*s*d,py=y+Math.sin(a)*s*d+420*d*d,z=(3+r()*6)*(1-d/.6),q=r()*6+d*9;
  c.fillStyle=cols[i%cols.length];c.beginPath();c.moveTo(px+Math.cos(q)*z,py+Math.sin(q)*z);c.lineTo(px+Math.cos(q+2.2)*z,py+Math.sin(q+2.2)*z);c.lineTo(px+Math.cos(q+4)*z*.6,py+Math.sin(q+4)*z*.6);c.fill()}}
/* l'issue réelle d'une menace de la scène (posée par layers) : arrêtée sur le bouclier, ou reçue par le Veilleur (les éclats tombent sur lui, pas sur le bouclier) */
const HITG=.14;   /* coup reçu : il glisse du bouclier au Veilleur en HITG s (pas d'éclats qui apparaissent sur lui d'un coup) */
let THS=[];const thAt=(b,g)=>THS.find(h=>Math.abs(h.b-b)<.03&&(!g||h.g===g))||null;const gotHit=b=>{const h=thAt(b,'tap');return!!h&&h.res==='miss'};
function hitFx(c,lt,hits,seed){hits.forEach((ti,i)=>{const d=lt-ti;if(d>=0&&d<.6&&gotHit(ti)){const k=sm(d/HITG),o=[lerp(SHIELD[0]+14,HB[0],k),lerp(SHIELD[1]+(i%2?-20:16),HB[1],k)];shards(c,o[0],o[1],d,12,['#5a4630','#3a2b19','#2c2c1d'],220,seed+i);return}if(d>=0&&d<.6){shards(c,SHIELD[0]+14,SHIELD[1]+(i%2?-20:16),d,12,[B3.AMB[1],B3.AMB[2],B3.AMB[3],'#5a4630'],260,seed+i);
  if(d<.12){c.fillStyle='rgba(255,236,170,'+(.5*(1-d/.12))+')';c.beginPath();c.arc(SHIELD[0]+10,SHIELD[1],22,0,TAU);c.fill()}}})}
function amber(c,pts,w,al){if(al<=0)return;c.lineCap='round';c.lineJoin='round';for(const [k,col] of [[3.2,'rgba(255,190,80,'+.28*al+')'],[1,'rgba(255,214,120,'+.92*al+')'],[.38,'rgba(255,251,234,'+al+')']]){c.strokeStyle=col;c.lineWidth=w*k;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()}}
/* point continu d'une courbe de Bézier (a, m, b) : un projectile suit sa courbe sans sauts d'un échantillon à l'autre */
const bzAt=(a,m,b,u)=>{u=cl(u,0,1);const v=1-u;return[v*v*a[0]+2*v*u*m[0]+u*u*b[0],v*v*a[1]+2*v*u*m[1]+u*u*b[1]]};
/* trajet d'un projectile : il part, prend de la vitesse et touche pile à l'impact (jamais arrivé avant, puis immobile sur le bouclier) */
const fly=u=>{u=cl(u,0,1);return u*(.55+.45*u)};
function bolt(a,b,n,amp,seed){const r=rnd(seed),P=[a];for(let i=1;i<n;i++){const u=i/n,q=L2(a,b,u);P.push([q[0]+(r()-.5)*amp,q[1]+(r()-.5)*amp*.4])}P.push(b);return P}
/* pointe de racine qui jaillit (racines surgies, en série) : fêlure de sève avant, puis la racine */
function spike(c,x,d,h){if(d<-RGT.grow||d>.9)return;const y=GYW+8;   /* la racine pousse pendant RGT.grow s, en accélérant, et culmine pile à l'impact (l'annonce du sol la précède, 27-rages.js) */
  const g=d<0?Math.pow(1+d/RGT.grow,2):d<.55?1:1-sm((d-.55)/.35),H=h*g;if(H<=1)return;
  for(const [dx,s] of [[-14,.62],[13,.74],[0,1]]){const p=polyP([[x+dx-12*s,y+4],[x+dx-3*s,y-H*s*.6],[x+dx+2,y-H*s],[x+dx+6*s,y-H*s*.55],[x+dx+12*s,y+4]]);c.fillStyle=s<1?'#14170e':'#1e2116';c.fill(p);c.strokeStyle=B3.BARK.lit;c.lineWidth=1.6;c.beginPath();c.moveTo(x+dx+2,y-H*s);c.lineTo(x+dx+6*s,y-H*s*.55);c.lineTo(x+dx+12*s,y+4);c.stroke()}
  c.fillStyle=B3.VE[2];c.beginPath();c.moveTo(x+2,y-H);c.lineTo(x+5,y-H+12);c.lineTo(x-1,y-H+10);c.fill();shards(c,x,y,d,8,['#141a10','#2a2a1a'],160,x|0)}
/* onde de racines sous la terre (poing) : le sol se soulève et court jusqu'au Veilleur */
function onde(c,x){const y=GYW+10;c.fillStyle='#10140b';c.beginPath();c.moveTo(x-70,y+6);c.quadraticCurveTo(x-30,y-4,x,y-22);c.quadraticCurveTo(x+30,y-4,x+70,y+6);c.fill();
  c.strokeStyle='rgba(185,207,90,.8)';c.lineWidth=2;c.beginPath();c.moveTo(x-40,y-2);c.lineTo(x-12,y-14);c.lineTo(x+6,y-8);c.lineTo(x+34,y-2);c.stroke();c.strokeStyle=DEC.RIM(.45);c.lineWidth=1.4;c.beginPath();c.moveTo(x-6,y-20);c.quadraticCurveTo(x+24,y-8,x+60,y+3);c.stroke()}
/* étau : deux grosses racines sortent de part et d'autre du Veilleur et se referment sur lui */
function etau(c,u,sq,T){if(u<=0)return;for(const s of[-1,1]){const b=[VX+s*100,GYW+10],top=[VX+s*34,GYW-150-14*sq],m=[VX+s*150,GYW-120];const P=bzp(b,m,top,18).slice(0,Math.max(2,Math.round(18*u)+1));
  const tr=Math.sin(T*40)*2*sq;const p=polyP(strip(P.map(q=>[q[0]+tr,q[1]]),40,6,1));c.fillStyle='#1b1e14';c.fill(p);c.strokeStyle=DEC.RIM(.45);c.lineWidth=1.6;c.stroke(p);
  c.strokeStyle='rgba(185,207,90,'+(.3+.5*sq)+')';c.lineWidth=1.6;c.beginPath();P.forEach((q,i)=>{const o=Math.sin(i*1.2)*4;i?c.lineTo(q[0]+o,q[1]):c.moveTo(q[0]+o,q[1])});c.stroke();
  for(let i=4;i<P.length-1;i+=4){const q=P[i];c.fillStyle='#1b1e14';c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[0]-s*16,q[1]+6);c.lineTo(q[0],q[1]+10);c.fill()}}}
/* tempête de pétales : un flot pâle qui part de la ramure et passe sur le Veilleur */
function petals(c,T,a,b,from,wil){const r=rnd(77);for(let i=0;i<70;i++){const sp=.9+r()*.5,ph=r(),u=((T*.45*sp+ph)%1);if(u<a||u>b)continue;const x=lerp(from[0],-40,u)+Math.sin(T*2+i)*14,y=lerp(from[1],GYW-90+r()*80,Math.pow(u,.7))+Math.sin(T*3+i*1.7)*16,s=3+r()*3;
  c.save();c.translate(x,y);c.rotate(T*4*sp+i);c.fillStyle=wil?B3.WILT[i%3]:B3.PET[i%3];c.beginPath();c.ellipse(0,0,s,s*.5,0,0,TAU);c.fill();c.restore()}}
function tint(c,a){if(a>0){c.fillStyle='rgba(120,210,90,'+(.08*a)+')';c.fillRect(0,0,W,H)}}
function lift(c,a){if(a>0){c.fillStyle='rgba(255,246,214,'+a+')';c.fillRect(0,0,W,H)}}
function bars(c,k){if(k>0){c.fillStyle='#000';c.fillRect(0,0,W,62*k);c.fillRect(0,H-62*k,W,62*k)}}
function glas(c,u){for(let k=0;k<3;k++){const v=u-k*.22;if(v<=0||v>=1)continue;c.strokeStyle='rgba(226,220,160,'+(.6*(1-v))+')';c.lineWidth=1.6;c.beginPath();c.arc(BELL[0],BELL[1],14+v*60,0,TAU);c.stroke()}}


/* ---------- forme I : bras au repos et poses ---------- */
const SHL=[-118,-150],SHR=[122,-140];   /* épaule = le nœud de racines au flanc du tronc (pivot du bras) */
function armsRest(T,o){o=o||{};const f=Math.sin(T*1.1)*.15+.55;return{L:{sh:SHL,el:[-220,-100],fi:[-264,-4],dir:[-.3,1],open:f},R:{sh:SHR,el:[224,-92],fi:[268,-4],dir:[.3,1],open:f}}}
function drawArms(c,S,A,vein){c.save();c.translate(STX+Math.sin(S.t*61)*S.shake,STY-S.lift+S.rise);c.rotate(S.lean);if(S.bs)c.scale(S.bs[0],S.bs[1]);for(const k of['R','L']){const a=A[k];if(a)arm(c,a.sh,a.el,a.fi,a.dir,a.open,B3.BARK,S.t,vein||0,a.dig||0)}B3.shoulders(c,S);c.restore()}
/* le poing vise le bouclier : coordonnées du monde → repère de la souche */
const toS=p=>[p[0]-STX,p[1]-STY];

/* la souche, scène des sorts : les blessures qui restent (couronne, bras) sont ajoutées à la pose du sort */
/* la souche vit (SP.p3a.life) : elle respire, son poids passe d'un poing sur l'autre, elle se penche dans chaque coup (hits) puis se rassied ;
   les poings posés au sol restent plantés dans le monde (le tronc bouge au-dessus d'eux, le coude suit par l'IK) */
function stumpLife(S,A,T,lt,hits){const L=SP.p3a.life,b=Math.sin(T*L.br[0]),H=L.hit,R=L.rec;let dl=Math.sin(T*L.sway[0])*L.sway[1];DY3.souche(S,A,T);
  for(const ti of hits||[])dl+=-H[3]*bump(lt,ti-H[0],ti-H[1],ti+H[2])+R[2]*bump(lt,ti+H[2],ti+R[0],ti+R[1]);
  const bk=1+DY3.souffle(),sx=1+b*L.br[2]*bk,sy=1+b*L.br[1]*bk,lean=(S.lean||0)+dl,c2=Math.cos(lean),s2=Math.sin(lean);
  S.lean=lean;S.bs=[sx,sy];
  for(const k of['L','R']){const a=A[k],pl=a?cl((a.fi[1]+80)/60,0,1):0;if(!pl)continue;   /* poing levé : il suit le corps (passage fondu entre 80 et 20 px du sol) */
    /* point du monde où le poing était posé (sans la vie), ramené dans le repère vivant : rotation inverse puis échelle inverse */
    const w=[a.fi[0]*Math.cos(lean-dl)-a.fi[1]*Math.sin(lean-dl),a.fi[0]*Math.sin(lean-dl)+a.fi[1]*Math.cos(lean-dl)],q=[w[0]*c2+w[1]*s2,-w[0]*s2+w[1]*c2];
    a.fi=L2(a.fi,[q[0]/sx,q[1]/sy],pl)}
  return S}
function sceneStump(c,lt,T,o){o=o||{};const wd=GS().wd||{},A=o.A||armsRest(T);if(wd.armR)delete A.R;
  const S=stumpLife(stumpPose(Object.assign({t:T},wd.crown?{crown:1,crownFall:1}:{},wd.armR?{sh:{R:'torn'}}:{},o.S||{})),A,T,lt,o.hits);
  frame(c,T,Object.assign({piece:!!wd.crown||undefined,under:wd.armR?c=>armDown(c,1):null,boss:c=>{drawStump(c,S);drawArms(c,S,A,o.vein)}},o.F||{}))}

/* ---------- forme II : marche, galop, poses ---------- */
const FEET=B3.LEGS;
function gallop(ph,amp){const f={};[['fn',0],['ff',.5],['hn',.25],['hf',.75]].forEach(([k,o])=>{const a=(ph+o)*TAU,b=FEET[k].foot;f[k]=[b[0]+Math.sin(a)*amp,b[1]-Math.max(0,Math.cos(a))*amp*.9]});return f}
/* le cerf : les blessures déjà reçues (poitrail ouvert, ramure fleurie puis brisée) s'ajoutent à la pose, sauf dans les rages et l'ultime qui les jouent eux-mêmes */
function stag(c,o){o=DY3.cerf(o);if(!RAGESC){const wd=GS().wd||{},p3=!!wd.open,p4=!!wd.ant;
    o=Object.assign({},o,{pal:Math.max(o.pal||2,p4?4:p3?3:2),bloom:Math.max(o.bloom||0,p3?1:0)*(o.bloomK==null?1:o.bloomK),open:Math.max(o.open||0,p3?1:0),grow:Math.max(o.grow||0,p4?1:0),trail:Math.max(o.trail||0,p4?.6:0),antN:o.antN||(p4?ANT_REST:null)})}
  drawStag(c,stagPose(o))}

/* ===================== combos : outils communs ===================== */
/* le relâcher se lit sur le sort : le vortex du tenir (plus bas, « le tenir et son vortex ») ; ici les porteurs (own 1) gardent leur arc d'ambre au relâcher, les autres tenues passent par le vortex */
const BALL=[VX+DOME+14,GYW-82];
function releaseFx(c,lt,holds,own){holds.forEach(([a,b])=>{if(own!==1){vortex(c,lt,'g'+own+b,{mat:own,N:30,seed:b*10|0,a,b});return}
  /* porteur : les flammes de sa bougie sont attirées et se condensent en petite boule de feu devant le Veilleur ; relâcher = elle éclate en braises (planche c3-vortex-relachers, 21 déc. 2026) */
  vortex(c,lt,'pf'+b,{mat:'flame',N:12,seed:b*10|0,a,b,soft:1,small:1,birth:i=>a+.05+i*.03,nat(i,t,V){const st=vstOf(b);if(!st||st.ch==null||t<st.ch)return null;
    const x=lerp(PORT.x0,SHIELD[0]+34,pg(Math.min(t,st.res==='ok'&&st.rt!=null?st.rt:b),b-PORT.walk,b)),R=V.rr[i];return[x-22*PORT.s+(R[0]-.5)*10,GYW-64+(R[1]-.5)*12-Math.sin(t*9+i)*2,R[2]*6,2.2+R[3]*1.4,1]}})})}
const wound=(lt,ca)=>ca==null?0:ez(pg(lt,ca+CT.hit,ca+CT.hit+.25));
/* ===================== contre fantastique (rendu du C1 : orage, foudre bleu-blanc, sol fendu en étoile, onde) ===================== */
/* charge à la lanterne, la nuit tombe et l'orage roule sur la lune ; l'ambre part (cloche / éclats / rayon / tir) et frappe la blessure ;
   la foudre tombe deux fois au même endroit (trois au finish) ; stroboscope ; le sol se fend en étoile, l'onde et les mottes ; arcs sur la plaie */
const CT={charge:.55,hit:.9,b2:.34,dur:2.9};
function eclair(c,a,b,seed,n,amp,w){const r=rnd(seed),p=[a];for(let i=1;i<n;i++)p.push([lerp(a[0],b[0],i/n)+(r()-.5)*amp,lerp(a[1],b[1],i/n)+(r()-.5)*amp*.3]);p.push(b);c.lineJoin='miter';c.lineCap='butt';
  for(const [lw,col] of [[w*3.2,'rgba(140,160,255,.38)'],[w*1.7,'#b9c6ff'],[w,'#ffffff']]){c.strokeStyle=col;c.lineWidth=lw;c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()}return p}
function star(c,x,y,r,n,rot,col,ins){if(r<=1)return;c.fillStyle=col;c.beginPath();for(let i=0;i<n*2;i++){const a=rot+i*Math.PI/n,q=i%2?r*ins:r;i?c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q):c.moveTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath();c.fill()}
function lueurB(c,x,y,r,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(170,190,255,'+a+')');g.addColorStop(.35,'rgba(170,190,255,'+a*.4+')');g.addColorStop(1,'rgba(170,190,255,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}   /* lueur pleine (pas de mode additif) : éclair de l'orage */
/* un coup de foudre (u : secondes depuis l'impact) : le trait, ses branches, les fourches qui courent au sol */
function foudre(c,u,p,gy,seed,w){if(u<0||u>.7)return;const s=seed+((u*22)|0),a=u<.4?1:1-(u-.4)/.3;c.save();c.globalAlpha=a;lueurB(c,p[0],p[1],210,.55*a);
  const tr=eclair(c,[p[0]+50,-30],p,s,10,90,w*(u<.28?1:.6));
  [2,3,5,7].forEach((i,j)=>{const d=tr[i],sd=j%2?1:-1;eclair(c,d,[d[0]+sd*(80+j*26),d[1]+60+j*16],s+7+j,5,34,w*.22)});
  const r=rnd(s+3);for(let i=0;i<4;i++){const x=p[0]+(r()-.5)*240;eclair(c,p,[x,gy],s+50+i,6,46,w*.18)}
  star(c,p[0],p[1],110*(1-cl(u/.45)),12,u*3,'rgba(232,238,255,.3)',.3);star(c,p[0],p[1],56*(1-cl(u/.4)),10,-u*4,'rgba(255,255,255,.45)',.3);c.restore()}
/* le sol se fend en étoile sous lui, l'onde file, les mottes volent ; u : secondes depuis l'impact */
function solFendu(c,x,gy,u,al,big){if(u<0||al<=0)return;const k=ez(cl(u/.14)),S=big?1.35:1;c.save();c.globalAlpha=al;c.save();c.translate(x,gy);c.scale(1,.2);const r=rnd(9);
  for(let i=0;i<11;i++){let an=i*TAU/11+r()*.3,d=0;const p=[[0,0]];for(let j=0;j<4;j++){d+=(34+r()*30)*k*S;an+=(r()-.5)*.6;p.push([Math.cos(an)*d,Math.sin(an)*d])}
    for(const [w,col] of [[15,'#0c0a14'],[6,'rgba(185,198,255,'+(u<1.2?1:Math.max(0,1-(u-1.2)))+')']]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();p.forEach((q,j)=>j?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()}}c.restore();
  if(u<.6){const v=u/.6,R0=(40+v*430)*S;c.strokeStyle='rgba(200,214,255,'+(1-v)+')';c.lineWidth=13*(1-v)+2;c.beginPath();c.ellipse(x,gy,R0,R0*.11,0,0,TAU);c.stroke();
    for(let i=0;i<9;i++){const s=i-4,px=x+s*(20+v*60)*S,py=gy-Math.sin(v*Math.PI)*(60+(i*37)%70)*S,R_=9+(i%3)*4,q=v*7+i;c.fillStyle=i%2?'#1e2116':'#2c2c1d';c.beginPath();for(let j=0;j<3;j++){const a=q+j*2.1;j?c.lineTo(px+Math.cos(a)*R_,py+Math.sin(a)*R_):c.moveTo(px+Math.cos(a)*R_,py+Math.sin(a)*R_)}c.fill()}}c.restore()}
/* arcs électriques sur la plaie */
function arcs(c,p,R_,al,T){if(al<=.02)return;c.save();c.globalAlpha=al;const r=rnd(5+((T*16)|0));for(let i=0;i<4;i++){const a=r()*TAU,b=a+1+r()*2;eclair(c,[p[0]+Math.cos(a)*R_,p[1]+Math.sin(a)*R_*.8],[p[0]+Math.cos(b)*R_,p[1]+Math.sin(b)*R_*.8],(r()*900|0)+1,5,30,1.6)}c.restore()}
/* l'orage : la nuit tombe, les nuées roulent sur la lune (k : 0 à 1) */
function storm(c,T,k){if(k<=.01)return;c.save();c.fillStyle='rgba(6,8,26,'+.55*k+')';c.fillRect(-60,-60,W+120,H+120);const x0=DEC.MOON[0];
  for(let i=0;i<10;i++){const r=rnd(140+i),x=x0-260+i*58+Math.cos(T*1.4+i*.7)*(40+i*8)-(1-k)*120,y=4+i%3*30+Math.sin(T*2+i)*6,w=110+r()*90;
    c.fillStyle='rgba('+(i%2?'26,28,52':'44,44,78')+','+.88*k+')';c.beginPath();[[-1,0],[-.6,-26],[-.1,-18],[.3,-34],[.8,-12],[1,4],[.4,24],[-.3,14],[-.7,22]].forEach(([a,b],j)=>j?c.lineTo(x+a*w,y+b):c.moveTo(x+a*w,y+b));c.closePath();c.fill();
    c.strokeStyle='rgba(190,200,240,'+.25*k+')';c.lineWidth=1.4;c.beginPath();c.moveTo(x-w*.6,y-26);c.lineTo(x-w*.1,y-18);c.lineTo(x+w*.3,y-34);c.stroke()}
  if(Math.sin(T*31)>.75)lueurB(c,x0,40,170,.35*k);c.restore()}
/* tornade de foudre (contre du cerf) : elle monte sous lui, tourne, se charge d'arcs, puis décharge sur la plaie et se défait vers le ciel */
function tornado(c,x,gy,h,w,T,ch,al){if(h<=4||al<=0)return;c.save();c.globalAlpha=al;c.lineCap='round';
  const sx=v=>x+Math.sin(v*3.2+T*1.7)*14*v,rad=v=>lerp(w*.16,w,Math.pow(v,.85))*(1+.06*Math.sin(v*9-T*6));
  /* l'entonnoir : trois aplats de vent (sombre, moyen, liseré clair côté lune), pas de dégradé */
  for(const [k,col] of [[1,'rgba(22,24,44,.5)'],[.66,'rgba(40,44,74,.42)'],[.3,'rgba(80,88,130,.35)']]){c.fillStyle=col;c.beginPath();
    for(let i=0;i<=20;i++){const v=i/20;c.lineTo(sx(v)-rad(v)*k,gy-v*h)}for(let i=20;i>=0;i--){const v=i/20;c.lineTo(sx(v)+rad(v)*k*(k<1?.6:1),gy-v*h)}c.closePath();c.fill()}
  c.strokeStyle='rgba(200,210,250,.45)';c.lineWidth=1.4;c.beginPath();for(let i=2;i<=20;i++){const v=i/20;c.lineTo(sx(v)+rad(v),gy-v*h)}c.stroke();
  /* bandes de vent qui tournent : arcs courts, irréguliers */
  const r=rnd(41);for(let i=0;i<30;i++){const v=((r()+T*(.5+r()*.3))%1),y=gy-v*h,R_=rad(v),a0=T*(5+r()*3)+r()*TAU,len=.9+r()*1.2;
    c.strokeStyle=i%2?'rgba(16,18,34,.75)':'rgba(195,206,255,'+(.45+.5*ch)+')';c.lineWidth=i%2?5:1.8+ch*1.2;c.beginPath();
    for(let k=0;k<=8;k++){const a=a0+k/8*len;c.lineTo(sx(v)+Math.cos(a)*R_,y+Math.sin(a)*R_*.14)}c.stroke()}
  /* poussière et feuilles arrachées au pied, débris qui montent */
  for(let i=0;i<18;i++){const v=(r()+T*.7)%1,a=T*8+r()*TAU,rr=rad(v)*(.6+r()*.5),px=sx(v)+Math.cos(a)*rr,py=gy-v*h+Math.sin(a)*rr*.14;c.fillStyle=i%3?'#2c2c1d':'#8a7f61';c.beginPath();c.ellipse(px,py,4,2,a,0,TAU);c.fill()}
  c.fillStyle='rgba(24,26,20,.6)';c.beginPath();c.ellipse(x,gy,w*.7,12,0,0,TAU);c.fill();
  /* elle se charge : arcs dans l'entonnoir, de plus en plus nombreux */
  if(ch>0){const q=rnd(3+((T*18)|0)),n=1+Math.round(ch*5);for(let i=0;i<n;i++){const v1=.1+q()*.8,v2=Math.min(1,v1+.08+q()*.2),s1=q()<.5?-1:1;
    eclair(c,[sx(v1)+s1*rad(v1)*q(),gy-v1*h],[sx(v2)-s1*rad(v2)*q(),gy-v2*h],(q()*900|0)+1,5,22,1+ch*1.3)}}
  c.restore()}
/* calendrier commun : orage, stroboscope, secousse (u = temps depuis le début du contre) */
const cStorm=u=>u==null?0:sm(pg(u,0,.5))*(1-sm(pg(u,2.3,2.9)));
const cStrobe=(u,big)=>{if(u==null)return 0;const h=CT.hit;let s=bump(u,h-.01,h,h+.12)*.65+bump(u,h+CT.b2-.01,h+CT.b2,h+CT.b2+.1)*.5+(Math.sin(u*90)>.6?bump(u,h+.1,h+.3,h+.7)*.2:0);if(big)s+=bump(u,h+.67,h+.68,h+.8)*.55;return s};
const cShake=(u,big)=>u==null?0:bump(u,CT.hit-.01,CT.hit+.02,CT.hit+.8)*(big?11:8)+bump(u,CT.hit+CT.b2,CT.hit+CT.b2+.02,CT.hit+CT.b2+.4)*4;
/* stun du boss : sonné, il plie, puis se reprend */
const cStun=u=>u==null?0:bump(u,CT.hit,CT.hit+.15,CT.hit+1.6);
function contre(c,lt,ca,L,tg,kind,seed,o){o=o||{};const u=lt-ca;if(u<0||u>CT.dur)return;const gy=o.gy||STY+4,gx=o.gx||tg[0],T=lt+10;
  if(u<CT.charge){const k=u/CT.charge;for(let i=0;i<3;i++){const r=(1-((k+i/3)%1))*70+6;c.strokeStyle='rgba(255,214,120,'+(.25+.6*k)+')';c.lineWidth=2;c.beginPath();c.arc(L[0],L[1],r,0,TAU);c.stroke()}
    c.fillStyle='rgba(255,251,234,'+(.5+.5*k)+')';c.beginPath();c.arc(L[0],L[1],3+5*k,0,TAU);c.fill()}
  const f=pg(u,CT.charge,CT.hit),post=u-CT.hit;
  if(f>0&&f<1){
    if(kind==='cloche'){const p=L2(L,tg,ez(f)),s=18+70*f;c.save();c.translate(p[0],p[1]);c.rotate(-.3+.3*f);
      for(const [w,col] of [[1.25,'rgba(255,190,80,.3)'],[1,'#ffd27a'],[.72,'#fff4d0']]){c.fillStyle=col;c.beginPath();c.moveTo(-s*.62*w,s*.5*w);c.quadraticCurveTo(-s*.58*w,-s*.5*w,0,-s*.62*w);c.quadraticCurveTo(s*.58*w,-s*.5*w,s*.62*w,s*.5*w);c.lineTo(s*.8*w,s*.62*w);c.lineTo(-s*.8*w,s*.62*w);c.closePath();c.fill()}
      c.restore();for(let k=0;k<3;k++){const v=f-k*.18;if(v>0){c.strokeStyle='rgba(255,224,138,'+(.7*(1-v))+')';c.lineWidth=2.5;c.beginPath();c.arc(L[0],L[1],20+v*240,-.6,.6);c.stroke()}}}
    else if(kind==='eclats'){const r=rnd(seed);for(let i=0;i<11;i++){const d=r()*.25,v=pg(f,d,d+.75);if(v<=0||v>=1)continue;const arc=-80-r()*120,p=L2(L,tg,ez(v)),q=[p[0],p[1]+arc*Math.sin(v*Math.PI)];c.save();c.translate(q[0],q[1]);c.rotate(Math.atan2(tg[1]-L[1],tg[0]-L[0])+(r()-.5));
      for(const [w,col] of [[1.5,'rgba(255,190,80,.35)'],[1,'#ffd27a'],[.5,'#fffbea']]){c.fillStyle=col;c.beginPath();c.moveTo(16*w,0);c.lineTo(0,5*w);c.lineTo(-10*w,0);c.lineTo(0,-5*w);c.fill()}c.restore()}}
    else if(kind==='tornade'){/* une étincelle d'ambre court au sol jusque sous lui */const g=[VX+40,GYW+6],e=L2(g,[gx,gy],ez(Math.min(1,f*2.2)));if(f<.5)amber(c,[L2(g,e,Math.max(0,1-.35/Math.max(.01,f*2.2))),e],5,1)}
    else if(kind==='rayon'){const g=[VX+40,GYW+6],e=L2(g,[tg[0],GYW+8],ez(Math.min(1,f*1.6)));amber(c,[g,e],7,1);for(let i=0;i<8;i++){const x=lerp(g[0],e[0],i/8);if(Math.sin(i*2.3+lt*20)>0)amber(c,[[x,GYW+6],[x+6,GYW-14-6*Math.sin(i)]],2,.7)}
      if(f>.6){const h=ez((f-.6)/.4);amber(c,[[tg[0],GYW+6],[tg[0]+8,lerp(GYW,tg[1],h)]],16*h+4,1)}}
    else{const p=L2(L,tg,ez(f));amber(c,[L2(L,tg,Math.max(0,ez(f)-.3)),p],6,1)}}
  if(kind==='tornade'&&!o.small){const B=o.big?1.3:1,h=(o.big?560:500)*ez(pg(u,.62,1.15)),dis=pg(u,1.9,2.6),ch=pg(u,.75,CT.hit)+(post>0?1:0)*(1-pg(post,.2,1.1));tornado(c,gx,gy,h*(1+dis*.3),110*B*(1+dis*.5),lt,Math.min(1,ch),1-dis)}
  if(post<0)return;
  /* l'impact d'ambre, puis la foudre tombe sur la plaie, deux fois (trois au finish) */
  if(post<.7)shards(c,tg[0],tg[1],post,26,[B3.AMB[1],B3.AMB[2],B3.AMB[3],'#2c2c1d','#1e2116'],360,seed+3);
  if(!o.small)solFendu(c,gx,gy,post,1-sm(pg(post,1.3,1.9)),o.big);
  foudre(c,post,tg,gy,seed+61,o.small?9:o.big?20:16);
  if(!o.small)foudre(c,post-CT.b2,[tg[0]-14,tg[1]+10],gy,seed+83,o.big?14:11);
  if(o.big)foudre(c,post-.68,[tg[0]+8,tg[1]-6],gy,seed+97,18);
  if(!o.small)arcs(c,tg,o.r||46,(1-pg(post,.2,1.6))*(post>.1?1:0),T)}
const contreShake=(lt,ca)=>cShake(ca==null?null:lt-ca);
const contreFlash=(lt,ca)=>0;

/* bras de la souche : poing direct (gauche, sur le bouclier) ; poing au sol (droit) qui fait jaillir une racine sous le Veilleur */
function slamL(a,lt,ti){const up=ez(pg(lt,ti-.9,ti-.3)),dn=ei(pg(lt,ti-.25,ti)),bk=sm(pg(lt,ti+.3,ti+.9));if(lt<ti-.9||lt>ti+.9)return 0;
  const R={el:a.el,fi:a.fi},hiE=[-150,-262],hiF=[-212,-330],hF=toS([344,392]),hE=[-262,-196];let el=L2(R.el,hiE,up),fi=L2(R.fi,hiF,up);if(dn>0){el=L2(hiE,hE,dn);fi=L2(hiF,hF,dn)}if(bk>0){el=L2(hE,R.el,bk);fi=L2(hF,R.fi,bk)}
  a.el=el;a.fi=fi;a.dir=dn>0&&bk<1?[-1,.2]:[-.3,1];a.open=dn>0&&bk<1?.15:lerp(.55,1,up);return 1}
function slamR(a,lt,ti){const t0=ti-.45;if(lt<t0-.8||lt>t0+.9)return 0;const up=ez(pg(lt,t0-.8,t0-.25)),dn=ei(pg(lt,t0-.2,t0)),bk=sm(pg(lt,t0+.3,t0+.9));
  const hiE=[200,-250],hiF=[150,-330],gF=[110,-4],gE=[190,-120];let el=L2(a.el,hiE,up),fi=L2(a.fi,hiF,up);if(dn>0){el=L2(hiE,gE,dn);fi=L2(hiF,gF,dn)}if(bk>0){el=L2(gE,a.el,bk);fi=L2(gF,a.fi,bk)}
  a.el=el;a.fi=fi;a.dir=dn>0&&bk<1?[0,1]:[.3,1];a.open=dn>0&&bk<1?1:a.open;return 1}
/* balayage (tenir) : le bras gauche fauche au ras du sol, le dôme le repousse à b */
function sweepL(a,lt,b){if(lt<b-1.3||lt>b+1)return 0;const up=ez(pg(lt,b-1.3,b-.5)),lo=sm(pg(lt,b-.5,b-.2)),sw=pg(lt,b-.2,b),bk=sm(pg(lt,b+.1,b+1));
  let fi=L2(a.fi,[-110,-310],up),el=L2(a.el,[-120,-220],up);if(lo>0){fi=L2(fi,[-250,-80],lo);el=L2(el,[-200,-150],lo)}if(sw>0){fi=[lerp(-250,-336,sw),-80];el=[lerp(-200,-260,sw),-140]}if(bk>0){fi=L2(fi,a.fi,bk);el=L2(el,a.el,bk)}
  a.fi=fi;a.el=el;a.dir=lo>0&&bk<1?[-1,0]:[-.3,1];a.open=lo>0&&bk<1?.2:a.open;return 1}
/* bras arraché : il tombe et reste au sol */
function armDown(c,k){const p=[STX+150,STY+2];c.save();c.translate(p[0],p[1]);c.rotate(-1.2*(1-ez(k)));const P=bzp([0,0],[60,-6],[150,4],12);const pa=polyP(strip(P,50,20,1));c.fillStyle=B3.BARK.base;c.fill(pa);c.strokeStyle=DEC.RIM(.4);c.lineWidth=1.6;c.stroke(pa);
  for(let j=0;j<4;j++){const a=-.6+j*.4,e=[150+Math.cos(a)*40,4+Math.sin(a)*24];c.strokeStyle=B3.BARK.base;c.lineWidth=7-j;c.lineCap='round';c.beginPath();c.moveTo(150,4);c.lineTo(e[0],e[1]);c.stroke()}
  c.fillStyle='#d8cfa8';c.beginPath();c.ellipse(0,0,10,24,0,0,TAU);c.fill();c.fillStyle='#8a7d5a';c.beginPath();c.ellipse(0,0,6,16,0,0,TAU);c.fill();c.restore()}
/* pas du cerf : sabot levé puis frappé (ti-0,45), l'onde court jusqu'au Veilleur (ti) */
const stompLift=(lt,ti)=>bump(lt,ti-.85,ti-.62,ti-.45);
function stompOnde(c,lt,ti,x0){if(lt>ti-.45&&lt<ti)onde(c,lerp(x0,SHIELD[0]+10,pg(lt,ti-.45,ti)))}
const jabOf=(lt,hits)=>hits.reduce((m,ti)=>Math.max(m,bump(lt,ti-.22,ti,ti+.2)),0);
const LOWER=(low,jab)=>({bx:-100*low-26*jab,pitch:-.07*low,neck:-.92*low-.06*jab,head:-.42*low-.12*jab});
/* repères du monde */
const CROWN=[STX-122,STY-236],SHOULDER_R=[STX+122,STY-140],TRUNK=[STX+6,STY-170];
const CHEST=[CX-72*B3.SC,CY-218*B3.SC],ANTW=[CX-182,CY-312];
const ANT_REST={x:478,y:494,rot:-1.42};
const breakAnt=(lt,ti)=>{if(ti==null||lt<ti)return null;const k=pg(lt,ti,ti+.8);return{x:lerp(ANTW[0],ANT_REST.x,ez(k)),y:lerp(ANTW[1],ANT_REST.y,ei(k)),rot:lerp(0,ANT_REST.rot,ez(k))}};


/* ===================== sorts : la forêt elle-même (graines, feuilles, champignons, lierre, lucioles, branches) ===================== */
const LEAF=['#9a6a2c','#b8823a','#cf9c4c','#7a5424'];        /* feuilles mortes : bruns chauds éteints */
const LEAFV=['#4f7a32','#6a9440','#86ad52'];                   /* feuilles vives */
function leaf(c,x,y,s,rot,col){c.save();c.translate(x,y);c.rotate(rot);c.fillStyle=col;c.beginPath();c.moveTo(-s,0);c.quadraticCurveTo(0,-s*.6,s,0);c.quadraticCurveTo(0,s*.6,-s,0);c.fill();
  c.strokeStyle='rgba(20,14,6,.6)';c.lineWidth=.9;c.beginPath();c.moveTo(-s*.9,0);c.lineTo(s*.9,0);c.stroke();c.strokeStyle=DEC.RIM(.35);c.beginPath();c.moveTo(-s*.6,-s*.28);c.quadraticCurveTo(0,-s*.55,s*.6,-s*.2);c.stroke();c.restore()}
function blossom(c,x,y,s,a){if(a<=0)return;c.save();c.globalAlpha*=a;for(let m=0;m<5;m++){c.fillStyle=B3.PET[m%2];c.beginPath();c.ellipse(x+Math.cos(m*1.257)*s*.8,y+Math.sin(m*1.257)*s*.8,s*.7,s*.42,m*1.257,0,TAU);c.fill()}c.fillStyle='#d8c060';c.beginPath();c.arc(x,y,s*.3,0,TAU);c.fill();c.restore()}
/* jeune pousse qui jaillit d'une graine et fouette (g : croissance 0-1, wh : fouet 0-1 vers la gauche) */
function sapling(c,x,gy,g,wh,T,seed,hh){if(g<=0)return;const r=rnd(seed),H=(hh||190)*ez(g),P=[];for(let i=0;i<=10;i++){const v=i/10,bend=-wh*v*v*120+Math.sin(T*3+v*4)*3*v;P.push([x+bend,gy-v*H*(1-wh*.25*v)])}
  const p=polyP(strip(P,16,3,1));c.fillStyle='#2e3a1e';c.fill(p);c.strokeStyle=DEC.RIM(.5);c.lineWidth=1.3;c.beginPath();P.forEach((q,i)=>i?c.lineTo(q[0]+3,q[1]):c.moveTo(q[0]+3,q[1]));c.stroke();
  for(let i=3;i<10;i+=2){const q=P[i],sd=i%4?1:-1,e=[q[0]+sd*24*g,q[1]-14*g];c.strokeStyle='#2e3a1e';c.lineWidth=2.4;c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(e[0],e[1]);c.stroke();leaf(c,e[0],e[1],11*g,sd*.6-wh,LEAFV[i%3])}
  /* épines au bout */const t=P[10];c.fillStyle='#c9bd94';c.beginPath();c.moveTo(t[0]-3,t[1]);c.lineTo(t[0]-12-wh*8,t[1]-6+wh*8);c.lineTo(t[0]+2,t[1]+4);c.fill()}
function acorn(c,x,y,s,rot){c.save();c.translate(x,y);c.rotate(rot);c.fillStyle='#8a6a34';c.beginPath();c.ellipse(0,2,s*.6,s*.8,0,0,TAU);c.fill();c.fillStyle='#3a2b19';c.beginPath();c.ellipse(0,-s*.35,s*.72,s*.4,0,0,TAU);c.fill();
  c.fillStyle='rgba(185,207,90,.9)';c.beginPath();c.arc(-s*.2,s*.2,s*.18,0,TAU);c.fill();c.restore()}
/* vesse-de-loup : elle sort de terre, enfle, crève en nuage de spores (b : éclatement en s) */
function puffball(c,x,gy,g,sw,b){if(g<=0)return;const s=(24+sw*20)*ez(g);if(b==null||b<0){c.fillStyle='#2a2a1a';c.fillRect(x-4,gy-s*.6,8,s*.6);
  c.fillStyle='#b8ac84';c.beginPath();c.ellipse(x,gy-s*.8,s,s*.75,0,0,TAU);c.fill();c.fillStyle='#8a7f61';c.beginPath();c.ellipse(x+s*.2,gy-s*.6,s*.75,s*.5,0,0,Math.PI);c.fill();
  c.fillStyle='rgba(90,80,56,.8)';for(let i=0;i<5;i++){c.beginPath();c.arc(x-s*.5+i*s*.25,gy-s*(1-.08*(i%2)),1.6,0,TAU);c.fill()}c.strokeStyle=DEC.RIM(.5);c.lineWidth=1.2;c.beginPath();c.ellipse(x,gy-s*.8,s,s*.75,0,Math.PI*1.1,Math.PI*1.75);c.stroke();return}
  if(b<.5){c.fillStyle='#4a4430';c.beginPath();c.ellipse(x,gy-6,s*.8,6,0,0,TAU);c.fill()}}
function spores(c,x,y,d,tx){if(d<0||d>.8)return;const r=rnd(x|0),v=d/.8;for(let i=0;i<26;i++){const a=r()*TAU,rr=(10+r()*50)*ez(Math.min(1,v*2)),px=lerp(x,tx,Math.min(1,v*1.6)*(.5+r()*.5))+Math.cos(a)*rr,py=y-20+Math.sin(a)*rr*.6-v*20;
  c.fillStyle='rgba(226,220,170,'+(.8*(1-v))+')';c.beginPath();c.arc(px,py,2+r()*3,0,TAU);c.fill()}}
/* luciole : petit point de sève, lueur courte (sprite ≤ 18 px) */
function firefly(c,x,y,a){if(a<=0)return;c.fillStyle='rgba(185,207,90,'+(.25*a)+')';c.beginPath();c.arc(x,y,9,0,TAU);c.fill();c.fillStyle='rgba(235,250,170,'+a+')';c.beginPath();c.arc(x,y,3.2,0,TAU);c.fill()}

/* difficulté : Facile / Normal / Difficile (aucune accélération : nombre d'éléments, pièges, maintiens) */
const DF=o=>o[S.dk];


const IVY=[-1,1].map(s=>{const P=[];for(let i=0;i<=30;i++){const v=i/30;if(v<.45){const u=v/.45;P.push([lerp(STX-150,VX+s*DOME*.95,u)+Math.sin(u*9)*8,GYW+6-Math.sin(u*Math.PI)*6])}else{const u=(v-.45)/.55,a=s<0?Math.PI-u*Math.PI*.5:u*Math.PI*.5;P.push([VX+Math.cos(a)*DOME,GYW-Math.sin(a)*DOME])}}return P});
/* ronce : brins épineux qui s'enroulent sur le dôme (u : pousse) */
function bramble(c,u,T,sq,bare){if(u<=0)return;sq=sq||0;IVY.forEach((P,j)=>{const n=Math.max(2,Math.round(P.length*u)),f=1-.1*sq,Q=P.slice(0,n).map((q,i)=>i>=P.length*.45?[VX+(q[0]-VX)*f,GYW+(q[1]-GYW)*f]:q);c.strokeStyle='#22200f';c.lineWidth=7+3*sq;c.lineCap='round';c.beginPath();Q.forEach((q,i)=>i?c.lineTo(q[0],q[1]+Math.sin(i+j)*3):c.moveTo(q[0],q[1]));c.stroke();
  c.strokeStyle=DEC.RIM(.45);c.lineWidth=1.2;c.stroke();if(!bare)for(let i=2;i<Q.length;i+=2){const q=Q[i],sd=i%4?1:-1;c.fillStyle='#c9bd94';c.beginPath();c.moveTo(q[0]-3,q[1]);c.lineTo(q[0]+sd*4,q[1]-11);c.lineTo(q[0]+3,q[1]);c.fill()}})}

/* ===================== le tenir et son vortex (planche validée c3-tenir-vortex, Kevin 13 déc. 2026 ; docs/decisions/2026-12-13-tenir-vortex.md) =====================
   Le vortex n'existe que pendant le tenir chargé : th.vx (20-p1-logic.js) est posé dès que la tenue atteint LB.HERO_T.release.min, pas avant le début de la tenue du sort (th.hs).
   Les éléments du sort quittent leur chemin, aspirés en spirale (un sens, trois bras), et se rangent un à un sur une boule nette devant le Veilleur (BALL).
   Boule pleine (fenêtre de parade avant le contact, dgv().act) : elle se tasse, tremble, se fend et crépite (le signal, image ; le son : 84-sfx.js).
   Issues : relâcher dans la fenêtre = la boule éclate, le sort est dissipé (pas de renvoi au boss) ; trop tôt = le vortex se défait, la boule éclate sur lui ;
   pas tenu = le sort suit son chemin et frappe ; trop tard ou fatigue = la boule retombe sur le dôme qui cède (LB.domeCrush, 28-p1-render.js). Aucun repère sur le Veilleur ni sa lanterne.
   VT : durées et mesures du dessin (s, px) : inn = entrée d'un élément dans la spirale, spin = tours par seconde, R0 / Rs / Rr = rayons de départ, rb = rayon de la boule,
   rb = grosse boule des tenir qui absorbent les éléments (lisible) ; sm = échelle des petits vortex des renvois d'ennemis (porteurs : o.small) ;
   full = tassement de la boule pleine, tot / tard = trajet de la boule jusqu'au Veilleur / au dôme. */
const VT={inn:.45,spin:3.4,R0:105,Rs:38,Rr:24,rb:30,sm:NOY.r.p3/30,full:.08,tot:.24,tard:.26};   /* tot, tard : le trajet glisse (départ et arrivée en douceur), jamais d'à-coup */
const HB=[VX+18,GYW-80];   /* là où le sort touche le Veilleur */
const VMAT={
  thorn:{cols:['#c9bd94','#22200f','#a89a6e','#3a3320'],sh:'tri',core:'#22200f',mid:'#3a3320',sz:8},
  leaf:{cols:LEAF,sh:'leaf',core:'#4a3418',mid:'#7a5424',sz:8},
  spore:{cols:['#d8cfa8','#b8ac84','#e2dcaa','#8a7f61'],sh:'dot',core:'#8a7f61',mid:'#b8ac84',sz:6},
  fly:{cols:['#ebfaaa'],sh:'fly',core:'#4a5a20',mid:'#7a9436',sz:4},
  bark:{cols:['#3a2b19',LEAFV[0],'#6a5a34',LEAFV[1]],sh:'mix',core:'#2a1f12',mid:'#4a3a22',sz:7},
  gust:{cols:LEAF.concat(['#dce2c8']),sh:'leaf',core:'#4a3418',mid:'#7a5424',sz:8},
  dust:{cols:['#8a7f61','#5a4630','#b8ac84'],sh:'dot',core:'#3a2f1e',mid:'#5a4630',sz:6},
  flame:{cols:['#ffd070','#ff9a35','#ffe08a'],sh:'flame',core:'#3a1a08',mid:'#a2481a',sz:5},   /* porteurs : les flammes des bougies (planche c3-vortex-relachers) */
  petal:{cols:['#ece08c','#d8a85a','#f2e8b0'],sh:'leaf',core:'#4a3a18',mid:'#8a7a38',sz:6}};   /* charge fleurie : les fleurs semées par ses sabots */
let VXS=[],VK=1;   /* VK : échelle du vortex en cours (1, ou VT.sm pour un renvoi d'ennemi) */   /* tenues de la scène en cours (posées par layers) : {b, ch, res, rt} en secondes depuis le départ de la scène */
const vstOf=b=>VXS.find(h=>Math.abs(h.b-b)<.03)||null;
/* fin de l'objet du sort (ronce, branche) : cassé net au bon relâcher, il frappe sinon */
const vEnd=st=>!st||!st.res?99:st.res==='tot'?st.rt+VT.tot:st.res==='tard'?st.rt+VT.tard:st.rt;
const vAct=()=>dgv().act,vGrace=()=>LB.hero.dur('block').grace;
function vchip(c,M,i,x,y,s,rot,al){if(al<=0)return;const col=M.cols[i%M.cols.length],sh=M.sh==='mix'?(i%2?'leaf':'tri'):M.sh;c.save();c.globalAlpha*=Math.min(1,al);
  if(sh==='leaf')leaf(c,x,y,s,rot,col);else if(sh==='fly')firefly(c,x,y,1);else if(sh==='flame')flammeA(c,x,y+s*.9,s*.9,s*3,Math.sin(rot*3)*.25,rot*2+i,1);
  else{c.translate(x,y);c.rotate(rot);c.fillStyle=col;c.beginPath();if(sh==='dot')c.arc(0,0,s*.5,0,TAU);else{c.moveTo(-s,s*.5);c.lineTo(s*1.2,0);c.lineTo(-s,-s*.5)}c.fill()}
  c.restore()}
/* la boule : le noyau commun (26-fx.js, NOY), fait de la matière du sort ; fentes quand elle est pleine */
function vball(c,m,x,y,r,cr,seed,lt){noyau(c,m,x,y,r,{seed,time:lt,gy:GYW});noyauDessus(c,m,x,y,r,cr,seed)}
/* tirages fixes de chaque tenue (clé : scène, difficulté, tenue) ; tb = naissance de chaque élément, te = au-delà, il n'est plus aspiré (rafale déjà passée) */
const VC={};
function vset(key,o){const k=key+'|'+S.dk;let V=VC[k];if(V)return V;const r=rnd(o.seed|0),M=VMAT[o.mat]||VMAT.dust;V=VC[k]={r:[],rr:[],sz:[],tb:[],te:o.te?[]:null};
  for(let i=0;i<o.N;i++){V.r.push(r());V.rr.push([r(),r(),r(),r()]);V.sz.push(M.sz*(.8+r()*.5))}
  for(let i=0;i<o.N;i++){V.tb.push(o.birth?o.birth(i):-99);if(V.te)V.te.push(o.te(i))}return V}
/* remplissage de la boule (0 à 1) : du début du sort (o.a) jusqu'à la boule pleine, seulement depuis que le vortex tourne */
/* entrée dans la spirale : VT.inn, raccourcie si la tenue commence tard, pour que la boule soit toujours pleine à l'ouverture de la fenêtre (jamais d'éclatement avant d'avoir pu charger) */
const vInn=(o,st)=>Math.max(.12,Math.min(VT.inn,o.b-vAct()-st.ch));
function vk(o,st,t){if(!st||st.ch==null||t<st.ch)return 0;if(st.rt!=null)t=Math.min(t,st.rt);return pg(t,o.a,o.b-vAct())*ez(pg(t,st.ch,st.ch+vInn(o,st)))}
function vballC(o,t){const f=o.b-vAct(),full=t>=f;return{C:full?[BALL[0]+Math.sin(t*70)*1.6,BALL[1]+Math.cos(t*83)*1.1]:BALL,sc:1-.14*ez(pg(t,f,f+VT.full)),cr:full?.45+.55*pg(t,f,o.b+vGrace()):0,full}}
function vpos(V,N,i,t,k,C,sc){const q=sm(cl((k-(i/N)*.5)/.5)),   /* chaque élément se range à son tour ; le dernier pile quand la fenêtre s'ouvre (boule pleine = on peut relâcher, jamais avant) */
  rr=VT.rb*VK*.88*sc*Math.sqrt((i+.5)/N),a0=i*2.39996,R0=(VT.R0+(i%3)*VT.Rs+V.r[i]*VT.Rr)*(VK<1?.65:1),R_=lerp(R0,rr,q),an=a0+(1-q)*(t*VT.spin+(R_-rr)/42);
  return[C[0]+Math.cos(an)*R_,C[1]+Math.sin(an)*R_*.8,q,an]}
/* position d'un élément avant l'issue : son chemin naturel (o.nat), aspiré par le vortex pendant le tenir ; sans chemin, il n'existe que dans le vortex */
function vposA(o,V,st,i,t){const n=o.nat?o.nat(i,t,V):null;if(t<V.tb[i])return null;if(!st||st.ch==null||t<st.ch)return n;
  const cs=Math.max(st.ch,V.tb[i]);if(V.te&&cs>V.te[i])return n;
  const w=ez(pg(t,cs,cs+vInn(o,st))),k=vk(o,st,t),B=vballC(o,t),v=vpos(V,o.N,i,t,k,B.C,B.sc),s=V.sz[i];
  if(!n)return[v[0],v[1],v[3]*2,s*.8,1];
  return[lerp(n[0],v[0],w),lerp(n[1],v[1],w),lerp(n[2],v[3]*2+i,w),lerp(n[3],s*(1-.25*v[2]),w),lerp(n[4],1,w)]}
/* une tenue : o = {mat, N, seed, a, b, birth(i), nat(i,t,V), te(i)} ; renvoie son état (vstOf) */
function vortex(c,lt,key,o){const st=vstOf(o.b);if(!st&&!o.nat)return null;VK=o.small?VT.sm:1;const V=vset(key,o),M=VMAT[o.mat]||VMAT.dust,N=o.N,res=st&&st.res,d=res?lt-st.rt:-1;
  if(!res){/* avant l'issue */
    const k=vk(o,st,lt),on=!!st&&st.ch!=null&&lt>=st.ch,B=vballC(o,lt);
    const rk=VT.rb*VK*B.sc*(.3+.7*k);if(on&&k>0)vball(c,o.mat,B.C[0],B.C[1],rk,0,o.seed,lt);   /* le cœur mat, puis les éléments rangés par-dessus : la boule se lit faite d'eux */
    for(let i=0;i<N;i++){const p=vposA(o,V,st,i,lt);if(p)vchip(c,M,i,p[0],p[1],p[3],p[2],p[4])}
    if(on&&k>0)noyauDessus(c,o.mat,B.C[0],B.C[1],rk,B.full?B.cr:0,o.seed);
    return st}
  if(d>1)return st;
  const t0=st.rt,k0=vk(o,st,t0),B0=vballC(o,t0),r0=VT.rb*VK*B0.sc*(.3+.7*k0),q=rnd((o.seed|0)+7),dm=[VX+40,GYW-DOME+14];
  for(let i=0;i<N;i++){const p=vposA(o,V,st,i,t0),rv=q(),ra=q();if(!p)continue;
    if(res==='ok'){const a=Math.atan2(p[1]-HB[1],p[0]-HB[0])+(ra-.5)*1.4,v=260+rv*300;   /* dissipé : les éléments partent loin du Veilleur, jamais sur lui */
      vchip(c,M,i,p[0]+Math.cos(a)*v*d,p[1]+Math.sin(a)*v*d*.8+380*d*d,p[3],p[2]+d*9*(rv-.5),1-pg(d,.45,.9))}
    else if(res==='tot'){if(d<VT.tot){const u=sm(d/VT.tot);vchip(c,M,i,lerp(p[0],HB[0]+(ra-.5)*30,u),lerp(p[1],HB[1]+(rv-.5)*50,u),p[3],p[2],1)}
      else{const e=d-VT.tot,a=-Math.PI*.5+(ra-.5)*3.2,v=160+rv*220;vchip(c,M,i,HB[0]+Math.cos(a)*v*e,HB[1]+Math.sin(a)*v*e+420*e*e,p[3],p[2]+e*8,1-pg(e,.3,.6))}}
    else if(res==='tard'){const tg=[VX+(p[0]-VX)*.35,GYW-DOME*.75+(rv-.5)*30];if(d<VT.tard){const u=sm(d/VT.tard);vchip(c,M,i,lerp(p[0],tg[0],u),lerp(p[1],tg[1],u),p[3],p[2],1)}
      else{const e=d-VT.tard;vchip(c,M,i,tg[0]+(ra-.5)*160*e,tg[1]+520*e*e,p[3],p[2]+e*6,1-pg(e,.35,.7))}}
    else{const a=-Math.PI*.5+(ra-.5)*3.4,v=140+rv*200;vchip(c,M,i,p[0]+Math.cos(a)*v*d,p[1]+Math.sin(a)*v*d+420*d*d,p[3],p[2]+d*8,1-pg(d,.3,.6))}}
  /* la boule elle-même */
  if(st.ch!=null){const cs=[M.core,M.mid,M.cols[0]];if(res==='ok')shards(c,BALL[0],BALL[1],d,16,cs,320,o.seed|0,-.45,2.2);
    else if(res==='tot'){if(d<VT.tot){const u=sm(d/VT.tot);vball(c,o.mat,lerp(BALL[0],HB[0],u),lerp(BALL[1],HB[1],u),r0*(1-u*.5),0,o.seed,lt)}else shards(c,HB[0],HB[1],d-VT.tot,16,cs,260,o.seed|0)}
    else if(res==='tard'){if(d<VT.tard){const u=sm(d/VT.tard);vball(c,o.mat,lerp(BALL[0],dm[0],u),lerp(BALL[1],dm[1],u),r0,B0.cr,o.seed,lt)}else shards(c,dm[0],dm[1],d-VT.tard,18,cs,260,o.seed|0)}}
  if(res==='none'&&o.nat&&!o.soft)shards(c,HB[0],HB[1],d,18,[M.core,M.mid].concat(M.cols),240,(o.seed|0)+3);
  return st}

/* --- forme I · 1 : Semis (angles variés, puis la ronce à tenir) --- */

reg('semis',5.4,(c,lt,T)=>{
  const Q=DF(T3.semis),hits=Q.h.map(h=>h[0]),H_=[Q.R],sh=bump(lt,.1,.35,.9),A=armsRest(T);if(sh>0)for(const k of['L','R']){const a=A[k];a.fi=L2(a.fi,[a.fi[0]*.9,-240],sh*.6);a.dir=[a.dir[0],-1];a.open=1}
  const X=Q.h.map(([ti,k],i)=>k==='bas'?SHIELD[0]+44+(i%2)*22:430-(i%2)*20),R0=Q.R[0],R1=Q.R[1],gr=t=>ez(pg(t,R0-.5,R0)),rg=gr(lt);
  /* la ronce : ses épines sont les éléments du sort (vortex) ; la tige nue reste, cassée net au bon relâcher */
  const VS={mat:'thorn',N:26,seed:11,a:R0-.45,b:R1,birth:i=>R0-.5+(i/26)*.5,
    nat(i,t,V){const R=V.rr[i],P=IVY[i%2],p=P[Math.max(2,Math.round(30*gr(V.tb[i])))],sq=ez(pg(t,R1-.22,R1));
      return[lerp(p[0]+(R[0]-.5)*10,HB[0]+(R[1]-.5)*40,sq),lerp(p[1]-6+(R[2]-.5)*10,HB[1]+(R[3]-.5)*60,sq),R[0]*6,V.sz[i],ez(pg(t,V.tb[i],V.tb[i]+.12))]}},
    end=vEnd(vstOf(R1)),rb=lt-end;
  sceneStump(c,lt,T,{S:{shake:sh*2.5},A,hits:hits.concat(R1),F:{hero:heroCombo(lt,hits,H_),
    mid:c=>{Q.h.forEach(([ti,k],i)=>{   /* Semis : la pousse grandit depuis son gland sur 0,55 s, comme avant la PR 332 (retour APK de Kevin : « c'était mieux quand elles grandissaient ») */
      const fall=pg(lt,.4+i*.1,.85+i*.1),g=pg(lt,ti-.7,ti-.15),wh=bump(lt,ti-.12,ti,ti+.25),dry=sm(pg(lt,ti+.4,ti+1.2)),x=X[i];
      if(fall>0&&fall<1)acorn(c,lerp(STX-80+i*20,x,fall),lerp(STY-300,GYW+4,fall*fall)-Math.sin(fall*Math.PI)*60,7,fall*8);if(fall>=1&&g<=0)acorn(c,x,GYW+2,7,.4);
      c.save();if(dry>0)c.globalAlpha=1-dry*.8;if(k==='bas')sapling(c,x,GYW+6,g*(1-dry*.4),Math.max(wh*1.1,dry*.6),T,i+3,120);else sapling(c,x,GYW+6,g,Math.max(sm(pg(lt,ti-.25,ti))*1.55,dry*1.5),T,i+7,300);c.restore()});
      /* le gland noir de la ronce */const fr=pg(lt,.9,1.3);if(fr>0&&lt<Q.R[0])acorn(c,lerp(STX-60,VX+40,fr),lerp(STY-300,GYW+4,fr*fr)-Math.sin(fr*Math.PI)*50,8,fr*6);
      const cv=CRX();   /* tenir raté : la ronce ne se dénoue pas, elle se resserre sur le dôme jusqu'à ce qu'il casse */
      if(cv<99){if(lt<cv+.9){c.save();c.globalAlpha=1-pg(lt,cv+.6,cv+.9);bramble(c,lt<cv?rg:1,T,ez(pg(lt,cv,cv+.4)),1);c.restore()}}else if(rb<0)bramble(c,rg,T,0,1)},
    over:c=>{if(sh>0)shards(c,STX-20,STY-330,lt-.2,10,LEAF,200,9);
      if(rb>=0&&rb<.6&&CRX()>=99)shards(c,VX,GYW-80,rb,22,['#22200f','#3a3320','#c9bd94'],300,19);hitFx(c,lt,hits,53);vortex(c,lt,'semis',VS)}}})});

/* --- forme I · 2 : Ronde de feuilles (tenir, relâcher ; elle se reforme) --- */

reg('ronde',5.6,(c,lt,T)=>{
  const Q=DF(T3.ronde),H_=Q.H,sw=sm(pg(lt,.2,.9))*(1-sm(pg(lt,1.2,1.8))),A=armsRest(T);A.L.fi=L2(A.L.fi,[-300,-30],sw);A.R.fi=L2(A.R.fi,[290,-30],sw);
  if(H_[1]){const s2=bump(lt,H_[1][0]-.8,H_[1][0]-.4,H_[1][0]);A.R.fi=L2(A.R.fi,[300,-60],s2)}
  sceneStump(c,lt,T,{A,hits:H_.map(h=>h[1]).concat(Q.sw?[Q.sw]:[]),F:{hero:heroCombo(lt,Q.sw?[Q.sw]:[],H_),over:c=>{
    /* les feuilles mortes se lèvent et tournent autour du Veilleur en se resserrant ; tenir : la ronde quitte son cercle et s'enroule en boule (vortex) */
    H_.forEach(([a,b],w)=>vortex(c,lt,'ronde'+w,{mat:'leaf',N:40,seed:12+w*5,a:a-.45,b,birth:i=>(w?a-.6:.5)+(i%8)*.07,
      nat(i,t,V){const R=V.rr[i],lift=pg(t,V.tb[i],V.tb[i]+.6),tight=ez(pg(t,w?a-.4:1.1,b)),a0=R[0]*TAU,sp=2.2+R[1],hh=R[2]*170,Rr=lerp(300,34,tight),an=a0+t*sp*(1+tight),
        x=lerp(w?VX+Math.cos(an)*360:STX-200+R[3]*300,VX+Math.cos(an)*Rr,Math.min(1,lift*1.2)),y=lerp(GYW+4,GYW-30-hh*.75*(1-tight*.6),Math.min(1,lift*1.4))+Math.sin(an)*Rr*.1;
        return[x,y,an*2+i,V.sz[i],1]}}));
    /* l'essaim serré qui revient de derrière la souche */
    if(Q.sw){const ti=Q.sw,v=pg(lt,ti-1.1,ti),r2=rnd(33);if(v>0&&v<1){const q=bzAt([STX+60,STY-260],[STX-120,-40],[SHIELD[0]+14,SHIELD[1]-6],fly(v));for(let i=0;i<34;i++)leaf(c,q[0]+(r2()-.5)*60*(1-v*.6),q[1]+(r2()-.5)*40*(1-v*.6),8+r2()*5,T*6+i,LEAF[i%4])}
      if(lt>ti&&lt<ti+.5){if(gotHit(ti)){const d=lt-ti,k=sm(d/HITG),q=[lerp(SHIELD[0]+14,HB[0],k),lerp(SHIELD[1]-6,HB[1],k)],r3=rnd(33);if(d<HITG)for(let i=0;i<34;i++)leaf(c,q[0]+(r3()-.5)*24,q[1]+(r3()-.5)*16,8+r3()*5,T*6+i,LEAF[i%4]);shards(c,q[0],q[1],d,16,LEAF,220,44)}else shards(c,SHIELD[0]+14,SHIELD[1],lt-ti,16,LEAF,260,44,-.35,2.6)}}
    hitFx(c,lt,Q.sw?[Q.sw]:[],45)}}})});

/* --- forme I · 3 : Vesses-de-loup (ordre à lire : celle qui enfle le plus crève la première ; une en retard ; la géante à tenir en Difficile) --- */

reg('ves',5.4,(c,lt,T)=>{
  const Q=DF(T3.ves),taps=Q.o.map(o=>o[1]),H_=Q.G?[[Q.G[1],Q.G[2]]]:[],A=armsRest(T),dig=sm(pg(lt,.2,.7))*(1-sm(pg(lt,3.8,4.6)));for(const k of['L','R']){const a=A[k];a.fi=[a.fi[0]*.9,a.fi[1]+44*dig];a.open=lerp(a.open,.15,dig);a.dig=1}
  const burst=i=>{const o=Q.o.find(o=>o[0]===i);return o?o[1]:Q.G&&Q.G[0]===i?Q.G[1]:99};
  sceneStump(c,lt,T,{S:{vein:dig*.4},A,vein:dig*.5,hits:taps.concat(H_.map(h=>h[1])),F:{hero:heroCombo(lt,taps,H_),mid:c=>Q.X.forEach((x,i)=>{const ti=burst(i),g=pg(lt,.6+i*.08,1.0+i*.08),giant=Q.G&&Q.G[0]===i,sw=pg(lt,ti-(ti>3?.9:.5),ti)*(giant?1.6:1)*(1+.08*Math.sin(lt*30)*(ti-lt<.45?1:0));puffball(c,x,GYW+6,g,sw,lt-ti)}),
    over:c=>{Q.X.forEach((x,i)=>{const ti=burst(i),giant=Q.G&&Q.G[0]===i;if(giant){const G1=Q.G[1],G2=Q.G[2];   /* la géante crève : le nuage de spores roule sur le Veilleur ; tenir : il est aspiré et se tasse en boule (vortex) */
        vortex(c,lt,'ves',{mat:'spore',N:46,seed:13,a:G1,b:G2,birth:()=>G1,nat(k,t,V){const R=V.rr[k],d=t-G1,v=ez(pg(t,G1,G2)),cx=lerp(x,HB[0]+10,v),cy=lerp(GYW-40,HB[1],v),sp=(20+90*Math.min(1,d*2.5))*(1-.75*pg(t,G2-.3,G2))*(.3+R[0]*.7),a=R[1]*TAU+t*(R[2]<.5?-.8:.8);
          return[cx+Math.cos(a)*sp,cy+Math.sin(a)*sp*.6,0,V.sz[k],.85]}})}
      else spores(c,x,GYW-14,lt-ti,SHIELD[0]+10);});hitFx(c,lt,taps,57)}}})});

/* ===================== le Porteur : villageois envoûté (dessin du jeu, 26-fx.js), à relâcher ===================== */
/* il marche 1,8 s jusqu'au contact (ti) ; on maintient pendant l'approche, on relâche au contact : repoussé, il se couche et y reste.
   o.root : une racine de la souche le pousse dans le dos (forme I) ; o.crown : couronne de fleurs (forme II) ; o.egare : égaré caché, ses racines jaillissent (tap) ; o.k : manteau */
const PORT={walk:1.8,x0:575,s:.95};
const portHold=ti=>[ti-1.0,ti];
/* comme aux phases I et II (28-p1-render.js, drawWalker) : il réagit au geste du joueur, au moment du geste (th.okT), pas à l'heure prévue du contact.
   Repoussé : il s'arrête là où il était au relâcher et se couche ; égaré bloqué : rejeté en arrière, ses racines se rétractent ; manqué : il saisit le Veilleur. */
function porteur(c,lt,T,ti,o){o=o||{};const st=ti-PORT.walk;if(lt<st-.1)return;const h=thAt(ti,o.egare?'tap':'rel'),res=h&&h.res,rt=res?Math.min(h.rt,ti+.2):ti,
    v=pg(Math.min(lt,res==='ok'?rt:ti),st,ti),x=lerp(PORT.x0,SHIELD[0]+34,v),a=Math.min(1,(lt-st+.1)/.3),y=GYW+2;
  let px=x,lie=0,fall=0,rt_=0,lit=0,still=false,grab=lt<ti?pg(lt,ti-.5,ti)*.6:0,rot=0,al=a;
  if(o.egare){rt_=pg(lt,ti-.8,ti-.35);
    if(lt>ti){still=true;const d=lt-ti;
      if(res==='ok'){const q=ez(cl(d/.7,0,1));px=x+60*q;rot=.9*q;rt_=1-q;grab=0;al=a*(1-cl((d-.4)/.3,0,1))}
      else{grab=bump(d,0,.2,.8);if(d>.7){fall=ez(pg(d,.7,1.15));px=x+18*fall}}}}
  else{const L=res==='ok'?rt:ti;lit=lt<L?(S.held&&gt-S.pressT>=REL.min?pg(lt,ti-1.0,ti-.3):0):1-pg(lt,L,L+.6);   /* la lumière vient du Veilleur qui tient, jamais du temps seul (aucune aide à l'écran) */
    if(res==='ok'&&lt>rt){const k=ez(pg(lt,rt,rt+.5));px=x+80*k;lie=ez(pg(lt,rt+.08,rt+.7));still=true}   /* repoussé dès le relâcher, là où il était */
    else if(lt>ti){still=true;if(res==='bad')fall=ez(pg(lt,ti,ti+.4))*.5;else if(res==='miss')grab=bump(lt,ti,ti+.2,ti+.8)}}   /* tap : il tombe mal ; manqué : il saisit le Veilleur */
  if(rot){c.save();c.translate(px,y);c.rotate(rot);c.translate(-px,-y)}
  /* la racine de la souche qui le pousse */
  if(o.root){const rk=lt<ti?Math.min(1,(lt-st+.1)/.4):1-pg(lt,ti,ti+.5);if(rk>0){const tip=[px+16,y-40],b=[STX-160,STY+4],P=bzp(b,[lerp(b[0],tip[0],.5),y-4],tip,16).slice(0,Math.max(2,Math.round(17*rk)));const p=polyP(strip(P,26,6,1));c.fillStyle='#1b1e14';c.fill(p);c.strokeStyle=DEC.RIM(.4);c.lineWidth=1.4;c.stroke(p);
    c.strokeStyle='rgba(185,207,90,.55)';c.lineWidth=1.3;c.beginPath();P.forEach((q,i)=>i?c.lineTo(q[0],q[1]-2):c.moveTo(q[0],q[1]-2));c.stroke()}}
  VIL.villageois(c,px,y,PORT.s,T,{k:o.k||0,ph:lt*7,still,lie,fall,roots:rt_,lit,a:al,grab});if(rot)c.restore();
  if(o.crown&&lie<.5&&fall<.5){for(let i=0;i<5;i++){const an=-2.6+i*.32;blossom(c,px-8*PORT.s+Math.cos(an)*12,y-98*PORT.s+Math.sin(an)*6,3.4,1-lie*2)}}}   /* aucun anneau d'aide : seul le geste du sort enseigne */

/* --- forme I · 4 : Les Porteurs (relâcher) --- */
/* tenir raté : la flamme de la bougie du porteur (celle qui s'allumait au tenir) part sur le Veilleur et lèche le sol autour de lui pendant que le dôme casse */
function portFlame(c,lt,H_){const cv=CRX();if(cv>=99||!H_.length)return;const e=lt-cv;if(e<0||e>1)return;
  const h=H_.reduce((m,q)=>Math.abs(q[1]-cv)<Math.abs(m[1]-cv)?q:m,H_[0]);if(Math.abs(h[1]-cv)>1.2)return;
  const C=[SHIELD[0]+22,GYW-62],Tg=[VX+24,GYW-84],k=ez(clp(e/.3,0,1)),p=[lerp(C[0],Tg[0],k),lerp(C[1],Tg[1],k)-Math.sin(k*Math.PI)*34],al=1-pg(e,.7,1);
  if(e<.34)flammeA(c,p[0],p[1]+10,16+8*k,40-10*k,-.5*(1-k),T3x(e),1);
  else for(let i=0;i<7;i++){const x=VX-78+i*27+Math.sin(i*7)*11,g=ez(clp((e-.3-i*.03)/.2,0,1)),hh=(14+(i*13%9)*3)*g*(1+.2*Math.sin(e*30+i));flammeA(c,x,GYW+3+(i%2)*3,5+(i%3)*2,hh,Math.sin(e*14+i)*.2,e*9+i,al*.9)}}
const T3x=e=>e*12;


reg('ports',6.4,(c,lt,T)=>{
  const Q=DF(T3.ports),H_=Q.filter(q=>!q[1].egare).map(q=>portHold(q[0])),taps=Q.filter(q=>q[1].egare).map(q=>q[0]),A=armsRest(T),dig=sm(pg(lt,.0,.4))*(1-sm(pg(lt,Q[Q.length-1][0],Q[Q.length-1][0]+.6)));A.L.fi=[A.L.fi[0]*.9,A.L.fi[1]+40*dig];A.L.dig=1;
  sceneStump(c,lt,T,{A,hits:taps.concat(H_.map(h=>h[1])),F:{hero:heroCombo(lt,taps,H_),mid:c=>Q.forEach(([ti,o])=>porteur(c,lt,T,ti,Object.assign({root:1},o))),over:c=>{releaseFx(c,lt,H_,1);hitFx(c,lt,taps,77);portFlame(c,lt,H_)}}})});

/* 7 · Rage 1 de la souche « La souche se réveille » (planche c3-rages, 13 déc. 2026) : un geste net par coup (poing levé puis abattu sur le bouclier ; poing au sol, sève sous terre, racine sous le Veilleur ;
   main plantée qui pousse le Porteur ; deux poings au sol), la souche respire, se penche dans chaque coup, craque et lâche des éclats de couronne ; la nuit tombe sur le décor seulement ; contre (cloche) : la couronne est arrachée */
/* poing gauche enfoncé dans le sol (miroir de slamR), élan court */
function slamGL(a,lt,ti){const t0=ti-.45;if(lt<t0-.65||lt>t0+.9)return 0;const up=ez(pg(lt,t0-.65,t0-.2)),dn=ei(pg(lt,t0-.2,t0)),bk=sm(pg(lt,t0+.3,t0+.9));
  const hiE=[-200,-250],hiF=[-150,-330],gF=[-110,-4],gE=[-190,-120];let el=L2(a.el,hiE,up),fi=L2(a.fi,hiF,up);if(dn>0){el=L2(hiE,gE,dn);fi=L2(hiF,gF,dn)}if(bk>0){el=L2(gE,a.el,bk);fi=L2(gF,a.fi,bk)}
  a.el=el;a.fi=fi;a.dir=dn>0&&bk<1?[0,1]:[-.3,1];a.open=dn>0&&bk<1?1:a.open;return 1}
/* la sève court sous terre du poing planté jusqu'au Veilleur */
function seveSol(c,x0,x1,lt,t0,ti){const q=RGp(lt,t0,ti),f=1-RGp(lt,ti,ti+.35);if(q<=0||f<=0)return;const y=GYW+8,e=lerp(x0,x1,RGe(q)),b=lerp(x0,x1,Math.max(0,RGe(q)-.4));
  const P=[];for(let i=0;i<=8;i++){const x=lerp(b,e,i/8);P.push([x,y+(i%2?2:-2)])}
  c.save();c.lineCap='round';c.lineJoin='round';for(const [k,col] of[[8,'rgba(6,10,4,'+f+')'],[3.4,'rgba(156,194,58,'+f+')'],[1.3,'rgba(236,250,170,'+f+')']]){c.strokeStyle=col;c.lineWidth=k;c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()}c.restore()}
reg('rage1s',9.7,(c,lt,T)=>{
  const R=T3.rage1s,[sh,gr]=R.fists,RT=R.roots,taps=R.fists.concat(RT),PT=R.port,H_=PT.map(portHold),ca=CA(),hit=ca+CT.hit,roar=bump(lt,0,.35,.8),V=RGT.v3.r1;
  const A=armsRest(T);if(roar>0)for(const k of['L','R']){const a=A[k];a.el=L2(a.el,[a.el[0]*1.05,-210],roar*.8);a.fi=L2(a.fi,[a.fi[0]*1.2,-310],roar*.9);a.dir=[a.dir[0]*3,-1];a.open=1}
  slamL(A.L,lt,sh);slamR(A.R,lt,gr);
  const dig=sm(pg(lt,PT[0]-1.45,PT[0]-1.05))*(1-sm(pg(lt,PT[0],PT[0]+.25)));A.L.fi=[A.L.fi[0]*.92,A.L.fi[1]+40*dig];A.L.dig=dig>0?1:0;
  slamR(A.R,lt,RT[0]);slamGL(A.L,lt,RT[1]);
  const vk=RG.k(lt,V[0],V[1],hit,V[2])*RG.fade('rage1s',T),sap=Math.max(...taps.map(ti=>bump(lt,ti-.75,ti-.2,ti+.1)));   /* la sève descend le bras avant le coup, puis court sous terre (seveSol) */
  const w=wound(lt,ca),rg=lt<hit?Math.max(roar,.55,vk*(.6+.4*sap)):.55*(1-pg(lt,hit,ca+2.2));
  const cu=lt-ca,stn=cStun(cu);
  /* vie : respiration, il se penche dans chaque coup, craque à chaque poing planté */
  const gp=[gr-.45,RT[0]-.45,RT[1]-.45],breath=lt<hit?Math.sin(lt*2.4)*3:0,
    lean=-.06*bump(lt,sh-.25,sh,sh+.5)-.05*Math.max(...gp.map(t=>bump(lt,t-.2,t,t+.45)))-.07*stn+.03*roar,
    jolt=Math.max(...gp.map(t=>bump(lt,t-.02,t,t+.3)))*4+bump(lt,sh-.02,sh,sh+.3)*4;
  sceneStump(c,lt,T,{S:{vein:rg,trail:rg,crown:w>0?1:0,crownFall:pg(lt,hit,hit+.9),lean,lift:breath+10*roar,eyes:1-.8*stn,shake:roar*3+stn*2+jolt*.5},A,vein:rg,
   F:{cu,piece:lt>hit+.9,rage:rg*.6*(1-cStorm(cu)),shake:roar*3+contreShake(lt,ca)+jolt,flash:contreFlash(lt,ca),hero:heroCombo(lt,taps,H_,ca),
    under:c=>{RG.veil(c,vk)},
    mid:c=>{seveSol(c,STX+110,SHIELD[0]-6,lt,gp[0],gr);seveSol(c,STX+110,SHIELD[0]-6,lt,gp[1],RT[0]);seveSol(c,STX-110,SHIELD[0]-6,lt,gp[2],RT[1]);   /* le sillon de sève court du poing planté jusqu'au Veilleur (remis le 14 déc. 2026) */
      const G=[gr].concat(RT);G.forEach(ti=>groundTell(c,SHIELD[0]-6,GYW+8,lt,ti,34,RG.lead(ti,G)));
      PT.forEach((ti,i)=>porteur(c,lt,T,ti,{root:1,k:i}))},
    over:(c,L)=>{spike(c,SHIELD[0]+14,lt-gr,130);RT.forEach((ti,i)=>spike(c,SHIELD[0]+14,lt-ti,120+i*10));hitFx(c,lt,taps,71);releaseFx(c,lt,H_,1);contre(c,lt,ca,L,CROWN,'cloche',81,{gx:STX-60,r:60});
     /* chaque poing planté fait tomber des éclats de la couronne */
     gp.forEach((t,i)=>shards(c,STX+(i%2?40:-30),STY-360,lt-t,8,['#c9bd94','#8a7f61','#5e5536'],140,90+i))}}})});
/* 8 · Rage 2 de la souche (Difficile) : bras alternés, balayage, poing ; contre (éclats) : le bras droit est arraché */
reg('rage2s',8.6,(c,lt,T)=>{
  const R=T3.rage2s,taps=R.slamL.concat(R.slamR,[R.trap]).sort((a,b)=>a-b),H_=[portHold(R.port)],ca=CA(),w=wound(lt,ca);
  const A=armsRest(T);R.slamL.forEach(t=>slamL(A.L,lt,t));R.slamR.concat([R.trap]).forEach(t=>slamR(A.R,lt,t));if(w>0)delete A.R;
  const rg=lt<ca+CT.hit?.6:.6*(1-pg(lt,ca+CT.hit,ca+2.2)),V=RGT.v3.r2,vk=RG.k(lt,V[0],V[1],ca+CT.hit,V[2])*RG.fade('rage2s',T),gnd=R.slamR.concat([R.trap]);   /* la nuit tombe sur le décor seulement ; le sol s'annonce (27-rages.js) */
  const cu=lt-ca,stn=cStun(cu);sceneStump(c,lt,T,{S:{crown:1,crownFall:1,sh:{R:w>0?'torn':1},vein:rg,trail:rg,lean:.07*stn,eyes:1-.8*stn,shake:stn*2},A,vein:rg,F:{cu,piece:1,rage:rg*(1-cStorm(cu)),shake:contreShake(lt,ca)+taps.reduce((s,ti)=>s+bump(lt,ti-.02,ti,ti+.2)*1.2,0),flash:contreFlash(lt,ca),hero:heroCombo(lt,taps,H_,ca),
    under:c=>{RG.veil(c,vk);if(w>0)armDown(c,pg(lt,ca+CT.hit,ca+CT.hit+.5))},mid:c=>{RG.dim(c,vk);gnd.forEach(t=>groundTell(c,SHIELD[0]-6,GYW+8,lt,t,34,RG.lead(t,gnd)));gnd.forEach(t=>spike(c,SHIELD[0]-6,lt-t,120));porteur(c,lt,T,R.port,{root:1,k:2})},
    over:(c,L)=>{hitFx(c,lt,taps,91);releaseFx(c,lt,H_,'bark');contre(c,lt,ca,L,SHOULDER_R,'eclats',95,{gx:STX+150})}}})});
/* 9 · Dernier assaut de la souche « Il s'arrache » ; contre (tir de lanterne) : la souche se fend, le cerf en sort */
/* souche vers cerf : la ramure rentre dans la souche, le cerf force la fente et se hisse dehors (49-transitions.js) ; ts : instant de la fente */
function emergence(c,lt,T,ts,base){return TRZ.emerge(c,lt,T,ts,{drawStump,stumpPose,chunks,DEBRIS,SPLIT_T,stag,W,CY})}
reg('ults',18,(c,lt,T)=>{
  const R=dk3(T3.ults),lf=26*ez(pg(lt,0,1.6)),tear=pg(lt,.8,1.8),RT=R.roots,taps=RT,H_=[R.hold[0],portHold(R.port),R.hold[1]],ca=CA(),ts=ca+CT.hit+R.split,X=R.x,V=RGT.v3.fin,vk=Math.min(1,RG.k(lt,V[0],V[1],ca+CT.hit,V[2]))*RG.fade('ults',T)*RGT.v3.finK,tk=GS().wd&&GS().wd.armR?1:pg(lt,.2,.7);
  const A=armsRest(T);if(tk>=.5)delete A.R;const dig=sm(pg(lt,1.4,1.8))*(1-sm(pg(lt,2.9,3.2)));A.L.fi=[A.L.fi[0],A.L.fi[1]+40*dig];RT.forEach(ti=>{const q=bump(lt,ti-.4,ti-.12,ti+.15);if(q>0){A.L.fi=[A.L.fi[0],A.L.fi[1]-80*(1-Math.abs(q*2-1))];A.L.open=.2}});sweepL(A.L,lt,R.hold[1][1]);
  const e1=R.hold[0][1],u=ez(pg(lt,1.6,2.4))*(lt<e1?1:0),sq=lt>e1-.6&&lt<e1?pg(lt,e1-.6,e1):0,rg=.6;
  frame(c,T,{cu:lt-ca,big:1,piece:1,rage:lt<ca?rg:0,shake:(lt<1.6?2:0)+cShake(lt-ca,1),hero:heroCombo(lt,taps,H_,ca),
    under:c=>{RG.veil(c,vk);armDown(c,tk);chunks(c,CLODS,lt+2);etau(c,u,sq,T)},
    boss:c=>{if(lt<ts){const S=stumpPose({t:T,antRise:TRZ.antSink(lt,ts),lift:lf,tear,crown:1,crownFall:1,sh:{R:tk>=.5?'torn':1},vein:Math.max(rg,pg(lt,ts-.6,ts)),trail:rg,shake:1.2+cStun(lt-ca)*2+pg(lt,ts-.5,ts)*4});drawStump(c,S);drawArms(c,S,A,rg)}else emergence(c,lt,T,ts)},
    mid:c=>{RG.dim(c,vk);porteur(c,lt,T,R.port,{root:1,k:1});RT.forEach((ti,i)=>groundTell(c,X[i],GYW+8,lt,ti,30,RG.lead(ti,RT)));RT.forEach((ti,i)=>spike(c,X[i],lt-ti,104+i*8))},
    over:(c,L)=>{hitFx(c,lt,taps,101);releaseFx(c,lt,H_,'bark');contre(c,lt,ca,L,TRUNK,'tir',105,{big:1,r:70})}})});

/* --- forme II · 1 : Lucioles (droites, puis par-dessus ; en Difficile l'essaim à tenir) --- */
const ANTC=[CX-170,CY-330];

reg('luc',5.6,(c,lt,T)=>{
  const Q=DF(T3.luc),taps=Q.s.concat(Q.a),H_=Q.E?[Q.E]:[],low=ez(pg(lt,.8,1.2))*(1-sm(pg(lt,2.4,2.8))),up=Q.a.length?bump(lt,2.5,2.8,3.8):0,jab=jabOf(lt,Q.s),P=Object.assign(stagCombo(lt,T,{pal:2}),LOWER(low*.5,jab*.6));P.head+=.25*up;P.vein=.4;
  const path=(ti,i,v,over)=>over?bzAt(ANTC,[ANTC[0]-120,-80],[VX+30,GYW-150],fly(v)):[lerp(ANTC[0],SHIELD[0]+12,fly(v)),lerp(ANTC[1],SHIELD[1]-10+(i%2?16:-12),fly(v))-Math.sin(v*Math.PI)*50];
  frame(c,T,{shell:1,debris:99,under:c=>armDown(c,1),hero:heroCombo(lt,taps,H_),boss:c=>stag(c,P),
    over:c=>{const r=rnd(5),swarm=0,scat=0,cd=-1;   /* hors Difficile : l'essaim reste dans la ramure (pas de tenue) */
      /* Difficile : l'essaim se rassemble dans la ramure puis fond sur le Veilleur ; tenir : il tourne et se serre en boule de lucioles (vortex) */
      if(Q.E){const E0=Q.E[0],E1=Q.E[1];vortex(c,lt,'luc',{mat:'fly',N:30,seed:14,a:E0,b:E1,birth:()=>0,nat(i,t,V){const R=V.rr[i],g=pg(t,R[0]*.6,.6+R[1]*.5),a=t*(1+R[2])+i,Rr=40+R[3]*50,hx=ANTC[0]+Math.cos(a)*Rr,hy=ANTC[1]+Math.sin(a*1.3)*Rr*.5-low*20,sx=200+R[1]*700,sy=60+R[2]*300;
        let x=lerp(sx,hx,ez(g)),y=lerp(sy,hy,ez(g));const v=ez(pg(t,E0-.05+(i/30)*.25,E1));if(v>0){x=lerp(x,HB[0]+Math.cos(a*2)*24*(1-v),v);y=lerp(y,HB[1]+Math.sin(a*2)*20*(1-v),v)-Math.sin(v*Math.PI)*60}
        return[x,y,0,4,g*(.7+.3*Math.sin(t*6+i))]}})}
      else for(let i=0;i<26;i++){const g=pg(lt,r()*.6,.6+r()*.5),a=T*(1+r())+i,R_=40+r()*50,hx=ANTC[0]+Math.cos(a)*R_,hy=ANTC[1]+Math.sin(a*1.3)*R_*.5-low*20,sx=200+r()*700,sy=60+r()*300;
        let x=lerp(sx,hx,ez(g)),y=lerp(sy,hy,ez(g));if(swarm>0){const ad=a*2,dd=lerp(DOME+30,DOME+4,swarm);x=lerp(x,VX+Math.cos(ad)*dd,ez(swarm));y=lerp(y,GYW-50+Math.sin(ad)*dd*.6,ez(swarm))}let sc=scat,fa=1-scat;if(cd>=0){sc=0;x=lerp(x,VX+Math.cos(a*2)*30,ez(pg(cd,0,.4)));y=lerp(y,GYW-50+Math.sin(a*2)*25,ez(pg(cd,0,.4)))+cd*cd*120;fa=1-pg(cd,.4,.8)}if(sc>0){x+=Math.cos(a)*sc*400;y-=sc*200}firefly(c,x,y,g*(.6+.4*Math.sin(T*6+i))*fa)}
      Q.s.forEach((ti,i)=>{const v=pg(lt,ti-.45,ti);if(v>0&&v<1)for(let k=0;k<5;k++){const p=path(ti,i,Math.max(0,v-k*.04),0);firefly(c,p[0],p[1],1-k*.18)}});
      Q.a.forEach((ti,i)=>{const v=pg(lt,ti-.9,ti);if(v>0&&v<1)for(let k=0;k<6;k++){const p=path(ti,i,Math.max(0,v-k*.03),1);firefly(c,p[0],p[1],1-k*.15)}});
      hitFx(c,lt,taps,81)}})});

/* --- forme II · 2 : Bois-racines (lire : par-dessous tap, par-dessus tenir) --- */
/* la branche : ses feuilles et son écorce sont les éléments du sort (vortex), elle se courbe sur le dôme avant le contact (down) */
const BRP=bzp([CX-260,GYW+8],[VX+120,-120],[VX-10,GYW-DOME+6],22);
function branchArc(c,u,T,down){if(u<=0)return;down=down||0;const P=BRP.slice(0,Math.max(2,Math.round(23*u))).map((q,i)=>[q[0],q[1]+down*Math.pow(i/22,2)*40]);const p=polyP(strip(P,34,8,1));c.fillStyle='#1e2116';c.fill(p);c.strokeStyle=DEC.RIM(.5);c.lineWidth=1.6;c.stroke(p);
  for(let i=4;i<P.length;i+=3){const q=P[i];c.strokeStyle='#1e2116';c.lineWidth=3;c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[0]-10,q[1]+22);c.stroke()}}

reg('bois',5.6,(c,lt,T)=>{
  const E=DF(T3.bois),taps=E.filter(e=>e[0]==='b').map(e=>e[1]),H_=E.filter(e=>e[0]==='h').map(e=>[e[1],e[2]]),low=ez(pg(lt,.3,.9))*(1-sm(pg(lt,4.7,5.4))),P=Object.assign(stagCombo(lt,T,{pal:2}),LOWER(low*1.15,0));P.vein=low*.5;
  frame(c,T,{shell:1,debris:99,under:c=>armDown(c,1),hero:heroCombo(lt,taps,H_),boss:c=>stag(c,P),shake:bump(lt,.85,.9,1.2)*3,
    mid:c=>{chunks(c,CLODS,lt-.9);taps.forEach(ti=>{const d=lt-ti;if(d>-.45&&d<.5){if(d<0){c.strokeStyle='rgba(185,207,90,.85)';c.lineWidth=2.4;c.beginPath();c.moveTo(SHIELD[0]-30,GYW+8);c.lineTo(SHIELD[0]-10,GYW+2);c.lineTo(SHIELD[0]+12,GYW+9);c.stroke()}else sapling(c,SHIELD[0]-4,GYW+8,Math.min(1,d/.12)*(1-pg(d,.3,.5)),bump(d,0,.06,.3),T,ti*10|0)}});
      H_.forEach(([a,b])=>{const cv=CRX(),k=cv<99&&lt>=cv?1:0,end=vEnd(vstOf(b)),dn=ez(pg(Math.min(lt,end),b-.3,b));if(k){c.save();c.translate(0,26*ez(pg(lt,cv,cv+.35)));branchArc(c,1,T,dn);c.restore()}
        else if(lt<end)branchArc(c,ez(pg(lt,a-.25,a+.65)),T,dn);else{const e=lt-end;if(e<.5){c.save();c.globalAlpha=1-e/.5;c.translate(0,300*e*e);branchArc(c,1,T,dn);c.restore()}}})},
    over:c=>{H_.forEach(([a,b],w)=>{const br=lt-vEnd(vstOf(b));if(br>=0&&CRX()>=99)shards(c,VX+40,GYW-DOME,br,20,['#1e2116','#2c2c1d','#6a5a34'],300,91+a*10|0);
        vortex(c,lt,'bois'+w,{mat:'bark',N:30,seed:15+w*5,a:a-.45,b,birth(i){const ix=4+(i%19);for(let t=a-.25;t<a+.65;t+=.01)if(ez(pg(t,a-.25,a+.65))*22>=ix)return t;return a+.65},
          nat(i,t,V){const R=V.rr[i],ix=4+(i%19),dn=ez(pg(t,b-.3,b)),q=BRP[ix],y=q[1]+dn*Math.pow(ix/22,2)*40;return[q[0]-8+(R[0]-.5)*22+(i%2?0:10),y+16+(R[1]-.5)*18,1.2+Math.sin(t*2+i)*.2,V.sz[i],1]}})});hitFx(c,lt,taps,93)}})});

/* --- forme II · 3 : Charge fleurie (tenir, relâcher au contact ; les fleurs de son chemin éclatent ; en Difficile il recharge) --- */

reg('chg',5.6,(c,lt,T)=>{
  const Q=DF(T3.chg),H_=Q.C.map(([a,b])=>[a-.25,b]);let x=CX,low=0,pitch=0,feet={fn:[-128-bump(lt,0,.2,.5)*16,-bump(lt,0,.2,.5)*20]},amp=0,ph=0;
  Q.C.forEach(([a,b],j)=>{const run=pg(lt,a,b),rec=lt>b?ez(pg(lt,b,b+.5)):0,nx=Q.C[j+1],retEnd=nx?nx[0]-.1:b+2.6,ret=sm(pg(lt,b+.9,retEnd)),x0=j?CX-120:CX;
    if(lt>=a-.5&&lt<retEnd+.01){x=lt<b?lerp(x0,CX-232,ei(run)):lerp(lerp(CX-232,CX-170,rec),nx?CX-120:CX,ret);low=Math.min(1,ez(pg(lt,a-.4,a)))*(1-sm(pg(lt,b+.4,b+1.1)));pitch=rec*(1-ret)*.12;
      ph=lt<b?run*5:(lt-b-.9)*1.6;amp=lt<b?36*Math.min(1,run*4):lt>b+.9&&ret<1?18:0}});
  const steps=[];Q.C.forEach(([a,b],j)=>{for(let i=0;i<7;i++){const tt=a+.1+i*.16;steps.push([tt,lerp(j?CX-180:CX-60,CX-232-60,ei(pg(tt,a,b)))+(i%2?10:-8),i])}});
  frame(c,T,{shell:1,debris:99,under:c=>{armDown(c,1);steps.forEach(([tt,fx,i])=>{if(lt<tt)return;const wl=pg(lt,tt+1.6,tt+2.6),near=Math.abs(fx-(CX-292))<14&&i===6;if(near&&Q.f.some(f=>lt>f))return;blossom(c,fx,CY+2-(i%3)*3,(4+ez(Math.min(1,(lt-tt)/.2))*3)*(near?1+Q.f.reduce((s,f)=>s+pg(lt,f-.6,f)*.8,0):1),1-wl*.6)})},
    hero:heroCombo(lt,Q.f,H_),shake:Q.C.reduce((s,[a,b])=>s+bump(lt,b-.02,b,b+.3)*5,0),boss:c=>stag(c,{t:T,x,pal:3,bloom:1,bloomK:chgBloom(lt,H_),pitch:-.06*low+pitch,neck:-.9*low,head:-.45*low,feet:amp>0?gallop(ph,amp):feet}),
    over:c=>{if(low>.3)petals(c,T*1.4,0,.5,[x-170,CY-330],0);Q.f.forEach(f=>{const d=lt-f;if(d>=0&&d<.7){const r=rnd(f*9|0);for(let i=0;i<30;i++){const a=r()*TAU,rr=10+r()*80*Math.min(1,d*3),px=lerp(CX-292,SHIELD[0]+12,Math.min(1,d*3))+Math.cos(a)*rr*.5,py=lerp(CY-12,SHIELD[1],Math.min(1,d*3))+Math.sin(a)*rr*.4;c.fillStyle='rgba(236,224,140,'+(1-d/.7)+')';c.beginPath();c.arc(px,py,2.4,0,TAU);c.fill()}}});
      hitFx(c,lt,Q.f,97);chargeVortex(c,lt,Q,H_,[x-170+60*(1-low),CY-330-40*(1-low)])}})});

/* la charge fleurie : les fleurs de sa ramure sont arrachées en pétales, happées devant le Veilleur et forment la grosse boule de floraison contre laquelle il se brise
   (Kevin, 21 déc. 2026 : grosse boule pour la lisibilité ; planche c3-vortex-da). hd = la tête du cerf à l'instant (fleurs de la ramure) */
function chargeVortex(c,lt,Q,H_,hd){H_.forEach(([a,b],j)=>{
  vortex(c,lt,'chgp'+j,{mat:'petal',N:24,seed:21+j,a,b,soft:1,birth:()=>a,nat(i,t,V){const st=vstOf(b);if(!st||st.ch==null||t<st.ch)return null;const R=V.rr[i];
    return[hd[0]+(R[0]-.5)*120,hd[1]+(R[1]-.5)*70,R[2]*6,3+R[3]*2,1]}})})}
/* part de la floraison de la ramure déjà happée (la ramure se dégarnit pendant le tenir, refleurit après) */
const chgBloom=(lt,H_)=>1-.85*H_.reduce((m,[a,b])=>{const st=vstOf(b);if(!st||st.ch==null)return m;return Math.max(m,ez(pg(lt,st.ch,b-vAct()))*(1-sm(pg(lt,b+1,b+2.5))))},0);

/* --- forme II · 4 : Brame de la forêt (tenir, relâche piégée ; deux silences en Difficile) --- */
const MOUTH=[CX-218,CY-232];
function gust(c,d,big,seed,bare){if(d<0||d>.75)return;const v=d/.75,r=rnd(seed),n=bare?0:big?40:18;for(let i=0;i<n;i++){const o=r(),x=lerp(MOUTH[0],VX+DOME*.4,v)+(o-.5)*90,y=lerp(MOUTH[1],GYW-80,v)+(r()-.5)*(big?200:120),s=8+r()*6;leaf(c,x,y,s,v*8+i,LEAF[i%4])}
  c.strokeStyle='rgba(220,226,200,'+(.5*(1-v))+')';c.lineWidth=big?2.4:1.6;for(let k=0;k<(big?4:2);k++){const x=lerp(MOUTH[0],VX+DOME*.5,v)+k*14,y=lerp(MOUTH[1],GYW-80,v);c.beginPath();c.arc(x+40,y,60+k*16,Math.PI*.8,Math.PI*1.2);c.stroke()}}

reg('brame',5.6,(c,lt,T)=>{
  const Q=DF(T3.brame),H_=[[T3.brameFrom[S.dk],Q.big]],up=bump(lt,.3,.9,Q.big+.8),P=stagCombo(lt,T,{pal:2});P.pitch+=.12*up;P.head+=.22*up;P.neck+=.08*up;P.jaw=Math.max(up,bump(lt,Q.big-.6,Q.big-.3,Q.big+.2));P.vein=.5*up;
  const bend=Q.w.reduce((s,ti)=>s+bump(lt,ti-.3,ti,ti+.3)*.5,0)+bump(lt,Q.big-.3,Q.big,Q.big+.6);
  frame(c,T,{shell:1,debris:99,under:c=>armDown(c,1),hero:heroCombo(lt,[],H_),shake:bump(lt,Q.big-.02,Q.big,Q.big+.3)*5+bend*1.5,boss:c=>stag(c,P),
    over:c=>{/* les rafales roulent sur le Veilleur ; tenir : chaque rafale est happée et grossit la boule, la grande la remplit (vortex) ; leurs feuilles sont les éléments du sort */
      const from=H_[0][0],GU=Q.w.filter(ti=>ti>=from-1e-6).concat([Q.big]),ns=GU.length-1,gOf=i=>Math.min(ns,Math.floor(i/12)),end=vEnd(vstOf(Q.big));
      Q.w.forEach((ti,i)=>gust(c,lt-(ti-.75),0,200+i,ti>=from-1e-6));if(lt<end)gust(c,lt-(Q.big-.75),1,250,1);if(bend>0)shards(c,480,40,(lt*1.7)%.6,8,LEAF,160,(lt*3)|0);
      vortex(c,lt,'brame',{mat:'gust',N:12*ns+18,seed:16,a:from,b:Q.big,birth:i=>GU[gOf(i)]-.75,te:i=>gOf(i)<ns?GU[gOf(i)]+.3:99,
        nat(i,t,V){const R=V.rr[i],g=gOf(i),big=g===ns,ti=GU[g],v=pg(t,ti-.75,ti),x=lerp(MOUTH[0],HB[0],v)+(R[0]-.5)*90*(1-v*.6),y=lerp(MOUTH[1],HB[1],v)+(R[1]-.5)*(big?200:120)*(1-v*.7);
          if(!big&&t>ti){const e=t-ti;return[x-e*700,y-e*80,v*8+i+e*6,V.sz[i],1-pg(e,0,.3)]}return[x,y,v*8+i,V.sz[i],1]}})}})});

/* poses du cerf pendant un combo : cabrage, pas, bois, charge */
function stagCombo(lt,T,o){const P={t:T,x:CX,pal:o.pal,bloom:o.bloom||0,open:o.open||0,grow:o.grow||0,antN:o.antN||null,trail:o.trail||0,vein:o.vein||0,feet:{}};
  let low=0,jab=0;if(o.low)low=o.low(lt);if(o.jabs)jab=jabOf(lt,o.jabs);Object.assign(P,LOWER(low,jab));
  P.feet.fn=[-120-100*low-20*jab,0];P.feet.ff=[-78-90*low,-9];
  for(const ti of o.stomps||[]){const k=stompLift(lt,ti);if(k>0)P.feet.fn=[P.feet.fn[0]-10*k,-46*k]}
  if(o.rear){const [a,b]=o.rear,r=bump(lt,a,a+.6,b);if(r>0){P.pitch+=.32*r;P.neck+=.04*r;P.head+=.12*r;P.jaw=r;P.feet.fn=[-150,-110*r];P.feet.ff=[-112,-96*r]}}
  if(o.charge){const [a,b]=o.charge,run=pg(lt,a,b),rec=lt>b?ez(pg(lt,b,b+.5)):0,ret=sm(pg(lt,b+.9,b+2.4));if(lt>a-.4&&lt<b+2.4){const l2=Math.min(1,ez(pg(lt,a-.4,a)))*(1-sm(pg(lt,b+.4,b+1.1)));
    P.x=lt<b?lerp(CX,CX-232,ei(run)):lerp(lerp(CX-232,CX-170,rec),CX,ret);P.neck=-.9*l2;P.head=-.45*l2;P.pitch=-.06*l2+rec*(1-ret)*.12;P.bx=0;
    const ph=lt<b?run*5:(lt-b-.9)*1.6,amp=lt<b?36*Math.min(1,run*4):lt>b+.9&&ret<1?18:0;if(amp>0)P.feet=gallop(ph,amp);else P.feet={}}}
  return P}
/* ---------- la harde (rages du cerf, planche c3-rages) : cerfs de brume et de feuilles, silhouettes mates du cerf avec un liseré clair côté lune ;
   un calque par foulée, peint une fois (pré-rendu). Ils galopent sur l'horizon, devant la lune ; au contre ils se défont en feuilles qui montent ---------- */
let GHOST=null;LB.mem.onLost(()=>{GHOST=null});
function ghosts(){if(GHOST)return GHOST;GHOST=[0,.25,.5,.75].map(ph=>{const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');
  drawStag(g,stagPose({t:0,x:CX,pal:2,feet:gallop(ph,34),neck:-.35,head:-.15,pitch:-.04}));
  g.globalCompositeOperation='source-atop';g.fillStyle='#2f3a30';g.fillRect(0,0,W,H);
  const cv2=document.createElement('canvas');cv2.width=W;cv2.height=H;const h=cv2.getContext('2d');h.drawImage(cv,3,-3);h.globalCompositeOperation='source-in';h.fillStyle='rgba(214,214,160,.55)';h.fillRect(0,0,W,H);h.globalCompositeOperation='source-over';h.drawImage(cv,0,0);
  return cv2});return GHOST}
/* un cerf de la harde : pieds au sol en (x, y), échelle s ; ph : phase du galop */
function ghost(c,x,y,s,ph,al){if(al<=0||s<=0)return;const G=ghosts(),f=G[((Math.floor(ph*4)%4)+4)%4];c.save();c.globalAlpha*=al;c.drawImage(f,x-CX*s,y-CY*s,W*s,H*s);c.restore()}
/* les feuilles d'un cerf de la harde qui se défait (sur le dôme, ou vers le ciel au contre) */
function leafBurst(c,x,y,d,n,seed,up){if(d<0||d>1.1)return;const r=rnd(seed);for(let i=0;i<n;i++){const a=up?-Math.PI/2+(r()-.5)*2.2:-Math.PI*(.2+r()*1.1),v=(120+r()*260),px=x+Math.cos(a)*v*d+Math.sin(d*6+i)*8,py=y+Math.sin(a)*v*d+(up?-40*d:300*d*d),al=1-RGp(d,.6,1.1);
  c.save();c.globalAlpha*=al;leaf(c,px,py,6+r()*5,d*7+i,LEAF[i%4]);c.restore()}}
/* la harde : position sur l'horizon (y, échelle s, arrivée de x0 à x1 à partir de t s, phase du galop) */
const HARDE=[{y:GYW-40,s:.4,x0:1060,x1:640,t:.5,ph:.1},{y:GYW-26,s:.46,x0:1100,x1:800,t:.75,ph:.6},{y:GYW-52,s:.34,x0:1040,x1:520,t:1.0,ph:.35},{y:GYW-18,s:.5,x0:1120,x1:900,t:1.2,ph:.85},{y:GYW-60,s:.3,x0:1020,x1:420,t:1.4,ph:.2}];
/* la harde en toile de fond (rage 2 et ultime) ; k : présence */
function hardeBack(c,lt,T,k){if(k<=0)return;HARDE.forEach((g,i)=>{const inn=RGe(RGp(lt,g.t*.6,g.t*.6+1)),x=lerp(g.x0,g.x1,inn)+Math.sin(T*1.3+i)*10;ghost(c,x,g.y,g.s,T*1.9+g.ph,.72*inn*k)})}
/* au contre, la harde se défait en feuilles qui montent ; d : s depuis le coup du contre */
function hardeLeaves(c,d,seed,far){HARDE.forEach((g,i)=>{leafBurst(c,g.x1,g.y-60*g.s*3,d-i*.06,18,seed+i,true);if(far)leafBurst(c,g.x1-260-i*40,g.y-50,d-.1-i*.05,14,seed+50+i,true)})}
/* 12 · Rage 1 du cerf « La harde » (temps inchangés) : il se cabre et brame, la harde sort du fond ; l'onde (tenir) ; à chaque coup de sabot un cerf de la harde bondit et se brise
   en feuilles sur le bouclier ; le villageois couronné ; il charge, la harde entière avec lui. Contre (tornade) : le poitrail s'ouvre, la harde se défait en feuilles ; la ramure fleurit → palier 3 */
reg('rage1c',11,(c,lt,T)=>{
  const R=T3.rage1c,H_=[R.hold[0],portHold(R.port),R.hold[1]],taps=R.stomps,ca=CA(),hit=ca+CT.hit,w=wound(lt,ca),bl=ez(pg(lt,ca+1.2,ca+2.2)),rg=lt<hit?.6:.6*(1-pg(lt,hit,ca+2.4));
  const ch=[R.hold[1][0]+.1,R.hold[1][1]],P=stagCombo(lt,T,{pal:bl>0?3:2,bloom:bl,open:w,vein:rg,trail:rg*.5,rear:[.4,1.8],stomps:taps,charge:ch});
  if(w>0&&w<1){P.pitch+=.12*Math.sin(w*Math.PI);P.jaw=1}
  const V=RGT.vc,vk=RG.k(lt,V.r1[0],V.r1[1],hit,V.r1[2])*RG.fade('rage1c',T),gone=lt>hit?lt-hit:-1,e1=R.hold[0][1];
  frame(c,T,{cu:lt-ca,rage:rg*(1-cStorm(lt-ca)),shake:bump(lt,e1-.47,e1-.45,e1-.05)*5+contreShake(lt,ca)+bump(lt,ch[1]-.02,ch[1],ch[1]+.4)*6+taps.reduce((s,ti)=>s+bump(lt,ti-.02,ti,ti+.25)*3,0),hero:heroCombo(lt,taps,H_,ca),
    under:c=>{RG.veil(c,vk);armDown(c,1);
      /* la harde sur l'horizon ; elle fond sur le dôme avec la charge ; les deux premiers cerfs partent aux coups de sabot */
      if(lt<ch[1]-.02&&gone<0)HARDE.forEach((g,i)=>{const inn=RGe(RGp(lt,g.t,g.t+1.1)),run=RGp(lt,ch[0]+.1*i,ch[1]),pre=lt<ch[0],x=pre?lerp(g.x0,g.x1,inn)+Math.sin(T*1.3+i)*10:lerp(g.x1,SHIELD[0]+60,ei(run)),y=pre?g.y:lerp(g.y,GYW+4,run*run),s=pre?g.s:lerp(g.s,.5,run*run);
        if(i<2&&lt>taps[i]-V.bond)return;ghost(c,x,y,s,T*1.9+g.ph,.78*inn)});
      chunks(c,makeChunks(1201,14,CHEST[0],CHEST[1],420,480,hit,'#2a2a1a'),lt)},
    boss:c=>stag(c,P),
    mid:c=>{RG.dim(c,vk);if(lt>e1-.45&&lt<e1)onde(c,lerp(CX-150,SHIELD[0]+10,pg(lt,e1-.45,e1)));porteur(c,lt,T,R.port,{crown:1,k:2});
      taps.forEach((ti,j)=>{const g=HARDE[j],v=RGp(lt,ti-V.bond,ti);if(v>0&&v<1)ghost(c,lerp(g.x1,SHIELD[0]+40,ei(v)),lerp(g.y,SHIELD[1]+70,v)-Math.sin(v*Math.PI)*120,lerp(g.s,.46,v),T*2.4,.8);
        leafBurst(c,SHIELD[0]+20,SHIELD[1],lt-ti,26,300+j,false)});
      if(lt>=ch[1]-.02&&lt<ch[1]+1.2)leafBurst(c,VX+DOME*.6,GYW-80,lt-ch[1],60,333,false)},
    over:(c,L)=>{hitFx(c,lt,taps,121);releaseFx(c,lt,H_,'dust');contre(c,lt,ca,L,CHEST,'tornade',125,{gy:CY+4,gx:CX-60});
      if(gone>0)HARDE.forEach((g,i)=>leafBurst(c,lerp(g.x1,g.x0,.2),g.y-40*g.s*3,gone-i*.06,18,400+i,true));
      if(lt>ca+1.2&&lt<ca+2.6)petals(c,T*2,0,.25,[520,140],0)}})});
/* 13 · Rage 2 du cerf (Difficile) : pétales (tenir), rafale de 6, un pas ; contre (éclats) : un bois se brise et reste au sol → palier 4 */
reg('rage2c',10,(c,lt,T)=>{
  const R=T3.rage2c,H_=R.hold,raf=R.raf,taps=raf.concat([R.stomp]),ca=CA(),w=wound(lt,ca),p4=lt>ca+CT.hit,rg=lt<ca+CT.hit?.6:.6*(1-pg(lt,ca+CT.hit,ca+2.4));
  const P=stagCombo(lt,T,{pal:p4?4:3,bloom:1,open:1,grow:p4?1:0,trail:p4?.6:.2,vein:rg,antN:breakAnt(lt,p4?ca+CT.hit:null),jabs:raf,stomps:[R.stomp],low:lt=>ez(pg(lt,2.4,3.0))*(1-sm(pg(lt,5.5,5.9)))});
  if(lt<2.3){const r=bump(lt,.2,.6,2.2);P.head+=.15*r;P.jaw=r*.6}
  const V=RGT.vc,hit=ca+CT.hit,vk=RG.k(lt,V.r2[0],V.r2[1],hit,V.r2[2])*RG.fade('rage2c',T);   /* la nuit tombe, la harde revient sur l'horizon ; au contre elle se défait en feuilles */
  frame(c,T,{cu:lt-ca,mute:p4,rage:rg*(1-cStorm(lt-ca)),shake:contreShake(lt,ca),hero:heroCombo(lt,taps,H_,ca),under:c=>{RG.veil(c,vk);armDown(c,1);if(lt<hit)hardeBack(c,lt,T,1)},boss:c=>stag(c,P),
    mid:c=>{RG.dim(c,vk);stompOnde(c,lt,R.stomp,CX-140);porteur(c,lt,T,H_[0][1],{crown:1,k:1})},
    over:(c,L)=>{if(lt>hit)hardeLeaves(c,lt-hit,500,false);hitFx(c,lt,taps,131);petalVortex(c,lt,H_);if(lt>.6&&lt<2.3){c.globalAlpha=pg(lt,.6,1)*(1-pg(lt,2,2.3));petals(c,T*1.6,0,1,[520,150],0);petals(c,T*1.6+.37,0,1,[540,190],0);c.globalAlpha=1}
      contre(c,lt,ca,L,ANTW,'tornade',135,{gy:CY+4,gx:CX-60});if(p4&&lt<ca+2)shards(c,ANTW[0],ANTW[1],lt-ca-CT.hit,16,['#c9bd94','#7a7052'],220,137);if(p4)petals(c,T,0,.25,[520,150],1)}})});
/* rage 2 : pendant le tenir il lance des pétales ; ce sont eux que le vortex happe en grosse boule de floraison (Kevin, 21 déc. 2026 : poussière seulement quand il ne lance rien) */
function petalVortex(c,lt,H_){H_.forEach(([a,b],j)=>vortex(c,lt,'r2p'+j,{mat:'petal',N:24,seed:31+j,a,b,soft:1,birth:i=>a+(i%12)*.05,nat(i,t,V){const st=vstOf(b);if(!st||st.ch==null||t<st.ch)return null;const R=V.rr[i];
  return[530+(R[0]-.5)*80-R[2]*40,170+(R[1]-.5)*60,R[2]*6,3+R[3]*2,1]}}))}
/* 14 · Dernier assaut du cerf « Le chant s'arrête » ; contre (tir de lanterne + foudre pleine) ; chute ; la lanterne tombe ; plan final */
const F14={};const setF14=ca=>{F14.ca=ca;for(const k in T3.ultc.f)F14[k]=ca+T3.ultc.f[k]};
const LANT0=[CX-72*B3.SC+2,CY-218*B3.SC+50],LANT_REST=[546,500,.32];
function kneelStag(T,u,base){const imp=F14.ca+CT.hit,rec=bump(u,imp,imp+.25,F14.genou),kn=ez(pg(u,F14.genou,F14.genou+.7));
  return Object.assign({},base,{t:T,trail:.6*(1-pg(u,F14.ca+2.4,F14.ca+3.6)),eyes:1-sm(pg(u,F14.ca+2.6,F14.ca+3.8)),vein:Math.max(0,.3+rec*.7-pg(u,F14.ca+2.4,F14.ca+3.9)*.3),lanternGone:u>=F14.lant,
    pitch:.22*rec-.2*kn,drop:46*kn,neck:.25*rec-.55*kn,head:.3*rec-.3*kn,jaw:rec,bx:0,x:CX,
    feet:kn>0?{fn:[lerp(-120,-196,kn),-4],ff:[lerp(-78,-166,kn),-8]}:(rec>0?{fn:[-140,-50*rec],ff:[-104,-40*rec]}:base.feet)})}
function lanternFall(c,u){if(u<F14.lant)return;const k=pg(u,F14.lant,F14.lant+.6),b=bump(u,F14.lant+.6,F14.lant+.72,F14.lant+.9);
  const x=lerp(LANT0[0],LANT_REST[0],k),y=lerp(LANT0[1],LANT_REST[1],k*k)-b*10,r=lerp(0,LANT_REST[2],ez(k))+(u<F14.lant+1.2?Math.sin(u*14)*.06*(1-pg(u,F14.lant+.6,F14.lant+1.2)):0);
  c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(x,LANT_REST[1]+4,16*k,3,0,0,TAU);c.fill();B3.lantern(c,x,y-14,1.1,r,{})}
reg('ultc',1e9,(c,lt,T)=>{   /* sans fin : le cerf reste couché derrière la carte de fin */

  setF14(CA());const R=dk3(T3.ultc),u=lt,H_=R.hold,raf=R.raf,taps=raf.concat([R.stomp]),ca=F14.ca,imp=ca+CT.hit;
  const base=stagCombo(Math.min(u,imp),T,{pal:4,bloom:1,open:1,grow:1,trail:.6,vein:.4,antN:ANT_REST,jabs:raf,stomps:[R.stomp],low:lt=>ez(pg(lt,2.4,3.0))*(1-sm(pg(lt,5.0,5.3))),charge:[R.hold[1][0]+.1,R.hold[1][1]]});
  if(u<2.3){const r=bump(u,.2,.6,2.2);base.head+=.15*r;base.jaw=r*.6}
  if(u<F14.coupe){const S=u<imp?base:kneelStag(T,u,base),fo=u-imp;
    const V=RGT.vc,vk=Math.min(1,RG.k(u,V.fin[0],V.fin[1],imp,V.fin[2]))*RG.fade('ultc',T)*V.finK;   /* la harde entière couvre l'horizon, la nuit plus noire ; au contre elle se défait en feuilles, la lune revient pour la chute */
    frame(c,T,{mute:1,cu:u-ca,big:1,rage:u<ca?.55:0,glas:u>F14.glas?pg(u,F14.glas,F14.glas+1.5):null,flash:bump(u,imp-.01,imp,imp+.45)*.2,shake:cShake(u-ca,1)+bump(u,F14.genou+.6,F14.genou+.65,F14.genou+1)*4,
      hero:heroCombo(u,taps,H_,ca),under:c=>{RG.veil(c,vk);armDown(c,1);if(u<imp){hardeBack(c,u,T,1);HARDE.forEach((g,i)=>ghost(c,g.x1-260-i*40,g.y+6,g.s*.85,T*1.7+g.ph+.4,.6*RGe(RGp(u,.8+i*.15,1.8+i*.15))))}},boss:c=>{stag(c,S);lanternFall(c,u)},
      mid:c=>{RG.dim(c,vk);stompOnde(c,u,R.stomp,CX-140);porteur(c,u,T,H_[0][1],{crown:1,k:0})},
      over:(c,L)=>{if(fo>0&&fo<1.5)hardeLeaves(c,fo,600,true);hitFx(c,u,taps,141);releaseFx(c,u,H_,'dust');contre(c,u,ca,L,CHEST,'tornade',145,{big:1,gy:CY+4,gx:CX-60,r:56});if(fo>=0&&fo<.5)shards(c,CHEST[0],CHEST[1],fo,22,[B3.AMB[2],B3.AMB[3],'#2a2a1a'],320,9)
        if(u>=F14.coupe-.3){c.globalAlpha=pg(u,F14.coupe-.3,F14.coupe);c.fillStyle='#000';c.fillRect(-50,-50,W+100,H+100);c.globalAlpha=1}}})}
  else{const rc=ez(pg(u,F14.recul,F14.fin)),z=lerp(2.8,1,rc),fx=lerp(LANT_REST[0],480,rc),fy=lerp(LANT_REST[1]-30,270,rc),S=kneelStag(T,99,base);
    frame(c,T,{cam:[z,Math.max(480/z,Math.min(W-480/z,fx)),Math.max(270/z,Math.min(H-270/z,fy))],mute:1,bars:1,hero:{pose:'idle'},under:c=>armDown(c,1),boss:c=>{stag(c,S);lanternFall(c,99)},
      post:c=>{c.fillStyle='rgba(2,10,8,'+(.32*sm(pg(u,F14.recul,F14.fin)))+')';c.fillRect(0,0,W,H);c.globalAlpha=1-sm(pg(u,F14.coupe,F14.detail+.2));c.fillStyle='#000';c.fillRect(0,0,W,H);c.globalAlpha=1},
      over:c=>{const r=rnd(8);for(let i=0;i<14;i++){const yy=((T*10+r()*400)%420)+40;c.fillStyle=B3.WILT[i%3];c.beginPath();c.ellipse(380+r()*500+Math.sin(T+i)*10,yy,3,1.6,T+i,0,TAU);c.fill()}}})}
});


/* ---------- le chef aux ramures (P2) : à genoux, bâton planté, au fond à droite, toute la P3 ---------- */
const CHX=700,CHY=474,CHR=800;            /* il est tombé à x 700 (fin de la P2) ; il recule jusqu'à x 800 avant l'invocation */
const STAFF_L=390;
/* le chef de la phase II (34-p2-boss.js, poses de 38-p2-render.js) */
const CHEF={IDLE:D2.IDLE,PO:D2.PO,lp:D2.lp,loc:D2.loc,toG:CH.toG,staffAt:(c,x,y,b,tp,t)=>{c.save();c.translate(x,y);CH.staffDown(c,b,tp,t);c.restore()},
  draw:(c,x,y,o)=>{c.save();c.translate(x,y);const r=CH.draw(c,o);c.restore();return r}};
const kneelP=CHEF.PO.kneel;
const KH=CHEF.toG(kneelP,kneelP.hN),GB=[KH[0]-20,-2];       /* le bâton lâché à la fin de la P2 : pied près de sa main, tête vers la gauche */
const dir=a=>[Math.cos(a),Math.sin(a)];
/* le bâton tenu : pied (repère du chef), angle, prise s depuis le pied. La main se pose sur le bâton, le coude suit. */
function onStaff(P,foot,a,s){const d=dir(a),h=[foot[0]+d[0]*s,foot[1]+d[1]*s],sh=CHEF.toG(P,[-30,-104]),m=L2(sh,h,.5),dx=h[0]-sh[0],dy=h[1]-sh[1],l=Math.hypot(dx,dy)||1;
  P.hN=CHEF.loc(h,P);P.eN=CHEF.loc([m[0]+dy/l*16,m[1]-dx/l*16],P);return{a,up:STAFF_L-s,dn:s}}
/* le bâton tenu en l'air (poses de la P2) */
function held(P){const h=CHEF.toG(P,P.hN),sn=Math.sin(P.sa);return{a:P.sa,up:205,dn:lerp(150,cl(h[1]/sn,60,260),P.pl)}}
/* pose finale : à genoux contre son bâton planté, éteint */
const REST_FOOT=[-70,0];
function drawChef(c,x,y,T,P,st,o){return CHEF.draw(c,x,y,Object.assign({t:T,staff:st,whip:{tip:[-160,0],mid:[-90,0],amp:4,ph:0}},P,o||{}))}
/* cercle de racines qui s'allume au sol autour du pied de la tour (n : part allumée 0 à 1, fl : éclat) */
function sigil(c,n,fl,T){if(n<=0)return;const cx=STX,cy=STY+2,rx=210,ry=28,r=rnd(31);c.save();c.lineCap='round';
  for(let i=0;i<36;i++){const u0=i/36;if(u0>n)break;const a0=Math.PI*.5+u0*TAU,a1=a0+TAU/36*1.05,w=r()*6-3;
    c.strokeStyle='rgba(185,207,90,'+(.45+.45*fl)+')';c.lineWidth=1.6+fl*1.6;c.beginPath();c.moveTo(cx+Math.cos(a0)*rx,cy+Math.sin(a0)*ry+w*.3);c.quadraticCurveTo(cx+Math.cos((a0+a1)/2)*(rx+w),cy+Math.sin((a0+a1)/2)*(ry+w*.4),cx+Math.cos(a1)*rx,cy+Math.sin(a1)*ry);c.stroke();
    if(i%4===0){const a=a0,p=[cx+Math.cos(a)*rx,cy+Math.sin(a)*ry];c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(p[0]+Math.cos(a)*14,p[1]+Math.sin(a)*4-6);c.stroke()}}
  c.restore()}
/* la cloche fêlée sonne : ondes fines autour d'elle seulement */

/* 0 · Réveil */
const RV=T3.reveil;   /* temps du réveil : SP.p3a.reveil */
reg('reveil',RV.d,(c,lt,T)=>{
  const ey=sm(pg(lt,RV.eyes,RV.eyes+.8)),reach=ez(pg(lt,RV.eyes+.4,RV.grab)),upk0=pg(lt,RV.grab,RV.up),slip=bump(upk0,.42,.5,.62)*.35,upk=ez(cl(upk0-slip)),bk=pg(lt,RV.up,RV.back);
  const inv=ez(pg(lt,RV.back,RV.inv+.4)),sl=ei(pg(lt,RV.slam-.3,RV.slam)),pull=ez(pg(lt,RV.pull,RV.pull+.5)),ex=pg(lt,RV.exit0,RV.exit1);
  const rise=TRZ.rise(lt,RV),eyes=sm(pg(lt,RV.eyesS,RV.eyesS+.6)),ua=pg(lt,RV.arms,RV.arms+1.2),roar=bump(lt,RV.roar,RV.roar+.5,RV.d-.2);
  const rn=RV.r.reduce((s,ti)=>s+ez(pg(lt,ti,ti+.4))/3,0),fl=bump(lt,RV.slam,RV.slam+.1,RV.rise1);
  /* le chef : x recule par pas boitants */
  const steps=3,sp=bk*steps,si=Math.min(steps-1,Math.floor(sp)),sf=sp-si,stepK=bk<=0?0:bk>=1?1:(si+ez(sf))/steps,bob=bk>0&&bk<1?Math.sin(sf*Math.PI):0,cx_0=lerp(CHX,CHR,stepK);
  /* il quitte le champ de bataille : il recule en boitant, bâton en main, et sort à droite */
  const es=ex*5,ei_=Math.min(4,Math.floor(es)),ef=es-ei_,exK=ex<=0?0:ex>=1?1:(ei_+ez(ef))/5,ebob=ex>0&&ex<1?Math.sin(ef*Math.PI):0,cx_=cx_0+330*exK;
  let P,st;const tr=lt>RV.grab&&lt<RV.up?Math.sin(T*47)*1.4*(1-upk):0;
  if(lt<RV.grab){P=Object.assign({},kneelP,{eyes:.15+.6*ey,rg:.3*ey,brk:true,jaw:.2+.2*ey,hd:.6-.15*ey});
    if(reach>0){const g=[GB[0]-40,-6];P.hN=CHEF.loc(L2(KH,g,reach),P);P.eN=CHEF.loc(L2(CHEF.toG(P,P.eN),[KH[0]-10,-60],reach),P)}st=null}
  else if(lt<RV.back){const STAND=CHEF.lp(CHEF.PO.plant,CHEF.IDLE,.35);P=CHEF.lp(kneelP,STAND,upk);P=Object.assign(P,{eyes:.75,rg:.3,brk:true,jaw:.5+.3*(1-upk),hd:lerp(.45,.15,upk)});P.hip=[P.hip[0]+tr,P.hip[1]-bob*5];
    if(bob>0){P.kN=[P.kN[0]+(si%2?8:-8)*bob,P.kN[1]-6*bob];P.fN=[P.fN[0]+(si%2?10:-10)*bob,P.fN[1]-8*bob]}
    st=onStaff(P,[GB[0],GB[1]-10*bob],lerp(-3.1,-1.75,upk),lerp(40,150,upk))}
  else{const STAND=CHEF.lp(CHEF.PO.plant,CHEF.IDLE,.35);const Ps=Object.assign(CHEF.lp(kneelP,STAND,1),{eyes:.75,rg:.3,brk:true,jaw:.5,hd:.15}),sts=onStaff(Ps,GB,-1.75,150);
    const TW=Object.assign({},CHEF.PO.twirl,{eyes:1,rg:1,brk:true,jaw:.8}),PL_=Object.assign({},CHEF.PO.plant,{eyes:1,rg:1,brk:true,jaw:1});
    P=CHEF.lp(Ps,TW,inv);st={a:lerp(sts.a,TW.sa,inv),up:lerp(sts.up,205,inv),dn:lerp(sts.dn,150,inv),swing:RV.r.reduce((s,ti)=>s+bump(lt,ti-.05,ti,ti+.4)*.5,0)};
    if(sl>0){P=CHEF.lp(P,PL_,sl);const h=held(PL_);st={a:lerp(st.a,h.a,sl),up:lerp(st.up,h.up,sl),dn:lerp(st.dn,h.dn,sl)}}
    if(pull>0){const Pw=Object.assign({},STAND,{eyes:.8,rg:.4,brk:true,jaw:.4,hd:.1});P=CHEF.lp(P,Pw,pull);const h=held(Object.assign({},Pw,{pl:.6}));st={a:lerp(st.a,h.a,pull),up:lerp(st.up,h.up,pull),dn:lerp(st.dn,h.dn,pull)};P.rg=lerp(1,.4,pull)}
    if(ebob>0){P.hip=[P.hip[0],P.hip[1]-ebob*6];P.kN=[P.kN[0]+(ei_%2?10:-10)*ebob,P.kN[1]-8*ebob];P.fN=[P.fN[0]+(ei_%2?12:-12)*ebob,P.fN[1]-10*ebob]}}
  const A=armsRest(T);for(const k of['L','R']){const a=A[k];a.fi=[a.fi[0],a.fi[1]+60*(1-ez(ua))];a.el=[a.el[0],a.el[1]+40*(1-ez(ua))];a.open=lerp(.1,a.open,ua);a.dig=1;if(roar>0){a.el=L2(a.el,[a.el[0]*1.05,-200],roar*.7);a.fi=L2(a.fi,[a.fi[0]*1.15,-300],roar*.8);a.dir=[a.dir[0]*3,-1];a.open=1}}
  const S=stumpPose({t:T,rise,eyes,shake:lt>RV.rise0&&lt<RV.rise1?2.4:roar*4,vein:Math.max(roar,fl*.6),trail:roar});
  const foot=[CHR+REST_FOOT[0]+8,CHY];
  frame(c,T,{noChef:1,shake:(lt>RV.rise0&&lt<RV.rise1?1.6:0)+roar*3+bump(lt,RV.slam-.02,RV.slam,RV.slam+.5)*6,rage:roar,strobe:bump(lt,RV.slam-.01,RV.slam,RV.slam+.15)*.25,
    under:c=>{chunks(c,CLODS,lt-RV.rise0+.1);sigil(c,lt<RV.slam?rn:1,fl,T);
      if(lt<RV.grab){CHEF.staffAt(c,CHX,CHY,GB,[GB[0]-STAFF_L,-6],T)}
      /* le choc de sève : du pied du bâton jusqu'au cercle */
      const sv=pg(lt,RV.slam,RV.slam+.5);if(sv>0&&sv<1){c.strokeStyle='rgba(205,226,120,'+(1-sv)+')';c.lineWidth=3*(1-sv)+1;c.beginPath();c.ellipse(foot[0],foot[1],20+sv*240,(20+sv*240)*.12,0,0,TAU);c.stroke()}
      if(lt>RV.slam&&lt<RV.rise1+1){const L_=pg(lt,RV.slam,RV.slam+.35);for(let i=0;i<3;i++){c.strokeStyle='rgba(185,207,90,'+(.8*(1-pg(lt,RV.rise1,RV.rise1+1)))+')';c.lineWidth=2.4-i*.5;c.beginPath();for(let d=0;d<=L_*140;d+=7){const x=foot[0]-d,y=CHY+4+i*6+Math.sin(d*.07+i*1.7)*3;d?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}}
      const top=drawChef(c,cx_,CHY,T,P,st);
      /* la cloche fêlée sonne trois fois : le fond la fait balancer, le battant frappe */
      DEC.ringBell(RV.r.map(ti=>lt-ti));
      },
    boss:c=>{if(lt>RV.rise0-.1){drawStump(c,S);drawArms(c,S,A,roar*.6)}}})});


/* ---------- l'image ---------- */
/* les tenues d'une scène, vues par le dessin du vortex : ch = départ du vortex, res = ok (relâché à temps), tot (trop tôt), tard (le dôme cède), none (pas tenu) */
function vHolds(g,sp){const out=[];for(const th of g.th||[]){if(th.g!=='rel'||th.ser!==sp.ser||th.sp!==sp.nm||Math.abs(th.st-sp.st)>1e-6)continue;
  const vv=th.vx!=null?th.vx:th.vy,ch=vv!=null?vv-sp.st:null;let res=null,rt=null;
  if(th.tot!=null){res='tot';rt=th.tot-sp.st}else if(th.res==='ok'){res='ok';rt=th.okT-sp.st}
  else if(ch!=null&&CRV<99&&CRV>=ch-.01){res='tard';rt=CRV}else if(th.res){res='none';rt=(th.mT!=null?th.mT:th.okT!=null?th.okT:th.ti)-sp.st}
  out.push({b:th.ti-sp.st,ch,res,rt})}return out}
function thList(g,sp){const out=[];for(const th of g.th||[]){if(th.ser!==sp.ser||th.sp!==sp.nm||Math.abs(th.st-sp.st)>1e-6)continue;
  out.push({b:th.ti-sp.st,g:th.g,res:th.res,rt:(th.okT!=null?th.okT:th.mT!=null?th.mT:th.ti)-sp.st})}return out}
function layers(t){const g=GS(),out=[],ct=ctrLayer(t);if(ct)out.push(ct);   /* le contre d'un sort simple, sous la scène suivante si elle commence (son boss l'emporte) */
  for(const sp of g.sps||[]){const Z=SC[sp.nm],lt=t-sp.st;if(!Z||lt<-.05||lt>Z.d)continue;
    CAV=g.cfx&&g.cfx.ser===sp.ser?g.cfx.t0-sp.st:999;CRV=S.crush&&S.crush.ser===sp.ser?S.crush.t0-sp.st:999;VXS=vHolds(g,sp);THS=thList(g,sp);RAGESC=Z.rage;LY=null;Z.fn(null,lt,t);if(LY){LY.F.vxs=VXS;out.push(LY)}}
  if(!out.some(l=>l.F.boss)){RAGESC=false;LY=null;CAV=999;
    if((g.part||1)===2)frame(null,t,{shell:1,debris:99,under:c=>armDown(c,1),boss:c=>stag(c,Object.assign({t,neck:Math.sin(t*.8)*.02,head:Math.sin(t*.6+1)*.03},{pal:2}))});
    else sceneStump(null,0,t,{});
    out.unshift(LY)}
  return out}
let LAST=[],LT=-1;
const Fs=t=>{if(t!==LT){LAST=layers(t);LT=t}return LAST.map(l=>l.F)};
/* ===================== contres des sorts simples (planche c3-contres v3 validée, 13 déc. 2026) =====================
   Aucun ne passe par la foudre ni l'orage (réservés aux rages et aux ultimes, comme le tonnerre). Chaque contre reprend la matière du sort que le Veilleur
   vient de repousser, la teinte d'ambre à la lanterne et la rend au boss, qui plie sous le coup porté (LB.impact, shared/js/27-impact.js).
   u : temps de la planche (SP.p3a.ctr / SP.p3b.ctr), u = t - départ du contre + off ; la lanterne se lève à u = off. */
const CTA=SP.p3a.ctr,CTB=SP.p3b.ctr,CA3=CTA.off;
const bz2=(a,m,b,u)=>[(1-u)*(1-u)*a[0]+2*(1-u)*u*m[0]+u*u*b[0],(1-u)*(1-u)*a[1]+2*(1-u)*u*m[1]+u*u*b[1]];
/* départ : un trait d'ambre file de la lanterne à la matière du sort */
function spark3(c,L,p,u){if(u<0||u>.32)return;const q=ez(u/.2),f=1-cl((u-.18)/.14),e=L2(L,p,q),s=L2(L,p,Math.max(0,q-.35));amber(c,[s,e],2.6,f)}
/* sonné : il plie sous le coup, puis se reprend */
const stun3=(u,h)=>bump(u,h,h+.06,h+1.5);
function flame3(c,x,y,h,an,al){if(h<1||al<=0)return;c.save();c.globalAlpha*=al;c.translate(x,y);c.rotate((an==null?-Math.PI/2:an)+Math.PI/2);
  for(const [k,col] of [[1,'#ffae2a'],[.7,'#ffe08a'],[.38,'#fffbea']]){const w=h*.32*k,hh=h*k;c.fillStyle=col;c.beginPath();c.moveTo(0,-hh);c.quadraticCurveTo(w*1.3,-hh*.25,w,0);c.arc(0,0,w,0,Math.PI);c.quadraticCurveTo(-w*1.3,-hh*.25,0,-hh);c.fill()}c.restore()}
/* feuille reprise par la lanterne : la feuille, puis un liseré d'ambre */
function leafA(c,x,y,s,rot,col,a){leaf(c,x,y,s,rot,col);if(a<=0)return;c.save();c.translate(x,y);c.rotate(rot);c.strokeStyle='rgba(255,214,120,'+a+')';c.lineWidth=1.6;c.beginPath();c.moveTo(-s,0);c.quadraticCurveTo(0,-s*.6,s,0);c.quadraticCurveTo(0,s*.6,-s,0);c.stroke();c.restore()}
/* petite étoile d'ambre à quatre branches, aplats */
function pop3(c,x,y,d,r){if(d<0||d>.35)return;const k=1-d/.35;star(c,x,y,r*(.4+.6*k),4,.3,'rgba(255,214,120,'+k+')',.2);star(c,x,y,r*.45*k,4,.3+Math.PI/4,'rgba(255,251,234,'+k+')',.3)}
const BARKC=['#1e2116','#3a3a26','#2c2c1d',B3.AMB[2]];
const stumpS=(u,h)=>{const s=stun3(u,h);return{lean:-.13*s,lift:-10*s,eyes:1-.9*s,shake:s*6}};
const FACE=[TRUNK[0],TRUNK[1]-8];
const stagIdle=(T,o)=>Object.assign({t:T,neck:Math.sin(T*.8)*.02,head:Math.sin(T*.6+1)*.03},o);
function sceneS(u,T,h,F){sceneStump(null,u,T,{S:stumpS(u,h),A:armsRest(T),F})}
function sceneC(T,pose,F){frame(null,T,Object.assign({shell:1,debris:99,under:c=>armDown(c,1),boss:c=>stag(c,stagIdle(T,Object.assign({pal:2},pose)))},F))}
const CTR={};
/* ---------- souche 1 · Semis : « La ronce rendue » (les morceaux de ronce se ressoudent, filent au sol, s'enroulent sur le tronc et serrent) ---------- */
const SEMIS_BITS=[[150,-.2],[205,.3],[262,-.1],[318,.25]];
function helix(s){const an=s*TAU*2.6,r=lerp(118,80,s);return[STX+6+Math.cos(an)*r,GYW+2-s*200+Math.sin(an)*16,Math.sin(an)]}
CTR.ronce={Q:CTA.ronce,hits:()=>[[CTA.ronce.hit,[STX+6,GYW-100],1]],fn:(u,T)=>{const SE=CTA.ronce,ig=pg(u,CA3+.12,CA3+.32),gat=ez(pg(u,.42,SE.run[0])),run=ez(pg(u,...SE.run)),cl_=pg(u,...SE.climb),sq=bump(u,SE.hit-.06,SE.hit,SE.hit+.25),ash=pg(u,...SE.ash);
  const head=[lerp(340,STX-112,run),GYW+3];
  sceneS(u,T,SE.hit,{over:(c,L)=>{spark3(c,L,[262,GYW+2],u-CA3);
    if(u<SE.run[0]){SEMIS_BITS.forEach(([x,a])=>{const p=[lerp(x,340,gat),GYW+3],P=[[p[0]-22,p[1]+Math.sin(a)*6],[p[0],p[1]-4],[p[0]+22,p[1]-Math.sin(a)*6]];c.strokeStyle='#22200f';c.lineWidth=5;c.lineCap='round';c.beginPath();P.forEach((q,j)=>j?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();
      for(let k=0;k<3;k++){const q=P[k];c.fillStyle='#c9bd94';c.beginPath();c.moveTo(q[0]-3,q[1]);c.lineTo(q[0]+1,q[1]-9);c.lineTo(q[0]+4,q[1]);c.fill()}amber(c,P,1.6,ig)})}
    else{/* la ronce rampe en boucles, sombre ; seules ses épines prennent l'ambre */const path=[[340,GYW+3]],nG=22;for(let i=1;i<=nG;i++){const x=lerp(340,head[0],i/nG);path.push([x,GYW+3-Math.abs(Math.sin(i/nG*Math.PI*3.5+.3))*26*(1-pg(u,SE.climb[0],SE.climb[1])*.6)])}
      const hx=[];if(cl_>0){const n=Math.round(60*cl_);for(let i=0;i<=n;i++)hx.push(helix(i/60*Math.min(1,cl_)))}
      const k=1-ash,tight=1-.1*sq,ta=1-pg(u,SE.hit+.2,SE.ash[1]);
      const drawSeg=(Q,back)=>{if(Q.length<2)return;c.save();c.globalAlpha=k*(back?.55:1);c.lineCap='round';c.lineJoin='round';c.strokeStyle='#22200f';c.lineWidth=back?5:8;c.beginPath();Q.forEach((q,j)=>j?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();
        c.strokeStyle=back?DEC.RIM(.3):'rgba(255,214,120,'+(.9*ta)+')';c.lineWidth=back?1:1.8;c.beginPath();Q.forEach((q,j)=>j?c.lineTo(q[0],q[1]-3):c.moveTo(q[0],q[1]-3));c.stroke();
        if(!back){for(let j=1;j<Q.length;j+=2){const q=Q[j],sd=j%4===1?1:-1;c.fillStyle='#c9bd94';c.beginPath();c.moveTo(q[0]-3,q[1]);c.lineTo(q[0]+1,q[1]-11*sd);c.lineTo(q[0]+4,q[1]);c.fill();if(ta>0){c.fillStyle='rgba(255,214,120,'+ta+')';c.beginPath();c.arc(q[0]+1,q[1]-11*sd,2,0,TAU);c.fill()}}}c.restore()};
      drawSeg(path,false);if(cl_<=0&&u<SE.run[1]){const hp=path[path.length-1];pop3(c,hp[0],hp[1],.12,18)}else if(cl_>0&&cl_<1){const hp=helix(cl_);pop3(c,hp[0],hp[1],.12,18)}
      if(hx.length>1){const H2=hx.map(p=>[STX+6+(p[0]-STX-6)*tight,p[1]]);let seg=[],bk=hx[0][2]<0;for(let i=0;i<H2.length;i++){const b=hx[i][2]<0;if(b!==bk){drawSeg(seg,bk);seg=[seg[seg.length-1]];bk=b}seg.push(H2[i])}drawSeg(seg,bk)}
      if(ash>0){const r=rnd(4);for(let i=0;i<26;i++){const p=helix(r());c.fillStyle='rgba(60,56,40,'+(.8*(1-ash))+')';c.fillRect(p[0]+(r()-.5)*10,p[1]+ash*60*r(),3,3)}}}
    /* le serrage : l'écorce éclate aux nœuds */
    [.18,.42,.66,.9].forEach((s,i)=>{const p=helix(s);if(p[2]>=-.2){shards(c,p[0],p[1],u-SE.hit-i*.03,10,BARKC,240,30+i);pop3(c,p[0],p[1],u-SE.hit-i*.03,34)}})}})}};
/* ---------- souche 2 · Ronde de feuilles : « La ronde rendue » (les feuilles se relèvent, refont leur ronde autour de sa tête et se referment sur son visage) ---------- */
CTR.ronde={Q:CTA.ronde,hits:()=>[[CTA.ronde.hit,FACE,1]],fn:(u,T)=>{const RO=CTA.ronde;sceneS(u,T,RO.hit,{over:(c,L)=>{spark3(c,L,[260,GYW],u-CA3);const r=rnd(21),N=46,am=pg(u,CA3+.12,.5);
  for(let i=0;i<N;i++){const x0=110+r()*330,y0=GYW-2+r()*10,rot0=r()*6,s=7+r()*5,col=LEAF[i%4],a0=r()*TAU,sp=4+r()*2,hh=(r()-.5)*90,dl=r()*.12,rr=r();
    const u2=u-dl;let p,rot=rot0,al=1;
    if(u2<RO.rise[0])p=[x0,y0];
    else if(u2<RO.fly[0]){const q=ez(pg(u2,...RO.rise)),C=[300,GYW-90],an=a0+u2*sp;p=[lerp(x0,C[0]+Math.cos(an)*70,q),lerp(y0,C[1]+hh*.6+Math.sin(an)*14,q)];rot=an*2}
    else if(u2<RO.ring[0]){const q=ez(pg(u2,...RO.fly)),C=bzAt([300,GYW-90],[470,60],FACE,q),an=a0+u2*sp*1.3,R=lerp(70,140,q);p=[C[0]+Math.cos(an)*R,C[1]+hh*lerp(.6,.35,q)+Math.sin(an)*R*.25];rot=an*2}
    else if(u2<RO.hit+.02){const q=ez(pg(u2,RO.ring[0],RO.hit)),an=a0+u2*sp*(1.6+q),R=lerp(140,30,q);p=[FACE[0]+Math.cos(an)*R,FACE[1]+hh*.35*(1-q)+Math.sin(an)*R*.28];rot=an*2;al=Math.sin(an)<-.3&&q<.8?.55:1}
    else{const d=u2-RO.hit,an=a0,v=180+rr*260;p=[FACE[0]+Math.cos(an)*v*Math.min(d,.5)+Math.sin(d*4+i)*12*d,FACE[1]+Math.sin(an)*v*.5*Math.min(d,.5)+120*d*d*(.4+rr)];rot=rot0+d*6;al=1-pg(d,1.2,2)}
    if(al<=0)continue;c.save();c.globalAlpha=al;leafA(c,p[0],p[1],s,rot,col,u2<RO.rise[0]?am:1-pg(u2,RO.hit+.3,RO.hit+1));c.restore()}
  pop3(c,FACE[0],FACE[1],u-RO.hit,70);shards(c,FACE[0],FACE[1],u-RO.hit,14,BARKC,260,23)}})}};
/* ---------- souche 3 · Vesses-de-loup : « La vesse de lumière » (les spores s'agglomèrent en une vesse d'ambre qui crève sur son visage) ---------- */
const BL=[SHIELD[0]+46,SHIELD[1]-10];
function vesseL(c,x,y,r,rot){if(r<1)return;c.save();c.translate(x,y);c.rotate(rot);c.fillStyle='#d9831f';c.beginPath();c.ellipse(0,0,r,r*.82,0,0,TAU);c.fill();c.fillStyle='#ffae2a';c.beginPath();c.ellipse(-r*.18,-r*.12,r*.78,r*.62,0,0,TAU);c.fill();
  c.fillStyle='#ffe08a';c.beginPath();c.ellipse(-r*.34,-r*.3,r*.36,r*.26,-.4,0,TAU);c.fill();c.fillStyle='rgba(120,70,20,.55)';for(let i=0;i<6;i++){c.beginPath();c.arc(-r*.5+i*r*.2,-r*.05+(i%2)*r*.2,1.5,0,TAU);c.fill()}
  c.strokeStyle='#fffbea';c.lineWidth=1.6;c.beginPath();c.ellipse(0,0,r,r*.82,0,Math.PI*.75,Math.PI*1.45);c.stroke();c.restore()}
function sporesA(c,x,y,d,n,R,seed,stick){if(d<0||d>1.6)return;const r=rnd(seed);for(let i=0;i<n;i++){const a=r()*TAU,rr=R*(.2+r()*.8)*ez(Math.min(1,d*3)),st=stick&&r()<.35,px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr*.7+(st?0:d*18),al=(st?1-pg(d,1,1.6):1-pg(d,.3,1))*(Math.sin(d*20+i)>-.6?1:.4);
  if(al<=0)continue;c.fillStyle=i%3?'rgba(255,224,138,'+al+')':'rgba(255,251,234,'+al+')';c.beginPath();c.arc(px,py,1.6+r()*2.2,0,TAU);c.fill()}}
const VPATH=u=>bzAt(BL,[(BL[0]+FACE[0])/2,40],[FACE[0]-6,FACE[1]],u),VECHO=[[FACE[0]-60,FACE[1]+40],[FACE[0]+50,FACE[1]-30]];
CTR.vesse={Q:CTA.vesse,hits:()=>{const VS=CTA.vesse;return[[VS.hit,FACE,1],[VS.echo[0],VECHO[0],.4],[VS.echo[1],VECHO[1],.4]]},fn:(u,T)=>{const VS=CTA.vesse,g=ez(pg(u,...VS.grow)),fq=pg(u,...VS.fly),P=VPATH(ez(fq));
  sceneS(u,T,VS.hit,{mid:c=>{[440,400,360,322].forEach(x=>puffball(c,x,GYW+6,1,0,.2))},over:(c,L)=>{spark3(c,L,[BL[0]-20,BL[1]-10],u-CA3);const r=rnd(8);
    /* spores pâles aspirées vers la vesse qui naît */
    if(u<VS.fly[0])for(let i=0;i<34;i++){const x0=300+r()*180,y0=GYW-90+r()*80,q=ez(pg(u,VS.grow[0]+r()*.15,VS.grow[1])),an=i+u*6,R=(1-q)*30;c.fillStyle=q>.2?'rgba(255,224,138,.9)':'rgba(226,220,170,.8)';c.beginPath();c.arc(lerp(x0,BL[0],q)+Math.cos(an)*R,lerp(y0,BL[1],q)+Math.sin(an)*R*.6,2+r()*2,0,TAU);c.fill()}
    if(u<VS.hit){const rr=u<VS.fly[0]?24*g:24;vesseL(c,u<VS.fly[0]?BL[0]:P[0],u<VS.fly[0]?BL[1]+Math.sin(u*9)*1.5:P[1],rr,u<VS.fly[0]?0:fq*8);
      if(u>VS.fly[0])for(let k=1;k<6;k++){const Q=VPATH(ez(Math.max(0,fq-k*.04)));c.fillStyle='rgba(255,224,138,'+(.6-k*.1)+')';c.beginPath();c.arc(Q[0],Q[1],3,0,TAU);c.fill()}}
    sporesA(c,FACE[0]-6,FACE[1],u-VS.hit,70,110,5,true);pop3(c,FACE[0]-6,FACE[1],u-VS.hit,60);
    VECHO.forEach((p,i)=>{const e=VS.echo[i];if(u>e-.25&&u<e)vesseL(c,p[0],p[1],12*ez(pg(u,e-.25,e)),0);sporesA(c,p[0],p[1],u-e,26,46,9+i,false)})}})}};
/* ---------- souche 4 · Les Porteurs : « Les bougies » (chaque flamme se divise en trois comètes d'ambre qui filent dans le tronc) ---------- */
const bougN=()=>CTA.bougies.n[S.dk]||2;
function bougFlights(){const PB=CTA.bougies,n=bougN(),V=Array.from({length:n},(_,i)=>[SHIELD[0]+114+i*70,GYW+2]),C0=V.map(v=>[v[0]+57*.95/1.15,v[1]-49*.95/1.15]),fl=[];
  C0.forEach((p,i)=>{for(let k=0;k<3;k++)fl.push({p,t0:PB.fly+(i*3+k)*PB.gap,tg:[TRUNK[0]-50+k*30+i*12,TRUNK[1]+30+((k*37+i*13)%50)],k:i*3+k})});return{V,C0,fl}}
CTR.bougies={Q:CTA.bougies,hit:()=>{const PB=CTA.bougies;return PB.fly+(bougN()*3-1)*PB.gap+PB.dur},hits:()=>{const PB=CTA.bougies;return[[PB.fly+PB.dur,TRUNK,.45],[CTR.bougies.hit(),TRUNK,1]]},fn:(u,T)=>{const PB=CTA.bougies,{V,C0,fl}=bougFlights();
  sceneS(u,T,fl[0].t0+PB.dur,{mid:c=>V.forEach((v,i)=>VIL.villageois(c,v[0],v[1],.95,T,{k:i,lie:1,still:true,lit:.3})),over:(c,L)=>{spark3(c,L,C0[0],u-CA3);
    C0.forEach(p=>{const g=pg(u,...PB.grow);flame3(c,p[0]+3,p[1],u<PB.fly?6+12*g:6,0,1)});
    fl.forEach(f=>{const q=pg(u,f.t0,f.t0+PB.dur);if(q<=0||q>=1)return;const A=[f.p[0]+6,f.p[1]],M=[lerp(A[0],f.tg[0],.45),Math.min(A[1],f.tg[1])-170-(f.k%3)*40],e=ez(q),P0=bz2(A,M,f.tg,e),P1=bz2(A,M,f.tg,Math.max(0,e-.06)),an=Math.atan2(P0[1]-P1[1],P0[0]-P1[0]);
      const tr=[];for(let k=0;k<8;k++)tr.push(bz2(A,M,f.tg,Math.max(0,e-k*.035)));amber(c,tr,2.4,.8);flame3(c,P0[0],P0[1],16,an,1)});
    fl.forEach((f,i)=>{const d=u-f.t0-PB.dur,big=i===fl.length-1;pop3(c,f.tg[0],f.tg[1],d,big?64:34);shards(c,f.tg[0],f.tg[1],d,big?16:8,BARKC,big?280:200,50+i)})}})}};
/* ---------- cerf 1 · Lucioles : « L'essaim rendu » (les lucioles rallumées montent en S, se posent sur la ramure et éclatent) ---------- */
const ANTP=[[452,20],[466,62],[448,98],[476,128],[462,160],[500,112],[538,150],[560,116],[584,92],[606,60],[628,34],[640,10],[598,128],[518,88]];
CTR.essaim={Q:CTB.essaim,hits:()=>[[CTB.essaim.hit,[520,90],.8]],fn:(u,T)=>{const LU=CTB.essaim,r=rnd(31),N=ANTP.length,sh=bump(u,LU.pop[0],LU.pop[0]+.1,LU.pop[1]+.5);
  sceneC(T,{head:Math.sin(u*22)*.14*sh,neck:-.1*sh,bx:14*sh,eyes:1-.85*sh},{over:(c,L)=>{spark3(c,L,[SHIELD[0]+20,SHIELD[1]-20],u-CA3);
    for(let i=0;i<N;i++){const x0=SHIELD[0]-10+r()*70,y0=SHIELD[1]-60+r()*80,dl=i*.025,q1=ez(pg(u-dl,...LU.gath)),q2=pg(u-dl,...LU.fly),tg=ANTP[i],tp=LU.pop[0]+i*.035;
      let p;if(q2<=0){const C=[SHIELD[0]+30,SHIELD[1]-40],an=i*.9+u*5;p=[lerp(x0,C[0]+Math.cos(an)*24,q1),lerp(y0,C[1]+Math.sin(an)*14,q1)+Math.sin(u*7+i)*3]}
      else{const e=ez(q2),A=[SHIELD[0]+30,SHIELD[1]-40],M1=[380,120],M2=[400+i*6,-20],a=bz2(A,M1,M2,Math.min(1,e*1.4));p=e<.7?a:L2(a,tg,ez((e-.7)/.3))}
      if(u>tp)continue;const am=pg(u,CA3+.12,.45);
      if(am<1)firefly(c,p[0],p[1],.6*(1-am));
      c.fillStyle='rgba(255,190,80,'+(.28*am)+')';c.beginPath();c.arc(p[0],p[1],8,0,TAU);c.fill();c.fillStyle='rgba(255,224,138,'+am+')';c.beginPath();c.arc(p[0],p[1],3.2,0,TAU);c.fill();c.fillStyle='rgba(255,251,234,'+am+')';c.beginPath();c.arc(p[0]-.8,p[1]-.8,1.4,0,TAU);c.fill()}
    ANTP.forEach((p,i)=>{const d=u-(LU.pop[0]+i*.035);pop3(c,p[0],p[1],d,26);shards(c,p[0],p[1],d,5,['#c9bd94','#8a7f61',B3.AMB[2]],160,70+i)})}})}};
/* ---------- cerf 2 · Bois-racines : « Le bois planté » (le grand bois rentre sous terre et ressort sous le poitrail en arche d'ambre) ---------- */
const BRC=bzp([CX-260,GYW+8],[VX+120,-120],[VX-10,GYW-DOME+6],22),ARCH_B=[CX-70,CY-4];
let ARCH_CL=null;
CTR.arche={Q:CTB.arche,hits:()=>[[CTB.arche.hit,[CX-80,CY-90],1]],fn:(u,T)=>{const BO=CTB.arche,d=u-BO.hit,up=d<0?0:d<.12?ez(d/.12):1-pg(d,.7,1.2),hit=bump(d,0,.08,.9),amb=pg(u,...BO.run),sink=ez(pg(u,...BO.sink)),base=ARCH_B;
  ARCH_CL=ARCH_CL||makeChunks(611,16,base[0],CY-20,300,CY-6,BO.hit,'#141a10');
  sceneC(T,{y:CY-46*hit,pitch:-.18*hit,bx:22*hit,head:-.2*hit,eyes:1-.85*hit},{mid:c=>{
    /* le bois qui rentre sous terre (de sa pointe vers sa base) */
    if(sink<1){const n=BRC.length,keep=Math.max(2,Math.round(n*(1-sink))),P=BRC.slice(0,keep),p=polyP(strip(P,34,8,1));c.fillStyle='#1e2116';c.fill(p);c.strokeStyle=DEC.RIM(.5);c.lineWidth=1.6;c.stroke(p);
      if(amb>0){const i1=Math.round((n-1)*(1-amb));amber(c,P.slice(Math.max(0,Math.min(i1,keep-2)),Math.min(keep,i1+5)),5,1);if(amb>=1)amber(c,P,1.6,.7)}}
    /* l'arche sous le cerf */
    if(up>0){const A=[base[0]-100,CY+4],B=[base[0]+80,CY+4],M=[base[0]-10,CY-190*up],P=bzp(A,M,B,20),p=polyP(strip(P,46,16,1));c.fillStyle='#2c2c1d';c.fill(p);c.fillStyle='#1e2116';c.save();c.clip(p);c.fillRect(base[0]-10,0,200,600);c.restore();
      const al=1-pg(d,.4,1);c.strokeStyle='rgba(255,214,120,'+al+')';c.lineWidth=2.6;c.beginPath();P.slice(0,11).forEach((q,i)=>i?c.lineTo(q[0]-6,q[1]-4):c.moveTo(q[0]-6,q[1]-4));c.stroke();
      for(let i=3;i<18;i+=4){const q=P[i];c.fillStyle='#c9bd94';c.beginPath();c.moveTo(q[0]-4,q[1]);c.lineTo(q[0]-12,q[1]-10);c.lineTo(q[0]+2,q[1]-4);c.fill()}}
    if(d>0&&d<.5){c.fillStyle='#141a10';c.beginPath();c.ellipse(base[0],CY+2,100,10,0,0,TAU);c.fill()}},
   over:(c,L)=>{spark3(c,L,BRC[BRC.length-1],u-CA3);chunks(c,ARCH_CL,u);pop3(c,base[0],CY-120,d,70);shards(c,base[0],CY-40,d,16,['#1e2116','#3a3a26',B3.AMB[2]],300,61)}})}};
/* ---------- cerf 3 · Charge fleurie : « La floraison » (les pétales tournent autour du poitrail, une grande fleur d'ambre s'ouvre sur sa poitrine) ---------- */
function flowerA(c,x,y,r,rot,al){if(r<1||al<=0)return;c.save();c.globalAlpha*=al;c.translate(x,y);c.rotate(rot);for(let m=0;m<6;m++){c.save();c.rotate(m*TAU/6);c.fillStyle='#b8651c';c.beginPath();c.ellipse(r*.55,0,r*.55,r*.3,0,0,TAU);c.fill();c.fillStyle='#e8a040';c.beginPath();c.ellipse(r*.52,-r*.05,r*.42,r*.2,0,0,TAU);c.fill();c.fillStyle='#ffe08a';c.beginPath();c.ellipse(r*.62,-r*.1,r*.2,r*.07,0,0,TAU);c.fill();c.restore()}
  c.fillStyle='#d9831f';c.beginPath();c.arc(0,0,r*.24,0,TAU);c.fill();c.fillStyle='#fffbea';c.beginPath();c.arc(-r*.06,-r*.06,r*.1,0,TAU);c.fill();c.restore()}
CTR.fleur={Q:CTB.fleur,hits:()=>[[CTB.fleur.hit,CHEST,1]],fn:(u,T)=>{const CF=CTB.fleur,r=rnd(41),N=40,d=u-CF.hit,hit=bump(d,0,.1,1);
  sceneC(T,{pitch:-.2*hit,bx:30*hit,head:-.2*hit,eyes:1-.85*hit},{over:(c,L)=>{spark3(c,L,[330,GYW],u-CA3);const am=pg(u,CA3+.12,.5);
    for(let i=0;i<N;i++){const x0=250+r()*320,y0=GYW-4+r()*14,rot0=r()*6,s=5+r()*3,a0=r()*TAU,dl=r()*.1,rr=r(),u2=u-dl;let p,rot=rot0,al=1;
      if(u2<CF.lift[0])p=[x0,y0];
      else if(u2<CF.fly[0]){const q=ez(pg(u2,...CF.lift));p=[x0+Math.sin(u2*5+i)*8*q,y0-q*(50+rr*60)];rot=rot0+u2*4}
      else if(u2<CF.ring[0]){const q=ez(pg(u2,...CF.fly)),an=a0+u2*7,A=[x0,y0-80],R=lerp(20,120,q);p=[lerp(A[0],CHEST[0],q)+Math.cos(an)*R,lerp(A[1],CHEST[1],q)+Math.sin(an)*R*.35];rot=an}
      else if(u2<CF.hit){const q=ez(pg(u2,...CF.ring)),an=a0+u2*12,R=lerp(120,36,q);p=[CHEST[0]+Math.cos(an)*R,CHEST[1]+Math.sin(an)*R*.35];rot=an}
      else{const e=u2-CF.hit,an=a0,v=140+rr*200;p=[CHEST[0]+Math.cos(an)*v*Math.min(e,.45)+Math.sin(e*4+i)*10*e,CHEST[1]+Math.sin(an)*v*.5*Math.min(e,.45)+90*e*e*(.5+rr)];rot=rot0+e*5;al=1-pg(e,1.1,1.8)}
      if(al<=0)continue;c.save();c.globalAlpha=al;c.translate(p[0],p[1]);c.rotate(rot);c.fillStyle=B3.PET[i%3];c.beginPath();c.ellipse(0,0,s,s*.55,0,0,TAU);c.fill();const a=u2<CF.lift[0]?am:1-pg(u2,CF.hit+.2,CF.hit+.9);if(a>0){c.strokeStyle='rgba(255,214,120,'+a+')';c.lineWidth=1.4;c.stroke()}c.restore()}
    if(d>=0&&d<1.1){const k=d<.16?ez(d/.16):1,f=1-pg(d,.55,1.1);flowerA(c,CHEST[0],CHEST[1],50*k*(1+.15*pg(d,.55,1.1)),d*.6,f)}
    shards(c,CHEST[0],CHEST[1],d,14,['#1e2116','#3a3a26',B3.AMB[2]],260,47)}})}};
/* ---------- cerf 4 · Brame de la forêt : « Le brame rendu » (les feuilles des rafales repartent d'un bloc, en rafale d'ambre, dans sa gueule) ---------- */
CTR.rafale={Q:CTB.rafale,hits:()=>[[CTB.rafale.hit,[MOUTH[0]+20,MOUTH[1]-10],1]],fn:(u,T)=>{const BM=CTB.rafale,r=rnd(53),N=64,d=u-BM.hit,hit=bump(d,0,.08,1),front=lerp(SHIELD[0]+20,MOUTH[0]+10,ez(pg(u,...BM.go)));
  sceneC(T,{head:-.34*hit,neck:-.2*hit,bx:28*hit,ear:hit,eyes:1-.85*hit,jaw:.8*hit},{over:(c,L)=>{spark3(c,L,[SHIELD[0]+10,SHIELD[1]],u-CA3);const am=pg(u,CA3+.12,.5);
    for(let i=0;i<N;i++){const x0=SHIELD[0]-30+r()*60,y0=GYW-6-r()*70*r(),s=7+r()*5,col=LEAF[i%4],lane=r(),dl=r()*.1,rr=r(),u2=u-dl;let p,rot=r()*6,al=1;
      if(u2<BM.suck[0])p=[x0,y0];
      else if(u2<BM.go[0]){const q=ez(pg(u2,...BM.suck));p=[lerp(x0,SHIELD[0]+40+Math.sin(u2*12+i)*16,q),lerp(y0,MOUTH[1]+60+(lane-.5)*90,q)];rot+=u2*9}
      else if(u2<BM.hit){const x=front-lane*120;p=[Math.max(SHIELD[0]+20,x),lerp(MOUTH[1]+60,MOUTH[1],ez(pg(u2,...BM.go)))+(lane-.5)*lerp(90,50,pg(u2,...BM.go))+Math.sin(u2*20+i)*4];rot=u2*14+i}
      else{const e=u2-BM.hit;p=[MOUTH[0]+40+e*(500+rr*300),MOUTH[1]+(lane-.5)*60-e*(120+rr*160)+Math.sin(e*8+i)*10];rot=e*12+i;al=1-pg(e,.5,1.1)}
      if(al<=0)continue;c.save();c.globalAlpha=al;leafA(c,p[0],p[1],s,rot,col,u2<BM.suck[0]?am:1-pg(u2,BM.hit+.2,BM.hit+.7));c.restore()}
    /* traits de vent : courts, ambrés, devant la bande */
    if(u>BM.go[0]&&u<BM.hit+.15){const f=1-pg(u,BM.hit,BM.hit+.15);for(let k=0;k<5;k++){const y=MOUTH[1]+20+(k-2)*22,x=front-20-k*14;amber(c,[[x-60,y+4],[x,y]],2,.7*f)}}
    pop3(c,MOUTH[0]+20,MOUTH[1]-10,d,60);
    /* la mousse arrachée de la ramure */
    if(d>0&&d<1.2){const r2=rnd(9);for(let i=0;i<10;i++){const p0=ANTP[i%ANTP.length],e=d-r2()*.15;if(e<0)continue;c.fillStyle=i%2?'#3d5630':'#2b3f24';c.save();c.globalAlpha=Math.max(0,1-pg(e,.6,1.1));c.translate(p0[0]+e*(260+r2()*200),p0[1]+20-e*60+e*e*140);c.rotate(e*8);c.fillRect(-5,-1.5,10,3);c.restore()}}}})}};
/* temps du contre d'un sort simple, en secondes depuis son départ (40-p3-logic.js) : hit = le coup porté (1 PV), dur = jusqu'à la suite */
function ctrTime(kind){const K=CTR[kind];if(!K)return null;const h=(K.hit?K.hit():K.Q.hit),Z=K.Q===CTA[kind]?CTA:CTB;return{hit:h-Z.off,dur:h-Z.off+Z.tail}}
/* le calque du contre en cours (sorts simples seulement : rages et ultime sont dans leur scène) ; u = temps de la planche */
function ctrLayer(t){const g=GS(),cf=g.cfx;if(!cf||cf.ser.rage||cf.ser.fin)return null;const K=CTR[cf.kind];if(!K)return null;
  const Z=K.Q===CTA[cf.kind]?CTA:CTB,u=t-cf.t0+Z.off;if(u<0||u>K.Q.d)return null;
  RAGESC=false;LY=null;CAV=999;THS=[];K.fn(u,t);if(!LY)return null;LY.F.vxs=[];LY.F.imp={u,hits:K.hits()};return LY}
function draw(c,t){const g=GS(),F=Fs(t),cu=F.reduce((m,f)=>f.cu!=null&&(m==null||Math.abs(f.cu)<Math.abs(m))?f.cu:m,null),big=F.some(f=>f.big);
  const IM=F.filter(f=>f.imp),imp=(fn)=>IM.reduce((m,f)=>m+f.imp.hits.reduce((a,[h,,k])=>a+fn(f.imp.u-h,k),0),0);   /* coup porté des contres simples (LB.impact) */
  const sh=F.reduce((m,f)=>Math.max(m,f.shake||0),0)+imp(LB.impact.shake),mute=F.some(f=>f.mute)||!!(g.wd&&g.wd.ant),cam=F.find(f=>f.cam);
  c.save();if(sh)c.translate(Math.sin(t*83)*sh,Math.cos(t*71)*sh*.6);
  BRANCH.set({k:'sol'});decor(c,W,H,t,{noCortege:true,noSonneur:mute,branch:BRANCH.back});BRANCH.ground(c);   /* la branche maîtresse cassée en phase II : moignon sur l'arbre, couchée à son pied, derrière le boss */
  for(const f of F)if(f.glas!=null)glas(c,f.glas);
  const stK=F.reduce((m,f)=>Math.max(m,f.storm||0,f.cu!=null?cStorm(f.cu)*(f.big?1:.9):0),0);if(stK>0)storm(c,t,stK);
  CH.brokenTine(c,TINE[0],TINE[1],.12,1);
  /* la souche fendue, sa couronne et ses éclats s'enfoncent dans la brume au début de la partie 2 (SP.p3b.sink), puis ne sont plus derrière le cerf */
  const sk=(g.part||1)===2?(g.p2T==null?1:sm(pg(t-g.p2T,SP.p3b.sink[0],SP.p3b.sink[1]))):0;
  if(sk<1){const pc=F.some(f=>f.piece||f.shell),sh_=F.find(f=>f.shell),db=F.find(f=>f.debris);if(pc||db){c.save();if(sk>0){c.beginPath();c.rect(-60,-60,W+120,STY+66);c.clip();c.globalAlpha=1-sk;c.translate(0,160*sk)}
    if(pc)B3.stumpPiece(c,PIECE[0],PIECE[1]);if(sh_)drawStump(c,stumpPose({t,split:1,noAnt:true,fog:1}));if(db)chunks(c,DEBRIS,db.debris);c.restore()}}
  for(const f of F)if(f.under){VXS=f.vxs||[];f.under(c)}
  /* perspective : tout ce qui est au niveau du Veilleur (y 432) est derrière les bras de la souche, posés au sol à y 474 : en forme I, Porteurs, racines et champignons passent derrière le bras (retour de Kevin, 8 déc.) */
  const bf=F.filter(f=>f.boss).pop(),behind=(g.part||1)!==2;
  if(behind)for(const f of F)if(f.mid){VXS=f.vxs||[];f.mid(c)}
  if(bf)bf.boss(c);
  if(!behind)for(const f of F)if(f.mid){VXS=f.vxs||[];f.mid(c)}
  const L=drawHero(t);
  for(const f of F)if(f.over){VXS=f.vxs||[];f.over(c,L)}   /* chaque scène dessine avec ses propres tenues (vortex) */
  for(const f of IM)f.imp.hits.forEach(([h,p,k],j)=>LB.impact.draw(c,f.imp.u-h,p,k,j));
  const rg=F.reduce((m,f)=>Math.max(m,f.rage||0),0);tint(c,rg);
  const strb=F.reduce((m,f)=>m+(f.cu!=null?cStrobe(f.cu,f.big):0),0);if(strb>0){c.fillStyle='rgba(222,230,255,'+Math.min(.7,strb)+')';c.fillRect(-60,-60,W+120,H+120)}
  const fl=imp(LB.impact.flash);if(fl>0){c.fillStyle='rgba(255,240,205,'+Math.min(LB.impact.T.flashMax,fl)+')';c.fillRect(-60,-60,W+120,H+120)}
  c.restore()}
/* par-dessus la caméra : fondu au noir, bandes, éclat (plan final de la chute) */
function over(c,t){const F=Fs(t);for(const f of F){if(f.post)f.post(c);if(f.bars)bars(c,f.bars);if(f.flash)lift(c,f.flash)}}
const cam=t=>{const f=Fs(t).find(f=>f.cam);return f?f.cam:null};
/* secousse du sol des contres et des coups : ajoutée à celle du jeu */
return{draw,over,cam,SC,ctrTime,ctrHits:k=>{const K=CTR[k];return K?{off:(K.Q===CTA[k]?CTA:CTB).off,hits:K.hits()}:null},build:()=>B3.build(),lantern:B3.lantern}})();
