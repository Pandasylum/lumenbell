/* ---------- musique des scènes de phase (Kevin, 22 déc. 2026) ----------
   Un fichier joué une fois par scène : « musique-s-<k> » dans chapter.json (k de LB.scene.joue). Scène sans fichier : silence, comme avant. Elle tient jusqu'au bout
   (carte comprise) ; elle se tait en 0,3 s quand la scène est passée, abandonnée, au menu, à la pause et dès que le chapitre lance sa musique (LB.scene.tais()).
   S.attend(k) vrai : le décor de la scène n'est pas prêt, la musique attend avec l'image.
   VOL : celui des films. attente : fichier pas encore décodé (ms) ; il part alors à l'endroit de l'image. Décision : docs/decisions/2026-12-23-musique-scenes.md. */
(()=>{
  const T={vol:.7,fondu:.3,attente:3000,pas:60,retard:.15};
  let s=null;
  function tais(){if(!s)return;clearInterval(s.iv);if(s.h)s.h.stop(0,T.fondu/3);s=null}
  function chante(k){tais();if(!LB.audio.ensure())return;let t0=performance.now();const m=s={k,h:null,iv:0};
    const va=()=>{if(s!==m)return;if(S.attend&&S.attend(k)){t0=performance.now();return}const d=(performance.now()-t0)/1000,h=LB.audio.play('musique-s-'+k,{bus:'mus',vol:T.vol,from:d>T.retard?d:0});
      if(h){m.h=h;clearInterval(m.iv)}else if(d*1000>T.attente)clearInterval(m.iv)};
    m.iv=setInterval(va,T.pas);va()}
  const S=LB.scene,joue=S.joue,coupe=S.coupe;
  S.joue=(k,passe,trial)=>{const r=joue(k,()=>{tais();passe()},trial);if(r)chante(k);else tais();return r};
  S.coupe=()=>{tais();coupe()};
  S.tais=tais;Object.defineProperty(S,'musique',{get:()=>s&&s.k});
  for(const o of [LB.menu,LB.pause]){const show=o.show;o.show=(...a)=>{tais();return show.apply(o,a)}}
})();
