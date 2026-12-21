/* Pilote de la planche, dans la page du chapitre : ouvre chaque écran du vrai jeu à la demande. Rien de cela ne va dans le jeu. */
window.PIL=(()=>{const N=UK.n,q=()=>{},D={hp:4,max:4,b:10,bmax:10,marks:[]},gp=LB.hud.player,gb=LB.hud.boss;let ecran='menu',reel=false,cineT=0,gel=0;
 try{for(const k of['unlock','award','won','lost','phase'])LB.feats[k]=q}catch(e){}try{LB.store.set=q}catch(e){}
 LB.hud.player=(n,m)=>{D.max=m;if(!D.pris)D.hp=m;gp(D.hp,m)};LB.hud.boss=(n,m,k)=>{D.bmax=m;D.marks=k||[];if(!D.pris)D.b=m;gb(D.b,m,D.marks)};
 const show=()=>{gp(D.hp,D.max);gb(D.b,D.bmax,D.marks)};
 const START={1:()=>__ev("hideMenu();goPhase(1);LB.card.hide();start()"),2:()=>__ev("S=fresh('normal');S.full=false;S.cineDone={};hideMenu();enterPhase(2,{first:true});endCine();beginPlay()"),3:()=>__ev("startRun('normal',true);endIntro();beginPlay()")}[N];
 /* le boss attend : la planche montre l'interface */
 setInterval(()=>{if(ecran==='menu')return;try{__ev(N===1?"{const s=R||Q||G;if(s&&s.boss&&s.mode==='play'){s.boss.wait=1e9;if(s.boss.s==='idle')s.boss.t=Math.min(s.boss.t,3.2)}}":"if(S.mode==='play'&&!S.pat&&!S.cnt)S.nextAt=gt+1e9")}catch(e){}},60);
 const ferme=()=>{gel=0;fond(0);try{LB.settings.toggle(false)}catch(e){}LB.pause.hide();LB.card.hide();if(LB.cine.active())LB.cine.skip();try{LB.menu.trial(false)}catch(e){}};
 const combat=()=>{LB.menu.hide();START();D.pris=0;D.hp=D.max;D.b=D.bmax;show();D.pris=1};
 /* cinématique : saut à l'instant voulu, puis lecture ; elle revient au même instant quand le passage est fini */
 const saute=(lance,t0,t1)=>{lance();setTimeout(()=>{let t=0;while(t<t0){LB.cine.step(.9<t0-t?.9:t0-t,false);t+=.9}const at=performance.now(),id=++cineT;const f=()=>{if(id!==cineT||!LB.cine.active())return;if((performance.now()-at)/1000>t1-t0){LB.cine.skip();setTimeout(()=>{if(id===cineT){LB.menu.show(false);saute(lance,t0,t1)}},60);return}setTimeout(f,120)};f()},60)};
 const EX=n=>__ev(n);
 const INTRO={1:()=>EX("CINE.play(()=>{})"),2:()=>EX("replayPrologue()"),3:()=>EX("INTRO3.replay()")}[N],OUTRO={1:()=>EX("OUTRO.replay()"),2:()=>EX("replayEpilogue()"),3:()=>EX("OUTRO3.replay()")}[N];
 let aide=0;const boucleAide=()=>{if(ecran!=='aide')return;const t=(performance.now()/1000-aide)%4.6,m=(a,b,g)=>({a:a-t,b:b-t,g,w:.32});
  const L=[m(1,1,'tap'),m(1.55,1.55,'tap'),m(2.1,2.9,'hold'),m(2.1,2.9,'rel'),m(3.35,3.35,'still')];const X=__ev(N===3?'X':'ctx'),p=N===1?__ev('[PX,DECK]'):N===2?__ev('[HX,GY]'):__ev('[HXF,HYF]');X.save();try{if(window.__repere)window.__repere(X);LB.cue.track(X,p[0],p[1]-(N===3?210:LB.CUE_T.y),L,.32,t>2.1&&t<2.9)}finally{X.restore()}};
 setTimeout(()=>LB.loop.add(boucleAide),0);   /* après la boucle du jeu */
 /* nouveaux fonds (planches c1-fonds, c2-fonds, c3-fonds-cines) : image fixe derrière l'interface, pour juger l'accord des couleurs */
 const NOMS=()=>{try{return N===1?null:N===2?[__ev('PH[2].boss()'),__ev('PH[1].boss()'),__ev('PH[3].boss()')]:[1,2,3].map(k=>__ev('(()=>{const a=S.ph;S.ph='+k+';const n=PHN().boss();S.ph=a;return n})()'))}catch(e){return null}};
 const fond=k=>{let f=document.getElementById('ukFond');const u=k&&window.__FONDS&&__FONDS[k];if(!u){f&&f.remove()}else{if(!f){f=document.createElement('div');f.id='ukFond';document.getElementById('c').after(f)}f.style.background='url('+u+') 50% 50%/auto 100% no-repeat,linear-gradient(rgba(7,9,15,.6),rgba(7,9,15,.6)),url('+u+') 50% 50%/cover'}
  if(k){document.querySelectorAll('#phases li').forEach((l,i)=>l.classList.toggle('on',i===k-1));const n=NOMS();if(n)LB.hud.set({boss:n[k-1]})}};
 const E={
  menu(){LB.menu.show(false)},epreuve(){LB.menu.show(false);LB.menu.trial(true)},combat(){combat();fond(1)},aide(){combat();aide=performance.now()/1000},
  pause(){combat();setTimeout(()=>LB.pause.show(),60)},
  reglages(){LB.menu.show(false);LB.settings.toggle(true)},
  defaite(){combat();setTimeout(()=>EX(N===1?"LB.help.defeat();LB.help.defeat();G.mode='lost';showEnd()":N===2?"LB.help.defeat();LB.help.defeat();S.mode='dead';PIL_def()":"LB.help.defeat();LB.help.defeat();S.mode='dead';deathCard()"),80)},
  fin(){combat();setTimeout(()=>{const _=LB._;LB.card.show({eye:_('Victory','Victoire')+' · '+_('Normal','Normal'),title:LB.chapterName(N,LB.menu.C.title),table:[[_('Time','Temps'),'6:42'],[_('Hits taken','Coups reçus'),7],[_('Perfects','Parfaits'),23],[_('Best','Record'),'6:42',true]],desc:_('New record. ','Nouveau record. '),go:_('Play again','Rejouer'),onGo:q,onMenu:q})},80)},
  legende(){LB.menu.show(false);saute(INTRO,.2,13)},
  titre(){LB.menu.show(false);saute(INTRO,window.__T.titre[N][0],window.__T.titre[N][1])},
  phase(){LB.menu.show(false);LB.menu.hide();window.__phaseCine()},
  suivre(){LB.menu.show(false);saute(OUTRO,window.__T.suivre[N][0],window.__T.suivre[N][1])}};
 const va=e=>{cineT++;ferme();ecran=e;if(!E[e])e='menu';E[e]()};
 const rage=()=>{const m=D.marks.filter(i=>i<D.b-1).sort((a,b)=>b-a)[0];return m==null?null:m+1};
 const acte=a=>{({recu(){D.hp>0&&D.hp--},porte(){D.b>0&&D.b--},rage(){const r=rage();D.b=r!=null?r:1},plein(){D.hp=D.max;D.b=D.bmax}})[a]();show()};
 /* boutons du jeu : ils mènent à l'écran voisin de la planche */
 addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('button');if(!b||b.closest('.hset')||b.dataset.lang||b.classList.contains('gear')||b.id==='mBackT')return;const i=b.id,dk=b.dataset.diff,to=x=>{ev.stopImmediatePropagation();ev.preventDefault();setTimeout(()=>{va(x);parent!==window&&parent.postMessage({uk:'ecran',e:x},'*')},140)};
  if(dk==='trial')to('epreuve');else if(dk)to('combat');else if(i==='introBtn')to('legende');else if(i==='mHub'){ev.stopImmediatePropagation();parent!==window&&setTimeout(()=>parent.postMessage({uk:'hub'},'*'),140)}else if(i==='menuBtn')to('menu');else if(i==='pMenu'||i==='pStay')return;else if(['pResume','pLeave','goMenu','go','go2'].includes(i))to(i==='goMenu'||i==='pLeave'?'menu':'combat');else if(i==='cineSkip')to('menu');else if(b.closest('#phases')){ev.stopImmediatePropagation();if(ecran==='combat')fond([...document.querySelectorAll('#phases li')].indexOf(b.closest('li'))+1)}},true);
 return{va,acte,fond,get ecran(){return ecran},D}})();
