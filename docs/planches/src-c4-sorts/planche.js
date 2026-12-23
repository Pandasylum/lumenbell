/* ---------- la planche : les sorts et les contres, joués par le vrai combat ; avant et après partagent le même déroulé, donc les mêmes impacts ---------- */
const SCENES={gel:p1(['ge']),lance:p1(['L']),pages:p1(['p']),flot:p1(['P']),boule:p1(['b']),mur:p1(['m']),r1:p1(['g'],{pv:5,et:'rage1',fin(s){return S.f.r1&&S.f.r1.tc<1e8&&gt>S.f.r1.tc+3}}),ult1:p1(['g'],{pv:1,et:'ultime',fin(){return S.mode==='ko'}}),
 e:p2('e',1),l:p2('l',1),o:p2('o',1),t:p2('t',1),O:p2('O',1),e2:p2('e',2),l2:p2('v',2),r2:p2('e',1,{pv:5,apres:1.65}),
 fouet:p3(1,'fouet'),feuillet:p3(1,'feuillet'),plumes:p3(1,'plumes'),copie:p3(1,'fouet',{pv:1}),
 plongee:p3(2,'plongee'),flanc:p3(2,'flanc'),larme:p3(2,'larme'),livre:p3(2,'rase'),miroir:p3(3,'miroir'),double:p3(3,'double'),tempete:p3(3,'tempete'),etoile:p3(3,'etoile')};
let ici='';const allume=ap=>{GE1.on=SE4.GE2.on=P3GE.on=NS4.on=ap};
/* dessine l'instant e de la scène montée ; ap : les sorts et les gestes proposés */
function at(c,e,ap){remet(e);allume(ap);peint(c,gt);allume(false)}
/* la barre se lit dans le déroulé : début du geste, impact, contre */
const NOM={gel:'Givre au ras du sol',lance:'Lance',pages:'Pages',boule:'Boule',mur:'Mur',vague:'Déferlante',estoc:'Estoc',ras:'Balayage',leurre:'Leurre',taille:'Couperet',onde:'Onde',ombre:'Ombre',renvoi:'Renvoi',ronde:'La ronde se ferme',rtap:'Reflet',rsaut:'Vague',fouet:'Coup de fouet',plume:'Plume lancée',feuillet:'Feuillet',dard:'Dard',fauche:'Fauche',copie:'Copies'};
function lit(n,L){const G=[],D=film[0][1],z=film[film.length-1][2],ph=SCENES[n].ph,add=(a,b,t,o)=>{a=Math.max(0,a);b=Math.min(L,b);if(b-a>.05)G.push([a,b,t,o])};
  if(ph===1){const Q=new Map(),C=new Map(),U=[];let R=null;for(let i=0;i<film.length;i+=6){const F=film[i][2].f;if(F.r1)R=F.r1;for(const b of F.br){for(const q of b.c)Q.set(q.k+q.t0.toFixed(2),q);if(b.tc!=null&&b.tc<1e8)C.set(b.i,b.tc)}if(F.ult)F.ult.q.forEach(q=>Q.set('v'+q.n,q))}
    for(const q of Q.values()){const h=q.th-D,a=(q.k==='boule'?q.th-P1T.roule-1:q.k==='vague'?q.t0-.5:Math.max(q.t0-.4,q.ne||-9))-D;if(h<0||a>L)continue;add(a,q.k==='boule'?h-P1T.roule+.4:q.k==='vague'?q.t0+.35-D:h,NOM[q.k]||q.k);add(h,h+.12,'Impact',1)}
    if(R&&n==='r1'){add(R.lift-D-.3,R.lift-D+.7,'Lanternes levées');add(R.h0-D-.95,R.h1-D,'Ils soufflent');add(R.h1-D,R.h1-D+.12,'Impact',1);R.blocs.forEach(t=>{add(t-D-.55,t-D-.3,'Éclat lancé');add(t-D,t-D+.12,'Impact',1)})}
    const t=[...C.values()].map(t=>t-D).filter(t=>t>0&&t<L).sort((a,b)=>a-b);if(t.length)add(t[0],t[0]+1.3,'Contre : il encaisse',1)}
  else{const s=ph===2?z.g.sc.find(x=>x.th!=null)||z.g.sc[0]:z.g3.sg,t0=ph===2?s.t0-D:0,A={fouet:.95,plume:.85,feuillet:1.6,dard:.7,fauche:.7,copie:3};
    if(SCENES[n].gb!=null)add(s.contre.t,s.th,'Le contre part',1);else for(const b of s.b||s.beats){const h=t0+b.t;if(b.from!=null)add(b.from-1,h,NOM[b.k]||b.k);else add(h-(b.long||0)-(ph===2?P2S[b.k].arme:A[b.k]||.7),h,NOM[b.k]||b.k);add(h,h+.12,b.k==='leurre'?'Ne pas répondre':'Impact',1)}
    if(s.th!=null)add(t0+s.th,t0+s.th+1.6,ph===3&&SCENES[n].gb!=null?'Il se tord':'Contre : '+(ph===2?'elle':'il')+' encaisse',1)}
  return G.sort((a,b)=>a[0]-b[0])}
for(const k of ['plongee','flanc','larme','livre','miroir','double','tempete','etoile'])SCENES[k].gb=1;
function monte3(n){ici=n;const L0=tourne(SCENES[n]),L=n==='ult1'?(film.length-=3,L0-3*PAS):L0,z=film[film.length-1][2],de=SCENES[n].gb!=null?Math.max(0,z.g3.sg.contre.t-.4):0;return{L:L-PAS,de,g:lit(n,L)}}
const ONG=[
 ['I · Les Frères',"Gardés tels quels : le givre au sol, la lance, les pages, la déferlante. Refaits : la boule, la naissance du mur, le souffle et les éclats de la rage, et tous les contres. Le Frère n'explose pas : la flamme lui est rendue.",[
  ['gel','Givre',"La flamme remonte la traînée de givre, la fait fondre et entre dans la lanterne du Frère."],
  ['lance','Lance',"Le feu suit le chemin de la lance à l'envers, jusqu'à sa main."],
  ['pages','Pages',"La flamme passe de page en page et revient dans le registre."],
  ['boule','Boule',"La boule est une vraie masse de neige qui roule, grossit et laisse sa trace. La flamme remonte ce sillon."],
  ['mur','Mur',"Le mur soulève la dalle et la neige en sortant. Il fond par le bas, puis la flamme traverse."],
  ['r1','Rage',"Le souffle s'ouvre sur le dôme et file de chaque côté. Les éclats sont des échardes qui se brisent et restent au sol. Les flammes repartent vers toutes les lanternes."]]],
 ['II · La Sentinelle',"Gardés tels quels : la glace de l'épée, l'onde, les reflets, la rosace. Refaits : l'ombre au sol et sa colonne, les éclats de vitrail, les cinq contres. Chacun a son choc.",[
  ['e','Lance de feu',"Un trait qui la perce et ressort dans son dos avec des morceaux de glace."],
  ['l','Couronne',"La rosace prend la lumière, douze lames se referment sur le heaume. La glace coule sur ses épaules."],
  ['o','Orbe',"L'ombre qu'elle a envoyée revient en boule de feu. Les lambeaux brûlent en retombant."],
  ['t','Talon',"Un front de flammes court sur la dalle et fait sauter la glace qui tient ses pieds."],
  ['O','Ombre au sol',"L'ombre bave dans la dalle au lieu d'être cernée d'un trait clair. La colonne monte en torsade."],
  ['l2','Vitrail',"Chaque morceau de rosace au sol renvoie sa lumière, et le tout la frappe par-dessous."]]],
 ['III · Le Scribe',"Gardés tels quels : le trait du fouet, le feuillet, la copie. Refaits : l'encre, qui n'a plus de contour blanc et s'étale dans le sol, ses éclaboussures, et les quatre contres.",[
  ['fouet','La mèche',"L'encre prend feu. Le front de flammes remonte le trait, saute à sa plume, puis court sur sa manche."],
  ['feuillet',"L'oiseau","Il laisse un sillage de feu. Au choc, ses ailes s'ouvrent en flammes et les pages brûlent."],
  ['plumes','La rature',"Deux vrais coups de pinceau de feu le biffent. Le choc éclate dans la croix."],
  ['copie','Ultime',"Les copies s'allument une à une. Leurs lettres d'or repartent en un seul courant dans sa plume."]]],
 ['III · Le Grand Blanc',"Ses attaques sont au niveau, je n'y touche pas. Seuls ses huit contres sont refaits.",[
  ['plongee','Colonne',"Un puits de feu jaillit de la brèche, monte en tournant et le frappe au ventre."],['flanc','Couture',"Un fil de métal fondu. Blanc sous l'aiguille, il refroidit en rouge derrière elle, puis il serre."],['larme','Comète',"La larme lui revient en boule de feu, avec sa traîne."],['livre','Livre',"La lanterne de papier crache un vrai jet de feu."],['miroir','Pages',"La lumière ricoche, chaque page touchée prend feu, puis toutes tirent ensemble."],['double','Hameçon',"Une corde de feu tressée. Elle se tend, vibre, et le tire vers le Veilleur."],['tempete','Brasier',"Ses feuillets s'enflamment, la spirale devient une tornade et marche sur lui."],['etoile','Constellation',"Les étoiles tracent une lanterne autour de lui. Un feu y prend, puis elle se referme."]]]];
const st=document.createElement('style');st.textContent=`html,body{overflow:auto!important;height:auto!important;position:static!important;background:#0c1524!important;touch-action:auto!important;user-select:auto}body{margin:0!important;padding:0!important;display:block!important}body>*:not(#pl){display:none!important}
#pl{--line:#2c4160;--tx:#e8eff4;--mut:#9fb2c4;--acc:#8cc6da;--or:#ffc87a;max-width:1400px;margin:0 auto;padding:16px;color:var(--tx);font:16px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;text-align:left;box-sizing:border-box}#pl *{box-sizing:border-box}
#pl h1{font:600 21px/1.25 system-ui,-apple-system,"Segoe UI",sans-serif;margin:0 0 8px;color:var(--tx);letter-spacing:0;text-transform:none}#pl p{color:var(--mut);margin:4px 0 10px;max-width:84ch;font-size:16px}
#pl canvas{display:block;width:100%;aspect-ratio:16/9;border:1px solid var(--line);background:#060c18}
#pl .bar{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0;align-items:center}#pl button{background:#16253a;color:var(--tx);border:1px solid var(--line);border-radius:4px;padding:8px 14px;font:inherit;min-height:42px;min-width:0;cursor:pointer;box-shadow:none;margin:0}#pl button.on{background:#284a63;border-color:var(--acc)}#pl button:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
#pl #tl{height:44px;display:flex;align-items:center;cursor:pointer;touch-action:none}#pl #tl div{position:relative;height:6px;top:-13px;background:#16253a;width:100%}#pl #tl i{display:block;height:100%;background:var(--acc);width:0}#pl #tl s{position:absolute;height:5px;min-width:3px;background:#5d7894;border-radius:2px}#pl #tl s.o{background:var(--or)}
#pl #ge button{border-radius:14px;padding:3px 12px;color:var(--mut);background:none;min-height:32px}#pl #ge button.on{background:var(--acc);border-color:var(--acc);color:#0a1a26}#pl #ge button.o{border-color:#7a6232;color:var(--or)}#pl #ge button.o.on{background:var(--or);color:#2a1c08}#pl #sec{color:var(--mut);margin-left:auto;font:500 15px/1 system-ui,-apple-system,"Segoe UI",sans-serif;font-variant-numeric:tabular-nums}
@media(max-height:480px){#pl h1{display:none}#pl{display:flex;flex-direction:column}#pl canvas,#pl #tl{order:-1}#pl canvas{flex:none}#pl{padding:4px 8px}#pl #tl{width:100%}#pl canvas{width:auto;max-width:100%;height:calc(100vh - 108px);margin:0 auto}}`;document.head.appendChild(st);
const pl=document.createElement('div');pl.id='pl';pl.innerHTML=`<h1>Chapitre IV · Les sorts et les contres</h1><div class="bar" id="on"></div><div class="bar" id="sc"></div><canvas></canvas><div id="tl"><div><i></i></div></div><div class="bar"><button data-v="av">Avant</button><button data-v="ap">Après</button><button id="pause">Pause</button><button id="lent">Ralenti</button><span id="sec"></span></div><div class="bar" id="ge"></div><p id="txt"></p><p id="gen"></p><p>En orange : les impacts et les contres. Ils sont les mêmes avant et après, à l'image près. Les annonces, les fenêtres de jeu et les dégâts ne changent pas. « Avant » est le jeu actuel. « Après » montre les nouveaux sorts, joués avec les gestes déjà proposés dans l'autre planche.</p>`;document.body.appendChild(pl);
const q=s=>pl.querySelector(s),cv=q('canvas'),x=cv.getContext('2d');let cur='ap',v=0,stop=false,vit=1,last=0,fin=Math.min(2,devicePixelRatio||1),lents=0,G=[],tot=1,de=0,on=0,sc=0,charge=true;
const fit=()=>{const w=cv.getBoundingClientRect().width||960,n=Math.round(w*fin/16);cv.width=n*16;cv.height=n*9};
const fr=n=>n.toFixed(1).replace('.',',');
const dessine=()=>{if(charge)return;at(x,v+de,cur==='ap');q('#tl i').style.width=v/tot*100+'%';q('#sec').textContent=fr(v)+' s / '+fr(tot)+' s';G.forEach(g=>{for(const z of g[4])z.classList.toggle('on',v+de>=g[0]&&v+de<=g[1])})};
const bout=(p,t,f,c)=>{const b=document.createElement('button');b.textContent=t;if(c)b.className=c;b.onclick=f;p.appendChild(b);return b};
function barre(){const d=q('#tl div');d.querySelectorAll('s').forEach(e=>e.remove());q('#ge').innerHTML='';const R=[];let der=null;G.forEach(g=>{if(g[0]<de-.01){g[4]=[];return}g[4]=[];if(!(g[2]==='Impact'))g[4].push(bout(q('#ge'),g[2],()=>{v=g[0]-de;dessine()},g[3]?'o':''));const m=document.createElement('s');if(g[3])m.className='o';let n=0;while(R[n]>g[0]-.03)n++;R[n]=g[1];m.style.top=9+Math.min(n,3)*7+'px';m.style.left=(g[0]-de)/tot*100+'%';m.style.width=Math.min(g[1]-g[0],tot+de-g[0])/tot*100+'%';d.appendChild(m)})}
/* une scène se joue une fois en entier avant d'être montrée : un court instant de chargement */
function va(o,s){on=o;sc=s;charge=true;v=0;const O=ONG[o],Z=O[2][s];[...q('#on').children].forEach((b,i)=>b.classList.toggle('on',i===o));q('#sc').innerHTML='';O[2].forEach((z,i)=>{const b=bout(q('#sc'),z[1],()=>va(on,i));b.classList.toggle('on',i===s)});q('#txt').textContent=Z[2];q('#gen').textContent=O[1];q('#sec').textContent='Chargement…';mode(cur);
  return new Promise(r=>setTimeout(()=>{if(on!==o||sc!==s)return r();const m=monte3(Z[0]);de=m.de;tot=m.L-de;G=m.g;barre();charge=false;dessine();r()},40))}
const mode=k=>{cur=k;pl.querySelectorAll('[data-v]').forEach(b=>b.classList.toggle('on',b.dataset.v===k))};
ONG.forEach((o,i)=>bout(q('#on'),o[0],()=>va(i,0)));pl.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{mode(b.dataset.v);dessine()});   /* on garde l'instant : la comparaison se fait sur la même image */
q('#pause').onclick=()=>{stop=!stop;q('#pause').classList.toggle('on',stop)};q('#lent').onclick=()=>{vit=vit===1?.3:1;q('#lent').classList.toggle('on',vit!==1)};
let tire=false;const vers=e=>{const r=q('#tl').getBoundingClientRect();v=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*tot;dessine()};q('#tl').addEventListener('pointerdown',e=>{tire=true;try{q('#tl').setPointerCapture(e.pointerId)}catch(z){}vers(e)});q('#tl').addEventListener('pointermove',e=>{if(tire)vers(e)});for(const n of['pointerup','pointercancel'])q('#tl').addEventListener(n,()=>{tire=false});
fit();addEventListener('resize',()=>{fit();dessine()});window.PL={va,mode,tourne:n=>{charge=true;ici=n;return tourne(SCENES[n])},at,ev:s=>eval(s),film:()=>film,etat:()=>({v,tot,de,charge,G:G.map(g=>g.slice(0,4))})};va(0,0);
/* fin de scène : l'image tient une seconde, puis reprend */
(function f(n){RAF(f);const dt=Math.min(.05,(n-last)/1000||0);last=n;if(charge||stop||tire||window.__arret)return;lents=dt>.03?lents+1:Math.max(0,lents-.5);if(lents>24&&fin>.75){fin=Math.max(.75,fin*.8);lents=0;fit()}v+=dt*vit;if(v>tot+1)v=0;const w=v;v=Math.min(v,tot);dessine();v=w})(0);
