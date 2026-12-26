/* ---------- le dernier plan du Chapitre IV, repris là où il s'arrêtait : la tour V dans la neige grise (chapters/ch4-frostbound, films ; même cadre) ----------
   NEIGE.dessine(c, lt, K, lueur) : lt instant du plan du Chapitre IV, K cadrage, lueur la fenêtre. */
const NEIGE=(()=>{const {TAU,cl,lp,rn,lg,poly,lisse,css,ramp}=K4,E=170,{piece,Q}=CINE5,TW=[560,368],LOIN=[.5,14],COMBLE=[.3,2.4];
const R={cendre:['#101118','#25262f','#454550','#6f6e78','#a3a2a8','#d5d6d8','#f2f3f1'],suie:['#0b0a0d','#1a171b','#322b2e','#544a4a','#82746e','#b5a89e']},T=(r,v,a)=>css(ramp(R[r],v),a==null?1:a);
const avancee=(t,a,d)=>cl((t-a)/d),es=u=>{u=cl(u);return u*u*(3-2*u)};
const {neige5,ciel5,sol5}=LB.vol.plaine5(TW,E);
const CE=(v,a)=>css(ramp(R.cendre,v),a==null?1:a),SU=(v,a)=>css(ramp(R.suie,v),a==null?1:a);
/* le village à son pied, vu de la route : les maisons du plan suivant */const village=(c,tx,tby)=>{for(const [x,y,w,h,k,d,p,st,t,grange] of [[-58,2,26,18,31,8,1,{ch:.3,c:.7}],[-92,5,30,21,33,10,0,{ch:0,c:.9}],[36,2,18,14,31,-6,1,{ch:.3,c:.6,f:[.3]}],[-132,10,38,27,41,13,0,{f:[.7],ch:.62,cb:.44,c:.72}],[66,8,46,22,37,-14,0,{ch:0,c:.8,f:[]},1.02,1],[134,15,34,31,43,-12,1,{ch:.72,cb:.5,c:.8,f:[.3]},.74],[-184,17,50,36,45,17,1,{f:[.16,.42],ch:.36,c:.86}]])X5.maison(c,tx+x,tby+y,w,h,k,.34,{d,p,st,grange,t:t||.62});};
/* cendre : écailles sombres et claires, un tracé par ton */
function cendre(c,t,n){for(let j=0;j<3;j++){const r=rn(13+j);c.fillStyle=[SU(.14,.9),SU(.5,.8),CE(.95,.75)][j];c.beginPath();for(let i=0;i<n;i++){const s=.8+r()*1.5,x0=r()*1300,y=(r()*560+t*(9+r()*15)*s)%560-10,x=-E+((x0+Math.sin(t*.9+i)*20*s+t*14*s)%1300+1300)%1300,a=t*(1+r()*2)+i,q=Math.cos(a)*2.9*s,w=Math.sin(a)*2.9*s,f=.35+.65*Math.abs(Math.sin(a*1.3));c.moveTo(x-q,y-w);c.lineTo(x-w*.5*f,y+q*.5*f);c.lineTo(x+q*.9,y+w*.9);c.lineTo(x+w*.42*f,y-q*.42*f)}c.fill()}}
/* flocons : trois grosseurs, un remplissage chacune */
const FL=(()=>{const r=rn(77);return Array.from({length:LB.lowMem?90:150},()=>[r()*1300,r()*560,r(),r()*6.28,14+r()*22])})();
function neigeAir(c,t,cam,a,x0,w){x0=x0==null?-E:x0;w=w||960+2*E;for(let j=0;j<3;j++){c.fillStyle=['rgba(180,216,230,.55)','rgba(226,244,244,.8)','rgba(250,255,248,.95)'][j];c.beginPath();for(let i=j;i<FL.length;i+=3){const f=FL[i],z=.35+j*.38+f[2]*.2,y=((f[1]+t*f[4]*z*1.4)%560)-10,x=x0+((((f[0]+Math.sin(t*.7+f[3])*14*z-cam*z-t*12*z)%w)+w)%w),r=.7+z*1.25;c.moveTo(x+r,y);c.ellipse(x,y,r,r*.86,0,0,TAU)}c.fill()}}
function dessine(c,t,lt,K,lueur){const [tx,tby]=TW;c.save();CINE5.cadrer(c,K,lt);c.drawImage(Q.ciel4,-E,0,1300,430);
  /* la tour V, la même qu'au plan suivant ; sa lumière tremble dans la brume */const fl=cl(lueur+.05*Math.sin(t*11)*Math.sin(t*7)),dans=f=>{c.save();c.translate(tx,tby+LOIN[1]);c.scale(LOIN[0],LOIN[0]);f();c.restore()};
  dans(()=>{TOUR5.derriere(c,.8*fl,0,t);TOUR5.pose(c)});dans(()=>TOUR5.devant(c,fl,0));
  c.drawImage(Q.sol4,-E,290,1300,270);
  /* la cendre comble les pas, les plus proches d'abord */
  for(const [ph,dx] of [[0,0],[.4,34]])for(let k=0;k<13;k++){const u=(k+ph)/13,q=Math.pow(u,1.5),x=lp(tx-30,250,u)+dx*u+(k%2?6:-6)*lp(.4,1.4,u)-40*Math.sin(u*3),y=lp(tby+34,532,q),z=lp(.4,1.5,u),g=es(avancee(lt,COMBLE[0]+(1-u)*COMBLE[1],1.7));if(g<=.01)continue;c.fillStyle=neige5(.62+.2*u,.92*g);for(const e of [1.25,1,.72]){c.globalAlpha=.45;c.beginPath();c.ellipse(x,y+.4*z,8.4*z*e*(.5+.5*g),3.4*z*e*(.5+.5*g),-.12,0,TAU);c.fill()}c.globalAlpha=1}
  /* d'abord la neige seule ; la cendre s'y mêle, et l'emporte */
  c.save();c.globalAlpha=.25+.75*avancee(lt,.2,1.6);cendre(c,t,14);c.globalAlpha=avancee(lt,1.2,3);if(lt>1.2)cendre(c,t*1.15+40,30);c.restore();c.restore();c.save();c.globalAlpha=1-.65*avancee(lt,1,5);neigeAir(c,t*.6,0);c.restore();CINE5.vignette(c)}
piece('ciel4',()=>ciel5(1.2));piece('sol4',()=>sol5(1.9,village));
return{dessine,pieces:['ciel4','sol4','x5t','x5l','vig']}})();
