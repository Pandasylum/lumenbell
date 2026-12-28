/* ================= phase III · le Scribe de givre, puis le Grand Blanc =================
   Planche docs/planches/c4-p3-da.html (bouton Après). Tout le dessin de la phase vit dans P3 (fichiers 40 à 49) : ses noms courts ne sortent pas d'ici.
   P3 rend ce que la logique (49-p3-logic) et l'image (49-p3-render) utilisent : l'image d'un tour (render), la fabrique des tours (seg) et les trois passages. */
const P3=(()=>{
let TTG=0,BLT=0;   /* horloge du décor ; instant du tour ; sol */
const D=LB.da;
const TAU=Math.PI*2;
const W=960;
const H=540;
/* calques de la phase : cuve(nom, recettes) en cuit un à son premier usage ; prepare() en cuit un par appel, d'avance ; vide() rend le tout. Une recette = une fonction, ou une liste de fonctions. */
function cuve(nom,REC,uses){let C={};const Q={},un=(k,i,pas)=>{const l=C[k]||(C[k]=[]),r=[].concat(REC[k])[i];if(!r.temps)return l[i]||(l[i]=r());
  /* une grande pièce {w, h, k, temps} se peint en plusieurs fois : prepare() en fait un temps par appel, l'image les finit tous */const e=l[i]||(l[i]=LB.cacheLayer(r.w,r.h,()=>{},{k:r.k}));e.n=e.n||0;while(e.n<r.temps.length){const x=e.getContext('2d'),s=e.width/r.w;x.save();x.setTransform(s,0,0,s,0,0);r.temps[e.n++](x);x.restore();if(pas)break}return e};
  LB.mem.set('p3-'+nom,{uses:uses||['p3'],free(){for(const k in C)C[k].forEach(LB.mem.zero);C={}}});
  for(const k in REC)Object.defineProperty(Q,k,{get(){LB.mem.use('p3-'+nom);return Array.isArray(REC[k])?REC[k].map((_,i)=>un(k,i)):un(k,0)}});
  Q.prepare=sauf=>{for(const k in REC)if(!sauf||!sauf.includes(k))for(let i=0;i<[].concat(REC[k]).length;i++){const f=C[k]&&C[k][i],t=[].concat(REC[k])[i].temps;if(!f||t&&f.n<t.length){LB.mem.use('p3-'+nom);un(k,i,1);return true}}return false};
  Q.vide=()=>{for(const k in C)C[k].forEach(LB.mem.zero);C={}};return Q}
const cl=v=>v<0?0:v>1?1:v;
const ez=v=>{v=cl(v);return v*v*(3-2*v)};
const lp=(a,b,u)=>a+(b-a)*u;
const sg=(t,a,b)=>ez((t-a)/(b-a));
const rn=D.rn;
const VX=250;
const HY=410;
const GY=432;
const DRIFT=414;   /* Veilleur (x, pieds) comme au C1 ; pied du Scribe ; ligne de la neige de papier */
const VP=[480,240];
const BY=374;
const TY=46;
const BX0=96;
const BX1=864;   /* point de fuite ; pied et haut du mur du fond ; ses deux angles */
const PILE=[478,398];
const COLD=a=>'rgba(212,234,242,'+a+')';
const PAPER=['#79a5bc','#8cb7ca','#9ac4d3','#6693ad'];
const DPAPER=['#2f5473','#375f7e','#416a87','#2a4d6c'];
const INK='#0b1830';
const DEC_T={
  lustre:{x:300,len:86,a:.06,f:.55,a2:.012,f2:1.3},
  neige:{n:26,v:[16,30]},                         /* neige qui entre par la vitre brisée */
  motes:{n:22},                                   /* givre en suspens dans la lumière de la fenêtre */
  leaves:{n:3},
  drip:[[176,203,7.5,0],[640,203,9,3.1],[332,203,11,5.2]],   /* gouttes de la coursive : x, y, période, décalage */
  scroll:{every:16,x:214,y:120},                  /* un rouleau glisse de son casier et tombe */
  page:{f:.5},                                    /* registre ouvert du premier plan : la page se soulève */
  nuage:{v:5},
  sea:[[328,.5,5,.6,0],[344,.62,-8,.75,1],[362,.78,12,.9,0],[392,.95,-10,1,1],[428,1.1,14,1,0]],          /* mer de feuillets derrière l'île : y, échelle, vitesse, opacité, sprite */
  seaN:[[512,1.5,-16,1,1]],                           /* devant l'île, au premier plan */
  ruins:[[96,214,.34,.12,0],[228,150,.24,-.2,1],[356,236,.3,.08,2],[905,250,.3,-.1,0],[604,96,.2,.3,1]],  /* x, y, échelle, angle, pièce */
  stream:{n:34,v:.035}};
const PP=pts=>{const p=new Path2D();pts.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));p.closePath();return p};
const fill=(c,p,col)=>{c.fillStyle=col;c.fill(p)};
const quad=(c,pts,col)=>fill(c,PP(pts),col);
const rim=(c,pts,col,w)=>{c.strokeStyle=col;c.lineWidth=w||1.5;c.lineCap='round';c.lineJoin='round';c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()};
const fx=(x,y)=>VP[0]+(x-VP[0])*(y-VP[1])/(BY-VP[1]);   /* sol : x donné au pied du mur du fond, ramené à la hauteur y */
const sy=s=>VP[1]+(BY-VP[1])*s;   /* rangée du sol à la profondeur s (1 = mur du fond, >1 = plus près) */
const vs=(p,s)=>[VP[0]+(p[0]-VP[0])*s,VP[1]+(p[1]-VP[1])*s];   /* homothétie autour de VP : s<1 s'enfonce, s>1 s'approche */
function looseLeaves(c,t,n){const r=rn(19);for(let i=0;i<n;i++){const sp=.05+r()*.05,ph=r(),u=(t*sp+ph)%1,x=W+40-u*(W+120),y=120+r()*220+Math.sin(u*TAU*2+i)*26;leaf(c,x,y,t*(.8+r())+i,.9,PAPER[i%4],true)}}
const ISLE=[[-K4.E-10,378],[60,374],[96,380],[150,372],[210,376],[262,362],[280,376],[352,379],[414,366],[430,378],[486,382],[540,376],[566,388],[590,384],[604,400],[632,404],[650,422],[684,428],[700,446],[742,456],[730,470],[-K4.E-10,470]];
function isleShape(){return PP(ISLE)}
const S01=(t,a,d)=>cl((t-a)/d);
const AMB={l:'#fff3cf',b:'#ffc05e',d:'#d9702c'};
const LM={x:704,y:152,s:1.18};   /* lune : centre, échelle (rayon 151) */
const NUIT=a=>'rgba(5,13,34,'+a+')';
/* ombre portée : la silhouette couchée sur les dalles, à l'opposé de la source */
const OMBV=[[-24,0],[-52,14],[-42,50],[-22,84],[-15,112],[2,130],[18,120],[22,92],[24,60],[26,0]];
function ombre4(c,x,L,pts,a,dy){if(a<=.01)return;const dx=x-L[0],d=Math.max(90,HY-L[1]),l=Math.hypot(dx,d),ux=dx/l,uy=d/l,h0=-(dy||0);c.fillStyle=NUIT(a);c.beginPath();pts.forEach(([px,h],i)=>{const X=x+px+ux*(h+h0)*.95,Y=HY+3+uy*(h+h0)*.4;i?c.lineTo(X,Y):c.moveTo(X,Y)});c.closePath();c.fill()}
const BOSS_T={
  quill:{len:104,vane:[20,78,34],eye:[.22,-.24]},       /* longueur ; barbes : départ, longueur, hauteur ; œil (part de la longueur, de la hauteur) */
  vein:{n:5,v:.35},                                     /* veines d'encre du bras : grains pâles qui vont de la lanterne éteinte à la plume */
  shark:{len:440,gash:[.37,.73],rings:[[1,15,1],[.68,11,-1],[.42,8,1]],eyes:[[.062,-5,3.2],[.086,-27,4.4],[.12,-31,5.2],[.152,-25,3.6],[.137,-9,2.6],[.172,-37,2.8],[.046,-14,2.2]]}};
/* barbes de plume, base le long de x (0..L), pointe vers -y. Même tracé pour la plume et pour l'aileron. */
const VANE=[[0,0],[.1,-.34],[.24,-.66],[.4,-.9],[.52,-1],[.6,-.97],[.66,-.78],[.74,-.5],[.86,-.2],[1,0]];
const SL=BOSS_T.shark.len;
function hw(u){return u<.3?66*Math.pow(Math.sin(u/.3*Math.PI/2),.62):Math.max(3,66*Math.pow(1-(u-.3)/.66,1.35))}
function spine(u,t){return NV.spine(u,t)+(W_.td?GE3.tord(u):0)}
function spray(c,x,y,d,n,seed,v,floorY){if(d<0||d>1.4)return;const r=rn(seed);for(let i=0;i<n;i++){const a=-Math.PI/2+(r()-.5)*2.2,s=v*(.4+r()),px=x+Math.cos(a)*s*d+(r()-.5)*30,py=y+Math.sin(a)*s*d+160*d*d;
  if(py>(floorY||y)+10)continue;c.globalAlpha=1-cl((d-.9)/.5);leaf(c,px,py,r()*6+d*(r()-.5)*8,.8,PAPER[(r()*4)|0],r()<.5);c.globalAlpha=1}}
const PL_T={p1:{d:11,cyc:2.6,eye:[3.2,4.6]},
  tr:{d:14,slump:[.8,2],fly:[1.4,3],draw:[3,5],sink:[5,5.8],pale:[5.4,7.4],fin:[7.4,9.6,10.2],rift:[9.2,12.6],rise:[9.6,11.8]},
  p2:{d:13,hover:[624,206],lunge:[3.4,4.3,4.75,5.1,6.2],dive:[6.2,7.8],breach:[10.2,12.4]}};
function hero(c,T,o){o=o||{};c.fillStyle='rgba(0,0,0,.38)';c.beginPath();c.ellipse(VX,HY+1,30,5,0,0,TAU);c.fill();
  try{LB.drawWatcher(c,VX,HY,o.pose||'idle',T,{lamp:o.lamp==null?1:o.lamp,glow:o.glow,k:o.k,id:1})}catch(e){console.error(e)}}
const pal=(c,a)=>{if(a>0){c.fillStyle='rgba(3,12,40,'+a+')';c.fillRect(-240,-60,W+480,H+120)}};
/* déchirure : le monde des archives s'ouvre comme une page autour de la pile */
function rifts(u){const p=new Path2D(),k=ez(u),R=24+k*980,cx=PILE[0]-10,cy=PILE[1]-6,n=96;
  for(let j=0;j<=n;j++){const a=j/n*TAU,j2=Math.sin(j*.55+1)*.6+Math.sin(j*1.7)*.4,rr=R*(.86+.16*j2)+((j*7)%5-2)*2.2*k;const q=[cx+Math.cos(a)*rr*1.25,cy+Math.sin(a)*rr*.8];j?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1])}
  p.closePath();return p}
function riftEdge(c,u,T){const rp=rifts(u);c.strokeStyle='#22303c';c.lineWidth=10;c.lineJoin='round';c.stroke(rp);c.strokeStyle='#5f7686';c.lineWidth=4;c.stroke(rp);c.strokeStyle=COLD(.5);c.lineWidth=1.2;c.stroke(rp);
  /* lambeaux du décor : de grandes pages se détachent du bord */
  const k=ez(u),R=24+k*980,r=rn(57);for(let j=0;j<18;j++){const a=r()*TAU,d=1.02+.12*Math.sin(T*1.3+j),x=PILE[0]-10+Math.cos(a)*R*1.25*d*.9,y=PILE[1]-6+Math.sin(a)*R*.8*d*.9;if(x<-30||x>W+30||y<-30||y>H+30){r();continue}leaf(c,x,y,T*(1+r())+j,2.2+r()*1.6,DPAPER[j%4],true)}}
function murmur(c,t,a){if(a<=0)return;const r=rn(77);for(let i=0;i<46;i++){const sx=80+r()*800,sy=396+r()*40,ph=r(),u=((t*.45+ph)%1),e=ez(u);
  const x=lp(sx,PILE[0]-10,e)+Math.sin(u*9+i)*10*(1-e),y=lp(sy,PILE[1]-10,e)-Math.sin(e*Math.PI)*60;c.fillStyle='rgba(10,16,24,'+(a*.85*Math.sin(u*Math.PI))+')';c.fillRect(x,y,4,1.6);c.fillRect(x+1,y-2,1.4,4)}}
/* la plume en vol : le bec devant, elle ondule comme un poisson */
function quillFly(c,p,head,T,eye,al){quill(c,p[0],p[1],head+Math.PI+Math.sin(T*9)*.16,al==null?1:al,{eye})}
const SHEET={o:[PILE[0]-24,PILE[1]-24],a:-.12,s:.36,at:[-21,13]};   /* feuillet de la pile ; échelle et place de l'aileron dans la marge */
function sheet(c,fd,merged,tear){c.save();c.translate(SHEET.o[0],SHEET.o[1]);c.rotate(SHEET.a);quad(c,[[-22,-15],[22,-15],[22,15],[-22,15]],'#a3b6c3');c.fillStyle=COLD(.4);c.fillRect(-22,-15,44,1);
  c.fillStyle='rgba(22,32,44,.45)';for(let i=0;i<7;i++)c.fillRect(-5,-11+i*3.6,24-((i*5)%4)*2,.9);
  c.strokeStyle='rgba(22,32,44,.35)';c.lineWidth=.6;c.beginPath();c.moveTo(-7,-15);c.lineTo(-7,15);c.stroke();
  c.save();c.translate(SHEET.at[0],SHEET.at[1]);const L=104*SHEET.s*.36,Hh=122*SHEET.s*.36;
  if(merged>0){c.globalAlpha=merged;c.save();vane(c,L,Hh,{eye:merged});c.restore();c.globalAlpha=1}
  else if(fd>0){const n=Math.floor(fd*(VANE.length-1)),f=fd*(VANE.length-1)-n;c.strokeStyle=INK;c.lineWidth=.8;c.lineJoin='round';c.beginPath();VANE.slice(0,n+1).forEach((q,i)=>i?c.lineTo(q[0]*L,q[1]*Hh):c.moveTo(q[0]*L,q[1]*Hh));if(n<VANE.length-1)c.lineTo(lp(VANE[n][0],VANE[n+1][0],f)*L,lp(VANE[n][1],VANE[n+1][1],f)*Hh);else c.closePath();c.stroke()}
  c.restore();
  if(tear>0){c.strokeStyle='rgba(8,12,18,.85)';c.lineWidth=.9;c.beginPath();c.moveTo(-18,-15);c.lineTo(-16+tear*8,-2);c.lineTo(-19+tear*4,4);c.lineTo(-17,15);c.stroke()}
  c.restore()}
const sheetPt=(u)=>{const L=104*SHEET.s*.36,Hh=122*SHEET.s*.36,n=u*(VANE.length-1),m=Math.min(VANE.length-2,Math.floor(n)),f=n-m,q=[SHEET.at[0]+lp(VANE[m][0],VANE[m+1][0],f)*L,SHEET.at[1]+lp(VANE[m][1],VANE[m+1][1],f)*Hh],ca=Math.cos(SHEET.a),sa=Math.sin(SHEET.a);return[SHEET.o[0]+q[0]*ca-q[1]*sa,SHEET.o[1]+q[0]*sa+q[1]*ca]};
const FX2=LB.fx;
const GF='#c9f0f2';
const FEU3=['#d4501f','#ffb45c','#fff3cf'];
const ice=(c,x,y,a,l,w,al,amb)=>{const g=c.globalAlpha;if(al!=null)c.globalAlpha=g*cl(al);if(!amb)LB.matiere.eclat(c,'givre',4+Math.abs(Math.round(w*7+l))%4,x,y,a,l/23);else{c.save();c.translate(x,y);c.rotate(a);K4.poly(c,[[-l*.4,0],[0,-w],[l,0],[0,w]],FEU3[0]);K4.poly(c,[[-l*.3,0],[0,-w*.7],[l*.8,0],[0,w*.3]],FEU3[1]);K4.poly(c,[[-l*.1,0],[0,-w*.4],[l*.6,0]],FEU3[2]);c.restore()}c.globalAlpha=g};
const chips=(c,x,y,u,o)=>{o=o||{};const n=o.n||14,life=o.life||.8;if(u<0||u>life)return;const r=rn(o.seed||3),k=u/life;for(let i=0;i<n;i++){const a=(o.a0==null?-Math.PI:o.a0)+r()*(o.da==null?Math.PI:o.da),v=(o.v||260)*(.35+r()),s=(o.s||7)*(.5+r()),w=(r()-.5)*16,ph=r()*TAU;let px=x+Math.cos(a)*v*u,py=y+Math.sin(a)*v*u+.5*(o.g==null?900:o.g)*u*u,rot=ph+w*u;if(o.floor!=null&&py>o.floor){py=o.floor+(i%3)*2;rot=i%2?.1:-.1}if(o.amb&&i%2===0)ice(c,px,py,rot,s*1.35,s*.5,1-k*k*k,true);else LB.matiere.eclat(c,'givre',i%8,px,py,rot,s*.075*(1-k*k*k),LB.matiere.culbute(i,u,ph/TAU))}
  FX2.gerbe(c,x,y,Math.max(.001,k*.9),Math.round(n*.8),(o.v||260)*.42,o.amb?'#ffc768':'#f7fffa',o.seed||3)};
/* choc d'un contre : gerbe de lames chaudes, onde rompue, éclats de glace et braises */
let RATE=false;   /* coup manqué : pas de choc sur la garde */
const clash=(c,d,p)=>{if(RATE||d<0||d>.3)return;const v=d/.3;LB.matiere.rais(c,p[0],p[1],4+24*v,18+46*Math.sqrt(v),11,.4,8*(1-v),['#3f96bf',GF,'#fbfff6']);FX2.etoile(c,p[0],p[1],20*(1-v),6,.2,'#fbfff6',.34)};
/* le Veilleur est touché : éclats de givre, comme aux autres phases du chapitre */
const blesse=(c,d,dos)=>{if(dos)G4.bris(c,VX+22,HY-70,d,16,150,410,.7);else if(d<.25)LB.matiere.rais(c,VX+22,HY-70,4,16+44*ez(d/.1),10,.5,7*(1-d/.25),['#3f96bf','#c9f0f2','#fbfff6'])};
