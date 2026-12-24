/* ===== entrée de la phase I : il vient à pas lourds en traînant sa boule derrière lui, le bras tiré derrière le torse, s'arrête devant la lumière, fait tourner la boule et l'abat sur les dalles, puis ouvre les ailes et rugit. Repère : pieds au repos, dalles à 0. ===== */
const E1={noir:.6,pas:[.85,1.5,2.14,2.78,3.4,3.94],arret:4.1,voit:4.42,arme:4.8,tourne:5.3,abat:5.62,tire:5.95,souffle:6.0,cri:6.42,finCri:7.55,garde:8.25,fin:8.5};
const ENT1=(()=>{const T=E1,{X,ez,cl,lerp,choc,TAU,sin,cos,ailes,rouleau,heurt,jaillit,EB}=DEF,D=DECK,X0=BX+COL_V.ox,S=COL_S,Wd=q=>[X0+q[0]*S,D+q[1]*S],PI=Math.PI;
 /* ---- la marche : six appuis, pied lointain puis pied proche ; un pied posé ne bouge plus, le bassin passe d'un appui à l'autre, plonge à chaque choc et remonte ---- */
 const L=[60,130,130,130,130,60],DIST=320,VOL=.44,K=[],pied={F:-56+DIST,P:66+DIST},Y0={F:-35.5,P:-25};
 let bas=DIST;K.push([0,{hx:DIST+14,hy:8,F:[pied.F,Y0.F,0],P:[pied.P,Y0.P,0]}]);
 T.pas.forEach((t,i)=>{const n=i%2?'P':'F',x0=pied[n],x1=x0-L[i],y=Y0[n],s=n==='F'?1:-1,m=t-VOL*.5;pied[n]=x1;bas-=L[i]/2;const d=i===5;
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
 const CAM=[[0,1.2,664,262],[T.pas[1],1.2,660,262],[T.pas[5],1.15,592,268],[T.voit+.2,1.2,572,258],[T.arme+.22,1.04,520,266],[T.tourne+.1,1,480,270],[T.abat,1.1,508,284],[T.souffle+.2,1.09,520,272],[T.cri+.12,1.02,486,268],[T.finCri,1.05,500,268],[T.fin,1,480,270]];
 const cam=piste(CAM.map(([t,z,x,y])=>[t,{z,x,y}])),SEC=[...T.pas.map((t,i)=>[t,7+i*.7,.3]),[T.abat,18,.45],[T.cri+.04,9,.9]];
 function pose(t){const p=CORPS(t);p.t=t;p.nAv=1;p.fDer=p.bDer=t<T.arme+.065;p.brise=0;p.dosM=1;p.bl=G.bl;if(t>T.cri&&t<T.finCri){const k=ez((t-T.cri)/.1)*(1-ez((t-T.finCri+.2)/.2)),w=reduce?0:sin(t*47)*1.6*k;p.te+=w*.012;p.H[0]+=w;p.N[1]+=w*1.4;p.ja+=w}return p}
 /* ---- le Veilleur : il arrive, s'arrête, lève sa lanterne vers lui, encaisse le souffle ---- */
 const GEST=piste([[0,{hx:28,hy:-94,sa:-1.5,ro:0,le:0,gl:.7,ca:.2,ve:1}],[T.voit-.3,{hx:28,hy:-94,sa:-1.5,le:0,gl:.7}],[T.voit-.04,{hx:34,hy:-108,sa:-1.25,le:.05,gl:1}],[T.arme+.2,{hx:34,hy:-108,sa:-1.25,le:.04}],[T.tourne+.1,{hx:26,hy:-92,sa:-1.55,le:-.04,ca:.3}],[T.abat+.03,{hx:26,hy:-90,sa:-1.6,le:-.05,ca:.3,ve:1}],[T.abat+.2,{hx:22,hy:-80,sa:-1.75,le:.14,ca:1.2,ve:3.6},'o'],[T.souffle+.3,{hx:28,hy:-92,sa:-1.5,le:.03,ca:.4,ve:1.4}],[T.cri+.06,{le:.03,ca:.4,ve:1.4}],[T.cri+.24,{hx:20,hy:-84,sa:-1.7,le:.2,ca:1.5,ve:5,gl:.9},'o'],[T.finCri-.1,{hx:22,hy:-86,sa:-1.66,le:.18,ca:1.4,ve:4.4}],[T.garde,{hx:LB.WATCHER_REST.hand[0],hy:LB.WATCHER_REST.hand[1],sa:LB.WATCHER_REST.sa,le:0,ca:.2,ve:1,gl:.7}]]);
 const ARR=2.5,recul=t=>-16*ez((t-T.cri-.1)/.5)*(1-ez((t-T.finCri)/.6));
 function heros(c,t){const marche=t<ARR,x=marche?-60+(PX+60)*cl(t/ARR):PX+recul(t),g=GEST(t),N=LB.watcherTour(1);c.fillStyle='rgba(6,3,14,.42)';c.beginPath();c.ellipse(x,D+2,32,5,0,0,TAU);c.fill();
  const r=LB.drawWatcherTour(c,x,D,1,N,marche?'walk':'idle',t,marche?{glow:.8,lit:1,id:43}:{sy:1,rot:0,glow:g.gl,id:43,lit:true,breath:true,hand:[g.hx,g.hy],sa:g.sa,L:76,anim:{lean:g.le,cape:g.ca,capeUp:0,vent:g.ve}});return{x,l:[r.lx,r.ly]}}
 /* ---- le pont réagit : gravats qui sautent à chaque choc, givre de poussière sous le parapet ---- */
 const CHOCS=[...T.pas.map(t=>[t,1]),[T.abat,2.1]],GR=(()=>{const q=k3rnd(77);return Array.from({length:30},()=>({x:20+q()*900,y:6+q()*26,r:1.4+q()*2.6,h:.5+q(),a:q()*3,k:q()>.5}))})();
 function gravats(c,t){GR.forEach(o=>{let h=0,a=o.a;for(const [t0,f] of CHOCS){const u=t-t0-.01*o.h;if(u<0||u>.6)continue;const v=(70+60*o.h)*Math.sqrt(f),y=v*u-420*u*u/2*1.4;if(y>h)h=y;a+=u*9*o.h}const n=o.r;c.save();c.translate(o.x,D+o.y-h);c.rotate(h>0?a:o.a);c.fillStyle=o.k?'#3a2440':'#523450';c.beginPath();c.moveTo(-n,n*.6);c.lineTo(-n*.6,-n*.7);c.lineTo(n*.5,-n*.8);c.lineTo(n,n*.5);c.closePath();c.fill();c.restore()})}
 /* le souffle du cri : des filets de cendre et d'étincelles partent de la gueule, au ras du Veilleur */
 function souffle(c,g,t){const a=t-T.cri;if(a<0||t>T.finCri+.5||reduce)return;const q=k3rnd(41);for(let i=0;i<46;i++){const t0=q()*1.1,w=q(),e=q(),z=q(),u=(a-t0)/(.5+.35*w);if(u<=0||u>=1)continue;const an=PI+(e-.42)*1.15,d=u*(330+260*w),x=g[0]+cos(an)*d,y=g[1]-sin(an)*d*.55+u*u*(60+70*e),l=(18+34*w)*(1-u);const dx=cos(an),dy=-sin(an)*.55+.2;c.globalAlpha=(1-u)*.9*Math.min(1,u*6);c.fillStyle=i%3?'rgba(196,140,140,.55)':z>.4?'#ff9a35':'#ffd98a';c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));c.beginPath();c.moveTo(-l,0);c.quadraticCurveTo(0,-1.8-(i%3?1.4:0),l*.4,0);c.quadraticCurveTo(0,1.8+(i%3?1.4:0),-l,0);c.fill();c.restore()}c.globalAlpha=1}
 function scene(c,t){const p=pose(t),k=cam(t),z=reduce?1:k.z,x=Math.max(480/z,Math.min(960-480/z,k.x)),y=Math.max(270/z,Math.min(540-270/z,k.y)),s=reduce||!LB.access.get('shake')?0:Math.max(0,...SEC.map(([a,f,d])=>f*choc(t,a,d,0)));
  c.save();c.translate(480+sin(t*83)*s*.4,270+cos(t*71)*s);c.scale(z,z);c.translate(-x,-y);
  c.drawImage(pFar(),0,0,W,H);BRD.sky(reduce?0:G.time);BRD.mist(reduce?0:(G.time*.012)%1);drawEmbers(0,70,1);c.drawImage(pBridge(),0,0,W,H);
  const feu=.16+.5*ez((t-T.cri)/.1)*(1-ez((t-T.finCri)/.5));BRD.lum(reduce?0:G.time,c,p.hx*S,feu,lanSol(),PX);BRD.front(reduce?0:G.time);gravats(c,t);
  const e=(x,rx,a,ry)=>{if(a<=.01)return;c.fillStyle='rgba(8,4,22,'+a+')';c.beginPath();c.ellipse(x,D+3,rx,ry||Math.max(4,rx*.1),0,0,TAU);c.fill()};
  e(X0+p.hx*S,142,.3,13);[[p.F,-35.5],[p.P,-25]].forEach(([f,y0])=>{const w=Wd(f);e(w[0]-8,54,.55*cl(1-(y0-f[1])/45),6)});{const h=cl(1-(-20-p.bt[1])/120);e(Wd(p.bt)[0],26*h+4,.5*h)}
  p.dos=ailes(CORPS,t,{x:34,y:-238,k:.67});c.save();c.translate(X0,D);c.scale(S,S);const g=COLOSSE.vif(c,p);c.restore();
  const gu=Wd(g.gueule),bo=Wd(p.bt);
  /* pas : poussière qui roule, éclats */
  T.pas.forEach((t0,i)=>{heurt(c,D,PAS[i],t-t0,.85+.05*i,30+i*3)});
  /* la boule racle : une traînée d'étincelles basses tant que la chaîne tire */
  T.pas.forEach((t0,i)=>{const u=t-t0+.04;if(u>0&&u<.5&&i<5)FXN.eclats(c,Wd(CORPS(t0+.1).bt)[0]+10,D-4,u,7,['#ffc15a','#ff7a2b','#8a6074'],150,200+i,D+5)});
  heros(c,t);
  /* le tour de boule : la traînée suit la vraie course de la boule */
  if(t>T.arme+.05&&t<T.abat+.12){const v=q=>Wd(CORPS(q).bt),a=Math.max(T.arme,t-.13),b=Math.min(t,T.abat);if(b>a+.02)X.ruban(c,q=>v(lerp(a,b,q))[0],q=>v(lerp(a,b,q))[1],0,1,.8,t*6)}
  /* l'impact : pierre, flammes courtes, deux vagues de poussière */
  {const u=t-T.abat;if(u>0&&u<2){heurt(c,D,IMP,u,1.9,120);FXN.eclats(c,IMP,D-4,u,28,['#ffc15a','#ff7a2b','#8a6074','#5a3950'],420,83,D+8);jaillit(c,[IMP-22,D],-.7,u,84,14,60,t,D+6);jaillit(c,[IMP+26,D],.6,u-.03,70,12,70,t,D+6);if(u<.09){c.globalAlpha=1-u/.09;X.foyer(c,IMP,D-14,40,t,['#ff9a35','#ffd98a','#fff6d8']);c.globalAlpha=1}}
   if(u>0&&u<1.6){c.save();c.translate(IMP,D+3);const o=ez(u/.12),f=1-ez((u-.7)/.9);FIS.forEach(P=>{c.globalAlpha=f;X.brisure(c,P,o,3.4,'#1c1026',1);c.globalAlpha=f*(1-ez(u/1.1));X.brisure(c,P,o*.8,1.2,'#ffa85a',1)});c.restore()}}
  /* le cri */
  if(t>T.cri&&t<T.finCri+.2){const m=ez((t-T.cri)/.1)*(1-ez((t-T.finCri)/.2));colGlow(c,gu[0],gu[1],150*m,'255,150,60',.45*m)}
  if(t>T.cri)rouleau(c,D,X0-60*S,t-T.cri-.04,1.1,160,-1,1.3);souffle(c,gu,t);
  drawEmbers(0,18,.9);c.restore();c.drawImage(pVig(),0,0,W,H);
  if(t<T.noir){c.fillStyle='rgba(0,0,0,'+(1-ez(t/T.noir))+')';c.fillRect(-130,0,1220,540)}
  const reste=T.fin-t;LB.scene.plan(c,[1,480,270,0],reste/LB.SCENE_T.efface);LB.scene.nom(c,t-T.cri,CARD1.eye,CHAPTER.boss(),CHAPTER.color,reste)}
 const PAS=T.pas.map((t,i)=>Wd(CORPS(t+.02)[i%2?'P':'F'])[0]-8),IMP=Wd([-238,0])[0],FIS=[[[0,0],[-34,3],[-62,-2],[-104,4]],[[0,0],[30,5],[58,1],[92,7]],[[0,0],[-14,10],[-40,15],[-58,24]],[[0,0],[18,9],[36,20],[70,24]]];
 return{render(c,t){c.setTransform(dpr,0,0,dpr,0,0);c.save();scene(c,Math.min(t,T.fin));c.restore()},duree:T.fin,CORPS}})();
