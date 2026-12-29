/* ---------- LB.pub : pubs CrazyGames (build LB_DEMO=1 LB_CRAZY=1 seulement ; aucune autre version ne porte ce fichier) ----------
   Decisions de Kevin (29 dec. 2026) : docs/decisions/2026-12-29-pubs-crazygames.md. Une pub ne s'ouvre que sur un bouton de carte, jamais en combat.
   Toutes les durees sont ici (secondes). */
LB.PUB_T={
  grace:240,        /* temps de jeu avant la premiere pub */
  defaite:240,      /* a la defaite : au moins ce temps de jeu depuis la derniere pub */
  sansDefaites:0,   /* defaites sans pub contre chaque boss ; 0 = regle eteinte (2 = rien aux deux premieres) */
  attente:6,        /* la pub ne commence pas : le jeu continue */
  duree:120         /* la pub ne finit pas : le jeu continue */
};
LB.pub=(()=>{
  const T=LB.PUB_T,sdk=()=>window.CrazyGames&&window.CrazyGames.SDK;
  let pret=false,occupe=false,muet=false,joue=false;
  /* horloge de jeu (page visible) et derniere pub : gardees d'une page a l'autre (hub, chapitres) */
  const lire=()=>{try{return JSON.parse(sessionStorage.getItem('lb-pub'))||{}}catch(e){return{}}};
  const M=Object.assign({t:0,pub:-1e9,def:{}},lire());
  const garder=()=>{try{sessionStorage.setItem('lb-pub',JSON.stringify(M))}catch(e){}};
  /* le son : coupe pendant la pub et quand CrazyGames le demande (la pause du jeu ne le relance pas) */
  const hold=LB.audio.hold;let pause=false,son=false;
  const couper=()=>hold(pause||muet||son);
  LB.audio.hold=on=>{pause=on;couper()};
  function reglages(s){muet=!!(s&&s.muteAudio);couper()}
  const essai=f=>{try{f()}catch(e){}};
  essai(()=>{const p=sdk().init();Promise.resolve(p).then(()=>{pret=true;essai(()=>{const g=sdk().game;reglages(g.settings);g.addSettingsChangeListener(reglages)})},()=>{})});
  /* gameplayStart / gameplayStop : joue = un combat a l'ecran, sans menu, carte, pause ni film */
  setInterval(()=>{if(!pret)return;
    let j=false;essai(()=>{const c=document.getElementById('cine');j=!!LB.card.el.ov&&!occupe&&!LB.menu.visible()&&!LB.card.visible()&&!LB.pause.visible()&&!(c&&!c.hidden)});
    if(j!==joue){joue=j;essai(()=>sdk().game[j?'gameplayStart':'gameplayStop']())}},250);
  setInterval(()=>{if(!document.hidden&&!occupe){M.t++;garder()}},1000);
  /* rien ne passe pendant une pub : ni clic ni touche */
  ['keydown','keyup'].forEach(n=>window.addEventListener(n,e=>{if(occupe){e.preventDefault();e.stopImmediatePropagation()}},true));
  function montrer(suite){
    occupe=true;
    const v=document.createElement('div');v.id='lbPub';v.style.cssText='position:fixed;inset:0;z-index:2147483647;cursor:wait';document.body.appendChild(v);
    let fini=false,minut=0;
    const fin=vue=>{if(fini)return;fini=true;clearTimeout(minut);v.remove();occupe=false;son=false;couper();if(vue){M.pub=M.t;garder()}suite()};
    minut=setTimeout(fin,T.attente*1000);
    try{sdk().ad.requestAd('midgame',{
      adStarted:()=>{if(fini)return;clearTimeout(minut);minut=setTimeout(()=>fin(true),T.duree*1000);son=true;couper()},
      adFinished:()=>fin(true),
      adError:()=>fin(false)})}catch(e){fin(false)}
  }
  /* genre : 'phase' (on passe a la phase suivante) ou 'defaite' (on recommence) ; suite : ce que fait le bouton */
  function passer(genre,cle,suite){
    if(occupe)return;
    let ok=pret&&M.t>=T.grace;
    if(genre==='defaite'){const n=M.def[cle]=(M.def[cle]||0)+1;garder();ok=ok&&n>T.sansDefaites&&M.t-M.pub>=T.defaite}
    if(ok)montrer(suite);else suite();
  }
  return{passer,get occupe(){return occupe},horloge:M};
})();
/* les boutons des cartes de phase et de defaite (o.pub, pose par le build) */
{const show=LB.card.show;
  LB.card.show=o=>{if(o.pub){const k=location.pathname+'|'+o.title,g=o.pub,enveloppe=f=>f&&(()=>LB.pub.passer(g,k,f));
      const menu=o.onMenu;o=Object.assign({},o,{onGo:enveloppe(o.onGo),onGo2:enveloppe(o.onGo2),onMenu:menu&&(()=>{if(!LB.pub.occupe)menu()})})}
    show(o)}}
/* CrazyGames gere le plein ecran (bouton interdit) ; liens d'achat sur PC seulement */
LB.affichage.utile=()=>false;
if(LB.coarse){const s=document.createElement('style');s.textContent='#buyBtn{display:none!important}';document.head.appendChild(s)}
