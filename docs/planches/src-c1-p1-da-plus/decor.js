/* ===== PLANCHE « La lune éclaire le pont » : décor (dans la portée de BRD, src/js/22-p1-decor.js) ===== */
const LU=[618,176,158];                                            /* lune : elle passe derrière la tête du Colosse */
const RANGS=[FY,383,392,403,417,433,NY];
/* dalles du tablier (mêmes joints que le pont actuel) : cb(quad, centre x, centre y, rangée) */
function dalles(cb){for(let j=0;j<RANGS.length-1;j++){const y0=RANGS[j],y1=RANGS[j+1],pas=58+j*9;
  for(let x=-((j*37)%pas)-pas*Math.ceil(3-XL*2.4/pas);x<XR+pas*Math.ceil(3-XL*2.4/pas);x+=pas){const a=fx(x,y0),b=fx(x+pas,y0),d=fx(x+pas,y1),e=fx(x,y1),m=(a+b+d+e)/4;
    if(m<XL-60||m>XR+60)continue;cb([[a+1,y0+1],[b-1,y0+1],[d-1.5,y1-1],[e+1.5,y1-1]],m,(y0+y1)/2,j)}}}
/* nuage à la gouache : une seule masse mate ; la même forme décalée à l'opposé de la lune laisse un bord clair, puis un ventre sombre. Trois aplats, bords francs */
function cumulus(c,x,y,w,h,seed,col,lit,sh,L){const r=rnd(seed),n=Math.round(4+w/62),S=new Path2D();
  for(let i=0;i<n;i++){const u=(i+.5)/n,e=Math.pow(Math.sin(u*Math.PI),.8),q=h*(.16+.4*e*(.55+r()*.7)),a=x+(u-.5)*w,b=y-q*.35;S.moveTo(a+q*2,b);S.ellipse(a,b,q*(1.5+r()*.7),q,0,0,TAU)}
  const l=Math.hypot(L[0]-x,L[1]-y)||1,ux=(L[0]-x)/l*.35,uy=Math.min(-.55,(L[1]-y)/l),k=h*.1;
  c.save();c.beginPath();c.rect(x-w,y-h*2,w*2,h*2);c.clip();c.clip(S);c.fillStyle=lit;c.fillRect(x-w,y-h*2,w*2,h*2);
  c.save();c.translate(-ux*k,-uy*k);c.fillStyle=col;c.fill(S);c.restore();c.save();c.translate(-ux*k*3,-uy*k*3.6);c.fillStyle=sh;c.fill(S);c.restore();
  B(c,null,[x-w*.5,y-h*.5,w,h*.45],Math.round(w/16),sh,seed+5,.02,w*.12,h*.05);c.restore()}
/* crête du jeu, éclairée : la même ligne décalée laisse un versant clair du côté de la lune, puis un versant d'ombre */
function cretes(c,base,amp,seed,cols,k){const [lit,mid,sh]=cols,p=ridge(c,base,amp,seed,lit,0);c.save();c.clip(p);
  c.save();c.translate(-amp*.62,amp*.2);c.fillStyle=mid;c.fill(p);c.restore();c.save();c.translate(-amp*1.7,amp*.75);c.fillStyle=sh;c.fill(p);c.restore();
  B(c,null,[XL,base-amp,XW,amp*3],46,'rgba(255,206,180,'+.09*k+')',seed*3,.5,amp*1.5,3);B(c,null,[XL,base-amp*.4,XW,amp*3.4],46,'rgba(20,10,40,'+.13*k+')',seed*5,.45,amp*1.8,5);
  c.strokeStyle='rgba(255,220,192,'+.55*k+')';c.lineWidth=2;c.stroke(p);c.restore()}
const TOUR=(()=>{const q=new Path2D();q.addPath(spirePath(112,112,27),new DOMMatrix([1,0,0,1,0,DY]));return q})();
/* banc posé dans le ciel : même nuage, base fondue dans la brume */
function banc(c,x,y,w,h,...a){const L=a[a.length-1],e=LB.cacheLayer(w*1.5,h*2.4,q=>{cumulus(q,w*.75,h*1.8,w,h,...a.slice(0,-1),[L[0]-x+w*.75,L[1]-y+h*1.8]);q.globalCompositeOperation='destination-out';q.fillStyle=lg(q,0,h*1.42,0,h*1.8,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);q.fillRect(0,h*1.42,w*1.5,h)});c.drawImage(e,x-w*.75,y-h*1.8,w*1.5,h*2.4)}
let far2=null,bri2=null,vig2=null,sol=null,cl2=null;
function build2(){
  far2=LB.ailes.layer(W,H,c=>{const r=rnd(5),L=LU;
    c.fillStyle=lg(c,0,0,0,392,[[0,'#0b1130'],[.3,'#20244e'],[.55,'#46335f'],[.76,'#7e4a63'],[.92,'#b8736b'],[1,'#cd8d76']]);c.fillRect(XL,0,XW,H);
    /* ciel brossé : longues touches presque plates, chaudes près de l'horizon, froides en haut */
    B(c,null,[XL-60,20,XW+60,130],30,'rgba(96,112,200,.05)',41,-.06,260,16);B(c,null,[XL-60,130,XW+60,130],34,'rgba(214,130,150,.07)',43,-.05,240,13);B(c,null,[XL-60,230,XW+60,110],30,'rgba(255,196,158,.1)',47,-.03,220,9);
    for(let i=0;i<150;i++){const x=XL+r()*XW,y=r()*r()*220;c.fillStyle='rgba(255,238,220,'+(.15+r()*.6)+')';c.fillRect(x,y,r()<.9?1:2,1)}
    /* lune : disque mat, mers peintes, bord clair ; pas de halo additif */
    const m=new Path2D();m.arc(L[0],L[1],L[2],0,TAU);
    colGlow(c,L[0],L[1],L[2]*1.7,'214,140,120',.2);
    c.fillStyle=lg(c,0,L[1]-L[2],0,L[1]+L[2],[[0,'#e6c09f'],[.55,'#cf9a86'],[1,'#ad6f72']]);c.fill(m);
    c.save();c.clip(m);[[-.4,-.3,.34,.24,.3],[-.1,-.52,.2,.12,0],[.3,-.2,.26,.2,.5],[-.52,.22,.2,.26,.1],[.05,.28,.3,.17,-.2],[.5,.34,.18,.22,.4],[-.18,.62,.24,.1,0],[.62,-.12,.1,.16,0]].forEach(([x,y,a,b,q],i)=>{c.fillStyle=i%2?'rgba(178,112,112,.34)':'rgba(166,100,110,.4)';c.beginPath();c.ellipse(L[0]+x*L[2],L[1]+y*L[2],a*L[2],b*L[2],q,0,TAU);c.fill();});
    B(c,null,[L[0]-L[2],L[1]-L[2],L[2]*2,L[2]*2],120,'rgba(255,230,200,.13)',9,-.35,54,9);B(c,null,[L[0]-L[2],L[1],L[2]*2,L[2]],70,'rgba(150,84,104,.13)',19,-.35,60,10);
    c.strokeStyle='rgba(255,240,216,.75)';c.lineWidth=3;c.beginPath();c.arc(L[0],L[1],L[2]-1.5,3.4,5.9);c.stroke();c.restore();
    /* bancs de nuages mats, du plus lointain au plus proche */
    banc(c,268,262,420,58,11,'#5d3f66','#b27a7a','rgba(66,42,84,.55)',L);banc(c,905,262,300,64,23,'#6b4567','#c08a7e','rgba(66,42,84,.55)',L);banc(c,520,120,190,20,37,'#3d3158','#7c5870','rgba(38,30,66,.5)',L);if(XL<0)banc(c,XL+40,240,240,50,31,'#54395f','#96666c','rgba(50,34,76,.55)',L);
    c.translate(0,DY);const l2=[L[0],L[1]-DY];
    cretes(c,316,28,3,['#c58c80','#96637a','rgba(118,74,108,.55)'],.8);
    c.fillStyle=lg(c,0,300,0,372,[[0,'rgba(226,150,128,0)'],[1,'rgba(226,150,128,.62)']]);c.fillRect(XL,296,XW,90);
    const tour=(x,top,w,col,a,k)=>{const p=spirePath(x,top,w);c.fillStyle=col;c.fill(p);c.save();c.clip(p);
      rect(c,x+w*.2,top,w*1.2,420-top,'rgba(255,186,160,'+(.2*k)+')');rect(c,x+w*.6,top,w*.7,420-top,'rgba(255,214,184,'+(.34*k)+')');rect(c,x-w*1.3,top,w*.75,420-top,'rgba(14,8,34,'+(.4*k)+')');
      if(k>.8){B(c,null,[x-w,top+60,w*2,250],60,'rgba(12,6,26,.2)',21,0,14,4);B(c,null,[x+w*.1,top+60,w,250],46,'rgba(255,206,176,.2)',27,0,11,3.4)}
      for(let y=top+66;y<420;y+=w*.52){rect(c,x-w*1.3,y,w*2.6,1,'rgba(12,6,22,'+(.3*k)+')');for(let i=0;i<3;i++)rect(c,x-w+((y*7+i*11)%(w*2)),y,1,w*.52,'rgba(12,6,22,'+(.2*k)+')')}
      rect(c,x-w*1.3,top+56,w*2.6,2,'rgba(255,222,196,'+(.6*k)+')');rect(c,x-w*1.3,top+61,w*2.6,4,'rgba(10,4,20,'+(.5*k)+')');c.restore();
      c.strokeStyle='rgba(255,222,192,'+(.7*k)+')';c.lineWidth=1.6;c.beginPath();c.moveTo(x+1,top+3);c.quadraticCurveTo(x+w*.17,top+22,x+w*.55,top+42);c.lineTo(x+w*1.13,top+56);c.moveTo(x+w*.79,top+64);c.lineTo(x+w*.98,418);c.stroke();
      c.fillStyle='rgba(255,196,120,'+a*.3+')';c.beginPath();c.arc(x,top+84,13,0,TAU);c.fill();c.fillStyle='rgba(255,214,150,'+(a+.25)+')';c.fill(P('M'+(x-4)+' '+(top+96)+'V'+(top+80)+'Q'+x+' '+(top+70)+' '+(x+4)+' '+(top+80)+'V'+(top+96)+'Z'))};
    tour(432,232,9,'#8d5a70',.2,.6);if(XR>W+60)tour(W+58,262,7,'#8d5a70',.12,.5);
    {const x0=128,x1=436,y=322,n=9,w=(x1-x0)/n;rect(c,x0,y,x1-x0,60,'#6e4664');for(let i=0;i<n;i++){const a=x0+i*w+w*.16,b=x0+(i+1)*w-w*.16;c.fillStyle='#c07c74';c.beginPath();c.moveTo(a,400);c.lineTo(a,y+9+w*.34);c.quadraticCurveTo((a+b)/2,y+6-w*.1,b,y+9+w*.34);c.lineTo(b,400);c.fill();rect(c,b-1.6,y+9+w*.34,1.6,60,'rgba(255,214,186,.5)')}rect(c,x0,y,x1-x0,2,'rgba(255,222,196,.7)');rect(c,x0,y+4,x1-x0,1.4,'rgba(30,14,44,.4)')}
    cretes(c,354,23,8,['#96606e','#64405f','rgba(74,46,80,.6)'],.9);
    tour(112,112,27,'#3a2a50',.5,1);
    [[196,328,7],[222,334,5]].forEach(([x,y,w])=>{poly(c,[[x-w,400],[x-w*.7,y],[x+w*.7,y],[x+w,400]],'#4a2f4e');rect(c,x-w*.9,y-3,w*1.8,4,'#5e3c5a');rect(c,x+w*.25,y,w*.4,60,'rgba(255,210,186,.4)')});
    c.fillStyle=lg(c,0,338,0,392,[[0,'rgba(196,120,122,0)'],[1,'rgba(196,120,122,.5)']]);c.fillRect(XL,338,XW,56);
    cretes(c,390,17,13,['#6d465f','#3c294a','rgba(40,27,56,.6)'],.9);
  },LAYER);
  bri2=LB.ailes.layer(W,H,c=>{c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(bgBridge,0,0);c.restore();const L=LU,r=rnd(83),hz=250;
    /* le parapet prend la lune sur ses dessus et projette son ombre crénelée vers nous */
    c.save();c.globalCompositeOperation='source-atop';
    c.save();c.beginPath();c.rect(XL,FY,XW,NY-FY);c.clip();
    dalles((q,x,y,j)=>{const d=Math.abs(x-L[0])/(300+j*26),k=Math.max(0,1-d),v=r();poly(c,q,k>.72?'rgba(244,178,150,'+(.30+.1*v)+')':k>.42?'rgba(232,160,146,'+(.2+.08*v)+')':k>.14?'rgba(206,140,146,'+(.11+.06*v)+')':'rgba(24,14,46,'+(.1+.12*v)+')');
      if(k>.1){c.strokeStyle='rgba(255,226,198,'+(.16+.34*k)+')';c.lineWidth=1.1;c.beginPath();c.moveTo(q[0][0]+1,q[0][1]+.4);c.lineTo(q[1][0]-1,q[1][1]+.4);c.stroke()}});
    B(c,null,[XL,FY,XW,NY-FY],190,'rgba(28,14,44,.17)',61,.02,40,4);B(c,null,[L[0]-300,FY+3,600,NY-FY-6],130,'rgba(255,214,184,.13)',67,.02,34,3);
    const BRE=[[404,452],[826,858]],inB=x=>BRE.some(b=>x>b[0]-6&&x<b[1]+6),pj=(x,y)=>L[0]+(x-L[0])*(y-hz)/(FY-hz);
    c.fillStyle='rgba(24,11,42,.46)';c.beginPath();c.moveTo(XL,FY);c.lineTo(XR,FY);c.lineTo(XR,FY+7);for(let x=XR;x>XL;x-=30)c.lineTo(x,FY+7);c.lineTo(XL,FY+7);c.closePath();c.fill();
    for(let x=10-62*Math.ceil(-XL/62);x<XR;x+=62){if(inB(x)||inB(x+30))continue;poly(c,[[pj(x,FY+6),FY+6],[pj(x+30,FY+6),FY+6],[pj(x+30,FY+21),FY+21],[pj(x+2,FY+21),FY+21]],'rgba(24,11,42,.4)')}
    PYL.forEach(([x])=>poly(c,[[x-15,FY],[x+15,FY],[pj(x+15,NY),NY],[pj(x-15,NY),NY]],'rgba(24,11,42,.42)'));
    c.restore();
    /* fissures, touffes de mousse sèche entre les dalles : peu, au pinceau */
    c.strokeStyle='rgba(20,8,30,.6)';c.lineWidth=1.2;[[300,396],[486,420],[596,386],[772,428]].forEach(([x,y],i)=>{c.beginPath();c.moveTo(x,y);c.lineTo(x+14,y+4);c.lineTo(x+22,y+2);c.lineTo(x+38,y+9);c.moveTo(x+14,y+4);c.lineTo(x+18,y+10);c.stroke()});
    /* dessus du parapet et du rebord : accroche de lune, forte sous la lune, éteinte aux bords */
    {const g=c.createLinearGradient(L[0]-420,0,L[0]+420,0);[[0,0],[.3,.35],[.5,.8],[.7,.35],[1,0]].forEach(([u,a])=>g.addColorStop(u,'rgba(255,228,198,'+a+')'));c.fillStyle=g;c.fillRect(XL,351,XW,2.4);c.fillRect(XL,NY,XW,2.4)}
    /* mur : touches de pinceau sur les pierres, bas noyé dans le bleu */
    B(c,null,[XL,NY+18,XW,H-NY-18],240,'rgba(150,100,140,.11)',71,.03,30,6);B(c,null,[XL,NY+22,XW,H-NY-22],200,'rgba(12,6,30,.2)',73,.03,36,7);
    ARCH_P.forEach((t,i)=>{const p=ARCH[i],cx=(p[0][0]+p[3][0])/2;c.save();c.clip(t);   /* arches : épaisseur de la voûte, puis le feu de la Fonderie en trois aplats */
      c.fillStyle='#190b20';c.fillRect(cx-140,NY,280,H-NY);c.translate(cx,H+44);c.scale(.85,.85);c.translate(-cx,-(H+44));c.fillStyle=lg(c,0,NY+20,0,H+20,[[0,'#2a0f20'],[.5,'#5c2024'],[1,'#a8461f']]);c.fill(t);
      c.strokeStyle='rgba(255,150,84,.55)';c.lineWidth=2.2;c.stroke(t);c.restore()});
    c.restore();
    /* avant-plan : merlons brisés du parapet proche, en volume (dessus de lune, face, flanc), indigo et non noirs */
    const bloc=(p,x0,s)=>{c.save();c.translate(x0,0);c.scale(s,1);poly(c,[[-6,H+4],[-6,440],[34,436],[52,450],[60,470],[80,478],[88,H+4]],'#1d1330');
      poly(c,[[-6,440],[34,436],[52,450],[40,455],[26,447],[-6,449]],'#8a5f74');poly(c,[[60,470],[80,478],[74,484],[54,477]],'#6d4a66');poly(c,[[34,436],[52,450],[60,470],[80,478],[88,H+4],[66,H+4],[52,488],[40,455]],'#30203f');
      c.fillStyle='rgba(10,5,24,.5)';[[4,466,30,1.6],[-4,490,46,1.6],[14,516,40,1.6]].forEach(q=>c.fillRect(...q));c.fillRect(20,467,1.6,23);c.fillRect(34,491,1.6,25);
      c.strokeStyle='rgba(255,226,198,.7)';c.lineWidth=1.6;c.beginPath();c.moveTo(-6,440);c.lineTo(34,436);c.lineTo(52,450);c.moveTo(60,470);c.lineTo(80,478);c.stroke();c.restore()};
    bloc(0,XL,1);bloc(0,XR,-1);
  },LAYER);
  vig2=LB.cacheLayer(W,H,c=>{const g=c.createRadialGradient(W*.52,H*.5,H*.5,W*.5,H*.52,H*1.02);g.addColorStop(0,'rgba(8,6,30,0)');g.addColorStop(1,'rgba(8,6,30,.62)');c.fillStyle=g;c.fillRect(0,0,W,H)},{round:Math.floor,k:Math.max(.5,LB.dpr/4)});
  /* lumières posées au sol, dalle par dalle (aplats, trois tons) : lanterne, braise du Colosse, souffle. Cuites une fois, recopiées avec une opacité */
  const nappe=(cx,rx,ry,cols)=>LB.cacheLayer(W,NY+1,c=>{c.save();c.beginPath();c.rect(0,FY,W,NY-FY);c.clip();
    dalles((q,x,y)=>{const N=3,a0=q[0][0],w=q[1][0]-q[0][0],e0=q[3][0],f=q[2][0]-q[3][0];for(let i=0;i<N;i++){const x0=a0+w*i/N,x1=a0+w*(i+1)/N,x2=e0+f*(i+1)/N,x3=e0+f*i/N,m=(x0+x1+x2+x3)/4,d=Math.hypot((m-cx)/rx,(y-DECK-3)/ry);if(d<1)poly(c,[[x0,q[0][1]],[x1,q[0][1]],[x2,q[2][1]],[x3,q[2][1]]],d<.42?cols[0]:d<.72?cols[1]:cols[2])}});c.restore()},{y0:FY});
  sol={lan:nappe(PX+46,150,46,['rgba(255,206,122,.46)','rgba(250,178,104,.30)','rgba(232,146,100,.16)']),
    col:nappe(BX-20,190,48,['rgba(255,132,62,.30)','rgba(236,100,54,.2)','rgba(206,78,56,.11)']),
    feu:nappe((PX+BX)/2+10,300,56,['rgba(255,176,84,.62)','rgba(250,132,58,.44)','rgba(214,86,50,.24)'])};
  const nu=(col,lit,sh,s)=>LB.cacheLayer(340,110,q=>{cumulus(q,170,76,290,64,s,col,lit,sh,[400,-60]);q.globalCompositeOperation='destination-out';q.fillStyle=lg(q,0,58,0,86,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);q.fillRect(0,58,340,60)},{k:1.5});
  cl2=[nu('#4d3860','#a87580','rgba(30,18,54,.3)',3),nu('#5b3f64','#c98f86','rgba(30,18,54,.3)',8)];
}
/* derrière le pont, en direct : même vie qu'avant (étoiles, oiseaux, fumée, fanion), nuages en volume */
function sky2(t){const c=ctx;
  {const r=rnd(77);c.fillStyle='#fff0dc';for(let i=0;i<K.stars.n;i++){const x=r()*W,y=r()*r()*150,f=K.stars.f[0]+r()*K.stars.f[1];c.globalAlpha=.2+.6*(.5+.5*Math.sin(t*f+i*2.1));c.fillRect(x,y,2,2)}c.globalAlpha=1}
  c.save();{const q=new Path2D();q.rect(0,0,W,H);q.addPath(TOUR);c.clip(q,'evenodd')}   /* les nuages passent derrière la tour */
  [[86,300,5,.95,0],[196,360,3.2,1,1]].forEach(([y,w,v,a,k],i)=>{const h=w*.32,span=W+w*1.3,x=span-((i*span*.52+span*.12+t*v)%span)-w*1.15;c.globalAlpha=a;c.drawImage(cl2[k],x,y-h*.6,w,h)});c.restore();c.globalAlpha=1;
  if(!reduce)oiseaux(c,K.birds,t,'rgba(28,16,44,.9)');
  c.save();c.beginPath();c.rect(0,0,W,350);c.clip();for(const m of [0,1])K.smoke.forEach((s,j)=>{for(let i=0;i<9;i++){const v=((t/17+i/9+j*.3)%1),R=(4+v*20)*Math.min(1,v*5)*(1-v*v),x=s.x-54*Math.pow(v,1.4)+Math.sin(t*.6+i*2)*3*v,y=s.y-v*(j?66:92);
    c.fillStyle=m?'#6f4d6b':'#5a3e62';c.beginPath();m?c.ellipse(x+R*.4,y-R*.32,R*.7,R*.5,0,0,TAU):c.ellipse(x,y,R*1.25,R,0,0,TAU);c.fill()}});c.restore();   /* fumée mate, pleine : elle s'éteint en rapetissant */
  c.strokeStyle='#1c1226';c.lineWidth=1.2;c.beginPath();c.moveTo(112,112+DY);c.lineTo(112,96+DY);c.stroke();fanion(c,112,96+DY,K.flag,t,0,'#7d5068')}
/* devant le pont : ce qui vivait déjà, plus les lumières au sol et les ombres portées par la lune */
function sol2(t,ix,feu,lan){const c=ctx,v=reduce?1:.94+.06*Math.sin(t*5.1)*Math.sin(t*3.3+1),im=(e,a)=>{if(a<.01)return;c.globalAlpha=Math.min(1,a);const y0=Math.floor(FY*LB.dpr)/LB.dpr;c.drawImage(e,0,y0,e.width/LB.dpr,e.height/LB.dpr)};
  c.save();im(sol.col,(.8+.2*Math.sin(t*2.2))*Math.max(0,1-Math.abs(ix)/160));im(sol.lan,lan*v);im(sol.feu,feu);c.restore();
  c.save();c.beginPath();c.rect(0,FY,W,NY-FY);c.clip();
  const omb=(x,k,pts,a)=>{const dx=(x-LU[0]),dy=DECK-250,l=Math.hypot(dx,dy),ux=dx/l*k,uy=dy/l*k;c.fillStyle='rgba(22,9,40,'+a+')';c.beginPath();pts.forEach(([px,h],i)=>{const X=x+px+ux*h*1.25,Y=DECK+4+uy*h*.62;i?c.lineTo(X,Y):c.moveTo(X,Y)});c.closePath();c.fill()};
  omb(PX,.74,[[-26,0],[-60,14],[-44,50],[-22,84],[-15,112],[2,130],[18,120],[22,92],[24,60],[28,0]],.5*(1-.4*feu));
  omb(BX+ix-34,.55,[[-60,0],[-44,70],[-70,120],[-96,190],[-80,240],[60,250],[92,190],[70,120],[56,60],[90,0],[40,-2],[10,60],[-6,0]],.46);
  c.restore()}
function front2(t){const c=ctx;
  arches(c,reduce?.9:.9+.1*Math.sin(t*4.2));
  PYL.forEach(([x],i)=>{const s=x<VP[0]?1:-1,top=258;c.strokeStyle='#1c1226';c.lineWidth=1.3;c.beginPath();c.moveTo(x,top-38);c.lineTo(x,top-56);c.stroke();fanion(c,x,top-56,K.flag,t,2+i*1.7,'#7d5068');
    const sw=Math.sin(t*K.chain.f+i*2)*K.chain.amp,x0=x-s*15;fdChaine(c,[[x0,top+60],[x0,top+78],[x0+sw*.5,top+96],[x0+sw,top+112]],6,4.2,'#3a2540','rgba(255,216,186,.6)')});
  for(let i=0;i<K.wisps.length;i++){const [y,w,sp,a]=K.wisps[i],span=W+w*2,x=span-((i*span*.41+t*sp)%span)-w;c.globalAlpha=a;c.drawImage(spr.wisp,x-w/2,y-9,w,18)}c.globalAlpha=1;
  if(!reduce)ARCH.forEach((p,i)=>LB.fx.braises(c,K.sparks,t+i*1.3,(p[0][0]+p[3][0])/2,H-6,.9,2.5,31+i));c.globalAlpha=1}
const D2={go(){pEns();if(!far2)build2()},far:()=>far2,bri:()=>bri2,vig:()=>vig2,sky:sky2,sol:sol2,front:front2};
