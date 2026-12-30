// Raccords des scènes : intro, entrée et fin de chaque phase, défaite, suite. Image par image, en temps simulé (docs/decisions/2026-12-29-raccords-scenes.md).
//   node tools/scenes-raccords.js ch3 [in1 out1 mort1 …] [--images dossier]
// Pour chaque scène : ses états (combat, scène, carte, film), les coupes (une image très différente de la précédente, calme avant et après), les passages au noir, les pièces qui sautent,
// le plus grand nombre de dessins et le plus gros travail de préparation tombé dans une seule image. Rien n'échoue : c'est un relevé, à juger à l'œil sur les planches.
const path=require('path'),fs=require('fs'),R=path.resolve(__dirname,'../tests');const launch=require(R+'/launch'),{horloge,avance}=require(R+'/horloge'),{copie,FINS}=require(R+'/squelette-page');
const HZ=30,A=process.argv.slice(2),k=A.indexOf('--images'),OU=k<0?null:A.splice(k,2)[1],[id,...voulues]=A,F=FINS[id];
const T={px:22,k:2.4,min:26,max:5,suite:12,nappe:2.06,coupe:9,kc:3,noir:3.2,max_s:60};
const NOMS={1:'I',2:'II',3:'III'};
const LISTE=[['intro'],...[1,2,3].map(n=>['in'+n,n]),...F.fins.map((f,i)=>['out'+(i+1),f[1],f]),...[1,2,3].map(n=>['mort'+n,n]),['outro']];
(async()=>{const b=await launch(),page=copie(path.resolve(R,'../site',id,'index.html'),id+'-scenes');
  const joue=async([nom,n,f],pl)=>{const ctx=await b.newContext({viewport:{width:960,height:540},locale:'fr-FR'}),errs=[];
    await ctx.addInitScript(([id,intro,vues])=>{localStorage.setItem('lb-lang','fr');localStorage.setItem('lb-tuto','["block","dodge","parfait","tot","riposte","still","hold","release","jump","pierce","hammer"]');localStorage.setItem('lb-'+id+'-unl','3');localStorage.setItem('db-unl','3');if(!intro){localStorage.setItem('lb-'+id+'-intro','1');localStorage.setItem('lb-'+id+'-end','1')}
      for(const k of vues)localStorage.setItem('lb-'+id+'-cine-'+k,'1')},[id,nom==='intro',/^(in|intro)/.test(nom)?[]:['p1in','p2in','p3in','1in','2in','3in']]);
    await ctx.addInitScript(T=>{window.__mkLB=()=>window.__lb={};let g=7;Math.random=()=>{g=g+0x6D2B79F5|0;let t=Math.imul(g^g>>>15,1|g);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
      const P=CanvasRenderingContext2D.prototype,ids=new WeakMap(),S=window.__s={L:new Map(),poses:0,cuit:0,on:false};let id=0;
      for(const f of ['fill','stroke','drawImage']){const v=P[f];P[f]=function(...a){if(S.on){if(!this.canvas.isConnected)S.cuit++;else{S.poses++;if(f==='drawImage'&&a.length<=5&&this.globalAlpha>=.3){
        const im=a[0],w=a[3]||im.width,h=a[4]||im.height,m=this.getTransform(),k=540/this.canvas.height,tw=w*Math.hypot(m.a,m.b)*k,th=h*Math.hypot(m.c,m.d)*k;
        if(!(tw<T.min||th<T.min*.5||tw>420||Math.abs(tw/th-T.nappe)<.06)){let q=ids.get(im);if(!q)ids.set(im,q=++id);const pt=(x,y)=>[(m.a*x+m.c*y+m.e)*k,(m.b*x+m.d*y+m.f)*k],p=[...pt(a[1]+w/2,a[2]+h/2),...pt(a[1]+w,a[2]+h/2),tw,th];
          if(p[0]>0&&p[0]<960&&p[1]>0&&p[1]<540){const l=S.L.get(q);l?l.push(p):S.L.set(q,[p])}}}}}
        return v.apply(this,a)}}},T);
    await horloge(ctx,HZ);const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(e.message));await pg.goto('file://'+page);await avance(pg,400);
    const vu=s=>pg.evaluate(s=>{const e=document.querySelector(s);return!!e&&!e.hidden&&e.getClientRects().length>0},s),clic=s=>pg.evaluate(s=>{const e=document.querySelector(s);if(e&&!e.hidden){e.click();return true}return false},s),ded=c=>pg.evaluate(c=>__dedans(c),c);
    const combat=async()=>{for(let i=0;i<80;i++){if(await vu('#skip'))await clic('#skip');else if(await vu('#ov'))await clic('#go');else if(i>2)break;await avance(pg,250)}};
    const phase=async n=>{if(n%1||id==='ch7'){await ded(F.va(n))}if(F.charge)await pg.waitForTimeout(F.charge);for(let i=0;F.pret&&i<40&&!await ded(F.pret);i++)await pg.waitForTimeout(250)};
    /* mise en place, sans rien regarder */
    let avant='',tenu='';
    if(nom==='outro'){if(!await clic('#outroBtn')){console.log(id,nom,': pas de bouton');return ctx.close()}}
    else{await clic('#menu [data-diff='+(/^mort/.test(nom)?'hard':'normal')+']');await clic('#mphP [data-ph="'+(f?1:Math.floor(n))+'"]');
      if(f){await avance(pg,300);const I=F.fins.indexOf(f),P=f[1]?null:F.fins.slice(0,I).reverse().find(x=>x[1]),av=P?F.fins.slice(F.fins.indexOf(P),I):[];/* une fin sans phase suit la précédente : on joue celle-ci d'abord */await ded(F.va(n||P[1]));if(F.charge)await pg.waitForTimeout(F.charge);for(let i=0;F.pret&&i<40&&!await ded(F.pret);i++)await pg.waitForTimeout(250);await avance(pg,300);await combat();await avance(pg,1500);await ded(F.vie);for(const x of av){await ded(x[2]);await avance(pg,x[4]||F.attente||700);for(let i=0;i<120;i++){await ded(F.vie);if(await vu('#skip'))await clic('#skip');else if(await vu('#ov'))await clic('#go');else if(i>6&&await ded("S.mode==='play'"))break;await avance(pg,250)}await avance(pg,1500)}avant=f[2]}
      else if(/^mort/.test(nom)){await avance(pg,300);if(id==='ch7')await phase(n);await combat();await avance(pg,1200);tenu=F.vie.replace('99','1')}
      else if(id==='ch7'&&n===3)await phase(3)}
    const r=await pg.evaluate(async([avant,tenu,HZ,T,id,nom])=>{const S=__s,J=[],IM={},P=document.createElement('canvas');P.width=320;P.height=180;const x=P.getContext('2d',{willReadFrequently:true}),V=document.createElement('canvas');V.width=64;V.height=36;const y=V.getContext('2d',{willReadFrequently:true});
      const vis=e=>e&&!e.hidden&&e.getClientRects().length>0,q=s=>document.querySelector(s);
      const mode=()=>{let m='';try{m=__dedans(id==='ch1'?"(R&&R.mode||'-')+'/'+(Q&&Q.mode||'-')+'/'+(G&&G.mode||'-')":"S.mode+(S.cine&&S.cine.k?':'+S.cine.k:'')+' p'+(S.phase||S.ph)")}catch(e){m='?'}return(vis(q('#cine'))?'film ':'')+(vis(q('#menu'))?'menu ':'')+(vis(q('#ov'))?'carte ':'')+m};
      const scr=()=>{x.globalAlpha=1;x.fillStyle='#000';x.fillRect(0,0,320,180);for(const c of document.querySelectorAll('canvas'))if(c.id!=='cineC'&&vis(c)&&c.width>300&&c.getBoundingClientRect().width>600)x.drawImage(c,0,0,320,180);const m=q('#cine'),k=q('#cineC');if(vis(m)&&k)x.drawImage(k,0,0,320,180);y.drawImage(P,0,0,64,36);return y.getImageData(0,0,64,36).data};
      const H=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])*.6+Math.hypot(a[2]-b[2],a[3]-b[3])*.4,pres=(l,p)=>{let m=1e9,r=null;for(const v of l||[]){const d=H(v,p);if(d<m){m=d;r=v}}return r};
      const E=[],D=[],L=[],PO=[],CU=[],cap=[],ev=[];let M='',N=new Map(),hist=[],prev=null,appui=0,calme=0,parti=0;const jet=i=>{for(let j=i-3;j<=i+2;j++)ev.push(j)};
      if(tenu)try{__dedans(tenu)}catch(e){}
      for(let i=0;i<(/^(out|intro)/.test(nom)?140:T.max_s)*HZ;i++){if(i===3&&avant)try{__dedans(avant)}catch(e){return{err:e.message}}
        S.L=new Map();S.poses=S.cuit=0;S.on=true;await __avance(1000/HZ+.01);S.on=false;const d=scr();let l=0,s=0;for(let j=0;j<d.length;j+=4){const v=(d[j]*.3+d[j+1]*.59+d[j+2]*.11);l+=v;if(prev)s+=Math.abs(d[j]-prev[j])+Math.abs(d[j+1]-prev[j+1])+Math.abs(d[j+2]-prev[j+2])}prev=d;L.push(l/2304);D.push(s/6912);PO.push(S.poses);CU.push(S.cuit);
        cap.push(P.toDataURL('image/jpeg',.8));const m=mode();if(m!==M){E.push([i,m]);if(i)jet(i);M=m}
        for(const q of N.keys())if(!S.L.has(q))N.delete(q);for(const [q,l] of S.L){const v=N.get(q);N.set(q,v&&v[0]===l.length?[l.length,v[1]+1]:[l.length,1])}hist.push(S.L);if(hist.length>4)hist.shift();
        if(hist.length===4){const [a,b,c,e]=hist,vus=[];for(const [q,l] of c){if(l.length>T.max||!N.has(q)||N.get(q)[1]<T.suite||!a.has(q)||!b.has(q)||!e.has(q)||b.get(q).length!==l.length)continue;for(const p of l){const X=pres(b.get(q),p),w=pres(a.get(q),X),Y=pres(e.get(q),p),v=H(X,p),av=H(w,X),ap=H(p,Y);if(v>T.px&&v>T.k*Math.max(av,ap)+5)vus.push([Math.round(v),Math.round(p[0]),Math.round(p[1]),Math.round(p[4])+'x'+Math.round(p[5])])}}if(vus.length){vus.sort((a,b)=>b[0]-a[0]);J.push([i-1,vus.length,vus[0]]);jet(i-1)}}
        /* fin : carte ou menu revenus après la scène, ou combat reparti depuis deux secondes */
        const jeu=/play/.test(m)&&!/film|carte|menu/.test(m),bout=/carte|menu/.test(m)&&!/film/.test(m);if(!/menu/.test(m)||/film/.test(m))parti=1;if(bout&&(parti||i>HZ*20)||(jeu&&!tenu))calme++;else calme=0;/* la carte suivie d'un appui : l'autre moitié de la jointure */
        if(bout&&!appui&&/^(in|out)/.test(nom)&&calme===HZ){const g=q('#go');if(vis(g)){g.click();appui=i;ev.push(i);calme=0}}
        if(appui?i>appui+HZ*2.5:calme>(bout?HZ*1.2:HZ*2.5)&&i>HZ*2)break}
      const C=[];for(let i=2;i<D.length-1;i++)if(D[i]>T.coupe&&D[i]>T.kc*Math.max(D[i-1],D[i+1])){C.push([i,+D[i].toFixed(0)]);jet(i)}
      const B=[];for(let i=0,z=-1;i<=L.length;i++){if(i<L.length&&L[i]<T.noir){if(z<0)z=i}else if(z>=0){if(i-z>=4)B.push([z,i-z]);z=-1}}
      const im={};for(const j of new Set(ev))if(cap[j])im[j]=cap[j];const som=PO.map((v,i)=>[v,i]).sort((a,b)=>b[0]-a[0])[0],cu=CU.map((v,i)=>[v,i]).slice(1).sort((a,b)=>b[0]-a[0]).slice(0,3);
      return{E,J,C,B,im,n:D.length,som,cu,med:[...PO].sort((a,b)=>a-b)[PO.length>>1]}},[avant,tenu,HZ,T,id,nom]);
    if(r.err)console.log(id,nom,'ERREUR',r.err);else{const s=i=>(i/HZ).toFixed(1);
      console.log(`== ${id} ${nom} · ${s(r.n)} s · dessins médiane ${r.med}, pire ${r.som[0]} (${s(r.som[1])} s) · préparé en une image ${r.cu.map(c=>c[0]+' ('+s(c[1])+' s)').join(', ')}`);
      if(process.env.DIT)console.log('   dit',await ded(process.env.DIT));console.log('   états  : '+r.E.map(([i,m])=>s(i)+' '+m).join(' | '));if(r.C.length)console.log('   coupes : '+r.C.map(([i,d])=>s(i)+' ('+d+')').join(', '));if(r.B.length)console.log('   noir   : '+r.B.map(([i,n])=>s(i)+' pendant '+s(n)).join(', '));
      if(r.J.length)console.log('   sauts  : '+r.J.length+' · '+r.J.slice(0,14).map(([i,n,v])=>s(i)+' ['+n+'] '+v[0]+'px '+v[3]+' @'+v[1]+','+v[2]).join(' ; '));
      if(errs.length)console.log('   erreurs',[...new Set(errs)].slice(0,3));
      if(OU){fs.mkdirSync(OU,{recursive:true});const K=Object.keys(r.im).map(Number).sort((a,b)=>a-b);if(K.length){const p=await b.newPage({viewport:{width:1920,height:Math.ceil(K.length/6)*180}});await p.setContent('<body style="margin:0;background:#000;font:12px sans-serif;color:#ff0">'+K.map(j=>`<div style="float:left;position:relative;width:320px;height:180px"><img src="${r.im[j]}"><b style="position:absolute;left:4px;top:2px;background:#000">${(j/HZ).toFixed(2)}</b></div>`).join(''));await p.waitForTimeout(200);await p.screenshot({path:path.join(OU,id+'-'+nom+'.jpg'),type:'jpeg',quality:80});await p.close()}}}
    await ctx.close()};
  for(const L of LISTE)if(!voulues.length||voulues.includes(L[0]))try{await joue(L)}catch(e){console.log(id,L[0],'ERREUR',e.message.split('\n')[0])}
  await b.close()})();
