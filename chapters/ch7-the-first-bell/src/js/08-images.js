/* ---------- les salles peintes : une image par salle, hors de la page, chargée quand on en approche ----------
   Le build écrit images/<n>.js à côté de la page, comme les groupes de sons (build/build_chapter.py, clé « images » de chapter.json) : une page ouverte sans serveur ne peut pas lire une image à côté d'elle.
   IMAGES.charge(n) l'apporte et la décode ; IMAGES.garde([n…]) rend les autres. Jamais plus de deux salles en mémoire : celle où l'on est, celle d'après. C7M.CUITES est l'endroit où le dessin les lit. */
const IMAGES=(()=>{const L=new Map(),sac=()=>window.LB_IMG=window.LB_IMG||{};
  const decode=async(n,src)=>{const i=new Image();i.src=src;await i.decode();const e=document.createElement('canvas');e.width=i.width;e.height=i.height;e.getContext('2d').drawImage(i,0,0);return e};
  const pose=(n,o)=>{const src=sac()[n];delete sac()[n];if(!src)return rate(n,o);decode(n,src).then(e=>{if(L.get(n)!==o){LB.mem.zero(e);return}o.pret=true;C7M.CUITES[n]=e},()=>rate(n,o))};
  /* un fichier qui n'arrive pas : on le redemande, la salle attend dans le noir */const rate=(n,o)=>{if(L.get(n)===o){L.delete(n);setTimeout(()=>{if(o.veut&&!L.has(n))charge(n)},IMG_T.encore)}};
  function charge(n){if(L.has(n))return;const o={pret:false,veut:true};L.set(n,o);const s=document.createElement('script');s.src='images/'+n+'.js';s.onload=()=>{s.remove();pose(n,o)};s.onerror=()=>{s.remove();rate(n,o)};document.head.appendChild(s)}
  function rend(n){const o=L.get(n);if(!o)return;o.veut=false;L.delete(n);if(C7M.CUITES[n])LB.mem.zero(C7M.CUITES[n]);delete C7M.CUITES[n]}
  /* une image donnée à qui la gardera et la rendra lui-même */const prends=n=>{const e=C7M.CUITES[n];L.delete(n);delete C7M.CUITES[n];return e};
  return{charge,prends,pret:n=>!!(L.get(n)&&L.get(n).pret),garde(G){for(const n of [...L.keys()])if(!G.includes(n))rend(n)}}})();
