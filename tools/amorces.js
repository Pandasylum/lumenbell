// Instants d'un film où un décor se cuit : la liste « amorce » de LB.cine.create, pour que tout soit prêt avant sa première image (docs/decisions/2026-12-30-premier-lancement.md).
//   node tools/amorces.js ch2 PRO        PRO : le film, tel qu'il s'appelle dans le chapitre ; SITE=autre/site ; PAS=.05 ; PRET=1 : prépare d'abord (contrôle : il ne doit presque rien rester) ; DETAIL=1 : d'où viennent les calques ; AV='code' : joué dans le chapitre avant le film
const R=require('path').resolve(__dirname,'..'),fs=require('fs'),path=require('path'),launch=require(R+'/tests/launch'),{copie}=require(R+'/tests/squelette-page');
const [id,film]=process.argv.slice(2),PAS=+process.env.PAS||.05;
(async()=>{const h=copie((process.env.SITE||R+'/site')+'/'+id+'/index.html',id+'-amorces'),b=await launch(),c=await b.newContext({viewport:process.env.TEL?{width:915,height:412}:{width:1280,height:720},hasTouch:!!process.env.TEL,isMobile:!!process.env.TEL}),p=await c.newPage();p.on('pageerror',e=>console.log('erreur',e.message));
  await c.addInitScript(()=>{window.__mkLB=()=>({});localStorage.setItem('lb-lang','fr');const A=window.__c=[];
    for(const k of ['width','height']){const d=Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype,k);Object.defineProperty(HTMLCanvasElement.prototype,k,{configurable:true,enumerable:true,get:d.get,set(v){const m=this.width*this.height;d.set.call(this,v);const s=this.width*v;if(k==='height'&&v>1&&!this.isConnected&&s>4000&&s!==m)A.push([s,(new Error().stack||'').split('\n').slice(2,8).map(x=>x.trim().replace(/^at /,'').replace(/\(?file:.*?:(\d+):\d+\)?/,'$1')).join(' < ')])}})}});
  await p.goto('file://'+h);await p.waitForTimeout(1500);
  const r=await p.evaluate(async([film,PAS,pret,av])=>{const D=s=>window.__dedans(s),LB=D('LB'),F=D(film),dort=ms=>new Promise(r=>setTimeout(r,ms));let prep=null,mo=()=>0;
    if(pret){const t=performance.now(),n=__c.length;F.prepare(24,true);while(LB.prep.reste()&&performance.now()-t<60000)await dort(50);prep={ms:Math.round(performance.now()-t),cuits:__c.length-n,mpx:__c.slice(n).reduce((a,x)=>a+x[0],0)/1e6}}
    LB.cine.manual=true;if(av)D(av);F.play(()=>{});const L=[];let t=0,k=0;
    const sc=F.cartons();let a=0;const deb=sc.map(d=>{const x=a;a+=d;return x});
    while(F.playing()&&t<a+5){const n=__c.length,j=performance.now();LB.cine.step(k++?PAS:.001);const i=Math.max(0,deb.filter(x=>x<=t+(k>1?PAS:0)+1e-6).length-1);if(k>1)t+=PAS;const ms=performance.now()-j;if(__c.length>n)L.push([i,+(t-deb[i]).toFixed(2),__c.length-n,__c.slice(n).reduce((a,x)=>a+x[0],0)/1e6,Math.round(ms),__c.slice(n).map(x=>x[1])]);if(k%200===0)await dort(0)}
    return{prep,L,sc}},[film,PAS,!!process.env.PRET,process.env.AV]);
  if(r.prep)console.log('préparation',JSON.stringify(r.prep));console.log('cartons',JSON.stringify(r.sc),'· instants',r.L.length,'· calques',r.L.reduce((a,x)=>a+x[2],0),'·',r.L.reduce((a,x)=>a+x[3],0).toFixed(1),'Mpx');
  console.log(JSON.stringify(r.L.map(x=>[x[0],x[1]])).slice(0,4000));
  if(process.env.DETAIL)for(const x of r.L.filter(x=>x[3]>.03).slice(0,60))console.log(x.slice(0,5).join(' '),[...new Set(x[5])].slice(0,2).map(x=>x.split(' < ').filter(y=>!/cacheLayer|^mk |Object.nues|paint/.test(y)).slice(0,5).join(' < ')).join(' | ').slice(0,330));
  /* MAX=n : échoue si le film cuit encore plus de n Mpx une fois préparé (tests/premier-lancement.js) ; ce qui se cuit après sa dernière image ne compte pas */
  if(process.env.MAX){const fin=r.sc.length-1,L=r.L.filter(x=>x[0]<fin||x[1]<r.sc[fin]-.1),m=L.reduce((a,x)=>a+x[3],0);if(m>+process.env.MAX){console.log('ÉCHEC : '+m.toFixed(1)+' Mpx cuits pendant le film ('+process.env.MAX+' au plus)',JSON.stringify(L.filter(x=>x[3]>.3).map(x=>[x[0],x[1],+x[3].toFixed(1)])));process.exitCode=1}}
  await b.close();fs.rmSync(path.dirname(h),{recursive:true,force:true})})();
