/* ---------- LB.manette : jouer à la manette (demande de Kevin, 22 déc. 2026 ; docs/decisions/2026-12-22-manette-son-fenetre.md) ----------
   Marche d'office, sans réglage. A : agir (la touche « Action » du joueur est rejouée : appui, maintien, relâchement), Start : pause (Échap).
   Hors combat (menu, pause, cartes, réglages, hub) : croix ou stick gauche pour choisir, A pour valider, B pour revenir (Échap).
   Aucun chemin à part : la manette envoie les mêmes événements que le clavier. Sans manette branchée : aucune boucle. */
LB.manette=(()=>{
  const T={seuil:.55,attente:.4,repete:.18,pas:5},B={a:0,b:1,start:9,haut:12,bas:13,gauche:14,droite:15};
  const D=document,COUCHES=['.hsmenu:not([hidden])','#hreset','#hcour','#lbSet','#hcred','#hset','#htuto','#hfeat','#pause','#ov','#menu','#gate'];
  let raf=0,main=false,avant={},tenu=null,vu=null,dir='',quand=0;
  const vis=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden';
  const couche=()=>{for(const s of COUCHES){const e=D.querySelector(s);if(vis(e))return e}return null};
  const combat=()=>LB.input.bound()&&!couche();
  /* la cour d'entraînement du hub (canvas data-act) : tant qu'elle est choisie, A est la touche Action, comme en combat ; B revient, la croix passe aux boutons */
  const joue=()=>combat()||!!D.activeElement&&D.activeElement.matches('[data-act]');
  const touche=(type,o,cible)=>(cible||D.body).dispatchEvent(new KeyboardEvent(type,Object.assign({bubbles:true,cancelable:true},o)));
  const choix=()=>[...(couche()||D.body).querySelectorAll('button,input,summary,[data-act]')].filter(e=>!e.disabled&&e.tabIndex>=0&&vis(e)&&!e.closest('[inert]'));
  function montre(e){if(vu&&vu!==e)vu.classList.remove('lb-pad');vu=e;if(!e)return;e.classList.add('lb-pad');D.documentElement.classList.add('kbd');try{e.focus()}catch(x){}}
  const efface=()=>{if(vu)vu.classList.remove('lb-pad');vu=null};
  D.addEventListener('pointerdown',()=>{main=false;efface()},true);D.addEventListener('keydown',e=>{if(e.isTrusted)main=false},true);
  /* le plus proche dans la direction demandée ; rien de ce côté : l'élément suivant ou précédent */
  function bouge(d){const L=choix(),a=D.activeElement,i=L.indexOf(a);if(!L.length)return;if(i<0){montre(L[0]);return}
    if(a.type==='range'&&(d==='gauche'||d==='droite')){a.value=+a.value+(d==='droite'?T.pas:-T.pas);a.dispatchEvent(new Event('input',{bubbles:true}));montre(a);return}
    const c=e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]},[x,y]=c(a),
      [ux,uy]={haut:[0,-1],bas:[0,1],gauche:[-1,0],droite:[1,0]}[d];let best=null,score=1e9;
    for(const e of L){if(e===a)continue;const [ex,ey]=c(e),long=(ex-x)*ux+(ey-y)*uy,cote=Math.abs((ex-x)*uy-(ey-y)*ux);
      if(long>4&&long+2*cote<score){score=long+2*cote;best=e}}
    montre(best||L[(i+(ux+uy>0?1:-1)+L.length)%L.length])}
  /* un menu qui s'ouvre ou se referme choisit lui-même un bouton : l'entourer aussi */
  const suit=()=>{const a=D.activeElement;if(a!==vu&&couche()&&choix().includes(a))montre(a)};
  /* A : en combat, la touche Action ; pendant un film, Entrée (passer) ; ailleurs, valider le bouton choisi */
  function appuie(){
    if(LB.cine&&LB.cine.active&&LB.cine.active()){tenu={o:{key:'Enter',code:'Enter'}};touche('keydown',tenu.o);return}
    if(joue()){tenu={o:LB.touches.touche('act')};touche('keydown',tenu.o);return}
    const L=choix(),a=D.activeElement,el=L.includes(a)?a:null,o={key:'Enter',code:'Enter'};tenu={o,el};
    if(touche('keydown',o,el)){if(el){el.click();suit()}else if(L.length)montre(L[0])}}
  function lache(){if(!tenu)return;const t=tenu;tenu=null;touche('keyup',t.o,t.el&&t.el.isConnected?t.el:null)}
  const echap=()=>{const o={key:'Escape',code:'Escape'};touche('keydown',o,D.activeElement);touche('keyup',o);suit()};
  function lit(now){
    const pads=[...(navigator.getGamepads?navigator.getGamepads():[])].filter(Boolean);
    if(!pads.length){raf=0;main=false;lache();avant={};efface();return}
    const on={};for(const p of pads){for(const k in B)if(p.buttons[B[k]]&&p.buttons[B[k]].pressed)on[k]=true;
      const [x=0,y=0]=p.axes;if(x<-T.seuil)on.gauche=true;if(x>T.seuil)on.droite=true;if(y<-T.seuil)on.haut=true;if(y>T.seuil)on.bas=true}
    if(Object.keys(on).length)main=true;
    const neuf=k=>on[k]&&!avant[k];
    if(neuf('a'))appuie();else if(!on.a&&avant.a)lache();
    if(neuf('start'))echap();
    if(neuf('b')&&!combat())echap();
    const d=['haut','bas','gauche','droite'].find(k=>on[k])||'',s=now/1000;
    if(!d||combat())dir='';else if(d!==dir){dir=d;quand=s+T.attente;bouge(d)}else if(s>=quand){quand=s+T.repete;bouge(d)}
    avant=on;raf=requestAnimationFrame(lit)}
  const demarre=()=>{if(!raf)raf=requestAnimationFrame(lit)};
  window.addEventListener('gamepadconnected',demarre);
  const st=D.createElement('style');st.textContent='.lb-pad{outline:2px solid var(--lis,#ffe2be)!important;outline-offset:3px}';(D.head||D.documentElement).appendChild(st);
  return{T,demarre,enMain:()=>main};   /* enMain : le dernier geste du joueur vient de la manette */
})();
