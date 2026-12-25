/* ---------- entrées et fins des phases I et II, entrée de la phase III : la mise en scène se pose par-dessus les gestes du jeu, qui ne changent pas ---------- */
const PH=(()=>{let cle='',M={},on=false,ee=0;const D=1/60,pas=()=>{gt+=D;avance(D)};
/* x : e1 e2 e3 (entrées), f1 f2 (fins) ; la fin part de l'état exact du jeu après le dernier contre */
function monte(x){if(cle===x)return;cle=x;const n=+x[1];M={};LB.scene.touche=()=>false;commence('normal',true);
  if(n>1){LB.scene.fin();entre(n)}
  if(x[0]==='e'){if(n===1){for(let i=0;i<400&&P1D.prepare();i++);G4.init();pas();M.t0=S.f.ent.t0}
    if(n===2){for(let i=0;i<4000&&!S.g.pret;i++)pas();pas();for(let i=0;i<20&&SE4.prepare(true);i++);M.t0=gt-heureP2(scene())}
    if(n===3){for(let i=0;i<4000&&!S.g3.pret;i++)pas();M.t0=S.g3.t0}}
  else if(n===2){/* la Sentinelle : l'ultime réussi, et la forge par-dessus ; instant 0 = la fin du jeu (tF), le contre part 1,62 s plus tôt */
    LB.scene.fin();for(let i=0;i<4000&&!S.g.pret;i++)pas();LB.lecon.faite=()=>true;combat();for(let i=0;i<9&&SE4.prepare(SE4.PL4.L2);i++);for(let i=0;i<40&&SE4.prepare(true);i++);
    const G=S.g;G.bl=2;G.part=2;G.tS=gt-60;G.tB=gt-30;S.bossHp=1;G.sc=[];G.fi=[20,19,18,17,16,15].map(d=>gt-d);ultimeP2();const s=scene();s.b.forEach(b=>{b.res='ok';b.choc=1});s.ok=s.b.length;s.c={k:s.fc,t:s.b[s.b.length-1].t+P2T.avant};s.th=s.c.t+P2T.contre[s.fc];s.K=SE4.cles(s,s.de);G.etat='contre';M.h=s.t0+s.th;M.t0=M.h+P2T.fin.brise}
  else{LB.scene.fin();for(let i=0;i<4000&&i<900;i++)pas();const V=[LB.hero.stops,LB.hero.perfect,LB.lecon.faite];LB.hero.stops=()=>true;LB.hero.perfect=()=>false;LB.lecon.faite=()=>true;S.bossHp=1;S.rageI=9;combat();S.bossHp=1;S.rageI=9;
    for(let i=0;S.mode==='play'&&i<9000;i++)pas();[LB.hero.stops,LB.hero.perfect,LB.lecon.faite]=V;
    for(let i=0;i<120&&!S.f.mort;i++)pas();M.t0=S.f.mort.t0}
  S.shake=0;if(S.f)S.f.sec=[];M.md=S.mode}
function peintA(c,e,ap){gt=M.t0+e;S.shake=0;S.mode=M.md;ee=e;on=!!ap;if(cle==='f2'){const h=e>=-P2T.fin.brise;S.g.tF=h?M.t0:1e9;S.g.sec=h?[[M.h,9]]:[];S.bossHp=h?0:1;on=on&&h;CFK.on=!!ap;CFK.k='forge';CFK.u=e+1.5+P2T.fin.brise}if(S.f&&S.f.mort)FIN1.avance();
  try{peint(c,gt)}finally{on=false;CFK.on=false}}
const {pis,cadre,secoue,eclaire,nuit,lueur,rayons,flash,ez,S01,lp,cl,H:h2}=LUX,NF=FI.NF,GY=VY+8;
const bo=(t,a,m,d)=>ez(S01(t,a,m-a))*(1-ez(S01(t,m,d)));
const ec=(e,t)=>e<t?0:Math.exp(-(e-t)*13);
/* Z X Y R : caméra ; sec : chocs ; dos : derrière le corps ; lum : son éclairage ; dev : par-dessus tout, avant le titre */
const LU={};
/* ---- I, entrée : cinq ombres contre la lune ; la lumière les découvre une à une ; toutes s'éteignent, puis se rallument, froides ---- */
{const E=P1T.entree,G=[[7.3,7.7],[7.75,8.1]],LUNE=[750,130];let lant=[];
const noir=pis([[0,.8],[3.1,.8],[5.2,.42],[7.2,.62],[8.6,.2],[10.2,.3],[12.2,.8],[13.4,.84],[13.95,.72],[14.3,.96],[14.5,.96],[14.62,.5,'d'],[15.6,.34],[18.4,.24]]);
LU.e1={Z:pis([[0,3.0],[3.0,3.35],[3.9,2.75],[5.7,1.3],[7.1,1.42],[8.5,1.0],[9.7,1.06],[10.25,2.35],[10.75,2.2],[11.6,1.9],[12.5,3.1],[13.5,3.2],[14.0,2.5,'a'],[14.45,2.4],[14.95,1.0,'d'],[18.4,1.07]]),
 X:pis([[0,520],[3.0,494],[3.9,452],[5.7,400],[8.5,480],[9.7,470],[10.25,432],[11.6,372],[12.5,338],[13.5,338],[14.45,356],[14.95,480],[18.4,486]]),Y:pis([[0,284],[3.9,276],[5.7,290],[8.5,270],[10.25,392],[10.75,380],[11.6,320],[12.5,288],[13.5,286],[14.45,300],[14.95,270],[18.4,262]]),R:pis([[0,-.03],[3.9,.02],[5.7,0]]),
 sec:[[3.75,2,.3],[10.5,11,.5],[13.1,3,.3],[14.5,15,.7]],
 dos(c,e){const f=.55+.35*bo(e,7.3,8,1)+.45*bo(e,14.45,14.7,2);rayons(c,...LUNE,[2.0,2.3,2.62,2.95,1.5,1.15,.75,3.3],e,900,.34*f,'210,236,246',.06);lueur(c,...LUNE,420,.5*f,'206,232,244')},
 lum(e,x,y){const v=338,d=cl(1-Math.abs(x-v)/330)*S01(e,1.5,3);return{om:lp(.86,.3,cl(ez(S01(e,3,3))*.75+.4*d))*(e>13.9?(1+.35*bo(e,14,14.4,.9))*(1-.62*S01(e,15.2,1.5)):1),col:'#050f2c',re:.95,w:2.2,src:LUNE,au:[x,y-90],rc:'#e6f6f8',ch:[v,250,210,.9*d*(e>14.4?.4:1)]}},
 lant(L){lant=L},
 dev(c,e){const L=[[330,238,250,.95],[LUNE[0],LUNE[1],330,.9]];lant.forEach((l,i)=>{if(!l)return;const a=E.leve+.4+(i?.28+i*.17:0),b=E.froid+i*.13,k=Math.max(S01(e,a,.12)*(1-S01(e,9.6,.8)),S01(e,b,.1));if(k>0)L.push([l[0],l[1],150,.95*k])});if(e<5)L.push([486,270,190,.55]);if(e>12&&e<14.3)L.push([330,280,150,1]);
  nuit(c,noir(e),L,'#030a20');lant.forEach((l,i)=>{if(!l)return;for(const t of [E.leve+.4+(i?.28+i*.17:0),E.froid+i*.13]){const d=e-t;if(d<0||d>2.4)continue;const fr=t>14;lueur(c,l[0],l[1],fr?190:140,(fr?.95:.75)*Math.exp(-d*1.5),'186,234,250');if(d<.5&&fr)rayons(c,l[0],l[1],[0,.78,1.57,2.35,3.14,3.92,4.71,5.5],e,170,1.1*(1-d/.5),'226,248,252',.05)}});
  if(e>12.1&&e<14.2)lueur(c,326,250,170,.55*bo(e,12.1,12.9,1),'255,190,104');
  SO4.eclats(c,432,GY-6,e-10.5,{n:34,v:520,s:15,seed:911,sol:GY+4,vie:1.2});for(let i=0;i<5;i++)SO4.eclats(c,432,GY-20,e-10.5,{n:3,v:760,s:30,seed:920+i,a0:-2.6,da:2.1,vie:.9});
  flash(c,.7*ec(e,14.5));NF.objectif(c,e,.16+.75*bo(e,14.5,14.7,2.2)+.35*bo(e,10.45,10.6,.7),-430,60,30)}}}
/* ---- II, entrée : la nuit, la rosace derrière elle ; la glace lâche et la lumière entre d'un coup ---- */
{const RO=[415,195],N=pis([[0,.72],[2.9,.62],[4.3,.82],[5.5,.88],[5.6,.05,'d'],[6.8,.15],[8.2,.35],[8.75,.5],[10,.24],[11.7,.18]]);
LU.e2={Z:pis([[0,3.3],[2.95,2.5],[3.3,2.5],[3.8,2.75],[4.6,3.1],[5.1,2.3],[5.55,2.45],[5.9,1.25,'d'],[6.9,1.0],[8.2,1.3],[8.72,1.95,'a'],[9.3,1.85],[10.1,1.0],[11.7,1.05]]),
 X:pis([[0,646],[2.95,630],[4.6,618],[5.1,616],[5.55,618],[5.9,540],[6.9,480],[8.2,540],[8.72,372,'a'],[9.3,376],[10.1,480]]),Y:pis([[0,384],[2.95,140],[4.6,122],[5.1,360],[5.55,366],[5.9,262],[8.2,220],[8.72,352,'a'],[9.3,348],[10.1,270]]),R:pis([[4.6,0],[5.5,.035],[5.7,-.03,'d'],[6.6,0],[8.2,-.02],[8.72,.025],[10.1,0]]),
 sec:[[3.32,5,.35],[3.78,7,.4],[5.6,20,.8],[8.72,6,.4],[10.5,10,.5]],
 dos(c,e){const f=.35+1*bo(e,5.55,5.7,1.6)+.3*S01(e,6.5,2);lueur(c,...RO,430,.62*f,'200,232,246');rayons(c,...RO,[-.5,-.2,.12,.42,.72,1.1,1.6,2.1,2.7,3.4],e,900,.42*f,'214,240,248',.07)},
 lum(e){return{om:pis([[0,.62],[2.4,.42],[4.4,.5],[5.5,.7],[5.65,.1],[7,.2],[8.7,.45],[10,.16]])(e),col:'#040d28',re:1,w:3,src:RO,au:[640,250],rc:'#eefaf8',ch:[318,250,330,.55*S01(e,5.8,1)]}},
 dev(c,e){const L=[[RO[0],RO[1],250,.9*S01(e,1.5,2)],[318,244,230,.95*S01(e,.6,1)],[640,lp(400,130,ez(S01(e,.4,2.6))),lp(150,190,S01(e,2,1))*(1-.35*bo(e,4,4.6,.5)),.95]];if(e>8.3&&e<10.2)L.push([430,410,130,1]);if(e>4.4&&e<5.7)L.push([632,390,170,.95*S01(e,4.4,.5)]);nuit(c,N(e),L,'#020818');
  /* la glace lâche : le souffle, les lances qui passent devant nous */
  const d=e-5.6;if(d>0&&d<1.6){lueur(c,632,GY-20,420,1*Math.exp(-d*4),'226,248,252');for(let i=0;i<7;i++)SO4.eclats(c,628,GY-30,d,{n:4,v:640+60*i,s:22+4*i,seed:930+i,a0:-2.95,da:2.7,vie:1.3});SO4.eclats(c,628,GY-10,d,{n:46,v:620,s:13,seed:941,sol:GY+4,vie:1.5})}
  for(const [t,y] of [[3.32,96],[3.78,110]])SO4.eclats(c,610,y,e-t,{n:14,v:300,s:9,seed:950+y,vie:.9});
  flash(c,.85*ec(e,5.6));if(e>8.7&&e<9.3)lueur(c,430,VY-6,120,.9*Math.exp(-(e-8.72)*6),'236,250,252');NF.objectif(c,e,.12+.8*bo(e,5.6,5.8,1.8)+.3*bo(e,10.5,10.6,.7),-360,90,28)}}}
/* ---- III, entrée : une page, un œil dans le noir ; puis tout ce qui dormait se lève en contre-jour ---- */
{const FE=[494,170],N=pis([[0,.66],[2.8,.7],[3.3,.95],[4.4,.92],[5.1,.4],[5.95,.5],[6.1,.2,'a'],[6.8,.2],[10.2,.14]]);
LU.e3={Z:pis([[0,3.1],[2.8,2.7],[3.35,3.4],[4.4,4.0],[4.65,3.6],[5.35,1.25],[5.95,1.38],[6.14,1.75,'a'],[6.5,1.6],[7.3,1.0],[10.2,1.05]]),X:pis([[0,606],[2.8,610],[3.35,592],[4.65,594],[5.35,560],[5.95,570],[6.14,392,'a'],[6.5,400],[7.3,480]]),Y:pis([[0,318],[2.8,306],[3.35,288],[4.65,284],[5.35,238],[5.95,226],[6.14,340,'a'],[6.5,336],[7.3,270]]),R:pis([[4.6,0],[5.35,-.03],[5.95,-.045],[6.14,.05,'a'],[7.2,0]]),
 sec:[[4.05,3,.3],[5.32,6,.4],[6.12,18,.7]],
 dos(c,e){const f=.35+.9*bo(e,4.9,5.4,1.8);lueur(c,...FE,420,.7*f,'198,230,246');rayons(c,...FE,[.02,.3,.6,.95,1.4,1.9,2.4,2.9],e,900,.42*f,'208,236,246',.07)},
 lum(e){return{om:pis([[0,.34],[2.9,.4],[3.4,.62],[4.5,.66],[5.2,.8],[6.1,.72],[7.2,.14]])(e),col:'#040d2a',re:1,w:2.8,src:FE,au:[700,250],rc:'#e8f8f8',ch:[330,250,340,.5*S01(e,5.6,.8)]}},
 dev(c,e){const o=S01(e,3.35,.4)*(1-S01(e,4.7,.5));nuit(c,N(e),[[604,322,120,.95*(1-S01(e,3,.5))],[640,230,150,.7*(1-S01(e,2.9,.5))],[590,284,46,o],[590,284,110,.6*o],[FE[0],FE[1],330,.95*S01(e,4.7,.5)],[318,244,230,.95],[640,230,300,.7*S01(e,5,.4)]],'#020716');
  lueur(c,590,284,60,.55*o*(.8+.2*Math.sin(e*5)),'170,226,250');const d=e-6.12;if(d>0&&d<1.2){lueur(c,350,370,300,Math.exp(-d*5),'220,244,252');SO4.eclats(c,346,392,d,{n:40,v:560,s:13,seed:961,vie:1.2,sol:GY+4});for(let i=0;i<5;i++)SO4.eclats(c,350,380,d,{n:4,v:720,s:26,seed:970+i,a0:-3,da:2.9,vie:1})}
  flash(c,.7*ec(e,6.12));c.save();const k=c.canvas.width/960;c.setTransform(k,0,0,k,0,0);P3.NV.vol(c,e,bo(e,4.95,5.6,2.4),e<6.1?-120:-760,e<6.1?-90:40,13,2.6);c.restore();NF.objectif(c,e,.1+.5*bo(e,6.12,6.3,1.4),-420,60,22)}}}
/* ---- I, fin : il ne reste qu'une flamme dans la nuit ; elle s'éteint dans son regard, et la porte inonde la terrasse ---- */
{const N=pis([[0,.1],[.5,.35],[1.6,.72],[2.4,.88],[3.7,.92],[4.15,.97],[4.6,.93],[5.6,.6],[7.8,.42]]),LUNE=[560,120],PO=e=>748-30*Math.max(0,e-6)*1.45;
LU.f1={Z:pis([[0,1.5],[.35,2.0],[.58,2.5,'a'],[1.0,2.2],[1.62,2.3],[2.4,3.1],[3.5,3.45],[4.2,3.0],[5.1,1.25],[7.8,1.42]]),X:pis([[0,340],[1,362],[2.4,356],[3.5,362],[4.2,372],[5.1,480],[7.8,540]]),Y:pis([[0,300],[.58,372],[1.0,350],[2.4,318],[3.5,312],[4.2,322],[5.1,262],[7.8,270]]),R:pis([[0,0],[.58,.03],[1.7,0]]),
 sec:[[.02,9,.4],[.56,6,.35],[1.02,6,.4],[1.62,9,.5],[4.9,4,.8]],
 dos(c,e){const f=.5*(1-.6*S01(e,1.5,1));lueur(c,...LUNE,380,.6*f,'206,232,244');rayons(c,...LUNE,[1.2,1.6,2,2.4,2.8],e,800,.3*f,'210,236,246',.06)},
 lum(e,x,y){const p=S01(e,2.1,.7)*(1-S01(e,3.7,.5));return{om:lp(.4,.72,S01(e,.3,1.4)),col:'#050f2c',re:.8,w:2,src:LUNE,au:[x,y-90],rc:'#e6f6f8',ch:[330,300,lp(150,230,p),.25+.75*p]}},
 dev(c,e){const p=bo(e,1.9,2.7,1.4),bat=.93+.07*Math.sin(e*13),x=PO(e),o=ez(S01(e,4.75,2));nuit(c,N(e),[[334,292,lp(210,150,p)*bat*(1-.45*bo(e,3.8,4.2,.8)),.98],[300,330,170,.6],[x,300,480*o,.98*o]],'#02071a');
  lueur(c,334,290,150,.5*p*bat,'255,186,98');
  /* la porte : une fente, puis un flot de lumière et de neige qui court vers nous */
  if(o>0){lueur(c,x,320,420*o+40,.95*o,'214,242,250');rayons(c,x,310,[2.75,2.95,3.12,3.3,3.5,.35,.12,-.15,1.1,1.9],e,820,.75*o,'222,246,252',.055);c.save();const g=c.createLinearGradient(x,0,x-520,0);g.addColorStop(0,'rgba(222,246,252,'+.7*o+')');g.addColorStop(1,'rgba(222,246,252,0)');c.fillStyle=g;c.beginPath();c.moveTo(x-50,VY-28);c.lineTo(x+50,VY-28);c.lineTo(x-160,VY+90);c.lineTo(x-640,VY+90);c.fill();c.restore()}
  SO4.eclats(c,322,VY,e-.56,{n:26,v:420,s:9,seed:981,sol:GY,vie:1.1});
  flash(c,.5*ec(e,0));NF.objectif(c,e,.12+.75*ez(S01(e,4.9,1.4)),-460,40,30)}}}
/* ---- II, fin : une géante à genoux contre la lune, puis une armure vide ---- */
{const RO=[415,195],VIF=()=>CFK.forge.vif(ee+1.62),N=pis([[-.12,0],[.6,.12],[1.0,.3],[1.12,.2,'d'],[2.0,.6],[2.8,.55],[3.55,.86],[4.4,.6],[5.0,.84],[5.7,.86],[6.4,.62]]);
LU.f2={Z:pis([[-.12,1],[.5,1.18],[.95,1.75],[1.14,1.25,'d'],[1.62,1.32,'a'],[2.02,1.38],[2.1,1.55,'d'],[2.55,1.36],[2.88,1.28,'a'],[3.1,1.4],[3.5,2.5],[3.75,2.3],[4.15,1.42],[4.75,1.45],[5.2,2.7],[5.65,2.8],[6.4,1.2]]),X:pis([[-.12,480],[.5,570],[1.0,612],[1.62,560],[2.1,520],[2.88,520],[3.5,556],[3.75,540],[4.15,500],[4.75,480],[5.2,330],[5.65,328],[6.4,470]]),Y:pis([[-.12,270],[.5,250],[1.0,240],[1.14,280],[1.62,262],[2.1,268],[2.55,256],[2.88,270],[3.5,232],[3.75,260],[4.15,290],[5.2,380],[5.65,382],[6.4,270]]),R:pis([[1,0],[1.62,-.03],[2.1,.02],[2.88,-.02],[3.5,0]]),
 sec:[[1.12,14,.6],[1.62,11,.45],[2.08,12,.45],[2.86,17,.7],[4.0,5,.3],[4.45,7,.4],[4.78,9,.45]],
 dos(c,e){const f=(.7+.5*bo(e,2.8,2.95,1))*S01(e,.4,1.6);lueur(c,...RO,430,.6*f,'220,238,246');rayons(c,...RO,[-.45,-.12,.2,.5,.85,1.3,1.8,2.4,3.0],e*.7,920,.42*f,'224,242,248',.07)},
 lum(e){return{om:pis([[-.12,0],[.8,.2],[2.0,.55],[2.86,.86],[3.6,.8],[4.3,.55],[5.4,.45],[6.4,.34]])(e)*(1-.75*VIF()),col:'#040d28',re:1,w:3,src:RO,au:[620,260],rc:'#f2fbf6',ch:[318,250,300,.5+.4*S01(e,4.6,.6)]}},
 dev(c,e){const r=ez(S01(e,4.7,.5))*(1-ez(S01(e,5.7,.7)));nuit(c,N(e),[[RO[0],RO[1],lp(290,150,r),.95*(1-.55*r)],[318,244,240,.95],[600,250,260,.75*(1-S01(e,3.9,1))],[560,400,240,.7*S01(e,3.8,.4)*(1-r)],[316,400,130,r]],'#020818');
  const X=(t,x,n,v,s,z)=>SO4.eclats(c,x,GY-8,e-t,{n,v,s,seed:z,sol:GY+4,vie:1.3});X(1.12,600,50,600,15,991);X(1.62,500,26,420,10,992);X(2.08,440,24,460,10,993);X(2.86,580,46,520,12,994);X(4.45,640,30,420,10,995);
  for(const [t,x] of [[1.12,600],[2.86,560]])for(let i=0;i<5;i++)SO4.eclats(c,x,GY-24,e-t,{n:3,v:620+70*i,s:22+4*i,seed:1000+i+x,a0:-2.95,da:2.7,vie:1.2});
  for(const [t,x,a] of [[1.12,600,.9],[2.08,434,.7],[2.86,570,1]]){const d=e-t;if(d>0&&d<1)lueur(c,x,GY-16,340,a*Math.exp(-d*5),'224,246,252')}
  flash(c,.35*ec(e,1.12)+.4*ec(e,2.86));NF.objectif(c,e,.12+.5*bo(e,1.12,1.3,1)+.5*bo(e,2.86,3,1),-340,70,26)}}}
/* branchements : le cadre du jeu cède au nôtre, la lumière se glisse derrière et devant ses dessins */
const L=()=>LU[cle],cam=c=>{const l=L(),[a,b]=LB.access.get('shake')?secoue(ee,l.sec):[0,0];c.translate(a,b);cadre(c,l.Z(ee),l.X(ee),l.Y(ee),l.R(ee))};
const entoure=(o,k,f)=>{const v=o[k];o[k]=function(...a){return on?f((...b)=>v.apply(o,b),...a):v.apply(o,a)}},rien=()=>{},E3=P3.ENT3;
entoure(TF,'cam',(v,c)=>cam(c));for(const o of [ENT1,SE4.ENT2,E3])entoure(o,'cam',rien);for(const k of ['zoom','sec'])entoure(SE4.FIN2,k,()=>0);entoure(FIN1,'zoom',()=>0);
const autour=(c,f,x,y)=>{L().dos0||0;eclaire(c,f,L().lum(ee,x,y))};
entoure(P1D,'decor',(v,c,...a)=>{v(c,...a);L().dos(c,ee)});entoure(P2D,'pierre',(v,c)=>{v(c);L().dos(c,ee)});
entoure(BR4,'dessine',(v,c,x,y,...a)=>{let u;autour(c,z=>{u=v(z,x,y,...a)},x,y);return u});
entoure(SE4.ENT2,'dessine',(v,c,...a)=>autour(c,z=>v(z,...a)));entoure(SE4.FIN2,'dessine',(v,c,...a)=>autour(c,z=>v(z,...a)));
entoure(E3,'scribe',(v,c,...a)=>{L().dos(c,ee);autour(c,z=>v(z,...a))});
entoure(ENT1,'effets',(v,c,e,ST,out)=>{LU.e1.lant(out.map(o=>o&&o.lant));v(c,e,ST,out)});
entoure(LB.parfait,'draw',(v,c)=>{v(c);L().dev(c,ee)});
return{monte,peint:peintA,LU,quitte(){cle=''},get on(){return on},get cle(){return cle},get e(){return ee},M:()=>M}})();

/* premiers plans des phases I et II (chaînes, blocs, glace de la salle) : ceux de la phase III sont branchés dans accroches.py */
const PREMIER=()=>{for(const [o,fond] of [[P1D,'decor'],[P2D,'fond']]){const d=o[fond],a=o.avant;o[fond]=function(c,...q){LUX.note(c);return d.call(o,c,...q)};o.avant=function(c,...q){LUX.premier(c,()=>a.call(o,c,...q))}}};
