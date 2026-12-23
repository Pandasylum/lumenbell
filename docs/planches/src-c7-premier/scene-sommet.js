const {cl,ez,lp,rn}=K6,GY=452,S_=1.180;
const veil=(c,x,t,pose,o)=>{c.fillStyle='rgba(8,9,24,.42)';c.beginPath();c.ellipse(x,GY+1,42,5,0,0,7);c.fill();LB.drawWatcher(c,x,GY,pose||'idle',t,{id:'p',lanternCol:'#ffe066',...o})};
const cam=SL.cam,PX=404;
/* la grande cloche sonne sans qu'on la touche : balancement qui naît et s'éteint, un coup à chaque bout de course */
const DC=16,PER=3.200,CO0=[];
const amp=t=>.15*ez((t-1)/3.200)*(1-ez((t-11)/4)),bal=t=>amp(t)*Math.sin((t-1)*Math.PI*2/PER);
for(let k=0;k<8;k++){const q=1+PER*(.25+k*.5);if(amp(q)>.055)CO0.push(q)}
function sonne(c,t0,seul){const t=t0%DC,a=bal(t),e=CO0.map(q=>(t-q)/3.400),der=Math.max(...CO0.filter(q=>q<=t),-9),dt=t-der,coup=dt<1.400&&dt>=0?Math.pow(1-dt/1.400,1.500)*Math.min(1,amp(der)/.12):0;
  /* le battant touche la lèvre à chaque bout de course, rebondit et traverse */const bt=amp(t)>.004?-Math.min(1,amp(t)/.055)*Math.asin(Math.sin((t-1)*Math.PI*2/PER))*2/Math.PI:0;
  const rep=x=>{let r=0;for(const q of CO0){const u=(t-q)/3.400,at=(Math.abs(x-S7.LU[0])-70)/860,d=(u-at)*3.400;if(d>0&&d<1.700)r=Math.max(r,Math.pow(1-d/1.700,1.300))}return r};
  const s=coup*2.600;c.save();if(s>.05){const z=1+s*2.400/540;c.translate(480+Math.sin(t*63)*s*.6,270+Math.cos(t*51)*s*.7);c.scale(z,z);c.translate(-480,-270)}
  SL.decor(c,t0,{ba:a,bt,ondes:e,rep,coup,sc:1,tir:.7*coup});
  if(!seul){PR.premier(c,PX,GY,t0,{anneau:SL.traine(c,t0,PX),ra:.1*ez((t-1.600)/.8)*(1-ez((t-12)/1.500)),a:-.03*coup,vent:.45+.7*amp(t)/.15,tr:.5*coup,tir:.7*coup,rx:-.0});veil(c,150,t0,t>2&&t<12.500?'raise':'idle',{k:ez((t-2)/.6)*(1-ez((t-11.800)/.7))})}
  /* poussière que le coup décroche du joug */{const r=rn(61);for(let i=0;i<46;i++){const q=CO0[i%CO0.length],d=t-q-r()*.25,x=-60+r()*1100,v=60+r()*70;if(d>0&&d<2.600){const y=24+v*d+30*d*d,z=.8+r()*2;if(y<470){c.fillStyle=`rgba(232,222,206,${.7*(1-d/2.600)})`;c.fillRect(x+Math.sin(d*3+i)*5,y,z,z*1.300)}}}}
  SL.avant(c,t0);c.restore()}
/* de temps en temps la bête tire : p période, a instant */const tire=(t,p,a)=>{const u=t%p-a;return ez(u/.35)*(1-ez((u-1.900)/.6))};
const large=(c,t)=>cam(c,lp(.95,1.04,.5-.5*Math.cos(t*Math.PI/13)),lp(540,500,.5-.5*Math.cos(t*Math.PI/13)),lp(230,254,.5-.5*Math.cos(t*Math.PI/13)));
const VUES=[
 {lab:'Le sommet',f(c,t,o){const q=tire(t,9,4);large(c,t);SL.decor(c,t,{tir:q});if(o.p){PR.premier(c,PX,GY,t,{anneau:SL.traine(c,t,PX),tir:q,tr:q});veil(c,150,t)}SL.avant(c,t)}},
 {lab:'La cloche sonne seule',f(c,t,o){cam(c,.95,498,184);sonne(c,t,!o.p)}},
 {lab:'Les huit lignes',f(c,t){cam(c,2.9,785,-46);SL.decor(c,t)}},
 {lab:'Ce que tient la chaîne',f(c,t,o){cam(c,1.95,770,430);const q=tire(t,6,2);SL.decor(c,t,{tir:q});if(o.p)PR.premier(c,PX,GY,t,{anneau:SL.traine(c,t,PX),tir:q,tr:q});SL.avant(c,t,1)}},
 {lab:'La Couronne',f(c,t){cam(c,1.7,250,330);SL.decor(c,t);SL.avant(c,t,1)}},
 {lab:'Le trône et le septième portrait',f(c,t,o){cam(c,1.480,1030,298);SL.decor(c,t);if(o.p){const p=SL.sur();PR.premier(c,p.x,p.y,t,{s:p.s,assis:1,clos:.9,ra:-.42,anneau:SL.traine(c,t,p.x,p.y,p.s),flux:.6})}SL.avant(c,t,1)}}];
return{plans:VUES,init(){PR.init();SL.init({ferme:1})},draw(c,i,t,o){o={p:1,...o};SL.cx=480;c.save();c.beginPath();c.rect(-170,0,1300,540);c.clip();VUES[i].f(c,t,o);c.restore()}};
