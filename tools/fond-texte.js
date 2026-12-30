// Fond des écrans de texte (LB.card, plein) : la soie de la carte des Flèches, sa mer de nuages assombrie en bas, et son ourlet brodé d'or. Rien n'est redessiné : tout vient de site/carte.js et de 08-carte.js.
//   node tools/fond-texte.js            -> site/src/img/texte-fond.webp, texte-ourlet.webp
const fs=require('fs'),path=require('path'),R=path.resolve(__dirname,'..'),launch=require(R+'/tests/launch');
(async()=>{const b=await launch(),p=await b.newPage({viewport:{width:1920,height:1200}});p.on('pageerror',e=>console.log('ERREUR',e.message));
  await p.setContent('<body></body>');
  await p.addScriptTag({content:fs.readFileSync(R+'/site/carte.js','utf8')});
  const src=fs.readFileSync(R+'/site/src/js/08-carte.js','utf8'),ici='let DOS=null;';if(src.split(ici).length!==2)throw new Error('08-carte.js : « '+ici+' » attendu une fois');
  const code=src.replace(ici,'window.__f={coudre,BRD:()=>BRD,taille(a,b,d){vw=a;vh=b;dpr=d}};'+ici).replace('return self}\n','return self}\nwindow.__scene=scene;\n');
  await p.addScriptTag({content:'const LB={_:(a,b)=>b,lang:{cur:"fr"}};'+code});
  const r=await p.evaluate(async()=>{const A=LB_CARTE,img=u=>new Promise(ok=>{const e=new Image();e.onload=()=>ok(e);e.src=u}),IMG=await img(A.fond),FOG={};for(const z in A.brume)FOG[z]=await Promise.all(A.brume[z].map(img));
    const T=(w,h)=>{const e=document.createElement('canvas');e.width=w;e.height=h;return e};let g=7;const h=()=>(g=g*16807%2147483647)/2147483647;
    __scene(T(8,8),IMG,FOG,A.data,{veil:{}});
    const W=1920,H=1200,o=T(W,H),c=o.getContext('2d'),k=IMG.width/1200;
    /* la soie : des pans de la mer de la carte, là où elle est nue, posés comme des coups de brosse au bord fondu */
    const NU=[[24,24,160,200],[24,200,160,170],[1066,24,110,90],[24,440,40,150],[1060,640,116,90],[200,700,170,36]];
    c.fillStyle='#111a40';c.fillRect(0,0,W,H);
    const pan=(x,y,w,hh)=>{const [a,b2,l,m]=NU[h()*3|0],e=T(w,hh),q=e.getContext('2d'),sw=Math.min(l,w/k*.8),sh=Math.min(m,hh/k*.8);q.drawImage(IMG,(a+h()*(l-sw))*k,(b2+h()*(m-sh))*k,sw*k,sh*k,0,0,w,hh);
      q.globalCompositeOperation='destination-in';q.translate(w/2,hh/2);q.scale(w/2,hh/2);const d=q.createRadialGradient(0,0,0,0,0,1);d.addColorStop(0,'#000');d.addColorStop(.45,'#000');d.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=d;q.fillRect(-1,-1,2,2);c.drawImage(e,x-w/2,y-hh/2)};
    for(let n=0;n<2;n++)for(let y=0;y<=H;y+=110)for(let x=0;x<=W;x+=170)pan(x+(h()-.5)*120,y+(h()-.5)*80,420,250);
    c.globalCompositeOperation='multiply';c.fillStyle='#a4a9c6';c.fillRect(0,0,W,H);c.globalCompositeOperation='source-over';
    /* les nuages : la brume qui couvre la carte, de nuit, en bas seulement ; son bord est le sien */
    const n=T(W,H),q=n.getContext('2d');for(const z in FOG)for(const f of FOG[z])q.drawImage(f,0,0,W,H);
    const al=T(W,H),ag=al.getContext('2d');ag.drawImage(n,0,0);const D=ag.getImageData(0,0,W,H),d=D.data;for(let i=3;i<d.length;i+=4){const u=Math.max(0,Math.min(1,(d[i]/255-.62)/.33));d[i]=255*u*u*(3-2*u)}ag.putImageData(D,0,0);   /* le bord flou de la brume donnait un voile gris au-dessus des nuages */
    q.globalCompositeOperation='multiply';q.fillStyle='#5c678a';q.fillRect(0,0,W,H);q.fillStyle='#c2c4d6';q.fillRect(0,0,W,H);q.globalCompositeOperation='destination-in';q.drawImage(al,0,0);
    c.save();c.drawImage(n,-560,690,3000,1875);c.restore();
    
    __f.taille(1920,1200,1.5);__f.coudre(T(8,8).getContext('2d'));const B=__f.BRD()[2].c;
    return[o.toDataURL('image/webp',.82),B.toDataURL('image/webp',.9),B.width,B.height]});
  const ecrit=(f,u)=>{const d=Buffer.from(u.split(',')[1],'base64');fs.writeFileSync(path.join(R,'site/src/img',f),d);console.log(f,d.length)};ecrit('texte-fond.webp',r[0]);ecrit('texte-ourlet.webp',r[1]);console.log(r[2],r[3]);await b.close()})();
