/* ---------- Prologue: the silent coast (chapters/ch2-silent-bells/CH2-SPEC.md, intro) ---------- */
/* intro in the series frame (LB.cine, shared/js/24-cine.js, as in Ember Bridge): one shot per carton, durations in CINE_D
   (6 to 7 s, as in Chapter I); the module fades each carton in and out (LB.CINE_T.fade), shows the caption under the image
   and the Skip button; then the title shot (no caption). Shots: A the coast in the mist, B the dark Lighthouse out at sea,
   C the beach with the boats that no longer go out, D the Lighthouse's empty belfry, a turquoise glimmer up there; E (title) the
   Watcher seen from behind on the shore. */
/* carton durations of this chapter (s): intro A to E, outro (epilogue) 1 to 5 */
const CINE_D={intro:[6,7,7,7,6],outro:[7,6,6,7,7]};
const PRO_T={walk:1.4,titleAt:.6};
const PRO_SHOTS=CINE_D.intro.slice(0,4).reduce((a,d)=>(a.push(a[a.length-1]+d),a),[0]);   // starts of A, B, C, D, E
const PRO_TITLE=PRO_SHOTS[4]+PRO_T.titleAt;
const PCAP_TXT=()=>[_('On the coast, the mist no longer lifts.','Sur la côte, la brume ne se lève plus.'),
  _('Out at sea, the Drowned Lighthouse stands dark. For centuries, its light guided the ships.','Au large, le Phare Noyé se dresse, éteint. Pendant des siècles, sa lumière a guidé les navires.'),
  _('The ships no longer come back. The fishermen have pulled their boats up onto the sand. They say the sea keeps what it takes.',"Les navires ne reviennent plus. Les pêcheurs ont tiré leurs barques sur le sable. Ils disent que la mer garde ce qu'elle prend."),
  _('They say its keeper is still up there, keeping watch.','On dit que sa gardienne veille encore là-haut.')];
const PSFX=[[0,'swell'],[2,'foghorn'],[PRO_SHOTS[1],'rumble'],[PRO_SHOTS[1]+1.5,'crackedBell'],[PRO_SHOTS[2],'swell'],[PRO_SHOTS[2]+.8,'boats'],[PRO_SHOTS[3],'glints'],[PRO_SHOTS[3]+1.5,'lanternHum'],
  [PRO_SHOTS[4]+.35,'sandStep'],[PRO_SHOTS[4]+.85,'sandStep'],[PRO_SHOTS[4]+PRO_T.walk,'land'],[PRO_TITLE+.4,'sting']];   // A : corne de brume au loin ; B : « aucune cloche ne lui répond » (cloche fêlée) ; C : bateaux qui grincent ; D : la lueur vibre ; E : pas du Veilleur sur le sable
/* the shots are drawn by CDA.intro (82-cine-da.js, 83-cine-plans-intro.js): the Stone Lighthouse of the game, the Watcher seen from behind in the title shot */
function drawPrologue(t){t=Math.max(0,t||0);   // the frame's first tick can come with a slightly negative time (rAF stamp earlier than play()): no shot -1, no NaN
  const shot=PRO_SHOTS.filter(s=>t>=s).length-1;
  CDA.intro(shot,t-PRO_SHOTS[shot]);
  // the series title (LB.title, as in Chapter I); captions, fades and cuts are the frame's (LB.cine)
  LB.title(ctx,t,PRO_TITLE,{col:CH_COL[2],sub:_('Chapter II · Silent Bells','Chapitre II · Silent Bells')});
  if(!LB.prep.actif())PSFX.forEach((c,i)=>{if(t>=c[0]&&once('pfx'+i))MUSIC.fx(c[1])});
}
