/* ---------- le réveil (phase III). Vit dans D3 (48-p3-fx). Le chef brisé rouvre les yeux, rampe jusqu'à son bâton, se relève en deux fois, recule, fait sonner la cloche fêlée et plante :
   la ramure perce la terre, deux mains de racines sortent et la souche se hisse dehors en trois efforts pendant qu'il s'éloigne. lt : temps depuis le début. ---------- */
const ENT3=(()=>{
const R_={yeux:.8,main:1.85,tire:2.15,bute:2.95,genou:3.4,debout:4.4,r:[6.7,7.15,7.6],plante:8.15,perce:8.62,mains:[[9.3,9.84],[9.72,10.24]],efforts:[[10.5,10.82],[11.02,11.38],[11.62,12.02]],eveil:12.25,cri:12.75,abat:13.9},A={on:true,dur:15.3,R:R_};
const w=(u,a,b)=>cl((u-a)/(b-a),0,1),mix=(a,b,k)=>a+(b-a)*k,bmp=(v,a,b)=>v<=0||v>=a+b?0:v<a?sm(v/a):1-sm((v-a)/b),EA=[sm,x=>Math.pow(cl(x,0,1),2.2),x=>1-Math.pow(1-cl(x,0,1),2.6)];
const suit=(T,u,E)=>{let n=1;while(n<T.length-1&&T[n][0]<u)n++;const a=T[n-1],b=T[n],q=EA[b[b.length-1]===a.length?0:0](w(u,a[0],b[0]));return a.slice(1).map((v,i)=>mix(v,b[i+1],(E||(x=>x))(q)))};
/* ---- le chef ---- */
const K0=Object.assign({},kneelP,{brk:2}),k_=o=>Object.assign({},K0,D2.mk(Object.assign({hip:K0.hip,lean:K0.lean},o))),d_=o=>D2.mk(Object.assign({},CHEF.IDLE,{brk:2,pl:0},o));
const EVEIL=k_({hip:[14,-86],lean:.34,eNG:[-62,-92],hNG:[-88,-8],eFG:[44,-78],hFG:[34,-10],hd:.12,jaw:.3}),
 RAMPE=k_({hip:[8,-74],lean:.72,eNG:[-96,-66],hNG:[GB[0]-40,-6],eFG:[14,-62],hFG:[-8,-8],hd:.1,jaw:.45}),
 HALE=k_({hip:[24,-84],lean:.24,eNG:[-60,-120],hNG:[-90,-60],eFG:[52,-84],hFG:[20,-60],hd:.2,jaw:.6}),
 BUTE=k_({hip:[8,-76],lean:.62,eNG:[-90,-120],hNG:[-120,-100],eFG:[10,-90],hFG:[-60,-120],hd:.62,jaw:.35}),
 GENOU=k_({hip:[8,-92],lean:.52,kN:[-72,-70],fN:[-52,0],kF:[44,-12],fF:[98,-2],eNG:[-90,-140],hNG:[-120,-120],eFG:[20,-120],hFG:[-60,-150],hd:.42,jaw:.55}),
 PLOIE=k_({hip:[14,-82],lean:.64,kN:[-72,-66],fN:[-52,0],kF:[44,-12],fF:[98,-2],eNG:[-90,-130],hNG:[-120,-110],eFG:[20,-110],hFG:[-60,-140],hd:.6,jaw:.2}),
 LEVE=d_({hip:[-6,-134],lean:.4,kN:[-54,-72],fN:[-52,0],kF:[34,-74],fF:[44,0],eNG:[-100,-180],hNG:[-108,-140],eFG:[40,-160],hFG:[-50,-180],hd:.1,jaw:.95}),
 DEBOUT=d_({hip:[0,-144],lean:.26,kN:[-46,-76],fN:[-52,0],kF:[32,-78],fF:[44,0],eNG:[-98,-190],hNG:[-104,-146],eFG:[86,-184],hFG:[74,-118],hd:.22,jaw:.4}),
 BOITE=d_({hip:[4,-134],lean:.4,kN:[-46,-74],fN:[-52,0],kF:[32,-76],fF:[44,0],eNG:[-104,-186],hNG:[-106,-142],eFG:[70,-160],hFG:[44,-100],hd:.3,jaw:.35}),
 TOISE=d_({hip:[2,-150],lean:.12,eNG:[-92,-202],hNG:[-100,-150],eFG:[92,-196],hFG:[96,-128],hd:-.06,jaw:.25}),
 PLIE=d_({hip:[2,-126],lean:.36,kN:[-54,-68],kF:[40,-68],eNG:[-104,-170],hNG:[-96,-128],eFG:[70,-160],hFG:[60,-96],hd:.36,jaw:.3,sa:-1.72}),
 BRANDIT=d_({hip:[4,-143],lean:.04,eNG:[-100,-222],hNG:[-108,-262],eFG:[100,-206],hFG:[138,-220],hd:-.16,jaw:.8,sa:-1.86,cape:.12}),
 SECOUE=d_({hip:[0,-162],lean:-.2,eNG:[-96,-262],hNG:[-100,-318],eFG:[108,-250],hFG:[158,-302],hd:-.5,jaw:1,sa:-1.8,cape:.2}),
 ARME=d_({hip:[8,-164],lean:-.18,eNG:[-92,-270],hNG:[-76,-326],eFG:[82,-280],hFG:[26,-330],sa:-1.62,hd:-.36,jaw:.8,cape:.12}),
 PLANTE=d_({hip:[-10,-106],lean:.58,kN:[-58,-62],kF:[40,-60],eNG:[-128,-184],hNG:[-106,-128],eFG:[24,-146],hFG:[-56,-168],sa:-1.72,hd:.18,jaw:1,cape:.04}),
 PESE=d_({hip:[-6,-112],lean:.52,kN:[-56,-64],kF:[40,-62],eNG:[-124,-186],hNG:[-106,-132],eFG:[28,-150],hFG:[-54,-172],sa:-1.72,hd:-.05,jaw:.7,cape:.02}),
 CHOC=d_({hip:[20,-138],lean:-.06,kN:[-40,-78],kF:[50,-72],eNG:[-78,-206],hNG:[-90,-156],eFG:[112,-216],hFG:[150,-190],sa:-1.72,hd:-.3,jaw:.8,cape:.15});
const CLE=[[0,K0,0],[R_.yeux+.1,K0,0],[1.3,EVEIL,2],[1.46,EVEIL,0],[R_.main,RAMPE,0],[R_.tire-.05,RAMPE,0],[2.55,HALE,0],[R_.bute,BUTE,1],[3.12,BUTE,0],[R_.genou,GENOU,2],[3.66,GENOU,0],[3.92,PLOIE,0],[4.02,PLOIE,0],[R_.debout-.06,LEVE,2],[4.5,DEBOUT,0],[4.62,BOITE,0],[5.36,BOITE,0],[5.66,TOISE,0],[5.92,TOISE,0],[6.16,PLIE,0],[6.38,BRANDIT,2],...R_.r.flatMap(r=>[[r-.1,BRANDIT,0],[r+.03,SECOUE,2],[r+.16,SECOUE,0]]),[7.9,ARME,0],[8.01,ARME,0],[R_.plante,PLANTE,1],[8.5,PESE,0],[R_.perce,PESE,0],[R_.perce+.26,CHOC,2],[9.06,CHOC,0],[9.34,BOITE,0],[1e9,BOITE,0]];
/* pieds et bâton : posés, ils ne glissent pas. [instant où il touche, écart] */
const PF=[[4.86,96],[9.62,92],[10.4,92],[11.18,92],[11.96,92]],PN=[[5.3,96],[10.02,92],[10.8,92],[11.58,92],[12.36,92]],PB=[[5.08,96],[9.84,92],[10.62,92],[11.4,92],[12.18,92]],SW=.4;
const pas=(L,u)=>{let x=0,h=0;for(const [t,d]of L){const q=sm(w(u,t-SW,t));x+=d*q;h+=Math.sin(q*Math.PI)}return[x,h]};
const BAT=[[0,-3.1,40],[R_.tire,-3.1,40],[2.62,-2.5,64],[R_.bute,-2.02,92],[R_.genou,-1.94,112],[3.92,-2,104],[R_.debout,-1.74,146],[8.1,-1.74,146],[R_.plante+.01,-1.72,130],[8.7,-1.72,138],[9.3,-1.74,146],[1e9,-1.74,146]];
function chef(u,T){let n=1;while(CLE[n][0]<u)n++;const a=CLE[n-1],b=CLE[n],P=CHEF.lp(a[1],b[1],EA[b[2]](w(u,a[0],b[0])));P.brk=2;P.lourde=1;
  const F=pas(PF,u),N=pas(PN,u),B=pas(PB,u),x=CHX+(F[0]+N[0])/2;
  const m=Math.max(sm(w(u,4.42,4.6))*(1-sm(w(u,5.3,5.6))),sm(w(u,9.1,9.4))),deb=w(u,R_.debout-.1,R_.debout);
  if(deb>0){const dN=N[0]-(x-CHX),dF=F[0]-(x-CHX);P.fN=[P.fN[0]+dN,P.fN[1]-10*N[1]];P.fF=[P.fF[0]+dF,P.fF[1]-18*F[1]];   /* la jambe de devant traîne : elle se lève moins */
    if(m>0){P.kN=[mix(P.kN[0],(P.fN[0]+P.hip[0])/2-20,m),mix(P.kN[1],-74-7*N[1],m)];P.kF=[mix(P.kF[0],(P.fF[0]+P.hip[0])/2-10,m),mix(P.kF[1],-76-10*F[1],m)];
      const ch=PF.concat(PN).reduce((z,p)=>Math.max(z,bmp(u-p[0],.05,.3)*(p[0]>9||u<6?1:0)),0);P.hip=[P.hip[0]+6*F[1]-4*N[1],P.hip[1]+9*ch*m-4*F[1]];P.lean+=(.07*N[1]+.05*ch)*m;P.hd+=(.08*ch-.05*N[1])*m}}
  /* tremblements d'effort */
  const tr=1.1*bmp(u-3.05,.2,.5)+1.3*sm(w(u,4.02,4.1))*(1-w(u,4.36,4.5))+.7*sm(w(u,6.4,6.5))*(1-w(u,7.9,8))+1.2*sm(w(u,8.18,8.25))*(1-w(u,8.55,8.65));if(tr>0){P.hip=[P.hip[0]+Math.sin(u*71)*1.4*tr,P.hip[1]+Math.sin(u*53)*tr];P.hd+=Math.sin(u*47)*.022*tr}
  P.eyes=u<R_.yeux?.12:Math.min(1.1,.12+.75*bmp(u-R_.yeux,.05,.16)+.8*sm(w(u,1.02,1.2))+.25*sm(w(u,6.2,6.5)));P.rg=.25*sm(w(u,1.1,1.3))+.75*sm(w(u,6.2,6.6))*(1-.6*sm(w(u,9,9.6)));P.jaw=P.jaw==null?.3:P.jaw;
  /* le bâton : au sol, puis tenu par son pied posé, puis en l'air, puis planté */
  let st=null;if(u>=R_.tire-.08){const [an,s]=suit(BAT,u),f=[CHX+GB[0]+B[0]-x,GB[1]-14*B[1]],d=dir(an),h=[f[0]+d[0]*s,f[1]+d[1]*s],q=sm(w(u,6.1,6.32))*(1-Math.pow(w(u,8.02,R_.plante),2)),k=sm(w(u,R_.tire-.08,R_.tire+.05)),hp=CHEF.toG(P,P.hN),sh=CHEF.toG(P,[-30,-104]),mi=L2(sh,h,.5),dx=h[0]-sh[0],dy=h[1]-sh[1],l=Math.hypot(dx,dy)||1,ep=CHEF.toG(P,P.eN),kp=k*(1-q);
      P.hN=CHEF.loc(L2(hp,h,kp),P);P.eN=CHEF.loc(L2(ep,[mi[0]+dy/l*16,mi[1]-dx/l*16],kp),P);
      const w2=(1-q)*Math.max(sm(w(u,2.6,2.95))*(1-sm(w(u,4.4,4.7))),w(u,8.05,R_.plante)*(1-sm(w(u,R_.perce,R_.perce+.12))));if(w2>0){const g=[f[0]+d[0]*(s+48),f[1]+d[1]*(s+48)],hF=CHEF.toG(P,P.hF),s2=CHEF.toG(P,[36,-104]),eF=CHEF.toG(P,P.eF),m2=L2(s2,g,.5);P.hF=CHEF.loc(L2(hF,g,w2),P);P.eF=CHEF.loc(L2(eF,[m2[0]+6,m2[1]+26],w2),P)}
      const dn=mix(s,205,q);P.gF=w2>.55?1:0;st={bas:40,a:mix(an,P.sa,q),dn,up:STAFF_L-dn,swing:R_.r.reduce((z,r)=>z+bmp(u-r,.04,.4)*.5,0)}}
  return{P,st,x}}
/* ---- la souche ---- */
const MONTE=[[0,430],[R_.perce,430],[R_.perce+.12,392],[8.86,388],[8.98,336],[9.1,332],[9.24,268],[R_.efforts[0][0],266],[R_.efforts[0][1],178],[R_.efforts[1][0],176],[R_.efforts[1][1],88],[R_.efforts[2][0],86],[R_.efforts[2][1],0],[1e9,0]];
const PENCHE=[[0,0],[9.3,0],[9.5,.03],[9.8,-.03],[10.2,.02],[10.36,.035],[10.6,-.07],[10.95,-.03],[11.2,.075],[11.55,.03],[11.8,-.06],[12.02,-.02],[12.2,.02],[12.45,.0],[12.68,-.05],[R_.cri+.1,.05],[13.6,.045],[13.76,.06],[R_.abat,-.055],[14.2,-.04],[14.9,0],[1e9,0]];
const TASSE=[[0,1],[10.3,1],[10.4,.965],[10.6,1.03],[10.9,1],[11,.965],[11.2,1.03],[11.5,1],[11.6,.96],[11.85,1.03],[12.06,.95],[12.3,1],[12.68,.95],[R_.cri+.1,1.06],[13.7,1.045],[R_.abat,.94],[14.25,1.012],[14.7,1],[1e9,1]];
/* mains, dans le monde (origine : pied de la souche) */
const MG=[[0,-214,70],[9.22,-196,70],[9.3,-196,30],[9.41,-200,-92],[9.7,-210,-104],[9.84,-264,-4],[12.55,-264,-4],[R_.cri+.08,-238,-330],[13.05,-240,-338],[13.7,-226,-346],[R_.abat,-264,-4],[1e9,-264,-4]],
 MD=[[0,216,70],[9.64,198,70],[9.72,198,30],[9.83,202,-84],[10.1,212,-96],[10.24,268,-4],[12.5,268,-4],[R_.cri+.04,262,-318],[13.05,264,-326],[13.68,246,-338],[R_.abat+.02,268,-4],[1e9,268,-4]];
function souche(u,T){const L=SP.p3a.life,vie=sm(w(u,14.1,15.1)),b=Math.sin(T*L.br[0]),bk=1+DY3.souffle(),rise=suit(MONTE,u)[0],lean=suit(PENCHE,u)[0]+Math.sin(T*L.sway[0])*L.sway[1]*vie,t0=suit(TASSE,u)[0],sy=t0*(1+b*L.br[1]*bk*vie),sx=(2-t0)*(1+b*L.br[2]*bk*vie);
  const c2=Math.cos(lean),s2=Math.sin(lean),loc=(x,y)=>{y-=rise;return[(x*c2+y*s2)/sx,(-x*s2+y*c2)/sy]};
  const cri=sm(w(u,R_.cri,R_.cri+.1))*(1-sm(w(u,13.62,R_.abat))),ef=R_.efforts.reduce((z,[a,e])=>z+sm(w(u,a-.05,a+.04))*(1-sm(w(u,e,e+.1))),0);
  const S=stumpPose({t:T,rise,lean,eyes:Math.min(1,.7*bmp(u-R_.eveil,.05,.14)+sm(w(u,R_.eveil+.24,R_.eveil+.4))),shake:2*ef+2.6*cri+1.2*sm(w(u,R_.perce,8.7))*(1-w(u,9.2,9.4)),vein:Math.max(cri,.5*ef),trail:cri,jaw:.35*ef});S.bs=[sx,sy];{const v=w(u,R_.perce-.1,R_.perce+.16);S.ouv=v<1?Math.sin(v*Math.PI*.62)/Math.sin(Math.PI*.62)*(v<.05?v*20:1):1}
  const A=armsRest(T);if(u<R_.mains[0][0]-.08)delete A.L;if(u<R_.mains[1][0]-.08)delete A.R;for(const [k,M,sd]of[['L',MG,-1],['R',MD,1]]){if(!A[k])continue;const [x,y]=suit(M,u),a=A[k],hx_=k==='L'?-1:1,lv=cl((-y-20)/120,0,1),g=loc(x,0);a.fi=loc(x,y);a.gl=g[1];a.el=rise>0||lv>0?loc(mix(hx_*310,hx_*300,lv),mix(-110,-200,lv)):a.el;a.dig=y>8||rise>0?1:0;a.dir=[mix(a.dir[0],hx_*.25,lv),mix(1,-1,lv)];a.open=mix(a.open,.82+.18*Math.sin(u*19+sd),Math.max(lv,ef*.6))}
  return{S,A,cri,ef}}
/* ---- le sol, la poussière, les feuilles ---- */
const TER=['#3a2f22','#231c14','#6b5638'],PO3=(x,v,s,sd)=>D2.ENT2.poudre(x,CHY+6,v,s,sd);
function dessous(c,u,T){const rn=R_.r.reduce((z,r)=>z+ez(w(u,r,r+.35))/3,0),v=u-R_.plante;sigil(c,rn*(1-sm(w(u,13.9,14.6))),bump(u,R_.plante,R_.plante+.08,9.6),T);
  if(u<R_.tire-.08)CHEF.staffAt(c,CHX,CHY,GB,[GB[0]-STAFF_L,-6],T);
  PO3(CHX-20,(u-R_.bute)*1.1,.5,3);eclats(c,CHX+GB[0],CHY,u-R_.bute,8,TER,150,5,CHY+4);
  for(const [t,,]of PF.concat(PN)){const i=PF.findIndex(p=>p[0]===t),x=CHX+(i>=0?44+92*(i+1):-52+92*(PN.findIndex(p=>p[0]===t)+1));if(x<980)PO3(x,(u-t)*1.2,.35,t*9|0)}
  if(v>0&&v<1.6){const f=CHX+GB[0]+96;if(v<.5)LB.fx.onde(c,f,CHY,20+v*480,(20+v*480)*.12,v*2,9,OND_V,1);PO3(f,v,1.1,21);for(let j=0;j<2;j++)eclats(c,f+j*30-15,CHY,v,12,TER,240,11+j,CHY+4,640)}}
function devant(c,u){const CH_=[[R_.perce,.8],[8.86,.6],[9.1,.7]];CH_.forEach(([t,s],i)=>{for(const x of[STX-70,STX+80])eclats(c,x,CHY,u-t,9,TER,230*s,40+i,CHY+8,620);PO3(STX,(u-t)*1.1,s,50+i)});
  R_.mains.forEach(([a,b],i)=>{const sd=i?1:-1;eclats(c,STX+sd*216,CHY+4,u-a-.02,16,TER,300,61+i,CHY+12,640);PO3(STX+sd*216,(u-a)*1.1,.7,63+i);PO3(STX+sd*264,(u-b)*1,.9,65+i);eclats(c,STX+sd*264,CHY+4,u-b,10,TER,190,67+i,CHY+12,640)});
  R_.efforts.forEach(([a,b],i)=>{for(const x of[-190,-60,90,200])eclats(c,STX+x,CHY+4,u-a-.06-Math.abs(x)*.0004,8,TER,230,70+i*5+x,CHY+14,620);PO3(STX-120,(u-a-.05),1,81+i);PO3(STX+130,(u-a-.05),1,85+i)});
  {const v=u-R_.efforts[2][1];PO3(STX-60,v,1.5,91);PO3(STX+90,v,1.4,92)}
  {const v=u-R_.abat;for(const x of[-264,268]){PO3(STX+x,v,1.3,95+x);eclats(c,STX+x,CHY+6,v,16,TER,290,96+x,CHY+14,640)}for(let k=0;k<6;k++){const xx=395-k*40,z=v-.03-k*.05;if(z>0&&z<.6)SN.motte(c,xx,CHY-4,Math.sin(z/.6*Math.PI)*(1-k*.1),44,k+3)}}
  RAM.leafRain(c,680,90,u-R_.plante,20,3);RAM.leafRain(c,700,100,u-R_.efforts[1][0],18,5);RAM.leafRain(c,620,70,u-R_.cri,26,7);RAM.leafRain(c,520,90,u-R_.abat,26,9)}
const HIT=[[R_.bute,2],[R_.plante,7],[R_.perce,3],[8.86,2],[9.1,3],[R_.mains[0][1],5],[R_.mains[1][1],5],[R_.efforts[0][0]+.1,3],[R_.efforts[1][0]+.1,3.5],[R_.efforts[2][0]+.1,3.5],[R_.efforts[2][1],6],[R_.abat,8],...PF.map(p=>[p[0],1.2])];
const secousse=u=>HIT.reduce((z,[t,f])=>z+f*bmp(u-t,.02,.36),0)+.8*sm(w(u,8.25,8.6))*(1-sm(w(u,12,12.2)))+2.4*sm(w(u,R_.cri,R_.cri+.08))*(1-sm(w(u,13.4,13.7)));
const CAM=[[0,1,480,270],[.35,1,480,270],[1.5,1.34,590,338],[2.1,1.34,560,338],[2.7,1.26,560,320],[R_.genou,1.26,570,318],[4.5,1.13,530,290],[5.6,1.1,524,284],[6.2,1.1,524,290],[6.42,1.02,480,262],[6.72,1.04,490,258],[7.17,1.06,494,254],[7.62,1.08,496,250],[8.02,1.05,500,256],[R_.plante+.1,1.24,570,322],[8.6,1.22,570,320],[9.2,1.2,560,315],[9.55,1.05,498,280],[10.4,1.07,506,284],[10.8,1.09,515,290],[11.4,1.06,505,284],[12.05,1.02,490,275],[12.62,1.16,560,290],[R_.cri+.12,1,480,270],[1e9,1,480,270]];
const cam=u=>{let n=1;while(n<CAM.length-1&&CAM[n][0]<u)n++;const a=CAM[n-1],b=CAM[n],q=sm(w(u,a[0],b[0])),z=mix(a[1],b[1],q);return[z,Math.max(480/z,Math.min(W-480/z,mix(a[2],b[2],q))),Math.max(270/z,Math.min(H-270/z,mix(a[3],b[3],q)))]};
/* Veilleur : il voit les yeux se rallumer, lève la lanterne ; le bâton passe devant lui, il recule ; la main s'abat, il recule encore, puis reprend sa place */
const RC=[[2.1,-34],[9.82,-30],[13.1,64]];
function hero(u){let dx=0;for(const [t,d]of RC){const l=d>0?.75:.42,q=w(u,t,t+l);if(q>0&&q<1)return{pose:'walk',o:{vit:d/l*6*q*(1-q)*(d>0?.6:1)},dx:dx+d*sm(q)};if(q>=1)dx+=d}
  const c=.5*bmp(u-R_.plante-.12,.08,.5)+.55*bmp(u-R_.cri-.1,.1,.24)+.6*bmp(u-R_.abat-.12,.08,.6);if(c>.02)return{pose:'hurt',o:{k:c},dx};
  const l=Math.max(.8*sm(w(u,.95,1.5))*(1-sm(w(u,1.9,2.1))),.75*sm(w(u,2.6,3.1))*(1-sm(w(u,7.9,8.1))),.8*sm(w(u,10.2,10.7))*(1-sm(w(u,12.5,12.8))));return l>.01?{pose:'raise',o:{k:l,glow:1},dx}:{pose:'idle',o:{},dx}}
function scene(c,u,T){const C=chef(u,T),Z=u>R_.perce-.1?souche(u,T):null,bk=.42*sm(w(u,0,.5))*(1-sm(w(u,12.7,13.4)));
  frame(c,T,{noChef:1,cam:cam(u),bars:bk,shake:secousse(u),rage:Z?Z.cri:0,under:c=>{dessous(c,u,T);if(C.x<1140)drawChef(c,C.x,CHY,T,C.P,C.st);DEC.ringBell(R_.r.map(r=>u-r))},boss:c=>{if(Z&&Z.S.ouv>.02){drawStump(c,Z.S);drawArms(c,Z.S,Z.A,Z.cri*.6+Z.ef*.4)}devant(c,u)}})}
{const av=SC.reveil.fn;SC.reveil.fn=(c,lt,T)=>A.on?scene(c,lt,T):av(c,lt,T)}
return{A,on:()=>A.on&&S.mode==='intro'&&S.ph===3,hero,suit}})();
