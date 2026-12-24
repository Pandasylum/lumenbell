/* Tutoriel, scène « Tenir » : cuit en deux planches d'images le vrai premier sort du Chapitre II, la vague de larmes de la Voix, tenu par le Veilleur.
   Usage : node tools/tuto-voix.js [dossier]   -> voix.webp, vague.webp et voix.json (dossier par défaut : site/src/img, et le json s'affiche). À relancer si la Voix ou sa vague changent.
   La partie se joue pour de vrai, au temps simulé ; seuls la Voix (drawBoss2) et son sort (larmes, puis SUR.larmes) sont peints, sur un canvas transparent.
   Rien n'est peint à la main ici : le Veilleur, son dôme et le décor sont ceux du Tutoriel. */
const {chromium}=require('playwright'),{execFileSync}=require('child_process'),fs=require('fs'),path=require('path');
const R=path.join(__dirname,'..'),D=process.argv[2]||path.join(R,'site/src/img');
const suite=(a,b,d)=>Array.from({length:Math.round((b-a)/d)},(_,i)=>+(a+i*d).toFixed(3));
/* t : instants des images, en secondes depuis le début du sort (la vague va à pas serrés sur le dôme ; ailleurs le Tutoriel la fait glisser entre deux images) ; k, q : finesse et qualité (webp par Pillow, dont la transparence se compresse aussi) ; ech : la Voix est plus petite que dans le jeu, pour tenir entière dans la vue du Tutoriel (comme le Colosse) ; ses larmes partent de son miroir ainsi réduit ;
   appui : avant le choc ; lache : après le passage */
const Z={dur:2.62,vague:{t:[...suite(.04,.6,.04),...suite(.6,1.24,.08),...suite(1.24,2.28,.04),...suite(2.28,2.6,.08)],k:1.1,q:60},voix:{t:[0,.44,.48,.52,.56,.6,.66,.74,.84,1,1.3],k:1.35,q:74},ech:.61,large:4000,appui:.42,lache:.2};
(async()=>{
  const src=execFileSync('python3',['-c','import sys;sys.dont_write_bytecode=True;sys.path.insert(0,"build");from assemble import source;sys.stdout.write(source("ch2-silent-bells"))'],{cwd:R,maxBuffer:1<<26,encoding:'utf8'});
  const fin='LB.loop.add(loop);',i=src.lastIndexOf(fin);if(i<0)throw new Error('boucle du chapitre introuvable');
  const html=src.slice(0,i)+'window.__C={LB,get S(){return S},get gt(){return gt},pas(d){rt+=d;gt+=d;update(d);gameUpdate(d)},down,up,nu(k){WX.wail=()=>{};const f=wailSrc;wailSrc=th=>{const c=Object.assign({},f(th));c.fy=GY-(GY-c.fy)*k;return c}},combat(){startRun("normal",true);S.cine=null;beginPlay()},HX,GY,W,sur(c,f){const o=ctx;ctx=c;try{f()}finally{ctx=o}},voix(x,k){ctx.save();ctx.translate(x,GY);ctx.scale(k,k);ctx.translate(-x,-GY);drawBoss2();ctx.restore()},src:th=>wailSrc(th),sort(th){drawTears(th);if(gt>=th.tl)SUR.larmes(th)}};'+src.slice(i+fin.length);
  const b=await chromium.launch(),p=await b.newPage({viewport:{width:960,height:540}});p.on('pageerror',e=>{console.error(e);process.exitCode=1});
  await p.route('**/*',r=>r.request().url()==='http://tuto.test/'?r.fulfill({contentType:'text/html; charset=utf-8',body:html}):r.abort());
  await p.goto('http://tuto.test/');await p.waitForFunction(()=>window.__C);
  const o=await p.evaluate(Z=>{const C=window.__C,pas=1/100;C.combat();let n=0;
    const vague=()=>C.S.threats.find(t=>t.k==='wail'&&!t.ill);while(!vague()&&n++<3000)C.pas(pas);const th=vague();if(!th)throw new Error('pas de vague de larmes');C.LB.lecon.reussie();C.nu(Z.ech);   /* la leçon n'arrête plus le temps */
    const T0=th.t0,cv=(w,h)=>{const e=document.createElement('canvas');e.width=w;e.height=h;return e},Lr=C.W+400,Hr=C.GY+40+120,OX=200,OY=120;
    const x0=C.src(th).x0,L=[Z.vague,Z.voix].map(({k,t,q})=>({k,t,q,im:[],e:cv(Math.ceil(Lr*k),Math.ceil(Hr*k)),n:0}));let bas=false,leve=false;
    const prend=(l,f)=>{const c=l.e.getContext('2d',{willReadFrequently:true});c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,l.e.width,l.e.height);c.setTransform(l.k,0,0,l.k,OX*l.k,OY*l.k);c.save();C.sur(c,f);c.restore();
      const w=l.e.width,h=l.e.height,A=c.getImageData(0,0,w,h).data;let x0=w,y0=h,x1=-1,y1=-1;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(A[(y*w+x)*4+3]>9){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
      if(x1<0){l.im.push(null);return}const g=cv(x1-x0+1,y1-y0+1);g.getContext('2d').drawImage(l.e,-x0,-y0);l.im.push({g,x:x0/l.k-OX,y:y0/l.k-OY-C.GY})};
    for(let u=0;u<Z.dur;u=C.gt-T0){
      if(!bas&&C.gt>=th.ta-Z.appui){bas=true;C.down()}if(bas&&!leve&&C.gt>=th.tb+Z.lache){leve=true;C.up()}
      L.forEach((l,i)=>{if(l.n<l.t.length&&u>=l.t[l.n]-.004){l.n++;prend(l,i?()=>C.voix(x0,Z.ech):()=>C.sort(th))}});
      C.S.threats=C.S.threats.filter(t=>t===th);C.pas(pas)}
    const R=L.map((l,i)=>{let x=0,y=0,h=0;const m=l.im.map(o=>{if(!o)return 0;if(x+o.g.width>Z.large){x=0;y+=h+2;h=0}const r=[x,y,o.g.width,o.g.height,Math.round(o.x*10)/10,Math.round(o.y*10)/10];x+=o.g.width+2;h=Math.max(h,o.g.height);return r});
      const P=cv(Math.max(...m.map(r=>r?r[0]+r[2]:0)),y+h),c=P.getContext('2d');l.im.forEach((o,j)=>{if(o)c.drawImage(o.g,m[j][0],m[j][1])});return{url:P.toDataURL('image/png'),w:P.width,h:P.height,t:l.t,k:l.k,m}});
    return{R,res:th.res,HX:C.HX,GY:C.GY,tl:th.tl-T0,ta:th.ta-T0,tb:th.tb-T0,va:(x0-C.HX-52)/(th.ti-th.tl),vb:(52+C.LB.DOME_FX.r+115)/th.pas}},Z);
  await b.close();const meta={hx:o.HX,sol:o.GY,tl:+o.tl.toFixed(3),ta:+o.ta.toFixed(3),tb:+o.tb.toFixed(3),va:Math.round(o.va),vb:Math.round(o.vb)};
  ['vague','voix'].forEach((n,i)=>{const r=o.R[i],f=path.join(D,n+'.webp');execFileSync('python3',['-c','import sys,io;from PIL import Image;Image.open(io.BytesIO(sys.stdin.buffer.read())).save(sys.argv[1],quality=int(sys.argv[2]),alpha_quality=55,method=6)',f,String(Z[n].q)],{input:Buffer.from(r.url.split(',')[1],'base64')});console.log(n,r.w+'x'+r.h,fs.statSync(f).size+' octets',r.m.length+' images');meta[n]={t:r.t,k:r.k,m:r.m}});
  console.log('tenir :',o.res);fs.writeFileSync(path.join(D,'voix.json'),JSON.stringify(meta));console.log(JSON.stringify(Object.assign({},meta,{vague:0,voix:0})));
})().catch(e=>{console.error(e);process.exit(1)});
