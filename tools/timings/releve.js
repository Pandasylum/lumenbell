/* Relève tous les temps des sorts dans le vrai jeu, et les réglages qui les font. Usage : node tools/timings/releve.js [ch1,ch2…] [sort,sort…] → build/out/timings/chN.json */
const fs=require('fs'),path=require('path'),{chapitre,R}=require('./page_chapitre'),{chromium}=require('playwright');
const OUT=path.join(R,'build/out/timings');fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch(),L=(process.argv[2]||'ch1,ch2,ch3,ch4').split(','),seul=process.argv[3]&&process.argv[3].split(',');
  /* plusieurs pages par chapitre, un sort (ses trois difficultés) à la fois : un cœur par page */
  const N=Math.max(1,Math.floor(require('os').cpus().length/L.length));
  await Promise.all(L.map(async ch=>{const f=path.join(OUT,ch+'.html');fs.writeFileSync(f,chapitre(ch));const t=Date.now(),J=path.join(OUT,ch+'.json'),D=seul?JSON.parse(fs.readFileSync(J,'utf8')):{m:{}};let file=null;
    await Promise.all(Array.from({length:N},async()=>{const p=await b.newPage({viewport:{width:960,height:540}});p.on('pageerror',e=>{console.log(ch,'erreur',e.message.slice(0,300));process.exitCode=1});
      await p.goto('file://'+f);await p.waitForFunction(()=>window.__M);
      if(!file){const S=await p.evaluate(()=>({sorts:__M.sorts,phases:__A.phases,fichiers:Object.fromEntries(Object.entries(__A.tables).map(([k,v])=>[k,v[1]]))}));if(!file){Object.assign(D,S);file=S.sorts.filter(s=>!seul||seul.includes(s.id))}}
      for(let s;s=file.shift();){const t1=Date.now();for(const dk of s.dks)D.m[s.id+'/'+dk]=await p.evaluate(([i,d])=>__M.regle(i,d),[s.id,dk]);if(process.env.LENT)console.log(ch,s.id,D.m[s.id+'/'+s.dks[0]].lus,Date.now()-t1)}
      await p.close()}));
    fs.writeFileSync(path.join(OUT,ch+'.json'),JSON.stringify(D));console.log(ch,Object.keys(D.m).length,'mesures',Math.round((Date.now()-t)/1000)+' s')}));
  await b.close()})();
