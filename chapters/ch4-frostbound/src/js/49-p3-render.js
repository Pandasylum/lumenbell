/* ---------- phase III : l'image ----------
   P3.render dessine le tour en cours à son instant (S.g3.sg) ; ici, le noir de l'entrée, l'aide visuelle et le nom du boss. */
/* aide visuelle : la frise commune ; un souvenir y est un éclat creux : ne rien faire */
function friseP3(c){const G=S.g3,sg=G.sg;if(S.mode!=='play'||!LB.help.on()||G.passage)return;const t=temps3(),hr=LB.HERO_T.release.min,g={tenir:'hold',relache:'rel',rien:'still'};
  LB.drawRecoveryBar(c,P3.VX,P3.HY,S.pl);
  LB.cue.track(c,P3.VX,P3.HY-LB.CUE_T.y,sg.beats.filter(b=>(!b.res||b.res==='tient')&&GEST[b.k]!=='libre').map(b=>({a:(b.from!=null?b.from+(b.k==='feuillet'?0:CASSE.grace):b.t-(g[GEST[b.k]]&&GEST[b.k]!=='rien'?hr:0))-t,b:b.t-t,g:g[GEST[b.k]]||'tap'})),LB.hero.dur('dodge').act,S.held)}
function peintP3(c,T){const G=S.g3,k=c.canvas.width/W,E=LB.ailes.X,sg=G.sg;c.setTransform(k,0,0,k,0,0);
  if(!G.pret||!sg){c.fillStyle='#04070f';c.fillRect(-E,0,W+2*E,H);return}
  P3.render(c,sg,temps3(),T);
  const n=1-es((T-G.clair)/P3T.entree.clair);if(n>0){c.fillStyle='rgba(4,7,15,'+n+')';c.fillRect(-E,0,W+2*E,H)}
  friseP3(c);
  /* leçon du relâcher : la même consigne qu'aux autres phases, jusqu'au premier réussi */
  if(S.mode==='play'&&!S.d.trial&&LB.consigne.neuf('release')&&sg.beats.some(b=>!b.res&&GEST[b.k]==='relache'&&b.t-temps3()<LB.CONSIGNE_T.avant))LB.consigne('release');
  const X=TXT[3];if(S.mode==='intro')LB.nomPhase(c,T-S.t0-P3T.entree.nom,X.eye(),X.boss(),CHAPTER.color);
  else if(G.passage==='naissance')LB.nomPhase(c,temps3()-P3.NAIT[1],X.eye(),X.boss2(),CHAPTER.color)}
