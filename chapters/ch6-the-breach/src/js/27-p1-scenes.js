/* ---------- les scènes de phase : les plans des cinématiques validées, joués dans le jeu (dessin : 19-y-scenes.js) ----------
   SC[phase] = { entree, fin } ; n : le plan, d : sa durée (s), dit : [début, fin] de chaque phrase du texte (TXT), jamais pendant un coup ; sons : [clé de SFX, instant, volume], en secondes du plan.
   fin : elle prend la suite du dernier contre. tue : seconde du plan où le boss tombe à 0 PV, de : celle où le combat laisse la place à la scène ; entre les deux, l'ultime finit de se jouer.
   passages[i] : entre la partie i+1 et la suivante (S.sc.q = 'passage1'… est aussi la clé de son texte) ; mêmes champs, tue négatif : secondes laissées au contre avant la première image. fondu : la dernière image du combat s'efface sur la scène.
   La musique (musique-s-pNin, musique-s-pNout, musique-s-pNmid1…) part avec la scène et baisse d'elle-même sous les phrases. */
const SC={1:{entree:{n:6,d:9.4,dit:[[2.1,5.1],[5.6,8.3]],sons:[['doyen1',2.1],['doyen2',5.6]]},
  fin:{n:7,d:17.65,tue:3.12,de:5.3,dit:[[8.2,10.1]],sons:[['doyen3',7.85],['lourd',12.42,1],['fracas',12.47,.85]]}}};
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
  if(X.fondu&&!S.sc.vu&&enScene()){S.sc.vu=1;photo()}
  if(t>=X.d)S.sc.suite()}
/* vrai quand l'image est celle de la scène ; après elle, sa dernière image reste derrière la carte */
const enScene=()=>S.sc&&!S.d.trial&&tScene()>=(scene6().de||0);
function peintScene(c){const X=scene6(),t=tScene();PLANS.scenes(S.ph);c.save();c.translate(DEC,0);C6.scene.draw(c,X.n,t,X.d);c.restore();if(S.mode!=='card')legende6(c,X,t)}
/* ce qu'il dit, au bas de l'image */
function legende6(c,X,t){const i=X.dit.findIndex(([a,b])=>t>=a&&t<b);if(i<0)return;const L=TXT[S.ph][S.sc.q]().split(/(?<=[.!?])\s+(?=[A-ZÀÂÉÈÊÎÔ])/),[a,b]=X.dit[i];phrase6(c,X.dit.length>1?L[i]:L.join(' '),t,a,b)}
function phrase6(c,txt,t,a,b){const k=Math.min(1,(t-a)/LEG.fondu,(b-t)/LEG.fondu);if(k<=0)return;
  c.save();c.globalAlpha=k;const g=c.createLinearGradient(0,H-LEG.haut,0,H);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,'+LEG.ombre+')');c.fillStyle=g;c.fillRect(0,H-LEG.haut,W,LEG.haut);
  c.font='500 '+LEG.corps+'px '+LB.FONT.body;c.textAlign='center';c.fillStyle='#f1e8dc';const M=[''];for(const m of txt.split(' ')){const q=M[M.length-1],n=q?q+' '+m:m;if(q&&c.measureText(n).width>LEG.large)M.push(m);else M[M.length-1]=n}
  M.forEach((m,j)=>c.fillText(m,W/2,LEG.y+(j-(M.length-1)/2)*LEG.ligne+8));c.restore()}
/* de la scène au combat : la dernière image de la scène s'efface sur la première du combat */
let PH=null;const photo=()=>{const w=LB.ailes.rw(toile),h=toile.height;if(!w||S.d.trial)return;PH={L:document.createElement('canvas'),t:gt};PH.L.width=w;PH.L.height=h;PH.L.getContext('2d').drawImage(toile,0,0)};
function fondu6(c){if(!PH)return;const k=1-(gt-PH.t)/TPS.fondu;if(k<=0||S.mode!=='play'&&!(S.sc&&S.sc.vu)){PH.L.width=PH.L.height=0;PH=null;return}c.save();LB.ailes.raw(c);c.globalAlpha=k*k*(3-2*k);c.drawImage(PH.L,0,0);c.restore()}
