/* Gestes de combat de la Sans-Fond : le corps arme, pousse et encaisse. Tout part des menaces (instants, points d'impact, vol des pièces : ceux du jeu).
   F(t) donne la posture à un instant ; les bras et la jupe prennent la même posture un peu plus tard (F(t-.13)) : ils traînent derrière le corps. */
const MG=(()=>{const{PI,cl,lp}=NV,S01=(t,a,d)=>cl((t-a)/d),sm=k=>k*k*(3-2*k),out=k=>1-(1-k)**3,dur=k=>k*k*k;
  /* clés : [temps, valeur, allure] ; rien = douce, 1 = départ sec, 2 = de plus en plus vite */
  const cle=(t,l)=>{if(t<=l[0][0])return l[0][1];for(let i=1;i<l.length;i++)if(t<=l[i][0]){const k=cl((t-l[i-1][0])/Math.max(.001,l[i][0]-l[i-1][0])),a=l[i][2];return l[i-1][1]+(l[i][1]-l[i-1][1])*(a===1?out(k):a===2?dur(k):sm(k))}return l[l.length-1][1]};
  /* les menaces déjà vues restent en mémoire le temps que le corps revienne au repos */
  let VU=new Map();const lis=()=>{for(const h of S.threats)if(h.t0<=gt+.5)VU.set(h,h);for(const h of VU.keys())if(gt>finit(h)+1.6||gt<h.t0-1)VU.delete(h)},finit=h=>Math.max(h.ti||0,h.tb||0,(h.ts||0)+(h.D||0),h.ta||0);
  /* dx, dy : place (px) ; pen : penche (haut du dôme) ; et : s'étire (+) ou se tasse (-) ; ev : la jupe s'ouvre ; rot : roulis ; o : gueule ; clos : gueule serrée */
  const N0=()=>({dx:0,dy:0,pen:0,et:0,ev:0,rot:0,o:0,clos:0}),aj=(P,V,k=1)=>{for(const n in V)P[n]+=V[n]*k};
  const pousse=(t,a,z,A,B,ap=.55)=>{/* arme de a à z, part à z d'un coup sec, revient */const l=(x,y)=>[[a,0],[z-.04,x],[z+.10,y,1],[z+.10+ap*.45,-y*.22],[z+.10+ap,0]],P={};for(const n in N0())P[n]=cle(t,l(A[n]||0,B[n]||0));return P};
  const F=t=>{const P=N0();for(const h of VU.values()){
      if(h.k==='ring')aj(P,pousse(t,h.t0,h.tl,{dx:9,dy:-3,pen:.07,et:.05,ev:-.10,clos:.3},{dx:-20,dy:5,pen:-.13,et:-.07,ev:.14,rot:-.03},.42),.85);
      else if(h.k==='moon'){const a=h.t0,s=h.ts,m=h.ta,e=h.ts+h.D,an=[...VU.values()].find(x=>x.k==='anch'&&Math.abs(x.t0-e)<1e-3),z=an?an.ti:e+1.2,v=(b,c,d,f,g,r)=>cle(t,[[a,0],[s-.05,b],[m-.42,b*1.12],[m,c,2],[m+.36,d,1],[z-.62,f],[z-.26,f*1.08],[z,g,2],[z+.16,g*1.15,1],[z+.62,r],[z+1.25,0]]);
        /* elle se vrille en arrière, tout le corps part avec l'ancre, remonte par-dessus, puis s'abat */
        aj(P,{dx:v(30,-38,-26,16,-34,4),dy:v(-4,16,6,-22,24,-5),pen:v(.17,-.21,-.14,.14,-.20,.04),et:v(-.05,.05,.02,.12,-.09,.03),ev:v(-.10,.18,.08,-.16,.20,-.04),rot:v(.07,-.10,-.05,.05,-.12,.02),clos:v(.35,0,0,.45,0,0),o:v(-.1,.25,.1,-.1,.3,0)})}
      else if(h.k==='trap'){const n=h.blows||1;aj(P,{dx:cle(t,[[h.t0,0],[h.t0+.25,12],[h.tl,-14],[h.tb+.2,-14],[h.tb+.9,0]]),pen:cle(t,[[h.t0,0],[h.t0+.25,.09],[h.tl,-.11],[h.tb+.2,-.11],[h.tb+.9,0]]),dy:cle(t,[[h.t0,0],[h.tl,-6],[h.tb+.2,-6],[h.tb+.9,0]])});
        for(let i=0;i<n;i++){const z=h.ta+i*(h.step||0),A=i?.13:.36;aj(P,pousse(t,z-A,z,{dx:10*(i?.5:1),dy:-8,pen:.07,et:.09,ev:-.13},{dx:-13,dy:9,pen:-.09,et:-.11,ev:.20,o:.12},.34))}}
      else if(h.k==='burst'){const z=h.ta,k=sm(S01(t,h.t0+.1,Math.max(.1,z-h.t0-.25))),q=t<z?k:0;aj(P,{dy:cle(t,[[h.t0,0],[z-.1,12],[z+.12,-26,1],[z+.6,8],[z+1.1,0]]),et:cle(t,[[h.t0,0],[z-.1,-.10],[z+.1,.10,1],[z+.5,-.05],[z+1,0]]),ev:cle(t,[[h.t0,0],[z-.1,-.24],[z+.1,.40,1],[z+.55,-.08],[z+1.1,0]]),pen:cle(t,[[h.t0,0],[z-.1,.05],[z+.1,-.08,1],[z+.7,0]])});P.dx+=q*q*2.4*Math.sin(t*46)}   // elle se ramasse sur la lueur, tremble, s'ouvre d'un coup
      else if(h.k==='lbeam'){const s=h.ts,e=s+h.D,d=h.side?1:-1;aj(P,{dx:cle(t,[[h.t0,0],[s-.05,11*d],[e,-20,0],[e+.12,-24,1],[e+.6,0]]),pen:cle(t,[[h.t0,0],[s-.05,.10*d],[e,-.15],[e+.12,-.18,1],[e+.6,0]]),et:cle(t,[[h.t0,0],[s,.05],[s+.12,-.05,1],[e,0]]),ev:cle(t,[[h.t0,0],[s-.05,-.08],[s+.12,.12,1],[e,.05],[e+.5,0]]),rot:cle(t,[[h.t0,0],[s-.05,.03*d],[e,-.05],[e+.6,0]])})}
      else if(h.k==='reform'){const s=h.ts,e=s+h.D;aj(P,{dy:cle(t,[[h.t0,0],[h.tr-.12,-12],[h.tr+.06,10,1],[s-.1,4],[s+.1,-5,1],[e,-3],[e+.4,0]]),et:cle(t,[[h.t0,0],[h.tr-.12,.10],[h.tr+.06,-.12,1],[s,-.02],[e+.3,0]]),ev:cle(t,[[h.t0,0],[h.tr-.12,.16],[h.tr+.06,-.16,1],[s+.1,.08],[e,.04],[e+.4,0]]),pen:cle(t,[[s-.35,0],[s-.05,-.05],[s+.1,.14,1],[e,.08],[e+.4,0]]),dx:cle(t,[[s-.35,0],[s-.05,-6],[s+.1,16,1],[e,9],[e+.4,0]])})}   // elle claque les pièces autour d'elle, le faisceau la repousse
      else if(h.k==='disp')aj(P,pousse(t,h.ti-.34,h.ti,{dy:7,et:-.09,ev:-.16,clos:.5},{dy:-12,et:.08,ev:.28,pen:-.10,dx:-10},.6));
      else if(h.k==='bolt')aj(P,pousse(t,h.t0,h.ti-.15,{dx:8,pen:.09,et:.05,ev:-.1,clos:.4},{dx:16,pen:.16,et:-.07,ev:.14},.5));
    }
    const l=(v,m)=>m*Math.tanh(v/m);P.dx=l(P.dx,52);P.dy=l(P.dy,30);P.pen=l(P.pen,.27);P.et=l(P.et,.16);P.ev=l(P.ev,.42);P.rot=l(P.rot,.13);return P};
  const med=m=>{NV.G2=null;if(!on())return;lis();const cu=gt-S.bossFlash,k=cu>=0&&cu<1.3?S01(cu,.5,.8):1,P=F(gt),R=F(gt-.13);
    m.x+=P.dx*k;m.y+=P.dy*k;m.rot=(m.rot||0)+P.rot*k;m.o=Math.max(.2,Math.min(1.1,m.o+P.o*k));if(P.clos>0)m.clos=Math.max(m.clos||0,Math.min(.8,P.clos)*k);
    NV.G2={pen:P.pen*k,et:P.et*k,ev:R.ev*k,/* retard des bras : ils filent à l'opposé du geste, puis rattrapent */tr:Math.max(-.7,Math.min(.7,(P.dx-R.dx)*.030+(P.pen-R.pen)*-1.2))*k,ou:R.ev*k*1.5,mo:(P.dy-R.dy)*.02*k}};
  /* coups de cloche : chaque cloche recule, plonge vers lui à l'instant du coup, revient */
  const coup=(t,h)=>on()?cle(t,[[h-.42,0],[h-.13,-.45],[h,1,2],[h+.07,.9],[h+.4,0]]):0;
  /* le bras de l'ancre sort du côté où elle se trouve : sa racine glisse sous la jupe quand l'ancre passe */
  const cote=x=>on()&&SF.M?-.62+.38*Math.tanh((x-SF.M.x)/110):null;
  const on=()=>X.on&&S.phase===3&&S.form===2,X={on:false,neuf(){VU=new Map();NV.G2=null},med,coup,cote,F,actif:on};return X})();
const G_SF=MG;
