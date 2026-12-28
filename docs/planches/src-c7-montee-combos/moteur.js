/* ================= MC : un combo de la montée, décrit action par action (salles II à VI) =================
   Le combo du Colosse (combo1.js, combo2.js) a fixé les temps et les ratés ; ici ils sont calculés, pour que les cinq autres géants aient exactement les mêmes.
   Une action : {k, d0 (retirée en Facile), d2 (ajoutée en Difficile), plus (secondes ajoutées avant elle), h pf haut hs (la garde, le saut), ca (l'angle du dôme), geste(a, m) les clés du géant, dessin : fond derr dev trac gauche (c, s, a, q, m)}.
   k : 'taper', 'sauter', 'feinte', 'tenir', 'relâcher', 'marteler'. Après mk : a.t le contact (ou l'instant du faux coup), a.g le geste du joueur, a.fin la fin du sort ; tenir : f, f1, e ; relâcher : nb la matière paraît, v l'appui, v0 plein vr vh comme au Colosse ; marteler : f, tc, f1. */
const MC=(()=>{
/* de la fin d'une action au contact de la suivante. D : l'écart du niveau, d : la difficulté */
const TAP={taper:1,sauter:1},ecart=(p,a,D,d)=>{const n=a.k;if(!p)return n==='tenir'?2:n==='relâcher'?2.5:1.65;if(p.k==='feinte')return TAP[n]?1.34:1.6;if(n==='feinte')return TAP[p.k]?.98:1.15;if(n==='relâcher')return p.k==='tenir'?1.5:d===2?1.6:1.5;if(n==='marteler')return 1.75;if(n==='tenir')return TAP[p.k]?REC[d]:1.75;return p.k==='relâcher'?1.35:TAP[p.k]?1.2*D:1.3*D};
const MARTELER={n:[5,6,6],pas:.34};
function combo(C){return{lab:C.lab,
 mk(D,d){const m={g:[],coups:[],chocs:[],sols:[],L:C.actes.filter(a=>!(a.d0&&!d)&&!(a.d2&&d<2)).map(a=>({...a})),lourd:1,C};let p=null,t=0;
  for(const a of m.L){t+=ecart(p,a,D,d)+(a.plus||0);a.t=t;const ch=(u,f)=>m.chocs.push([u,f]);
   if(a.k==='taper')a.g={k:'bloquer',t,h:a.h||84,pf:a.pf,haut:a.haut,lourd:a.lourd};
   else if(a.k==='sauter')a.g={k:'sauter',t:t-SAUTE,imp:t,hs:a.hs};
   else if(a.k==='feinte')a.g={k:'ne rien faire',t:t-.42,t1:t+.3,fe:t};
   else if(a.k==='tenir'){a.f=t;t=a.f1=t+TEN[d];a.e=[a.f-.42,a.f1-.6];a.g={k:'tenir',t:a.f-.12,t1:a.f1,f:a.f,tc:[a.f,a.f+.4,a.f+.8].filter(q=>q<a.f1),ca:a.ca==null?-.5:a.ca};ch(a.f-.3,.45)}
   else if(a.k==='relâcher'){a.v=t;a.nb=t-(a.nait||.95);a.v0=t+.35;a.plein=a.v0+([.95,1.05,1][d]);a.vr=a.plein+[.4,.28,.2][d];t=a.vh=a.vr+.46;a.g={k:'relâcher',t:a.v,t1:a.vr,f:a.v,v0:a.v0,plein:a.plein,ca:-.85};ch(a.vh,.6)}
   else{a.f=t;a.tc=Array.from({length:MARTELER.n[d]},(_,i)=>a.f+.12+i*MARTELER.pas*D);t=a.f1=a.tc[a.tc.length-1]+.12;a.g={k:'marteler',t:a.f,t1:a.f1,tc:a.tc,f:a.f};ch(a.f1+.3,.7)}
   if(TAP[a.k]&&!a.muet)m.coups.push(a.t);for(const [u,f] of a.chocs||[])ch(a.t+u,f);a.fin=t;a.g.a=a;a.i=m.L.indexOf(a);m.g.push(a.g);p=a}
  m.op=t+(p.k==='relâcher'?.8:.75);const per=percerG(m.op);m.g.push(per);if(C.double&&d===2){m.op2=per.t+1.15;m.g.push({...percerG(m.op2),deux:1})}m.per=m.g.filter(g=>g.k==='percer');m.dur=m.per[m.per.length-1].t+.17;return m},
 /* les clés de toutes les actions, à la suite : quand un geste commence, il prend la place de ce qui restait du précédent */
 corps(s,m){if(!m.kp){const G=C.geant,B=[],mets=L=>{if(!L||!L.length)return;const t0=L[0][0];while(B.length&&B[B.length-1][0]>=t0-.01)B.pop();B.push(...L)};for(const a of m.L)if(a.geste)mets(a.geste(a,m));
   if(m.rv)mets(G.ferme(m.fin-1));else{const p=m.per[0];mets(G.ouvre(m.op));if(m.rp){mets(G.ferme(p.t1+.1))}else{mets(G.perce(p.t));if(m.op2){mets(G.ouvre2(m.op2,p.t));m.rp2?mets((G.ferme2||G.ferme)(m.per[1].t1+.1)):mets((G.perce2||G.perce)(m.per[1].t))}}}
   m.kp=OM.piste([[-2,{}],...B],G.base)}const P=m.kp(s);return C.geant.vit?C.geant.vit(P,s,m):P},
 /* le fantôme : ses clés à lui, action par action (`fant`), en écart de son repos ; null quand il se repose */
 fan(s,m){if(m.kf===undefined){const B=[];for(const a of m.L)if(a.fant)B.push(...a.fant(a,m));m.kf=B.length?{f:OM.piste(B,C.fant0),L:m.L.filter(a=>a.fant).map(a=>{const q=a.fant(a,m);return[q[0][0],q[q.length-1][0]]})}:null}return m.kf&&m.kf.L.some(([a,b])=>s>a&&s<b+.1)?[m.kf.f(s),m.kf.f(s-.09)]:null},
 calque(n,c,s,q){for(const a of q.m.L)if(a[n]&&s>a.t-3.2)a[n](c,s,a,q,q.m)},
 fond(c,s,q){this.calque('fond',c,s,q)},
 derr(c,s,A,q){this.calque('derr',c,s,q);const m=q.m,G=C.geant;if(!q.R)return;if(G.ouvert)G.ouvert(c,s,q,m);m.per.forEach((p,i)=>{if(!m.gv.includes(p))return;p.P=G.point(q,i);perceG(c,p.P,p.rate?-1:s-p.t-.07,G.ton)})},
 dev(c,s,A,q){this.calque('dev',c,s,q)},gauche(c,s,m,q){if(q)this.calque('gauche',c,s,q)},trac(c,s,q){this.calque('trac',c,s,q)}}}
/* combien le dôme tient, vu du sort : 1 levé, 0 brisé ou jamais levé */
const kd=(a,s)=>{const g=a.g;return g.nu?0:g.casse!=null?1-w(s,g.casse,g.casse+.12):1};
/* le trait du Veilleur entre par l'ouverture : la lumière crève dedans */
const perceG=(c,p,u,ton)=>{if(u>=0)EF.eclat(c,p,u,.8,51,ton)};
return{combo,kd,MARTELER}})();
