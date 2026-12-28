"""Les six géants du jeu, tirés du dépôt sans les recopier : chaque chapitre est enfermé dans sa fonction, avec un faux document (aucun bouton, aucun son), et ne rend que son dessin.
js(rd) rend le texte JavaScript de l'objet BOSS = {ch1 à ch6} ; les géants des C5 et C6, pas encore codés, viennent de leurs planches validées."""
SHARED=['00-lb.js','04-store.js','05-access.js','08-lang.js','09-mem.js','14-quality.js','16-hero.js','18-boss-diff.js','19-mains.js','19-phases.js','19-tisse.js','20-chute.js','20-saut.js','20-watcher.js','22-da-kit.js','23-fx-kit.js','24-cine.js','25-scene.js','26-foudre.js','27-impact.js','27-grands-contres.js','27-contre.js','28-esprit.js','28-elements.js','29-matiere.js','29-matiere-eau.js','29-matiere-glace.js','29-matiere-foudre.js','29-matiere-plante.js','29-matiere-vortex.js','29-matiere-nappe.js','29-matiere-lumiere.js','29-passe.js','29-parfait.js','29-tenir.js','32-ailes.js','33-volume.js','33-bois.js','33-pierre.js','33-lointains.js','33-bati.js','33-chaine.js','33-laiton.js','33-joyau.js','33-oeil.js','33-visage.js','39-flot.js','39-vortex.js']
FAUX="""
/* faux document des chapitres : rien ne s'affiche, rien ne sonne ; seules les toiles sont vraies */
const NUL=(()=>{const f=function(){};const p=new Proxy(f,{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k===Symbol.iterator?function*(){}:k==='length'?0:p,set:()=>true,apply:()=>p,construct:()=>p,has:()=>true});return p})();
const fauxDoc=()=>{const cv=document.createElement('canvas');cv.width=960;cv.height=540;return new Proxy({},{get:(t,k)=>k==='createElement'?n=>n==='canvas'?document.createElement(n):NUL:k==='getElementById'||k==='querySelector'?id=>/^#?(c|cv|canvas|game)$/.test(id)?cv:NUL:k==='hidden'?false:NUL,set:()=>true})};
/* un LB par chapitre : ce qu'un chapitre y pose ne touche pas les autres ; ce qui manque (menus, sons) ne fait rien */
const boite=()=>{const o={setup:NUL};return new Proxy(o,{get:(t,k)=>k in t?t[k]:k in LB0?LB0[k]:NUL})};
"""
D='chapters/'
CH={
 'ch1':(D+'ch1-ember-bridge/src/js/',['02-core.js','10-effects.js','26-boss-body.js','27-boss-fx.js','27-plaies.js','27-fins-kit.js'],'{COLOSSE,DEF,piste,PLAIES}',"let Q=null,R=null;const snd=()=>{};"),
 'ch2':(D+'ch2-silent-bells/src/js/',['02-core.js','10-effects.js','14-draw-helpers.js','15-da.js','33-contres-kit.js','35-ancien-corps.js','37-ancien-gestes.js'],'{S,ANCIEN,CRANS,sur:(c,f)=>{const o=ctx;ctx=c;try{return f()}finally{ctx=o}},temps:t=>{gt=rt=t},ARM_BACK,BACK_DIR,ARM_REST}',"const newPl=()=>({}),BLC={niv:()=>0},RIP={k:'',casse:{debut:()=>null,fin:()=>null,sauf:()=>{}}},RPR={cage:()=>0};"),
 'ch3':(D+'ch3-hollow-roots/src/js/',['02-core.js','06-tables.js','44-p3-boss.js','45-p3-corps.js'],'{B3,BN}',"const CTN={},TAU=Math.PI*2,CF3={sou:s=>s,tor:s=>s,nc:()=>0,plaies:()=>{}};"),
 'ch4':(D+'ch4-frostbound/src/js/',['02-core.js','05-outils.js','06-tables.js','08-matieres.js','09-givre.js','40-p3-tables.js','40-p3-outils.js','44-p3-boss.js','43-p3-scribe.js','48-p3-gestes.js','return{scribe,GE3,SC4,S5}})();'],'P3',"const neufP1=()=>({}),neufP2=neufP1,neufP3=neufP1;"),
}
Q='docs/planches/'
PL={
 'ch5':(['src-c4-refonte/kit4.js','src-c5-persos/kit5.js','src-c5-persos/desenchaine.js','src-c5-persos/argente.js','src-c5-decors/d5.js','src-c5-p1/ag-vif.js','src-c5-p1/dz-vif.js','src-c5-p1/cendre.js','src-c5-p2/geant.js'],'K5.init&&K5.init();DZ.init();DV.init&&DV.init();GT.init();','{GT}'),
 'ch6':(['src-c4-refonte/kit4.js','src-c6-persos/kit6.js','src-c6-scenes/chaine6.js','src-c6-persos/blessures.js','src-c6-sorts/fente6.js','src-c6-persos/etoffes.js','src-c6-persos/vharos.js','src-c6-persos/nocthrys.js','src-c6-persos/monstre.js','src-c6-scenes/bati6.js','src-c6-scenes/decors6.js','src-c6-sorts/matiere.js','src-c6-sorts/moteur.js','src-c6-sorts/nocthrys6.js','src-c6-sorts/nomo.js'],'NO.init();DN.init();','{NR,NO,DN}'),
}
def chapitre(rd,n):
    if n in PL:
        fs,ini,ret=PL[n];return n+":(()=>{const LB=boite()"+(',HX=185,HY=458' if n=='ch5' else '')+";\n"+'\n'.join(rd(Q+f) for f in fs)+"\nlet pret=0;return{init(){if(pret)return;pret=1;"+ini+"},..."+ret+"}})()"
    d,fs,ret,pre=CH[n]
    return n+":(()=>{const LB=boite(),document=fauxDoc(),addEventListener=()=>{},window=NUL;"+pre+"\n"+'\n'.join(rd(d+f) if f.endswith('.js') else f for f in fs)+"\nreturn "+ret+"})()"
def js(rd,qui=None):
    return FAUX+"const LB0=LB,BOSS={"+',\n'.join(chapitre(rd,n) for n in [*CH,*PL] if not qui or n in qui)+"};\n"
