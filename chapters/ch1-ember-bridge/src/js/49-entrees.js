/* ================= ENTRÉES DU COLOSSE, trois phases (planche docs/planches/c1-colosse-entrees.html, validée le 23 décembre) =================
   Dessin seul, fonction du temps t (s) ; E1, E2, E3 portent tous les instants, En_SON ce qu'on entend. Corps libre : COLOSSE.vif, pistes : 27-fins-kit.js. */
const ENTK=(()=>{const {ez,sin,cos}=DEF,PI=Math.PI;
 /* le corps vibre tant qu'il rugit */
 function tremble(p,T,t){if(t>T.cri&&t<T.finCri){const k=ez((t-T.cri)/.1)*(1-ez((t-T.finCri+.2)/.2)),w=reduce?0:sin(t*47)*1.6*k;p.te+=w*.012;p.H[0]+=w;p.N[1]+=w*1.4;p.ja+=w}return p}
 /* la gueule éclaire ; rend la force du cri */
 function lueur(c,g,T,t){if(t<=T.cri||t>=T.finCri+.2)return 0;const m=ez((t-T.cri)/.1)*(1-ez((t-T.finCri)/.2));colGlow(c,g[0],g[1],150*m,'255,150,60',.45*m);return m}
 /* le souffle du cri : cendres et étincelles partent de la gueule, jusqu'au Veilleur ; chute : elles retombent plus ou moins vite */
 function souffle(c,g,T,t,sd,cendre,chute){const a=t-T.cri;if(a<0||t>T.finCri+.5||reduce)return;const q=k3rnd(sd);
  for(let i=0;i<46;i++){const t0=q()*1.1,w=q(),e=q(),z=q(),u=(a-t0)/(.5+.35*w);if(u<=0||u>=1)continue;const an=PI+(e-.42)*1.15,d=u*(335+270*w),l=(18+34*w)*(1-u),h=1.8+(i%3?1.4:0);
   c.globalAlpha=(1-u)*.9*Math.min(1,u*6);c.fillStyle=i%3?cendre:z>.4?'#ff9a35':'#ffd98a';c.save();c.translate(g[0]+cos(an)*d,g[1]-sin(an)*d*.55+u*u*(60+70*e)*chute);c.rotate(Math.atan2(-sin(an)*.55+.2,cos(an)));
   c.beginPath();c.moveTo(-l,0);c.quadraticCurveTo(0,-h,l*.4,0);c.quadraticCurveTo(0,h,-l,0);c.fill();c.restore()}c.globalAlpha=1}
 /* la scène sort du noir ; bandes et nom du boss (LB.scene) */
 function cadreFin(c,T,t,eye,bd){if(t<T.noir){c.fillStyle='rgba(0,0,0,'+(1-ez(t/T.noir))+')';c.fillRect(-130,0,1220,540)}
  const reste=T.fin-t;LB.scene.plan(c,[1,480,270,0],Math.min(reste/LB.SCENE_T.efface,bd==null?1:bd));LB.scene.nom(c,t-T.cri,eye,CHAPTER.boss(),CHAPTER.color,reste)}
 return{tremble,lueur,souffle,cadreFin}})();
/* ===== entrée de la phase I : il vient à pas lourds en traînant sa boule derrière lui, le bras tiré derrière le torse, s'arrête devant la lumière, fait tourner la boule et l'abat sur les dalles, puis ouvre les ailes et rugit. Repère : pieds au repos, dalles à 0. ===== */
const E1={noir:.6,pas:[.85,1.5,2.14,2.78,3.4,3.94],arret:4.1,voit:4.42,arme:4.8,tourne:5.3,abat:5.62,tire:5.95,souffle:6.0,cri:6.42,finCri:7.55,garde:8.25,fin:8.5};
const ENT1=(()=>{const T=E1,{X,ez,cl,lerp,TAU,ailes,rouleau,heurt,jaillit}=DEF,{tremble,lueur,souffle,cadreFin}=ENTK,cadre=DEF.cadre,D=DECK,X0=BX+COL_V.ox,S=COL_S,Wd=q=>[X0+q[0]*S,D+q[1]*S];
 /* ---- la marche : six appuis, pied lointain puis pied proche ; un pied posé ne bouge plus, le bassin passe d'un appui à l'autre, plonge à chaque choc et remonte ---- */
 const L=[60,130,130,130,130,60],DIST=320,VOL=.44,K=[],pied={F:-56+DIST,P:66+DIST},Y0={F:-35.5,P:-25};
 let bas=DIST;K.push([0,{hx:DIST+14,hy:8,F:[pied.F,Y0.F,0],P:[pied.P,Y0.P,0]}]);
 T.pas.forEach((t,i)=>{const n=i%2?'P':'F',x0=pied[n],x1=x0-L[i],y=Y0[n],s=n==='F'?1:-1,m=t-VOL*.5;pied[n]=x1;bas-=L[i]/2;
  K.push([t-VOL,{[n]:[x0,y,0]}],[t-VOL*.72,{[n]:[x0-L[i]*.1,y-15,.42]}],[m,{[n]:[(x0+x1)/2,y-27,.1]}],[t-VOL*.16,{[n]:[x1-3,y-13,-.3]}],[t,{[n]:[x1,y,0]},'i']);
  /* bassin : il se hisse sur la jambe d'appui, tombe sur l'autre */
  K.push([m,{hx:bas+L[i]*.3+(n==='F'?10:-8),hy:-3}],[t,{hx:bas+4,hy:13},'i'],[t+.09,{hx:bas-2,hy:20},'o'],
   /* tronc et tête : le choc remonte, la tête suit en dernier */
   [m,{b:-.05+.035*s,v:-.06,a:-.07-.05*s,te:.02}],[t+.02,{b:-.07-.02*s,v:-.09,a:-.1+.03*s,te:.1}],[t+.14,{b:-.1,v:-.12,a:-.13+.05*s,te:-.12},'o'],
   [t-.08,{pl:.02,pr:-.02}],[t+.1,{pl:.2,pr:-.2},'o'],[t+.3,{pl:.05,pr:-.05}],
   /* bras : à l'opposé des jambes, lourds, en retard ; le bras lointain tire la chaîne, il reste derrière le torse */
   [t+.05,{H:[bas+(s>0?22:-98),-108+4*s]}],[t+.05,{N:[bas+(s>0?96:150),-92-10*s],no:s>0?.35:.7}],
   /* la boule racle les dalles : elle attend, puis la chaîne se tend et l'arrache d'un bond */
   [t-.2,{bt:[bas+L[i]/2+178,-36],bs:26}],[t-.04,{bt:[bas+L[i]/4+182,-50],bs:4}],[t+.12,{bt:[bas+176,-36],bs:12},'i'],
   [m,{q:[bas+152,-92,bas+196,-84,bas+262,-146]}],[t+.12,{q:[bas+150,-76,bas+200-12*s,-60,bas+272-18*s,-108]},'i'],
   [m,{wL:.3-.05*s,wR:.3+.05*s}],[t+.14,{wL:.44,wR:.44},'o'])});
 const CORPS=piste([...K,
  [0,{b:-.06,v:-.07,a:-.08,te:0,ja:3,el:1,kf:[0,0,0],kn:[92,-33,0],H:[DIST+20,-108],hg:1,ho:.4,hs:-1,N:[DIST+110,-96],ng:0,no:.5,ns:-1,hak:0,bo:1,bt:[DIST+206,-36],bs:12,bas:-20,q:[DIST+152,-80,DIST+198,-64,DIST+268,-116],pl:0,pr:0,wL:.36,wR:.36,pL:.42,pR:.42,feu:.7,foy:.5,ca:0,ra:0,rl:0,yeux:.05,clos:0,sou:1}],
  /* il s'arrête, la lumière lui arrive dans les yeux : la tête se baisse, puis se penche */
  [T.arret,{hx:4,hy:14,b:-.08,v:-.1,a:-.1,te:-.1,ja:4}],[T.voit-.06,{hx:-2,hy:12,b:-.09,v:-.1,a:-.12,te:.16,ja:2}],[T.voit+.12,{te:-.24,ja:9,b:-.1,a:-.16}],
  [T.voit,{yeux:.1,feu:.75,foy:.6}],[T.voit+.12,{yeux:1,feu:1.1,foy:.9},'o'],[T.arret+.1,{H:[8,-106],N:[120,-96],no:.5,bt:[176,-36],bs:14}],[T.voit+.1,{H:[14,-104],N:[126,-100],no:.8}],
  [T.arret+.1,{wL:.42,wR:.42,pL:.42,pR:.42,q:[152,-78,198,-62,268,-112]}],
  /* il arme : le poids part sur la jambe arrière, la boule décolle, un tour complet au-dessus de la tête */
  /* il la tire d'un coup de derrière lui : elle file au ras des dalles, derrière ses jambes, et remonte devant */
  [T.arme-.13,{H:[24,-102],bt:[176,-36],bs:10,hx:-6,hy:16}],[T.arme-.05,{H:[-30,-116],bt:[150,-44],bs:0}],[T.arme+.02,{H:[-112,-128],bt:[34,-30]}],[T.arme+.08,{H:[-138,-160],bt:[-120,-52]}],
  [T.arme,{hx:12,hy:20,b:.02,v:.04,a:.1,te:-.14,ja:10,N:[150,-120],no:.9}],
  [T.arme+.15,{H:[-126,-216],bt:[-232,-160],bs:0}],[T.arme+.25,{hx:26,hy:14,b:.08,v:.09,a:.2,te:-.16,ja:14,H:[-90,-262],bt:[-172,-276]}],[T.arme+.37,{H:[-60,-272],bt:[-30,-312]}],[T.tourne-.02,{hx:24,hy:12,b:.1,v:.1,a:.22,te:-.12,ja:18,H:[-34,-284],bt:[128,-262],bs:-8,N:[168,-150],no:1}],[T.tourne+.1,{H:[-64,-274],bt:[30,-318]}],[T.tourne+.19,{H:[-112,-262],bt:[-150,-312]}],[T.abat-.06,{H:[-168,-180]}],[T.abat-.08,{bt:[-240,-226]}],[T.abat-.035,{bt:[-262,-120]}],[T.abat,{bt:[-238,-20]}],
  [T.tourne-.12,{P:[66,-25,0],F:[-56,-35.5,0]}],[T.tourne+.08,{F:[-62,-62,.3]}],[T.abat-.04,{F:[-84,-35.5,0]},'i'],
  [T.abat,{hx:-16,hy:32,b:-.2,v:-.18,a:-.24,te:.02,ja:18,H:[-176,-104],bs:0,N:[120,-168],no:.9},'i'],[T.abat+.08,{hx:-20,hy:40,b:-.23,v:-.2,a:-.28,te:-.2,bt:[-238,-15]},'o'],[T.abat+.13,{bt:[-240,-30]}],[T.abat+.24,{bt:[-240,-20]},'i'],[T.tire,{hx:-16,hy:36,b:-.2,v:-.18,a:-.24,te:-.1,ja:8,H:[-172,-100],N:[126,-120],no:.6}],
  [T.arme+.2,{wL:.2,wR:.2,pL:.3,pR:.3,pl:.3,pr:-.1}],[T.tourne,{wL:0,wR:.05,pL:.2,pR:.2,pl:.42,pr:-.2}],[T.abat+.1,{wL:-.2,wR:-.1,pL:.3,pR:.3,pl:-.1,pr:.14},'o'],[T.tourne,{q:[160,-96,190,-80,250,-150]}],[T.abat+.12,{q:[150,-120,214,-130,262,-210]},'o'],[T.tire,{q:[150,-56,150,10,238,-26]}],
  /* il prend son souffle : tout le corps se ramasse et se dresse, les ailes se referment ; puis elles claquent et il rugit */
  [T.souffle+.26,{hx:10,hy:16,b:.05,v:.09,a:.16,te:-.2,ja:3,H:[-112,-136],N:[104,-134],no:.3,feu:.75,foy:1.2,yeux:.8,ca:.2,wL:.4,wR:.4,pL:.62,pR:.62,pl:-.05,pr:.05,bt:[-222,-20],q:[146,-60,110,4,196,-50]}],
  [T.cri-.04,{hx:14,hy:12,b:.07,v:.11,a:.2,te:-.24}],[T.cri+.1,{hx:-12,hy:26,b:-.1,v:-.1,a:-.13,te:.34,ja:20,H:[-196,-172],N:[196,-196],no:1,feu:1.75,foy:1.3,yeux:1,ca:.75,ra:.3,wL:-.52,wR:-.46,pL:0,pR:0,pl:.36,pr:-.34},'o'],
  [T.cri+.24,{q:[156,-110,214,-120,262,-216]},'o'],[T.cri+.26,{bt:[-206,-20]}],[T.cri+.5,{hx:-14,hy:28,b:-.12,v:-.11,a:-.15,te:.44,H:[-190,-164],N:[190,-184],wL:-.36,wR:-.32}],[T.cri+.8,{te:.32,b:-.1,wL:-.46,wR:-.4,q:[158,-90,206,-80,268,-166]}],[T.finCri,{hx:-10,hy:24,b:-.09,v:-.09,a:-.12,te:.3,ja:17,feu:1.5,ca:.5,ra:.15,H:[-184,-150],N:[180,-166],no:.9}],
  /* il retombe en garde : la pose exacte du combat */
  [T.finCri+.1,{F:[-84,-35.5,0]}],[T.finCri+.28,{F:[-70,-52,-.1]}],[T.finCri+.44,{F:[-56,-35.5,0]},'i'],
  [T.garde,{hx:0,hy:2,b:-.015,v:-.027,a:-.028,te:-.2,ja:0,H:[-138,-118],N:[112,-104],no:.4,bt:[-112,-20],bs:30,feu:1,foy:.8,yeux:.15,ca:0,ra:0,pl:0,pr:0,q:[150,-56,104,18,196,-26],wL:.14,wR:.14,pL:0,pR:0}]]);
 const CAM=piste([[0,1.2,664,262],[T.pas[1],1.2,660,262],[T.pas[5],1.15,592,268],[T.voit+.2,1.2,572,258],[T.arme+.22,1.04,520,266],[T.tourne+.1,1,480,270],[T.abat,1.1,508,284],[T.souffle+.2,1.09,520,272],[T.cri+.12,1.02,486,268],[T.finCri,1.05,500,268],[T.fin,1,480,270]].map(([t,z,x,y])=>[t,{z,x,y}])),SEC=[...T.pas.map((t,i)=>[t,7+i*.7,.3]),[T.abat,18,.45],[T.cri+.04,9,.9]];
 const corps=t=>G.suite?SUITE.corps(CORPS,t):CORPS(t);   /* 49-entree-suite.js : l'entrée qui suit l'intro */
 function pose(t){const p=corps(t);p.t=t;p.nAv=1;p.fDer=p.bDer=!G.suite&&t<T.arme+.065;p.brise=0;p.dosM=1;p.bl=G.bl;return tremble(p,T,t)}
 /* ---- le Veilleur : il arrive, s'arrête, lève sa lanterne vers lui, encaisse le souffle ---- */
 const GEST=piste([[0,{hx:28,hy:-94,sa:-1.5,ro:0,le:0,gl:.7,ca:.2,ve:1}],[T.voit-.3,{hx:28,hy:-94,sa:-1.5,le:0,gl:.7}],[T.voit-.04,{hx:34,hy:-108,sa:-1.25,le:.05,gl:1}],[T.arme+.2,{hx:34,hy:-108,sa:-1.25,le:.04}],[T.tourne+.1,{hx:26,hy:-92,sa:-1.55,le:-.04,ca:.3}],[T.abat+.03,{hx:26,hy:-90,sa:-1.6,le:-.05,ca:.3,ve:1}],[T.abat+.2,{hx:22,hy:-80,sa:-1.75,le:.14,ca:1.2,ve:3.6},'o'],[T.souffle+.3,{hx:28,hy:-92,sa:-1.5,le:.03,ca:.4,ve:1.4}],[T.cri+.06,{le:.03,ca:.4,ve:1.4}],[T.cri+.24,{hx:20,hy:-84,sa:-1.7,le:.2,ca:1.5,ve:5,gl:.9},'o'],[T.finCri-.1,{hx:22,hy:-86,sa:-1.66,le:.18,ca:1.4,ve:4.4}],[T.garde,{hx:LB.WATCHER_REST.hand[0],hy:LB.WATCHER_REST.hand[1],sa:LB.WATCHER_REST.sa,le:0,ca:.2,ve:1,gl:.7}]]);
 const ARR=2.5,recul=t=>-16*ez((t-T.cri-.1)/.5)*(1-ez((t-T.finCri)/.6));
 function heros(c,t){const marche=t<ARR,x=marche?-60+(PX+60)*cl(t/ARR):PX+recul(t)+(G.suite?SUITE.dx(t):0),g=GEST(t),N=LB.watcherTour(1);c.fillStyle='rgba(6,3,14,.42)';c.beginPath();c.ellipse(x,D+2,32,5,0,0,TAU);c.fill();
  const r=LB.drawWatcherTour(c,x,D,1,N,marche?'walk':'idle',t,marche?{glow:.8,lit:1,id:43}:{sy:1,rot:0,glow:g.gl,id:43,lit:true,breath:true,hand:[g.hx,g.hy],sa:g.sa,L:76,anim:{lean:g.le,cape:g.ca,capeUp:0,vent:g.ve}});return{x,l:[r.lx,r.ly]}}
 /* ---- le pont réagit : gravats qui sautent à chaque choc, givre de poussière sous le parapet ---- */
 const CHOCS=[...T.pas.map(t=>[t,1]),[T.abat,2.1]],GR=(()=>{const q=k3rnd(77);return Array.from({length:30},()=>({x:20+q()*900,y:6+q()*26,r:1.4+q()*2.6,h:.5+q(),a:q()*3,k:q()>.5}))})();
 function gravats(c,t){GR.forEach(o=>{let h=0,a=o.a;for(const [t0,f] of G.suite?CHOCS.slice(T.pas.length):CHOCS){const u=t-t0-.01*o.h;if(u<0||u>.6)continue;const v=(70+60*o.h)*Math.sqrt(f),y=v*u-420*u*u/2*1.4;if(y>h)h=y;a+=u*9*o.h}const n=o.r;c.save();c.translate(o.x,D+o.y-h);c.rotate(h>0?a:o.a);c.fillStyle=o.k?'#3a2440':'#523450';c.beginPath();c.moveTo(-n,n*.6);c.lineTo(-n*.6,-n*.7);c.lineTo(n*.5,-n*.8);c.lineTo(n,n*.5);c.closePath();c.fill();c.restore()})}
 function scene(c,t){const p=pose(t),su=G.suite;c.save();cadre(c,t,su?SUITE.cam(CAM):CAM,su?SEC.slice(T.pas.length):SEC);
  c.drawImage(pFar(),0,0,W,H);BRD.sky(reduce?0:G.time);BRD.mist(reduce?0:(G.time*.012)%1);drawEmbers(0,70,1);c.drawImage(pBridge(),0,0,W,H);
  const feu=.16+.5*ez((t-T.cri)/.1)*(1-ez((t-T.finCri)/.5));BRD.lum(reduce?0:G.time,c,p.hx*S,feu,lanSol(),PX);BRD.front(reduce?0:G.time);gravats(c,t);
  const e=(x,rx,a,ry)=>{if(a<=.01)return;c.fillStyle='rgba(8,4,22,'+a+')';c.beginPath();c.ellipse(x,D+3,rx,ry||Math.max(4,rx*.1),0,0,TAU);c.fill()};
  e(X0+p.hx*S,142,.3,13);[[p.F,-35.5],[p.P,-25]].forEach(([f,y0])=>{const w=Wd(f);e(w[0]-8,54,.55*cl(1-(y0-f[1])/45),6)});{const h=cl(1-(-20-p.bt[1])/120);e(Wd(p.bt)[0],26*h+4,.5*h)}
  p.dos=ailes(CORPS,t,{x:34,y:-238,k:.67});c.save();c.translate(X0,D);c.scale(S,S);const g=COLOSSE.vif(c,p);c.restore();
  const gu=Wd(g.gueule);
  /* pas : poussière qui roule, éclats */
  if(!su)T.pas.forEach((t0,i)=>{heurt(c,D,PAS[i],t-t0,.85+.05*i,30+i*3)});
  /* la boule racle : une traînée d'étincelles basses tant que la chaîne tire */
  if(!su)T.pas.forEach((t0,i)=>{const u=t-t0+.04;if(u>0&&u<.5&&i<5)FXN.eclats(c,Wd(CORPS(t0+.1).bt)[0]+10,D-4,u,7,['#ffc15a','#ff7a2b','#8a6074'],150,200+i,D+5)});
  heros(c,t);
  /* le tour de boule : la traînée suit la vraie course de la boule */
  if(t>T.arme+.05&&t<T.abat+.12){const v=q=>Wd(corps(q).bt),a=Math.max(T.arme,t-.13),b=Math.min(t,T.abat);if(b>a+.02)X.ruban(c,q=>v(lerp(a,b,q))[0],q=>v(lerp(a,b,q))[1],0,1,.8,t*6)}
  /* l'impact : pierre, flammes courtes, deux vagues de poussière */
  {const u=t-T.abat;if(u>0&&u<2){heurt(c,D,IMP,u,1.9,120);FXN.eclats(c,IMP,D-4,u,28,['#ffc15a','#ff7a2b','#8a6074','#5a3950'],420,83,D+8);jaillit(c,[IMP-22,D],-.7,u,84,14,60,t,D+6);jaillit(c,[IMP+26,D],.6,u-.03,70,12,70,t,D+6);if(u<.09){c.globalAlpha=1-u/.09;X.foyer(c,IMP,D-14,40,t,['#ff9a35','#ffd98a','#fff6d8']);c.globalAlpha=1}}
   if(u>0&&u<1.6){c.save();c.translate(IMP,D+3);const o=ez(u/.12),f=1-ez((u-.7)/.9);FIS.forEach(P=>{c.globalAlpha=f;X.brisure(c,P,o,3.4,'#1c1026',1);c.globalAlpha=f*(1-ez(u/1.1));X.brisure(c,P,o*.8,1.2,'#ffa85a',1)});c.restore()}}
  /* le cri */
  lueur(c,gu,T,t);
  if(t>T.cri)rouleau(c,D,X0-60*S,t-T.cri-.04,1.1,160,-1,1.3);souffle(c,gu,T,t,41,'rgba(196,140,140,.55)',1);
  drawEmbers(0,18,.9);c.restore();c.drawImage(pVig(),0,0,W,H);
  if(su)SUITE.pose(c,t);
  cadreFin(c,T,t,CARD1.eye,su?SUITE.bandes(t):1);}
 const PAS=T.pas.map((t,i)=>Wd(CORPS(t+.02)[i%2?'P':'F'])[0]-8),IMP=Wd([-238,0])[0],FIS=[[[0,0],[-34,3],[-62,-2],[-104,4]],[[0,0],[30,5],[58,1],[92,7]],[[0,0],[-14,10],[-40,15],[-58,24]],[[0,0],[18,9],[36,20],[70,24]]];
 return{render(c,t){c.setTransform(dpr,0,0,dpr,0,0);c.save();scene(c,Math.min(t,T.fin));c.restore()}}})();
/* ce qu'on entend sur le pont */
const E1_SON=[[.01,()=>{boom(1.6,.1);whoosh(1.2,.05,true)}],...[.42,.84,1.26,1.68,2.1].map(t=>[t,()=>footfall(false)]),
  ...E1.pas.map((t,i)=>[t,()=>{footfall(true);if(i%2===0)snd('chaine',.7,{rate:.8})}]),[E1.voit,()=>snd('tintement-c1',.5,{rate:1.15})],
  [E1.arme,()=>snd('chaine-arme')],[E1.tourne,()=>whoosh(.5,.08,true)],[E1.abat,()=>{snd('impact-lourd-c1',1,{rate:.8});boom(1.2,.14)}],[E1.cri,()=>{roar();boom(.8,.14)}],[E1.finCri+.44,()=>footfall(true)]];
/* ===== entrée de la phase II : il tombe du pont sur le dos, ouvre ses ailes au ras de la lave, remonte en deux battements ; le Veilleur se reçoit sur son bloc, il le trouve des yeux et rugit.
   Repère du corps comme dans FONDE : posé au sol, déplacé par rx, ry ; la surface de la lave est à y = QLAKE. ===== */
const E2={noir:.45,pierres:.2,tombe:.5,vire:1.3,ouvre:1.56,creux:1.8,bat:[2.12,2.64],pose:2.86,voit:3.1,arme:3.44,cri:3.76,finCri:4.89,garde:5.6,fin:5.85};
const ENT2=(()=>{const T=E2,{ez,cl,TAU,sin,cos,cadre,ailes,fumee}=DEF,{tremble,lueur,souffle,cadreFin}=ENTK,{gerbeL,gouttes,rides}=FONDE,X0=QB[0]+17,Y0=QB[1]+185*FD_S,S=FD_S,L=QLAKE,[B1,B2]=T.bat,RECU=T.pose-1.8;
 const CORPS=piste([
  /* le corps entier : chute, freinage au ras de la lave, deux montées */
  [0,{rx:-96,ry:-760}],[T.tombe,{rx:-96,ry:-650}],[.9,{rx:-86,ry:-390}],[T.vire,{rx:-62,ry:-130}],[T.ouvre,{rx:-34,ry:36}],[T.creux,{rx:-16,ry:92},'o'],[B1-.06,{rx:-10,ry:84}],[B1+.2,{rx:-4,ry:34},'o'],[B2-.08,{rx:0,ry:56}],[B2+.2,{rx:4,ry:-10},'o'],[T.voit,{rx:0,ry:4}],[T.arme+.16,{rx:26,ry:18}],[T.cri+.12,{rx:-30,ry:-20},'o'],[T.cri+.6,{rx:-20,ry:-4}],[T.finCri,{rx:-14,ry:-12}],[T.garde,{rx:0,ry:0}],
  /* bassin, tronc, tête : sur le dos, puis il se retourne d'un coup de reins ; l'ouverture des ailes le plie en deux */
  [0,{hx:0,hy:3,b:.7,v:.14,a:.12,te:-.1,ja:8,el:1}],[1,{b:.76,v:.16,a:.16,te:-.2,ja:13}],[T.vire,{b:.62,v:.2,a:.24,te:-.46,ja:9}],[T.ouvre,{b:.16,v:.12,a:.12,te:-.3,ja:12}],[T.ouvre+.14,{b:-.2,v:-.17,a:-.26,te:-.42,ja:19},'o'],[T.creux+.12,{b:-.16,v:-.12,a:-.18,te:-.16,ja:12}],
  [B1-.04,{b:-.12,v:-.12,a:-.18,te:-.12,ja:7}],[B1+.14,{b:.08,v:.05,a:.06,te:.3,ja:14},'o'],[B2-.08,{b:-.07,v:-.08,a:-.12,te:.08,ja:6}],[B2+.16,{b:.06,v:.05,a:.07,te:.16,ja:8},'o'],[T.pose+.06,{te:.02}],[T.voit,{b:-.02,v:-.04,a:-.08,te:-.26,ja:4}],[T.voit+.18,{b:-.06,v:-.08,a:-.14,te:-.14,ja:8}],
  [T.arme+.18,{b:.08,v:.12,a:.22,te:-.22,ja:2}],[T.cri-.03,{b:.09,v:.13,a:.24,te:-.26,ja:3}],[T.cri+.11,{b:-.12,v:-.1,a:-.14,te:.3,ja:20},'o'],[T.cri+.55,{b:-.1,v:-.1,a:-.13,te:.42,ja:20}],[T.finCri,{b:-.07,v:-.07,a:-.1,te:.28,ja:17}],[T.garde,{b:0,v:-.01,a:-.01,te:0,ja:0}],
  /* jambes : au-dessus de lui dans la chute, projetées vers le bas par le freinage, puis elles pendent et traînent */
  [0,{F:[-100,-134,.1],P:[-44,-112,.1],kf:[0,0,0],kn:[0,0,0]}],[1,{F:[-96,-142,.3],P:[-50,-128,.3]}],[T.vire,{F:[-108,-118,.2],P:[-20,-126,.1]}],[T.ouvre,{F:[-66,-92,-.2],P:[60,-84,-.3]}],[T.ouvre+.18,{F:[-36,-26,-.9],P:[92,-12,-1]},'o'],[T.creux+.2,{F:[-62,-52,-.4],P:[74,-34,-.5]}],
  [B1+.2,{F:[-86,-34,-.8],P:[54,-20,-.9]},'o'],[B2-.1,{F:[-60,-56,-.3],P:[80,-44,-.4]}],[B2+.22,{F:[-82,-42,-.7],P:[62,-28,-.8]},'o'],[T.voit+.1,{F:[-68,-54,-.4],P:[78,-40,-.5]}],[T.arme+.2,{F:[-52,-68,-.2],P:[92,-60,-.3]}],[T.cri+.18,{F:[-98,-46,-.7],P:[52,-28,-.8]},'o'],[T.cri+.7,{F:[-80,-54,-.5],P:[70,-40,-.6]}],[T.garde,{F:[-69,-51,-.42],P:[77,-40,-.55]}],
  /* main lointaine */
  [0,{H:[-92,-290],hg:0,ho:.9,hs:-1}],[1,{H:[-112,-276],ho:1}],[T.vire,{H:[-70,-300],ho:1}],[T.ouvre,{H:[-150,-236],ho:1}],[T.ouvre+.16,{H:[-196,-150],ho:1},'o'],[T.creux+.14,{H:[-184,-196],ho:1}],[B1+.12,{H:[-150,-122],ho:.7},'o'],[B2-.06,{H:[-178,-178],ho:.9}],[B2+.14,{H:[-146,-112],ho:.6},'o'],[T.voit+.16,{H:[-142,-128],ho:.7}],[T.arme+.2,{H:[-108,-152],ho:.2}],[T.cri+.12,{H:[-198,-196],ho:1},'o'],[T.cri+.6,{H:[-190,-180],ho:1}],[T.finCri,{H:[-184,-168],ho:.9}],[T.garde,{H:[-133,-114],ho:.6}],
  /* main proche */
  [0,{N:[96,-322],ng:0,no:.9,ns:-1}],[1,{N:[116,-308],no:1}],[T.vire,{N:[66,-300],no:.8}],[T.ouvre,{N:[150,-250],no:1}],[T.ouvre+.16,{N:[192,-168],no:1},'o'],[T.creux+.14,{N:[182,-206],no:1}],[B1+.12,{N:[146,-112],no:.7},'o'],[B2-.06,{N:[172,-168],no:.9}],[B2+.14,{N:[140,-104],no:.6},'o'],[T.voit+.16,{N:[136,-112],no:.7}],[T.arme+.2,{N:[106,-142],no:.2}],[T.cri+.12,{N:[196,-206],no:1},'o'],[T.cri+.6,{N:[190,-190],no:1}],[T.finCri,{N:[180,-172],no:.9}],[T.garde,{N:[118,-99],no:.6}],
  /* ailes : claquées contre lui par le vent, puis grandes ouvertes ; deux vrais battements */
  [0,{wL:-.5,wR:-.5,pL:.72,pR:.72}],[1,{wL:-.72,wR:-.7,pL:.8,pR:.8}],[T.ouvre-.05,{wL:-.4,wR:-.4,pL:.75,pR:.75}],[T.ouvre+.08,{wL:-.3,wR:-.3,pL:-.02,pR:-.02},'o'],[T.creux,{wL:-.62,wR:-.6}],[B1-.12,{wL:-.72,wR:-.7}],[B1+.12,{wL:.52,wR:.5},'i'],[B2-.12,{wL:-.56,wR:-.54,pL:0,pR:0}],[B2+.12,{wL:.44,wR:.42},'i'],[T.voit,{wL:-.12,wR:-.12}],[T.voit+.24,{wL:.16,wR:.16}],[T.arme+.24,{wL:.46,wR:.46,pL:.34,pR:.34}],[T.cri+.12,{wL:-.5,wR:-.46,pL:-.02,pR:-.02},'o'],[T.cri+.36,{wL:-.3,wR:-.28}],[T.cri+.6,{wL:-.42,wR:-.4}],[T.cri+.86,{wL:-.24,wR:-.22}],[T.finCri,{wL:-.3,wR:-.3}],[T.garde,{wL:.17,wR:.17,pL:0,pR:0}],
  [0,{pl:.4,pr:-.4}],[T.ouvre+.12,{pl:-.1,pr:.14},'o'],[B1,{pl:.3,pr:-.28}],[B1+.2,{pl:.02,pr:0},'o'],[B2,{pl:.2,pr:-.2}],[T.voit,{pl:.05,pr:-.05}],[T.arme+.2,{pl:-.06,pr:.08}],[T.cri+.12,{pl:.36,pr:-.34},'o'],[T.finCri,{pl:.26,pr:-.24}],[T.garde,{pl:0,pr:0}],
  [0,{q:[60,-170,40,-250,60,-330]}],[1,{q:[64,-168,60,-246,90,-320]}],[T.ouvre,{q:[80,-140,120,-190,170,-240]}],[T.ouvre+.24,{q:[70,-20,86,50,70,120]},'o'],[B1,{q:[96,-70,160,-10,220,-50]}],[B1+.26,{q:[74,-16,106,46,130,96]},'o'],[B2,{q:[94,-60,156,4,212,-30]}],[B2+.26,{q:[80,-26,120,36,160,70]},'o'],[T.voit+.2,{q:[92,-60,154,8,208,-26]}],[T.arme+.2,{q:[86,-40,130,30,190,20]}],[T.cri+.22,{q:[110,-104,186,-110,236,-190]},'o'],[T.finCri,{q:[104,-84,176,-60,226,-120]}],[T.garde,{q:[90,-60,150,11,202,-20]}],
  /* feu : soufflé par la chute, il reprend avec les ailes */
  [0,{feu:.5,foy:.7,ca:.1,ra:0,rl:0,yeux:.3,clos:0,sou:1}],[T.ouvre,{feu:.6}],[T.ouvre+.2,{feu:1.5,foy:1.1,yeux:.7,ca:.4}],[T.pose,{feu:1.05,foy:.8,yeux:.2,ca:.1}],[T.voit+.12,{yeux:1,feu:1.2},'o'],[T.arme+.2,{feu:.75,foy:1.2,yeux:.8}],[T.cri+.1,{feu:1.75,foy:1.3,yeux:1,ca:.75,ra:.3},'o'],[T.finCri,{feu:1.5,ca:.5,ra:.15}],[T.garde,{feu:1,foy:.8,yeux:.15,ca:0,ra:0}]]);
 const CAM=piste([[0,{z:1.14,x:590,y:240}],[T.tombe,{z:1.14,x:594,y:240}],[T.ouvre,{z:1.12,x:590,y:290}],[T.creux,{z:1.14,x:580,y:300}],[T.pose-.2,{z:1.07,x:500,y:278}],[T.voit+.2,{z:1.05,x:500,y:272}],[T.arme+.2,{z:1.08,x:530,y:270}],[T.cri+.14,{z:1.01,x:484,y:270}],[T.finCri,{z:1.04,x:496,y:270}],[T.fin,{z:1,x:480,y:270}]]),SEC=[[T.ouvre+.03,13,.4],[T.creux,8,.3],[T.pose,5,.25],[T.cri+.04,10,.9]];
 const orig=t=>{const p=CORPS(t),b=reduce?0:sin(t*2)*6*ez((t-T.finCri)/.6);return[X0+p.rx*S,Y0+p.ry*S+b]};
 function pose(t){const p=CORPS(t);p.t=t;p.brise=0;p.dosM=1;p.bas=1e9;p.bl=Q.bl;return tremble(p,T,t)}
 /* le Veilleur : la réception du jeu, décalée, puis le souffle du cri */
 function heros(c,t){const h={x:QH[0],y:QH[1],rot:0},o={k:0,dx:0,dy:0,rot:0,rot2:0,sx:1,sy:1,breath:true,body:{dy:44,s:.8},aura:0,glow:.35+.5*ez((t-T.voit+.1)/.2)*(1-ez((t-T.finCri)/.5)),lanternCol:LB.watcherLanternCol(Q.pl,false)};RET.entree(h,o,t-RECU);
  const k=ez((t-T.cri-.08)/.16)*(1-ez((t-T.finCri+.05)/.55));if(k>0){const a=o.anim;h.x-=9*k;a.lean=.2*k;a.cape=(a.cape||0)+(1.2+.1*sin(t*19))*k;a.capeUp=(a.capeUp||0)+(.4+.05*sin(t*23))*k;a.vent=(a.vent||1)+3.4*k;a.q=(a.q||0)-.1*k;a.iy-=.05*k;a.lampe=(a.lampe||0)+(-.34+.08*sin(t*15))*k;a.tete=(a.tete||0)+.1*k}
  if(h.y>-90){const v=1-ez((QH[1]-h.y)/220);if(v>.02){c.fillStyle='rgba(6,3,14,'+.4*v+')';c.beginPath();c.ellipse(h.x,QH[1]+46,26*v,4,0,0,TAU);c.fill()}LB.drawWatcher(c,h.x,h.y,'idle',t,o)}
  const s=t-T.pose;if(s>0&&s<1)RET.poussEntree(t-RECU)}
 /* le tablier du pont pleut avant lui et avec lui : chaque pierre tourne, tombe dans la lave et la fait sauter */
 /* un morceau de tablier : bloc taillé, cassé d'un côté, dessus éclairé par la lune, dessous par la lave */
 const dalleT=(c,x,y,r,a,k)=>{const q=k3rnd(k+500),e=.55+.3*q(),j=()=>1+(q()-.5)*.35,P=[[-r*1.15,-r*e*j()],[r*.7*j(),-r*e],[r*1.2*j(),-r*e*.2],[r*.85,r*e*j()],[-r*.3,r*e*1.15],[-r*1.1*j(),r*e*.7]];c.save();c.translate(x,y);c.rotate(a);k3poly(c,P,'#5a3950');k3poly(c,[P[0],P[1],P[2],[r*.45,-r*e*.3],[-r*.8,-r*e*.35]],cos(a)>0?'#a87b8c':'#3a2440');k3poly(c,[P[3],P[4],P[5],[-r*.75,r*e*.35],[r*.5,r*e*.45]],cos(a)>0?'#a5502f':'#7a5068');c.strokeStyle='#2a1630';c.lineWidth=1.3;c.beginPath();c.moveTo(-r*.2,-r*e*.32);c.lineTo(-r*.05,r*e*.1);c.lineTo(-r*.3,r*e*.42);c.stroke();c.restore()};
 const PI2=(()=>{const q=k3rnd(19);return Array.from({length:13},(_,i)=>({t:T.pierres+i*.085+q()*.05,x:[560,700,640,820,600,760,690,540,790,650,850,610,730][i]+q()*20,r:7+q()*13,a:q()*6,w:(q()-.5)*9,k:i}))})();
 const chute=(o,t)=>{const u=t-o.t;return-40+90*u+760*u*u},DUREE=(()=>{let u=0;while(-40+90*u+760*u*u<L)u+=.005;return u})();
 function pierres(c,t){for(const o of PI2){const u=t-o.t;if(u<0||u>=DUREE)continue;const y=chute(o,t),r=o.r;for(let j=1;j<4;j++){c.globalAlpha=.2/j;c.fillStyle='#c9a2a0';FXN.fuseau(c,o.x-r*.4+j*r*.2,y-r*1.4,o.x-r*.4+j*r*.2,y-r*(3+j*1.6),r*.16,'#8c6679')}c.globalAlpha=1;dalleT(c,o.x,y,r,o.a+o.w*u,o.k)}}
 const plouf=(c,t)=>{PI2.forEach((o,i)=>{const u=t-o.t-DUREE;if(u<=0||u>1.4)return;gerbeL(c,o.x,L+7,u/.5,o.r*1.5,o.r*3.2,20+i,t);rides(c,o.x,u,.18+o.r*.012);gouttes(c,o.x,L-4,u,5,170+o.r*7,300+i)})};
 function scene(c,t){const p=pose(t),O=orig(t);Q.bx=QB[0];Q.by=QB[1];Q.hx=QH[0];Q.hy=QH[1];const Wd=q=>[O[0]+q[0]*S,O[1]+q[1]*S];
  c.save();cadre(c,t,CAM,SEC);fdRec();FDN.back();
  /* sa lueur sur la lave : il la voit venir, elle le voit venir */
  {const k=cl((p.ry+500)/560)*(1-ez((t-T.voit)/.6));if(k>0)colGlow(c,O[0],L,240,'255,150,70',.32*k)}
  pierres(c,t);
  /* l'air le brûle dans la chute : filets de feu et de cendre arrachés vers le haut */
  if(t>T.tombe&&t<T.creux){const v=ez((t-T.tombe)/.2)*(1-ez((t-T.ouvre-.02)/.18)),q=k3rnd(88);for(let i=0;i<16;i++){const x=O[0]-120+q()*230,l=(70+130*q())*v,o=(t*(3+q()*2)+q())%1,y=O[1]-250*S-60-o*170;if(l>8)FXN.fuseau(c,x,y,x+4,y-l,(2.6+2*q())*(1-o),i%3?'#ff9a35':'#ffe0a0')}}
  p.dos=ailes(CORPS,t,{x:46,y:-262,k:1.1});c.save();c.translate(O[0],O[1]);c.scale(S,S);const g=COLOSSE.vif(c,p);c.restore();
  const co=Wd(g.coeur),gu=Wd(g.gueule);
  FDN.dessus();
  plouf(c,t);
  /* ses ailes claquent au ras de la lave : elle se creuse, se dresse de part et d'autre, et chaque battement la fouette encore */
  {const u=t-T.ouvre-.05;if(u>0){gerbeL(c,O[0],L+7,u/.95,215,130,31,t,.85);gerbeL(c,O[0],L+11,(u-.09)/.95,255,66,32,t,.7);gouttes(c,O[0]-150,L-24,u,14,400,331);gouttes(c,O[0]+150,L-24,u,14,400,332);rides(c,O[0],u,1.25)}
   T.bat.forEach((b,i)=>{const v=t-b-.1;if(v<=0)return;gerbeL(c,O[0],L+8,v/.62,190-i*20,58-i*22,34+i,t,.7);rides(c,O[0],v,1.1-i*.2);gouttes(c,O[0],L-8,v,9-i*3,280-i*50,340+i)})}
  if(t>T.creux&&t<T.arme)[0,1,2].forEach(i=>fumee(c,co[0]-34+i*30,co[1]-20-i%2*24,t-T.creux-i*.14,4,250+i));
  heros(c,t);
  {const m=lueur(c,gu,T,t);if(m>0)rides(c,O[0],(t-T.cri)%.62+.1,.9*m)}
  souffle(c,gu,T,t,43,'rgba(206,140,130,.55)',.7);drawPfx();c.restore();c.drawImage(pVig(),0,0,W,H);
  cadreFin(c,T,t,LORE[2].eye);}
 return{render(c,t){c.setTransform(dpr,0,0,dpr,0,0);c.save();scene(c,Math.min(t,T.fin));c.restore()}}})();
/* ce qu'on entend à la Fonderie */
const E2_SON=[[.02,()=>whoosh(1.2,.06,false)],[.62,()=>snd('chute-bloc',.6,{rate:.8})],[E2.vire,()=>whoosh(.4,.08,true)],[E2.ouvre,()=>{snd('ailes',1,{rate:.7});snd('grondement-c1',.8)}],
  ...E2.bat.map(t=>[t-.06,()=>snd('ailes',.8,{rate:.8})]),[E2.pose,()=>footfall(false)],[E2.cri,()=>{roar();snd('ailes',.8,{rate:.75})}]];
/* ===== entrée de la phase III : sa silhouette passe devant la lune, son ombre grandit sur la neige, il s'écrase genou et poing au sol ; le choc fait sonner la cloche ; il relève la tête, se redresse et rugit.
   Repère : pieds au repos, dalles à 0 ; ry : hauteur du corps entier. ===== */
const E3={noir:.45,vol:[.12,1.5],ombre:1.12,voitH:1.12,choc:1.98,queue:2.3,tete:2.72,voit:2.94,pousse:3.12,pied:3.46,dresse:3.66,cri:4.1,finCri:5.2,garde:5.86,fin:6.1};
const ENT3=(()=>{const T=E3,{X,ez,cl,lerp,choc,TAU,sin,cos,cadre,ailes}=DEF,{tremble,lueur,souffle,cadreFin}=ENTK,D=DECK,X0=BX+C3X,S=C3,PI=Math.PI,NEI=['#5a5688','#8f8abb'],PIER=['#8d90bc','#5d6092','#3c3a68','#d5dcf6'],Wd=q=>[X0+q[0]*S,D+q[1]*S];
 const rouleau=(c,x,u,k,sd,sens,du)=>DEF.rouleau(c,D,x,u,k,sd,sens,du,NEI);
 function heurt(c,x,u,k,sd,sens){if(u<0||u>2)return;k3pas(c,x,u,Math.min(1.35,1.1*k),sd);rouleau(c,x,u,k,sd,sens);if(k>1.5)rouleau(c,x,u-.09,k*1.25,sd+5,sens,1.5)}
 const CORPS=piste([
  /* la chute : ramassé, un poing armé, puis le genou et le poing frappent ensemble ; le corps s'écrase dessus et remonte un peu */
  [0,{hx:0,hy:30,b:-.12,v:-.1,a:-.14,te:.1,ja:10,el:1}],[T.choc-.1,{hx:4,hy:26,b:-.16,v:-.12,a:-.16,te:.16,ja:14}],[T.choc,{hx:0,hy:58,b:-.16,v:-.14,a:-.14,te:.12,ja:12},'i'],[T.choc+.1,{hx:-6,hy:76,b:-.27,v:-.2,a:-.24,te:-.2,ja:4},'o'],[T.choc+.34,{hx:-2,hy:66,b:-.2,v:-.16,a:-.18,te:-.24,ja:3}],[T.tete-.14,{hx:-3,hy:69,b:-.22,v:-.18,a:-.2,te:-.3,ja:2}],
  /* la tête d'abord, les yeux s'allument ; il pousse sur le poing, pose le pied, déplie le dos */
  [T.voit,{hx:-4,hy:66,b:-.19,v:-.15,a:-.14,te:.14,ja:6}],[T.pousse,{hx:-10,hy:70,b:-.23,v:-.18,a:-.18,te:.12,ja:8}],[T.pied-.12,{hx:-8,hy:40,b:-.18,v:-.15,a:-.13,te:.04,ja:5}],[T.pied+.05,{hx:4,hy:34,b:-.14,v:-.14,a:-.14,te:.02,ja:6}],[T.dresse+.1,{hx:8,hy:8,b:.03,v:.05,a:.08,te:-.14,ja:2}],
  [T.cri-.05,{hx:14,hy:12,b:.08,v:.12,a:.22,te:-.24,ja:3}],[T.cri+.11,{hx:-14,hy:28,b:-.11,v:-.1,a:-.14,te:.34,ja:20},'o'],[T.cri+.5,{hx:-15,hy:29,b:-.12,v:-.11,a:-.15,te:.46,ja:20}],[T.cri+.8,{te:.34,b:-.1}],[T.finCri,{hx:-10,hy:24,b:-.09,v:-.09,a:-.12,te:.3,ja:17}],[T.garde,{hx:0,hy:2,b:0,v:-.01,a:-.01,te:0,ja:0}],
  /* pieds, genou : posés, ils ne glissent pas */
  [0,{F:[-70,-56,-.4],P:[70,-60,-.7],kf:[0,0,0],kn:[50,-33,0]}],[T.choc-.08,{F:[-84,-48,-.2],P:[88,-54,-.9],kn:[50,-33,0]}],[T.choc,{F:[-88,-35.5,0],P:[92,-44,-1.02],kn:[50,-33,1]},'i'],[T.pied-.3,{P:[92,-44,-1.02],kn:[50,-33,1]}],[T.pied-.12,{P:[84,-56,-.4],kn:[60,-60,.3]}],[T.pied,{P:[66,-25,0],kn:[70,-80,0]},'i'],
  [T.finCri+.12,{F:[-88,-35.5,0]}],[T.finCri+.28,{F:[-72,-52,-.1]}],[T.finCri+.44,{F:[-56,-35.5,0]},'i'],
  /* main lointaine : c'est le poing qui frappe les dalles */
  [0,{H:[-96,-250],hg:1,ho:.15,hs:-1}],[T.choc-.16,{H:[-120,-262]}],[T.choc,{H:[-158,-18]},'i'],[T.pousse,{H:[-158,-18],hg:1,ho:.15}],[T.pied-.1,{H:[-158,-22],hg:.4}],[T.pied+.08,{H:[-152,-70],hg:0,ho:.5}],[T.dresse+.16,{H:[-116,-136],ho:.2}],[T.cri+.11,{H:[-196,-176],ho:1},'o'],[T.cri+.5,{H:[-190,-166],ho:1}],[T.finCri,{H:[-182,-152],ho:.9}],[T.garde,{H:[-132,-118],ho:.6}],
  /* main proche : jetée en arrière pour l'équilibre, puis sur la cuisse */
  [0,{N:[150,-210],ng:0,no:1,ns:-1}],[T.choc-.06,{N:[172,-236],no:1}],[T.choc+.1,{N:[178,-126],no:.9},'o'],[T.choc+.4,{N:[156,-150],no:.8}],[T.tete,{N:[150,-134],no:.6}],[T.pousse,{N:[132,-96],no:.5}],[T.pied,{N:[122,-104],no:.5}],[T.dresse+.16,{N:[108,-138],no:.2}],[T.cri+.11,{N:[196,-200],no:1},'o'],[T.cri+.5,{N:[190,-186],no:1}],[T.finCri,{N:[180,-168],no:.9}],[T.garde,{N:[116,-100],no:.6}],
  [0,{pl:.2,pr:-.2}],[T.choc+.1,{pl:.42,pr:-.36},'o'],[T.choc+.5,{pl:.06,pr:-.04}],[T.pousse,{pl:.1,pr:-.06}],[T.dresse,{pl:-.05,pr:.06}],[T.cri+.11,{pl:.36,pr:-.34},'o'],[T.garde,{pl:0,pr:0}],
  /* ailes : dressées par la chute, elles claquent au sol, retombent, puis se rouvrent avec le cri */
  [0,{wL:-.7,wR:-.7,pL:.2,pR:.2}],[T.choc-.04,{wL:-.82,wR:-.8,pL:.12,pR:.12}],[T.choc+.16,{wL:.12,wR:.16,pL:.04,pR:.04},'o'],[T.choc+.5,{wL:-.16,wR:-.12,pL:.16,pR:.16}],[T.tete,{wL:.02,wR:.06,pL:.3,pR:.3}],[T.pied,{wL:.1,wR:.1,pL:.34,pR:.34}],[T.dresse+.2,{wL:.44,wR:.44,pL:.6,pR:.6}],[T.cri+.11,{wL:-.52,wR:-.46,pL:0,pR:0},'o'],[T.cri+.4,{wL:-.34,wR:-.3}],[T.cri+.72,{wL:-.46,wR:-.4}],[T.finCri,{wL:-.34,wR:-.3}],[T.garde,{wL:.14,wR:.14}],
  /* queue : en l'air derrière lui, elle retombe la dernière */
  [0,{q:[110,-130,150,-210,210,-280]}],[T.choc,{q:[130,-130,190,-190,250,-250]}],[T.queue,{q:[128,-42,150,12,250,-10]},'i'],[T.queue+.1,{q:[130,-54,154,-4,248,-34]},'o'],[T.queue+.22,{q:[128,-42,150,12,250,-10]},'i'],[T.pied,{q:[140,-52,140,12,226,-20]}],[T.dresse+.1,{q:[150,-60,120,6,196,-48]}],[T.cri+.24,{q:[156,-110,214,-120,262,-216]},'o'],[T.finCri,{q:[156,-88,204,-70,262,-150]}],[T.garde,{q:[150,-56,104,18,196,-26]}],
  /* feu : couché par la chute, étouffé par le choc, il reprend avec le regard */
  [0,{feu:1.2,foy:.9,ca:.3,ra:.1,rl:0,yeux:.6,clos:0,sou:1}],[T.choc,{feu:1.3}],[T.choc+.16,{feu:.5,ca:.7,yeux:0},'o'],[T.tete-.1,{feu:.5,ca:.2,ra:0,foy:.7,yeux:0}],[T.voit,{feu:1.1,yeux:1,foy:1},'o'],[T.dresse+.16,{feu:.8,foy:1.25,yeux:.8,ca:.2}],[T.cri+.1,{feu:1.75,foy:1.3,yeux:1,ca:.75,ra:.3},'o'],[T.finCri,{feu:1.5,ca:.5,ra:.15}],[T.garde,{feu:1,foy:.8,yeux:.2,ca:0,ra:0}]]);
 const CAM=piste([[0,{z:1.1,x:600,y:232}],[1.2,{z:1.1,x:580,y:236}],[T.choc-.1,{z:1.06,x:540,y:266}],[T.choc+.2,{z:1.12,x:556,y:290}],[T.tete,{z:1.2,x:570,y:296}],[T.voit+.2,{z:1.22,x:572,y:292}],[T.dresse,{z:1.1,x:520,y:274}],[T.cri+.12,{z:1.01,x:484,y:268}],[T.finCri,{z:1.04,x:498,y:268}],[T.fin,{z:1,x:480,y:270}]]),SEC=[[T.choc,22,.6],[T.queue,6,.22],[T.pied,8,.25],[T.cri+.04,10,.9]];
 function pose(t){const p=CORPS(t),d=Math.max(0,T.choc-t);p.rx=110*d;p.ry=-1500*d-500*d*d;p.t=t;p.brise=0;p.dosM=1;if(R.bl)p.bl=R.bl;if(p.ry<-2)p.bas=1e9;return tremble(p,T,t)}
 /* ---- la silhouette : le vrai corps, en petit, d'une seule teinte ; deux coups d'ailes devant la lune ---- */
 const VOL=piste([[0,{hx:0,hy:0,b:-.34,v:-.1,a:-.08,te:.5,ja:6,el:1,F:[-40,-22,-1],P:[60,-14,-1],kf:[0,0,0],kn:[0,0,0],H:[-150,-120],hg:0,ho:.7,hs:-1,N:[130,-110],ng:0,no:.7,ns:-1,pl:0,pr:0,q:[90,-20,130,60,190,100],feu:1.2,foy:1,ca:.5,ra:0,rl:0,yeux:1,clos:0,sou:1,pL:0,pR:0,wL:-.5,wR:-.5}],[.42,{wL:-.66,wR:-.62}],[.62,{wL:.5,wR:.46},'i'],[.96,{wL:-.6,wR:-.56}],[1.16,{wL:.5,wR:.46},'i'],[1.5,{wL:-.4,wR:-.4}]]);
 let sil=null;LB.mem.onLost(()=>sil=null);
 function silhouette(c,t){const u=(t-T.vol[0])/(T.vol[1]-T.vol[0]);if(u<=0||u>=1)return;const e=u*u*.45+u*.55,x=lerp(856,560,u)+40*sin(u*PI),y=lerp(430,-150,e)+10*choc(t,.62,.4,.08),k=lerp(.2,.42,e),w=620,h=560,r=.62*Math.min(1.6,dpr);
  sil=sil||document.createElement('canvas');const W_=Math.ceil(w*r),H_=Math.ceil(h*r);if(sil.width!==W_||sil.height!==H_){sil.width=W_;sil.height=H_}const s=sil.getContext('2d');s.setTransform(1,0,0,1,0,0);s.globalCompositeOperation='source-over';s.clearRect(0,0,W_,H_);s.setTransform(r,0,0,r,w/2*r,(h-110)*r);
  const p=VOL(t);p.t=t;p.brise=0;p.dosM=1;p.bas=1e9;p.dos=ailes(VOL,t,{x:40,y:-240,k:.95});COLOSSE.vif(s,p);s.setTransform(1,0,0,1,0,0);s.globalCompositeOperation='source-atop';s.fillStyle='rgba(24,17,56,'+lerp(.93,.7,e)+')';s.fillRect(0,0,W_,H_);
  c.save();c.beginPath();c.rect(-140,-40,1240,374);c.clip();c.translate(x,y);c.drawImage(sil,-w/2*k,-(h-110)*k,w*k,h*k);
  c.restore()}
 /* ---- le Veilleur : il suit l'ombre des yeux, se campe, encaisse le choc, puis le cri ---- */
 const RP=[...LB.WATCHER_REST.hand,LB.WATCHER_REST.sa],GEST=piste([[0,{hx:28,hy:-94,sa:-1.5,le:0,gl:.7,ca:.2,cu:0,ve:1,dx:0}],[T.voitH,{hx:28,hy:-94,sa:-1.5,le:0,gl:.7}],[T.voitH+.24,{hx:32,hy:-112,sa:-1.35,le:-.1,gl:1}],[T.choc-.12,{hx:26,hy:-96,sa:-1.55,le:-.02,dx:0}],[T.choc+.05,{le:0,ca:.4,ve:1.4,dx:0}],[T.choc+.22,{hx:18,hy:-82,sa:-1.75,le:.22,ca:1.5,cu:.35,ve:5,dx:-22},'o'],[T.choc+.62,{hx:20,hy:-84,sa:-1.7,le:.18,ca:1.2,cu:.1,ve:3.6,dx:-26}],[T.tete,{hx:28,hy:-94,sa:-1.5,le:.02,ca:.3,cu:0,ve:1.2,dx:-26}],[T.pousse,{hx:32,hy:-104,sa:-1.3,le:.04,gl:1}],[T.cri+.06,{hx:28,hy:-94,sa:-1.5,le:.04,ca:.4,ve:1.4,dx:-26}],[T.cri+.24,{hx:20,hy:-84,sa:-1.7,le:.2,ca:1.5,ve:5,dx:-34},'o'],[T.finCri-.1,{hx:22,hy:-86,sa:-1.66,le:.18,ca:1.4,ve:4.4,dx:-38}],[T.garde-.04,{hx:RP[0],hy:RP[1],sa:RP[2],le:0,gl:.7,ca:.2,ve:1,dx:0}],[T.fin,{dx:0}]]);
 const ARR=1.3;
 function heros(c,t){const N=LB.watcherTour(1),pas=t<ARR||t>T.finCri+.05&&t<T.garde-.04,g=GEST(t),x=t<ARR?lerp(-60,PX,cl(t/ARR)):PX+g.dx;c.fillStyle='rgba(3,2,10,.5)';c.beginPath();c.ellipse(x,D+4,34,5,0,0,TAU);c.fill();LB.drawWatcherTour(c,x,D,1,N,pas?'walk':'idle',t,pas?{glow:.8,lit:1,id:45}:{sy:1,rot:0,glow:g.gl,id:45,lit:true,breath:true,hand:[g.hx,g.hy],sa:g.sa,L:76,anim:{lean:g.le,cape:g.ca,capeUp:g.cu,vent:g.ve}})}
 /* neige et poudre soufflées au ras du sol, jusqu'au Veilleur */
 function rafale(c,t0,t,x0,n,sd){const u=(t-t0)/1.05;if(u<=0||u>=1||reduce)return;const q=k3rnd(sd);for(let i=0;i<n;i++){const d=q()*.35,v=cl((u-d)/(1-d)),y0=q(),w=q(),s=i%5?-1:1;if(v<=0||v>=1)continue;const e=1-Math.pow(1-v,1.8),x=x0+s*e*(340+280*w),y=D-6-y0*120*Math.sqrt(v)-w*12,a=(1-v)*.62,l=(12+22*w)*(1-v)+3;c.fillStyle=i%3?'rgba(226,224,250,'+a+')':'rgba(150,146,196,'+a+')';c.beginPath();c.ellipse(x,y,l,1.6+1.8*w,-s*.06,0,TAU);c.fill()}}
 /* la neige du sol jaillit en couronne à l'impact, puis retombe */
 function gerbeN(c,x,u){if(u<=0||u>1.5)return;const q=k3rnd(612);for(let i=0;i<90;i++){const a=-PI/2+(q()-.5)*2.5,v=220+420*q(),r=1.6+q()*4.2,f=q(),px=x+(q()-.5)*150+cos(a)*v*u*.8,py=D+4+sin(a)*v*u+430*u*u;if(py>D+20)continue;c.fillStyle=f>.82?'#5d6092':f>.3?'rgba(232,232,254,'+(1-u*.5)+')':'rgba(178,176,220,'+(1-u*.5)+')';c.beginPath();c.ellipse(px,py,r*(1-u*.3),r*(1-u*.3)*.8,a,0,TAU);c.fill()}}
 /* ce que le choc décroche du beffroi */
 function chuteNeige(c,t0,t,n,sd,k){const u0=t-t0;if(u0<0||u0>1.9)return;const q=k3rnd(sd);for(let i=0;i<n;i++){const x=300+q()*262,y0=108+q()*14,d=q()*.5,z=(1.1+q()*2.6)*k,w=q(),u=u0-d;if(u<0)continue;const y=y0+290*u*u*(.6+w*.5);if(y>D+w*22)continue;c.fillStyle=i%4?'rgba(232,230,252,.9)':'#4d4a7c';c.beginPath();c.ellipse(x+sin(u*5+i)*4,y,z,z*(i%4?1.5:.9),0,0,TAU);c.fill()}}
 const FIS=[[[0,0],[-40,4],[-74,-3],[-126,5]],[[0,0],[34,6],[66,1],[112,8]],[[0,0],[-18,11],[-48,17],[-72,27]],[[0,0],[22,10],[42,22],[84,27]],[[0,0],[-4,14],[8,26]]];
 function scene(c,t){const sv=[R.bx,R.time,R.bellAt,R.bellA];R.time=t;R.bellAt=t>T.choc?T.choc:null;R.bellA=.42;const p=pose(t),tm=reduce?0:t;c.save();cadre(c,t,CAM,SEC);R.bx=4000;BEL3.draw(c,tm);R.bx=BX;
  silhouette(c,t);
  /* l'ombre : elle vient sur la neige, se resserre et noircit jusqu'au choc */
  const O=(x,rx,a,ry)=>{if(a<=.01)return;c.fillStyle='rgba(3,2,10,'+a+')';c.beginPath();c.ellipse(x,D+4,rx,ry,0,0,TAU);c.fill()};
  if(t<T.choc){const k=ez((t-T.ombre)/(T.choc-T.ombre));O(X0+300*(1-ez((t-T.ombre)/.62)),lerp(210,132,k),.16*ez((t-T.ombre)/.2)+.5*k,lerp(20,14,k))}else{O(X0+p.hx*S,146,.42,14);[[p.F,-35.5],[p.P,-25]].forEach(([f,y0])=>O(Wd(f)[0]-8,54,.5*cl(1-(y0-f[1])/50),6));O(Wd(p.H)[0],30,.5*cl(1+(p.H[1]+18)/110),6)}
  if(t>T.choc){const u=t-T.choc,o=ez(u/.12),f=1-ez((u-2.6)/1.2);c.save();c.translate(X0-60*S,D+4);FIS.forEach(P=>{c.globalAlpha=f;X.brisure(c,P,o,3.8,'#15102e',1);c.globalAlpha=f*(1-ez(u/1.3));X.brisure(c,P,o*.8,1.3,'#ffa85a',1)});c.restore()}
  let g=null;if(t>T.choc-.36){p.dos=ailes(CORPS,t,{x:34,y:-238,k:.67});c.save();c.translate(X0+p.rx*S,D+p.ry*S);c.scale(S,S);
   /* l'air s'enflamme sous lui pendant la chute */
   g=COLOSSE.vif(c,p);c.restore();if(t<T.choc){const q=k3rnd(90),y=D+p.ry*S;for(let i=0;i<16;i++){const x=X0+p.rx*S-120+q()*240,l=80+150*q(),y1=y-210-q()*120;FXN.fuseau(c,x,y1,x+5,y1-l,2.4+2*q(),i%3?'#c9c6ee':'#ffb066')}}}
  chuteNeige(c,T.choc+.02,t,60,530,1.15);if(t>T.cri)chuteNeige(c,T.cri+.05,t,26,531,.9);
  heros(c,t);BEL3.fanal(c);
  /* le choc, la cloche qui répond */
  heurt(c,X0-150*S,t-T.choc,.8,320);heurt(c,X0+50*S,t-T.choc-.02,1.7,330);gerbeN(c,X0-40,t-T.choc);rafale(c,T.choc+.04,t,X0-120,54,61);FXN.eclats(c,X0-60,D-4,t-T.choc,28,PIER,430,331,D+8);
  {const u=t-T.choc-.12;if(u>0&&u<2){c.globalAlpha=.6;for(let i=0;i<2;i++){const v=(u-i*.32)/1.05,r=46+v*170;if(v>0&&v<1)X.onde(c,BELL[0],BELL[1]+60,r,r,v,9,K3SON,i*1.6)}c.globalAlpha=1}}
  heurt(c,X0+230*S,t-T.queue,.8,340);heurt(c,X0+66*S,t-T.pied,.9,341);heurt(c,X0-56*S,t-T.finCri-.44,.32,342);
  if(g){const gu=[X0+(p.rx+g.gueule[0])*S,D+(p.ry+g.gueule[1])*S];
   lueur(c,gu,T,t);if(t>T.cri)rouleau(c,X0-60*S,t-T.cri-.04,1.1,360,-1,1.3);souffle(c,gu,T,t,47,'rgba(214,210,246,.6)',1)}
  c.restore();BEL3.neige(c,tm);BEL3.vig(c);
  cadreFin(c,T,t,LORE[3].eye);[R.bx,R.time,R.bellAt,R.bellA]=sv}
 return{render(c,t){c.setTransform(dpr,0,0,dpr,0,0);c.save();scene(c,Math.min(t,T.fin));c.restore()}}})();
/* ce qu'on entend au Clocher */
const E3_SON=[[.02,()=>whoosh(.9,.06,true)],[.3,()=>footfall(false)],[.62,()=>{footfall(false);snd('ailes',.5,{rate:.8})}],[.94,()=>footfall(false)],[1.16,()=>snd('ailes',.4,{rate:.8})],
  [E3.choc-.42,()=>whoosh(.5,.08,true)],[E3.choc,()=>{boom(.8,.18);snd('impact-lourd-c1',1,{rate:.7});footfall(true)}],[E3.choc+.12,introBell],[E3.queue,()=>snd('coup-sourd',.5)],[E3.pied,()=>footfall(true)],
  [E3.cri,()=>{roar();boom(.8,.14)}],[E3.finCri+.44,()=>footfall(false)]];
