/* ---------- LB.seuil : l'entrée dans une tour depuis le Hub (Kevin, 29 déc. 2026 ; docs/decisions/2026-12-29-rythme-cines.md) ----------
   La page s'ouvre sur un fond fixe ; rien d'animé ne tourne dessous. La scène du menu et l'intro (si elle n'a pas été vue) s'y préparent, puis le menu paraît, déjà peint.
   À chaque entrée dans une tour (la première fois le chemin se dessine ; ensuite, d.revu, il est tracé et elle se déplie plus vite), la carte des Flèches (LB.carte, le même code qu'au Hub, pris dans carte-vue.js) se déplie par-dessus : le travail attend qu'elle soit immobile,
   et elle reste tant qu'il n'est pas fini. Un appui l'amène tout de suite à sa fin. Sans carte : le menu et le début de l'intro seulement, la suite se prépare pendant le film, jamais sous le menu.
   - Le Hub laisse la carte due dans sessionStorage (LB.SEUIL_T.cle) : {n, sept, revu}. Page ouverte sans le Hub : pas de seuil, le menu tout de suite.
   images : attente la plus longue des images peintes du menu (s).
   - tient() : vrai tant que le seuil est là ; scene({batir, pret, peint, part}) : la scène du menu (34-menu-scene.js) ; film(f) : l'intro (24-cine.js) ; ouvre(n) : appelé par LB.menu.mount. */
LB.SEUIL_T={cle:'lb-carte-due',vue:n=>'lb-ch'+n+'-carte-vue',patience:[2.5,30],fond:'#05060e',calme:[4,24,.9],images:3};   /* patience : attente la plus longue de l'intro (s), sans carte puis sous la carte */
LB.seuil=(()=>{
  const T=LB.SEUIL_T;let la=null,box=null,sc=null,intro=null,carte=null,parti=false;
  const tient=()=>{if(la===null){let q=null;try{q=new URLSearchParams(location.search)}catch(e){}la=!!q&&q.get('from')===LB.HUB.from&&!q.get('fin')&&!!document.getElementById('menu');
    if(la){box=document.getElementById('seuil');if(!box){box=document.createElement('div');box.id='seuil';box.setAttribute('aria-hidden','true');box.style.cssText='position:fixed;inset:0;z-index:129;background:'+T.fond;document.body.appendChild(box)}}}return la};   /* #seuil déjà là : la soie posée au Hub, mise en tête de page par build/build_site.py (POSE_TETE) */
  /* le menu est dessous : les touches qui valident ou reviennent passent la carte, jamais le menu */
  const clef=e=>{if(!la||!/^(Enter|Escape| |Arrow.*|Tab)$/.test(e.key))return;e.stopImmediatePropagation();e.preventDefault();if(e.type==='keydown'&&!e.repeat&&carte&&/^(Enter|Escape| )$/.test(e.key))carte.passe()};
  function leve(doux){if(!la)return;la=false;removeEventListener('keydown',clef,true);removeEventListener('keyup',clef,true);if(sc)sc.part();box.remove();box=null;if(!doux)LB.fx.arrive()}
  /* une étape par image : l'écran répond entre deux */
  /* le menu ne paraît qu'une fois la page calme : T.calme[0] images de suite de moins de T.calme[1] ms, T.calme[2] s au plus */
  function calme(fin){let n=0,p=0,t0=0;const f=t=>{if(!t0)t0=t;n=p&&t-p<T.calme[1]?n+1:0;p=t;n>=T.calme[0]||t-t0>T.calme[2]*1000?fin():requestAnimationFrame(f)};requestAnimationFrame(f)}
  function prepare(tout,pret,av){av=av||(()=>{});let id=0;const fin=()=>{clearInterval(id);av(.92);if(!tout)LB.prep.arrete();calme(pret)};const image=f=>requestAnimationFrame(()=>setTimeout(()=>{try{f()}catch(e){LB.journal.note(e);console.warn('seuil',e)}},0));
    const film=()=>{if(!intro||intro.seen()||LB.lowMem)return fin();intro.prepare(LB.PREP_T.presse,tout);const n=LB.prep.reste();id=setInterval(()=>av(.5+.4*(1-LB.prep.reste()/Math.max(1,n))),90);LB.prep.finit(fin,T.patience[+tout])};
    image(()=>{try{if(sc)sc.batir()}finally{av(.25);const t=performance.now(),peint=()=>image(()=>{if(sc&&!sc.pret()&&performance.now()-t<T.images*1000)return peint();try{if(sc)sc.peint()}finally{av(.5);image(film)}});peint()}})}
  function deplie(d){const s=document.createElement('script'),sans=()=>prepare(false,()=>leve());s.src='../carte-vue.js';s.onerror=()=>{s.remove();sans()};
    s.onload=()=>{s.remove();const f=window.LB_CARTE_VUE;delete window.LB_CARTE_VUE;if(!f)return sans();f(LB);
      if(LB.feats&&LB.feats.carte)LB.feats.carte(d.n);
      /* les couches brodées au Hub, gardées sur l'appareil : reprises avant d'ouvrir (au plus 0,6 s ; sans elles, la carte les brode comme avant) */
      let lance=false;const va=()=>{if(lance)return;lance=true;
      carte=LB.carte.ouvre({n:d.n,sept:d.sept,revu:d.revu,arrivee:true,depuis:d.pose&&window.__poseT?window.__poseT:null,t0:d.pose?LB.carte.POSE_AT[d.revu?'revu':'neuf']:0,onPret:()=>{if(box)box.replaceChildren()},racine:'../',attend:(pret,av)=>prepare(!d.revu,pret,av),onPart:()=>leve(true),
        onFin(vu){carte=null;if(vu){if(!d.revu){LB.store.set(T.vue(d.n),'1');LB.store.set('lb-ch1-carte','1')}try{sessionStorage.removeItem(T.cle)}catch(e){}}else prepare(false,()=>leve())}})};
      try{LB.carte.precharge('../').catch(()=>{});LB.carte.couches(d.n,LB.lang.cur).then(va,va);setTimeout(va,600)}catch(e){va()}};
    document.head.appendChild(s)}
  function ouvre(n){if(parti||!tient())return;parti=true;addEventListener('keydown',clef,true);addEventListener('keyup',clef,true);
    let d=null;try{d=JSON.parse(sessionStorage.getItem(T.cle))}catch(e){}if(!d||d.n!==n||!d.revu&&LB.store.get(T.vue(n),'0')==='1')d=null;
    setTimeout(()=>d?deplie(d):prepare(false,()=>leve()),0)}   /* après la fin du démarrage du chapitre */
  return{tient,ouvre,scene(s){sc=s},film(f){intro=f}};
})();
