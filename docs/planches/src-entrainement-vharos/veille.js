/* Vharos veille : où il se tient, ce qui le fait réagir. Un geste sans appui ne le fait jamais réagir (il ne juge pas qui n'essaie pas).
   VT : secondes ; x, z : sa place, devant l'angle de la tour. Il ne touche pas la plinthe, ne cache ni la porte ni les chats, et le novice qui esquive (84 px en arrière) ne passe pas devant lui */
const VEILLE=window.VEILLE=(()=>{const {cl,ez}=LB.vol,VT={x:105,z:-60,taille:.92,apres:.35,oui:1.500,non:1.700,front:2.600,barbe:2.800,serie:3},w=(u,d,m,n)=>ez(u/m)*(1-ez((u-d+n)/n));
let vu=null,juge=false,suite=0,G=null;
/* fin du geste : réussi, raté, ou rien encore */
function lit(J){const r=[].concat(J.res),fait=r.every(x=>x);if(J.g==='jump'?J.res2:fait){const ok=r.every(x=>x&&x!=='rate')&&(J.g!=='jump'||J.res2==='ok');return ok?(J.g==='parfait'&&r.every(x=>x==='parfait')?'parfait':'oui'):'non'}return J.touche>0?'non':null}
function suit(J){if(vu!==J){vu=J;juge=false}if(juge||!J.app.length)return;const q=lit(J);if(!q)return;juge=true;const t=J.b+J.u+VT.apres;
  suite=q==='non'?Math.min(suite,0)-1:Math.max(suite,0)+1;const k=q==='parfait'||suite>=VT.serie?'barbe':q==='oui'?'oui':suite<=-VT.serie?'front':'non';if(k==='barbe'||k==='front')suite=0;G={k,t}}
/* ---------- ce qu'il fait en attendant ---------- */
/* d'un pied sur l'autre : il reste, puis bascule en une seconde */
const appui=t=>{const P=6.300,n=Math.floor(t/P),q=i=>{const r=LB.vol.rn(i*17+3)();return(i%2?1:-1)*(.35+.65*r)};return q(n)+(q(n+1)-q(n))*ez((t-n*P-(P-1.200))/1.200)};
/* une petite manie à la fois, jamais dans le même ordre */
const MANIES=['doigts','pied','ciel','epaules','chat','barbe0'],PM=5.200,manie=t=>{const n=Math.floor(t/PM);const N=MANIES.length,o=Math.floor(n/N),q=LB.vol.rn(o*31+7);q();return[MANIES[((n%N)*(q()<.5?1:N-1)+Math.floor(q()*N))%N],t-n*PM-1]};
/* le regard va par à-coups : une cible, un saut bref, une pause */
const saute=t=>{const P=1.700,n=Math.floor(t/P),q=i=>{const r=LB.vol.rn(i*7+2);r();return[(r()-.5)*1.300,(r()-.5)*.6]},A=q(n-1),B=q(n),k=ez((t-n*P)/.09);return[A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k]};
/* le prochain coup : il se penche pour mieux voir, ses yeux vont du mannequin au novice */
const coups=J=>J.S?J.S.map(s=>s.h):J.T.hits||[J.T.hit].concat(J.T.gros?[J.T.gros.hit]:[]);
let pli=0,avant=0;
function peint(c,J,t,fixe){if(!VJ.Q.tete)VJ.init();if(fixe)G=null;else suit(J);const o={s:VT.taille*COUR_D.F(VT.z),vent:COUR_D.vent(t)},u=G?J.b+J.u-G.t:-1,d=G?VT[G.k]:0,re=u>0&&u<d,n=J.u;
  let at=0,vu_=0;for(const h of coups(J)){at=Math.max(at,ez((n-h+1.100)/.8)*(1-ez((n-h-.3)/.8)));vu_=Math.max(vu_,ez((n-h+.16)/.16)*(1-ez((n-h-.7)/.5)))}
  o.appui=appui(t);o.elan=appui(t)-appui(t-.35);o.penche=.45*at;o.sour=.35*at;const S=saute(t);o.rx=(S[0]-.5)*(1-at)-1*at+.6*vu_;o.ry=S[1]*(1-at)+.9*vu_;o.hoche=.16*vu_;o.tete=-.018*S[0]*(1-at);
  /* le novice prend le coup : un Doyen ne sursaute pas (Kevin, 24 déc.). Ses paupières se plissent, son sourcil descend, sans hâte ; le corps ne bouge pas */
  const m=J.touche>0?n-J.touche:-1;{const dt=cl((t-avant)*4)/4;avant=t;pli+=((m>=0&&m<.8?1:0)-pli)*(1-Math.exp(-dt*7));if(fixe)pli=0;o.clos=.45*pli;o.sour*=1-pli}
  if(re){if(G.k==='oui'){o.hoche+=w(u,.75,.22,.35)+.6*w(u-.65,.7,.2,.4)}
    else if(G.k==='non'){const a=w(u,d,.35,.5);o.clos=Math.max(o.clos||0,a);o.hoche+=.7*a;o.soupir=a}
    else if(G.k==='front'){const a=w(u,d,.5,.6);o.front=a;o.clos=Math.max(o.clos||0,cl(a*1.500));o.soupir=a}
    else{const a=w(u,d,.55,.6);o.barbe=a;o.sour=Math.max(o.sour,a);o.tete+=.04*a}}
  /* sa manie s'efface devant un coup ou une réaction, puis revient en douceur */if(!fixe){const [k,v]=manie(t),q=(1-at)*(G?u<d?1-ez((u+VT.apres)/VT.apres):ez((u-d)/.4):1),f=l=>v>0&&v<l?w(v,l,.4,.5)*q:0;
    if(k==='doigts')o.doigts=f(2.600);else if(k==='pied')o.pied=f(2.400)*Math.pow(Math.max(0,Math.sin(v*8)),.7);
    else if(k==='ciel'){const a=f(3.200);o.tete+=.27*a;o.ry-=1*a;o.sour=Math.max(o.sour,.5*a)}
    else if(k==='epaules'){const a=f(1.500);o.epaules=Math.max(o.epaules||0,.9*a);o.penche-=.7*a;o.tete+=.05*a}
    else if(k==='chat'){const a=f(2.800);o.rx=o.rx*(1-a)-1.500*a;o.sour=Math.max(o.sour,.9*a);o.tete+=.1*a}
    else{const a=f(3);o.barbe=Math.max(o.barbe||0,a);o.tete+=.03*a}}
  const p=COUR_D.P(VT.x,VT.z,0);VJ.dessine(c,p[0],p[1],t,o);VEILLE.o=o}
return{VT,o:null,peint,force(k,J){G={k,t:J.b+J.u}},get G(){return G}}})();
