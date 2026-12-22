/* planche des personnages : un décor d'essai (cave de la tour), les trois boss, puis côte à côte */
const W=960,H=540,GY=452,AI=170;const F={};
const fond=()=>LB.cacheLayer(W+2*AI,H,c=>{const {T,lg,piece,depot,B,poly,rn,lp}=K5;c.translate(AI,0);c.fillStyle=lg(c,0,0,0,H,[[0,T('pierre',.14)],[1,T('pierre',.3)]]);c.fillRect(-AI,0,1300,H);
  K4.R.pc5=K5.R.pierre;K4.rangs(c,null,[-AI,-10,1300,400],34,74,(x,y)=>.2+.46*Math.pow(Math.max(0,1-Math.hypot((x-530)/560,(y-150)/330)),1.2),7,{r:'pc5',bruit:.09,touche:.07});
  /* arcs de la cave, dans l'ombre */for(const x of [-110,230,818]){piece(c,`M${x-30} 395L${x-26} 170L${x+26} 170L${x+30} 395Z`,[x-30,170,60,225],.36,{r:'pierre',w:7});piece(c,`M${x-38} 172L${x-44} 150L${x+44} 150L${x+38} 172Z`,[x-44,150,88,22],.5,{r:'pierre',w:3})}
  for(const [a,b] of [[-110,230],[230,818]]){c.strokeStyle=T('pierre',.08);c.lineWidth=44;const q=()=>{c.beginPath();c.moveTo(a,150);c.quadraticCurveTo((a+b)/2,150-(b-a)*.62,b,150);c.stroke()};q();c.lineWidth=36;c.strokeStyle=T('pierre',.3);q();c.save();c.translate(0,17);c.lineWidth=2;c.strokeStyle=T('pierre',.8,.7);q();c.restore()}
  /* soupirail en ogive : jour gris, seule source froide */{const s=new Path2D('M478 132V74Q480 34 524 14Q568 34 570 74V132Z');c.save();c.lineJoin='round';c.strokeStyle=T('pierre',.05);c.lineWidth=26;c.stroke(s);c.strokeStyle=T('pierre',.52);c.lineWidth=19;c.stroke(s);c.strokeStyle=T('pierre',.95);c.lineWidth=3;c.stroke(s);c.restore();c.save();c.clip(s);c.fillStyle=lg(c,0,10,0,135,[[0,'#cfd4d8'],[.6,'#b3b7ba'],[1,'#8f9295']]);c.fillRect(470,0,110,140);B(c,null,[470,10,110,120],22,'rgba(245,243,238,.35)',5,-.3,50,9);for(const x of [500,524,548]){c.fillStyle=T('fer',.1);c.fillRect(x-3,0,6,140);c.fillStyle=T('fer',.7);c.fillRect(x-3,0,1.5,140)}c.fillStyle=T('fer',.1);c.fillRect(470,68,110,5);c.restore();depot(c,466,584,138,13,4)}
  c.fillStyle=lg(c,0,130,0,GY,[[0,'rgba(214,220,224,.2)'],[1,'rgba(214,220,224,.03)']]);c.beginPath();c.moveTo(480,132);c.lineTo(570,132);c.lineTo(800,GY);c.lineTo(330,GY);c.fill();
  /* la grande chaîne pend au mur, ouverte */K5.chaine(c,[[880,168],[884,220],[872,280],[886,330]],9,13,.5);
  /* sol : dalles et cendre */
  c.fillStyle=T('pierre',.1);c.fillRect(-AI,388,1300,160);const r=rn(5);let y=390;for(let j=0;y<H;j++){const h=20+j*13;let x=-AI-r()*90;while(x<W+AI){const w=(90+r()*70)*(1+j*.24),k=Math.max(0,1-Math.abs(x+w/2-570)/560),v=.3+.32*k+(r()-.5)*.08;poly(c,[[x+2,y+1.5],[x+w-2,y+1.5],[x+w-2+(x+w/2-480)*.03,y+h-2],[x+2+(x+w/2-480)*.03,y+h-2]],T('pierre',v));c.fillStyle=T('pierre',v+.26,.75);c.fillRect(x+3,y+1.5,w-6,1.5);x+=w}y+=h}
  B(c,null,[-AI,392,1300,150],120,T('cendre',.7,.12),9,-.03,70,5);depot(c,-AI,150,398,18,11);depot(c,700,W+AI,398,22,13);depot(c,-AI,60,532,30,15);depot(c,850,W+AI,534,34,17)},{jet:true,k:Math.min(LB.dpr,1.5)});
function chute(c,t){for(let j=0;j<3;j++){const r=K5.rn(13+j);c.fillStyle=K5.T('cendre',[.3,.6,.9][j],.75);c.beginPath();for(let i=0;i<26;i++){const s=.8+r()*1.5,x0=r()*1300,y=(r()*560+t*(9+r()*13)*s)%560-10,x=-AI+((x0+Math.sin(t*.8+i)*16*s+t*7*s)%1300+1300)%1300,a=t*(1+r()*1.5)+i,q=Math.cos(a)*2.6*s,w=Math.sin(a)*2.6*s;c.moveTo(x-q,y-w);c.lineTo(x-w*.4,y+q*.4);c.lineTo(x+q*.9,y+w*.9);c.lineTo(x+w*.4,y-q*.4)}c.fill()}}
const veil=(c,x,t)=>LB.drawWatcher(c,x,GY,'idle',t,{id:'p',lanternCol:'#ffe066'});
const VUES=[
 {lab:'L’Argenté',f(c,t){AG.draw(c,640,GY,t,{s:1.15});veil(c,300,t)}},
 {lab:'Le Désenchaîné',f(c,t){DZ.draw(c,650,GY,t,{});veil(c,270,t)}},
 {lab:'Cendre-Argent',f(c,t){CA.draw(c,650,GY,t);veil(c,250,t)}},
 {lab:'Les deux, côte à côte',f(c,t){DZ.draw(c,715,GY,t,{});AG.draw(c,455,GY,t,{s:1.15});veil(c,150,t)}},
 {lab:'L’Argenté, de près',z:[620,300,2.5],f(c,t){AG.draw(c,640,GY,t,{s:1.15})}},
 {lab:'Le Désenchaîné, de près',z:[640,190,1.75],f(c,t){DZ.draw(c,650,GY,t,{})}},
 {lab:'Cendre-Argent, de près',z:[650,190,1.55],f(c,t){CA.draw(c,650,GY,t)}}];
return{plans:VUES.map(v=>({lab:v.lab})),init(){F.fond=fond();DZ.init();AG.init();if(typeof CA!=='undefined')CA.init()},draw(c,i,t){const v=VUES[i];c.save();if(v.z){c.translate(480,270);c.scale(v.z[2],v.z[2]);c.translate(-v.z[0],-v.z[1])}c.drawImage(F.fond,-AI,0,W+2*AI,H);v.f(c,t);chute(c,t);c.restore()}};
