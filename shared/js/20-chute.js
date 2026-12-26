/* ---------- LB.chute : la défaite du Veilleur, une seule pour tout le jeu ----------
   Le coup le rejette en arrière, ses jambes lâchent : un genou au sol, puis l'autre ; le bâton glisse sous son poids et se couche, la lanterne heurte le sol et faiblit,
   la main libre rattrape le corps, il s'affaisse sur ses talons, tête basse.
   Pose « chute » de LB.drawWatcher : u = secondes depuis le début de la pose, donc aucun compte à tenir dans les chapitres. Part de la dernière image dessinée, saut compris.
   Le son part d'ici aussi (LB.chute.son, appelé par 20-watcher.js au début de la pose) : ses deux chocs tombent sur le genou et sur la lanterne.
   Un chapitre ne fait que trois choses : dessiner la pose « chute », attendre LB.CHUTE_T.ecran avant sa carte de défaite, lister « veilleur-chute » (groupe commun) dans chapter.json.
   Repère du Veilleur : pieds en 0, x vers l'adversaire. Chaque piste : [instant, valeur, allure] ; allure 0 douce, 1 qui accélère (chute), 2 qui freine (élan amorti). */
LB.CHUTE_T={g:1500,genou:.44,lampe:.84,ecran:1.3,son:{n:'veilleur-chute',v:.42,t:.1,seul:.5},   /* g : retombée d'un saut ; ecran : de la défaite à sa carte ; seul : un reflet ne le rejoue pas */
  /* hy hauteur du bassin, hx sa place, bu buste penché, tete ; pr et pv bottes (arrière, avant), an et av leur pointe, lr et lv leur levée ;
     sx talon du bâton, sa son angle, sh la main sur la hampe (depuis le talon) ; mx, my la main libre au sol, ms sa part ; feu la lanterne */
  p:{hy:[[0,-45.5],[.13,-43,2],[.44,-24.5,1],[.51,-26,2],[.61,-24.5],[.76,-22.5,1],[1.02,-17,0],[1.3,-17.6]],
    hx:[[0,0],[.14,-9,2],[.44,3],[.76,2],[1.02,-3]],
    bu:[[0,0],[.14,-.3,2],[.44,.2],[.5,.3,2],[.62,.3],[.9,.86,1],[1,.8,2],[1.3,.86]],
    tete:[[0,0],[.16,-.26,2],[.44,.12],[.52,.34,2],[.7,.2],[.93,.5,1],[1.04,.4,2],[1.4,.52]],
    pr:[[0,0],[.14,-11,2],[.44,-13],[1.02,-16]],an:[[0,0],[.16,.1],[.42,1.15,1],[1.02,1.45]],lr:[[0,0],[.42,0],[1.02,-3.5]],
    pv:[[0,0],[.42,4],[.56,4],[.78,-22]],av:[[0,0],[.1,-.2,2],[.24,0],[.56,.1],[.78,1.15],[1.02,1.45]],lv:[[0,0],[.56,0],[.67,2],[.78,0],[1.02,-3.5]],
    sx:[[0,29],[.48,29],[.84,-44,1],[.94,-47,2]],sa:[[0,-1.394],[.14,-1.5,2],[.46,-1.3],[.84,-.07,1],[.91,-.13,2],[.98,-.07,1]],
    sh:[[0,63],[.42,50],[.84,80,1],[1.1,82,2]],
    ms:[[0,0],[.56,0],[.8,1]],mx:[[0,56],[.8,58],[1.05,63,2]],my:[[0,-3],[1.4,-3.4]],
    cu:[[0,0],[.12,.2,2],[.42,-.1],[1,-.35],[1.5,-.3]],vent:[[0,1],[.12,2.4,2],[.5,.7],[1.1,.15]],
    feu:[[0,1],[.12,1.25,2],[.4,.95],[.84,.8],[.87,1.2,2],[.96,.3,1],[1.05,.6],[1.2,.36],[1.45,.4]],
    /* visière : elle baisse avec la lanterne */vi:[[0,0],[.84,0],[1.4,.7]]}};
{const Z=LB.CHUTE_T,piste=(K,u)=>{if(u<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(u<K[i][0]){const a=K[i-1],b=K[i],v=(u-a[0])/(b[0]-a[0]),e=b[2]===1?v*v:b[2]===2?v*(2-v):v*v*(3-2*v);return a[1]+(b[1]-a[1])*e}return K[K.length-1][1]};
/* A : courbes du corps (20-watcher.js) ; t : horloge, pour le souffle qui reste et la flamme qui hésite */
let der=-9;
/* d : retard de la chute, le temps de retomber d'un saut */
LB.chute={son(d){const h=LB.heure(),S=Z.son;if(h-der<S.seul)return;der=h;LB.audio.play(S.n,{vol:S.v,when:LB.audio.now()+S.t+d})},
 corps(A,u,t){const V={},f=Math.max(0,Math.min(1,(u-1.1)/.5)),r=Math.sin(t*2.6)*f;for(const n in Z.p)V[n]=piste(Z.p[n],u);
  A.by0=V.hy+45.5+.35*r;A.hx=V.hx;A.bu=V.bu+.014*r;A.tete=V.tete+.02*r;for(const n of['pr','pv','an','av','lr','lv'])A[n]=V[n];
  A.capeUp=V.cu;A.vent=V.vent;A.cape=0;A.mf=.55*(1-V.ms);A.msol=V.ms;A.mxs=V.mx;A.mys=V.my;A.deux=0;
  A.feu=V.feu*(1-f*(.1+.1*Math.sin(t*7)*Math.sin(t*3.1)));A.flamme=1;A.vi=V.vi;A.lampe=0;A.sol=1;
  const c=Math.cos(V.sa),s=Math.sin(V.sa),y=-.5-1.5*Math.max(0,Math.min(1,(u-.5)/.3));A.stf=[[V.sx,y],[V.sx+c*142.4,y+s*142.4],[V.sx+c*V.sh,y+s*V.sh]];return A}}}
