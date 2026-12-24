/* Chaque − et + du tableau change-t-il bien, dans le jeu, le temps annoncé et lui seul ? Usage : node tools/timings/verifie.js ch1 [page] */
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');const ch=process.argv[2],F=path.resolve(process.argv[3]||path.join(__dirname,'../../docs/planches/timings.html'));
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:915,height:412}});await p.goto('file://'+F);
  const T=await p.evaluate(c=>{const {porte,D,temps,resume}=__tab,L=[];for(const k in D[c].m){const [id,dk]=k.split('/'),M=D[c].m[k],n=M.c.length;const add=(s,x)=>L.push({id,dk,s,L:x&&x.map(([i,r])=>[D[c].V[i][0],D[c].V[i][1],r])});add(0,porte(c,id,dk,0));for(let i=0;i<n;i++){if(M.c[i][1]>M.c[i][0])add(2*i+1,porte(c,id,dk,2*i+1));if(i<n-1)add(2*i+2,porte(c,id,dk,2*i+2))}if(M.n!=null)add(2*n,porte(c,id,dk,2*n));if(M.r!=null)add('F',porte(c,id,dk,'F'))}return L},ch);
  /* une page par cœur, les sorts partagés entre elles */
  const N=Math.max(1,require('os').cpus().length),html=await p.evaluate(c=>__tab.page(c),ch),ids=[...new Set(T.map(x=>x.id))],t0=Date.now();
  const essaie=([L,pas,c3])=>{const M=__M,O=[],base=new Map();for(const x of L){const k=x.id+x.dk;if(!base.has(k))base.set(k,[M.mesure(x.id,x.dk,'ok'),M.mesure(x.id,x.dk,'rate')]);const nom=x.id+'/'+x.dk+' '+x.s;if(!x.L){O.push(nom+' : aucun réglage');continue}
      const seg=(m,s)=>{if(m.vide)return null;if(s==='F')return m.recup;const e=[];for(const c of m.coups)e.push(c[0],c[1]);if(s===0)return e[0];if(s===e.length)return m.suiv==null?null:m.suiv-e[s-1];return e[s]-e[s-1]};
      const D=[pas,-pas].map(e=>{for(const [p,v,r] of x.L)M.ecrit(p,v+e/r);const m=M.mesure(x.id,x.dk,x.s==='F'?'rate':'ok'),B=base.get(k)[x.s==='F'?1:0];for(const [p,v] of x.L)M.ecrit(p,v);const a=seg(m,x.s),b=seg(B,x.s);return a==null||b==null?null:(a-b)/e});
      /* bon : l'un des deux sens fait bouger ce temps de la bonne quantité (au C3 la musique arrondit) */
      if(!D.some(d=>d!=null&&d>.6&&d<(c3?2.3:1.4)))O.push(nom+' '+x.L.map(l=>l[0]).join('+')+' : '+D.map(d=>d==null?'rien':d.toFixed(2)).join(' et '))}return O};
  const R=(await Promise.all(Array.from({length:N},async(_,n)=>{const q=await b.newPage({viewport:{width:960,height:540}});await q.setContent(html);await q.waitForFunction(()=>window.__M);
    return q.evaluate(essaie,[T.filter(x=>ids.indexOf(x.id)%N===n),ch==='ch3'?.45:.1,ch==='ch3'])}))).flat();
  console.log(ch,T.length,'réglages,',R.length,'écarts,',Math.round((Date.now()-t0)/1000)+' s');console.log(R.join('\n'));fs.writeFileSync(path.join(__dirname,'../../build/out/timings/refus-'+ch+'.json'),JSON.stringify(R.filter(x=>!x.endsWith('aucun réglage')).map(x=>ch+' '+x.split(' ').slice(0,2).join(' '))));await b.close()})();
