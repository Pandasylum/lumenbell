/* ---------- le dôme, dans les trois phases (docs/GRAMMAIRE-SORTS.md ; planche docs/planches/audit-c4-tenirs.html ; docs/decisions/2026-12-23-c4-tenirs.md) ----------
   Relâché trop tôt, ou à bout de fatigue : il se brise tout de suite, le sort se referme sur le Veilleur, puis le touche. Trop tard : le coup est déjà compté, l'appui lève un dôme qui éclate aussitôt.
   chute : du dôme brisé au coup ; boule : du vortex qui cède au coup ; serre, rend : de combien ce qui tourne autour de lui se resserre, et le temps de reprendre sa place ; colle : le souffle colle à lui sans dôme ;
   angle : d'où il éclate ; abat : une lame ou une page qui l'a touché pèse encore ce temps ; fin : relâché dans ce dernier instant, c'est tenu ;
   grace : pour lever le dôme sous ce qui l'entoure sans le toucher encore, rien pour ce qui frappe ; ambre : part de la fatigue où le dôme prévient. */
const CASSE={chute:.14,boule:.2,serre:.62,rend:.5,colle:.5,angle:-1.2,abat:.3,fin:.12,grace:.3,ambre:.75};
/* S.brise {t, bleu} : le dôme brisé ; S.serre : depuis quand le sort se referme ; S.passe {e, vu} : un sort tenu l'a touché et passe encore jusqu'à e ; S.amb : le dôme prévient */
const ft0=()=>Math.max(S.pressT,S.fat0||0);   /* la fatigue part de l'appui, ou du dernier tenir réussi */
const alerteC4=()=>{if(S.held)S.amb=gt-ft0()>CASSE.ambre*fat();return!!S.amb};
function domeBrise(bleu){if(S.brise&&S.brise.t===gt)return;S.brise={t:gt,bleu:bleu||!alerteC4()};son('dome')}
const passeC4=e=>{S.passe={e}};
function tardC4(){const r=S.passe;if(!r||gt>r.e)return false;if(!r.vu){r.vu=true;domeBrise(true)}return true}
/* le tenir : pris (bouton gardé, ou appui qui vient de lever la garde), lâché avant la fin (instant f), brisé (vrai quand le sort l'atteint), réussi (arrêt simple : ni parfait, ni série rompue) */
const tenuC4=()=>S.held&&(gt-S.pressT>=LB.HERO_T.release.min||LB.hero.stops(S.pl)),lacheC4=(q,f)=>q.brise!=null||!S.held&&gt<f;
function briseC4(q){if(q.brise==null){q.brise=S.serre=gt;domeBrise()}return gt>=q.brise+CASSE.chute-1e-6}
const arretC4=(x,y)=>{son('arret');LB.contre.note(x,y,VY+4,false)},visees=L=>L.filter(q=>q.g!=='tenir'&&q.g!=='rien').length;   /* visees : les coups qui comptent pour un critique */
/* bouton déjà tenu quand un tenir devient le prochain coup : le dôme se lève, une fois retombé s'il sautait. k : ce que le dôme fait, tenir, ou absorber un vortex (vrai quand il vient de se lever) */
function leveC4(G,saut,k){if(!S.held||gt-S.pressT<LB.HERO_T.release.min||G.charge||G.act.some(a=>a.k==='tenir'?a.rel==null:a.k!=='block'&&gt-a.t0<saut))return false;G.act.forEach(a=>{if(a.rel==null)a.rel=gt});G.act.push({k:k||'tenir',t0:gt,rel:null});return true}
/* un vortex que personne n'absorbe : passé la grâce, il se referme ; il touchera à l'instant e, et le dôme n'a plus le temps de se lever */
const perduC4=(b,T,e)=>{if(!b.perdu&&gt>e-T.ferme+CASSE.grace){b.perdu=true;passeC4(e)}};
/* à bout de fatigue */
function cedeC4(G){domeBrise();S.held=false;G.act.forEach(a=>{if(a.rel==null)a.rel=gt});$('ward').classList.remove('down')}
/* l'image : le dôme entier, qui prévient, ou ses éclats, dans sa couleur */
const eclateC4=()=>{const u=S.brise?gt-S.brise.t:-1;return u>=0&&u<LB.DOME_CRUSH?u:-1};
function domeC4(c,x,y,a,T){const u=eclateC4();if(u>=0)LB.domeCrush(c,x,y,LB.DOME_FX.r,u/LB.DOME_CRUSH,{ca:CASSE.angle,bleu:S.brise.bleu});else if(a>0)LB.drawDome(c,x,y,{a,t:T,warn:alerteC4()})}
/* rayon de ce qui tourne autour de lui (1 : sa place) ; rayon du souffle : il s'écarte autour du dôme, il colle à lui quand il n'y en a pas ; un dôme levé depuis la dernière casse compte comme neuf */
const pinceC4=()=>{const u=S.serre!=null?gt-S.serre:-1;return u<0?1:1-CASSE.serre*(u<CASSE.chute?Math.pow(u/CASSE.chute,2):1-es((u-CASSE.chute)/CASSE.rend))};
/* personne sous le dôme : ce qui tourne se referme sur lui, puis touche ; b.pince, une seule fois. Un dôme levé à temps le repousse */
const serreC4=(b,t,e)=>{if(tenuC4()){if(b.pince)S.serre=null;return}if(!b.pince&&t>=e-CASSE.chute){b.pince=true;S.serre=gt}};
/* ce que le dôme porte : 1 levé, 0 absent ou brisé ; q garde la dernière valeur, le sort finit sur ce qu'il a trouvé */
const porteC4=(q,fin)=>{if(!fin||q.kd==null){const u=S.brise&&!(S.held&&S.pressT>S.brise.t)?gt-S.brise.t:-1;q.kd=S.held&&!(u>=0&&u<CASSE.chute)?LB.domeAlpha(gt-S.pressT):u>=0?Math.max(0,1-Math.pow(u/CASSE.chute,2)):0}return q.kd};
const colleC4=(R,T)=>{if(T<R.h1-CASSE.fin||R.kd==null){const u=S.brise&&!(S.held&&S.pressT>S.brise.t)?gt-S.brise.t:-1,a=S.held?LB.domeAlpha(gt-S.pressT):0;R.kd=1-CASSE.colle*(u>=0?Math.pow(cl(u/CASSE.chute),2):Math.pow(1-a,3))}return R.kd};
