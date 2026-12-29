/* ---------- écran « S'entraîner » : la cour en plein écran, le geste choisi rejoué sans fin (docs/planches/entrainement.html ; docs/decisions/2026-12-24-entrainement.md) ----------
   Ouvert par le bouton « S'entraîner » du Tutoriel (09-tuto.js). En bas, les gestes ; en haut, la difficulté ; toucher ou cliquer la cour = la lanterne. Aucun PV.
   Écran tactile : le bouton rond des combats, en bas à droite. Téléphone : les gestes se rangent derrière un bouton en bas à gauche (menu(true) les montre).
   Décor 09-cour-decor.js, chats 09-cour-chats.js, mannequin 09-cour-mannequin.js, novice 09-cour-jeune.js, gestes 09-cour-jeu.js, « Entraîne-toi » 09-cour-combo.js, sons 09-cour-son.js.
   ENTRAINE.ouvre(id) : entrée du tutoriel ; ferme() ; vers(id) : ce geste s'essaie-t-il ici ? ; ouvert() : le hub se tait et ne dessine plus. */
const ENTRAINE=(()=>{
const G=['block','dodge','parfait','still','hold','release','jump','pierce','hammer','combo'],DK=['easy','normal','hard'];
const VERS={block:'block',tot:'block',dodge:'dodge',riposte:'parfait',still:'still',parfait:'parfait',hold:'hold',release:'release',jump:'jump',pierce:'pierce',hammer:'hammer'};   /* entrée du tutoriel -> geste de la cour */
/* dpr = finesse au plus ; bas = écran bas (px) ; vue = hauteur du monde montrée ; monte = le monde remonte d'autant au plus sur un écran bas ; pas = images jouées au plus par image ; succes = attente avant le haut fait (s) */
const T={dpr:2,bas:520,vue:{pc:540,tel:492},monte:40,pas:4,succes:.55};
const IC={block:'M8 3.5c5 2 5 15 0 17M12.5 6.5c2.6 3 2.6 8 0 11M20 12h-4M19 6.5l-3 2M19 17.5l-3-2',dodge:'M17 3.5v17M12.5 19.5C6 19 4 14 5.5 8.5M2.8 11.2l2.7-3.4 3.4 2.6',parfait:'M12 2.8l2.2 7 7 2.2-7 2.2-2.2 7-2.2-7-7-2.2 7-2.2z',still:'M9 20.5V12c0-5 6-5 6 0v8.5zM10.8 11.5h2.4M4 8.5v2M4 13v2M4 17.5v2M20 8.5v2M20 13v2M20 17.5v2',hold:'M3 19.5c0-19 18-19 18 0zM10 19.5V14c0-3.5 4-3.5 4 0v5.5',release:'M12 12m-3.2 0a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0-6.4 0M12 5.5V2.5M12 21.5v-3M5.5 12h-3M21.5 12h-3M7.4 7.4L5.3 5.3M18.7 18.7l-2.100-2.100M16.6 7.4l2.100-2.100M5.3 18.7l2.100-2.100',pierce:'M12 4.500a7.500 7.500 0 1 0 7.500 7.500M12 8.500a3.500 3.500 0 1 0 3.500 3.500M12 12l8-8M20 7.500V4h-3.500',hammer:'M4 7l5 5-5 5M10 7l5 5-5 5M19.500 4.500v15',jump:'M2.500 19.500H8v-4M21.500 19.500H16v-4M4.500 12C6.500 3 16 3 18.800 10.500M20.800 7.200l-2 3.600-3.700-1.500',lock:'M6.5 11h11v9h-11zM8.5 11V8a3.5 3.5 0 0 1 7 0v3M12 14.5v2'};
IC.combo='M5 16.5m-2.2 0a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0-4.4 0M12 16.5m-2.2 0a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0-4.4 0M19 16.5m-2.2 0a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0-4.4 0M12 2.500l1.400 3.600 3.600 1.400-3.600 1.400-1.400 3.600-1.400-3.600-3.600-1.400 3.600-1.400z';const W=LB.LAND_T.ward;
const CSS=`body .lbfeatw.fix{z-index:70}body:has(#hcour:not([hidden])) #lbFeat{top:75%}@media (max-height:520px){body:has(#hcour:not([hidden])) #lbFeat{top:71%}}
#hcour{position:fixed;inset:0;z-index:60;background:#0b0e19;overflow:hidden}#hcour[hidden]{display:none}
#hcour canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;outline:0}
#hcour .co-x{position:absolute;top:max(10px,env(safe-area-inset-top));right:max(14px,env(safe-area-inset-right));min-height:44px;padding:4px 16px 5px 12px;font-size:16px;display:flex;align-items:center;gap:8px;width:auto;margin:0}#hcour .co-x svg{width:20px;height:20px;flex:none}
#hcour .co-d{position:absolute;top:max(10px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);display:flex;gap:6px;margin:0}
#hcour .co-g{position:absolute;bottom:max(14px,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);width:min(1120px,calc(100% - 32px));grid-template-columns:repeat(10,minmax(0,1fr));gap:8px;margin:0}
#hcour .co-d button{min-height:44px;min-width:104px;padding:4px 16px;font-size:16px}
@media (min-width:1500px) and (min-height:800px){#hcour .co-g{width:min(1480px,calc(100% - 60px));gap:12px;bottom:26px}#hcour .co-g button{min-height:92px;font-size:20px}#hcour .co-g svg{width:36px;height:36px}#hcour .co-d{top:22px;gap:9px}#hcour .co-d button{min-height:54px;min-width:140px;font-size:20px}#hcour .co-x{font-size:20px;min-height:54px;padding:6px 22px 7px 17px;gap:10px;top:22px;right:26px}#hcour .co-x svg{width:25px;height:25px}}
@media (max-height:520px){#hcour .co-g{width:min(880px,calc(100% - 24px));gap:5px;bottom:max(7px,env(safe-area-inset-bottom))}#hcour .co-g button{min-height:58px;font-size:14px}#hcour .co-d{top:max(6px,env(safe-area-inset-top));gap:5px}#hcour .co-d button{min-height:40px;min-width:84px;padding:2px 10px;font-size:14px}#hcour .co-x{top:max(6px,env(safe-area-inset-top));font-size:14px;min-height:44px;gap:6px;padding:2px 13px 3px 10px}#hcour .co-x svg{width:18px;height:18px}}
/* la fenêtre du geste : au milieu, sous la difficulté, au-dessus des têtes ; elle se range d'un toucher */
#hcour .co-t{position:absolute;top:calc(max(10px,env(safe-area-inset-top)) + 56px);left:50%;transform:translateX(-50%);box-sizing:border-box;width:min(540px,calc(100% - 32px));padding:9px 34px 12px;text-align:center;isolation:isolate;color:var(--fg);cursor:pointer;animation:coT .22s ease-out;filter:drop-shadow(0 3px 0 color-mix(in srgb,var(--night) 72%,transparent))}
#hcour .co-t[hidden]{display:none}#hcour .co-t{transition:opacity .14s}#hcour .co-t.co-s{opacity:0}@keyframes coT{from{opacity:0;transform:translateX(-50%) translateY(-8px)}}.lb-rm #hcour .co-t{animation:none}
#hcour .co-t::before,#hcour .co-t::after{content:"";position:absolute;inset:0;z-index:-1;clip-path:${LB.FRAME_T.cut}}#hcour .co-t::before{background:var(--lis)}#hcour .co-t::after{inset:2px 1px 0 0;background:var(--ch-tx) 0 0/260px 84px,var(--matter)}
#hcour .co-t h3{margin:0;font:800 21px/1.1 var(--font-display);letter-spacing:.03em;color:var(--acc)}#hcour .co-t p{margin:3px 0 0;font-size:16px;line-height:1.28;text-wrap:balance}#hcour .co-t .cm{font:700 15.5px/1.25 var(--font-display);letter-spacing:.02em;margin-top:5px}#hcour .co-t .cm b{color:var(--lantern)}
#hcour .co-t i{position:absolute;right:8px;top:5px;width:32px;height:32px;display:grid;place-items:center;font:400 22px/1 var(--font-body,system-ui);font-style:normal;color:var(--fg);opacity:.8}
#hcour .co-q{position:absolute;top:max(6px,env(safe-area-inset-top));left:max(8px,env(safe-area-inset-left));width:48px;height:48px;border:0;background:none;color:var(--fg);font:800 26px/1 var(--font-display);cursor:pointer;text-shadow:0 2px 0 var(--night)}#hcour .co-q[aria-pressed=true]{color:var(--lantern)}
@media (min-width:1500px) and (min-height:800px){#hcour .co-t{top:92px;width:590px;padding:13px 44px 17px}#hcour .co-t h3{font-size:28px}#hcour .co-t p{font-size:20px}#hcour .co-t .cm{font-size:19px}#hcour .co-q{font-size:34px;width:64px;height:64px;top:16px;left:18px}}
/* téléphone : la fenêtre passe sous les pieds, entre le bouton des gestes et le bouton d'action ; au-dessus, elle cachait le sac, le Veilleur et le mannequin */
@media (max-height:520px){#hcour .co-t{top:auto;bottom:max(3px,env(safe-area-inset-bottom));left:calc(max(${W.m}px,env(safe-area-inset-left)) + var(--co-m,180px) + 8px);right:calc(max(${W.m}px,env(safe-area-inset-right)) + ${W.d+8}px);width:auto;max-width:560px;margin:0 auto;transform:none;animation-name:coTel;padding:7px 24px 3px 10px}#hcour .co-t h3{font-size:14px}#hcour .co-t p{font-size:12.5px;line-height:1.14;margin-top:1px}#hcour .co-t .cm{font-size:12.5px;margin-top:1px}#hcour .co-t i{right:2px;top:1px;width:24px;height:24px;font-size:19px}#hcour.co-ouv .co-t{display:none}}
/* téléphone étroit : le texte se serre, et le bouton des gestes aussi, pour que la fenêtre reste sous les pieds */
@media (max-height:520px) and (max-width:700px){#hcour .co-m button{font-size:14px;gap:6px;padding:5px 9px 8px 8px}#hcour .co-t{padding:6px 14px 2px 6px}#hcour .co-t h3{font-size:12.5px}#hcour .co-t p,#hcour .co-t .cm{font-size:11px;line-height:1.1;margin-top:0}}
@keyframes coTel{from{opacity:0;transform:translateY(8px)}}
.tu-li .off i{font-style:normal}
/* bouton d'action : celui des combats (LB.LAND_T.ward, LB.WARD_FX), au doigt seulement ; au-dessus des gestes sur une tablette, dans le coin sur un téléphone */
#hcour .co-a{all:unset;box-sizing:border-box;position:absolute;z-index:1;display:none;place-items:center;isolation:isolate;right:max(${W.m}px,env(safe-area-inset-right));bottom:calc(max(14px,env(safe-area-inset-bottom)) + 112px);width:136px;height:136px;color:var(--fg);--ward:${LB.WARD_FX.rest};cursor:pointer;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;transition:transform .08s}
#hcour .co-a::before,#hcour .co-a::after{content:"";position:absolute;inset:0;z-index:-1;clip-path:${W.cut};background:var(--ward)}
#hcour .co-a::after{inset:3px;background:radial-gradient(circle at 50% 35%,color-mix(in srgb,var(--ward) 38%,var(--night)),color-mix(in srgb,var(--ward) 12%,var(--night)) 70%)}
#hcour .co-a.hint{animation:wardHint .9s steps(1,end) infinite}#hcour .co-a.down{transform:scale(${W.down});--ward:${LB.WARD_FX.live};color:${LB.WARD_FX.live}}#hcour .co-a .wsym{display:block;width:58%;height:58%;pointer-events:none}
@media (pointer:coarse){#hcour .co-a{display:grid}}
#hcour .co-m{display:none}
@media (max-height:520px){#hcour .co-a{bottom:max(${W.m}px,env(safe-area-inset-bottom));width:${W.d}px;height:${W.d}px}
#hcour .co-m{display:block;position:absolute;margin:0;left:max(${W.m}px,env(safe-area-inset-left));bottom:max(${W.m}px,env(safe-area-inset-bottom))}
#hcour .co-m button{display:flex;align-items:center;gap:9px;min-height:54px;padding:5px 15px 8px 13px;font-size:16px;white-space:nowrap}#hcour .co-m .fl{width:15px;height:15px;stroke:var(--fg);stroke-width:2.6}
#hcour:not(.co-ouv) .co-g,#hcour.co-ouv :is(.co-m,.co-a){display:none}}
@media (max-height:520px){#hcour .co-g .off span{font-size:11px;letter-spacing:0;white-space:nowrap}#hcour .co-g .off b{font-size:12.5px;white-space:nowrap}#htuto .tu-li button.off span,#htuto .tu-li button.off i{display:none}#hcour .co-g .off span{font-size:11px!important}#hcour .co-g .off b{font-size:12.5px!important}}
@media (max-height:520px) and (max-width:950px){#hcour .co-g .off span,#hcour .co-g .off i{display:none}}
@media (max-height:520px) and (max-width:800px){#hcour .co-g .off b{font-size:11px!important;letter-spacing:0}}
/* phrase de la leçon (LB.consigne) : au-dessus de la rangée des gestes ; sur téléphone, après le bouton du geste */
#hcour .lbcons{top:auto;bottom:calc(max(14px,env(safe-area-inset-bottom)) + 98px);left:50%;transform:translateX(-50%);font-size:20px;padding:6px 18px 8px}
@media (max-height:520px){#hcour .lbcons{bottom:max(${W.m}px,env(safe-area-inset-bottom));left:calc(var(--co-m,145px) + max(${W.m}px,env(safe-area-inset-left)) + 14px);transform:none;font-size:16px;max-width:calc(100% - var(--co-m,145px) - 190px)}}
.tu-go{all:unset;box-sizing:border-box;position:absolute;left:50%;bottom:10px;transform:translateX(-50%);z-index:1;min-height:46px;padding:6px 28px 9px;cursor:pointer;font:800 19px/1.1 var(--font-display);letter-spacing:.03em;color:var(--ink);display:grid;place-items:center;filter:drop-shadow(0 3px 0 color-mix(in srgb,var(--night) 80%,transparent));transition:transform .07s;-webkit-tap-highlight-color:transparent}
.tu-go[hidden]{display:none}.tu-go::before{content:"";position:absolute;inset:0;z-index:-1;clip-path:${LB.FRAME_T.cut};background:var(--ch-tl) 0 0/260px 84px,var(--lantern)}
.tu-go:active{transform:translateX(-50%) translateY(2.5px)}html.kbd .tu-go:focus-visible{outline:2px solid var(--lis);outline-offset:3px}
@media (min-width:1500px) and (min-height:800px){.tu-go{min-height:56px;font-size:24px;padding:7px 36px 11px;bottom:14px}}
@media (max-height:520px){.tu-go{min-height:40px;font-size:16px;padding:4px 20px 7px;bottom:6px}}`;
let el=null,cv,c,k=0,kf=0,ox=0,oy=0,boucle=0,av=0,reste=0,cur='block',dk='normal',alt=0,dite=true;
const mot=id=>id==='combo'?[LB._('Practice',"Entraîne-toi"),LB._('Three moves at random, one after another.',"Trois gestes au hasard, l'un après l'autre."),LB._('Watch closely: you can see which one is coming.','Regarde-le bien : il te dit lequel arrive.')]:LB.tuto.text(id);const POOL=()=>G.filter(g=>g!=='combo'&&ouverte(g));
const ouverte=id=>id==='combo'?['block','dodge','parfait'].every(ouverte):LB.tuto.ouvert(id);
const ouvert=()=>!!el&&!el.hidden,texte=()=>cur==='jump'?'jump2':cur;
/* Tenir a deux lectures, l'une après l'autre : le souffle qui passe par-dessus, la corde qui tourne autour */
const geste=()=>cur==='hold'?(alt?'autour':'dessus'):cur==='still'?'feinte':cur;
const neuf=b=>{if(cur==='combo')COMBO.neuf(COUR,dk,b,POOL());else COUR.neuf(geste(),dk,b);reste=0};
function taille(){const d=Math.min(T.dpr,LB.dpr),w=Math.round(cv.clientWidth*d),h=Math.round(cv.clientHeight*d);if(!w||!h)return;
  const tel=cv.clientHeight<=T.bas,n=Math.max(h/(tel?T.vue.tel:T.vue.pc),w/(960+2*COUR_D.MG));
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}if(!COUR_D.pret||n!==kf){kf=n;COUR_D.cuit(n)}
  k=n;ox=(w/k-960)/2;oy=tel?Math.max(h/k-540,-T.monte):Math.min(0,(h/k-540)/2)}
/* leçon du bloquer : la phrase et le bouton qui scintille, comme au C1 (LB.consigne, LB.leconBouton) */
function lecon(){const J=COUR.J,u=J.u,T=J.T,att=J.att&&!J.combo,dif=J.dif&&!J.combo&&!J.res&&u>T.hit-LB.CONSIGNE_T.avant&&u<T.hit+.3;el.querySelector('.co-a').classList.toggle('hint',att);if((att||dif)&&!dite)LB.consigne('block',cv)}   /* la fenêtre d'explication dit déjà la même chose : la phrase n'apparaît qu'une fois la fenêtre fermée */
function dessine(){taille();if(!k)return;lecon();c.setTransform(k,0,0,k,Math.round(ox*k),Math.round(oy*k));COUR.peint(c);
  /* le coup reçu rougit les bords, comme en combat (pièce commune) */const J=COUR.J;if(J.touche>0){c.setTransform(cv.width/960,0,0,cv.height/540,0,0);LB.fx.touche(c,J.u-J.touche)}
  /* la fenêtre s'efface le temps du final d'« Entraîne-toi » */
  el.querySelector('.co-t').classList.toggle('co-s',COUR.J.g==='final')}
/* « Souvenir de jeunesse » : le premier geste réussi dans la cour, seule chose notée ici */
function souvenir(){const J=COUR.J;if(J.souv)return;const r=J.res,ok=Array.isArray(r)?r.every(x=>x&&x!=='rate'):r==='ok'&&(J.g!=='jump'||J.res2==='ok');if(!ok)return;
  if(J.tOk==null)J.tOk=J.u;if(J.u<J.tOk+T.succes)return;J.souv=1;LB.feats.unlock('V-cour')}
function tour(n){const d=Math.min(.05,(n-av)/1000||0);av=n;reste+=d;let f=0;while(reste>=1/60&&f++<T.pas){COUR.pas();COMBO.pas(COUR.J);COUR_SON.pas(COUR.J);reste-=1/60}
  souvenir();if(COUR.J.u>=COUR.J.fin){if(cur==='combo'){COMBO.suite(COUR,dk,suite(),POOL());reste=0}else{if(cur==='hold')alt^=1;neuf(suite())}}dessine()}
const svg=d=>'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="'+d+'"/></svg>';
const cible=()=>{try{cv.focus({preventScroll:true})}catch(e){}};
{const s=document.createElement('style');s.textContent=CSS;document.head.append(s)}
/* refait à chaque ouverture : langue et gestes ouverts du moment */
function rendu(){if(!el){el=document.createElement('div');el.id='hcour';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.hidden=true;document.body.append(el)}
  const nom=LB._("Train","S'entraîner");el.setAttribute('aria-label',nom);
  el.innerHTML='<canvas tabindex="0" data-act></canvas><div class="co-t" role="note" hidden></div><button class="co-q" type="button">?</button><div class="tu-li co-d"></div><div class="tu-li co-g"></div><div class="tu-li co-m"><button type="button" aria-expanded="false"></button></div><button class="co-a" type="button" tabindex="-1">'+LB.WARD_SYM+'</button><button class="co-x mbtn" type="button">'+LB.hubIcon()+'<span>'+LB._('Chapters','Chapitres')+'</span></button>';
  cv=el.querySelector('canvas');cv.setAttribute('aria-label',nom);c=cv.getContext('2d');k=0;
  const X=el.querySelector('.co-x');X.setAttribute('aria-label',LB._('Back to the chapters','Retour aux chapitres'));X.addEventListener('click',()=>{ferme();tuto(false)});   /* même bouton et même mot que depuis un chapitre ; le tutoriel se referme avec la cour */
  const Q=el.querySelector('.co-q');Q.setAttribute('aria-label',LB._('Explanation','Explication'));Q.addEventListener('click',()=>{dite=!dite;fenetre()});
  el.querySelector('.co-t').addEventListener('click',()=>{dite=false;fenetre();cible()});
  const D={easy:LB._('Easy','Facile'),normal:LB._('Normal','Normal'),hard:LB._('Hard','Difficile')};
  for(const id of DK){const b=document.createElement('button');b.type='button';b.dataset.d=id;b.textContent=D[id];b.addEventListener('click',()=>{dk=id;marque();neuf(suite());cible()});el.querySelector('.co-d').append(b)}
  for(const id of G){const b=document.createElement('button'),ok=ouverte(id),f=LB.tuto.ferme(id==='combo'?'dodge':id);b.type='button';b.dataset.g=id;b.disabled=!ok;b.className=ok?'':'off';
    b.innerHTML=svg(ok?IC[id]:IC.lock)+(ok?'<span>'+mot(id)[0]+'</span>':'<span>'+f[2]+'</span><b>'+f[3]+'</b>');b.addEventListener('click',()=>{choisir(id);cible()});el.querySelector('.co-g').append(b)}
  el.querySelector('.co-m button').addEventListener('click',()=>menu(true));
  /* la cour entière et le bouton d'action jouent pareil ; gestes montrés : toucher la cour les range, sans jouer */
  const A=el.querySelector('.co-a');A.setAttribute('aria-label',LB._('Action','Action'));
  for(const z of[cv,A]){z.addEventListener('pointerdown',e=>{e.preventDefault();cible();if(z===cv&&menuOuvert()){menu(false);return}try{z.setPointerCapture(e.pointerId)}catch(x){}A.classList.add('down');COUR.appui()});
    for(const n of['pointerup','pointercancel'])z.addEventListener(n,()=>{A.classList.remove('down');COUR.lache()});z.addEventListener('contextmenu',e=>e.preventDefault())}}
/* téléphone : les gestes, rangés ou montrés ; ailleurs ils sont toujours là, et la classe ne change rien */
const menuOuvert=()=>el.classList.contains('co-ouv')&&innerHeight<=T.bas;
function menu(on){el.classList.toggle('co-ouv',on);el.querySelector('.co-m button').setAttribute('aria-expanded',String(on));if(on)el.querySelector('.co-g [aria-pressed=true]').focus({preventScroll:true})}
const marque=()=>{el.querySelectorAll('[data-g]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.g===cur)));el.querySelectorAll('[data-d]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.d===dk)));
  el.querySelector('.co-m button').innerHTML=svg(IC[cur])+'<span>'+mot(cur)[0]+'</span><svg class="fl" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 16l8-8 8 8"/></svg>';
  /* la fenêtre du téléphone commence après ce bouton, dont la largeur suit le nom du geste */
  const w=el.querySelector('.co-m button').offsetWidth;if(w)el.style.setProperty('--co-m',w+'px')};
/* la cour continue de vivre d'un geste à l'autre : chats, corbeau et vent ne repartent pas du début */
const suite=()=>COUR.J.b+COUR.J.u;
function choisir(id){cur=id;alt=0;menu(false);marque();fenetre();neuf(suite())}
/* titre, phrase et commande : ceux du tutoriel (LB.tuto) */
function fenetre(){const t=el.querySelector('.co-t');el.querySelector('.co-q').setAttribute('aria-pressed',String(dite));t.hidden=!dite;if(!dite)return;
  const E=(n,cl,v)=>{const e=document.createElement(n);if(cl)e.className=cl;if(v)e.textContent=v;return e},m=LB.manette.enMain()?'pad':LB.coarse?'tel':'pc',x=mot(texte()),p=E('p','cm'),K=LB.touches.nom('act'),f=E('i','','×');
  (cur==='combo'?x[2]:LB.tuto.cmd(texte(),m)).split('*').forEach((s,i)=>{s=s.replace('{t}',K);p.append(i%2?E('b','',s):s)});f.setAttribute('aria-hidden','true');t.replaceChildren(E('h3','',x[0]),E('p','',x[1]),p,f);
  t.style.animation='none';void t.offsetWidth;t.style.animation=''}   /* elle réapparaît à chaque geste choisi */
/* clavier : Échap revient au tutoriel, flèches = geste voisin, touche Action (ou Espace) = la lanterne ; rien ne passe au hub */
function clavier(e){if(!ouvert())return;const bas=e.type==='keydown',a=document.activeElement;e.stopImmediatePropagation();
  if(e.key==='Escape'){e.preventDefault();if(bas&&!e.repeat){if(menuOuvert()){menu(false);cible()}else ferme()}return}
  if(e.key==='Tab'){e.preventDefault();if(bas){const f=[cv,...el.querySelectorAll('button:not(:disabled)')].filter(b=>b.tabIndex>=0&&b.getClientRects().length),i=f.indexOf(a);f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}return}
  if(a&&a!==cv&&el.contains(a)&&(e.key==='Enter'||e.key===' '))return;   /* un bouton choisi au clavier se valide */
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();if(bas){const L=G.filter(ouverte);choisir(L[(L.indexOf(cur)+(e.key==='ArrowRight'?1:-1)+L.length)%L.length]);cible()}return}
  if(e.key===' '||LB.touches.est('act',e)){e.preventDefault();if(!bas)COUR.lache();else if(!e.repeat)COUR.appui()}}
addEventListener('keydown',clavier,true);addEventListener('keyup',clavier,true);
addEventListener('blur',()=>{if(ouvert()){el.querySelector('.co-a').classList.remove('down');COUR.lache(true)}});
/* la musique et le vent du hub se taisent dans la cour, et reviennent à la sortie */
function ouvre(id){rendu();kf=0;/* le Tutoriel a pu cuire la cour à sa taille */el.hidden=false;amb.stop();COUR_SON.entre();cur=VERS[id]||'block';alt=0;dite=true;menu(false);marque();fenetre();neuf();av=performance.now();if(!boucle)boucle=LB.loop.add(tour);cible()}
function ferme(){if(!ouvert())return;LB.loop.remove(boucle);boucle=0;el.hidden=true;COUR_D.libere();VEILLE.libere();RIEUSE.libere();COMBO.libere();cv.width=cv.height=1;k=0;COUR_SON.sort();LB.diff.use(LB.diff.apply('normal'));amb.start();
  TUTO.pas(0);const b=document.querySelector('.tu-go');if(b&&!b.hidden)try{b.focus({preventScroll:true})}catch(e){}}
return{IC,ouvre,ferme,ouvert,vers:id=>!!VERS[id]&&ouverte(id)&&ouverte(VERS[id])}})();
