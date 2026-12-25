/* ================= MA : les jambes de notre esprit =================
   LB.esprit penche le corps d'un bloc et le fait glisser : ses bottes ne bougent pas. Ici le buste bascule au-dessus du bassin, le bassin descend, chaque botte est posée en un point du sol et n'en part que pour un pas.
   Réutilisable par tout contre : E.corps = MA(E, {ar, av, iy}).
   ar, av : la botte arrière, la botte avant : [place de départ, [début, fin, place d'arrivée, levée], ...], en x d'écran ; entre deux pas, elle ne glisse pas.
   iy : [[t, v], ...] le bassin (1 debout, .8 genoux pliés). pousse : [[début, fin, force], ...] le talon arrière se lève, la jambe pousse. */
const MA=(E,P)=>{const {sm,lp,w}=OM,ESP=LB.esprit,PIED=[-10,13],HAUT=.05,
  botte=(L,u)=>{let x=L[0];for(let i=1;i<L.length;i++){const [a,b,X,h]=L[i];if(u>=b){x=X;continue}if(u<=a)break;const q=(u-a)/(b-a);/* la pointe quitte le sol en dernier, le talon se pose en premier */return[lp(x,X,sm(q)),h*Math.sin(Math.PI*q),q<.5?.5*Math.sin(Math.PI*q*2)*Math.sign(X-x):-.34*Math.sin(Math.PI*(q*2-1))*Math.sign(X-x)]}return[x,0,0]},
  suit=(K,u)=>{let i=0;while(i<K.length-2&&u>=K[i+1][0])i++;return lp(K[i][1],K[i+1][1],sm(w(u,K[i][0],K[i+1][0])))};
 return u=>{const g=ESP.geste(E,u),r=ESP.geste(E,Math.max(0,u-HAUT*1.6)),m=E.mir||1,A=botte(P.ar,u),V=botte(P.av,u),pu=(P.pousse||[]).reduce((s,[a,b,f])=>s+f*Math.sin(Math.PI*w(u,a,b)),0);
  /* le buste suit le bassin d'un rien ; la cape et le tabard, en retard, prennent le vent */return{lean:0,q:lp(g.le,ESP.geste(E,Math.max(0,u-HAUT)).le,.5),iy:suit(P.iy,u),pr:(A[0]-g.x)/E.K*m-PIED[0],pv:(V[0]-g.x)/E.K*m-PIED[1],lr:A[1]+2*pu,lv:V[1],an:A[2]+.36*pu,av:V[2],cape:r.ca,vent:r.ve}}};
