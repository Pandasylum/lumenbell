// Chapitre VI : un coude garde son côté pendant tout le geste. Chaque sort est joué à 60 images par seconde ; un bras plié dont le coude passe d'un côté à l'autre
// en une image fait échouer le test. node tests/ch6-coudes.js [1|2|3] (les trois phases sinon). Un boss effacé puis revenu ailleurs (plus de 0,1 s sans dessin) repart de zéro.
const path=require('path'),{chromium}=require('playwright'),{horloge}=require('./horloge.js');
const PH=process.argv[2]?[+process.argv[2]]:[1,2,3],errs=[];
(async()=>{const b=await chromium.launch();
  for(const ph of PH){const cx=await b.newContext({viewport:{width:800,height:360}});await horloge(cx,30);await cx.addInitScript(()=>{window.__lbTest={}});
    const pg=await cx.newPage();pg.on('pageerror',e=>errs.push('phase '+ph+' : '+e.message));await pg.goto('file://'+path.resolve(__dirname,'../site/ch6/index.html'));await pg.evaluate(()=>window.__avance(400));
    const r=await pg.evaluate(async ph=>{const Z=window.__lbTest.chap,C=Z.C6,L=[];let sorts=0,coudes=0;Z.commence('normal',true);Z.entre(ph);Z.reessaie();if(ph===3)Z.partie(2);await window.__avance(200);
      const cv=document.createElement('canvas');cv.width=cv.height=8;const g=cv.getContext('2d'),P=C.PLANS[ph];
      /* rien à peindre ici : seule la place des bras compte */const D=CanvasRenderingContext2D.prototype;for(const f of ['fill','stroke','fillRect','strokeRect','clearRect','drawImage','clip'])D[f]=()=>{};
      for(const id in P){if(/^(init|quitte|restes|R1)$/.test(id)||typeof P[id]!=='function')continue;const p=P[id]();if(!p||!p.len)continue;for(const f of ['decor','dos','mil','dev'])if(p[f])p[f]=()=>{};sorts++;const av=new Map();let t=0;
        C.garde6.vu=([M,k],S,H,E,a)=>{coudes++;const dx=H[0]-S[0],dy=H[1]-S[1],q=((E[1]-S[1])*dx-(E[0]-S[0])*dy)/(Math.hypot(dx,dy)||1)/a,o=av.get(M)||{};av.set(M,o);const v=o[k];
          if(v&&t>v[1]&&t-v[1]<.1&&v[0]*q<0&&Math.min(Math.abs(q),Math.abs(v[0]))>.12)L.push(id+' à '+t.toFixed(2)+' s, bras '+(k?'lointain':'proche')+' : '+v[0].toFixed(2)+' puis '+q.toFixed(2));o[k]=[q,t]};
        for(let i=0;i<=Math.min(p.len,16)*60;i++){t=i/60;C.rendre(g,p,t,t)}}
      C.garde6.vu=null;return{sorts,coudes,L}},ph);
    console.log('phase '+ph+' : '+r.sorts+' sorts, '+r.coudes+' coudes regardés');if(!r.sorts||!r.coudes)errs.push('phase '+ph+' : rien de regardé');errs.push(...r.L.map(x=>'phase '+ph+', '+x));await cx.close()}
  await b.close();console.log('errs',errs);process.exit(errs.length?1:0)})().catch(e=>{console.log(e);process.exit(1)});
