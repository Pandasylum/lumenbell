/* ===== 5. de l'intro au pont : l'entrée part du face-à-face ; il est déjà là, il montre les dents, et la boule part ===== */
{const {S,ez,cl,lerp,sin,cos,choc}=SP,I0=5,DI=2.5,T0=3.62,FIN=E1.fin;
const DEP={...{hx:10,hy:9,b:-.04,v:-.05,a:-.06,te:-.08,ja:1,H:[-133,-118],N:[134,-110],bt:[-114,-20],wL:.12,wR:.12,pL:.02,pR:.02,q:[158,-58,124,12,210,-32],yeux:1,feu:1.2,foy:.9,ca:.1,no:.6,ho:.4,F:[-56,-35.5,0],P:[66,-25,0]}};
/* piste propre jusqu'à l'arme ; ensuite, celle du jeu */
let P5=null;const piste5=C=>P5||(P5=piste([[T0-.01,{...C(E1.arret+.3),...DEP,bs:20}],
 [T0+.34,{hx:4,hy:4,b:-.02,v:-.02,a:0,te:-.2,wL:.3,wR:.3,pL:.2,pR:.2,feu:.9,yeux:.4,ja:0}],[T0+.5,{te:-.24}],
 [T0+.66,{hx:-6,hy:14,b:-.08,v:-.09,a:-.13,te:.08,ja:13,yeux:1,feu:1.5,foy:1.3,ca:.4,H:[-140,-104],N:[140,-126],no:.9,wL:.06,wR:.06},'o'],[T0+.94,{hx:-8,hy:16,te:.12,ja:9,H:[-142,-102],bt:[-116,-20],bs:20}],
 [E1.arme-.02,{hx:6,hy:20,b:-.02,v:-.02,a:.02,te:-.06,ja:8,H:[-96,-128],bt:[-96,-22],bs:4,wL:.3,wR:.3}],[E1.arme+.07,{H:[-108,-168],bt:[-150,-62],bs:0}],[E1.arme+.15,{H:[-126,-216],bt:[-232,-160],hx:16,hy:18,a:.1,ja:11,yeux:1,feu:1.2}]]));
const K5=[[T0,1.024,480,266],[T0+.22,1.035,484,265],[T0+.62,2.25,646,196],[T0+.98,2.36,642,200],[E1.arme+.12,1.35,560,250],[E1.arme+.3,1.04,520,266]];let CAM5=null;
const cam5=C=>CAM5||(CAM5=(()=>{const A=piste(K5.map(([t,z,x,y])=>[t,{z,x,y}])),L=E1.arme+.3;return t=>t<L?A(t):C(t)})());
const E={corps:(C,t)=>{if(t>=E1.arme+.35)return C(t);const a=piste5(C)(t),k=ez((t-E1.arme-.15)/.2);if(k<=0)return{...a,F:[-56,-35.5,0],P:[66,-25,0]};const b=C(t),o={};for(const n in b)o[n]=Array.isArray(b[n])?b[n].map((v,i)=>lerp(a[n][i],v,k)):lerp(a[n],b[n],k);return o},cam:cam5,dx:t=>-18*(1-ez((t-E1.arme)/.6))};
let fin=null;const init=()=>{SP.p1();CK.vide();fin=null;P5=null;CAM5=null};
const intro=(c,lt)=>{c.setTransform(dpr,0,0,dpr,0,0);c.save();c.globalAlpha=1;DA.plans[4](c,lt/7.5,29.5+lt,lt);c.restore()};
const LONG=DI+FIN,NEW=DI+FIN-T0;
S.raccord={lav:LONG,len:NEW,av(v){if(!G||v<.02)init();AV.e1=null;G.time=v+20;if(v<DI){intro(ctx,I0+v);SP.voile(ctx,'#000',1-cl((DI-v)/.8))}else ENT1.render(ctx,v-DI)},
 ap(v){if(!G||v<.02)init();G.time=v+20;if(v<DI){AV.e1=null;intro(ctx,I0+v);return}AV.e1=E;const t=T0+v-DI;ENT1.render(ctx,t);
  /* le dernier plan de l'intro et son titre s'effacent sur l'entrée, déjà en place */
  const a=1-ez((v-DI)/.28);if(a>0){if(!fin){const x=SP.calque('fin5');const o=ctx;AV.e1=null;intro(x,7.5);fin=x;AV.e1=E}const c=ctx;c.save();c.globalAlpha=a;c.setTransform(1,0,0,1,0,0);c.drawImage(fin.canvas,0,0);c.restore()}}};
const n5=AV.net;AV.net=()=>{n5();AV.e1=null;AV.vcam=AV.val=null;G=null};}
