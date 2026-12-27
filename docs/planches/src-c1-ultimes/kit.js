/* ================= les deux ultimes : le socle =================
   OM, F6, GS : la matière des combos du C7, lue dans ses sources (build.py). mkU(A) : les gestes du Veilleur et les pièces de feu, réglés pour une phase.
   A : HX, ZV pieds du Veilleur ; KV sa taille ; gx, gy, EGT le Colosse à l'écran ; haut, bel par où passe sa boule. */
/*@OM*/
const BOSS={ch1:{COLOSSE}},K6={R:{},poly:(c,P,f)=>{c.fillStyle=f;c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()}},EJ={n:1,rate:0};
const {cl,sm,lp,w,HZ}=OM;
/*@F6*/
/*@GS*/
const mkU=A=>{const ESP=LB.esprit,CN=LB.contre,GY=424,{HX,ZV,KV,EGT}=A,RD=LB.DOME_FX.r*KV,PG=[HX+80*KV,ZV-76*KV];let GU=null;const SO7=[],VI={lueur(){}},SA=[],TP=null,S1=null,DC=0;
/*@JEU*/
/*@COMBO*/
return{HX,ZV,KV,EGT,RD,PG,NI,NIV,TEN,REC,PER,FEN_,C1,CB,veilleur,creve,morceauxB,encaisse,perceK,referme,perce,ronde,partB,pleineB,boulePath,fouetC1,OFFERT,CH:SO7[0][0],MA:SO7[0][1],q:(P,m,kd)=>({gx:A.gx+(P?P.X:0)*EGT,gy:A.gy+(P?P.Y:0)*EGT,m,kd}),W:(q,p)=>[q.gx+p[0]*EGT,q.gy+p[1]*EGT]}};
/* au Chapitre I le bouton ne fait qu'une chose par phase : il esquive à la Fonderie, il bloque au Clocher */
const NOMU={esquiver:'Esquiver',bloquer:'Bloquer'},ratesU=m=>m.g.map((g,i)=>({i,lab:'Coup '+(i+1)}));
/* applique le raté n : le coup porte, la suite va au bout, le contre ne part pas et tout recommence à m.fin */
function rateU(m,n){const g=m.g[n-1];if(!g)return m;g.rate=1;g.tt=g.t+.03;m.rv=1;m.fin=m.z+2;return m}
/* la barre : l'appui montré, un peu avant le coup */
const gestesU=(m,F)=>{const G=m.g.map(g=>[g.t-.12,g.t+.22,g.rate?'Raté':NOMU[g.k],1,g.ph]);if(F)G.push([F[0],F[1],F[2],0,F[3]]);return G};
/* secousses : [instant, force] */const secU=(s,L)=>L.reduce((n,[C,f])=>s>=C&&s<C+.6?n+f*Math.exp(-(s-C)*8)*Math.sin((s-C)*60)*6:n,0);
/* une masse de feu lancée : f(t) son chemin, r sa taille, k sa naissance */
const masseU=(U,c,s,f,r,k)=>{const {C1}=U,p=f(s),b=f(s-.03),vb=Math.hypot(b[0]-p[0],b[1]-p[1]);if(vb>3)C1.queue(c,s,f,r*1.1,lp(.17,.085,cl((vb-6)/26)));F6.halo(c,p[0],p[1],r*3.2,'255,140,60',.5*k);const B=[];for(let i=0;i<11;i++){const a=i*2.4+s*2.4,d=r*.62*Math.sqrt(HZ(i,8));B.push([p[0]+Math.cos(a)*d,p[1]+Math.sin(a)*d,r*(.42+.22*HZ(i,9))])}F6.masse(c,B,'feu',.52);F6.masse(c,B.slice(0,6).map(q=>[lp(p[0],q[0],.6)-3,lp(p[1],q[1],.6)-4,q[2]*.62]),'feu',.88);return p};
