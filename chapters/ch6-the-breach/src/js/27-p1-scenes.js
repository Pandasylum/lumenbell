/* ---------- les scènes de phase : les plans des cinématiques validées, joués dans le jeu (dessin : 19-y-scenes.js) ----------
   SC[phase] = { entree, fin } ; n : le plan, d : sa durée (s), dit : [début, fin] de chaque phrase du texte (TXT), jamais pendant un coup ; sons : [clé de SFX, instant, volume], en secondes du plan.
   fin : elle prend la suite du dernier contre. tue : seconde du plan où le boss tombe à 0 PV, de : celle où le combat laisse la place à la scène ; entre les deux, l'ultime finit de se jouer.
   passages[i] : entre la partie i+1 et la suivante (S.sc.q = 'passage1'… est aussi la clé de son texte) ; mêmes champs, tue négatif : secondes laissées au contre avant la première image. fondu : la dernière image du combat s'efface sur la scène ; eclat : ils n'y sont pas à la même place, une lueur couvre le passage au lieu de les montrer en double.
   La musique (musique-s-pNin, musique-s-pNout, musique-s-pNmid1…) part avec la scène et baisse d'elle-même sous les phrases. */
/* les secondes où il hisse la chaîne, dans le plan 10 (traction6.js) */
const TRACTION=[5.75,6.95,8.15,9.35,10.5,11.6,13.05].flatMap((h,i)=>[['chaine',h+8.5,i?1:.75],...(i>1?[['porte',h+8.72,.42]]:[])]);
const SC={1:{entree:{n:6,d:9.4,dit:[[2.1,5.1],[5.6,8.3]],sons:[['doyen1',2.1],['doyen2',5.6]]},
  fin:{n:7,d:17.65,tue:3.12,de:5.3,dit:[[8.2,10.1]],sons:[['doyen3',8.2],['lourd',12.42,1],['fracas',12.47,.85]]}}};
/* phase II (plans 24 puis 8, 9, 10). av : un premier plan, sans texte, dans la même scène ; tout est compté depuis son début. lieux : les autres décors qu'elle traverse. noir : l'image du combat s'éteint avant la première de la scène */
SC[2]={entree:{av:{n:24,d:5.2},n:8,d:14.2,dit:[[9.6,10.65],[11.2,12.75,2],[12.8,14.1]],sons:[['grondement',.2,.9],['siffle',.85,.8],['lourd',1.41,.9],['bloc',1.5,1],['dalles',2.4,1.1],['froid',2.7,.8],['tonnerre',3.35,1],['tonnerre',4.3,.8],['tonnerre',6.3,.8],['roi1',9.6],['tonnerre',10.75,1],['roi2',11.15],['roi3',12.75]]},
  passages:[{n:9,d:9,tue:-1.4,fondu:1,dit:[],sons:[['lourd',6.17,1],['dalles',6.3,1]]}],
  fin:{n:10,d:23.5,lieux:[1,3],tue:1.4,de:5.1,noir:.35,dit:[[14.2,15.9],[16.1,17.8]],sons:[['dalles',5.15,1.2],['fracas',5.4,1.1],['siffle',5.55,.9],['lourd',6.29,1.1],['explose',6.32,1],['garde',6.5,1],['bloc',6.6,1],['porte',8.77,.75],['porte',9.67,.75],['porte',10.37,.85],['porte',10.87,.85],['porte',11.22,.95],['cle',11.4,.8],['fracas',11.48,1.3],['planches',11.52,1],['lanceC',12.7,1.1],['arme',13.65,.9],...TRACTION,['roi4',14.15],['roi5',16.05],['grondement',21,1]]}};
const LEG={y:496,corps:23,ligne:29,large:620,fondu:.25,haut:96,ombre:.72};
/* la scène en cours : q entree ou fin ; t secondes de son plan */
const scene6=()=>S.sc.X,tScene=()=>gt-S.sc.t0;
function lanceScene(q){const X=SC[S.ph]&&SC[S.ph][q];if(X)joueScene(X,q,q==='fin'?cartePhase:carteEntree)}
function joueScene(X,q,suite){S.sc={X,q,suite,t0:gt-(X.tue||0),sons:X.sons.slice()}}
/* le passage est fini : la partie suivante commence sur sa dernière image, sans carte */
function suitePartie(){LB.scene.fin();finScene();if(S.sc.X.n!=null)photo();S.sc=null;PLANS.rend(S.ph);partie(S.part+1);S.mode='play';S.suite=gt+TPS.debut;plan('repos',0);vies()}
/* passée ou finie : la carte s'ouvre sur la dernière image */
function finScene(){if(S.sc)S.sc.t0=Math.min(S.sc.t0,gt-scene6().d)}
function avanceS(){const e=gt-S.t0;
  if(S.mode==='dead'){if(e>=TPS.mort)carteDefaite();return}
  if(S.mode!=='intro'&&S.mode!=='ko')return;
  if(S.d.trial){if(S.mode==='intro')carteEntree();else if(e>=(scene6().de||0)-(scene6().tue||0))S.sc.suite();return}
  const X=scene6(),t=tScene();while(S.sc.sons.length&&t>=S.sc.sons[0][1]){const s=S.sc.sons.shift();son(s[0],s[2])}
  if(X.fondu&&!S.sc.vu&&enScene()){S.sc.vu=1;photo();if(PH)PH.e=X.eclat}
  if(t>=X.d)S.sc.suite()}
/* vrai quand l'image est celle de la scène ; après elle, sa dernière image reste derrière la carte */
const enScene=()=>S.sc&&!S.d.trial&&tScene()>=(scene6().de||0);
function peintScene(c){const X=scene6(),t=tScene();PLANS.scenes(S.ph,X);if(t>=(X.de||0))PLANS.allege(X);c.save();c.translate(DEC,0);const A=X.av,a=A?A.d:0;if(A&&t<a)C6.scene.draw(c,A.n,t,a);else C6.scene.draw(c,X.n,t-a,X.d-a);c.restore();if(S.mode!=='card'){nom6(c,X,t);legende6(c,X,t)}}
/* le nom, aux dernières secondes d'une entrée et d'un passage qui en change (LB.scene.nom, comme aux autres chapitres) */
function nom6(c,X,t){const q=S.sc.q,n=q==='entree'?0:q==='fin'?-1:S.part+1;if(n<0||n&&!TXT[S.ph]['boss'+(n+1)])return;LB.scene.nom(c,t-X.d+TPS.nom,TXT[S.ph].eye(),nomBoss(n),CHAPTER.color,X.d-t,X.nomD)}
/* ce qu'il dit, au bas de l'image */
function legende6(c,X,t){const i=X.dit.findIndex(([a,b])=>t>=a&&t<b);if(i<0)return;const L=TXT[S.ph][S.sc.q]().split(/(?<=[.!?])\s+(?=[A-ZÀÂÉÈÊÎÔ…])/),[a,b,n]=X.dit[i],k=X.dit.slice(0,i).reduce((s,d)=>s+(d[2]||1),0);phrase6(c,X.dit.length>1?L.slice(k,k+(n||1)).join(' '):L.join(' '),t,a,b)}
function phrase6(c,txt,t,a,b){const k=Math.min(1,(t-a)/LEG.fondu,(b-t)/LEG.fondu);if(k<=0)return;
  c.save();c.globalAlpha=k;const g=c.createLinearGradient(0,H-LEG.haut,0,H);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,'+LEG.ombre+')');c.fillStyle=g;c.fillRect(-300,H-LEG.haut,W+600,LEG.haut);
  c.font='500 '+LEG.corps+'px '+LB.FONT.body;c.textAlign='center';c.fillStyle='#f1e8dc';const M=[''];for(const m of txt.split(' ')){const q=M[M.length-1],n=q?q+' '+m:m;if(q&&c.measureText(n).width>LEG.large)M.push(m);else M[M.length-1]=n}
  M.forEach((m,j)=>c.fillText(m,W/2,LEG.y+(j-(M.length-1)/2)*LEG.ligne+8));c.restore()}
/* de la scène au combat : la dernière image de la scène s'efface sur la première du combat */
let PH=null;const photo=()=>{const w=LB.ailes.rw(toile),h=toile.height;if(!w||S.d.trial)return;PH={L:document.createElement('canvas'),t:gt};PH.L.width=w;PH.L.height=h;PH.L.getContext('2d').drawImage(toile,0,0)};
/* elle vient du cœur de la brèche, claire au milieu, violette au bord */const ECLAT={monte:.26,tombe:.6,x:610,y:220,r:760,cols:[[0,'238,224,255'],[.28,'186,140,255'],[.62,'98,50,190'],[1,'30,12,72']]};
function eclat6(c){const d=gt-PH.t,u=d<ECLAT.monte?d/ECLAT.monte:1-(d-ECLAT.monte)/ECLAT.tombe,a=Math.max(0,u*u*(3-2*u));if(u<=0&&d>ECLAT.monte||S.mode!=='play'&&!(S.sc&&S.sc.vu)){PH.L.width=PH.L.height=0;PH=null;return}
  if(d<ECLAT.monte){c.save();LB.ailes.raw(c);c.drawImage(PH.L,0,0);c.restore()}c.save();const g=c.createRadialGradient(ECLAT.x,ECLAT.y,10,ECLAT.x,ECLAT.y,ECLAT.r);for(const [p,k] of ECLAT.cols)g.addColorStop(p,'rgba('+k+','+a+')');c.fillStyle=g;c.fillRect(-300,-60,W+600,H+120);c.restore()}
function fondu6(c){if(!PH)return;/* éclairs réduits : le fondu simple */if(PH.e&&LB.access.voile()>=1)return eclat6(c);const k=1-(gt-PH.t)/TPS.fondu;if(k<=0||S.mode!=='play'&&!(S.sc&&S.sc.vu)){PH.L.width=PH.L.height=0;PH=null;return}c.save();LB.ailes.raw(c);c.globalAlpha=k*k*(3-2*k);c.drawImage(PH.L,0,0);c.restore()}
