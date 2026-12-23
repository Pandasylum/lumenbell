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
/* à chaque rage, ce qui casse part en éclats : u secondes depuis le choc */
const CH_={'4-1':(c,u)=>BL.impact(c,u,GY,[[668,300,26,13],[592,136,12,8,'acier'],[815,140,10,7],[382,170,8,8]],[[372,160,-70,-230,-5,0,c=>NO.corne(c,-20,0,-.35,84,8,.3,.42),-.25],[598,108,60,-280,6,0,c=>{c.save();c.scale(.8,.8);K6.piece(c,'M-8 22Q10 4 14 -34Q24 0 16 26Z',.5,{r:'acier',w:3});c.restore()},-1.400],[840,150,60,-90,3,0,c=>NO.corne(c,-30,0,.2,110,3.500,0,.36),.2]]),
 '6-1':(c,u)=>BL.impact(c,u,GY,[[650,92,12,9],[700,150,10,8],[664,350,14,8,'chair'],[840,190,12,7]],[[652,70,90,-260,5,0,c=>{c.save();c.scale(1.300,1.300);NO.corne(c,-6,14,-1.500,62,8,-.2,.36);c.restore()},-1.600],[716,120,130,-200,-4,0,c=>NO.corne(c,-10,20,-1.100,76,14,.18,.38),-1.050],[850,200,80,-120,3,0,c=>NO.corne(c,-30,0,.2,92,3.500,0,.36),.2]]),
 '6-2':(c,u)=>BL.impact(c,u,GY,[[556,96,12,9],[664,250,26,12,'acier'],[352,180,14,7],[738,310,10,7,'chair']],[[552,70,-80,-270,-5,0,c=>{c.save();c.scale(1.300,1.300);NO.corne(c,4,14,-1.700,66,8,.2,.42);c.restore()},-1.600],[655,250,80,-150,2.200,0,c=>{c.save();c.scale(1.100,1.100);c.drawImage(VH.Q.cdB,-105,-62,150,140);c.restore()},-1.500],[330,190,-60,-140,-3,0,c=>NO.corne(c,20,0,2.900,90,3.500,0,.32),2.900]])};
const coup=u=>u>=0&&u<1.200?Math.exp(-u*4.500):0;
const VUES=[
 {lab:'1 · Le Doyen',f(c,t,b){VH.doyen(c,620,GY,t,{bl:b});veil(c,300,t)},z:[610,325,2.500]},
 {lab:'2 · Le Roi Spectral',f(c,t,b){VH.roi(c,650,GY,t,{ouv:0,bl:b});veil(c,270,t)},z:[640,220,2.100]},
 {lab:'3 · L’armure ouverte',f(c,t,b){VH.roi(c,650,GY,t,{ouv:1,bl:b});veil(c,250,t)},z:[620,210,1.900]},
 {lab:'Il ouvre son armure',f(c,t,b){VH.ouvre(c,650,GY,t,cyc(t),{bl:b});veil(c,250,t)},z:[620,210,1.900]},
 {lab:'4 · En selle',bl:['Intact','Après la rage'],f(c,t,b,u){const k=coup(u);NO.draw(c,560+22*k,GY,t,{s:.92,bl:b,...(u>=0&&u<1.500?{g:.45+.55*Math.sin(Math.PI*K6.cl(u/1.500))}:0),...MO.enSelle(t,b)});veil(c,110,t)},z:[560,190,1.900]},
 {lab:'5 · À terre',bl:['Les blessures de la rage en selle restent'],f(c,t,b){NO.draw(c,882,GY-4,t,{s:.85,bl:1,pose:'sol',...MO.aTerre(t)});veil(c,120,t)},z:[450,300,2.100]},
 {lab:'6 · Le Colosse',bl:['Au début','Après la rage 1','Après la rage 2 (Difficile)'],f(c,t,b,u){MO.monstre(c,620+16*coup(u),GY,t,{bl:b,...(u>=0&&u<2?{cri:Math.sin(Math.PI*K6.cl(u/2))}:0)});veil(c,220,t)},z:[610,200,1.800]},
 {lab:'Tout tombe',bl:[],f(c,t){VH.agenoux(c,620,GY,t);veil(c,300,t)},z:[590,370,2.500]}];
return{plans:VUES,init(){F.fond=fond();VH.init();NO.init();MO.init()},draw(c,i,t,o){o=o||{};const v=VUES[i];c.save();if(o.pres){const z=v.z;c.translate(480,270);c.scale(z[2],z[2]);c.translate(-z[0],-z[1])}const u=o.u==null?-1:o.u,ch=CH_[i+'-'+(+o.bl||0)],k=ch?coup(u):0;if(k){c.translate(Math.sin(u*70)*9*k,Math.cos(u*57)*6*k)}c.drawImage(F.fond,-AI,0,W+2*AI,H);v.f(c,t,o.bl,ch?u:-1);if(ch&&u>=0)ch(c,u);c.restore()}};
