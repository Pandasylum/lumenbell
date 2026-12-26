/* pose(html, sons) : la page du jeu (site/ch6/index.html) rendue autonome, avec le banc et l'après. Chaque remplacement doit tomber une fois, sinon la planche ne se fait pas. */
const fs=require('fs'),path=require('path'),ICI=__dirname,R=process.env.SITE||path.join(ICI,'../../../site/');/* SITE : le site/ d'une autre copie du dépôt, finir par / */
module.exports=()=>{let h=fs.readFileSync(R+'ch6/index.html','utf8');const un=(a,b)=>{const n=h.split(a).length-1;if(n!==1)throw new Error(n+' × '+a.slice(0,90));h=h.split(a).join(b)};
  const G=['commun','phase1'];
  un('<link rel="stylesheet" href="../fonts.css">','<style>'+fs.readFileSync(R+'fonts.css','utf8')+'</style>');
  un('<script src="../sons.js"></script>','<script>'+fs.readFileSync(path.join(ICI,'banc.js'),'utf8')+'</script><script>'+fs.readFileSync(R+'sons.js','utf8')+'</script>'+G.map(g=>'<script type="text/plain" id="pk-'+g+'">'+fs.readFileSync(R+'ch6/sounds/'+g+'.js','utf8')+'</script>').join(''));
  h=h.replace(/window\.LB_PACKS=\[[^\]]*\]/,'window.LB_PACKS='+JSON.stringify(G));
  un("s.src=PACK_DIR+g+'.js'","s.src=URL.createObjectURL(new Blob([document.getElementById('pk-'+g).textContent],{type:'text/javascript'}))");
  un('function avanceC(dt){const F=S.f;S.dt=dt;','function avanceC(dt){window.__image();const F=S.f;S.dt=dt;');
  un('function peintC(c,t){','function peintC(c,t){if(window.SANSDESSIN||window.SAUTE)return;');
  un("addEventListener('blur',()=>pause(true));",'');
  require('./apres.js')(un);
  return h};
