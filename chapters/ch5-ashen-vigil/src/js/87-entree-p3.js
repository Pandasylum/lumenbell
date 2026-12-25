/* ---------- Phase III, entrée ---------- la chambre retient son souffle ; ils se lèvent ensemble, et toute la cendre se lève avec eux */
const E3F=8.85,CAM_E3=[[0,2.4,545,385],[2.6,2.2,560,360],[3.6,1.9,640,270],[4.8,1.7,650,280],[6.8,1.3,620,280],[8.5,1.24,610,270],[8.85,1.28,610,280],[8.97,1,480,270],[13,1.04,510,268]];
const sEntree3=()=>{const p=pEntree3(),E={p,r:rendre3,len:12.9,sec:[],tf:temps([[0,0],[3.0,2.1],[4.4,3.2],[5.3,3.6],[6.3,4.15],[6.8,4.62],[7.8,5.7],[8.3,6.0],[8.6,6.05],[E3F,6.35],[8.98,6.36],[12.9,10.3]]),SEC:[[6.8,6],[E3F,22],[E3F+.14,13],[E3F+.5,6]],cam:t=>cadre(CAM_E3,t),gr:T=>1.5*S01(T,5.2,.5)*(1-S01(T,6.8,.2))};
  p.len=13;p.sec=[];p.beats=[{k:'tap',t:6.5,muet:1}];pousse(E,[[E3F+.12,34]]);const ap=T=>ez(S01(T,E3F,3.2));
  E.cj=T=>[.62*(1-ap(T)),1-ap(T)];
  const so=p.sol;p.sol=(c,t,X)=>{if(so)so.call(p,c,t,X);const T=E.T;noirceur(c,.58*(1-ap(T)),[[690,150,300,.9],[830,150,240,.8],[480,40,300,.8],[540,400,200,.7],[HX+48+E.dx(T),HY-120,230,.95]]);fissure(c,624,HY+9,170,ez(S01(T,E3F,.14)),41,.9)};
  /* la cendre de la chambre monte d'un bloc, reste suspendue, et le pas la chasse */
  E.ondes=[[E3F,624,1.4,360]];E.pous=[[6.3,6,4,[600,800]],[E3F+.05,14,8]];E.tas=[[E3F,(c,d)=>eclats(c,624,HY-4,d,9,95,{m:'pierre',k:.5,dx:-.4})]];const leve=(c,T)=>{const u=ez(S01(T,4.6,3.2)),d=Math.max(0,T-E3F);if(u<=0||d>1.4)return;const G=[],H=[];for(let i=0;i<190;i++){const a=H2(i,1),b=H2(i,2),x0=-60+1100*a,y0=HY+20-40*b,h=(60+330*H2(i,3))*u,s=x0<624?-1:1,x=x0+Math.sin(T*.9+i)*9+s*d*(900+500*b)*(1-d*.3),y=y0-h+Math.sin(T*1.3+i*2)*5-60*d+260*d*d;(i%3?G:H).push([x,y,(1.8+3.6*H2(i,4))*Math.min(1,u*1.6)*(1-d/1.4),i+T*1.6])}CD.grains(c,G,.95,.95);CD.grains(c,H,.7,.9)};
  const dv=p.dev;p.dev=(c,t,X)=>{dv.call(p,c,t,X);const T=E.T,d=T-E3F;leve(c,T);if(d>0&&d<1.5){const l=X.A.lant,a=Math.pow(1-cl(d/1.5),1.6);CA.lueur(c,l[0],l[1],330,.75*a);rayons(c,l[0],l[1],[-2.8,-2.2,-1.6,-1,.3,2.5],T,430,.4*a)}};
  E.nuit=T=>.46*(1-ap(T));E.trous=(T,t)=>{const l=AV.geo(p.fa(t)).lant;return[[l[0],l[1],210,.95],[HX+48+E.dx(T),HY-120,240,1],[720,200,280,.75]]};
  E.apres=(c,T,t)=>{const P=p.f(t);regard(c,GT.geo(P,T+3,barreDe(p,t)),P,T+3,P.oeil*S01(P.oeil,.2,.3),80)};
  E.pres=(c,T)=>{devantObjectif(c,T,.7*S01(T,E3F+.06,.15)*(1-S01(T,E3F+.5,.8)),-1200,-40,40,.86);devantObjectif(c,T,.45*S01(T,4.6,1.5)*(1-S01(T,E3F,.2)),-10,-70,16,.95)};
  return E};
const SON_E3=[['souffle-c1',3.2,.4],['grondement',5.3,.7],['pas-colosse',6.75,.7],['impact-lourd-c1',E3F-.03,1],['tour-lumiere',E3F,.7],['grondement-c1',E3F+.05,.7]];
