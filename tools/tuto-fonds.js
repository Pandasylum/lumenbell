/* Tutoriel : cuit le fond d'une leçon depuis le vrai décor du chapitre, sans personnage. L'image entière est peinte (les reflets la relisent), puis coupée à la bande.
   Usage : node tools/tuto-fonds.js [dossier] [nom...]   -> <nom>.webp (dossier par défaut : site/src/img). À relancer quand le décor du chapitre change, puis python3 build/build_site.py.
   Ajouter un fond : une ligne dans FONDS ; ch = dossier du chapitre, boucle = la ligne où le jeu se lance (remplacée par la prise ; suite : ce qui reste de cette ligne), y et h = la bande du monde (960 x 540) que montre la leçon
   (y = hauteur du sol dans le chapitre moins T.haut de site/src/js/09-tuto.js), prise = ce qui se peint, dans le même ordre que le rendu du chapitre. */
const {chromium}=require('playwright'),{execFileSync}=require('child_process'),fs=require('fs'),path=require('path');
const R=path.join(__dirname,'..'),K=1760/960,Q=82;
const FONDS={
 pont:{ch:'ch1-ember-bridge',boucle:'LB.loop.add(frame);',y:80,h:388,prise:"const t=20;ctx=c;c.drawImage(pFar(),0,0,W,H);BRD.sky(t);BRD.mist(.2);c.drawImage(pBridge(),0,0,W,H);BRD.lum(t,c,null,0,0,-9e3);BRD.front(t);"},
 fonderie:{ch:'ch1-ember-bridge',boucle:'LB.loop.add(frame);',y:82,h:320,prise:"Q=qNew();Q.mode='play';Q.time=20;ctx=c;qLayout();fdRec();FDN.back();FDN.dessus();"},
 miroirs:{ch:'ch2-silent-bells',boucle:'LB.loop.add(loop);',y:168,h:320,prise:"S.phase=2;S.mode='play';gt=rt=20;ctx=c;bg2();mirrorFloor();WX.water(2);DEC.SALLE.avant(c);DEC.SALLE.vieAvant(c,rt);"},
 bois:{ch:'ch3-hollow-roots',boucle:'LB.loop.add(loop);',y:200,h:320,prise:"S=fresh('normal');S.mode='play';decor(c,W,H,20,{});"},
 /* la brèche que la leçon fait sauter : au milieu du saut (table X de jump, 09-tuto.js) */
 terrasse:{ch:'ch4-frostbound',boucle:'LB.loop.add(now=>',suite:'void(now=>',y:148,h:320,prise:"S=neuf('normal',1);const F=S.f;F.gaps=[{u:428,w:94,n:0,t:0,th:0}];P1D.decor(c,20,0,{pull:0,open:0,lt:-9},-4000,F.END);gaps(c,20,0,-4000);P1D.avant(c,20,0);"}
};
(async()=>{const [D=path.join(R,'site/src/img'),...noms]=process.argv.slice(2),b=await chromium.launch();
  for(const [n,F] of Object.entries(FONDS)){if(noms.length&&!noms.includes(n))continue;
    const src=execFileSync('python3',['-c','import sys;sys.dont_write_bytecode=True;sys.path.insert(0,"build");from assemble import source;sys.stdout.write(source(sys.argv[1]))',F.ch],{cwd:R,maxBuffer:1<<26,encoding:'utf8'}),i=src.lastIndexOf(F.boucle);
    if(i<0)throw new Error(n+' : boucle du chapitre introuvable');
    const html=src.slice(0,i)+'window.__F=k=>{const e=document.createElement("canvas");e.width=Math.round(960*k);e.height=Math.round(540*k);const c=e.getContext("2d");c.setTransform(k,0,0,k,0,0);'+F.prise+'const z=document.createElement("canvas");z.width=e.width;z.height=Math.round('+F.h+'*k);z.getContext("2d").drawImage(e,0,-Math.round('+F.y+'*k));return z.toDataURL("image/png")};'+(F.suite||'')+src.slice(i+F.boucle.length);
    const p=await b.newPage({viewport:{width:960,height:540},deviceScaleFactor:2});p.on('pageerror',e=>{console.error(n,e.message);process.exitCode=1});
    await p.route('**/*',r=>r.request().url()==='http://tuto.test/'?r.fulfill({contentType:'text/html; charset=utf-8',body:html}):r.abort());
    await p.goto('http://tuto.test/');await p.waitForFunction(()=>window.__F);const u=await p.evaluate(k=>window.__F(k),K),f=path.join(D,n+'.webp');
    execFileSync('python3',['-c','import sys,io;from PIL import Image;Image.open(io.BytesIO(sys.stdin.buffer.read())).convert("RGB").save(sys.argv[1],quality=int(sys.argv[2]),method=6)',f,String(Q)],{input:Buffer.from(u.split(',')[1],'base64')});
    console.log(n,fs.statSync(f).size+' octets');await p.close()}
  await b.close()})().catch(e=>{console.error(e);process.exit(1)});
