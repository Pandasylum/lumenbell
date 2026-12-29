/* Démo : cuit en images ce que le menu et l'intro du Chapitre II laissent voir du Phare et du Sans-nom (deux ombres), pour que la démo n'embarque pas leurs dessins.
   Usage : node tools/demo-cuire.js   -> build/demo-c2/{phare,ombre}.webp et planche.json. À relancer si ces dessins changent (le build de la démo le dit).
   phare : la silhouette du menu (61-menu-scene.js, DK.phare), en noir ; ombre : le Sans-nom de l'intro (CDA.ombreSN), une image toutes les 1/im s, fondues entre elles au rendu. */
const {chromium}=require('playwright'),{execFileSync}=require('child_process'),fs=require('fs'),path=require('path');
const R=path.join(__dirname,'..'),D=path.join(R,'build/demo-c2');
const Z={t0:21.75,t1:33.5,im:5,col:8,r:150,k:.55};   // secondes de l'intro où l'ombre est visible ; rayon de cuisson et finesse
(async()=>{
  const page_=execFileSync('python3',['-c','import sys;sys.dont_write_bytecode=True;sys.path.insert(0,"build");from assemble import source;sys.stdout.write(source("ch2-silent-bells"))'],{cwd:R,maxBuffer:1<<26,encoding:'utf8'});
  const fin=page_.lastIndexOf('})();');const html=page_.slice(0,fin)+'window.__C={DA3,LB,DK};\n'+page_.slice(fin);
  const b=await chromium.launch(),p=await b.newPage({viewport:{width:960,height:540}});
  await p.route('**/*',r=>r.request().url()==='http://demo.test/'?r.fulfill({contentType:'text/html; charset=utf-8',body:html}):r.abort());
  await p.goto('http://demo.test/');await p.waitForFunction(()=>window.__C);
  const o=await p.evaluate(Z=>{const {DA3,LB,DK}=window.__C,mk=(w,h)=>{const e=document.createElement('canvas');e.width=w;e.height=h;return e};
    const noir=(e,x)=>{x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#000';x.fillRect(0,0,e.width,e.height);x.globalCompositeOperation='source-over'};
    /* le Phare du menu : x de 660 à 980, y de 0 à 470, deux pixels par unité */
    const ph=mk(640,940),x=ph.getContext('2d');x.scale(2,2);x.translate(-660,0);x.save();x.translate(812,428);x.scale(.92,.92);DK.phare(x,{s:-1,nu:1,pal:['#051d26','#12434c','#4d948d'],rim:'#d2f7e4',jo:'#03141b',lis:'190,240,222',toit:['#041a22','#0e3a44','#3f827e'],bois:['#04141b','#0f333b','#336f6e']});x.restore();noir(ph,x);
    /* le Sans-nom : boîte commune à toutes les images, puis la planche */
    const n=Math.ceil((Z.t1-Z.t0)*Z.im)+1,W=1500,H=1100,cx=750,cy=450,e=mk(W,H),q=e.getContext('2d',{willReadFrequently:true}),X=DA3().X;
    const une=i=>{q.setTransform(1,0,0,1,0,0);q.globalAlpha=1;q.globalCompositeOperation='source-over';q.clearRect(0,0,W,H);q.save();q.setTransform(Z.k,0,0,Z.k,0,0);X.sansFond(q,cx/Z.k,cy/Z.k,Z.r,Z.t0+i/Z.im,1,1,{lum:0});q.restore();noir(e,q)};
    let a=W,b=H,c=0,d=0;for(let i=0;i<n;i+=3){une(i);const A=q.getImageData(0,0,W,H).data;for(let y=0;y<H;y+=2)for(let u=0;u<W;u+=2)if(A[(y*W+u)*4+3]>6){if(u<a)a=u;if(u>c)c=u;if(y<b)b=y;if(y>d)d=y}}
    a-=8;b-=8;c+=8;d+=8;const w=c-a,h=d-b,P=mk(w*Z.col,h*Math.ceil(n/Z.col)),s=P.getContext('2d');for(let i=0;i<n;i++){une(i);s.drawImage(e,a,b,w,h,i%Z.col*w,Math.floor(i/Z.col)*h,w,h)}
    const u=Z.k*Z.r;return{ph:ph.toDataURL('image/webp',.8),om:P.toDataURL('image/webp',.6),bord:[a,b,c,d],planche:{n,im:Z.im,t0:Z.t0,col:Z.col,w,h,dx:(cx-a)/u,dy:(cy-b)/u,lx:w/u,ly:h/u}}},Z);
  await b.close();
  for(const[n,k]of[['phare','ph'],['ombre','om']])fs.writeFileSync(path.join(D,n+'.webp'),Buffer.from(o[k].split(',')[1],'base64'));
  o.planche.source=execFileSync('python3',['-c','import sys;sys.dont_write_bytecode=True;sys.path.insert(0,"build");import demo;print(demo.empreinte())'],{cwd:R,encoding:'utf8'}).trim();
  fs.writeFileSync(path.join(D,'planche.json'),JSON.stringify(o.planche)+'\n');console.log(o.bord,o.planche);
})().catch(e=>{console.error(e);process.exit(1)});
