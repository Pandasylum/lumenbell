/* Tutoriel : cuit le fond d'une leçon depuis le vrai décor du chapitre, sans personnage.
   Usage : node tools/tuto-fonds.js [dossier] [nom...]   -> <nom>.webp (dossier par défaut : site/src/img). À relancer quand le décor du chapitre change, puis python3 build/build_site.py.
   Ajouter un fond : une ligne dans FONDS ; ch = dossier du chapitre, boucle = la ligne où le jeu se lance (remplacée par la prise), y et h = la bande du monde (960 x 540) que montre la leçon
   (y = hauteur du sol dans le chapitre moins T.haut de site/src/js/09-tuto.js), prise = ce qui se peint, dans le même ordre que le rendu du chapitre. */
const {chromium}=require('playwright'),{execFileSync}=require('child_process'),fs=require('fs'),path=require('path');
const R=path.join(__dirname,'..'),K=1760/960,Q=82;
const FONDS={
 pont:{ch:'ch1-ember-bridge',boucle:'LB.loop.add(frame);',y:80,h:388,prise:"const t=20;c.drawImage(pFar(),0,0,W,H);BRD.sky(t);BRD.mist(.2);c.drawImage(pBridge(),0,0,W,H);BRD.lum(t,c,null,0,0,-9e3);BRD.front(t);"}
};
(async()=>{const [D=path.join(R,'site/src/img'),...noms]=process.argv.slice(2),b=await chromium.launch();
  for(const [n,F] of Object.entries(FONDS)){if(noms.length&&!noms.includes(n))continue;
    const src=execFileSync('python3',['-c','import sys;sys.dont_write_bytecode=True;sys.path.insert(0,"build");from assemble import source;sys.stdout.write(source(sys.argv[1]))',F.ch],{cwd:R,maxBuffer:1<<26,encoding:'utf8'}),i=src.lastIndexOf(F.boucle);
    if(i<0)throw new Error(n+' : boucle du chapitre introuvable');
    const html=src.slice(0,i)+'window.__F=k=>{const e=document.createElement("canvas");e.width=Math.round(960*k);e.height=Math.round('+F.h+'*k);const c=e.getContext("2d"),o=ctx;c.setTransform(k,0,0,k,0,-'+F.y+'*k);ctx=c;try{'+F.prise+'}finally{ctx=o}return e.toDataURL("image/png")};'+src.slice(i+F.boucle.length);
    const p=await b.newPage({viewport:{width:960,height:540},deviceScaleFactor:2});p.on('pageerror',e=>{console.error(n,e.message);process.exitCode=1});
    await p.route('**/*',r=>r.request().url()==='http://tuto.test/'?r.fulfill({contentType:'text/html; charset=utf-8',body:html}):r.abort());
    await p.goto('http://tuto.test/');await p.waitForFunction(()=>window.__F);const u=await p.evaluate(k=>window.__F(k),K),f=path.join(D,n+'.webp');
    execFileSync('python3',['-c','import sys,io;from PIL import Image;Image.open(io.BytesIO(sys.stdin.buffer.read())).convert("RGB").save(sys.argv[1],quality=int(sys.argv[2]),method=6)',f,String(Q)],{input:Buffer.from(u.split(',')[1],'base64')});
    console.log(n,fs.statSync(f).size+' octets');await p.close()}
  await b.close()})().catch(e=>{console.error(e);process.exit(1)});
