/* Filme les scènes, image par image. node filmer.js page.html dossier "naiss,_naiss,…" [hauteur 1080] [images/s 30] [t0,t1 | t : une seule image jpg]
   page.html : python3 build.py racine page.html --essai. « _ » devant : le jeu d'aujourd'hui. Le temps avance pas à pas : les ressorts du Cerf en ont besoin. */
const launch=require('../../../tests/launch'),{spawn}=require('child_process'),path=require('path'),fs=require('fs');
const D={foret:14.5,perdu:7,tour:6,naiss:11.4,egares:14.2,cerf:11.9,chef:14,fusion:13.6,dur:20.9};
(async()=>{const [,,page,dir,liste,h=1080,fps=30,un]=process.argv,H=+h,W=Math.round(H*16/9/2)*2,b=await launch(),p=await(await b.newContext({viewport:{width:1280,height:720},deviceScaleFactor:H/720,locale:'fr-FR'})).newPage();
p.on('pageerror',e=>{console.log('ERR',e.message);process.exit(1)});
await p.addInitScript(()=>{for(const k of ['unl','end','lecon','intro'])localStorage.setItem('lb-ch3-'+k,k==='unl'?'3':'1');localStorage.setItem('lb-lang','fr')});
await p.goto('file://'+path.resolve(page));await p.addStyleTag({content:fs.readFileSync(path.join(__dirname,'../../../build/fonts.css'),'utf8')});await p.evaluate(()=>Promise.all([...document.fonts].map(f=>f.load().catch(()=>0))));await p.waitForTimeout(600);
await p.evaluate(([W,H])=>{window.requestAnimationFrame=()=>0;__ev('LB.dpr=2.25');const k=document.createElement('canvas');k.width=W;k.height=H;const c=k.getContext('2d');window.vue=(n,t)=>{window.__at(c,t,n);return k.toDataURL('image/jpeg',.94).slice(23)}},[W,H]);
for(const n of liste.split(',')){const d=D[n.replace('_','')],N=Math.round(d*fps),t0=Date.now();
  if(un!=null){for(const t of un.split(','))fs.writeFileSync(path.join(dir,n+'-'+t+'.jpg'),Buffer.from(await p.evaluate(([n,t])=>vue(n,t),[n,+t]),'base64'));console.log(n,Date.now()-t0);continue}
  const tmp=path.join(dir,'tmp-'+n+'.mp4'),f=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r',fps,'-i','-','-an','-c:v','libx264','-preset','medium','-tune','animation','-crf',H>720?'21':'23','-maxrate','5M','-bufsize','10M','-threads','2','-vf','scale=out_color_matrix=bt709:out_range=tv','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-g',fps,'-movflags','+faststart',tmp],{stdio:['pipe','inherit','inherit']});
  for(let j=0;j<N;j++){const B=Buffer.from(await p.evaluate(([n,t])=>vue(n,t),[n,j/fps]),'base64');if(!f.stdin.write(B))await new Promise(r=>f.stdin.once('drain',r))}
  f.stdin.end();const code=await new Promise(r=>f.on('close',r));if(code)process.exit(code);fs.renameSync(tmp,path.join(dir,n+'.mp4'));console.log(n,N,'images',Math.round((Date.now()-t0)/1000)+' s')}
await b.close()})();
