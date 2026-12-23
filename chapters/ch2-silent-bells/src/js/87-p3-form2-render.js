/* ---------- Form II: L'Éclaté ---------- */
const ECY=GY-200;
/* the Watcher's finisher: a chain of lightning, then a pillar through the window */
const ZAPS=[.5,.72,.94,1.16,1.38,1.6,1.8];
const CSFX=(()=>{const L={'1:in':[[0,'rumble'],[.05,'hatchGroan'],[.1,'bilge'],[CINE_A.fall.t+.1,'whoosh'],[CINE_A.fall.t+CINE_A.fall.d,'step'],[CINE_A.pas.t,'anchorDrag'],[CINE_A.shadow.t,'heart'],[CINE_P2.slung+.05,'draw'],[CINE_P2.slung+.75,'whoosh'],[CINE_P2.slung+CINE_P2.slam,'slam'],[CINE_P2.slung+CINE_P2.slam,'plant'],[CINE_P2.slung+CINE_P2.slam+.05,'bellBig'],[CINE_P2.title,'sting']],
  '1:out':(M=>[[M.ancre,'chainSlip'],[M.ancre+M.dA,'plant'],[M.jambe,'crackRun'],[M.glisse,'chainSlip'],[M.choc,'slam'],[M.choc,'plant'],[M.choc+.03,'bellBig'],[M.choc+.1,'rumble'],[M.toll,'tollLast'],[M.toll+.9,'hush'],[M.toll+1.5,'lanternHum']])(CINE_A.mort),
  '3:in':[[1.6,'heart'],[3.5,'burst'],[3.7,'creature'],[9.2,'plant'],[9.3,'creature'],[10.1,'ignite'],[11.7,'beam'],[12.3,'sting']],
  '3:out':[[.5,'thunder'],[.7,'scream'],[4.4,'fallWhine'],[5,'stars'],[6,'dissolve'],[8.3,'sting']]};
  {const P=CINE_A.pas;for(let i=0;i<P.n;i++){const u=P.t+(i+P.u)*P.d;L['1:in'].push([u,'step'],[u+.04,'chainStep'])}}
  /* 3:in : un « clank » par pièce posée, aux instants de la maquette A16 (départ + durée de LISTE, 42-p3-da.js) ; ajoutés au premier son de la scène (cineSfx) */
  Object.values(FALL).forEach(F=>L['3:out'].push([F.ft+.55,'chunk']));
  return L})();
/* la Voix entre : ses passages d'un miroir à l'autre, les éclats qui se posent, la glace qui cède par à-coups, son chant */
CSFX['2:in']=(E=>[[.2,'step'],[.65,'step'],[1.1,'step'],[.3,'weepFar'],[E.arche[0],'echoArrive'],...[1,5,9,13].map(i=>[E.passe[0]+i*E.passe[1]*.8,'glints']),...[0,3,6,9].map(i=>[E.eclats[0]+i*E.eclats[1]+E.eclats[2],'ringTink']),
  [E.fond[0],'swell'],[E.paume[0]+E.paume[1],'heart'],...[0,.33,.66].map(k=>[E.fele[0]+k*E.fele[1],'crackGlass']),[E.cede,'shatter'],[E.cede+.12,'glassRain'],[E.reflet[0],'echoArrive'],[E.titre,'sting'],[E.chant[0]+.05,'voice'],[E.chant[0]+.12,'bellHit']])(EV.EZ);
/* la Voix meurt : la lumière dans le miroir, les pleurs, chaque miroir de la salle qui s'éteint, sa lanterne dans l'eau, la trappe */
CSFX['2:out']=((V,p)=>[[.3,'charge'],[p-1.12,'throw'],[p-.96,'impactLight'],[p-.9,'overload'],[p,'crackGlass'],[p+.02,'glints'],[p+V.larmes[0],'weepFar'],...V.fac.map(f=>[p+f[0],'ringTink']),...CINE_V.die.order.map((si,o)=>[p+V.miroirs[0]+o*V.miroirs[1],'glints']),
  [p+V.reflet[0],'echoArrive'],[p+V.eclat,'wailLast'],[p+V.eclat,'shatter'],[p+V.eclat+.1,'glassRain'],[p+V.lanterne+V.chute,'lanternSplash'],[p+V.lanterne+V.chute+.05,'flameDim'],[p+V.lanterne+V.chute+.2,'lanternSink'],[p+V.trappe-.9,'hatchGroan'],[p+V.trappe,'rumble'],[p+V.trappe+.2,'bilge']])(MV.VZ,MV.PRE);
CSFX['3:out']=[[0,'charge'],...ZAPS.map(z=>[z,'zap']),[1.95,'swell'],[2.7,'thunder'],[2.72,'explosion'],[2.9,'scream'],[5.3,'whooshDown'],[5.7,'bellBig'],[5.75,'plant'],[5.9,'fallWhine'],[7.5,'dissolve'],[7.6,'stars'],[9.2,'sting'],[9.2,'crackedBell'],[10,'hush'],[10.4,'tideFar']];   // la mort A12 entière (le coup de grâce du Veilleur compris) ; les pièces sont déjà au sol (Glas) : seule la grande cloche tombe
CSFX['3:p2']=[[0,'rumble'],[.3,'burst'],[.82,'chunk'],[.85,'bellHit'],[1.12,'chunk'],[1.3,'bellBig'],[1.36,'chunk'],[1.52,'clank'],[2.4,'clank'],[2.45,'heart'],[2.74,'clank'],[2.96,'step'],[3.1,'creature'],[3.2,'chainStep'],[3.45,'chainStep'],[3.7,'chainStep'],[3.95,'refill'],[4.05,'burst'],[4.34,'creature'],[5.0,'step'],[5.62,'chainSlip'],[6.42,'chainSlip'],[6.52,'clank'],[7.02,'clank'],[7.48,'clank'],[7.36,'chainSlip'],[8.06,'bellSoft'],[8.34,'bellSoft'],[7.98,'chunk'],[8.42,'chainSlip'],[8.7,'clank'],[8.86,'chunk'],[9.14,'clank'],[9.68,'bellBig'],[9.9,'creature'],[10.1,'bellChime']];   // calés sur 86-cine-fond-naissance.js : la tour casse, la lanterne tombe et rebondit, ça cogne dedans, elle se hisse, sort, hurle, puis chaque pièce arrachée (PR : départ, arrivée) et le défi
/* secousse des entrées et fins de phase de l'Ancien : chaque coup lourd du son secoue l'écran (celles de la phase III viennent de leur scène) */
const CSHAKE={explosion:20,plant:11,slam:16,bellBig:12,crackedBell:12,shatter:10,chunk:5,impactLight:8,thunder:14},CSHAKE_KEYS={'1:in':1};
function cineSfx(t,key){if(key==='3:in'&&!CSFX.inClank){CSFX.inClank=1;DA3().X.LISTE.forEach(l=>{if(l[0]!=='cape')CSFX['3:in'].push([l[4]+l[5],'clank'])})}  const L=CSFX[key];if(!L)return;L.forEach((c,i)=>{if(t>=c[0]&&once('fx'+i)){MUSIC.fx(c[1]);if(CSHAKE_KEYS[key]&&CSHAKE[c[1]])S.shake=Math.max(S.shake,CSHAKE[c[1]])}})}
function cineBoss(){
  const t=gt-S.cine.t0,k=S.cine.k,ph=S.phase;
  cineSfx(t,ph+':'+k);
  if(ph===2){k==='in'?EV.entree(t):MV.mort(t);return}   // the Voice (shown as Phase I): 86-cine-voix-entree.js, 86-cine-voix-mort.js
  /* ===== Rust King (shown as Phase II) ===== */
  if(ph===1){CA[k==='in'?'entree':'mort'](t);return}   // 86-cine-ancien.js
  /* ===== Drowned Beacon (Phase III) ===== */
  if(ph===3&&k==='in'){DA3().heros(t);cineGuard(t);S.heroDY=0;pharEntree(t);return}   // maquette A16 : la Sans-Fond sort de la carcasse et bâtit le Phare (84-cine-phases.js, 42-p3-da.js) ; le geste appris reste celui du jeu
  if(ph===3&&k==='out'){pharMort(t);return}   // maquette A12 : la mort reprise après le Glas, puis le plan final (45-p3-form2-da.js)
  if(ph===3&&k==='p2'){pharNaissance(t);return}   // une seule scène : le Phare s'effondre, la Sans-Fond sort de la lanterne et s'arme (86-cine-fond-naissance.js)
}
function cineOverlay(){
  const t=gt-S.cine.t0,k=S.cine.k,ph=S.phase;
  /* lot 8 : plus d'éclair blanc plein écran ; la nuit se referme derrière les personnages (cineNuit, 84-cine-phases.js) */
  if(ph===2&&k==='in')title(t,EV.EZ.titre,PH[2].eye(),PH[2].boss(),CH_COL[2]);
  if(ph===2)fadeAll((k==='in'?EV:MV).noir(t));
  if(ph===1)CA.voile(t,k);
  if(ph===3&&k==='in')title(t,12.3,PH[3].eye(),_('The Drowned Lighthouse','Le Phare Noyé'),CH_COL[2]);
  if(ph===3&&k==='p2'){const shat=_('The Bottomless','La Sans-Fond');title(t,CINE_PH.p2.nom,PH[3].eye(),shat,CH_COL[2])}
  /* bandes cinéma et fondus des cinématiques du Phare (au-dessus de tout, Veilleur compris) */
  if(ph===3&&k==='in'&&t<.8)fadeAll(1-t/.8);
  if(ph===3&&k==='p2'){const B=CINE_PH.p2.bars,L=CINE_LEN[3].p2;CFX.bandes(ctx,eio(clamp(t/B[0],0,1))*(1-eio(clamp((t-(L-B[1]))/B[1],0,1))))}
  if(ph===3&&k==='out'){const O=CINE_PH.out,L=outMortLen(),u=t-L-O.fade;if(t>=L&&u<0)fadeAll((t-L)/O.fade);if(u>=0){CFX.bandes(ctx,1);if(u<.5)fadeAll(1-u/.5)}}
}
