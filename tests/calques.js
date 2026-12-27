// Décor qui disparaît : quand le téléphone reprend la mémoire de la carte graphique, tous les calques pré-rendus se vident.
// Le test vide d'un coup tous les canvas hors écran, attend la réparation commune (LB.mem, shared/js/09-mem.js),
// puis vérifie qu'aucun canvas encore dessiné n'est resté vide. Un nouveau calque est couvert d'office.
// node calques.js [ch1|ch2|ch3|ch4|ch5|hub ...]   (sans argument : tout)   Sortie attendue : errs []
const path=require('path');const launch=require('./launch');
const ROOT=path.resolve(__dirname,'../site');
const want=process.argv.slice(2),IDS=want.length?want:['ch1','ch2','ch3','ch4','ch5','ch6','ch7','hub'];
const SCENES=IDS.flatMap(id=>id==='hub'?[['hub','hub']]:[[id,'menu'],[id,1],[id,2],[id,3]]);
const PAR=+process.env.PAR||3;   // pages ouvertes à la fois

/* posé avant la page : suit chaque canvas créé et ceux qui servent de source à drawImage */
function espion(){
  const all=new Set(),used=new Set(),ce=document.createElement.bind(document);
  document.createElement=(t,...a)=>{const e=ce(t,...a);if(String(t).toLowerCase()==='canvas'){all.add(e);
    e.__ou=(new Error().stack||'').split('\n').slice(2,6).map(s=>(s.match(/at (\S+)/)||[])[1]).join(' < ')}return e};
  const P=CanvasRenderingContext2D.prototype,d=P.drawImage;
  P.drawImage=function(i,...a){if(all.has(i))used.add(i);return d.call(this,i,...a)};
  const t=ce('canvas');t.width=t.height=32;const x=t.getContext('2d',{willReadFrequently:true});
  const vide=c=>{x.clearRect(0,0,32,32);d.call(x,c,0,0,32,32);const q=x.getImageData(0,0,32,32).data;for(let i=3;i<q.length;i+=4)if(q[i])return false;return true};
  /* le carton d'entrée se ferme, par son bouton ou par Entrée : le combat est parti */
  new MutationObserver(L=>{for(const m of L)if(m.target.id==='ov'&&m.oldValue===null&&m.target.hidden)window.__parti=true}).observe(document,{subtree:true,attributes:true,attributeFilter:['hidden'],attributeOldValue:true});
  window.__calques={
    perdre(){for(const c of all)if(!c.isConnected&&c.width>0)c.width=c.width},
    oublier(){used.clear()},
    vides(){const r=[];for(const c of used)if(c.width&&c.height&&vide(c))r.push(c.width+'x'+c.height+' '+c.__ou);return{vides:r,n:used.size}}}}

async function scene(b,[id,ph]){
  const pg=await b.newPage({viewport:{width:1100,height:760}}),errs=[];pg.on('pageerror',e=>errs.push(e.message));
  await pg.addInitScript(()=>{localStorage.setItem('lb-lang','fr');for(const n of [1,2,3,4,5,6,7])localStorage.setItem('lb-ch'+n+'-unl','3')});await pg.addInitScript(espion);
  await pg.goto('file://'+path.join(ROOT,id==='hub'?'':id,'index.html'));await pg.waitForTimeout(1500);
  if(typeof ph==='number'){
    const clic=s=>pg.evaluate(s=>{const e=document.querySelector(s);if(e&&!e.disabled&&e.offsetParent!==null){e.click();return true}return false},s);
    await clic('#menuBtn');await pg.waitForTimeout(200);await clic('#menu [data-diff=normal]');await clic('#mphP [data-ph="1"]');await pg.waitForTimeout(200);await clic('#phases button[data-ph="'+ph+'"]');await pg.waitForTimeout(150);
    let go=false;for(let i=0;i<250&&!go;i++){go=await clic('#go')||await pg.evaluate(()=>!!window.__parti);if(!go){await pg.keyboard.press('Enter');await clic('#cineSkip');await pg.waitForTimeout(120)}}   // la phase III passe par sa cinématique d'entrée
    if(!go)errs.push('le combat ne démarre pas');
    await pg.waitForTimeout(2500)}
  const mesure=async ms=>{await pg.evaluate(()=>__calques.oublier());await pg.waitForTimeout(ms);return pg.evaluate(()=>__calques.vides())};
  const av=await mesure(800);
  const deja=new Set(av.vides);let ap,perdus;   // un calque vide dès le départ (voile pas encore peint) n'est pas une perte
  await pg.evaluate(()=>__calques.perdre());await pg.waitForTimeout(2000);   // sonde toutes les 2 s, une réparation toutes les 3 s au plus : 5 s pour tout retrouver
  for(let i=0;i<4;i++){ap=await mesure(800);perdus=ap.vides.filter(v=>!deja.has(v));if(!perdus.length)break}
  await pg.close();
  if(ph!=='hub'&&!ap.n)errs.push('aucun calque dessiné : scène pas ouverte');
  console.log(id,ph,ap.n+' calques, '+perdus.length+' vides');
  return[...errs,...perdus.map(v=>'vide après perte : '+v)].map(e=>id+' '+ph+' : '+e)}

(async()=>{const b=await launch(),file=SCENES.slice(),errs=[];
  await Promise.all([...Array(PAR)].map(async()=>{while(file.length)errs.push(...await scene(b,file.shift()))}));
  console.log('errs',JSON.stringify(errs,null,1));await b.close();process.exit(errs.length?1:0)})();
