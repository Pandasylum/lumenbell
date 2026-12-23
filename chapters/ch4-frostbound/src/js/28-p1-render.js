/* ---------- l'image de la phase I (planche docs/planches/c4-p1-da.html) : même déroulé, tout est tiré de S.f (22-p1-logic.js) ---------- */
/* un Frère : place, geste, lanterne. Il se tourne en volume (yaw), jamais écrasé puis retourné. */
function etat(b,T){const F=S.f,o={yaw:b.yaw,marche:b.vit,w:0,br:b.tc==null?0:cl((T-b.tc)/.5)},y=b.y+b.dy,R=F.r1;let pz=POSE.rest;
  if(b.bar){const l=es((T-R.lift-b.bar.k*.12)/.7)*(1-es((T-(R.tc+b.bar.k*.12+.1))/.5));pz=mixPose(pz,POSE.lift,l);o.w=l}
  else if(b.role==='ult'&&F.ult){const U=F.ult,up=es((T-(U.t0+1))/.8)*(1-es((T-(b.tc==null?1e9:b.tc+.05))/.5));let d=0;U.q.forEach(q=>{d=Math.max(d,bell((T-q.th+1.2)/.5))});pz=mixPose(mixPose(pz,PZ.ult,up),PZ.ultDip,d*up*.8);o.w=up}
  else for(const q of b.c){const r=castRaise(q,T);if(r>.001){pz=castPose(q,T);o.w=Math.max(o.w,r)}
      if(q.dir<0&&!b.suit){b.yaw=Math.max(b.yaw,es((T-(q.t0-.95))/.95));b.relit=es((T-(q.t0-.5))/.6)*(1-es((T-(q.th+.3))/.8))}}
  if(b.suit)b.relit=es((T-b.suit.t0)/.9);else if(F.r2&&F.r2.D.includes(b)&&b.passe)b.relit=1-es((T-F.r2.t1)/.8);
  if(b.relit>0){o.br=lerp(o.br,.5,b.relit);o.w=Math.max(o.w,.7*b.relit)}
  if(b.tc!=null)o.dx=5*bell((T-b.tc-.12)/.3)*(1-2*b.yaw);
  const e=F.ent;if(e)pz=poseEntree(b,b.i,T-e.t0,o,pz,y);
  if(o.marche>.02)o.bob=Math.abs(Math.sin(T*5.2+b.i))*1.6*o.marche;
  /* battu, il tombe à genoux et y reste ; si sa lanterne se rallume (rappel, chœur), il se relève ; jamais en marchant */
  if(b.gen>0){o.genou=ez(b.gen);pz=mixPose(pz,POSE.genou,o.genou)}
  o.pose=pz;FIN1.frere(b,T,o);const X=P1D.PX(b.u-F.cam,y);
  return{o,x:X,wx:X+F.cam,uu:b.u,y:b.y,sc:b.sc||1,k:b.s*(.94+.06*P1D.S(y)/P1D.S(VY))}}
/* l'entrée : la parole à deux, le demi-tour, la lanterne levée ; puis la main tendue du plus proche */
function poseEntree(b,i,l,o,pz,y){const E=P1T.entree,pair=i%2===0,talk=1-es((l-(3+i*.3))/.6),ph=gt*1.6+i*.9+(pair?0:Math.PI),g=talk*Math.max(0,Math.sin(ph)),sig=es((l-7.6)/.8)*(1-es((l-10.4)/.8)),m=l-E.duree;
  b.yaw=o.yaw=pair?1-es((l-(3.4+i*.35))/1.6):0;pz={hn:[POSE.rest.hn[0]-10*g,POSE.rest.hn[1]-14*g],hf:POSE.rest.hf,palm:g>.3?'up':'hold'};o.bob=g*1.2;o.talk=talk*Math.max(0,Math.sin(ph-.6));
  o.w=i?es((l-(8.2+i*.18))/.3)*(1-es((l-(9.6+i*.1))/.6))*.8:sig;
  if(!i){pz=mixPose(pz,POSE.lift,sig);if(m>0){const go=es((m-.3)/1.6)*(1-es((m-6.6)/1.4)),r=es((m-1.9)/1.6)*(1-es((m-5.4)/.9)),bx=P1D.PX(b.u-S.f.cam,y)-46*go;o.dx=-46*go;o.marche=bell((m-1.1)/.9)+bell((m-7.3)/.8);
    pz=mixPose(pz,{hn:[(VX+76-bx)/b.s,(VY-94-y)/b.s],hf:POSE.rest.hf,palm:'up'},r)}}
  return pz}
/* le Veilleur : il marche toujours ; saut, pas de côté, élan ramassé et chute se posent par-dessus la marche */
function gestes(T){const F=S.f,h={x:VX,y:VY,air:0,side:0,sq:1,pose:'walk',k:1,glow:0},p=S.pl,R=F.r1,e=F.ent;
  for(const a of F.act){const d=T-a.t0,r=a.rel==null?-1:T-a.rel;
    if(a.k==='saut'){const u=cl((d-.06)/.52);h.air=Math.max(h.air,4*u*(1-u));h.sq-=.09*bell((d-.03)/.07)+.11*bell((d-.64)/.13)}
    else if(a.k==='cote')h.side=Math.max(h.side,es(d/.2)*(1-es((d-.48)/.38)));
    else if(a.k==='tenir')h.side=Math.max(h.side,es(d/.2)*(1-es((Math.min(r,d-.3))/.36)));
    else if(a.k==='charge')h.sq-=.2*es(d/.25)*(1-es(r/.07));
    else{const u=cl((d-.04)/.72);h.air=Math.max(h.air,4*u*(1-u)*P1T.saut.grand);h.sq-=.13*bell((d-.84)/.14)}}
  h.y=VY-P1T.saut.h*h.air+P1T.saut.cote*h.side;h.gy=VY+P1T.saut.cote*h.side;
  if(mAt(F.m,T)<.12&&!e)h.pose='idle';
  if(R&&S.mode==='play'){if(T<R.h1+.1&&T>R.h0-.35&&S.held)h.pose='hold';else if(F.etat==='rage1'&&p.s==='act'&&T-F.garde<.4){h.pose='block';h.blk=T-F.garde}else if(R.lunge&&T>=R.lunge&&T<R.lunge+2.2){h.pose='lunge';h.k=T-R.lunge}}
  if(T-F.touche<.5)h.pose='hurt';
  if(F.chute&&!F.chute.fait){const d=T-F.chute.t0;h.pose='fall';h.k=d*.55;h.fall=d;h.y=VY+560*d*d;h.air=cl(d*3)}
  else if(S.hp<=0){h.pose='fall';h.k=T-S.t0}
  for(const b of F.br)if(b.tc!=null&&!b.bar&&!b.suit)h.glow=Math.max(h.glow,bell((T-b.tc+.05)/.3));
  if(e){const l=T-e.t0,D=P1T.entree.marche;h.x=lerp(-P1D.E-60,VX,cl(l/D));h.pose=l<D?'walk':'idle'}
  FIN1.gestes(T,h);
  return h}
function heros(c,T,h){const k=1-.45*h.air,o={k:h.k},x=h.x;
  if(h.fall==null){const z=1-.4*h.air;c.fillStyle='rgba(8,26,66,'+.36*z+')';c.beginPath();c.moveTo(x-20*z,h.gy);c.quadraticCurveTo(x,h.gy-5,x+20*z,h.gy);c.lineTo(x-24,h.gy+40);c.quadraticCurveTo(x-44,h.gy+46,x-62,h.gy+40);c.closePath();c.fill()}   /* ombre couchée vers nous par la lune */
  c.fillStyle='rgba(6,12,20,'+.4*k+')';c.beginPath();c.ellipse(x,h.gy+1,30*k,5*k,0,0,TAU);c.fill();
  if(h.pose==='walk'||h.pose==='idle'){if(h.sq!==1)o.anim={sy:h.sq,sx:2-h.sq};if(h.glow>.02){o.glow=.25+.75*h.glow;o.lit=h.glow>.45?1:0}}
  if(S.pl.deny>0)o.lanternCol=LB.watcherLanternCol(S.pl);
  c.save();if(h.fall!=null){c.beginPath();c.rect(-P1D.E,0,W+2*P1D.E,VY+8);c.rect(x-70,VY,190,H);c.clip()}
  if(h.o)Object.assign(o,h.o);const r=LB.drawWatcher(c,x,h.y,h.pose,T,o);c.restore();
  if(h.pose==='hold')LB.drawDome(c,VX,VY,{a:LB.domeAlpha(T-S.pressT),t:T});if(h.pose==='block')LB.drawBlock(c,VX,VY,h.blk,.4);
  if(S.mode==='play'&&LB.help.on())LB.drawRecoveryBar(c,VX,h.gy,S.pl);
  return r&&r.lx!=null?[r.lx,r.ly]:[x+45,h.y-140]}
/* saut chargé (mur, grosse boule) : pas de vortex, rien n'est renvoyé ; la neige se soulève à ses pieds, reste suspendue, puis part sous le bond (LB.fx.neigeSaut) */
function chargeP1(c,T,cam,devant){const F=S.f;for(const a of F.act){if(a.k!=='charge'&&a.k!=='grand'||a.k==='charge'&&F.act.some(x=>x.k==='grand'&&x.c===a.t0))continue;const g=a.k==='grand',t0=g?a.c:a.t0;
  LB.fx.neigeSaut(c,g?PG(Uh(a.cam,VY),VY,cam):VX,VY,T,{t0,tp:t0+P1T.charge,tr:g?a.t0:a.rel==null?1e9:a.rel,seed:1+Math.round(t0*7)%50,bond:g},devant)}}
/* rage 1 : le souffle commun et les trois éclats */
function souffleP1(c,T,h,ST,PT,out,cam){const R=S.f.r1;if(!R||T<R.cond-.1||T>R.blocs[2]+1.6)return;const ix=R.B.map(b=>S.f.br.indexOf(b));
  breathStream(c,T,ix.map(i=>out[i]&&out[i].mouth||[VX+250,VY-126]));
  R.blocs.forEach((tb,k)=>{const P=PT[ix[k]];if(!P)return;const a=[P.lant[0]-cam-30,P.lant[1]-2],z=[VX+84,VY-76],fl=.4,s=(T-(tb-fl))/fl;G4.fleur(c,a[0],a[1],es((T-(tb-.95))/.5)*(1-es((T-(tb-.3))/.25)),T);
    if(s>=0&&s<1){const p=L2(a,z,s*s);LB.fx.ruban(c,v=>lerp(a[0],z[0],v),v=>lerp(a[1],z[1],v),Math.max(0,s*s-.4),s*s,1,T,G4.RUB);G4.dEclat(c,p[0],p[1],Math.atan2(z[1]-a[1],z[0]-a[0]),1.5)}
    const d=T-tb;if(d>=0&&d<.7){G4.dEclat(c,z[0]+150*d+40*d*d,z[1]-200*d+380*d*d,2.6+d*9,1.4*(1-d/.7));G4.bris(c,z[0],z[1],d,18,150,30+k,.6);if(d<.24)LB.fx.lames(c,z[0],z[1],4,16+44*es(d/.1),11,.7*k,7*(1-d/.24),['#3f96bf','#c9f0f2','#fbfff6'])}})}
/* aide visuelle : la frise commune ; un saut ou un pas de côté est un appui, tenir et relâcher ont leur signe */
function friseP1(c){if(S.mode!=='play'||!LB.help.on())return;const F=S.f,hr=LB.HERO_T.release.min,sg={tenir:'hold',lacher:'rel'},m=F.q.filter(q=>!q.res&&!q.lecon).map(q=>({a:q.th-gt-(sg[q.g]?hr:0),b:q.th-gt,g:sg[q.g]||'tap'}));
  for(const g of F.gaps)if(!g.saute&&g.th-gt<3)m.push({a:g.th-gt,b:g.th-gt,g:'tap'});LB.cue.track(c,VX,VY-LB.CUE_T.y,m,LB.hero.dur('dodge').act,S.held)}
function peintP1(c,T){const F=S.f,cam=F.cam,R=F.r1,fixe=LB.motion.reduced(),kx=c.canvas.width/W,E=P1D.E,r=F.r.map(es),h=gestes(T),lan=h.x+48;
  let sh=0;if(!fixe){for(const e of F.sec){const d=T-e[0];if(d<.32)sh+=e[1]*Math.pow(1-d/.32,2)*Math.sin(d*46)}sh+=S.shake*.35*Math.sin(T*71);if(!LB.access.get('shake'))sh=0}
  const z=(fixe?0:FIN1.zoom(T))+1+.075*r[0]+.045*r[1]+.06*r[2],px=VX+150,py=VY-60,av=1-S.bossHp/S.bossMax,storm=cl(.1+.3*Math.pow(av,1.5)+.55*r[0]+.6*r[1]+.6*r[2]);
  c.setTransform(kx,0,0,kx,0,0);c.save();TF.cam(c,px,py,fixe);c.translate(px,py);c.scale(z,z);c.translate(sh-px,sh*.4-py);
  const D=P1T.fin,f=F.fin==null?-9:T-F.fin,ds={pull:es((f-D.tire)/.5),open:es((f-D.ouvre[0])/D.ouvre[1]),lt:f-D.tire+2.8};
  P1D.decor(c,T,cam,ds,lan,F.END);gaps(c,T,cam);
  const B=F.br,ST=B.map(b=>etat(b,T)),PT=B.map((b,i)=>broPts(b,ST[i])),out=[],ord=B.map((b,i)=>i).filter(i=>ST[i].x>-E-60&&ST[i].x<W+E+60).sort((a,b)=>ST[a].y-ST[b].y);
  const sorts=ph=>{B.forEach((b,i)=>b.c.forEach(q=>{if(T>q.t0-1.2)drawCast(c,b,q,ST[i],PT[i],T,cam,ph)}));if(F.ult)F.ult.q.forEach(q=>drawWave(c,q,T,cam,ph))};
  tide(c,T,'sol');murs(c,T,cam,'sol');sorts('sol');
  const frereA=i=>{const b=B[i],s=ST[i],o=s.o;o.warm=h.fall!=null?0:.85*Math.pow(cl(1-Math.abs(s.x-lan)/190),1.2);if(o.chaud)o.warm=Math.max(o.warm,o.chaud*(1-.6*FIN1.apres(T)));const u=out[i]=BR4.dessine(c,s.x,s.y,{v:b.v,s:s.k*s.sc,dy:b.dy,i:b.i},o,T);if(!u||!u.mouth)return;
    if(o.talk>0)G4.buee(c,u.mouth,((T+b.i*.7)%2.2)*o.talk,1-2*Math.round(b.yaw));else if(b.relit>.2)G4.buee(c,u.mouth,(T*1.4+b.i)%1.2,-1);else if(o.w<.05&&b.tc==null)G4.buee(c,u.mouth,(T+b.i*1.3)%(3.4+(b.i%3)*.5),1)};
  ord.filter(i=>ST[i].y<=h.gy).forEach(frereA);tide(c,T,'dos');murs(c,T,cam,'dos');sorts('dos');
  chargeP1(c,T,cam,false);const L0=heros(c,T,h);ord.filter(i=>ST[i].y>h.gy).forEach(frereA);
  sorts('dev');tide(c,T,'dev');murs(c,T,cam,'dev');chargeP1(c,T,cam,true);
  /* contre en marchant : le feu passe d'une lanterne à l'autre, la glace éclate, la neige tombe des épaules */
  for(const i of ord){const b=B[i],d=b.tc==null?-9:T-b.tc;if(d<-.3||d>1.2||!out[i])continue;const l=[PT[i].lant[0]-cam,PT[i].lant[1]],g=b.bar?1.4:1;if(!b.bar)elan(c,L0,l,d);
    if(d>=0){if(d<.34)LB.fx.lames(c,l[0],l[1],4,(18+52*es(d/.12))*g,13,.3,8*(1-d/.34)*g,['#d4501f','#ffb45c','#fff3cf']);G4.bris(c,l[0],l[1],d,Math.round(18*g),150*g,90+b.i,.9);LB.fx.gerbe(c,l[0],l[1],Math.max(.001,d/.55),12,90*g,'#ffc768',95+b.i)}
    if(out[i].chest)G4.poudre(c,out[i].chest[0]+10,out[i].chest[1]-18,d-.06,34,-26,120+b.i,.9)}
  if(R)R.B.forEach((b,k)=>{const i=B.indexOf(b);if(out[i])G4.poudre(c,ST[i].x,ST[i].y,T-(R.form1-.35+k*.12),60,34,k,1)});
  if(T-F.touche<.7){G4.bris(c,VX+22,VY-70,T-F.touche,16,150,410,.7);if(T-F.touche<.25)LB.fx.lames(c,VX+22,VY-70,4,16+44*es((T-F.touche)/.1),10,.5,7*(1-(T-F.touche)/.25),['#3f96bf','#c9f0f2','#fbfff6'])}
  FIN1.effets(c,T,ST,out);souffleP1(c,T,h,ST,PT,out,cam);LB.parfait.draw(c);TF.braises(c);
  G4.neigeAir(c,T,cam*.6);G4.tempete(c,T,storm);c.restore();P1D.avant(c,T,cam);
  /* rage : la nuit se referme, en bleu ; chute : le noir */
  const voile=(col,a)=>{if(a>0){c.fillStyle='rgba('+col+','+a+')';c.fillRect(-E,0,W+2*E,H)}},K=P1T.breche.chute;voile('4,16,48',.2*r[0]+.24*r[1]+.18*r[2]);
  if(F.chute){const d=T-F.chute.t0;voile('4,10,28',es((d-K.noir[0])/K.noir[1])*(1-es((d-K.clair[0])/K.clair[1])))}
  c.drawImage(P1D.Q.vig,-E,0,W+2*E,H);friseP1(c);
  const att=S.mode==='play'&&!!F.lecon&&cam+HU>=F.lecon.u-170&&!(S.held&&gt-S.pressT>=LB.HERO_T.release.min);   /* la leçon attend : ombre du dôme et bouton qui bat */
  LB.leconBouton(att);if(att)LB.drawDomeHint(c,VX,h.gy,T);
  /* consigne du relâcher : tant que le mur de la leçon attend ; en Difficile rien n'attend, elle précède chaque relâcher jusqu'au premier réussi */
  if(S.mode==='play'&&!S.d.trial&&(F.lecon?cam+HU>=F.lecon.u-170:S.dk==='hard'&&LB.consigne.neuf('release')&&F.q.some(q=>!q.res&&q.g==='lacher'&&q.th-T<LB.CONSIGNE_T.avant)))LB.consigne('release');
  if(S.mode==='intro'){const X=TXT[1];LB.nomPhase(c,T-S.t0-P1T.entree.titre,X.eye(),X.boss(),CHAPTER.color)}}
const peint=(c,t)=>S.f?peintP1(c,t):S.g?peintP2(c,t):peintP3(c,t);
