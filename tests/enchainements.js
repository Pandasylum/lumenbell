// Enchaînements (C2 à C7) : un sort d'un combo ne se montre qu'une fois le précédent fini, sans longue attente ; le fouet du chef se dessine à chaque coup ; la boule renvoyée va jusqu'au bout même si sa série est ratée.
// Usage : node tests/enchainements.js [ch2|…|ch7] (défaut : tous). Écart : du dernier coup d'un sort au premier signe du suivant. La page du chapitre est rejouée pas à pas (tools/timings), sans temps réel. Décision : docs/decisions/2027-01-01-combos-un-sort-a-la-fois.md
const fs=require('fs'),path=require('path'),os=require('os');const {chapitre}=require('../tools/timings/page_chapitre'),launch=require('./launch'),leger=require('./leger'),{horloge}=require('./horloge');
const which=process.argv[2]||'all',errs=[],VIDE=2.5;   // VIDE : du dernier coup d'un sort au premier signe du suivant, au plus (C3 III : la boule renvoyée vole)
/* C2 : des centaines de tirages dans chaque phase, à chaque difficulté ; x.gs = rang du sort dans le combo */
const C2=()=>{const A=window.__A,ev=window.__dedans,out=[];for(const ph of[1,2,3,3.2])for(const dk of['normal','hard']){A.neuf(ph,dk);let n=0,pire=9,max=0,trou=0;
    for(let i=0;i<120;i++){const L=ev(`S.pat=null;S.cnt=null;S.threats=[];S.nextAt=gt;S.rageN=1;S.rageNext=0;S.finalDone=false;S.bossHp=S.bossMax;window.__F=null;if(S.rust)S.rust.won=true;else S.rust={won:true,t0:-99,st:-99,tc:-99,end:-9};spawn();S.pat?S.pat.ths.filter(x=>x.gs!=null).map(x=>({gs:x.gs,k:x.k,t0:x.t0,ti:x.ti==null?x.t0:x.ti,fin:Math.max(x.ti==null?x.t0:x.ti,x.tb||0),reel:x.real!==false&&!x.done})):[]`);
      const G=[...new Set(L.map(x=>x.gs))].sort((a,b)=>a-b);if(G.length<2)continue;n++;
      for(let j=1;j<G.length;j++){const a=L.filter(x=>x.gs===G[j-1]),b=L.filter(x=>x.gs===G[j]),fin=Math.max(...a.map(x=>x.fin)),e=Math.min(...b.map(x=>x.t0))-fin;pire=Math.min(pire,e);max=Math.max(max,e);trou=Math.max(trou,Math.min(...b.filter(x=>x.reel).map(x=>x.ti))-fin)}}
    out.push({ou:'ch2 '+ph+' '+dk,n,pire,max,trou})}return out};
/* C3 : chaque paire de sorts de chaque phase */
const C3=()=>{const A=window.__A,ev=window.__dedans,out=[];for(const ph of[1,2,3,3.2])for(const dk of['normal','hard']){A.neuf(ph,dk);const pool=ev('PHs().pool');let n=0,pire=9,max=0,trou=0;
    for(const a of pool)for(const b of pool){if(a===b)continue;
      const L=ev(`S.ser=null;S.th=[];S.sps=[];plan(${JSON.stringify([a,b])},gt);S.ser.th.filter(x=>x.sp!=='semis'||S.ph!==1).map(x=>({sp:x.sp,k:x.k,ti:x.ti,signe:x.k==='vill'||x.k==='hid'?Math.max(x.t0,x.ti-1.5):x.t0}))`);
      const A1=L.filter(x=>x.sp===a),B1=L.filter(x=>x.sp===b),fin=Math.max(...A1.map(x=>x.ti));n++;
      pire=Math.min(pire,Math.min(...B1.map(x=>x.signe))-fin);max=Math.max(max,Math.min(...B1.map(x=>x.signe))-fin);trou=Math.max(trou,Math.min(...B1.map(x=>x.ti))-fin)}
    out.push({ou:'ch3 '+ph+' '+dk,n,pire,max,trou})}return out};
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
/* C4 : chaque paire de sorts tirables. signe : premier signe du second ; fin : dernier coup du premier */
const C4=()=>{const ev=window.__dedans,out=[],mesure=(ou,P)=>{let n=P.length,pire=9,max=0,trou=0;for(const x of P){pire=Math.min(pire,x.s-x.fin);max=Math.max(max,x.s-x.fin);trou=Math.max(trou,x.hit-x.fin)}out.push({ou,n,pire,max,trou})};
  for(const dk of['normal','hard']){window.__A.neuf(1,dk);
    mesure('ch4 1 '+dk,ev(`(()=>{const I=[...new Set(RANGS[S.dk].flat())],out=[];for(const a of I)for(const b of I){if(a===b||!COMBO1.va([a],b)||COMBO1.suit(a))continue;const L=combo(a+' '+b,true).L,A=L.slice(0,a.length),B=L.slice(a.length),fin=Math.max(...A.map(q=>q.r+(q.long||0)));
      out.push({fin,s:Math.min(...B.map(q=>q.r-q.a)),hit:Math.min(...B.map(q=>q.r))})}return out})()`));
    for(const part of[1,2])mesure('ch4 2.'+part+' '+dk,ev(`(()=>{const I=[...new Set(P2R[S.dk][${part}].flat())],out=[];for(const a of I)for(const b of I){if(a===b||b==='r'||!P2SUIT([a],b))continue;let t=P2S[P2F[a].b[0][0]].tete;const A=P2F[a].b.map(([k,d])=>({k,t:t+d})),der=A[A.length-1];t=suiteP2(der,P2F[b].b[0][0]);
      const B=P2F[b].b.map(([k,d])=>{const Q=P2S[k];return{s:t+d-(Q.long||0)-Math.max(Q.a,Q.arme),hit:t+d-(Q.long||0)}});out.push({fin:der.t,s:Math.min(...B.map(x=>x.s)),hit:B[0].hit})}return out})()`));
    for(const part of[1,2,3])mesure('ch4 3.'+part+' '+dk,ev(`(()=>{const P=PARTIES[${part}],I=P.sorts.flat().filter((x,i,A)=>A.indexOf(x)===i),out=[],L=window.__P3.LEAD;S.g3={souvN:0,bl:[],part:${part}};for(const a of I)for(const b of I){if(a===b)continue;const B=P3.seg(P.w,coups3(mots3(SORTS3[a])+' | '+mots3(SORTS3[b])),null,{}).beats,j=B.findIndex(q=>q.neuf),q=B[j],av=B[j-1],l=L[q.k][S.dk]||L[q.k];
      out.push({fin:av.t,s:q.t-l,hit:q.t})}return out})()`))}return out};
/* C5 : les plans mis bout à bout, dans le temps du jeu (cadence) */
const C5=()=>{const out=[];for(const dk of['normal','difficile','facile'])for(const C of window.__C5){let n=0,pire=9,max=0,trou=0;const ids=Object.keys(C.D.SORTS);window.__dedans(`NIV='${dk}';S.etat5={};S.blesse=0`);
    for(const a of ids)for(const b of ids){if(a===b||C.D.SORTS[a].tenir&&C.D.SORTS[b].tenir)continue;const p=C.combo([a,b]),T=C.prepare(p,{g:'sort'}),present=window.__dedans('present'),B=(p.beats||[]).filter(x=>present(x.t)),i=B.findIndex(x=>x.deb!=null);if(i<1)continue;
      const s=T.C.A.find(z=>z[0]===B[i].deb)[1],q=T.C.beats,fin=q[i-1].t,hit=q[i].k==='tenir'?q[i].c:q[i].t;n++;pire=Math.min(pire,s-fin);max=Math.max(max,s-fin);trou=Math.max(trou,hit-fin)}
    out.push({ou:'ch5 '+C.D.ph+' '+dk,n,pire,max,trou})}return out};
/* C6 : chaque paire jouée dans le jeu sans rien toucher ; le signe du second est son lancement */
const C6=async()=>{const Z=window.__lbTest.chap,out=[];for(const dk of['normal','hard'])for(const ph of[1,2,3]){Z.commence(dk,true);if(ph>1)Z.entre(ph);Z.reessaie();await window.__avance(100);
    const nb=ph===3?3:ph===2?2:1;for(let part=0;part<nb;part++){Z.reessaie();if(part)Z.partie(part);await window.__avance(100);const T=Z.S().f.T,ids=Object.keys(T.sorts).filter(k=>!T.sorts[k].seul&&(!T.sorts[k].dur||dk==='hard'));let n=0,pire=9,max=0,trou=0;
      for(const a of ids)for(const b of Object.keys(T.sorts).filter(k=>ids.includes(k)||T.sorts[k].seul&&(!T.sorts[k].dur||dk==='hard'))){if(a===b||T.sorts[a].tient&&T.sorts[b].tient)continue;const S=Z.S();S.hp=99;S.suite=1e9;const F=S.f;F.grand=0;F.rate=false;F.k=null;Z.lance(a);F.file=[b];
        let fin=null;for(let i=0;i<1500&&F.id===a;i++){S.hp=99;fin=F.t0+Math.max(...F.G.filter(g=>g.k!=='ouv').map(g=>g.k==='mart'?g.fin||0:g.t));await window.__avance(16)}
        if(F.id!==b)continue;const s=Z.gt(),hit=F.t0+Math.min(...F.G.filter(g=>g.k!=='ouv').map(g=>g.k==='mart'?g.from||g.t:g.t));n++;pire=Math.min(pire,s-fin);max=Math.max(max,s-fin);trou=Math.max(trou,hit-fin)}
      if(ids.length>1)out.push({ou:'ch6 '+ph+(nb>1?'.'+(part+1):'')+' '+dk,n,pire,max,trou})}}return out};
/* C7, le Premier et l'Umbryn : un sort part quand le précédent a fini toute son animation (s.dur + s.fin + P2T.suite) */
const C7=()=>{const ev=window.__dedans,out=[];for(const[ou,kit,ids]of[['ch7 2','C7P','P2S.tous'],['ch7 3.1','PARTIES[1].kit()','P3S.tous'],['ch7 3.2','PARTIES[2].kit()','D3S.tous']])for(const niv of['N','D']){
    const L=ev(`${ids}.map(k=>{const s=${kit}.SORTS[k],G=s.gestes('${niv}'),T=G.map(b=>b.k==='mart'?s.dur:b.t),T0=G.map(b=>b.t);   /* marteler : le souffle dure jusqu'au dernier appui, au plus tard s.dur */return{d:s.dur+s.fin+P2T.suite,der:Math.max(...T),prem:Math.min(...T0)}})`);let n=0,pire=9,max=0,trou=0;
    for(const a of L)for(const b of L){if(a===b)continue;n++;const e=a.d-a.der;pire=Math.min(pire,e);max=Math.max(max,e);trou=Math.max(trou,e+b.prem)}out.push({ou:ou+' '+niv,n,pire,max,trou})}return out};
/* la page d'un chapitre sans adaptateur : on lui ajoute de quoi lire son code */
const page=(ch)=>{let s=fs.readFileSync(path.resolve(__dirname,'../site',ch,'index.html'),'utf8');const sub=(a,b)=>{if(s.split(a).length!==2)throw new Error(ch+' : « '+a+' » introuvable');s=s.replace(a,()=>b)};
  sub('LB.menu.show(false);applyLang();\n\n})();','LB.menu.show(false);applyLang();window.__dedans=c=>eval(c);\n})();');
  if(ch==='ch5')sub('function choisit(){const R=LB.rageState','(window.__C5=window.__C5||[]).push({combo,prepare,D});function choisit(){const R=LB.rageState');
  const f=path.resolve(__dirname,'../site',ch,'_ench.html');fs.writeFileSync(f,s);return f};
(async()=>{const b=await launch(),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'ench-'));
  for(const ch of['ch2','ch3','ch4','ch5','ch6','ch7']){if(which!=='all'&&which!==ch)continue;const maison=ch<='ch4';
    const f=maison?path.join(tmp,ch+'.html'):page(ch);if(maison)fs.writeFileSync(f,chapitre(ch,''));
    const ctx=await b.newContext({viewport:{width:960,height:540}});if(ch==='ch6'){await horloge(ctx,30);await leger(ctx)}await ctx.addInitScript(()=>{window.__lbTest={}});
    const p=await ctx.newPage();p.on('pageerror',e=>errs.push(ch+' : '+e.message));
    try{await p.goto('file://'+f);await p.waitForFunction(()=>window.__A||window.__dedans,null,{polling:100,timeout:30000});
    for(const r of await p.evaluate({ch2:C2,ch3:C3,ch4:C4,ch5:C5,ch6:C6,ch7:C7}[ch])){console.log(r.ou,':',r.n,'combos, signe suivant',r.pire.toFixed(2),'à',r.max.toFixed(2),'s après le dernier coup du précédent, premier coup au plus',r.trou.toFixed(2),'s après');
      if(!r.n)errs.push(r.ou+' : aucun combo tiré');if(r.pire<-.01)errs.push(r.ou+' : un sort se montre avant la fin du précédent ('+r.pire.toFixed(2)+' s)');if(r.max>VIDE)errs.push(r.ou+' : longue attente vide ('+r.max.toFixed(2)+' s)')}
    if(ch==='ch3'){const R=await p.evaluate(FOUET);console.log('fouet et boule',JSON.stringify(R));for(const k of['seul','apresContre','apresRate','combo'])if(!R[k].length||R[k].some(n=>!n))errs.push('fouet invisible au coup ('+k+')');if(!R.renvoi)errs.push('boule renvoyée : pas de vol')}}
    finally{if(!maison)fs.rmSync(f,{force:true})}
    await ctx.close()}
  await b.close();fs.rmSync(tmp,{recursive:true,force:true});console.log('errs',errs);process.exit(errs.length?1:0)})();
