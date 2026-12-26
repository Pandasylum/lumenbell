// Chaque sort tenu, photographié dans tous les cas : réussi, sans dôme, relâché trop tôt, levé trop tard, boule gardée. À regarder à l'œil avant de montrer un sort.
// Le robot est celui de tests/tenirs.js, qui vérifie les suites et les PV mais ne voit pas l'image. Ce qu'on doit voir : docs/DA-REGLES.md, partie 3 ; modèle : docs/catalogue/tenir.webp.
// Usage (après python3 build/build_site.py) : node tools/tenirs-images.js ch4 1 normal dossier   -> dossier/<sort>.jpg, une rangée par cas, l'heure depuis le contact
//   MAX=900 : secondes de combat jouées (400 sinon) ; CAS=tient,rien : ces cas seulement. Phases : 1, 2, 3, 3.2 (seconde partie), comme dans tests/tenirs.js.
const fs=require('fs'),os=require('os'),path=require('path'),R=path.resolve(__dirname,'..')+'/',{horloge,avance}=require(R+'tests/horloge'),{copie}=require(R+'tests/squelette-page'),launch=require(R+'tests/launch');
const [ch,ph,dk='normal',O]=process.argv.slice(2);
/* ce que chaque chapitre peint pour une image */
const PEINT={ch2:'ctx=ctxMain;SC=SCm;draw();return cvm',ch3:'drawScene(ctxMain,gt);return cvm',ch4:'peint(cx,gt);return toile',ch5:'peint(cx);return ecran',ch6:'peintC(cx,gt);return toile'};
if(!PEINT[ch]||!ph||!O){console.log('Usage : node tools/tenirs-images.js ch2..ch6 phase normal|hard dossier');process.exit(1)}
let s=fs.readFileSync(R+'tests/tenirs.js','utf8');
/* une copie du robot, qui appelle __photo à chaque pas et laisse finir l'image ; si tests/tenirs.js change, l'outil le dit */
const met=(a,b)=>{const n=s.split(a).length-1;if(n!==1)throw new Error('tests/tenirs.js a changé, à reprendre ici ('+n+' fois) : '+a);s=s.replace(a,()=>b)};
met('const pv=S().hp;A.pas();','const pv=S().hp;A.pas();__photo(x,A);');
met("const CAS=['rien','lache','tard','bref','garde','fatigue','tient'];","const CAS=(process.env.CAS||'rien,lache,tard,garde,tient').split(',');");
met('if(t2>=x.W||!A.joue())','if(t2>=x.W+.35||!A.joue())');
met('suite?suite.s-.12:1e9','suite?suite.s-.47:1e9');
s=s.split('if(require.main===module)')[0].replace('module.exports={','module.exports={robot,T,CAS,').replace(/__dirname/g,()=>JSON.stringify(R+'tests')).replace(/require\('\.\//g,()=>"require('"+R+'tests/');
const tmp=path.join(fs.mkdtempSync(path.join(os.tmpdir(),'tenirs-')),'robot.js');fs.writeFileSync(tmp,s);const M=require(tmp);
(async()=>{const b=await launch(['--font-render-hinting=none']);try{const ctx=await b.newContext({viewport:{width:960,height:432}});
 await ctx.addInitScript(()=>{window.__mkLB=()=>window.__LB={};localStorage.setItem('lb-lang','fr')});await horloge(ctx,30);
 const pg=await ctx.newPage();pg.on('pageerror',e=>console.log('ERR',e.message));await pg.goto('file://'+copie(R+'site/'+ch+'/index.html','tenirs-img-'+ch+ph+dk));await avance(pg,600);
 await pg.evaluate(([l,ph,dk])=>{window.__A=__dedans(l);window.__A.neuf(ph,dk)},[M.LIEN[ch],+ph,dk]);await avance(pg,4000);
 const lu=Object.assign({},...Object.values(M.CHAPITRES[ch].tenirs)),a={lien:M.LIEN[ch],ph:+ph,dk,T:{...M.T,max:+process.env.MAX||400},CAS:M.CAS,lu,ici:Object.keys(M.CHAPITRES[ch].tenirs[ph]||{}),graine:77,sans:false};
 const R0=await pg.evaluate(([src,a,des])=>{const P=window.__P={},peint=__dedans('()=>{'+des+'}'),b0=performance.now();let suiv=null,der=-1,off=0;performance.now=()=>b0+off;Date.now=()=>b0+off;   /* l'horloge de la page est figée : les effets datés avancent avec le combat */
  window.__photo=(x,A)=>{off+=1000/60;const t=A.t();if(x&&t>x.s-.3&&(!suiv||suiv.q!==x.q))suiv={q:x.q,k:x.c.k,cas:x.cas,s:x.s,fin:x.W+.35+(x.c.g==='lacher'&&x.cas==='tient'?1:0)};
   if(!suiv)return;if(t>suiv.fin){suiv=null;return}if(t-der<.095&&t>der)return;der=t;const v=peint(),c=document.createElement('canvas');c.width=300;c.height=202;c.getContext('2d').drawImage(v,40*v.width/960,110*v.height/432,480*v.width/960,322*v.height/432,0,0,300,202);
   ((P[suiv.k]=P[suiv.k]||{})[suiv.cas]=P[suiv.k][suiv.cas]||[]).push([t-suiv.s,c])};
  return (0,eval)('('+src+')')(a).R},[String(M.robot),a,PEINT[ch]]);
 fs.mkdirSync(O,{recursive:true});
 for(const k of await pg.evaluate(()=>Object.keys(__P))){const u=await pg.evaluate(([k,r])=>{const L=['tient','rien','lache','tard','garde'].filter(c=>__P[k][c]),N=9,cv=document.createElement('canvas');cv.width=300*N;cv.height=222*L.length;const c=cv.getContext('2d');c.font='14px sans-serif';c.fillStyle='#111';c.fillRect(0,0,cv.width,cv.height);
   L.forEach((cas,j)=>{const v=r&&r.cas[cas]||{},F=__P[k][cas],b=cas==='tient'?null:cas==='rien'?v.hit:v.br,z=b==null?F:F.filter(f=>f[0]>b-.35&&f[0]<b+.6),I=z.length>N?Array.from({length:N},(_,i)=>z[Math.round(i*(z.length-1)/(N-1))]):z;
    c.fillStyle='#fd6';c.fillText(k+' / '+cas+'   dôme brisé '+(v.br??'non')+'   coup '+(v.hit??'non')+'   PV perdus '+(v.pv??'?'),6,j*222+15);I.forEach(([t,im],i)=>{c.drawImage(im,i*300,j*222+20);c.fillStyle='#fff';c.fillText((t<0?'':'+')+t.toFixed(2),i*300+5,j*222+36)})});
   return cv.toDataURL('image/jpeg',.85)},[k,R0[k]]);fs.writeFileSync(path.join(O,k.replace(/ /g,'_')+'.jpg'),Buffer.from(u.split(',')[1],'base64'))}
 console.log(fs.readdirSync(O).join(' '))}finally{await b.close()}})().catch(e=>{console.log('KO',e.message.slice(0,600));process.exit(1)});
