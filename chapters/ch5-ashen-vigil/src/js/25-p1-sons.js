/* ---------- les bruits de la phase I : [moment (table SFX), instant, force, hauteur] ----------
   Instants dans le temps de dessin du plan (22-p1-plans.js), lus sur ses propres gestes : un son suit son image, quelle que soit la cadence. Un bruit d'élan part un peu avant le contact ; le contact lui-même est joué par le combat (arret, touche, impact).
   SONS5[phase][plan](B, o) : B les gestes, o l'ouverture. bras : la barrière du Difficile (protege). fin : les contres de rage et d'ultime, comptés depuis le départ du contre (s) et depuis le choc (d) */
const SON_T={elan:.24,fouet:.36,vague:.75};
const SONS5={p1:{
  baton:B=>[['elan',B[0].t-SON_T.elan],['elan',B[1].t-SON_T.elan,1,1.12]],
  chaine:B=>[['tend',B[0].t-1.1,.7],['fouet',B[0].t-SON_T.fouet],['fouet',B[1].t-SON_T.fouet,1,1.1]],
  vague:B=>[['cendre',B[0].c-SON_T.vague],['cendre',B[0].c+.35,.7,1.1],['elan',B[1].t-SON_T.elan,.8],['elan',B[2].t-SON_T.elan,1,1.12]],
  rassemblee:B=>[['appel',B[0].c-1.4],['cendre',B[0].c-1.1,.7,1.15],['lache',B[0].t],['choc',B[0].t+RV.H,.8],['plante',B[1].t-.5],['sillon',B[1].t-.44]],
  rage1:B=>[['plante',.96],['gronde',1],['brise',1.76],['elan',B[0].t-SON_T.elan],['poing',4.37],['sillon',4.42],['elan',B[2].t-SON_T.elan,1,1.12],['cendre',B[3].c-SON_T.vague],['cendre',B[3].c+.35,.7,1.1],['elan',B[4].t-SON_T.elan,1.2,.9],['lourd',B[4].t-.02]],
  rage2:B=>[['tend',1.3],['arrache',1.85],['fouet',B[0].t-SON_T.fouet,1,.9],['chaine',B[0].t,.7],['fouet',B[1].t-SON_T.fouet,1,.96],['chaine',B[1].t,.7],['fouet',B[2].t-SON_T.fouet,1.1,.86],['cendre',B[3].c-SON_T.vague],['fouet',B[3].c+.1,.7],['cendre',B[3].c+.35,.7,1.1],['fouet',B[3].c+.7,.7,1.08],['fouet',B[4].t-SON_T.fouet,1.2,.82],['lourd',B[4].t-.02]],
  relais:B=>[['brise',.36],['elan',B[0].t-SON_T.elan],['poing',2.52],['sillon',2.57],['elan',B[2].t-SON_T.elan,1,1.12]],
  ultime:B=>[['pose',2.02],['gronde',1.2,.8],['elan',B[0].t-SON_T.elan,1.2,.9],['elan',B[1].t-.3,1.2,.8],['cendre',B[1].t-.2,.7,1.2],['elan',B[2].t-SON_T.elan,1.1],['plante',B[3].c-.72,1.2],['gronde',B[3].c-.7,.6,1.15],['cendre',B[3].c-SON_T.vague],['cendre',B[3].c+.35,.8,1.1],['elan',B[4].t-SON_T.elan,1.3,.85],['lourd',B[4].t-.02,1.2]]},
 bras:T=>[['arrache',T-.62],['poing',T-.32],['pave',T-.02]],
 fin:{bras:(s,d)=>[['charge',s+.02],['feu',s+.3],['brise',d-.02,1.1],['foyer',d],['eboule',d+.12],['bloc',d+.5],['bloc',d+.72,.7,1.15]],
  chaine:(s,d)=>[['charge',s+.02],['tend',s+.12],['feu',s+.3,.8],['fouet',d-.34,1.2,.86],['lourd',d-.02,1.2],['brise',d,.8,1.1],['chaine',d+.42],['chaine',d+.75,.6,1.12]],
  cendre:(s,d)=>[['charge',s+.02],['poing',s+.28],['feu',s+.32],['foyer',d-.04,1.3],['lourd',d-.02],['jet',d+.04],['verre',d+.05,.8],['couve',d+.7],['cendre',d+1.1,.5,.8]]}};
/* tous les bruits d'un plan. Un instant absent (LOIN) ne sonne jamais */
const sonsDe=(p,ph)=>{const f=(SONS5[ph]||{})[p.id],o=p.ouv,L=f?f(p.beats,o):[],F=o&&o.fin&&SONS5.fin[o.fin];return L.concat(F&&present(o.hit)?F(o.ts,o.hit):[]).filter(s=>s[1]>=0&&present(s[1])).sort((a,b)=>a[1]-b[1])};
/* lecteur : joue ce que l'heure u vient de passer ; rien si l'on a sauté par-dessus (passer une scène, reprise) */
const LECT={retard:.3},lecteur=()=>{let de=null,u0=0;return(cle,u,L,joue)=>{if(de!==cle){de=cle;u0=u-.05}if(u<=u0)return;for(const s of L)if(s[1]>u0&&s[1]<=u&&u-s[1]<LECT.retard)joue(s);u0=u}};
