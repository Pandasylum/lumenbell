/* ---------- LB.journal : les dernières erreurs du jeu, gardées sur l'appareil (clé lb-journal), rien n'est envoyé ----------
   Attrape tout seul les erreurs non gérées (boucles comprises) ; une erreur avalée par un try/catch s'inscrit à la main : LB.journal.note(e).
   Taille fixe : LB.JOURNAL_T.max lignes. La même erreur au même endroit ne fait qu'une ligne avec un compteur, écrite au plus toutes les LB.JOURNAL_T.ecrit ms.
   Une ligne : {d: date (ms), v: version, l: lieu (chapitre, écran ou phase), m: message court, c: fichier:ligne:colonne fonction, n: fois}. liste() : les lignes, la plus récente d'abord ; vide() ; texte() : à copier.
   La lecture à l'écran n'existe que dans la version d'essai (shared/essai/essai.js). Test : tests/journal.js. */
LB.JOURNAL_T={max:20,msg:140,ecrit:5000};
LB.journal=(()=>{
  const T=LB.JOURNAL_T,CLE='lb-journal',vus=new Set();let attend=new Map(),timer=0;
  const lit=()=>{try{const a=JSON.parse(LB.store.get(CLE,'[]'));return Array.isArray(a)?a.filter(x=>x&&typeof x.m==='string'):[]}catch(e){return[]}};
  function ecrit(){clearTimeout(timer);timer=0;if(!attend.size)return;
    const a=lit();for(const [k,x] of attend){const o=a.find(y=>y.m+'|'+y.c+'|'+y.l===k);if(o){o.n=(+o.n||1)+x.n;o.d=x.d;o.v=x.v}else a.push(x)}
    attend=new Map();LB.store.set(CLE,JSON.stringify(a.sort((x,y)=>y.d-x.d).slice(0,T.max)))}
  /* « ch3/index.html:12:34 drawBoss » : première ligne de la pile qui désigne un fichier */
  function endroit(e,f,li,co){const s=e&&typeof e.stack==='string'?e.stack.split('\n'):[];
    for(const l of s){const r=/(?:at\s+(?:([^\s(]+)\s+\()?|([^@\s]*)@)?([^\s()@]+):(\d+):(\d+)\)?\s*$/.exec(l);if(r)return court(r[3])+':'+r[4]+':'+r[5]+((r[1]||r[2])?' '+(r[1]||r[2]):'')}
    return f?court(f)+':'+(li||0)+':'+(co||0):''}
  const court=u=>String(u).split(/[?#]/)[0].split('/').slice(-2).join('/').replace(/^site\//,'').slice(-40);
  const lieu=()=>{const s=LB.mem&&LB.mem.screen&&LB.mem.screen();return(LB.id||'hub')+(s?' '+s:'')};
  function note(e,f,li,co){try{
    const m=String(e&&e.message!==undefined?(e.name&&e.name!=='Error'?e.name+': ':'')+e.message:e).slice(0,T.msg),c=endroit(e,f,li,co),l=lieu(),k=m+'|'+c+'|'+l;
    let x=attend.get(k);if(!x){if(attend.size>=T.max)return;attend.set(k,x={n:0,m,c,l})}
    x.n++;x.d=Date.now();x.v=(LB.VERSION||'')+(LB.BUILD?' '+LB.BUILD:'');
    if(!vus.has(k)&&vus.size<50){vus.add(k);ecrit()}else if(!timer)timer=setTimeout(ecrit,T.ecrit)}catch(x){}}   /* le journal ne fait jamais d'erreur lui-même */
  window.addEventListener('error',ev=>{if(ev.message||ev.error)note(ev.error||ev.message,ev.filename,ev.lineno,ev.colno)});
  window.addEventListener('unhandledrejection',ev=>note(ev.reason));
  window.addEventListener('pagehide',ecrit);document.addEventListener('visibilitychange',()=>{if(document.hidden)ecrit()});
  const date=d=>{const t=new Date(d),z=n=>String(n).padStart(2,'0');return isNaN(t)?'?':z(t.getDate())+'/'+z(t.getMonth()+1)+' '+z(t.getHours())+':'+z(t.getMinutes())};
  return{note,
    liste(){ecrit();return lit()},
    vide(){attend=new Map();vus.clear();LB.store.set(CLE,'[]')},
    texte(){return LB.journal.liste().map(x=>date(x.d)+' · v'+x.v+' · '+x.l+' · ×'+x.n+'\n'+x.m+'\n'+x.c).join('\n\n')}};
})();
