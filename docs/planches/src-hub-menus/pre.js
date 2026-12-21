/* état de la planche, partagé avec la page du jeu */
window.PLN={ips:window.__ips||(/[?&]ips=60/.test(location.search)?60:30),apres:!/[?&]avant/.test(location.search)&&!window.__avant,fini:window.__fini!=null?window.__fini:+((/[?&]fini=(\d)/.exec(location.search)||[])[1]||0),lit:[],majs:[],
  set(v){PLN.apres=!!v;PLN.majs.forEach(f=>f())},entre(n){parent!==window?parent.postMessage({pln:'ouvre',n},'*'):0}};
for(let i=1;i<=PLN.fini;i++)PLN.lit.push(i);
/* menus : « Chapitres » revient au hub de la planche ; difficultés et intro inactives (le combat n'est pas le sujet, les sons n'y sont pas) */
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#menu button,#menu a');if(!b)return;if(b.id==='mHub'){e.stopImmediatePropagation();e.preventDefault();parent!==window&&parent.postMessage({pln:'hub'},'*')}else if(b.dataset.diff||/^(introBtn|outroBtn|mOutro)$/.test(b.id)){e.stopImmediatePropagation();e.preventDefault()}},true);
