/* ---------- l'entrée du chef (phase II). Vit dans D2 (38-p2-render). Il arrive à pas lourds, voit les siens à terre, rugit, plante son bâton ; ses racines les prennent et il les tire à lui par à-coups,
   la souche le soulève, les ronces se serrent, il rugit. u : temps depuis le début de l'entrée. ---------- */
const ENT2=(()=>{
const {mix,sm,cl}=EG,w=(u,a,b)=>cl((u-a)/(b-a)),A={on:true,dur:13.6,arrive:4.95,cri:4.62,plante:5.95,pese:10.3,rug:11.4,bandes:[11.6,.8]},EA=[sm,x=>Math.pow(cl(x),2.1),x=>1-Math.pow(1-cl(x),2.6)];
/* la marche : le pied posé ne glisse pas. pas = instants où un pied touche (près, loin, près…) */
const PAS=[.45,1.05,1.65,2.27,2.9,3.55],L=88,N0=712-46,F0=712+32,T0=(()=>{const h=CH.toG(IDLE,IDLE.hN);return h[0]-Math.cos(IDLE.sa)*h[1]/Math.sin(IDLE.sa)})();
const SW=.5,av=(u,n)=>sm(w(u,PAS[n]-SW,PAS[n]));   /* n impair : pied de devant ; n pair : pied du fond */
const marche=u=>{let n=N0+L*2*3,f=F0+L*2*3,ln=0,lf=0;for(let i=0;i<6;i++){const q=av(u,i),h=Math.sin(q*Math.PI);if(i%2){n-=2*L*q;ln+=h}else{f-=2*L*q;lf+=h}}const x=(n+f)/2+7;return{n,f,ln,lf,x}};
const place=u=>marche(u).x;
const CR_=[2.35,3.05,3.75].map(v=>v+A.arrive);   /* les trois à-coups */
const tire=fu=>{const a=2,b=4.1;if(fu<=a||fu>=b)return fu;return fu-.7*.62*Math.sin((fu-a)/.7*2*Math.PI)/(2*Math.PI)};
const mP=P=>mk(Object.assign({},IDLE,{dn:150,pl:0,gd:0},P));
const REG=mP({hip:[-4,-138],lean:.36,kN:[-46,-72],kF:[28,-74],eNG:[-104,-186],hNG:[-112,-140],eFG:[58,-150],hFG:[14,-86],hd:.34,jaw:.12}),
 INSP=mP({hip:[8,-140],lean:.3,kN:[-46,-72],kF:[36,-74],eNG:[-104,-190],hNG:[-104,-140],eFG:[86,-190],hFG:[70,-120],hd:.3,jaw:.2}),
 CRIE=mP({hip:[2,-158],lean:-.2,eNG:[-92,-250],hNG:[-150,-272],eFG:[104,-246],hFG:[150,-300],sa:-1.9,hd:-.5,jaw:1,cape:0.38,dn:170}),
 ARME=mP({hip:[6,-162],lean:-.12,eNG:[-98,-262],hNG:[-90,-320],eFG:[84,-276],hFG:[34,-326],sa:-1.6,hd:-.28,jaw:.8,cape:0.23,dn:150}),
 PLANTE=mP({hip:[-10,-108],lean:.56,kN:[-58,-62],kF:[40,-60],eNG:[-128,-184],hNG:[-106,-130],eFG:[24,-146],hFG:[-56,-168],sa:-1.72,hd:.16,jaw:1,cape:0.38,dn:128}),
 AGRIP=mP({hip:[-2,-124],lean:.42,kN:[-54,-68],kF:[40,-66],eNG:[-118,-200],hNG:[-104,-146],eFG:[34,-164],hFG:[-50,-184],sa:-1.72,hd:.02,jaw:.6,cape:0.05,dn:140}),
 TIRE=mP({hip:[26,-134],lean:-.16,kN:[-40,-78],kF:[50,-70],eNG:[-66,-206],hNG:[-84,-160],eFG:[84,-206],hFG:[-26,-196],sa:-1.62,hd:-.3,jaw:.95,cape:0.08,dn:150}),
 MONTE=mP({hip:[4,-142],lean:.2,eNG:[-96,-206],hNG:[-100,-156],eFG:[92,-196],hFG:[116,-134],sa:-1.7,hd:.12,jaw:.35,cape:0.19,dn:150}),
 SERRE=mP({hip:[4,-150],lean:-.14,eNG:[-80,-226],hNG:[-96,-172],eFG:[96,-220],hFG:[84,-150],sa:-1.68,hd:-.34,jaw:.85,cape:0.11,dn:150}),
 RAMASSE=mP({hip:[-2,-136],lean:.4,eNG:[-106,-190],hNG:[-104,-146],eFG:[78,-176],hFG:[36,-104],sa:-1.7,hd:.36,jaw:.15,cape:0.076,dn:150}),
 VAINC=mP({hip:[2,-148],lean:-.14,eNG:[-96,-262],hNG:[-128,-318],eFG:[108,-250],hFG:[156,-312],sa:-1.78,hd:-.34,jaw:1,cape:0.38,dn:150}),REPOS=Object.assign({},IDLE,{dn:150});
const CLE=[[0,REPOS,0],[3.55,REPOS,0],[3.95,REG,0],[4.2,REG,0],[4.46,INSP,0],[A.cri,CRIE,2],[5.12,CRIE,0],[5.6,ARME,0],[5.8,ARME,0],[A.plante,PLANTE,1],[6.4,PLANTE,0],[6.85,AGRIP,0],...CR_.flatMap(c=>[[c-.16,AGRIP,0],[c+.1,TIRE,2],[c+.26,TIRE,0]]),[9.4,MONTE,0],[A.pese-.06,MONTE,0],[A.pese+.1,SERRE,2],[10.7,SERRE,0],[A.rug-.14,RAMASSE,0],[A.rug+.06,VAINC,2],[12.35,VAINC,0],[13.1,REPOS,0],[1e9,REPOS,0]];
const TIP=[[-80,A.plante]];
function chef(u,Bt){let n=1;while(CLE[n][0]<u)n++;const a=CLE[n-1],b=CLE[n],P=lp(a[1],b[1],EA[b[2]](w(u,a[0],b[0])));
  P.lourde=1;const M=marche(u),x=M.x,s=.88;if(u<A.arrive+2.6){   /* les pieds restent où ils se posent */
    P.fN=[(M.n-x)/s,-22*M.ln];P.fF=[(M.f-x)/s,-20*M.lf];const m=1-sm(w(u,3.4,3.9));if(m>0){P.kN=[mix(P.kN[0],(P.fN[0]+P.hip[0])/2-20,m),mix(P.kN[1],-76-12*M.ln,m)];P.kF=[mix(P.kF[0],(P.fF[0]+P.hip[0])/2-14,m),mix(P.kF[1],-78-12*M.lf,m)]}
    const ch=PAS.reduce((z,p)=>Math.max(z,bmp(u-p,.05,.34)),0),lv=M.ln+M.lf;P.hip=[P.hip[0]-7*lv*m,P.hip[1]+11*ch-5*lv*m];P.lean+=(.1+.07*lv+.05*ch)*m;P.hd+=(.1*ch-.04*lv)*m;P.jaw=mix(P.jaw,.12+.25*ch,m);P.cape=Math.max(P.cape||0,.25*lv*m)}
  /* le bâton : son talon suit la marche, puis reste planté dans la souche */
  const h=CH.toG(P,P.hN);let ap=0,F;if(u<4.5){ap=1-sm(w(u,4.42,4.56));const q=PAS.reduce((z,p,i)=>z+av(u,i),0),lv=PAS.reduce((z,p,i)=>z+Math.sin(av(u,i)*Math.PI),0),tx=712+T0*s+L*(6-q);F=[(tx-x)/s,-14*lv]}else{ap=Math.pow(w(u,A.plante-.1,A.plante),2)*(1-sm(w(u,A.rug-.2,A.rug)));F=[-80,-2]}
  if(ap>0){const dx=h[0]-F[0],dy=h[1]-F[1];P.sa=mix(P.sa,Math.atan2(dy,dx),ap);P.dn=mix(P.dn,Math.hypot(dx,dy),ap)}
  /* la main du fond serre aussi le bâton : il le lève, le plante et tire à deux mains */
  const w2=sm(w(u,5.28,5.5))*(1-sm(w(u,8.95,9.25)));if(w2>0){const h2=CH.toG(P,P.hN),g=[h2[0]+Math.cos(P.sa)*46,h2[1]+Math.sin(P.sa)*46],hF=CH.toG(P,P.hF),eF=CH.toG(P,P.eF),sF=CH.toG(P,[36,-104]);P.hF=loc([mix(hF[0],g[0],w2),mix(hF[1],g[1],w2)],P);P.eF=loc([mix(eF[0],(sF[0]+g[0])/2+6,w2),mix(eF[1],(sF[1]+g[1])/2+26,w2)],P);P.gF=w2>.6?1:0}
  const tr=sm(w(u,5.5,5.62))*(1-w(u,5.8,5.88))*.8+sm(w(u,6.7,7))*(1-w(u,9,9.4))*.8+.9*sm(w(u,A.cri,A.cri+.1))*(1-w(u,5,5.2))+1.1*sm(w(u,A.rug,A.rug+.1))*(1-w(u,12.1,12.5));if(tr>0){P.hip=[P.hip[0]+Math.sin(u*71)*1.6*tr,P.hip[1]+Math.sin(u*53)*1.1*tr];P.hd+=Math.sin(u*47)*.025*tr}
  const li=T=>{let m=1;while(T[m][0]<u)m++;return mix(T[m-1][1],T[m][1],w(u,T[m-1][0],T[m][0]))};
  P.eyes=li([[-1,.25],[3.9,.25],[4.3,.6],[4.62,1.1],[1e9,1.1]]);P.rg=li([[-1,.05],[4.4,.05],[4.7,.5],[5.3,.25],[5.8,.8],[6.3,1],[9.2,.8],[10.2,.4],[11.4,1],[12.3,.8],[13.3,.25],[1e9,.25]]);
  if(u>12.4)P.jaw=mix(P.jaw,.2+.5*Bt,sm(w(u,12.4,13.2)));return P}
const CHOC=[...PAS.map((p,i)=>[p,.3+.06*i]),[A.plante,1.3],...CR_.map(c=>[c,.45]),[A.pese,.75]];
const secousse=u=>CHOC.reduce((a,[c,f])=>a+bmp(u-c,.02,.3+.2*f)*7*f,0)+2.2*sm(w(u,A.cri,A.cri+.08))*(1-sm(w(u,4.95,5.2)))+2.6*sm(w(u,A.rug,A.rug+.08))*(1-sm(w(u,12,12.4)))+.7*sm(w(u,7,7.4))*(1-w(u,9.6,10.2));
/* les corps à terre sursautent sous les coups */
const saut=(i,u)=>{let y=0;const E=RAM.EGT[i],d=Math.abs(E.d[0]-640)/900;for(const [c,f]of CHOC){if(f<.3)continue;const v=u-c-d*.5;if(c<6.2&&v>0&&v<.3)y+=Math.sin(v/.3*Math.PI)*9*f*(1-d*.6)}return y};
const TER=['#5b4a33','#3b2f20','#7c6847'],ECO=['#c9a869','#8f6d3c','#5c4a30'];
let PSP=null;function poudre(x,y,v,s,seed){if(v<=0||v>=1.5)return;if(!PSP){PSP=document.createElement('canvas');PSP.width=PSP.height=64;const c=PSP.getContext('2d'),g=c.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'rgba(140,150,116,.62)');g.addColorStop(.5,'rgba(112,126,98,.34)');g.addColorStop(1,'rgba(90,106,84,0)');c.fillStyle=g;c.fillRect(0,0,64,64)}
  X.save();for(let i=0;i<10;i++){const a=RN(seed+i*3),b=RN(seed+i*3+1),e=1-Math.pow(1-v/1.5,3),d=(i%2?1:-1)*(20+150*a)*s*e,h=(8+46*b)*s*e*(1-.5*a),R=(14+44*e*(.6+.6*b))*s;X.globalAlpha=.8*(1-v/1.5)*Math.min(1,v/.06);X.drawImage(PSP,x+d-R*1.3,y-h-R*.75,R*2.6,R*1.5)}X.restore()}
const xPas=i=>i%2?N0+2*L*(2-(i-1)/2):F0+2*L*(2-i/2);
function sol(u){PAS.forEach((p,i)=>{const x=xPas(i),v=u-p;if(x>990)return;if(v>0&&v<.8)eclats(X,x-6,GY+2,v,9,TER,150,30+i,GY+7,620);poudre(x-6,GY+4,v*1.2,.5,i*31)});
  {const v=u-A.plante,x=640;if(v>0&&v<.9)for(let j=0;j<3;j++)eclats(X,x+(j-1)*46,GY+2,v,12,j===1?ECO:TER,230+j*20,60+j,GY+8,640);poudre(x,GY+5,v*.95,1.35,77);
    /* le sol se bombe en s'éloignant du bâton, jusque sous le Veilleur */for(let k=0;k<9;k++){const xx=560-k*42,z=v-k*.055;if(z>0&&z<.6){const h=Math.sin(z/.6*Math.PI);X.fillStyle='#1c160d';X.beginPath();for(const d of[-9,3,13]){X.moveTo(xx+d-8,GY+13);X.lineTo(xx+d,GY+13-(13-k*.7)*h*(d===3?1.3:.8));X.lineTo(xx+d+8,GY+13)}X.fill();if(z<.5)eclats(X,xx,GY+8,z,3,TER,110,90+k,GY+13,600)}}}
  CR_.forEach((c,i)=>{const v=u-c;for(const x of[590,840])poudre(x,GY+4,v*1.1,.6,i*17+x)});{const v=u-A.pese;if(v>0&&v<.8){eclats(X,600,440,v,12,ECO,210,71,GY+6,620);eclats(X,820,430,v,12,ECO,210,72,GY+6,620)}poudre(715,GY+6,v,1.2,91)}
  RAM.leafRain(X,860,110,u-1.05,10,3);RAM.leafRain(X,700,100,u-A.cri,22,5);RAM.leafRain(X,560,90,u-A.plante,26,7);RAM.leafRain(X,700,100,u-A.rug,26,9)}
/* Veilleur : penché vers les siens endormis, il entend les pas, lève la lanterne ; le cri le fait reculer */
const AV=40;function hero(u){const r0=A.cri+.12,r1=r0+.55;if(u<.6)return{pose:'idle',o:{lamp:1},dx:AV};if(u<r0)return{pose:'raise',o:{k:.7*sm(w(u,.6,1.3)),glow:1},dx:AV};
  if(u<r1){const q=w(u,r0,r1);return{pose:'walk',o:{vit:-AV/.55*6*q*(1-q)},dx:AV*(1-sm(q))}}
  const c=bmp(u-A.plante-.35,.1,.7);if(c>.02)return{pose:'hurt',o:{k:.4*c},dx:0};return{pose:'raise',o:{k:.75*sm(w(u,A.plante+1.1,A.plante+1.8))*(1-sm(w(u,12.5,13.3))),glow:1},dx:0}}
const CAM=[[0,1.32,330,390],[.7,1.3,340,386],[2.3,1.12,520,292],[3.55,1.16,590,302],[4.4,1.2,600,308],[A.cri+.12,1.08,540,284],[5.7,1.1,560,280],[5.88,1.1,560,282],[A.plante+.12,1.17,560,318],[6.7,1.15,560,308],[8.8,1.09,540,292],[A.pese,1.06,530,284],[A.rug-.1,1.1,540,290],[A.rug+.12,1,480,270],[1e9,1,480,270]];
function cam(u){let n=1;while(n<CAM.length-1&&CAM[n][0]<u)n++;const a=CAM[n-1],b=CAM[n],q=sm(w(u,a[0],b[0]));return[mix(a[1],b[1],q),mix(a[2],b[2],q),mix(a[3],b[3],q)]}
const bandes=u=>{const k=1-sm(w(u,...A.bandes));if(k<=0)return;X.fillStyle='#000';X.fillRect(0,0,W,26*k);X.fillRect(0,H-26*k,W,26*k);if(u<.5){X.fillStyle='rgba(0,0,0,'+(1-u/.5)+')';X.fillRect(0,0,W,H)}};
return{poudre,A,on:()=>A.on&&S.mode==="intro"&&S.ph===2,chef,place,secousse,saut,sol,hero,cam,bandes,tire}})();
