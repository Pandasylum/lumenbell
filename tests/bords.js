// Bords peints : node tests/bords.js [ch1 … ch7]   Sortie attendue : 0 défaut
// Sur un écran plus large que 16:9, le décor va jusqu'aux bords (LB.ailes). Une image qui ne repeint pas un bord y laisse la précédente : bandes barbouillées et couture
// (C6, 28 déc. 2026). Le test vide tout le canvas (transparent), laisse passer une image et échoue s'il reste du transparent (une vignette seule ne suffit pas à peindre) : menu, les trois phases (entrée comprise), intro et fin.
const path=require('path'),launch=require('./launch'),{horloge,avance}=require('./horloge');
const VP=(process.env.VP||'915x412').split('x').map(Number);   /* VP=1280x720 : un autre format */
const LARGE={viewport:{width:VP[0],height:VP[1]},isMobile:true,hasTouch:true,locale:'fr-FR'};
const IDS=process.argv.slice(2).length?process.argv.slice(2):['ch1','ch2','ch3','ch4','ch5','ch6','ch7'];
const TOLERE=.002;   /* part de l'image */
const SECOUSSE=8;    /* px en haut et en bas non jugés : le liseré qu'une secousse de coup découvre quelques images. Les côtés le sont sur toute la hauteur jugée */

const SONDE=()=>{const P=CanvasRenderingContext2D.prototype,larg=Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype,'width').get;
  const vus=new Set();for(const f of ['drawImage','fill','fillRect']){const o=P[f];P[f]=function(...a){if(this.canvas.isConnected)vus.add(this.canvas);return o.apply(this,a)}}
  const ecran=()=>[...document.querySelectorAll('canvas')].filter(c=>{const r=c.getBoundingClientRect();return c.offsetParent!==null&&r.height>300&&larg.call(c)>100});
  window.__teint=()=>{for(const c of ecran()){const x=c.getContext('2d');x.save();P.setTransform.call(x,1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.filter='none';x.shadowColor='transparent';P.clearRect.call(x,0,0,larg.call(c),c.height);x.restore()}vus.clear()};
  window.__reste=SECOUSSE=>ecran().filter(c=>vus.has(c)).map(c=>{const w=larg.call(c),h=c.height,D=c.getContext('2d').getImageData(0,0,w,h).data;let n=0,a=w,b=0;
    for(let y=SECOUSSE;y<h-SECOUSSE;y+=2)for(let x=0;x<w;x+=2){const i=(y*w+x)*4;if(D[i+3]<250){n++;if(x<a)a=x;if(x>b)b=x}}
    return{id:c.id,part:n/(Math.ceil(w/2)*Math.ceil((h-2*SECOUSSE)/2)),x:n?a+'–'+b+' sur '+w:''}})};

async function chapitre(b,id){const bad=[],page='file://'+path.resolve(__dirname,'../site/'+id+'/index.html');let vues=0;
  const ouvre=async()=>{const ctx=await b.newContext(LARGE);await ctx.addInitScript(id=>{localStorage.setItem('lb-lang','fr');for(const [k,v] of [['unl','3'],['intro','1'],['end','1']])localStorage.setItem('lb-'+id+'-'+k,v);localStorage.setItem('db-unl','3')},id);
    await horloge(ctx,10);const pg=await ctx.newPage();pg.on('pageerror',e=>bad.push(id+' : '+e.message));await pg.goto(page);await avance(pg,1500);await pg.evaluate(SONDE);await pg.keyboard.press('Shift');return{ctx,pg}};
  const clic=(pg,s)=>pg.evaluate(s=>{const e=document.querySelector(s);if(e&&!e.disabled&&!e.hidden&&e.offsetParent!==null){e.click();return true}return false},s);
  const vu={};const regarde=async(pg,nom)=>{await pg.evaluate(()=>window.__teint());await avance(pg,40);for(const r of await pg.evaluate(s=>window.__reste(s),SECOUSSE)){vues++;if(r.part>TOLERE&&!(vu[nom+r.id]>r.part)){vu[nom+r.id]=r.part;vu[nom+r.id+'t']=id+' '+nom+' : '+(r.part*100).toFixed(1)+' % non peint (#'+r.id+', colonnes '+r.x+')'}}};
  {const {ctx,pg}=await ouvre();await regarde(pg,'menu');await ctx.close()}
  for(const ph of [1,2,3]){const {ctx,pg}=await ouvre();await clic(pg,'#menu [data-diff=normal]');await clic(pg,'#mphP [data-ph="1"]');await avance(pg,300);
    if(ph>1){await clic(pg,'#phases button[data-ph="'+ph+'"]');await avance(pg,200)}
    let go=false;for(let i=0;i<500&&!go;i++){if(i%8===2)await regarde(pg,'entrée '+ph);await clic(pg,'#go');go=i>2&&await pg.evaluate(()=>!document.documentElement.classList.contains('lb-scene')&&document.getElementById('ov').hidden&&(document.querySelector('.fondt')||{hidden:true}).hidden);if(!go){if(i>60){await clic(pg,'#cineSkip');await clic(pg,'#skip')}await avance(pg,250)}}
    if(!go)bad.push(id+' phase '+ph+' : le combat ne démarre pas');
    for(let i=0;i<5;i++){await avance(pg,1600);await pg.keyboard.press('Space');await regarde(pg,'phase '+ph)}await ctx.close()}
  for(const k of ['intro','outro']){const {ctx,pg}=await ouvre();if(!await clic(pg,'#'+k+'Btn')){bad.push(id+' : bouton ▶ '+k+' absent');await ctx.close();continue}await avance(pg,200);
    for(let i=0;i<40&&await pg.evaluate(()=>{const c=document.getElementById('cine');return!!c&&!c.hidden});i++){await regarde(pg,k);await avance(pg,3000)}await ctx.close()}
  bad.push(...Object.keys(vu).filter(k=>k.endsWith('t')&&typeof vu[k]==='string').map(k=>vu[k]));
  if(!vues)bad.push(id+' : aucune image regardée');
  return[...new Set(bad)]}

(async()=>{const b=await launch(),bad=[];for(const id of IDS){const l=await chapitre(b,id);l.forEach(x=>console.log(x));console.log(id,l.length?'KO':'OK');bad.push(...l)}
  await b.close();console.log(bad.length+' défaut'+(bad.length>1?'s':''));process.exit(bad.length?1:0)})();
