/* ---------- Phase I, entrée ---------- la crypte est noire. Il se lève, et quand son bâton touche la dalle, sa lanterne découvre ce qu'il garde */
const E1F=7.9,CAM_E1=[[0,2.5,690,395],[3.2,2.2,690,365],[5.0,1.75,680,330],[6.6,1.6,505,330],[7.7,1.75,490,335],[7.92,1.78,490,335],[8.05,1,480,270],[12,1.04,520,268]];
const sEntree1=()=>{const p=pEntree(),E={p,r:rendre,len:12,sec:[],tf:temps([[0,0],[3.2,2.4],[5.0,4.2],[6.6,5.8],[7.1,6.2],[7.72,6.3],[E1F,6.55],[8.02,6.56],[12,10.5]]),SEC:[[E1F,19],[E1F+.14,11],[E1F+.5,5]],cam:t=>cadre(CAM_E1,t)};
  E.ondes=[[E1F,X=>X.G.talon[0],1.15,300]];E.pous=[[E1F+.05,12,5]];p.len=12;p.sec=[];p.beats=[{k:'tap',t:6.72,muet:1}];pousse(E,[[E1F+.22,26]]);
  const dv=p.dev;p.dev=(c,t,X)=>{dv.call(p,c,t,X);const d=E.T-E1F,q=X.G.talon;if(d>0&&d<1.6){const l=X.G.lant,a=Math.pow(1-cl(d/1.6),1.6);CA.lueur(c,l[0],l[1],420,.85*a);rayons(c,l[0],l[1],[-2.8,-2.2,-1.6,-1,-.4,.3,2.5],E.T,560,.5*a)}
    /* ce qu'il garde respire : la cendre glisse de ses épaules */for(const [x,y,w] of [[846,150,2.6],[770,190,1.8],[905,250,2.4],[960,262,1.6]]){const k=S01(d,.5,.4)*(1-S01(d,2.6,1.2));if(k>0)D5.coulee(c,x,y,(HY-60-y)*Math.min(1,d-.5),E.T,x,w*k)}};
  p.sol=(c,t,X)=>fissure(c,X.Gt(6.55).talon[0],HY+7,120,ez(S01(E.T,E1F,.14)),31,.8);
  E.nuit=T=>.86*(1-.96*ez(S01(T,E1F+.04,.5)));
  E.trous=(T,t)=>{const l=AV.geo(p.f(t)).lant,w=t<2.6?lp(-250,0,cl(t/2.6)):0,f=1+.05*Math.sin(T*9)*Math.sin(T*4.1);return[[l[0],l[1],(lp(185,215,S01(T,4,2.4))+1300*ez(S01(T,E1F,.45)))*f,.96],[HX+48+w+E.dx(T),HY-120,260*f,.92]]};
  E.apres=(c,T,t)=>{const l=AV.geo(p.f(t)).lant,k=S01(T,7.05,.75)*(1-S01(T,E1F,.1));/* la lumière se ramasse avant de tomber */if(k>0){CA.lueur(c,l[0],l[1],70+60*k,.7*k);const G=[];for(let i=0;i<30;i++){const u=(T*1.4+H2(i,1))%1,a=TAU*H2(i,2),r=(1-u)*130+6;G.push([l[0]+Math.cos(a+u*2)*r,l[1]+Math.sin(a+u*2)*r*.8,2.6*u*k,i+T*5])}CD.grains(c,G,1,.9)}const f=S01(T,E1F,.05)*(1-ez(S01(T,E1F+.06,.45)));if(f>0){c.fillStyle='rgba(236,240,243,'+.62*f*LB.access.voile()+')';c.fillRect(-190,-40,1340,640)}};
  E.pres=(c,T)=>{devantObjectif(c,T,.4*(1-S01(T,E1F,.2)),-14,40,12,.5);devantObjectif(c,T,.85*S01(T,E1F+.08,.15)*(1-S01(T,E1F+.5,.7)),-1500,-60,40,.8)};
  return E};
const SON_E1=[['vent-froid',0,.3],['baton-plante',E1F-.03,1],['grondement-c1',E1F,.9],['tour-lumiere',E1F,.8],['chaine-c1',E1F+.4,.4]];
