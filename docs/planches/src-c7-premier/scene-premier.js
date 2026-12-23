const {cl,ez,lp,lg,T:TT}=K6,GY=452,W=960,AI=170;
const veil=(c,x,t,pose,o)=>{c.fillStyle='rgba(8,9,24,.42)';c.beginPath();c.ellipse(x,GY+1,42,5,0,0,7);c.fill();LB.drawWatcher(c,x,GY,pose||'idle',t,{id:'p',lanternCol:'#ffe066',...o})};
const cam=SL.cam,PX=404;
const S_=1.180;
/* la main qui tremble : elle lui échappe, il la regarde, il resserre le poing */
const trem=u=>({tr:ez(u/.6)*(1-ez((u-2.300)/.5)),ra:-.0+.0*u});
/* repos : souffle, regard, lanterne levée vers le Veilleur, main qui lui échappe */
function repos(t){const u=t%15,lv=ez((u-3)/1.400)*(1-ez((u-6.600)/1.400)),q=u-9.500,tr=q>0?ez(q/.5)*(1-ez((q-2.200)/.4)):0,rg=q>-.2?ez((q-.5)/.5)*(1-ez((q-3)/.7)):0;return{lev:lv,tr,tir:tr,ra:.06*lv-.38*rg,rx:rg*.8,ry:rg*1.400,a:-.03*lv+.03*rg,by:-1.500*lv}}
/* ---------- il se lève ---------- du fond de l'alcôve à sa place, en vraie perspective : il descend les marches et vient vers nous. p : 0 au trône, 1 à sa place */
const DEP=5.200,CAD=.46,DUR=.57,NPAS=17,PAS_=Array.from({length:NPAS},(_,i)=>Math.min(1,(i+1)/(NPAS-1))),/* il passe derrière le collier de la dalle, puis vient vers nous */zp=p=>lp(SL.W0[1],SL.W1[1],Math.pow(p,2.4)),lieu=p=>SL.pose(lp(SL.W0[0],SL.W1[0],p),p<.04?28:p<.1?14:0,zp(p));
/* une botte : elle quitte un point du sol, se pose sur le suivant. of : écart au milieu du corps, du siège à la marche */
const botte=(g,u,o0,o1)=>{let a=0,k=0,b=0;for(let i=g;i<NPAS;i+=2){const q=(u-DEP-i*CAD)/DUR;if(q>=1){a=PAS_[i];continue}if(q>0){b=PAS_[i];k=q}break}const A=lieu(a),fa=a>0?o1:o0;if(k<=0)return{x:A.x+fa*A.s,y:A.y,h:0,r:0,p:a};
  const Z=lieu(b),e=ez(k),h=Math.sin(Math.PI*k);return{x:lp(A.x+fa*A.s,Z.x+o1*Z.s,e),y:lp(A.y,Z.y,e),h:-12*h,r:-.26*h*(1-k)+.12*h*k,p:lp(a,b,e)}};
function leve(c,t){const u=t,av=ez((u-3.300)/.75)*(1-ez((u-4.350)/.9)),k=ez((u-3.950)/1.350),N=botte(0,u,-8,27),F=botte(1,u,-40,-34),p=(N.p+F.p)/2,
  /* le corps suit la moyenne des deux bottes, l'échelle suit la profondeur */P=SL.pose(lp(SL.W0[0],SL.W1[0],p),0,zp(p)),s=P.s,x=(N.x+F.x)/2-lp(-24,-3.5,k)*s,Y=(N.y+F.y)/2,
  im=(u-DEP)/CAD,mar=ez((u-DEP)/.4)*(1-ez((u-DEP-(NPAS-.7)*CAD)/.5)),ph=Math.sin(Math.PI*im),ev=ez((u-2.300)/.8),lv=ez((u-13.900)/1.300)*(1-ez((u-18.200)/1.200));
  PR.premier(c,x,Y,t,{s,assis:1-k,av,lev:lv,pl:[(F.x-x)/s,(F.y-Y)/s+F.h,F.r],pp:[(N.x-x)/s,(N.y-Y)/s+N.h,N.r],by:-2.600*mar*Math.abs(ph),a:.03*mar*ph-.03*lv,ra:-.42*(1-ev)-.1*av+.05*lv,clos:.9*(1-ev),rx:0,vent:.45+.45*mar,anneau:SL.traine(c,t,x,Y,s,ev),lant:lp(.45,1,ev),flux:ev,bal:.1*mar*ph})}
const D_=21;
const VUES=[
 {lab:'Trois silhouettes',f(c,t,o){c.drawImage(S7.F.ciel,-AI-60,-20,1300+120,540*1.093);c.drawImage(S7.F.n1,-300-Math.sin(t*.05)*40,260,1500,260);c.drawImage(S7.F.n2,-250+Math.sin(t*.05)*50,332,1500,230);c.fillStyle='rgba(240,236,232,.5)';c.fillRect(-AI,0,1300,540);c.fillStyle='#0b0d20';c.fillRect(-AI,GY+4,1300,100);
   [[96,0,1.500],[452,1,1.300],[800,2,1.300]].forEach(([x,i,s])=>SI.draw(c,i,x,GY+5,t+i*1.700,s))}},
 {lab:'Le Premier',f(c,t){SL.cam(c,1,515,270);const q=repos(t);SL.decor(c,t,q);PR.premier(c,PX,GY,t,{anneau:SL.traine(c,t,PX),...q});veil(c,150,t);SL.avant(c,t)}},
 {lab:'Il se lève',d:D_,f(c,t0){const t=t0%D_;SL.cam(c,1,515,270);SL.decor(c,t0,{sc:ez((t-2.500)/1.500),ba:.011*Math.sin(t0*.8)});leve(c,t);const u=ez(t/3.400),x=lp(-200,150,cl(t/3.600));if(t<3.600)veil(c,x,t,'walk',{vit:350/3.600});else veil(c,150,t);SL.avant(c,t0);const n=Math.max(1-t/.6,(t-D_+.6)/.6);if(n>0){c.fillStyle=`rgba(5,6,18,${Math.min(1,n)})`;c.fillRect(-AI,0,1300,540)}}},
 {lab:'De près',f(c,t){cam(c,2.350,PX-14,262);const q=repos(t);SL.decor(c,t,q);PR.premier(c,PX,GY,t,{anneau:SL.traine(c,t,PX),...q});SL.avant(c,t)}},
 {lab:'Sa main lui échappe',f(c,t){const u=t%5;const tr=ez((u-.8)/.4)*(1-ez((u-3)/.35));cam(c,3,PX+4,240);SL.decor(c,t,{tir:tr});PR.premier(c,PX,GY,t,{anneau:SL.traine(c,t,PX),tr,tir:tr,ra:-.4*ez((u-1.300)/.5)*(1-ez((u-4)/.6)),rx:.8*ez((u-1.300)/.4)*(1-ez((u-4)/.5)),ry:1.400*ez((u-1.300)/.4)*(1-ez((u-4)/.5)),a:.03*ez((u-1.300)/.5)*(1-ez((u-4)/.6))});SL.avant(c,t)}},
 {lab:'Face à Vharos',f(c,t){SL.cam(c,1,515,270);SL.decor(c,t,{sc:.6});PR.premier(c,470,GY,t,{anneau:SL.traine(c,t,470)});VH.doyen(c,230,GY,t,{});veil(c,20,t)}}];
return{plans:VUES,init(){VH.init();PR.init();SL.init({ferme:1})},draw(c,i,t,o){SL.cx=480;c.save();VUES[i].f(c,t,o||{});c.restore()}};
