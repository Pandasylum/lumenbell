/* ---------- l'image de la phase I (planche docs/planches/c4-p1-da.html) : même déroulé, tout est tiré de S.f (22-p1-logic.js) ---------- */
/* un Frère : place, geste, lanterne. Il se tourne en volume (yaw), jamais écrasé puis retourné. */
function etat(b,T){const F=S.f,o={yaw:RET.yaw(b),marche:b.vit,w:0,br:b.tc==null?0:cl((T-b.tc)/.5)},y=b.y+b.dy,R=F.r1;
  if(b.bar){const l=es((T-R.lift-b.bar.k*.12)/.7)*(1-es((T-(R.tc+b.bar.k*.12+.1))/.5));o.w=l}
  else if(b.role==='ult'&&F.ult){const U=F.ult,up=es((T-(U.t0+1))/.8)*(1-es((T-(b.tc==null?1e9:b.tc+.05))/.5));o.w=up}
  else for(const q of b.c){const r=castRaise(q,T);o.w=Math.max(o.w,r);
      if(q.dir<0&&!b.suit){b.yaw=Math.max(b.yaw,es((T-(q.t0-.95))/.95));b.relit=es((T-(q.t0-.5))/.6)*(1-es((T-(q.th+.3))/.8))}}
  if(b.suit)b.relit=es((T-b.suit.t0)/.9);else if(F.r2&&F.r2.D.includes(b)&&b.passe)b.relit=1-es((T-F.r2.t1)/.8);
  if(b.relit>0){o.br=lerp(o.br,.5,b.relit);o.w=Math.max(o.w,.7*b.relit)}
  if(b.tc!=null)o.dx=5*bell((T-b.tc-.12)/.3)*(1-2*b.yaw);
  const e=F.ent,pz=e?ENT1.frere(b,b.i,T-e.t0,o):POSE.rest;
  if(o.marche>.02)o.bob=Math.abs(Math.sin(T*5.2+b.i))*1.6*o.marche;
  /* battu, il tombe à genoux et y reste ; si sa lanterne se rallume (rappel, chœur), il se relève ; jamais en marchant */
  if(b.gen>0)o.genou=ez(b.gen);
  o.pose=GE1.frere(b,T,o,pz);FIN1.frere(b,T,o);GE1.raccord(b,T,o);if(b.bl&&!(F.mort&&F.mort.b===b))o.dx=(o.dx||0)+FB.recul(b);const X=P1D.PX(b.u-F.cam,y);
  return{o,x:X,wx:X+F.cam,uu:b.u,y:b.y,sc:b.sc||1,k:b.s*(.94+.06*P1D.S(y)/P1D.S(VY))}}
/* le Veilleur : il marche toujours ; saut, pas de côté, élan ramassé et chute se posent par-dessus la marche */
function gestes(T){const F=S.f,h={x:VX,y:VY,air:0,side:0,saut:null,pose:'walk',k:1,glow:0,dome:0},p=S.pl,R=F.r1,e=F.ent;
  for(const a of F.act){const d=T-a.t0,r=a.rel==null?-1:T-a.rel;
    if(a.k==='saut'){const s=LB.saut(d,.06+(a.lg||.52),P1T.saut.h,{elan:.14});if(s){h.saut=s;h.air=Math.max(h.air,s.air)}}
    else if(a.k==='cote')h.side=Math.max(h.side,es(d/.2)*(1-es((d-.48)/.38)));
    else if(a.k==='tenir'){if(r<.1)h.pose='hold';h.dome=Math.max(h.dome,LB.domeAlpha(d)*(r<0?1:1-cl(r/.22)))}
    else if(a.k==='charge'){if(r<0)h.saut=LB.saut.ramasse(es(d/.25))}   /* il se ramasse sur ses jambes tant que l'appui est tenu */
    else{const s=LB.saut(d,.04+(a.lg||.72),P1T.saut.h*P1T.saut.grand,{elan:.1,plie:1});if(s){h.saut=s;h.air=Math.max(h.air,s.air*P1T.saut.grand)}}}
  h.y=VY+P1T.saut.cote*h.side;h.gy=VY+P1T.saut.cote*h.side;
  if(mAt(F.m,T)<.12&&!e&&h.pose!=='hold')h.pose='idle';
  if(R&&S.mode==='play'&&h.pose!=='hold'){if(F.etat==='rage1'&&p.s==='act'&&T-F.garde<.4){h.pose='block';h.blk=T-F.garde}else if(R.lunge&&T>=R.lunge&&T<R.lunge+2.2){h.pose='lunge';h.k=T-R.lunge}}
  if(T-F.touche<.5)h.pose='hurt';
  if(F.chute&&!F.chute.fait){const d=T-F.chute.t0;h.pose='fall';h.k=d*.55;h.fall=d;h.y=VY+560*d*d;h.air=cl(d*3)}
  else if(S.hp<=0){h.pose='chute';h.saut=null;h.o=null}
  for(const b of F.br)if(b.tc!=null&&!b.bar&&!b.suit)h.glow=Math.max(h.glow,bell((T-b.tc+.05)/.3));
  FIN1.gestes(T,h);CF4.p1.gestes(h,T);if(e)ENT1.gestes(T-e.t0,h);
  return h}
function heros(c,T,h){const k=1-.45*h.air,o={k:h.k},x=h.x;
  if(h.fall==null){const z=1-.4*h.air;c.fillStyle='rgba(8,26,66,'+.36*z+')';c.beginPath();c.moveTo(x-20*z,h.gy);c.quadraticCurveTo(x,h.gy-5,x+20*z,h.gy);c.lineTo(x-24,h.gy+40);c.quadraticCurveTo(x-44,h.gy+46,x-62,h.gy+40);c.closePath();c.fill()}   /* ombre couchée vers nous par la lune */
  c.fillStyle='rgba(6,12,20,'+.4*k+')';c.beginPath();c.ellipse(x,h.gy+1,30*k,5*k,0,0,TAU);c.fill();
  if((h.pose==='walk'||h.pose==='idle')&&h.glow>.02){o.glow=.25+.75*h.glow;o.lit=h.glow>.45?1:0}
  if(S.pl.deny>0||S.pl.s==='recover')o.lanternCol=LB.watcherLanternCol(S.pl);
  if(h.saut&&h.fall==null)o.saut=h.saut;
  c.save();if(h.fall!=null){c.beginPath();c.rect(-P1D.E,0,W+2*P1D.E,VY+8);c.rect(x-70,VY,190,H);c.clip()}
  if(h.o)Object.assign(o,h.o);const r=LB.drawWatcher(c,x,h.y,h.pose,T,o);c.restore();
  domeC4(c,VX,VY,h.dome,T);if(h.pose==='block')LB.drawBlock(c,VX,VY,h.blk,.4);
  if(S.mode==='play'&&LB.help.on())LB.drawRecoveryBar(c,VX,h.gy,S.pl);
  return r&&r.lx!=null?[r.lx,r.ly]:[x+45,h.y-140-(o.saut?o.saut.y:0)]}
/* saut chargé (mur, grosse boule) : pas de vortex, rien n'est renvoyé ; la neige se soulève à ses pieds, reste suspendue, puis part sous le bond (LB.fx.neigeSaut) */
function chargeP1(c,T,cam,devant){const F=S.f;for(const a of F.act){if(a.k!=='charge'&&a.k!=='grand'||a.k==='charge'&&F.act.some(x=>x.k==='grand'&&x.c===a.t0))continue;const g=a.k==='grand',t0=g?a.c:a.t0;
  LB.fx.neigeSaut(c,g?PG(Uh(a.cam,VY),VY,cam):VX,VY,T,{t0,tp:t0+P1T.charge,tr:g?a.t0:a.rel==null?1e9:a.rel,seed:1+Math.round(t0*7)%50,bond:g},devant)}}
/* rage 1 : le souffle commun et les trois éclats */
function souffleP1(c,T,h,ST,PT,out,cam){const R=S.f.r1;if(!R||T<R.cond-.1||T>R.blocs[R.blocs.length-1]+1.6)return;const ix=R.B.map(b=>S.f.br.indexOf(b));
  NS1.haleine(c,T,ix.map(i=>out[i]&&out[i].mouth||[VX+250,VY-126]));
  R.blocs.forEach((tb,k)=>{const P=PT[ix[k]];if(!P)return;const a=[P.lant[0]-cam-30,P.lant[1]-2],z=[VX+84,VY-76],fl=.4,s=(T-(tb-fl))/fl;G4.fleur(c,a[0],a[1],es((T-(tb-.95))/.5)*(1-es((T-(tb-.3))/.25)),T);
    NS1.eclat(c,a,z,s,T-tb,k,T)})}
/* aide visuelle : la frise commune ; un saut ou un pas de côté est un appui, tenir et relâcher ont leur signe */
function friseP1(c){if(S.mode!=='play'||!LB.help.on())return;const F=S.f,hr=LB.HERO_T.release.min,sg={tenir:'hold',lacher:'rel'},m=F.q.filter(q=>!q.res&&!q.lecon).map(q=>({a:q.th-gt-(sg[q.g]?hr:0),b:q.th-gt,g:sg[q.g]||'tap'}));
  for(const g of F.gaps)if(!g.saute&&g.th-gt<3)m.push({a:g.th-gt,b:g.th-gt,g:'tap'});LB.cue.track(c,VX,VY-LB.CUE_T.y,m,LB.hero.dur('dodge').act,S.held)}
function peintP1(c,T){CF4.maj(T);const F=S.f,cam=F.cam,R=F.r1,fixe=LB.motion.reduced(),kx=c.canvas.width/W,E=P1D.E,r=F.r.map(es),h=gestes(T),lan=h.x+48;
  let sh=0;if(!fixe){for(const e of F.sec){const d=T-e[0];if(d<.32)sh+=e[1]*Math.pow(1-d/.32,2)*Math.sin(d*46)}sh+=S.shake*.35*Math.sin(T*71);if(!LB.access.get('shake'))sh=0}
  const z=1+.075*r[0]+.045*r[1]+.06*r[2],px=VX+150,py=VY-60,av=1-S.bossHp/S.bossMax,storm=cl(.1+.3*Math.pow(av,1.5)+.55*r[0]+.6*r[1]+.6*r[2]);
  c.setTransform(kx,0,0,kx,0,0);{const m=F.ent||F.mort;SCN4.suis(F,F.ent?'e1':m?'f1':null,m?T-m.t0:0,T)}c.save();CF4.cadre(c);if(!SCN4.cam(c))TF.cam(c,px,py,fixe);c.translate(px,py);c.scale(z,z);c.translate(sh-px,sh*.4-py);const vu=F.ent&&cadreX(c),hors=(x,g,d)=>vu&&(x+d<vu[0]||x-g>vu[1]);
  const D=P1T.fin,f=F.fin==null?-9:T-F.fin,ds={pull:es((f-D.tire)/.5),open:es((f-D.ouvre[0])/D.ouvre[1]),lt:f-D.tire+2.8};
  LUX.note(c);P1D.decor(c,T,cam,ds,lan,F.END);SCN4.dos(c);if(F.ult)for(const q of F.ult.q)if(T>=q.th-P1T.ult.vol)DF.note(F,q,T);DF.sol(c,F,T,cam,lan);gaps(c,T,cam,lan);CF4.p1.derriere(c,T,cam);
  const B=F.br,ST=B.map(b=>etat(b,T)),PT=B.map((b,i)=>broPts(b,ST[i])),out=[],ord=B.map((b,i)=>i).filter(i=>ST[i].x>-E-60&&ST[i].x<W+E+60).sort((a,b)=>ST[a].y-ST[b].y);
  const sorts=ph=>{B.forEach((b,i)=>b.c.forEach(q=>{if(T>q.t0-1.2)drawCast(c,b,q,ST[i],GE1.main(b,q,ST[i],PT[i],T),T,cam,ph)}));if(F.ult)F.ult.q.forEach(q=>drawWave(c,q,T,cam,ph))};
  tide(c,T,'sol');murs(c,T,cam,'sol');sorts('sol');
  const frereA=i=>{const b=B[i],s=ST[i],o=s.o;if(hors(s.x,150,110))return;o.warm=h.fall!=null?0:.85*Math.pow(cl(1-Math.abs(s.x-lan)/190),1.2);if(F.ent)o.warm=ENT1.warm(b.i,s.x,lan,T-F.ent.t0,o.warm);if(o.chaud)o.warm=Math.max(o.warm,o.chaud*(1-.6*FIN1.apres(T)));if(b.jets.length){c.save();c.translate(s.x,s.y+b.dy);FB.vole(c,b,s.k*s.sc,u=>P1D.PX(u-cam,s.y+b.dy)-s.x);c.restore()}const u=out[i]=SCN4.eclaire(c,z=>BR4.dessine(z,s.x,s.y,{v:b.v,s:s.k*s.sc,dy:b.dy,i:b.i,bl:b.bl,tB:b.tB},o,T),s.x,s.y,s.k*s.sc);if(!u||!u.mouth)return;
    if(o.talk>0)G4.buee(c,u.mouth,((T+b.i*.7)%2.2)*o.talk,1-2*Math.round(b.yaw));else if(b.relit>.2)G4.buee(c,u.mouth,(T*1.4+b.i)%1.2,-1);else if(o.w<.05&&b.tc==null)G4.buee(c,u.mouth,(T+b.i*1.3)%(3.4+(b.i%3)*.5),1)};
  ord.filter(i=>ST[i].y<=h.gy).forEach(frereA);tide(c,T,'dos');murs(c,T,cam,'dos');sorts('dos');
  chargeP1(c,T,cam,false);/* la glace éclate derrière lui : sa lanterne reste nette */if(T-F.touche<.7)G4.bris(c,VX+22,VY-70,T-F.touche,16,150,410,.7);const L0=hors(h.x,150,90)?null:heros(c,T,h);ord.filter(i=>ST[i].y>h.gy).forEach(frereA);
  sorts('dev');tide(c,T,'dev');murs(c,T,cam,'dev');chargeP1(c,T,cam,true);
  /* contre en marchant : le feu passe d'une lanterne à l'autre, la glace éclate, la neige tombe des épaules */
  for(const i of ord){const b=B[i],d=b.tc==null?-9:T-b.tc;if(d<-.3||d>1.2||!out[i]||CF4.p1.muet(b,T))continue;const l=[PT[i].lant[0]-cam,PT[i].lant[1]];NS1.contre(c,b,T,L0,l,d,ST[i],out[i])}
  if(R)R.B.forEach((b,k)=>{const i=B.indexOf(b);if(out[i])G4.poudre(c,ST[i].x,ST[i].y,T-(R.form1-.35+k*.12),60,34,k,1)});
  if(T-F.touche<.25)LB.matiere.rais(c,VX+22,VY-70,4,16+44*es((T-F.touche)/.1),10,.5,7*(1-(T-F.touche)/.25),['#3f96bf','#c9f0f2','#fbfff6']);
  FIN1.effets(c,T,ST,out);CF4.p1.devant(c,T,L0,cam,B);GE1.effets(c,T,ST,out,cam);if(F.ent){SCN4.lant(out);ENT1.effets(c,T-F.ent.t0,ST,out)}souffleP1(c,T,h,ST,PT,out,cam);LB.parfait.draw(c);SCN4.dev(c);TF.braises(c);
  G4.neigeAir(c,T,cam*.6);G4.tempete(c,T,storm);c.restore();LUX.premier(c,()=>P1D.avant(c,T,cam));
  /* rage : la nuit se referme, en bleu ; chute : le noir */
  const voile=(col,a)=>{if(a>0){c.fillStyle='rgba('+col+','+a+')';c.fillRect(-E,0,W+2*E,H)}},K=P1T.breche.chute;voile('4,16,48',.2*r[0]+.24*r[1]+.18*r[2]);
  if(F.chute){const d=T-F.chute.t0;voile('4,10,28',es((d-K.noir[0])/K.noir[1])*(1-es((d-K.clair[0])/K.clair[1])))}
  c.drawImage(P1D.Q.vig,-E,0,W+2*E,H);LB.fx.touche(c,T-F.touche);friseP1(c);
  const att=S.mode==='play'&&!!F.lecon&&cam+HU>=F.lecon.u-170&&!(S.held&&gt-S.pressT>=LB.HERO_T.release.min);   /* la leçon attend : ombre du dôme et bouton qui bat */
  LB.leconBouton(att);if(att)LB.drawDomeHint(c,VX,h.gy,T);
  /* consigne du relâcher : tant que le mur de la leçon attend ; en Difficile rien n'attend, elle précède chaque relâcher jusqu'au premier réussi */
  if(S.mode==='play'&&!S.d.trial&&(F.lecon?cam+HU>=F.lecon.u-170:S.dk==='hard'&&LB.consigne.neuf('release')&&F.q.some(q=>!q.res&&q.g==='lacher'&&q.th-T<LB.CONSIGNE_T.avant)))LB.consigne('release');
  if(S.mode==='intro'){const X=TXT[1];LB.nomPhase(c,T-S.t0-P1T.entree.titre,X.eye(),X.boss(),CHAPTER.color)}}
const peint=(c,t)=>S.f?peintP1(c,t):S.g?peintP2(c,t):peintP3(c,t);
