/* planche des boss du C6 : décor d'essai (le rempart, la nuit violette), un plan par stade */
const W=960,H=540,GY=452,AI=170,F={};
const fond=()=>LB.cacheLayer(W+2*AI,H,c=>{const {T,lg,rn,B,poly}=K6;c.translate(AI,0);c.fillStyle=lg(c,0,0,0,400,[[0,'#17122b'],[.5,'#3a2c5c'],[1,'#8a6f9e']]);c.fillRect(-AI,0,1300,H);
  K4.R.pc6=K6.R.pierre;LB.da.stars(c,0,70,220,5,.5);
  LB.vol.crete(c,-AI,W+AI,330,60,17,['#2a2244','#3c3158','#54466f','#6f5f88','#9583a4'],520,H);LB.vol.crete(c,-AI,W+AI,380,34,23,['#1d1834','#2b2446','#3e345a','#574a72','#7c6c92'],520,H);
  /* parapet */K4.rangs(c,null,[-AI,356,1300,50],24,52,(x)=>.3+.16*Math.max(0,1-Math.abs(x-520)/600),7,{r:'pc6',bruit:.09});for(let i=0;i<12;i++){const x=-150+i*112;K4.rangs(c,null,[x,318,62,40],20,34,()=>.34,11+i,{r:'pc6',bruit:.09});c.fillStyle=T('pierre',.72);c.fillRect(x-3,315,68,4)}
  c.fillStyle=T('pierre',.12);c.fillRect(-AI,404,1300,140);const r=rn(5);let y=405;for(let j=0;y<H;j++){const h=18+j*13;let x=-AI-r()*90;while(x<W+AI){const w=(90+r()*70)*(1+j*.24),v=.34+.2*Math.max(0,1-Math.abs(x+w/2-540)/560)+(r()-.5)*.08;poly(c,[[x+2,y+1.5],[x+w-2,y+1.5],[x+w-2+(x+w/2-480)*.03,y+h-2],[x+2+(x+w/2-480)*.03,y+h-2]],T('pierre',v));c.fillStyle=T('pierre',v+.26,.7);c.fillRect(x+3,y+1.5,w-6,1.5);x+=w}y+=h}
  B(c,null,[-AI,405,1300,140],120,T('pierre',.9,.1),9,-.03,70,5)},{jet:true,k:Math.min(LB.dpr,1.5)});
const veil=(c,x,t)=>LB.drawWatcher(c,x,GY,'idle',t,{id:'p',lanternCol:'#ffe066'});
const cyc=t=>{const u=t%10;return u<1.5?0:u<6?(u-1.5)/4.500:u<8.800?1:u<9.400?.0001+1-(u-8.800)/.6:0};
const VUES=[
 {lab:'1 · Le Doyen',f(c,t,b){VH.doyen(c,620,GY,t,{bl:b});veil(c,300,t)},z:[610,325,2.500]},
 {lab:'2 · Le Roi Spectral',f(c,t,b){VH.roi(c,650,GY,t,{ouv:0,bl:b});veil(c,270,t)},z:[640,220,2.100]},
 {lab:'3 · L’armure ouverte',f(c,t,b){VH.roi(c,650,GY,t,{ouv:1,bl:b});veil(c,250,t)},z:[620,210,1.900]},
 {lab:'Il ouvre son armure',f(c,t,b){VH.ouvre(c,650,GY,t,cyc(t),{bl:b});veil(c,250,t)},z:[620,210,1.900]},
 {lab:'4 · En selle',bl:['Intact','Après la rage'],f(c,t,b){NO.draw(c,560,GY,t,{s:.92,bl:b,...MO.enSelle(t,b)});veil(c,110,t)},z:[560,190,1.900]},
 {lab:'5 · À terre',bl:['Les blessures de la rage en selle restent'],f(c,t,b){NO.draw(c,882,GY-4,t,{s:.85,bl:1,pose:'sol',...MO.aTerre(t)});veil(c,120,t)},z:[450,300,2.100]},
 {lab:'6 · Le Colosse',bl:['Au début','Après la rage 1','Après la rage 2 (Difficile)'],f(c,t,b){MO.monstre(c,620,GY,t,{bl:b});veil(c,220,t)},z:[610,200,1.800]},
 {lab:'Tout tombe',bl:[],f(c,t){VH.agenoux(c,620,GY,t);veil(c,300,t)},z:[590,370,2.500]}];
return{plans:VUES,init(){F.fond=fond();VH.init();NO.init();MO.init()},draw(c,i,t,o){o=o||{};const v=VUES[i];c.save();if(o.pres){const z=v.z;c.translate(480,270);c.scale(z[2],z[2]);c.translate(-z[0],-z[1])}c.drawImage(F.fond,-AI,0,W+2*AI,H);v.f(c,t,o.bl);c.restore()}};
