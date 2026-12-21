// Cadres serrés des pièces du Colosse (table ROG de chapters/ch1-ember-bridge/src/js/26-boss-body.js).
// À relancer si une pièce change de forme, sinon elle est coupée : python3 build/build_site.py && node tools/colosse-cadres.js
// Réécrit la table dans la source ; refaire ensuite python3 build/build_site.py. --verif : compare sans écrire.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),ROOT=path.resolve(__dirname,'..'),SRC=path.join(ROOT,'chapters/ch1-ember-bridge/src/js/26-boss-body.js');
(async()=>{const A='LB.loop.add(frame);\n})();',html=fs.readFileSync(path.join(ROOT,'site/ch1/index.html'),'utf8');if(html.split(A).length!==2)throw Error("point d'accroche introuvable");
  const b=await chromium.launch(),p=await b.newPage({viewport:{width:960,height:540},deviceScaleFactor:2}),f=path.join(require('os').tmpdir(),'colosse-cadres.html');fs.writeFileSync(f,html.replace(A,'window.__C=COLOSSE;\n'+A));
  await p.goto('file://'+f);await p.waitForTimeout(400);
  const r=await p.evaluate(()=>{const o={},reg=(s,k)=>{if(!s)return;if(Array.isArray(s))return s.forEach((q,i)=>reg(q,k+i));if(!s.e||k==='glow')return;
    const W=s.e.width,H=s.e.height,d=s.e.getContext('2d').getImageData(0,0,W,H).data;let x0=W,x1=-1,y0=H,y1=0;
    for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
    const m=v=>Math.max(0,Math.min(1000,v));o[k]=x1<x0?[0,0,0,0]:[m(Math.floor((x0-3)/W*1000)),m(Math.floor((y0-3)/H*1000)),m(Math.ceil((x1+4)/W*1000)),m(Math.ceil((y1+4)/H*1000))]};
    const S=__C.mesure(true);for(const k in S)reg(S[k],k);return o});
  await b.close();const s=fs.readFileSync(SRC,'utf8'),t=s.replace(/const ROG=\{[^}]*\}/,'const ROG='+JSON.stringify(r)),old=JSON.parse(s.match(/const ROG=(\{[^}]*\})/)[1]),
    ec=Object.keys(r).filter(k=>!old[k]||r[k].some((v,i)=>Math.abs(v-old[k][i])>4));
  console.log(Object.keys(r).length+' pièces, écarts : '+(ec.join(' ')||'aucun'));if(!process.argv.includes('--verif'))fs.writeFileSync(SRC,t)})();
