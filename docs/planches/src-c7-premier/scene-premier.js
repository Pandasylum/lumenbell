const {cl,ez,lp,lg,T:TT}=K6,GY=452,W=960,AI=170;
const veil=(c,x,t,pose,o)=>{c.fillStyle='rgba(8,9,24,.42)';c.beginPath();c.ellipse(x,GY+1,42,5,0,0,7);c.fill();LB.drawWatcher(c,x,GY,pose||'idle',t,{id:'p',lanternCol:'#ffe066',...o})};
const cam=SL.cam,PX=404;
const S_=1.180,ann=(x,y)=>[(SL.ANN[0]-x)/S_,(SL.ANN[1]-9-(y||GY))/S_];
/* la main qui tremble : elle lui échappe, il la regarde, il resserre le poing */
const trem=u=>({tr:ez(u/.6)*(1-ez((u-2.300)/.5)),ra:-.0+.0*u});
/* repos : souffle, regard, lanterne levée vers le Veilleur, main qui lui échappe */
function repos(t){const u=t%15,lv=ez((u-3)/1.400)*(1-ez((u-6.600)/1.400)),q=u-9.500,tr=q>0?ez(q/.5)*(1-ez((q-2.200)/.4)):0,rg=q>-.2?ez((q-.5)/.5)*(1-ez((q-3)/.7)):0;return{lev:lv,tr,ra:.06*lv-.38*rg,rx:rg*.8,ry:rg*1.400,a:-.03*lv+.03*rg,by:-1.500*lv}}
/* ---------- il se lève ---------- unités du corps, x0 : le siège */
const X0=SL.BA[0]+8,PASN=[[5.500,.62,-8,-74],[6.700,.5,-74,-105]],PASF=[[6.080,.66,-40,-126],[7.180,.55,-126,-166]];
const pied=(L,x,t)=>{let y=0,r=0;for(const [a,d,p,q] of L){const u=(t-a)/d;if(u>=1)x=q;else if(u>0){const k=ez(u);x=lp(p,q,k);y=-13*Math.sin(Math.PI*u);r=-.3*Math.sin(Math.PI*u*1.000)*(1-u)+.12*Math.sin(Math.PI*u)*u}}return[x,y,r]};
const PASO=[7.700,.55,1];
function leve(c,t){const u=t;                                       /* secondes dans la scène */
  const av=ez((u-3.300)/.75)*(1-ez((u-4.350)/.9)),k=ez((u-3.950)/1.350),F=pied(PASF,-40,u),N=pied(PASN,-8,u);
  const moy=(F[0]+N[0])/2+3,X=lp(0,moy,ez((u-3.950)/1.250)),pass=(s,d)=>{const q=(u-s)/d;return q>0&&q<1?Math.sin(Math.PI*q):0},bob=-3*(pass(5.500,.62)+pass(6.080,.66)+pass(6.700,.5)+pass(7.180,.55));
  const ev=ez((u-2.300)/.8),lv=ez((u-8.300)/1.300)*(1-ez((u-12.200)/1.200)),x=X0+X*S_;
  /* le poids passe d'une jambe à l'autre */const ba=.035*(pass(5.500,.62)+pass(6.700,.5))-.03*(pass(6.080,.66)+pass(7.180,.55));
  /* il vient vers nous : chaque botte garde son point du sol et n'avance qu'à son pas */const sol=(a,b)=>lp(SL.BA[1],GY,(ez((u-a[0])/a[1])+ez((u-b[0])/b[1]))/2),yF=sol(PASF[0],PASF[1]),yN=sol(PASN[0],PASN[1]),Y=(yF+yN)/2;
  const pL=[F[0]-X,F[1]+(yF-Y)/S_,F[2]],pP=[N[0]-X,N[1]+(yN-Y)/S_,N[2]];
  PR.premier(c,x,Y,t,{assis:1-k,av,lev:lv,pl:pL,pp:pP,by:bob,a:ba-.03*lv,ra:-.42*(1-ev)-.1*av+.05*lv,clos:.9*(1-ev),rx:0,vent:.45+.5*ez((u-5.400)/.8)*(1-ez((u-8)/1.500)),anneau:ann(x,Y),lant:lp(.45,1,ev),flux:ev,bal:.1*(pass(5.500,.62)-pass(6.080,.66)+pass(6.700,.5)-pass(7.180,.55))});return{lv,ev}}
const D_=15;
const VUES=[
 {lab:'Trois silhouettes',f(c,t,o){c.drawImage(S7.F.ciel,-AI-60,-20,1300+120,540*1.093);c.drawImage(S7.F.n1,-300-Math.sin(t*.05)*40,300,1500,220);c.drawImage(S7.F.n2,-250+Math.sin(t*.05)*50,372,1500,190);c.fillStyle='rgba(240,236,232,.5)';c.fillRect(-AI,0,1300,540);c.fillStyle='#0b0d20';c.fillRect(-AI,GY+4,1300,100);
   [[96,0,1.500],[452,1,1.300],[800,2,1.300]].forEach(([x,i,s])=>SI.draw(c,i,x,GY+5,t+i*1.700,s))}},
 {lab:'Le Premier',f(c,t){SL.decor(c,t);PR.premier(c,PX,GY,t,{anneau:ann(PX),...repos(t)});veil(c,150,t);SL.avant(c,t)}},
 {lab:'Il se lève',d:D_,f(c,t0){const t=t0%D_;SL.decor(c,t0,{sc:ez((t-2.500)/1.500),ba:.011*Math.sin(t0*.8)});leve(c,t);const u=ez(t/3.400),x=lp(-200,150,cl(t/3.600));if(t<3.600)veil(c,x,t,'walk',{vit:350/3.600});else veil(c,150,t);SL.avant(c,t0);const n=Math.max(1-t/.6,(t-D_+.6)/.6);if(n>0){c.fillStyle=`rgba(5,6,18,${Math.min(1,n)})`;c.fillRect(-AI,0,1300,540)}}},
 {lab:'De près',f(c,t){cam(c,2.350,PX-14,262);SL.decor(c,t);PR.premier(c,PX,GY,t,{anneau:ann(PX),...repos(t)});SL.avant(c,t)}},
 {lab:'Sa main lui échappe',f(c,t){const u=t%5;cam(c,3,PX+4,240);SL.decor(c,t);PR.premier(c,PX,GY,t,{anneau:ann(PX),tr:ez((u-.8)/.4)*(1-ez((u-3)/.35)),ra:-.4*ez((u-1.300)/.5)*(1-ez((u-4)/.6)),rx:.8*ez((u-1.300)/.4)*(1-ez((u-4)/.5)),ry:1.400*ez((u-1.300)/.4)*(1-ez((u-4)/.5)),a:.03*ez((u-1.300)/.5)*(1-ez((u-4)/.6))});SL.avant(c,t)}},
 {lab:'Face à Vharos',f(c,t){SL.decor(c,t,{sc:.6});PR.premier(c,470,GY,t,{anneau:ann(470)});VH.doyen(c,230,GY,t,{});veil(c,20,t)}}];
return{plans:VUES,init(){VH.init();PR.init();SL.init({ferme:1})},draw(c,i,t,o){SL.cx=480;c.save();VUES[i].f(c,t,o||{});c.restore()}};
