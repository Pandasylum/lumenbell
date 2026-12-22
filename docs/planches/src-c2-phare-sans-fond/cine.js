/* Planche « Le Phare et la Sans-Fond » : entrée, passage de l'un à l'autre, mort. Mêmes instants, mêmes places ; les effets communs des cinématiques (CFX) redessinés, et la tour vivante dès que l'entrée l'a montée. */
(function(){
const{TAU,PI,cl,lp,S01,es,eo,G,TX,ENC,lueur,eclat}=NV,GO=/255,2[0-5]\d,(1|2[0-4])/;
/* éclat de lumière : cœur, aiguilles longues et courtes alternées, au lieu d'une étoile découpée */
NV.astre=(c,x,y,r,col,n,rot)=>{if(r<=0)return;if(r<9){eclat(c,x,y,r*1.5,col,rot);return}const m=/rgba?\(([^,]+,[^,]+,[^,)]+)(?:,([\d.e-]+))?/.exec(col),al=m&&m[2]!=null?+m[2]:1;if(al<=.01)return;lueur(c,x,y,r*1.15,m?m[1]:'255,240,200',.75*al);
  c.fillStyle=col;c.beginPath();const N=n*2;for(let i=0;i<N;i++){const a=rot+i*TAU/N,l=r*(i%2?.5:i%4?.82:1.12),h=i%2?.05:.07,q=r*.2;c.moveTo(x+Math.cos(a-h*3)*q,y+Math.sin(a-h*3)*q);c.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);c.lineTo(x+Math.cos(a+h*3)*q,y+Math.sin(a+h*3)*q)}c.fill();
  c.beginPath();c.arc(x,y,r*.23,0,TAU);c.fill()};
/* coup de grâce : la foudre tombe du ciel en une colonne tressée, à bords cassés */
NV.pilier=(c,x,y,a,q)=>{if(a<=0)return;const sd=1+Math.floor(q*24)%9,bord=(w,s,col)=>{c.fillStyle=col;c.beginPath();const n=9;for(let d=-1;d<=1;d+=2)for(let j=0;j<=n;j++){const i=d<0?j:n-j,v=i/n,k=1-.55*v,z=(NV.H1(i,sd+s+(d>0?5:0))-.5)*w*.55*(i&&i<n?1:0);c.lineTo(x+d*(w*k)+z+Math.sin(v*5+s)*6*(1-v),lp(-90,y,v))}c.closePath();c.fill()},g=c.globalAlpha,W=70*a;c.globalAlpha=g*a;
  bord(W*1.15,1,'rgba(255,170,56,.30)');bord(W*.72,2,'rgba(255,206,104,.62)');bord(W*.36,3,'#fff0bc');bord(W*.15,4,'#ffffff');
  for(let i=0;i<3;i++)NV.foudre(c,[x+(i-1)*70,-90],[x+(i-1)*14,y],{or:1,w:3.2,seed:sd+i*11,br:2});c.globalAlpha=g;lueur(c,x,y,190*a+30,'255,226,150',a)};
/* fêlure de la lumière sur son manteau : traits d'or effilés, dessinés par la foudre commune (hors planche : voir mort) */
/* glas : l'onde sonore, trois croissants d'or cernés de sombre, épais au milieu, qui filent de la cloche au Veilleur */
NV.croissant=(c,x,y,rx,ry,w,col)=>{const f=(m,k)=>{c.fillStyle=k;c.beginPath();const n=14;for(let i=0;i<=n;i++){const a=PI*(.55+.9*i/n);c.lineTo(x+Math.cos(a)*(rx+w*.5+m)*1,y+Math.sin(a)*(ry+m*1.4))}for(let i=n;i>=0;i--){const v=i/n,a=PI*(.55+.9*v),e=w*Math.sin(PI*v)+m*.3;c.lineTo(x+Math.cos(a)*(rx+w*.5-e),y+Math.sin(a)*(ry-e*.12-m*.5))}c.closePath();c.fill()};return f};
NV.glasOnde=(c,x,y,sc,fa,w)=>{const g=c.globalAlpha;for(let j=2;j>=0;j--){const f=NV.croissant(c,x+j*27,y,(24+j*7)*sc,(74+j*9)*sc,(w+7-j*2.4)*sc);c.globalAlpha=g*fa*(1-j*.2);f(3,'rgba(20,8,4,.75)');f(0,j?'#e0a040':'#ffd576');if(!j){const h=NV.croissant(c,x-1,y,24*sc,62*sc,(w+7)*.42*sc);h(0,'#fffbe6')}}c.globalAlpha=g};
/* annonce du glas : la cloche s'embrase, une couronne effilée se resserre */
NV.glasTon=(c,x,y,a,R)=>{const rr=R*(1-a)+40;NV.onde(c,x,y,rr,rr*.7,'rgba(20,8,4,.55)',13);NV.onde(c,x,y,rr,rr*.7,`rgba(255,226,140,${.55+.45*a})`,7+3*a);if(a>.55)eclat(c,x,y-34,30*(a-.55)/.45,'#fff6d2',a*3)};
/* l'éveil de la tour montée : la Sans-Fond, dans la lanterne, étend ses bras autour du fût */
NV.eveil=1;
NV.montee=(c,t,tour)=>{NV.eveil=es(S01(t,10.1,1.5));const lam=[];if(t>11.2)lam.push({ts:11.7,D:1.4,side:0,pre:.6,dir:-1});try{tour(c,t,{cast:[],vise:[],woundTs:[]},lam)}finally{NV.eveil=1}};
})();
