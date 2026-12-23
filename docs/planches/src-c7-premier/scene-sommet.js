const {cl,ez,lp,rn}=K6,GY=452,AI=170,S_=1.180;
const veil=(c,x,t,pose,o)=>{c.fillStyle='rgba(8,9,24,.42)';c.beginPath();c.ellipse(x,GY+1,42,5,0,0,7);c.fill();LB.drawWatcher(c,x,GY,pose||'idle',t,{id:'p',lanternCol:'#ffe066',...o})};
const cam=(c,z,x,y)=>{c.translate(480,270);c.scale(z,z);c.translate(-x,-y)},ann=x=>[(S7.ANN[0]-x)/S_,(S7.ANN[1]-10-GY)/S_];
/* la grande cloche sonne sans qu'on la touche : balancement qui naît et s'éteint, un coup à chaque bout de course */
const DC=16,PER=3.200,CO0=[];
const amp=t=>.15*ez((t-1)/3.200)*(1-ez((t-11)/4)),bal=t=>amp(t)*Math.sin((t-1)*Math.PI*2/PER);
for(let k=0;k<8;k++){const q=1+PER*(.25+k*.5);if(amp(q)>.055)CO0.push(q)}
function sonne(c,t0,seul){const t=t0%DC,a=bal(t),e=CO0.map(q=>(t-q)/3.400),der=Math.max(...CO0.filter(q=>q<=t),-9),dt=t-der,coup=dt<1.400&&dt>=0?Math.pow(1-dt/1.400,1.500)*Math.min(1,amp(der)/.12):0;
  /* le battant touche la lèvre à chaque bout de course, rebondit et traverse */const bt=amp(t)>.004?-Math.min(1,amp(t)/.055)*Math.asin(Math.sin((t-1)*Math.PI*2/PER))*2/Math.PI:0;
  const rep=x=>{let r=0;for(const q of CO0){const u=(t-q)/3.400,at=(Math.abs(x-S7.CX)-70)/860,d=(u-at)*3.400;if(d>0&&d<1.700)r=Math.max(r,Math.pow(1-d/1.700,1.300))}return r};
  const s=coup*2.600;c.save();if(s>.05){const z=1+s*2.400/540;c.translate(480+Math.sin(t*63)*s*.6,270+Math.cos(t*51)*s*.7);c.scale(z,z);c.translate(-480,-270)}
  S7.decor(c,t0,{ba:a,bt,ondes:e,rep,coup,sc:1});
  if(!seul){PR.premier(c,664,GY,t0,{anneau:ann(664),ra:.1*ez((t-1.600)/.8)*(1-ez((t-12)/1.500)),a:-.03*coup,vent:.45+.7*amp(t)/.15,tr:.5*coup,rx:-.0});veil(c,240,t0,t>2&&t<12.500?'raise':'idle',{k:ez((t-2)/.6)*(1-ez((t-11.800)/.7))})}
  /* poussière que le coup décroche du joug */{const r=rn(61);for(let i=0;i<46;i++){const q=CO0[i%CO0.length],d=t-q-r()*.25,x=110+r()*640,v=60+r()*70;if(d>0&&d<2.600){const y=24+v*d+30*d*d,z=.8+r()*2;if(y<470){c.fillStyle=`rgba(232,222,206,${.7*(1-d/2.600)})`;c.fillRect(x+Math.sin(d*3+i)*5,y,z,z*1.300)}}}}
  S7.avant(c,t0);c.restore()}
const VUES=[
 {lab:'Le sommet',f(c,t,o){S7.decor(c,t);if(o.p){PR.premier(c,664,GY,t,{anneau:ann(664)});veil(c,240,t)}S7.avant(c,t)}},
 {lab:'La cloche sonne seule',f(c,t,o){sonne(c,t,!o.p)}},
 {lab:'Les huit lignes',f(c,t){cam(c,2.700,S7.CX,132);S7.decor(c,t)}},
 {lab:'Le puits fermé',f(c,t){cam(c,2.600,434,434);S7.decor(c,t);S7.avant(c,t)}},
 {lab:'La Couronne',f(c,t){cam(c,2.350,90,320);S7.decor(c,t);S7.avant(c,t)}},
 {lab:'Le septième portrait',f(c,t,o){cam(c,2.250,862,268);S7.decor(c,t);if(o.p)PR.premier(c,820,GY,t,{assis:1,clos:.9,ra:-.42,anneau:ann(820),flux:.6});S7.avant(c,t)}}];
return{plans:VUES,init(){PR.init();S7.init()},draw(c,i,t,o){o={p:1,...o};c.save();VUES[i].f(c,t,o);c.restore()}};
