// Gros plans d'une scène, à relire avant de montrer quoi que ce soit à Kevin (docs/DA-REGLES.md, « Avant de montrer »).
//   node tools/gros-plans.js ch6 p1-repos --phase 1 --t 0.5             -> le combat au repos
//   node tools/gros-plans.js ch6 fin --phase 3 --va "tombe()" --t 2,6   -> du code du chapitre à lancer, puis les instants (s)
//   node tools/gros-plans.js ch1 intro --va "CINE.play(()=>{})" --t 9,21
//   node tools/gros-plans.js ch1 p1-souffle                             -> une scène déjà connue de tests/references.json, avec ses instants
//   node tools/gros-plans.js docs/planches/x.html --canvas cv --t 1,2.5 -> une planche (son canvas, son horloge)
// Sort dans build/out/gros-plans/<nom>/ : pour chaque instant l'image entière, toute l'image en carreaux agrandis et éclaircis (jonctions, mains des boss, fers), les quatre bords,
// les mains du Veilleur, les endroits qui bougent le plus (effets), un ralenti de douze images (animation, perspective) ; et fiche.md à remplir (modèle : docs/FICHE-VISUELLE.md).
// L'outil ne juge rien et ne sait pas où est une jonction : il montre tout, en grand. Une main de boss se cherche dans les carreaux.
const fs=require('fs'),path=require('path');const ROOT=path.resolve(__dirname,'..');
const R=require('../tests/references'),{horloge,avance}=require('../tests/horloge');
const CX=4,CY=3,PAS=.08,NF=12,AVANT=.32,LARGE=1920;   // carreaux, pas et nombre d'images du ralenti, départ avant l'instant, largeur d'une feuille
const a=process.argv.slice(2),opt=k=>{const i=a.indexOf('--'+k);return i<0?null:a.splice(i,2)[1]};
const phase=+opt('phase')||0,va=opt('va'),sort=opt('sort'),canvas=opt('canvas')||'cv',T0=opt('t');
/* dans la page : découpe une image et rend les feuilles */
const FEUILLES=async([plein,suite,o])=>{const lit=async u=>{const i=new Image();i.src=u;await i.decode();return i},P=await lit(plein),W=P.width,H=P.height,S=[];for(const u of suite)S.push(await lit(u));
  const toile=(w,h)=>{const c=document.createElement('canvas');c.width=Math.round(w);c.height=Math.round(h);const x=c.getContext('2d');x.imageSmoothingQuality='high';return[c,x]},rend=c=>c.toDataURL('image/jpeg',.9),F={};
  const carreau=(x,s,d,clair)=>{x.filter=clair?'brightness(1.35) contrast(1.05)':'none';x.drawImage(P,...s,...d);x.filter='none';x.strokeStyle='#ffd24a';x.strokeRect(d[0]+.5,d[1]+.5,d[2]-1,d[3]-1)};
  /* tout, en carreaux qui se recouvrent d'un dixième, quatre par feuille */
  const cw=W/o.CX,ch=H/o.CY,m=.1,k=o.LARGE/2/(cw*(1+2*m));for(let f=0;f<o.CX*o.CY/4;f++){const [c,x]=toile(o.LARGE,2*ch*(1+2*m)*k);for(let i=0;i<4;i++){const n=f*4+i,gx=n%o.CX,gy=n/o.CX|0,w=cw*(1+2*m),h=ch*(1+2*m),sx=Math.max(0,Math.min(W-w,gx*cw-cw*m)),sy=Math.max(0,Math.min(H-h,gy*ch-ch*m));carreau(x,[sx,sy,w,h],[i%2*o.LARGE/2,(i/2|0)*h*k,w*k,h*k],true)}F['carreaux-'+(f+1)]=rend(c)}
  /* les bords : bandes d'un douzième, haut et bas, gauche et droite */
  {const b=H/9,z=2,[c,x]=toile(o.LARGE,4*b*o.LARGE/W*z),e=o.LARGE/W*z;let y=0;for(const sy of [0,H-b])for(const sx of [0,W/2]){carreau(x,[sx,sy,W/2,b],[0,y,W/2*e,b*e],true);y+=b*e}F['bords-haut-bas']=rend(c);
   const l=W/10,z2=1.9,[c2,x2]=toile(l*2*z2+10,H*z2);carreau(x2,[0,0,l,H],[0,0,l*z2,H*z2],true);carreau(x2,[W-l,0,l,H],[l*z2+10,0,l*z2,H*z2],true);F['bords-cotes']=rend(c2)}
  /* ce qui bouge le plus : écart entre deux images du ralenti */
  {const n=40,ny=Math.round(n*H/W),px=i=>{const [,x]=toile(n,ny);x.drawImage(i,0,0,n,ny);return x.getImageData(0,0,n,ny).data},A=px(S[o.AV-1]||S[0]),B=px(S[o.AV+1]||S[S.length-1]),D=[];for(let i=0;i<n*ny;i++)D.push(Math.abs(A[i*4]-B[i*4])+Math.abs(A[i*4+1]-B[i*4+1])+Math.abs(A[i*4+2]-B[i*4+2]));
   const cw=W/4.5,chh=cw*.62,L=[];for(let q=0;q<4;q++){let mx=0,u=0;D.forEach((v,i)=>{if(v>mx){mx=v;u=i}});if(mx<24)break;const X=(u%n+.5)/n*W,Y=((u/n|0)+.5)/ny*H;L.push([X,Y]);for(let i=0;i<D.length;i++)if(Math.abs((i%n+.5)/n*W-X)<cw*.5&&Math.abs(((i/n|0)+.5)/ny*H-Y)<chh*.5)D[i]=0}
   if(L.length){const e=o.LARGE/2/cw,[c,x]=toile(o.LARGE,Math.ceil(L.length/2)*chh*e);L.forEach(([X,Y],i)=>carreau(x,[Math.max(0,Math.min(W-cw,X-cw/2)),Math.max(0,Math.min(H-chh,Y-chh/2)),cw,chh],[i%2*o.LARGE/2,(i/2|0)*chh*e,cw*e,chh*e],false));F.effets=rend(c)}}
  /* le Veilleur : bâton, deux mains, pieds */
  if(o.pied){const [px,py,k]=o.pied,w=190*k*W,h=w*.9,x0=Math.max(0,Math.min(W-w,px*W-w*.4)),y0=Math.max(0,Math.min(H-h,py*H-h*.86)),e=1200/w,[c,x]=toile(1200,h*e);carreau(x,[x0,y0,w,h],[0,0,w*e,h*e],false);F.veilleur=rend(c)}
  /* ralenti */
  {const w=o.LARGE/3,h=w*H/W,[c,x]=toile(o.LARGE,h*Math.ceil(S.length/3));S.forEach((i,j)=>x.drawImage(i,j%3*w,(j/3|0)*h,w-2,h-2));F.ralenti=rend(c)}
  return F};
async function planche(b,f,T,errs){const cx=await b.newContext({viewport:{width:1280,height:800},deviceScaleFactor:2});await horloge(cx,60);const pg=await cx.newPage(),out={};pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto('file://'+path.resolve(f));await pg.waitForTimeout(1500);await avance(pg,200);let t=0;for(const i of T){await avance(pg,Math.max(1,Math.round((i-t)*1000)));out[i]=R.octets(await pg.evaluate(R.PHOTO,[0,0,.95,0,canvas]));t=i}await cx.close();return out}
(async()=>{const [quoi,nom0]=a;if(!quoi){console.log("voir l'en-tête de tools/gros-plans.js");process.exitCode=2;return}
  const page=/\.html$/.test(quoi),nom=page?path.basename(quoi,'.html'):nom0||'scene',J=JSON.parse(fs.readFileSync(path.join(ROOT,'tests/references.json'),'utf8')),su=!page&&!va&&!phase&&!sort?(J[quoi]||{})[nom]:null;
  const def=su?{...su}:{phase,va:va||(phase&&T0?'repos':va),sort};if(!page&&!def.va&&!def.sort&&!def.phase)throw new Error('scène inconnue de tests/references.json : donner --phase, --va ou --sort, et --t');
  const t=(T0?T0.split(',').map(Number):def.t||[1]),D=path.join(ROOT,'build/out/gros-plans',(page?'planche':quoi)+'-'+nom),errs=[],b=await require('../tests/launch')();fs.rmSync(D,{recursive:true,force:true});fs.mkdirSync(D,{recursive:true});
  const suite=x=>Array.from({length:NF},(_,i)=>+(x-AVANT+i*PAS).toFixed(3)).filter(v=>v>(def.sort?-9:.15)),o={L:0,H:0,q:.95,dpr:2,pieds:{}},E=[...new Set(t.flatMap(x=>[...suite(x),x]))].sort((p,q)=>p-q),I=page?await planche(b,quoi,E,errs):def.sort?(await R.sorts(b,quoi,[[nom,{...def,t:E}]],errs,o))[nom]:await R.film(b,quoi,nom,{...def,t:E},errs,o);
  const pg=await b.newPage(),url=x=>'data:image/webp;base64,'+x.toString('base64'),L=[];
  for(const x of t){if(!I[x]){errs.push('instant '+x+' absent');continue}const s=suite(x).filter(v=>I[v]),F=await pg.evaluate(FEUILLES,[url(I[x]),s.map(v=>url(I[v])),{CX,CY,LARGE,AV:s.findIndex(v=>v>=x-.001),pied:(o.pieds||{})[x]||null}]);
    fs.writeFileSync(path.join(D,`t${x}-entiere.webp`),I[x]);L.push(`t${x}-entiere.webp`);for(const [k,u] of Object.entries(F)){fs.writeFileSync(path.join(D,`t${x}-${k}.jpg`),R.octets(u));L.push(`t${x}-${k}.jpg`)}}
  await b.close();
  fs.writeFileSync(path.join(D,'fiche.md'),fs.readFileSync(path.join(ROOT,'docs/FICHE-VISUELLE.md'),'utf8').replace('{scene}',(page?quoi:quoi+' '+nom)+', '+t.join(' s, ')+' s').replace('{images}',L.join(', ')));
  console.log(path.relative(process.cwd(),D)+' : '+L.length+' images, fiche.md');if(errs.length){console.log('errs',[...new Set(errs)].slice(0,5));process.exitCode=1}})();
