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
/* le dôme tient-il encore ? 1 oui, 0 non (rien, ou il a cédé) */
const domeK=(g,s)=>!g?1:g.nu?0:g.casse!=null?1-w(s,g.casse,g.casse+.12):1;
/* ---- les ratés : ceux de docs/GRAMMAIRE-SORTS.md, « Le dôme », aux temps communs (LB.TENIR_T) ---- */
const RATES={tenir:[['sans','sans dôme'],['tot','lâché trop tôt'],['tard','appuyé trop tard']],'relâcher':[['sans','sans dôme'],['tot','lâché trop tôt'],['tard','appuyé trop tard'],['jamais','jamais relâché']]},
 NOMU={bloquer:'Taper',tenir:'Tenir','relâcher':'Tenir, relâcher','ne rien faire':'Ne rien faire',percer:'Percer'};
const ratesU=m=>{const L=[];m.g.forEach((g,i)=>{const M=m.g.filter(q=>q.k===g.k),n=M.length>1?' '+(M.indexOf(g)+1):'';if(RATES[g.k])for(const [mo,l] of RATES[g.k])L.push({i,mo,lab:{tenir:'Tenir','relâcher':'Relâcher'}[g.k]+n+' : '+l});else L.push({i,lab:g.k==='ne rien faire'?'Tapé sur la feinte':'Raté : '+NOMU[g.k].toLowerCase()+n})});return L};
/* applique le raté n à la partition m ; la partition va au bout, il ne s'ouvre pas, puis tout recommence : m.fin */
function rateU(m,n,N){const v=ratesU(m)[n-1];if(!v)return m;const T=LB.TENIR_T,g=m.g[v.i],mo=v.mo;g.rate=1;g.mo=mo;
 const tenu=(g,mo)=>{const R=g.k==='relâcher',a=g.f;if(mo==='sans'||mo==='tard'){g.nu=1;g.tt=a+(R?T.grace:T.passe);if(mo==='sans')g.sans=1;else g.casse=g.tp=g.tt+.22}else{g.casse=!R?g.t+.62*(g.t1-g.t):mo==='tot'?m.v0+.6*(m.plein-m.v0):Math.min(m.plein+N.fen,g.t+N.tient);g.tt=g.casse+(R?T.boule:T.chute)}g.amb=g.casse!=null&&!g.tp&&g.casse-g.t>T.ambre*N.tient};
 if(g.k==='percer'){m.rp=1;m.fin=g.t1+1.1;return m}
 if(mo)tenu(g,mo);else if(g.k==='ne rien faire'){/* il a gardé pour rien : sa garde retombe quand le vrai coup arrive */m.g.push({k:'bloquer',t:g.t+.3,vide:1});const q=m.g[v.i+1];q.rate=2;q.tt=q.t+.03}else g.tt=g.t+.03;
 m.rv=1;m.g=m.g.filter(q=>q.k!=='percer');const L=m.g.filter(q=>!q.vide).reduce((a,q)=>Math.max(a,q.tt||0,q.t1||0,q.t),0);m.fin=Math.max(L+N.repris[1]+.1,m.der+N.repris[1]);return m}
/* la barre : ce que fait le joueur */
const gestesU=(m,F)=>{const G=[];for(const g of m.g){if(g.vide)continue;let a=g.tp||g.t,b=g.sans?g.tt:g.tp?g.tp+.25:g.casse!=null?g.casse:g.t1||a+.3,n=NOMU[g.k];if(g.k==='bloquer'){a-=.12;b=a+.34}if(g.k==='percer'){a=g.op;b=g.t1}if(g.rate===1)n=g.k==='ne rien faire'?'Tapé sur la feinte':g.mo?RATES[g.k].find(q=>q[0]===g.mo)[1].replace(/^./,x=>x.toUpperCase()):n+' : raté';if(g.rate===2)n='Touché';G.push([a,b,n,g.k==='ne rien faire'?2:1,g.ph])}if(F)G.push([F[0],F[1],F[2],0,F[3]]);return G.sort((a,b)=>a[0]-b[0])};
/* secousses : [instant, force] */const secU=(s,L)=>L.reduce((n,[C,f])=>s>=C&&s<C+.6?n+f*Math.exp(-(s-C)*8)*Math.sin((s-C)*60)*6:n,0);
/* une piste de pose du corps libre, champs de GS en plus */const poseU=GS.pose;
/* le vortex d'un « tenir puis relâcher » : il prend la ronde, grossit, tremble plein ; relâché, il file dans la tête du boss (H) ; raté, il retombe sur nous avec ce qu'il a pris (combo1.js) */
function vortexU(U,c,s,m,g,H){const {C1,CB,HX,ZV,KV}=U,ca=g.casse,tr=g.nu?0:ca!=null?ca:g.t1,pr=(x,y,age,br)=>U.CH.prise(c,s,m,x,y,age,br);if(s>m.v0&&s<tr)pr(CB[0],CB[1],s-m.v0,1);
 if(!g.rate&&s>=tr){const f=t=>{const z=Math.pow(w(t,tr,m.vh),1.25);return[lp(CB[0],H[0],z),lp(CB[1],H[1],z)-60*Math.sin(Math.PI*z)]};if(s<m.vh){const p=f(s);C1.queue(c,s,f,36*KV+4);pr(p[0],p[1],9)}else U.creve(c,H,s-m.vh,1.12,37)}
 if(g.rate&&s>=(g.nu?g.tt:ca)){const z=g.nu?.8:.25+.75*U.pleineB(ca,m),ag=g.nu?.7*(m.plein-m.v0):ca-m.v0,v=g.nu?1:w(s,ca,g.tt),q=Math.pow(v,2),p=g.nu?[HX+8,ZV-68*KV]:[lp(CB[0],HX+8,q),lp(CB[1],ZV-68*KV,q)];if(v<1)pr(p[0],p[1],ag);else U.creve(c,p,s-g.tt,(.45+.27*z)*lp(1,KV,.6),41)}}
