/* ===== 1. le Veilleur court, prend appui au bord et plonge (fin de la phase I). Mêmes instants que le jeu : court 4,62, saut 4,98, noir 5,45 =====
   Un pied posé ne glisse pas : sa place est au sol (px), le corps passe au-dessus. En l'air, les pieds sont donnés dans le repère du corps. */
{const {S,ez,cl,lerp,sin,choc}=SP,T=FP,D=DECK,V1=312,V2=404,N0=-10,F0=13;
const ST=T.saut,CHUTE=.52,VX=236,V0=452,GR=V0/CHUTE;
/* le bassin au sol : il recule d'un rien pour s'armer, puis part */
const XB=piste([[T.court,{x:V1}],[T.court+.09,{x:V1-7}],[T.court+.2,{x:V1+22}],[ST-.06,{x:V2-19}],[ST,{x:V2}]]);
const corpsX=t=>t<ST?XB(t).x:V2+VX*(t-ST),corpsY=t=>{const u=Math.max(0,t-ST);return D-V0*u+GR*u*u};
/* pas : pied proche (n) et pied lointain (f), en px à l'écran ; l = levée, a = pointe */
const PAS=piste([
 [T.court,{fx:V1+F0,fl:0,fa:0,nx:V1+N0,nl:0,na:0}],
 [T.court+.07,{fx:V1+F0,fl:0,fa:0}],[T.court+.13,{fx:V1+F0+26,fl:13,fa:-.1}],[T.court+.2,{fx:V1+56,fl:0,fa:-.12},'i'],[T.court+.3,{fx:V1+56,fl:0,fa:.35}],[ST,{fx:V2+20,fl:20,fa:.1}],
 [T.court+.12,{nx:V1+N0,nl:0,na:.3}],[T.court+.2,{nx:V1+10,nl:17,na:.95}],[T.court+.28,{nx:V2-2,nl:5,na:-.2}],[T.court+.31,{nx:V2+2,nl:0,na:0},'i'],[ST-.01,{nx:V2+2,nl:0,na:.42}]]);
/* en l'air : la jambe d'appui reste tendue derrière, le genou de devant monte ; il se ramasse au sommet ; puis les pieds cherchent le vide */
const AIR=piste([
 [ST,{pr:-2,lr:0,an:.42,pv:7,lv:20,av:.1}],[ST+.08,{pr:-25,lr:5,an:1.05,pv:13,lv:29,av:.2}],[ST+.2,{pr:-19,lr:21,an:.85,pv:9,lv:28,av:.15}],
 [ST+.36,{pr:-8,lr:13,an:.5,pv:9,lv:17,av:.3}],[ST+.56,{pr:-9,lr:8,an:.55,pv:3,lv:13,av:.45}],[ST+1.1,{pr:-7,lr:9,an:.6,pv:4,lv:12,av:.5}]]);
const CO=piste([
 [T.court,{iy:1,q:.02,tete:0,ro:0,hx:36,hy:-100,sa:-1.0,cape:.3,cu:0,ve:1.2,mf:.45,by0:0,lampe:0,gl:1}],
 [T.court+.09,{iy:.87,q:.1,tete:.05,hx:28,hy:-84,sa:-1.45}],[T.court+.2,{iy:.93,q:.24,tete:-.05,hx:31,hy:-84,sa:-1.12,cape:.9,ve:2.6,mf:.6}],
 [ST-.06,{iy:.84,q:.2,tete:-.08,hx:24,hy:-76,sa:-1.38,cape:1.1,ve:3.2},'i'],[ST,{iy:.97,q:.22,tete:-.1,hx:32,hy:-94,sa:-1.0,ro:.02}],
 [ST+.08,{iy:1.02,q:.18,tete:-.06,hx:40,hy:-108,sa:-.82,ro:.1,cape:1.2,cu:-.1,ve:3.4,mf:.9},'o'],[ST+.22,{iy:1,q:.24,tete:.16,hx:38,hy:-106,sa:-.95,ro:.14,cu:.35,cape:.8}],
 [ST+.4,{iy:1.05,q:.08,tete:.3,hx:30,hy:-112,sa:-1.3,ro:.06,cu:1.25,cape:.35,ve:3,mf:1}],[ST+.6,{iy:1.07,q:-.02,tete:.34,hx:26,hy:-116,sa:-1.5,ro:0,cu:1.7,cape:.1}],[T.fin,{iy:1.07,q:-.03,tete:.34,hx:25,hy:-117,sa:-1.52,ro:-.03,cu:1.8,cape:.1}]]);
AV.saut=(c,t)=>{const x=corpsX(t),y=corpsY(t),o=CO(t),air=t>=ST,p=air?AIR(t):(()=>{const s=PAS(t);return{pr:s.nx-x-N0,lr:s.nl,an:s.na,pv:s.fx-x-F0,lv:s.fl,av:s.fa}})();
 /* son ombre reste sur les dalles et s'efface avec la hauteur, puis avec le trou */
 {const h=cl((D-y)/70),bord=HOLE_X-88,xo=Math.min(x+4,bord-18);if(!air||x<bord+6){c.fillStyle='rgba(6,3,14,'+(.42*(1-.6*h)*(air?1-ez((x-bord+34)/40):1))+')';c.beginPath();c.ellipse(xo,D+2,32-12*h,5-1.8*h,0,0,6.283);c.fill()}}
 /* la poussière de ses appuis part à l'opposé de sa course */
 FXN.poussiere(c,V1+4,D+3,t-T.court-.12,71,-13,.34,{c:'#5f4258',k:'#8a6474'});FXN.poussiere(c,V1+52,D+4,t-T.court-.3,72,-12,.3,{c:'#5f4258',k:'#8a6474'});
 {const u=t-ST;if(u>0&&u<1){FXN.poussiere(c,V2-4,D+4,u,73,-20,.6,{c:'#5f4258',k:'#8a6474'});FXN.eclats(c,V2-4,D+1,u,9,['#8a6074','#5a3950','#a87a7e'],150,74,D+6)}}
 const r=LB.drawWatcher(c,x,y,'idle',t,{id:420,lit:true,glow:o.gl,breath:false,rot:o.ro,hand:[o.hx,o.hy],sa:o.sa,L:76,anim:{...p,iy:o.iy,ix:1+(1-o.iy)*.25,q:o.q,tete:o.tete,mf:o.mf,cape:o.cape,capeUp:o.cu,vent:o.ve,lampe:.35*sin((t-T.court)*13)*(air?.7:1),flamme:1+.5*cl((t-T.court)/.2),souffle:0}});
 return[r.lx,r.ly]};
const D0=3.9;S.saut={len:FP.fin-D0,va(v){if(!G||v<.02){SP.p1();G.pl.x=PX;blesse(G,'g');blesse(G,'s');G.marque={n:2,t0:-9,vus:[]};SP.seme(5)}G.time=20+v;G.boss.s='fin';PONT.render(ctx,D0+v)}};}
