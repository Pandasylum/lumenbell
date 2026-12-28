/* Phase III : entrée, passage de l'un à l'autre, mort. Mêmes instants, mêmes places ; les effets communs des cinématiques (CFX) redessinés, et la tour vivante dès que l'entrée l'a montée. */
(function(){
const{PI,lp,S01,es,lueur,eclat}=NV;
/* coup de grâce : la foudre tombe du ciel en une colonne tressée, à bords cassés */
NV.pilier=(c,x,y,a,q)=>{if(a<=0)return;const sd=1+Math.floor(q*24)%9,bord=(w,s,col)=>{c.fillStyle=col;c.beginPath();const n=9;for(let d=-1;d<=1;d+=2)for(let j=0;j<=n;j++){const i=d<0?j:n-j,v=i/n,k=1-.55*v,z=(NV.H1(i,sd+s+(d>0?5:0))-.5)*w*.55*(i&&i<n?1:0);c.lineTo(x+d*(w*k)+z+Math.sin(v*5+s)*6*(1-v),lp(-90,y,v))}c.closePath();c.fill()},g=c.globalAlpha,W=70*a;c.globalAlpha=g*a;
  bord(W*1.15,1,'rgba(255,170,56,.30)');bord(W*.72,2,'rgba(255,206,104,.62)');bord(W*.36,3,'#fff0bc');bord(W*.15,4,'#ffffff');
  for(let i=0;i<3;i++)NV.foudre(c,[x+(i-1)*70,-90],[x+(i-1)*14,y],{or:1,w:3.2,seed:sd+i*11,br:2});c.globalAlpha=g;lueur(c,x,y,190*a+30,'255,226,150',a)};
/* glas : l'onde sonore, trois vagues d'or qui filent de la cloche au Veilleur */
NV.glasOnde=(c,x,y,sc,fa,w)=>{const g=c.globalAlpha;for(let j=2;j>=0;j--){c.globalAlpha=g*fa*(1-j*.2);LB.matiere.cri(c,x+j*27*sc,y,Math.PI,(74+j*9)*sc,(16+j*4)*sc,(w+7-j*2.4)*1.1*sc,gt,'or',j)}c.globalAlpha=g};
/* annonce du glas : la cloche s'embrase, une couronne effilée se resserre */
NV.glasTon=(c,x,y,a,R)=>{const rr=R*(1-a)+40;NV.onde(c,x,y,rr,rr*.7,`rgba(255,226,140,${.55+.45*a})`,7+3*a);if(a>.55)eclat(c,x,y-34,30*(a-.55)/.45,'#fff6d2',a*3)};
/* l'éveil de la tour montée : la Sans-Fond, dans la lanterne, étend ses bras autour du fût */
NV.eveil=1;
NV.montee=(c,t,tour)=>{NV.eveil=es(S01(t,10.1,1.5));const lam=[];if(t>10.8)lam.push({ts:11.7,D:1.4,side:0,pre:.6,dir:-1});try{tour(c,t,{cast:[],vise:[],woundTs:[]},lam)}finally{NV.eveil=1}};
})();
