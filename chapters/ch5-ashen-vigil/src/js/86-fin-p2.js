const pFin2b=()=>{const p=pFin2();
  /* ce que les rages ont laissé (balustrade, marches, dalle, débris) vient du décor lui-même : etatDecor, 31-p2-jeu.js */return ajoute(p,{nuit:null,fin:null,len:14.4,
   dev:(d=>function(c,t,X){if(NIV==='difficile'){D5.congere(c,-60,150,HY+18,26,.62,91,1);D5.congere(c,980,1120,HY+20,30,.6,93,1)}d.call(p,c,t,X)})(p.dev)})};
/* ---------- Phase II, fin ---------- la foudre le prend dans le dos, au-dessus de son ami. Il veut se relever ; son genou fend la salle. Puis il n'y a plus qu'une petite lanterne qui monte */
const F2C=1.7,F2G=7.4,CAM_F2=[[0,1,480,270],[F2C,1,480,270],[3.0,1.02,500,270],[4.2,1.3,740,290],[5.4,1.36,720,240],[6.6,1.3,680,230],[7.36,1.44,720,300],[7.52,1,480,270],[8.6,1.06,560,290],[10.4,1.62,860,340],[13.45,1.6,850,310],/* le Veilleur les regarde, et ne lève plus rien */[13.46,2.1,215,365],[14.65,2.2,215,360],[14.66,1.22,760,250],[17.2,1.16,760,250],[19.2,1.0,480,270]];
/* U : l'ultime tel qu'il vient d'être joué ; la scène continue sur la même horloge */
const sFin2=U=>{const p=pFin2b(),E={p,r:rendre2,len:19.4,sec:[],tf:temps([[F2C+2.9,0],[5.35,.75],[6.75,2.45],[7.18,3.05],[F2G,3.3],[7.55,3.31],[9.6,5.2],[14.66,10.13],[19.0,13.1]]),SEC:[[F2G,26],[F2G+.15,15],[F2G+.55,7]],cam:t=>cadre(CAM_F2,t),gr:T=>1.7*S01(T,5.4,.8)*(1-S01(T,F2G,.1))};
  /* le vieil homme est dans le même contre-jour que le géant, qu'il soit dans ses bras ou devant lui */const m2=p.mil;p.mil=(c,t,X)=>CJ&&CJ[0]+CJ[1]>.01?contreJour(c,CJ[0],CJ[1],z=>m2.call(p,z,t,X)):m2.call(p,c,t,X);
  ultimeDe(E,U,rendre2,F2C,2.9);p.sec=[];p.len=16;pousse(E,[[F2G+.14,34]]);
  const monte=T=>ez(S01(T,14.4,3.0));
  E.cj=T=>[.3*S01(T,F2C+1,1)+.28*monte(T),S01(T,F2C+1,1)*(1-.3*monte(T))];
  const so=p.sol;p.sol=(c,t,X)=>{const T=E.T;so.call(p,c,t,X);noirceur(c,.44*S01(T,F2C+1,1.2),[[392,170,330,.95],[470,300,300,.7],[900,360,240,.8],[HX+48,HY-120,230,.95]]);tombe(c,T,[[.55,560,440,20,24],[.3,470,442,18,22],[.12,330,447,24,21],[.2,258,452,15,23]],F2G,0);fissure(c,700,HY+10,250,ez(S01(T,F2G+.04,.2)),73,.9)};
  E.ondes=[[F2G,760,1.7,390]];E.pous=[[F2G+.03,16,5]];E.tas=[[F2G,(c,d)=>{for(const w of [-1,1])eclats(c,760,HY-6,d,8,107+w,{m:'pierre',k:.66,dx:w*.8})}]];
  E.nuit=T=>.93*monte(T);E.trous=(T,t,c)=>{const l=lantA(c),f=1+.06*Math.sin(T*9)*Math.sin(T*4.1);return[[l[0],l[1],210*f,1],[HX+48+E.dx(T),HY-120,lp(260,190,monte(T)),1]]};
  E.pres=(c,T)=>{devantObjectif(c,T,.8*S01(T,F2G+.08,.15)*(1-S01(T,F2G+.6,.9)),-1100,30,40,.72);devantObjectif(c,T,.4,-14,44,12,.5)};
  return E};
const SON_F2=[['surcharge',.2,.5],['verre-brise-c23',F2C-.06,.8],['impact-lourd-c1',F2C-.03,1],['tour-lumiere',F2C,.6],['garde-claque',F2C+.36,.7],['grondement',5.4,.7],['poing-sol',F2G-.03,1],['fracas-c1',F2G+.04,1],['impact-lourd-c1',F2G+.1,.9],['chute-bloc',F2G+.62,.6],['souffle-c1',9.8,.3]];
