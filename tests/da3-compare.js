// Comparaison d'images du décor du Phare (C2) : node tests/da3-compare.js ecrire <dossier>  |  node tests/da3-compare.js comparer <avant> <apres>
// ecrire : dessine le décor (DA3) dans plusieurs cas fixes de site/ch2 et enregistre des PNG ; comparer : écart moyen et pire écart par image.
const fs=require('fs'),path=require('path');const launch=require('./launch');
const CAS=[['combat-t3','decor',3.7,1.6667,40,'false',''],['combat-t11','decor',11.2,1.6667,40,'false',''],['menu-sansphare','decor',7,1.5,0,'true','sansPhare:1'],['menu-sansphare-t2','decor',2.3,1.5,0,'true','sansPhare:1'],['ciel-seul','ciel',5.5,1.6667,-110,'',''],['combat-sansbaton','decor',9.1,1.6667,0,'true','']];
async function ecrire(dir){fs.mkdirSync(dir,{recursive:true});
  let h=fs.readFileSync(path.resolve(__dirname,'../site/ch2/index.html'),'utf8');
  const cle='S.d=DIFFS.normal;S.phase=2;applyLang();LB.loop.add(loop);';if(!h.includes(cle))throw new Error('repère introuvable');
  const tmp=path.resolve(__dirname,'../site/ch2/_cmp.html');fs.writeFileSync(tmp,h.replace(cle,cle+'window.__DA3=DA3;'));
  const b=await launch();const pg=await (await b.newContext({viewport:{width:1100,height:760}})).newPage();
  await pg.addInitScript(()=>{localStorage.setItem('db-unl','3')});await pg.goto('file://'+tmp);await pg.waitForTimeout(1500);
  for(const [nom,fn,t,sc,dy,sb,opt] of CAS){
    const url=await pg.evaluate(([fn,t,sc,dy,sb,opt])=>{const c=document.createElement('canvas');c.width=Math.round(960*sc);c.height=Math.round(540*sc);const x=c.getContext('2d');x.setTransform(sc,0,0,sc,0,0);
      const o=opt?{sansPhare:1}:undefined,D=window.__DA3();if(fn==='decor')D.decor(x,t,dy,sb==='true',o);else D.ciel(x,t,0,dy);return c.toDataURL('image/png')},[fn,t,sc,dy,sb,opt]);
    fs.writeFileSync(path.join(dir,nom+'.png'),Buffer.from(url.split(',')[1],'base64'))}
  fs.unlinkSync(tmp);await b.close()}
async function comparer(a,z){const b=await launch();const pg=await (await b.newContext()).newPage();
  for(const f of fs.readdirSync(a).filter(f=>f.endsWith('.png'))){
    const r=await pg.evaluate(async([u,v])=>{const ld=s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=s});const [A,B]=await Promise.all([ld(u),ld(v)]);
      const g=i=>{const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d');x.drawImage(i,0,0);return x.getImageData(0,0,c.width,c.height).data};
      const p=g(A),q=g(B);let s=0,m=0,n=0,big=0;for(let i=0;i<p.length;i+=4)for(let k=0;k<3;k++){const d=Math.abs(p[i+k]-q[i+k]);s+=d;if(d>m)m=d;if(d>12)big++}return{moy:s/(p.length/4*3),max:m,px12:big}},
      ['data:image/png;base64,'+fs.readFileSync(path.join(a,f)).toString('base64'),'data:image/png;base64,'+fs.readFileSync(path.join(z,f)).toString('base64')]);
    console.log(f.padEnd(26),'écart moyen',r.moy.toFixed(3),'| pire',r.max,'| valeurs écartées de plus de 12 :',r.px12)}
  await b.close()}
const [m,...r]=process.argv.slice(2);(m==='ecrire'?ecrire(r[0]):comparer(r[0],r[1])).catch(e=>{console.error(e);process.exit(1)});
