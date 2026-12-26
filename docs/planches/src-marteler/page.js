(async()=>{const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)];
const CAS=[['reflexe',"Appui réflexe, puis il comprend","Un appui réflexe repousse le sort d'un coup. Il revient d'un cran, puis d'un autre : on a compris, on martèle."],['martele','Martelé tout de suite',"Chaque appui gagne du terrain. Le sort n'a plus le temps de revenir."],['un','Un seul appui',"Repoussé d'un coup, puis il revient cran par cran jusqu'au bouclier. Le bouclier se fend, se brise, et le sort touche."],
 ['tenu','Appui maintenu',"Garder le bouton ne change rien : un seul coup, puis le sort revient de la même façon."],['rien','Rien',"Le sort avance cran par cran sur le bouclier et le brise."],['arret','Arrêt au milieu',"Quatre appuis, puis plus rien : tout le terrain gagné est repris."],
 ['lecon','La leçon',"Première rencontre avec le Doyen. Un appui, puis un appui maintenu : les deux échouent sans rien coûter. Puis il martèle. Le sort attend le joueur, comme aujourd'hui."],['toi','À toi','Clique dans l\'image, ou Espace. Le sort se relance tout seul.'],['lecontoi','À toi, en leçon',"La leçon, sous tes doigts : elle attend que tu trouves. Clique dans l'image, ou Espace."]];
let sort='flamme',cas='reflexe',vit=1,stop=false,V=[],pret=false,attend=0;
const boite=$('#cas');for(const [k,n] of CAS){const b=document.createElement('button');b.textContent=n;b.dataset.c=k;b.onclick=()=>{cas=k;lance()};boite.append(b)}
/* le jeu, dépaqueté une fois, ouvert deux fois */
const z=Uint8Array.from(atob($('#jeu').textContent.trim()),c=>c.charCodeAt(0)),html=await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
const ouvre=(d,ap)=>new Promise(ok=>{const f=document.createElement('iframe');f.title=ap?'Proposé':"Aujourd'hui";f.srcdoc=html;f.onload=()=>{const B=f.contentWindow.BANC;f.contentWindow.__avance(500);B.pret();ok({f,B,ap,d,tl:d.querySelector('.tl')})};d.querySelector('.ec').append(f)});
const taille=()=>$$('.ec').forEach(e=>{const f=e.firstElementChild;if(f&&e.clientWidth)f.style.transform='scale('+e.clientWidth/960+')'});
V=[await ouvre($('.av'),0),await ouvre($('.ap'),1)];addEventListener('resize',taille);
const main=()=>/toi$/.test(cas),solo=()=>seul||main(),vues=()=>solo()?[V[1]]:V;let seul=false;
const COUL={charge:'#8a78ad',part:'#bb8bff',pousse:'#d9b8ff',gagne:'#ffd58a',contre:'#ffb45e',brise:'#8fd0f0',touche:'#ff8f8f',repos:'#5d5178'};
/* la barre : les temps mesurés dans le jeu, pas recopiés */
const barre=v=>{const {B,tl}=v,F=B.passe;tl.innerHTML='';if(!F)return;const D=B.duree,c=B.contact,at=k=>{const f=F.find(x=>x.k===k);return f&&f.t},x=t=>100*t/D,fin=at('gagne')||at('brise'),P=[[Math.max(0,sort==='flamme'?0:0),c-.2,'Charge','charge'],[c-.2,c,'Part','part'],[c,fin,'Pousse','pousse']];
 if(at('gagne'))P.push([at('gagne'),at('contre'),'Rentre','gagne'],[at('contre'),D,'Contre','contre']);else P.push([at('brise'),at('brise')+.42,'Brisé, touché','touche'],[at('brise')+.42,D,'Répit','repos']);
 for(const [a,b,n,k] of P){const i=document.createElement('i');i.style.cssText=`left:${x(a)}%;width:${x(b-a)}%;background:${COUL[k]}`;i.textContent=100*(b-a)/D>5?n:'';i.title=n+' : '+(b-a).toFixed(2).replace('.',',')+' s';tl.append(i)}
 const T=F.filter(f=>f.k==='bas').map(f=>f.t);T.forEach(t=>{const h=F.find(f=>f.k==='haut'&&f.t>t),s=document.createElement('s');s.style.left=x(t)+'%';s.style.width=x(Math.min(h?h.t:D,D)-t)+'%';tl.append(s)});
 if(v.ap){const L=[c,...T];L.forEach((t,i)=>{for(const q of [.34,.65,.96])if(t+q<(L[i+1]||fin)&&t+q<fin){const u=document.createElement('u');u.style.left=x(t+q)+'%';tl.append(u)}})}
 const e=document.createElement('em');e.textContent='Pousse '+(fin-c).toFixed(2).replace('.',',')+' s'+(at('gagne')?', '+T.length+' appuis':'');tl.append(e);const cu=document.createElement('div');cu.className='cu';tl.append(cu);v.cu=cu};
/* à toi : la barre se dessine en jouant */
const direct=v=>{const {B,tl}=v,F=B.faits||[],D=Math.max(B.contact+4.5,B.e+.8),c=B.contact,x=t=>100*t/D,f=k=>{const o=F.find(q=>q.k===k);return o&&o.t},fin=f('gagne')||f('brise'),h=[],P=(a,b,n,k)=>b>a&&h.push(`<i style="left:${x(a)}%;width:${x(b-a)}%;background:${COUL[k]}">${x(b-a)>5?n:''}</i>`);
 P(0,Math.min(B.e,c-.2),'Charge','charge');P(c-.2,Math.min(B.e,c),'Part','part');P(c,fin||B.e,'Pousse','pousse');if(fin)P(fin,B.e,f('gagne')?'Gagné':'Brisé, touché',f('gagne')?'gagne':'touche');
 const T=F.filter(q=>q.k==='bas').map(q=>q.t);for(const t of T)h.push(`<s style="left:${x(t)}%"></s>`);[c,...T].forEach((t,i,L)=>{for(const q of [.34,.65,.96])if(t+q<Math.min(L[i+1]||1e9,fin||1e9,B.e))h.push(`<u style="left:${x(t+q)}%"></u>`)});
 tl.innerHTML=h.join('')+`<em>${T.length} appui${T.length>1?'s':''}</em>`;v.cu=null};
function lance(){pret=false;if(sort==='ultime'&&/lecon/.test(cas))cas='reflexe';$$('[data-s]').forEach(b=>b.classList.toggle('on',b.dataset.s===sort));$$('[data-c]').forEach(b=>{b.classList.toggle('on',b.dataset.c===cas);b.disabled=sort==='ultime'&&/lecon/.test(b.dataset.c)});
 $('#dit').textContent=CAS.find(c=>c[0]===cas)[2];$('#v').classList.toggle('un',solo());taille();for(const v of vues()){v.B.charge({sort,cas,apres:v.ap});barre(v)}stop=false;$('#pause').textContent='Pause';attend=0;pret=true;if(main())V[1].f.contentWindow.focus()}
$$('[data-s]').forEach(b=>b.onclick=()=>{sort=b.dataset.s;lance()});$$('[data-v]').forEach(b=>b.onclick=()=>{vit=+b.dataset.v;$$('[data-v]').forEach(x=>x.classList.toggle('on',x===b))});
$('#pause').onclick=e=>{stop=!stop;e.target.textContent=stop?'Lecture':'Pause'};$('#seul').onclick=e=>{seul=!seul;e.target.classList.toggle('on',seul);lance()};$('#son').onclick=e=>{const o=V[1].B.son=!V[1].B.son;e.target.textContent='Son : '+(o?'oui':'non')};
for(const v of V)v.tl.onclick=e=>{if(!v.B.passe)return;const r=v.tl.getBoundingClientRect(),t=(e.clientX-r.left)/r.width*v.B.duree;for(const w of vues()){w.B.va(Math.min(t,w.B.duree-.05));if(w.cu)w.cu.style.left=100*w.B.e/w.B.duree+'%'}attend=0;stop=true;$('#pause').textContent='Lecture'};
let av=performance.now();const tic=n=>{requestAnimationFrame(tic);const d=Math.min(50,n-av);av=n;if(!pret||stop)return;
 for(const v of vues()){if(!v.B.fini())v.f.contentWindow.__avance(d*vit);if(main())direct(v);if(v.cu)v.cu.style.left=Math.min(100,100*v.B.e/v.B.duree)+'%'}
 if(vues().every(v=>v.B.fini())){attend+=d;if(attend>500){attend=0;for(const v of vues())v.B.rejoue()}}};
window.PLANCHE={V,lance:(s,c)=>{sort=s;cas=c;lance()},stop:()=>{stop=true}};lance();requestAnimationFrame(tic)})();
