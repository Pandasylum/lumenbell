/* ================= FIN DU CHAPITRE I : plan large des Flèches, puis plan final =================
   Portage de la maquette validée par Kevin le 28/11/2026 (« Ok go », v5) : docs/decisions/da/ch1-fin.js. La mort du Colosse, avant eux : 49-p3-fin.js.
   Tout est une fonction pure du temps R.fin.t (puis de FIN.fin + R.st au plan final) : aucun état de dessin n'est gardé d'une image à l'autre. Aucun mot d'annonce.
   Le repère de la maquette (sol à 452) est décalé de DY3, comme tout le décor de la phase III. La statue est calculée UNE FOIS (bake), puis simplement posée à chaque image. */
const FINCINE=(()=>{
const {large:LARGE,fin:FIN_T}=FIN;
const KD=58;                                  /* de combien le buste descend quand le Colosse met un genou à terre (unités de pose) */
const BX3=BX+C3X,DECK3=DECK,CS=C3;     /* repère du Colosse : ses pieds, le sol, l'échelle de pose */
const ez=k3ez,cl=k3cl,lerp=k3l,choc=COLFX.choc,etoile=COLFX.etoile,glow=colGlow,TAU=K3TAU;
const rnd=k3rnd;
const rect=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
const path=(c,d,col)=>{c.fillStyle=col;c.fill(new Path2D(d))};
/* la neige et le vignettage, par-dessus tout */
const air=(c,t)=>{BEL3.neige(c,reduce?0:t);BEL3.vig(c)};

/* la statue : la dernière pose de la mort, à genoux, la main ouverte ; renvoie ses points (monde) */
function dessineCol(c){c.save();c.translate(BX3,DECK3);c.scale(CS,CS);const o=K3_DOS;
 const rig=COLOSSE.draw(c,{lean:-.17,drop:KD,sx:1,dF:0,dN:0,off:[-32,94],nn:[-50,-4],plie:0,tete:.85,jaw:0,flash:0,fissure:.2,rage:0,eteint:.55,t:reduce?0:10.2,brise:true,enclume:true,warm:.05,kneel:1,kdk:KD,out:1,sansMarteau:true,
  ham:{P:o.P,a:o.a,g:o.g,wN:0,wF:0,s:1,r:1},tip:[o.tx,o.ty],sag:20});
 c.restore();return{loin:[BX3+rig.fa.W[0]*CS,DECK3+rig.fa.W[1]*CS]}}
/* l'anneau du Veilleur à la main de pierre : le nom effacé n'est plus que quelques entailles */
function anneau(c,p){c.save();c.translate(p[0]-4,p[1]+4);c.lineWidth=9;c.strokeStyle='#0d0718';c.beginPath();c.ellipse(0,0,19,12,-.2,0,TAU);c.stroke();c.lineWidth=5;c.strokeStyle='#b7a6bc';c.stroke();c.lineWidth=1.6;c.strokeStyle='#fff0c8';c.beginPath();c.ellipse(0,0,19,12,-.2,3.4,5.6);c.stroke();
 c.strokeStyle='#3a2a44';c.lineWidth=1.2;for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(i*4,9);c.lineTo(i*4+2,13);c.stroke()}
 glow(c,0,0,46,'255,226,150',.45);c.restore()}
/* ---- plan 2 : plan large, les Flèches répondent une à une ; au large, le Phare Noyé reste éteint ---- */
/* fenêtres des tours du décor (DK.T.p3.tours) : grises tant que la tour n'a pas répondu, dorées ensuite ; x, y du milieu de la baie, échelle. La lueur s'y pose, jamais à la pointe */
const FENETRES=DK.T.p3.tours.map(([x,k])=>({x,k,y:DK.T.p3.toursY+6-110.2*k})),BAIE=new Path2D('M-8.5 12.8V-3.3Q-8.5 -12.8 0 -12.8Q8.5 -12.8 8.5 -3.3V12.8Z');
function phareNoye(c){path(c,'M716 452L727 316H749L760 452Z','#141026');path(c,'M723 316h30v-7h-30Z','#141026');path(c,'M728 309v-20h20v20Z','#141026');path(c,'M724 289L738 270L752 289Z','#141026');rect(c,733,294,10,11,'#5c6074');rect(c,746,318,2,130,'rgba(200,190,240,.35)')}
function large(c,t){const u=t-LARGE;c.save();const z=1.06-.06*ez(u/3.8);c.translate(480,300+DY3);c.scale(z,z);c.translate(-480,-300-DY3);
 BEL3.plans(c,reduce?0:t,()=>{
 /* le Phare Noyé : silhouette éteinte, vitre grise, le pied dans les nuages */
  c.save();c.translate(0,DY3);phareNoye(c);c.restore()});
 FENETRES.forEach(({x,y,k},i)=>{const a=ez((u-FIN.spires[0]-i*FIN.spires[1])/.4);if(a<=0)return;const w=14*k;glow(c,x,y,14+w*4,'255,214,130',.95*a);etoile(c,x,y,w*1.5*a*(1+.6*choc(u,FIN.spires[0]+i*FIN.spires[1],.35,0)),8,t,'#ffe9a8',.4);c.save();c.translate(x,y);c.scale(k,k);c.globalAlpha=a;c.fillStyle='#fff3c8';c.fill(BAIE);c.restore()});
 c.restore();air(c,t)}

/* ---- plan 3 : plan final « cinéma », de l'anneau dans la main jusqu'au grand plan, contre une lune immense ---- */
/* le sommet du Clocher de nuit (SOMMET, 78-cine-kit.js) : les mêmes pierres qu'en combat, la lune immense derrière la statue, les tours qui ont répondu ; le Phare Noyé, vitre grise, entre les piliers */
const LUNE=[628,262,212],SS=1.16,SPX=648,SOLF=452;
const NUIT1={beff:[318,100,1],
 fond(c){BEL3.pieces.ciel(c,undefined,LUNE);const X0=CK.XA,XW=CK.XB-CK.XA;
  c.save();c.translate(388,376);c.scale(.52,.52);c.translate(-738,-452);phareNoye(c);c.restore();
  c.save();c.translate(0,40);BEL3.pieces.loin(c);
  FENETRES.forEach(({x,y,k})=>{glow(c,x,y,14+56*k,'255,214,130',.8);c.save();c.translate(x,y);c.scale(k,k);c.fillStyle='#fff3c8';c.fill(BAIE);c.restore()});c.restore();
  rect(c,X0,424,XW,10,'#544a80')}};
/* la statue, calculée UNE FOIS : le Colosse de pierre, son liseré de lune, le marteau tombé et l'ombre au sol, dans un seul calque posé à chaque image */
const BK={cv:null,x:240,y:-80,w:720,h:570,main:null};LB.mem.onLost(()=>{BK.cv=null});
function bake(){
 if(BK.cv)return;
 const B=Math.min(2.25,Math.max(1.5,dpr*1.1)),W_=Math.ceil(BK.w*B),H_=Math.ceil(BK.h*B);
 const ST=document.createElement('canvas');ST.width=W_;ST.height=H_;const sx=ST.getContext('2d');
 sx.setTransform(B,0,0,B,-BK.x*B,-BK.y*B);sx.translate(SPX,SOLF);sx.scale(SS,SS);sx.translate(-BX3,-DECK3);
 const k=dessineCol(sx);
 BK.main=[SPX+(k.loin[0]-BX3)*SS,SOLF+(k.loin[1]-DECK3)*SS];
 const cv_=document.createElement('canvas');cv_.width=W_;cv_.height=H_;const b=cv_.getContext('2d');
 /* de haut en bas : la statue grise, puis (en dessous) son liseré, l'ombre au sol et le marteau tombé */
 b.setTransform(1,0,0,1,0,0);b.filter='grayscale(1) brightness(.85) contrast(1.15)';b.drawImage(ST,0,0);b.filter='none';
 b.globalCompositeOperation='source-atop';b.fillStyle='rgba(72,58,128,.3)';b.fillRect(0,0,W_,H_);   /* ombre violette du Clocher, jamais un noir pur */
 sx.setTransform(1,0,0,1,0,0);sx.globalCompositeOperation='source-in';sx.fillStyle='#e6d2f4';sx.fillRect(0,0,W_,H_);sx.globalCompositeOperation='source-over';
 b.globalCompositeOperation='destination-over';
 b.drawImage(ST,-2.6*B,-2.2*B);b.drawImage(ST,2.2*B,-1.8*B);
 b.setTransform(B,0,0,B,-BK.x*B,-BK.y*B);
 b.fillStyle='rgba(3,2,10,.7)';b.beginPath();b.ellipse(SPX,SOLF+3,190,8,0,0,TAU);b.fill();
 b.save();b.translate(424,SOLF-16);b.rotate(Math.PI+.06);b.scale(.78,.78);b.filter='brightness(.5)';COLOSSE.marteauSeul(b);b.filter='none';b.restore();
 b.globalCompositeOperation='source-over';
 ST.width=1;ST.height=1;   /* le calque de travail est rendu */
 BK.cv=cv_}
function ombre_(c,x,y){c.fillStyle='rgba(3,2,10,.65)';c.beginPath();c.ellipse(x,y+3,34,5,0,0,TAU);c.fill()}
function tableau(c,t){bake();const u=t-FIN_T,v=ez((u-.7)/4.8),z=lerp(3.6,1,v),tm=reduce?0:t;
 const MAIN=BK.main,cx_=lerp(MAIN[0],480,v),cy=lerp(MAIN[1],316,v);
 CK.scene('fin');c.save();c.translate(480,270);c.scale(z,z);c.translate(-cx_,-cy);
 NUIT1.main=MAIN;SOMMET.draw(c,tm,z,.05*Math.exp(-u*.35)*Math.sin(u*3),NUIT1);
 /* le marteau tombé, la statue (un seul calque, calculé une fois), l'anneau, le Veilleur */
 c.drawImage(BK.cv,BK.x,BK.y,BK.w,BK.h);
 anneau(c,BK.main);
 etoile(c,BK.main[0]+8,BK.main[1]-8,11*choc(t,FIN_T+1.2,.9,.4)+7*Math.max(0,Math.sin(u*1.4-5))**12,4,.2,'#fffbea',.18);
 c.save();c.translate(262,SOLF);c.scale(1.12,1.12);c.translate(-262,-SOLF);ombre_(c,262,SOLF);
 LB.drawWatcher(c,262,SOLF,'idle',t,{hand:[28,-94],sa:-1.5,sy:1,rot:0,glow:.55,L:76,anim:false,id:1,lit:true,breath:true});c.restore();
 /* braises */
 const q=rnd(41);for(let i=0;i<26;i++){const k_=(q()+tm*(.03+q()*.04))%1,x=SPX-170+q()*340+Math.sin(tm+i)*14,y=SOLF-k_*300;c.fillStyle='rgba(255,170,90,'+.7*(1-k_)+')';c.fillRect(x,y,2,2)}
 c.restore();air(c,t);
 /* format scope */
 const b=69*ez(u/1.2);rect(c,0,0,960,b,'#000');rect(c,0,540-b,960,b,'#000')}

/* l'image à l'instant t (secondes depuis le début du final) : scène, plan large, plan final, avec un fondu au noir entre les plans */
function render(c,t){c.setTransform(dpr,0,0,dpr,0,0);c.save();
 if(t<FIN_T)large(c,t);else tableau(c,t);
 const v=t<LARGE+.6?1-(t-LARGE)/.6:t<FIN_T?cl((t-FIN_T+.6)/.6):1-cl((t-FIN_T)/.8);
 if(v>0)rect(c,0,0,960,540,'rgba(4,3,12,'+v+')');c.restore()}
return {render,bake,anneau,FENETRES}})();
