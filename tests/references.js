// Images de référence : une scène, un décor ou un sort validé par Kevin garde son image. Celle qui change sans son accord fait échouer la PR.
//   node references.js ch1 [scène …]           -> rejoue les instants du chapitre, compare à tests/references/chN/*.webp ; les images qui changent et leur écart vont dans build/out/references/
//   node references.js ch1 --accord "date | ses mots | décision" [scène …] -> remplace les images qui changent (ou ajoute celles qui manquent), avec l'accord de Kevin cité mot pour mot
//   node references.js --verif [base]          -> sans navigateur (job « site ») : chaque image a son accord et son empreinte ; par rapport à la base de la PR, une image changée ou retirée sans accord neuf échoue
// L'accord cite Kevin mot pour mot, ou à défaut la phrase de la décision qui rapporte son accord ; ces mots doivent se lire dans la décision.
// Une scène = une ligne de tests/references.json : comment y aller, ses instants, la planche ou la décision qui la valide. Seul ce que Kevin a validé y entre.
//   node references.js ch1 --blocs             -> relève l'empreinte des images qui n'en ont pas encore ; refusé si le jeu ne rend pas l'image validée
// Le verdict se lit sur l'EMPREINTE (.blocs) : la couleur et le détail de chaque bloc, relevés sur la photo SANS compression. Le .webp est l'image validée, pour les yeux.
//   D'un processeur à l'autre, quelques pixels bougent d'un ton sur 255 : deux webp en font des blocs entiers, et la CI refusait une image que rien n'avait changée. Sans compression, l'empreinte bouge de moins d'un ton. docs/decisions/2026-12-28-empreintes.md
// L'image ne dépend ni de l'heure, ni du hasard, ni de la machine : temps simulé (horloge.js), une suite de tirages par fonction (espion de squelette-page.js), un seul navigateur (NAVIGATEUR).
// Vu : ce qui se voit à la taille d'un téléphone posé, au ~quart de la définition. Pas vu : une ligne d'un pixel, un mouvement entre deux instants, ce qui n'a pas d'instant ici, et si une image neuve est belle.
const fs=require('fs'),path=require('path'),cp=require('child_process'),sha=b=>require('crypto').createHash('sha1').update(b).digest('hex').slice(0,12);
const {cite}=require('./pieces');
const ROOT=path.resolve(__dirname,'..'),BASE=path.join(__dirname,'references.json'),DOS=path.join(__dirname,'references'),SORTIE=path.join(ROOT,'build/out/references');
const L=480,H=216,QUAL=.72,HZ=30,VUE=120;   /* VUE : ms peintes avant chaque photo ; le reste du temps, le jeu avance sans peindre */
/* tolérance : un bloc de 8 × 8 a changé si sa couleur moyenne ou son détail bouge de plus de BLOC (sur 255) ; l'image a changé s'il y en a au moins BLOCS.
   Réglé sur les défauts du 26 décembre : docs/decisions/2026-12-26-verrous-visuels.md */
const TOL={bloc:6,blocs:3},SANS_PERTE={bloc:2,blocs:1};   /* TOL : entre deux webp. SANS_PERTE : sur les empreintes, sans bruit de compression, un seul bloc suffit */
const POLICE='--font-render-hinting=none';   /* sinon chaque machine ajuste les lettres à sa façon : six titres changeaient dans la CI */
/* Le navigateur qui a pris les images, et le seul qui les juge. D'une version à l'autre, dix pixels bougent de deux tons ; la compression en fait dix blocs, et la CI refusait une image que rien n'avait changée.
   La machine en a une autre ? Celle-ci est téléchargée une fois, à la source de Google, et contrôlée. En changer, c'est reprendre les images qui bougent : même code du jeu, planche, accord de Kevin. */
const NAVIGATEUR={version:'159.0.8154.112',sha256:'698e182d4e1144476a76e1453057a7cd8b4a5532270ff8813942df620b02a802'};
async function navigateur(args=[POLICE]){const {version,sha256}=NAVIGATEUR,b=await require('./launch')(args).catch(()=>null);if(b&&b.version()===version)return b;if(b)await b.close();
  const nom='chrome-headless-shell-linux64',dos=path.join(require('os').homedir(),'.cache/lumenbell-navigateur'),la=path.join(dos,version),exe=path.join(la,nom,'chrome-headless-shell');
  if(!fs.existsSync(exe)){fs.mkdirSync(dos,{recursive:true});const tmp=fs.mkdtempSync(path.join(dos,'tmp-')),zip=path.join(tmp,'n.zip');   /* rangé d'un coup : deux tests lancés ensemble ne se gênent pas */
    try{cp.execFileSync('curl',['-sSfL','--retry','3','-m','300','-o',zip,`https://storage.googleapis.com/chrome-for-testing-public/${version}/linux64/${nom}.zip`]);
      const vu=require('crypto').createHash('sha256').update(fs.readFileSync(zip)).digest('hex');if(vu!==sha256)throw new Error('empreinte '+vu);
      cp.execFileSync('unzip',['-q',zip,'-d',path.join(tmp,'n')]);if(!fs.existsSync(exe))try{fs.renameSync(path.join(tmp,'n'),la)}catch(e){if(!fs.existsSync(exe))throw e}}
    catch(e){throw new Error(`images de référence : navigateur ${version} introuvable (${e.message.split('\n')[0]}). Sans lui, aucun verdict.`)}finally{fs.rmSync(tmp,{recursive:true,force:true})}}
  return require('playwright').chromium.launch({args,executablePath:exe})}
const lis=()=>JSON.parse(fs.readFileSync(BASE,'utf8')),ecris=J=>fs.writeFileSync(BASE,'{\n'+Object.entries(J).map(([c,C])=>`${JSON.stringify(c)}:{\n`+Object.entries(C).map(([k,d])=>` ${JSON.stringify(k)}:${JSON.stringify(d)}`).join(',\n')+'\n}').join(',\n')+'\n}\n')   /* une scène par ligne */;
const fichier=(ch,sc,t,ext='webp')=>`${ch}/${sc}-${String(t).replace('.','_')}.${ext}`;
const processeur=()=>{let f='';try{f=fs.readFileSync('/proc/cpuinfo','utf8')}catch(e){}return `${(require('os').cpus()[0]||{}).model||'inconnu'}, AVX-512 ${/^flags.*\bavx512f\b/m.test(f)?'oui':'non'}`};   /* dans le journal : il change l'image de quelques pixels d'un ton */

/* ---------- jouer ---------- */
/* dans la page : réduit l'image du film, ou celle du combat */
const PHOTO=([L,H,q,id])=>{const f=document.getElementById('cineC'),c=id?(id.getContext?id:document.getElementById(id)):f&&f.offsetParent!==null&&f.width>1?f:document.getElementById('c');   /* jamais le fond du menu, qui s'efface en temps réel */
  const w=Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype,'width').get.call(c),t=document.createElement('canvas');t.width=L=L||w;t.height=H=H||c.height;const x=t.getContext('2d'),k=Math.max(L/w,H/c.height);x.imageSmoothingQuality='high';
  CanvasRenderingContext2D.prototype.drawImage.call(x,c,(L-w*k)/2,(H-c.height*k)/2,w*k,c.height*k);return q==='png'?t.toDataURL('image/png'):t.toDataURL('image/webp',q)};
const T_=o=>'L' in o?[o.L,o.H,o.q]:[L,H,QUAL];   /* taille de la photo : celle des références, ou celle demandée (0 : la pleine définition) */
const octets=u=>Buffer.from(u.split(',')[1],'base64');
/* def.tirage : les séries de sorts de la scène, imposées au tirage commun (LB.combo), pour que l'image validée reste celle du même sort au même instant quand la règle du tirage change */
const IMPOSE=T=>`{const T=${JSON.stringify(T)},v=LB.combo.suite;LB.combo.suite=(...a)=>T.length?T.shift():v.apply(LB.combo,a)}`;
/* le combat retenu à la fin de l'entrée, puis lâché au quart de seconde suivant : une carte séparait les deux quand Kevin a validé ces images (elle se lit maintenant avant l'entrée). Même instant, mêmes images, sans rien accorder */
const ENTREE={ch1:{tient:'window.__fin=0;{const a=finEntree1,b=finEntree2,c=finEntree3,t=f=>()=>{f();paused=true;window.__fin=1};finEntree1=t(a);finEntree2=t(b);finEntree3=t(c)}',fini:'window.__fin',part:'paused=false'},
  ch2:{tient:"window.__fin=0;{const b=beginPlay;beginPlay=()=>{S.mode='card';window.__fin=b}}",fini:'window.__fin',part:'window.__fin()'},
  ch3:{avant:40/* la phase partait une image après le clic */,tient:"window.__fin=0;{const b=beginPlay;beginPlay=()=>{S.mode='card';window.__fin=b}}",fini:'window.__fin',part:'window.__fin()'},
  ch4:{tient:"window.__fin=0;{const b=combat;combat=()=>{S.mode='card';window.__fin=b}}",fini:'window.__fin',part:'window.__fin()'}};
/* une scène du jeu livré : entrée, combat au repos ou fin d'une phase, intro, fin du chapitre */
async function film(b,ch,sc,def,errs,o={}){const {horloge,avance}=require('./horloge'),{copie,espion,FINS}=require('./squelette-page'),F=FINS[ch],out={};
  const cx=await b.newContext({viewport:{width:960,height:432},isMobile:true,hasTouch:true,locale:'fr-FR',deviceScaleFactor:o.dpr||1});
  await cx.addInitScript(ch=>{localStorage.setItem('lb-lang','fr');for(const [k,v] of [['unl','3'],['intro','1'],['end','1']])localStorage.setItem('lb-'+ch+'-'+k,v)},ch);
  await cx.addInitScript(espion);await horloge(cx,HZ);const pg=await cx.newPage();pg.on('pageerror',e=>errs.push(`${ch} ${sc} : ${e.message}`));
  await pg.goto('file://'+copie(path.join(ROOT,'site',ch,'index.html'),'ref-'+ch+'-'+sc));await avance(pg,400);
  const dit=c=>pg.evaluate(c=>{__dedans(c)},c),peint=v=>pg.evaluate(v=>{__sq.peindre=v},v);await peint(false);
  await dit('LB.lecon.faite=()=>true;LB.lecon.neuf=()=>false;LB.consigne.neuf=()=>false;');
  if(def.tirage)await dit(IMPOSE(def.tirage));
  if(def.phase){await pg.evaluate(()=>{const c=(s)=>document.querySelector(s).click();__dedans('LB.fondTexte.manual=true');c('#menu [data-diff=normal]');c('#mphP [data-ph="1"]');});const u=ENTREE[ch].avant||0;if(u)await avance(pg,u);await pg.evaluate(()=>document.querySelector('#go').click())/* le texte de la phase, passé aussitôt */;await avance(pg,300-u);if(def.va)await dit(ENTREE[ch].tient);await dit(F.va(def.phase));
    if(def.va){const E=ENTREE[ch];for(let i=0;i<400;i++){if(await pg.evaluate(([fini,part])=>{if(__dedans(fini)){__dedans(part);return 1}for(const s of ['#cineSkip','#skip']){const e=document.querySelector(s);if(e&&!e.hidden&&e.offsetParent!==null&&!e.disabled)e.click()}return 0},[E.fini,E.part]))break;await avance(pg,250)}
      await avance(pg,1000);await dit(F.vie);if(def.va!=='repos')await dit(def.va)}}
  else await dit(def.va);
  let t=0;for(const i of def.t){await avance(pg,Math.round((i-t)*1000)-VUE);await peint(true);await avance(pg,VUE-40);if(o.pieds)await pg.evaluate(()=>{__sq.pieds=[];__sq.note=true});await avance(pg,40);if(o.pieds)o.pieds[i]=await pg.evaluate(()=>{const P=__sq.pieds.pop();__sq.note=false;if(!P)return null;const f=document.getElementById('cineC'),r=(f&&f.offsetParent!==null&&f.width>1?f:document.getElementById('c')).getBoundingClientRect();return[(P[0]-r.left)/r.width,(P[1]-r.top)/r.height,P[2]/r.width]});out[i]=octets(await pg.evaluate(PHOTO,T_(o)));if(o.brut)out['brut'+i]=octets(await pg.evaluate(PHOTO,[L,H,'png']));await peint(false);t=i}
  await cx.close();return out}
/* les sorts : la page de tools/timings, qui sait lancer chacun d'eux et jouer sans faute. t : secondes depuis le premier coup.
   Une page neuve par sort : même Veilleur, même décor, même heure et même tirage, qu'il soit joué seul ou avec les autres. Dans une page commune, un sort héritait des précédents :
   rejoué seul, il donnait une autre image, et un changement vu au premier passage pouvait se perdre au second */
async function sorts(b,ch,defs,errs,o={}){const {chapitre}=require('../tools/timings/page_chapitre'),{espion}=require('./squelette-page'),d=path.join(SORTIE,'page');fs.mkdirSync(d,{recursive:true});
  const f=path.join(d,ch+'.html');fs.writeFileSync(f,chapitre(ch));const out={},file=defs.slice();for(const [sc] of defs)out[sc]={};
  await Promise.all(Array.from({length:3},async()=>{for(let x;x=file.shift();){const [sc,def]=x,cx=await b.newContext({viewport:{width:960,height:540},deviceScaleFactor:o.dpr||1});await cx.addInitScript('window.__graine='+espion+';{const f=Math.random;__graine();}');
    const pg=await cx.newPage();pg.on('pageerror',e=>errs.push(`${ch} ${sc} : ${e.message}`));await pg.goto('file://'+f);await pg.waitForFunction(()=>window.__M);await pg.evaluate(()=>{__sq.peindre=true});
    const r=await pg.evaluate(([id,dk,T,L,H,q,P,js,B,T0])=>{const A=__A,s=A.sorts.find(s=>s[0]===id);if(!s)return{err:'sort inconnu'};const photo=eval('('+P+')'),O={};
      let tenu=false;if(T0)__dedans(T0);A.neuf(s[1],dk);A.vie();A.lance(s);if(js)__dedans(js);const G={tap:[.1,-.02],tenir:[.3,.04],lacher:[.3,-.12],bond:[.45,-.13]};let t1=null;
      for(let i=0;i<60*30&&T.some(x=>O[x]==null);i++){A.vie();const C=A.coups(),t=A.t();if(t1==null&&C.length)t1=Math.min(...C.map(c=>c.s));
        let v=false;for(const h of C){const g=G[h.g];if(g&&!h.fini&&t>=h.s-g[0]&&t<(h.g==='tap'||h.g==='bond'?h.s:h.e)+g[1]){v=true;break}}if(v&&!tenu){A.bas();tenu=true}else if(!v&&tenu){A.haut();tenu=false}
        __tic();A.pas();if(t1!=null)for(const x of T)if(O[x]==null&&A.t()>=t1+x){A.dessine();O[x]=photo([L,H,q,A.cv()]);if(B)O['brut'+x]=photo([L,H,'png',A.cv()])}}
      if(tenu)A.haut();return O},[def.sort,def.dk||'normal',def.t,...T_(o),String(PHOTO),def.dedans,!!o.brut,def.tirage&&IMPOSE(def.tirage)]);
    if(r.err)errs.push(`${ch} ${sc} : ${r.err}`);else for(const t of def.t)if(r[t]){out[sc][t]=octets(r[t]);if(r['brut'+t])out[sc]['brut'+t]=octets(r['brut'+t])}else errs.push(`${ch} ${sc} : instant ${t} jamais atteint`);
    await cx.close()}}));return out}

/* ---------- comparer ---------- */
/* dans la page : blocs qui bougent (moyenne et détail de chaque bloc), le plus gros groupe d'un seul tenant, et l'image de l'écart */
const ECART=async([a,b,W,H,tol,masque])=>{const lit=async u=>{const i=new Image();i.src=u;await i.decode();const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0);return[x.getImageData(0,0,W,H).data,c]};
  const [A,ca]=await lit(a),[B,cb]=await lit(b),nx=W>>3,ny=H>>3,D=masque?Float32Array.from(masque):new Float32Array(nx*ny);
  const st=(P,bx,by)=>{const m=[0,0,0];let v=0;for(let y=0;y<8;y++)for(let x=0;x<8;x++){const i=((by*8+y)*W+bx*8+x)*4;for(let k=0;k<3;k++)m[k]+=P[i+k]/64}for(let y=0;y<8;y++)for(let x=0;x<8;x++){const i=((by*8+y)*W+bx*8+x)*4;v+=Math.abs(P[i]+P[i+1]+P[i+2]-m[0]-m[1]-m[2])/192}return[...m,v]};
  if(!masque)for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){const p=st(A,x,y),q=st(B,x,y);D[y*nx+x]=Math.max(...p.map((v,i)=>Math.abs(v-q[i])))}
  const vu=new Uint8Array(nx*ny);let gros=0,n=0,ou=null;for(let s=0;s<D.length;s++)if(D[s]>tol&&!vu[s]){const f=[s];vu[s]=1;let c=0,X0=99,X1=0,Y0=99,Y1=0;while(f.length){const i=f.pop(),x=i%nx,y=i/nx|0;c++;X0=Math.min(X0,x);X1=Math.max(X1,x);Y0=Math.min(Y0,y);Y1=Math.max(Y1,y);
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){const u=x+dx,v=y+dy,j=v*nx+u;if(u>=0&&v>=0&&u<nx&&v<ny&&D[j]>tol&&!vu[j]){vu[j]=1;f.push(j)}}}n+=c;if(c>gros){gros=c;ou=[X0*8,Y0*8,(X1+1)*8,(Y1+1)*8]}}
  const c=document.createElement('canvas');c.width=W*2;c.height=H*2;const x=c.getContext('2d');x.drawImage(ca,0,0);x.drawImage(cb,W,0);x.drawImage(cb,0,H);x.fillStyle='rgba(0,0,0,.72)';x.fillRect(0,H,W,H);x.fillStyle='#ff3b3b';for(let i=0;i<D.length;i++)if(D[i]>tol){x.globalAlpha=Math.min(1,D[i]/60+.3);x.fillRect(i%nx*8,H+(i/nx|0)*8,8,8)}
  x.globalAlpha=1;x.strokeStyle='#ffd24a';if(ou)for(const [dx,dy] of [[0,0],[W,0],[0,H]])x.strokeRect(ou[0]+dx-1,ou[1]+dy-1,ou[2]-ou[0]+2,ou[3]-ou[1]+2);
  return{n,gros,ou,max:Math.max(...D),img:gros?c.toDataURL('image/webp',.85):null}};
const url=b=>`data:image/${b[0]===0x89?'png':'webp'};base64,`+b.toString('base64');
/* dans la page : l'empreinte d'une photo sans perte, couleur moyenne et détail de chaque bloc de 8 × 8, au 1/64 de ton */
const BLOCS=async([u,W,H])=>{const i=new Image();i.src=u;await i.decode();const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0);const P=x.getImageData(0,0,W,H).data,O=[];
  for(let by=0;by<H>>3;by++)for(let bx=0;bx<W>>3;bx++){const m=[0,0,0];let v=0;for(let y=0;y<8;y++)for(let x=0;x<8;x++){const i=((by*8+y)*W+bx*8+x)*4;for(let k=0;k<3;k++)m[k]+=P[i+k]/64}for(let y=0;y<8;y++)for(let x=0;x<8;x++){const i=((by*8+y)*W+bx*8+x)*4;v+=Math.abs(P[i]+P[i+1]+P[i+2]-m[0]-m[1]-m[2])/192}
    for(const n of [...m,v])O.push(Math.min(65535,Math.round(n*64)))}return O};
const empreinte=async(pg,png)=>Uint16Array.from(await pg.evaluate(BLOCS,[url(png),L,H]));
/* le fichier : l'empreinte de l'image validée qu'elle accompagne (12 lettres), puis les blocs, tassés */
const range=(h,E)=>Buffer.concat([Buffer.from(h),require('zlib').deflateSync(Buffer.from(E.buffer))]),
  ouvre=b=>{const d=require('zlib').inflateSync(b.subarray(12));return{h:b.subarray(0,12).toString(),E:new Uint16Array(d.buffer.slice(d.byteOffset,d.byteOffset+d.length))}};
/* écart de chaque bloc entre deux empreintes, et le nombre de ceux qui ont bougé */
function juge(a,b){const M=new Array(a.length/4).fill(0);for(let i=0;i<a.length;i++){const j=i>>2,d=Math.abs(a[i]-b[i])/64;if(d>M[j])M[j]=d}return{M,n:M.filter(d=>d>SANS_PERTE.bloc).length}}
async function compare(pg,a,b,tol=TOL,masque){if(a.equals(b)&&!masque)return{n:0,gros:0,max:0};return pg.evaluate(ECART,[url(a),url(b),L,H,tol.bloc,masque])}

/* ---------- l'accord ---------- */
const accord=s=>{const [date,mots,decision]=(s||'').split('|').map(x=>x.trim());if(!/^\d{4}-\d\d-\d\d$/.test(date)||!mots||!decision)throw new Error('accord attendu : "2026-12-26 | ses mots exacts | fichier de décision ou de planche"');
  if(!cite({mots,decision}))throw new Error('accord : ces mots ne sont pas dans « '+decision+' »');return{date,mots,decision}};
function verif(base){const J=lis(),errs=[],git=(...a)=>cp.execFileSync('git',a,{cwd:ROOT,maxBuffer:1<<28,stdio:['ignore','pipe','ignore']}),cites=new Set();let V=null;
  if(base){try{git('cat-file','-e',base);try{V=JSON.parse(git('show',base+':tests/references.json').toString())}catch(e){V={}}}catch(e){errs.push('base introuvable : '+base)}}
  for(const [ch,C] of Object.entries(J))for(const [sc,D] of Object.entries(C)){if(!cite(D.accord))errs.push(`${ch} ${sc} : les mots de Kevin ne sont pas dans la décision citée`);
    for(const t of D.t){const f=fichier(ch,sc,t),p=path.join(DOS,f);cites.add(f);if(!fs.existsSync(p))errs.push(`${f} : image absente`);else if((D.sha||{})[t]!==sha(fs.readFileSync(p)))errs.push(`${f} : l'image n'est pas celle de references.json (passer par --accord)`)}
    for(const t of D.t){const f=fichier(ch,sc,t,'blocs'),p=path.join(DOS,f);cites.add(f);const relever=`node references.js ${ch} --blocs`;
      if(!fs.existsSync(p)){errs.push(`${f} : empreinte absente (${relever})`);continue}const b=fs.readFileSync(p);if(b.subarray(0,12).toString()!==(D.sha||{})[t]){errs.push(`${f} : l'empreinte n'est pas celle de l'image validée (${relever})`);continue}
      let avant=null;try{if(V)avant=git('show',base+':tests/references/'+f)}catch(e){}const va=V&&V[ch]&&V[ch][sc];
      if(avant&&!avant.equals(b)&&va&&JSON.stringify(va.accord)===JSON.stringify(D.accord))errs.push(`${f} : empreinte refaite sans nouvel accord de Kevin`)}
    const v=V&&V[ch]&&V[ch][sc];if(v&&JSON.stringify(v.accord)===JSON.stringify(D.accord))for(const t of v.t)if((v.sha||{})[t]!==(D.sha||{})[t])errs.push(`${fichier(ch,sc,t)} : image validée ${D.t.includes(t)?'remplacée':'retirée'} sans nouvel accord de Kevin`)}
  if(V)for(const [ch,C] of Object.entries(V))for(const sc of Object.keys(C))if(!(J[ch]||{})[sc])errs.push(`${ch} ${sc} : scène validée retirée`);
  if(fs.existsSync(DOS))for(const ch of fs.readdirSync(DOS))for(const f of fs.readdirSync(path.join(DOS,ch)))if(!cites.has(ch+'/'+f))errs.push(`${ch}/${f} : citée par aucune scène`);
  return errs}

module.exports={navigateur,film,sorts,PHOTO,octets,compare,empreinte,juge,verif,TOL,L,H};
if(require.main===module)(async()=>{const a=process.argv.slice(2);
  if(a[0]==='--verif'){const errs=verif(a[1]);console.log('errs',JSON.stringify(errs,null,1));process.exitCode=errs.length?1:0;return}
  const ch=a.shift(),i=a.indexOf('--accord'),bl=a.indexOf('--blocs'),ac=i>=0?accord(a.splice(i,2)[1]):null,J=lis();if(!J[ch]){console.log("voir l'en-tête de tests/references.js");process.exitCode=2;return}
  if(bl>=0)a.splice(bl,1);
  const D=Object.entries(J[ch]).filter(([k])=>!a.length||a.includes(k)),errs=[],T0=Date.now(),b=await navigateur(),pg=await b.newPage();fs.rmSync(path.join(SORTIE,ch),{recursive:true,force:true});fs.mkdirSync(path.join(SORTIE,ch),{recursive:true});
  console.log('processeur : '+processeur());
  const joue=async D=>{const R={},F=D.filter(([,d])=>!d.sort),S=D.filter(([,d])=>d.sort);
    await Promise.all([...Array.from({length:3},async()=>{for(let x;x=F.shift();)try{R[x[0]]=await film(b,ch,x[0],x[1],errs,{brut:1})}catch(e){errs.push(`${ch} ${x[0]} : ${e.message.split('\n')[0]}`)}}),S.length?sorts(b,ch,S,errs,{brut:1}).then(o=>Object.assign(R,o)):0]);return R};
  const blocs=(sc,t)=>path.join(DOS,fichier(ch,sc,t,'blocs'));
  /* l'empreinte de référence d'un instant : celle du dépôt, si elle accompagne bien l'image validée */
  const depot=(sc,t,d)=>{if(!fs.existsSync(blocs(sc,t)))return null;const o=ouvre(fs.readFileSync(blocs(sc,t)));return o.h===(d.sha||{})[t]?o.E:null};
  const releve=async R=>{for(const [sc,d] of D)for(const t of d.t)if((R[sc]||{})['brut'+t])R[sc]['e'+t]=await empreinte(pg,R[sc]['brut'+t]);return R};
  /* image : la validée, pour montrer l'écart */
  const ecarts=async(D,R,vieille)=>{const E=[];for(const [sc,d] of D)for(const t of d.t){const n=(R[sc]||{})[t],m=(R[sc]||{})['e'+t];if(!n||!m)continue;const v=vieille(sc,t,d),f=fichier(ch,sc,t),p=path.join(DOS,f);
      const r=v?juge(v,m):{n:1e9};if(r.n>=SANS_PERTE.blocs)E.push({sc,d,t,n,m,r,f,p,v})}return E};
  /* une image qui change est rejouée : seul un changement vu deux fois compte ; une image prise pour référence doit se refaire à l'identique */
  const R=await releve(await joue(D));
  if(bl>=0){let pris=0;for(const [sc,d] of D)for(const t of d.t){const m=(R[sc]||{})['e'+t],f=fichier(ch,sc,t),p=path.join(DOS,f);if(!m||depot(sc,t,d))continue;
      if(!fs.existsSync(p)||(await compare(pg,fs.readFileSync(p),R[sc][t])).n>=TOL.blocs){errs.push(`${f} : le jeu ne rend pas l'image validée, empreinte non relevée (passer par --accord)`);continue}
      fs.writeFileSync(blocs(sc,t),range(d.sha[t],m));pris++}
    await b.close();console.log(`${ch} : ${pris} empreinte(s) relevée(s)`);console.log('errs',JSON.stringify(errs,null,1));process.exitCode=errs.length?1:0;return}
  const E1=await ecarts(D,R,depot),D2=D.filter(([k])=>E1.some(e=>e.sc===k)),R2=E1.length?await releve(await joue(D2)):{};let E=await ecarts(D2,R2,depot);E=E.filter(e=>E1.some(x=>x.f===e.f));
  if(ac&&errs.length)console.log('erreurs de script : rien n\'est pris');else if(ac){const flou=await ecarts(D2,R2,(sc,t)=>R[sc]&&R[sc]['e'+t]);for(const e of E){if(flou.some(x=>x.f===e.f)){errs.push(`${e.f} : deux prises différentes, choisir un autre instant`);continue}
      fs.mkdirSync(path.dirname(e.p),{recursive:true});fs.writeFileSync(e.p,e.n);fs.writeFileSync(blocs(e.sc,e.t),range(sha(e.n),e.m));e.d.sha=Object.assign(e.d.sha||{},{[e.t]:sha(e.n)});e.d.accord=ac;console.log('prise '+e.f)}ecris(J)}
  else for(const e of E){if(e.v&&fs.existsSync(e.p)){const x=await compare(pg,fs.readFileSync(e.p),e.n,SANS_PERTE,e.r.M),s=path.join(SORTIE,e.f);fs.writeFileSync(s,octets(x.img));errs.push(`${e.f} a changé (${x.n} blocs, surtout autour de ${x.ou}) : avant, après et écart dans ${path.relative(ROOT,s)}. Si Kevin l'a validé : node references.js ${ch} ${e.sc} --accord "date | ses mots | décision"`)}
    else errs.push(`${e.f} : image ou empreinte absente, à prendre avec --accord`)}
  await b.close();console.log(`${ch} : ${D.reduce((n,[,d])=>n+d.t.length,0)} images, ${E.length} changée(s), ${Math.round((Date.now()-T0)/1000)} s`);console.log('errs',JSON.stringify([...new Set(errs)],null,1));process.exitCode=errs.length?1:0})();
