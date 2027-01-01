/* ---------- tenir, aux trois phases (planches docs/planches/audit-c2-dessus.html, audit-c2-tenirs.html, audit-c2-tenir-tot.html, validées le 23 déc. 2026 ; docs/decisions/2026-12-23-c2-tenirs.md) ----------
   Un sort tenu ne s'arrête jamais net : dôme levé, il passe dessus et continue (dessin : 49-sur-dome.js) ; sans dôme, il traverse le Veilleur et le touche.
   Relâché trop tôt ou à bout de fatigue : le dôme se brise, le sort tombe et touche. Pris trop tard : le coup est déjà compté, le dôme éclate à l'appui.
   Les vagues de la Voix (wail) et de l'Ancien (wave, lame) se tiennent aussi : même arrivée (ti) qu'avant, puis le temps de passer.
   vague, fond : temps à tenir (s réelles), vague ordinaire et grande lame de fond ; ecart : du dernier instant tenu au coup suivant (poussé s'il tombe plus tôt) ;
   vise : le bouton lève un dôme si le prochain coup est une vague qui arrive dans moins de `vise` s, sinon il esquive (Voix) ou bloque (Ancien) ;
   passe : sans dôme, du contact avec son bord au corps du Veilleur, là où le coup compte (th.sans : depuis quand) ; chute : du dôme brisé au coup ; bord : le dôme compte déjà quand le sort touche son bord ; leve : opacité à partir de laquelle un dôme existe ;
   apres : le dôme reste un instant sous le sort qui s'en va ; lecon : la première vague de larmes, tout premier sort du chapitre, attend le dôme à `lead` s de lui. */
const TENIR={vague:{easy:.42,normal:.6,hard:.6},fond:{easy:.7,normal:1,hard:1},ecart:.45,vise:1.4,passe:.1,chute:.14,bord:.12,apres:.3,
  lecon:{on:{easy:true,normal:true,hard:false},lead:.26},cles:['t0','tl','ti','tw','tb','rc','p1','p2','ret']};
const DOME_R=LB.DOME_FX.r;   // un sort qui balaie se tient jusqu'à ce qu'il ait quitté le bord du dôme
/* un sort produit par P1 ou P2 : ses vagues deviennent des tenirs ; ce qui les suit de trop près est poussé, et tout le reste avec */
function vaguesTenues(T,K){
  const Z=TENIR,vus=new Set(),bouge=(x,e)=>{for(const k of Z.cles)if(typeof x[k]==='number'&&(k!=='tw'||x.k==='toll'))x[k]+=e}   /* tw : une heure pour le glas, une durée pour un éclat */;let d=0,fin=-99;
  for(const x of T.slice().sort((a,b)=>(a.ti==null?a.t0:a.ti)-(b.ti==null?b.t0:b.ti))){
    if(d)bouge(x,d);
    if(x.ti==null||x.done)continue;
    const e=Math.max(0,fin+Z.ecart-x.ti);
    if(e>0){d+=e;
      if(x.k==='rafter'||x.k==='lame'){x.ti+=e;if(x.tb)x.tb+=e;x.pousse=e}   // la planche part quand la vague arrive : elle tombe seulement plus tard
      else bouge(x,e)}
    if(x.cb&&!vus.has(x.cb)){vus.add(x.cb);x.cb.t0+=d;x.cb.end+=d;x.cb.tis=x.cb.tis.map(v=>v+d)}   // le geste de l'ancre suit ses coups
    if(x.k==='wail'||x.k==='wave'||x.vg!=null){const L=x.vg?Z.fond:Z.vague;x.vg=x.vg||0;fin=x.ti+L[K];
      Object.assign(x,{hold:true,ta:x.ti,tb:fin,ts:x.tl==null?x.ti:x.tl,dir:x.ill?1:-1,pas:L.normal});x.D=x.tb-x.ts}}   // pas : le temps que la vague met à passer, le même partout
  return T}
/* phases I et II : le prochain coup est-il une vague ? c'est lui qui décide du geste */
function viseTenir(){let n=null,a=1e9;for(const h of S.threats){if(h.done||h.real===false)continue;const t=h.hold?h.ta:h.ti;if(t==null||t<=gt-.02&&!(h.hold&&gt<=h.tb))continue;if(t<a){a=t;n=h}}
  return!!n&&!!n.hold&&a-gt<TENIR.vise}
/* où le sort pesait sur le dôme : c'est de là qu'il éclate (angle, 0 à droite, PI à gauche) */
const angleChoc=th=>th.k==='wheel'?Math.PI*.5:th.ts==null?Math.PI*.42:Math.acos((th.dir===1?-1:1)*lerp(.65,-1,clamp((gt-th.ta)/(th.tb-th.ta),0,1)));
/* S.brise {t, k, h, bleu} : depuis quand, opacité du dôme brisé, angle du choc, bleu ou ambre (il prévenait de la fatigue) */
function briseDome(th,k,bleu,eclats){S.brise={t:gt,k,h:angleChoc(th),bleu};if(!eclats)return;S.domeBurst=gt;play('shatter');burst(HX,GY-50,28,'#bff0ff',8,.7);burst(HX,GY-50,12,'#ffffff',5,.5)}
const domeTombe=()=>!!S.brise&&gt-S.brise.t<TENIR.chute;
/* le tenir est-il raté ? 0 non, 1 le dôme vient de se briser et le sort tombe, 2 il touche. Sans dôme, la règle du jeu suit son cours */
function domeRate(th){if(th.safe||th.sans!=null)return 0;
  if(th.br==null){const a=domeAlpha();if(gt<th.ta-(th.ts!=null?TENIR.bord:0)||gt>th.tb)return 0;if(S.held&&a>0){th.dk=a;return 0}if(!th.dk)return 0;
    const fat=S.domeBurst!=null&&gt-S.domeBurst<.1;th.br=gt;briseDome(th,th.dk,!fat&&!domeWarn(),!fat)}
  return gt<Math.max(th.ta,th.br+TENIR.chute)?1:2}
/* trop tard : le sort l'a touché et passe encore. L'appui lève un dôme qui éclate aussitôt ; rien ne se tient, un seul coup compté */
function domeTard(){const th=S.threats.find(h=>h.hold&&(h.res==='hit'||h.sans!=null)&&gt<=h.tb);if(!th)return false;if(!th.res)th.sans=-99;   /* il allait le toucher : le coup compte tout de suite */if(!th.tard){th.tard=1;briseDome(th,0,true,true)}return true}
