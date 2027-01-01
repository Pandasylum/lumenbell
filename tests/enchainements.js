// Enchaînements (C2 et C3, les deux chapitres qui superposaient des sorts) : un sort d'un combo ne se montre qu'une fois le précédent fini, sans longue attente ; le fouet du chef se dessine à chaque coup ; la boule renvoyée va jusqu'au bout même si sa série est ratée.
// Usage : node tests/enchainements.js [ch2|ch3] (défaut : les deux). La page du chapitre est rejouée pas à pas (tools/timings), sans temps réel. Décision : docs/decisions/2027-01-01-combos-un-sort-a-la-fois.md
const fs=require('fs'),path=require('path'),os=require('os');const {chapitre}=require('../tools/timings/page_chapitre'),launch=require('./launch');
const which=process.argv[2]||'all',errs=[],TROU=4.5;   // TROU : du dernier coup d'un sort au premier du suivant, au plus
/* C2 : des centaines de tirages dans chaque phase, à chaque difficulté ; x.gs = rang du sort dans le combo */
const C2=()=>{const A=window.__A,ev=window.__dedans,out=[];for(const ph of[1,2,3,3.2])for(const dk of['normal','hard']){A.neuf(ph,dk);let n=0,pire=9,trou=0;
    for(let i=0;i<120;i++){const L=ev(`S.pat=null;S.cnt=null;S.threats=[];S.nextAt=gt;S.rageN=1;S.rageNext=0;S.finalDone=false;S.bossHp=S.bossMax;window.__F=null;if(S.rust)S.rust.won=true;else S.rust={won:true,t0:-99,st:-99,tc:-99,end:-9};spawn();S.pat?S.pat.ths.filter(x=>x.gs!=null).map(x=>({gs:x.gs,k:x.k,t0:x.t0,ti:x.ti==null?x.t0:x.ti,fin:Math.max(x.ti==null?x.t0:x.ti,x.tb||0),reel:x.real!==false&&!x.done})):[]`);
      const G=[...new Set(L.map(x=>x.gs))].sort((a,b)=>a-b);if(G.length<2)continue;n++;
      for(let j=1;j<G.length;j++){const a=L.filter(x=>x.gs===G[j-1]),b=L.filter(x=>x.gs===G[j]),fin=Math.max(...a.map(x=>x.fin)),e=Math.min(...b.map(x=>x.t0))-fin;pire=Math.min(pire,e);trou=Math.max(trou,Math.min(...b.filter(x=>x.reel).map(x=>x.ti))-fin)}}
    out.push({ou:'ch2 '+ph+' '+dk,n,pire,trou})}return out};
/* C3 : chaque paire de sorts de chaque phase */
const C3=()=>{const A=window.__A,ev=window.__dedans,out=[];for(const ph of[1,2,3,3.2])for(const dk of['normal','hard']){A.neuf(ph,dk);const pool=ev('PHs().pool');let n=0,pire=9,trou=0;
    for(const a of pool)for(const b of pool){if(a===b)continue;
      const L=ev(`S.ser=null;S.th=[];S.sps=[];plan(${JSON.stringify([a,b])},gt);S.ser.th.filter(x=>x.sp!=='semis'||S.ph!==1).map(x=>({sp:x.sp,k:x.k,ti:x.ti,signe:x.k==='vill'||x.k==='hid'?Math.max(x.t0,x.ti-1.5):x.t0}))`);
      const A1=L.filter(x=>x.sp===a),B1=L.filter(x=>x.sp===b),fin=Math.max(...A1.map(x=>x.ti));n++;
      pire=Math.min(pire,Math.min(...B1.map(x=>x.signe))-fin);trou=Math.max(trou,Math.min(...B1.map(x=>x.ti))-fin)}
    out.push({ou:'ch3 '+ph+' '+dk,n,pire,trou})}return out};
/* le fouet et la boule du chef (C3, phase II) : on compte ce que leur dessin trace réellement */
const FOUET=()=>{const A=window.__A,ev=window.__dedans,CP=CanvasRenderingContext2D.prototype;let op=0;for(const k of['fill','stroke','drawImage']){const f=CP[k];CP[k]=function(...z){if(window.__in)op++;return f.apply(this,z)}}
  ev('const L0=RAM.lash,B0=RAM.ballDraw;RAM.lash=(...a)=>{window.__in=1;try{L0(...a)}finally{window.__in=0}};0');
  const serie=(L,ok,voir)=>{ev(`S.ser=null;S.cnt=null;S.th=[];S.nextAt=1e9;plan(${JSON.stringify(L)},gt)`);const ths=ev('S').ser.th,T=[],fait=new Set(),vu=new Set();let h=false;
    while(ths.some(x=>!x.res)){A.vie();window.__tic();const t=ev('gt');if(ok)for(const x of ths){if(x.g==='tap'&&!x.res&&!fait.has(x)&&t>=x.ti-.08){fait.add(x);A.bas();A.haut()}
          if(x.k==='ball'&&!h&&t>=x.hs){h=true;A.bas()}if(x.k==='ball'&&h&&t>=x.ti-.03){h=2;A.haut()}}
      for(const x of ths)if(voir&&x.k==='fouet'&&!vu.has(x)&&t>=x.ti-.06){vu.add(x);op=0;A.dessine();T.push(op)}A.pas()}
    for(let i=0;i<20;i++){A.vie();window.__tic();A.pas()}return{T,renvoi:!!ths.find(x=>x.k==='ball'&&x.res==='ok')}};
  const R={};A.neuf(2,'normal');R.seul=serie(['fouet'],true,true).T;R.apresContre=serie(['fouet'],true,true).T;serie(['racine'],false);R.apresRate=serie(['fouet'],true,true).T;
  A.neuf(2,'normal');R.combo=serie(['fouet','racine'],true,true).T;
  /* boule renvoyée puis racines ratées : la série n'a pas de contre, la boule doit quand même arriver */
  A.neuf(2,'normal');ev('const D0=RAM.ballDraw;0');const s=serie(['boule'],true);R.renvoi=s.renvoi&&!!ev('S.renvoi');return R};
(async()=>{const b=await launch(),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'ench-'));
  for(const ch of['ch2','ch3']){if(which!=='all'&&which!==ch)continue;const f=path.join(tmp,ch+'.html');fs.writeFileSync(f,chapitre(ch,''));const p=await b.newPage({viewport:{width:960,height:540}});p.on('pageerror',e=>errs.push(ch+' : '+e.message));
    await p.goto('file://'+f);await p.waitForFunction(()=>window.__A);
    for(const r of await p.evaluate(ch==='ch2'?C2:C3)){console.log(r.ou,':',r.n,'combos, signe suivant au plus tôt',r.pire.toFixed(2),'s après le précédent, plus long trou',r.trou.toFixed(2),'s');
      if(!r.n)errs.push(r.ou+' : aucun combo tiré');if(r.pire<-.01)errs.push(r.ou+' : un sort se montre avant la fin du précédent ('+r.pire.toFixed(2)+' s)');if(r.trou>TROU)errs.push(r.ou+' : longue attente vide ('+r.trou.toFixed(2)+' s)')}
    if(ch==='ch3'){const R=await p.evaluate(FOUET);console.log('fouet et boule',JSON.stringify(R));for(const k of['seul','apresContre','apresRate','combo'])if(!R[k].length||R[k].some(n=>!n))errs.push('fouet invisible au coup ('+k+')');if(!R.renvoi)errs.push('boule renvoyée : pas de vol')}
    await p.close()}
  await b.close();fs.rmSync(tmp,{recursive:true,force:true});console.log('errs',errs);process.exit(errs.length?1:0)})();
