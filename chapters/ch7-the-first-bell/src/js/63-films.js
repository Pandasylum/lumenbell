/* ---------- les films dessinés : quand leurs images arrivent, quand le dessin se bâtit, quand il rend sa mémoire ----------
   C7FI (62-films-dessin.js) est une fonction : elle bâtit tout le dessin des films, avec ses calques ; rends() les lâche tous. Une seule construction sert à l'intro et à l'entrée de la phase I qui la suit ; une autre à la fin jouée.
   FILMS7.peint(film, plan, c, t) : une image, ou la nuit seule tant que ce qu'il faut n'est pas là. */
const F7_T={nuit:'#0a0e28',
  /* l'entrée : le nom de la phase paraît à `nom` (s) ; sa dernière image met `fond` s à se fondre dans la salle, puis vient la carte */nom:12.6,fond:.9,/* le loquet, puis les gonds */porte:.7,
  /* ce que chaque plan de l'intro prépare pour la suite si elle n'a pas pu l'être avant (introP), une pièce toutes les `pas` s, et ce qu'il rend de celui d'avant */pas:.2,blanc:[0,.7,3,6,9,12,15],vient:[['p3'],['p3','p4'],['p4'],[],[]],fini:[[],[],[],['p3'],[]],
  images:{intro:['m6a1','m6a2','m6bf','m6br','m6c1','m6c2','m6pi','m6po','m6re','m6st'],entree:Array.from({length:25},(_,i)=>'c'+String(i).padStart(2,'0')),
    /* les trois fins : le sommet, puis les tours et les lieux des autres chapitres */fins:['b2av','b2beff','b2clo','b2dev','b2fan','b2fond','b2sol','b2stat','f2ci','f2cl','f2ep','f2ph','f2ra','f2rb','f2rc','f4t4']}};
const FILMS7=(()=>{let D=null,IM={},veut=new Set(),la=new Set(),n=0,plan=-1,der=0;
  /* la dernière vue du hall est la première salle elle-même */const salle1=()=>IMAGES.pret(1)?C7M.CUITES[1]:null;
  function charge(g){if(veut.has(g))return;veut.add(g);const moi=n;IMAGES.brutes(F7_T.images[g].map(k=>'film-'+k)).then(o=>{if(moi!==n)return;for(const k in o)IM[k.slice(5)]=o[k];la.add(g);if(D)D.I7.pret()})}
  /* bâtir : par petites pièces sous un texte (batisP), ou d'un trait ; ce qui est commencé est repris, jamais refait */let it=null;
  function*batisP(fin){LB.mem.use('films');if(!D){D=C7FI(IM);it=D.I7.batiP(fin);yield}while(it&&!it.next().done)yield;if(it){it=null;D.I7.pret()}}
  function batis(fin){for(const _ of batisP(fin));}
  /* sous le texte de la phase I : le film de l'entrée, puis ses premières images dessinées à blanc, pour que rien ne se cuise devant le joueur */
  function*entreeP(){while(!pret('entree'))yield 'attend';yield*batisP()}
  const entreeB=F7_T.blanc.map(t=>()=>PIECE7.une(()=>LB.prep.sans(LB.prep.toile(),()=>D&&D.I7.films.entree[0][1](LB.prep.toile(),t))));
  const pret=g=>{if(!la.has(g))return false;if(g==='entree'){const e=salle1();if(!e)return false;if(IM.c25!==e){IM.c25=e;if(D)D.I7.pret()}}return true};
  /* une fin : ce qui lui sert, avant sa première image */const fin=()=>{batis(true);D.I7.fins()};
  /* derrière la lanterne, avant le film : ses images, le dessin, puis sa première image à blanc */
  function*finP(f,blanc){charge('fins');while(!pret('fins'))yield 'attend';yield*batisP(true);D.I7.fins();yield;yield*D.I7.tetes();yield*D.I7.commun();/* chaque plan, à son début, à son milieu et vers sa fin : ses images et ses calques paraissent sans rien cuire */for(const [i,P] of D.I7.films[f].entries())for(const t of i?[0,P[0]*.33,P[0]*.66,P[0]-.4]:[0,.7,P[0]*.33,P[0]*.66,P[0]-.4]){if(D)blanc(i,t);yield}}
  /* l'intro, sous la carte des Flèches : ses images, le dessin, le hall et le porche. Rien ne se cuit pendant qu'elle joue (docs/decisions/2026-12-30-premier-lancement.md) */
  function*introP(){charge('intro');while(!pret('intro'))yield 'attend';yield*batisP();yield*D.I7.tetes();for(const k of F7_T.vient[1])while(D.I7.prepare(k))yield}
  function rend(){n++;plan=-1;if(D)D.rends();D=it=null;IM={};veut=new Set();la=new Set()}
  LB.mem.set('films',{uses:['menu','intro','p1','p3','outro'],free:rend});
  return{charge,batis,introP,entreeP,entreeB,finP,fin,pret,rend,duree:g=>{batis();return D.I7.films[g].reduce((s,p)=>s+p[0],0)},
    peint(g,i,c,t){batis();if(g==='intro'&&!LB.prep.actif()){if(i!==plan){plan=i;der=t;F7_T.fini[i].forEach(D.I7.oublie)}if(t-der>F7_T.pas){der=t;F7_T.vient[i].some(D.I7.prepare)}}D.I7.films[g][i][1](c,t)}}})();
/* ---------- l'entrée de la phase I : il pousse la porte, traverse la nef, monte à sa place ; la salle s'ouvre sur cette même image ---------- */
const filme7=()=>!S.d.trial&&!LB.motion.reduced();
function avanceFilm(dt){const M=S.m,f=M.film;FILMS7.charge('entree');IMAGES.charge(1);if(!FILMS7.pret('entree')){gt-=dt;return}
  if(f.d==null){f.d=FILMS7.duree('entree');M.air=true}if(f.t<F7_T.porte&&f.t+dt>=F7_T.porte)son('portail');f.t+=dt;if(f.t>=f.d){/* sa dernière image, gardée le temps du fondu : les rais et la poussière de la salle arrivent sous elle */const e=document.createElement('canvas');e.width=toile.width;e.height=toile.height;const c=e.getContext('2d'),k=e.width/W;c.setTransform(k,0,0,k,0,0);f.t=f.d;peintFilm(c);finFilm();M.reste={e,t0:gt}}}
/* tant qu'elle se fond, la carte attend */const filmFond=()=>S.m.reste&&gt-S.m.reste.t0<F7_T.fond;
function resteFilm(c){const M=S.m,r=M.reste;if(!r)return;const a=1-(gt-r.t0)/F7_T.fond;if(a<=0||S.mode!=='intro'){LB.mem.zero(r.e);M.reste=null;return}c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=doux(a);c.drawImage(r.e,0,0,c.canvas.width,c.canvas.height);c.restore()}
function finFilm(){const M=S.m;if(M.film.d==null||M.film.t<M.film.d)M.air=false;/* passé : sa musique s'arrête avec lui */M.film=null;M.filme=M.nomme=true;FILMS7.rend()}
function peintFilm(c){const f=S.m.film;/* ses images ont pu être rendues entre-temps : la nuit, le temps qu'elles reviennent */if(f.d==null||!FILMS7.pret('entree')){c.fillStyle=F7_T.nuit;c.fillRect(-200,0,W+400,H);return}
  FILMS7.peint('entree',0,c,f.t);if(f.t<.6){c.fillStyle=`rgba(0,0,0,${1-f.t/.6})`;c.fillRect(-200,0,W+400,H)}const X=TXT[1];LB.scene.nom(c,f.t-F7_T.nom,X.eye(),X.boss(),CHAPTER.color,null,[0,-92])}
