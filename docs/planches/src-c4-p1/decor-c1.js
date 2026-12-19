/* ---------- planche C4 · P1 · v2 (19 déc.) : terrasse au niveau des décors du C1, Frères plus effrayants ----------
   Méthode des décors du C1 : un point de fuite (VPF, fixe à l'écran : la terrasse défile, la fuite reste), dessus dallé vu en fuite,
   trois faces par masse, plans séparés par la brume (lointain, tours basses dans la mer de nuages, terrasse, premier plan sombre).
   Ajouté après main.js : fonctions seules, calques créés à la demande. */
function p1T(){return p1T.v||(p1T.v={vp:[480,246],rows:[1,1.11,1.24,1.4,1.58,1.8],tile:84,
  mid:{par:.3,tours:[[90,236,1],[330,262,.8],[520,244,.9],[840,250,.95],[1040,270,.75],[1210,258,.85]],sea:[[352,7,.5],[366,-11,.6]]},
  clouds:[[150,300,4,.5],[206,380,2.6,.55]],
  fore:{par:1.5,every:430,y:522}})}
const h2=(a,b)=>{let x=Math.imul(a*73856093^b*19349663,2654435761)>>>0;return(x%1000)/1000};
/* dessus de la terrasse : dalles en fuite, une à une, teinte stable par dalle (la caméra glisse, les joints filent vers VPF) */
function floorP(c,cam){const K=p1T(),VP=K.vp,R=K.rows,T=['#8a9eb0','#8297aa','#93a6b7','#7a8fa3'];
  c.save();c.beginPath();c.rect(0,DECK_T,W,DECK_F-4-DECK_T);c.clip();c.fillStyle='#5f7488';c.fillRect(0,DECK_T,W,100);
  for(let i=0;i<R.length-1;i++){const s0=R[i],s1=R[i+1],ya=VP[1]+(DECK_T-VP[1])*s0,yb=VP[1]+(DECK_T-VP[1])*s1,off=(i%2)*K.tile/2;
    const k0=Math.floor((cam-520/s0-off)/K.tile)-1,k1=Math.ceil((cam+W+520/s0-off)/K.tile)+1;
    for(let k=k0;k<k1;k++){const u0=k*K.tile+off-cam,u1=u0+K.tile,X=(u,s)=>VP[0]+(u-VP[0])*s,p=[[X(u0,s0)+1,ya+1],[X(u1,s0)-1,ya+1],[X(u1,s1)-1.4,yb-.8],[X(u0,s1)+1.4,yb-.8]];
      if(p[2][0]<0||p[3][0]>W)continue;const hsh=h2(k,i);poly(c,p,T[(hsh*4)|0]);
      c.fillStyle='rgba(226,238,248,.2)';c.fillRect(p[0][0]+2,ya+1,p[1][0]-p[0][0]-4,1.3);
      c.fillStyle='rgba(52,70,90,.22)';c.fillRect(p[3][0],yb-3,p[2][0]-p[3][0],2.2);
      if(hsh>.6){const cx=lerp(p[3][0],p[2][0],h2(k,i+9)),w=(10+hsh*22)*s1;c.fillStyle='rgba(205,219,231,.6)';c.beginPath();c.ellipse(cx,yb-2,w,2.4*s1,0,0,TAU);c.fill()}
      if(h2(k+5,i)>.8){const cx=lerp(p[0][0],p[1][0],.5);c.strokeStyle='rgba(40,58,78,.4)';c.lineWidth=1;c.beginPath();c.moveTo(cx-8,ya+3);c.lineTo(cx-2,(ya+yb)/2);c.lineTo(cx+6,yb-4);c.stroke()}}}
  /* ombre de contact de la rambarde, congères au pied */
  c.fillStyle=lin(c,0,DECK_T,0,DECK_T+12,[[0,'rgba(30,44,60,.5)'],[1,'rgba(30,44,60,0)']]);c.fillRect(0,DECK_T,W,12);
  for(let k=Math.floor(cam/150)-1;k<Math.ceil((cam+W)/150)+1;k++){const hsh=h2(k,77),x=k*150+hsh*90-cam,w=40+hsh*50;c.fillStyle=C.snowSh;c.beginPath();c.ellipse(x,DECK_T+3,w,7+hsh*4,0,Math.PI,TAU);c.fill();c.fillStyle=C.snow;c.beginPath();c.ellipse(x,DECK_T+1,w-6,5+hsh*3,0,Math.PI,TAU);c.fill()}
  c.restore()}
/* rambarde : flanc des piles tourné vers VPF, dessus de la main courante */
function balVolume(c,cam){const VP=p1T().vp;
  c.fillStyle='#47596c';c.fillRect(0,DECK_T-47,W,3);c.fillStyle='rgba(226,238,248,.3)';c.fillRect(0,DECK_T-47,W,1);
  for(let k=Math.floor(cam/96)-1;k<Math.ceil((cam+W)/96)+1;k++){const x=k*96-cam,mid=x+9,d=mid<VP[0]?1:-1,f=Math.min(7,Math.abs(VP[0]-mid)/60+1.5),xa=d>0?x+18:x;
    if(k*96%W>=384&&k*96%W<480)continue;
    poly(c,[[xa,DECK_T-50],[xa+d*f,DECK_T-52],[xa+d*f,DECK_T-10],[xa,DECK_T-8]],d>0?'#111a25':'#3a4c60');
    poly(c,[[x,DECK_T-50],[x+18,DECK_T-50],[x+18+(d>0?f:0),DECK_T-52],[x+(d>0?0:-f),DECK_T-52]],'#5d7186')}}
/* la façade de la tour a une épaisseur : retour du mur vers VPF, contrefort à trois faces */
function wallVolume(c,wx){const VP=p1T().vp,Y=DECK_T+2;if(wx>VP[0]){const f=Math.min(26,(wx-VP[0])/14);poly(c,[[wx,0],[wx-f,0],[wx-f,Y-f*.35],[wx,Y]],'#55697e');
    for(let y=Y-26;y>0;y-=28){c.fillStyle='rgba(16,24,34,.4)';c.fillRect(wx-f,y-f*.2,f,1.2)}c.fillStyle=C.rim;c.fillRect(wx-f,0,1.4,Y-f*.35)}}
/* tour de l'ordre, dessin en volume des décors du C1 (fût, flanc de lune, flanc d'ombre, collerette, toit) ; aucune fenêtre chaude ici */
function tourP1(c,x,top,s){const w=26*s,h=380-top;c.save();c.translate(x,top);
  poly(c,[[-w,h],[-w*.8,30*s],[w*.8,30*s],[w,h]],'#3b4e63');poly(c,[[w*.1,h],[w*.1,30*s],[w*.8,30*s],[w,h]],'#566d84');poly(c,[[-w,h],[-w*.8,30*s],[-w*.45,30*s],[-w*.55,h]],'#2b3b4d');
  for(let y=44*s;y<h;y+=15*s){c.fillStyle='rgba(18,28,40,.28)';c.fillRect(-w,y,w*2,1);for(let k=0;k<3;k++){c.fillRect(-w*.6+k*w*.55+((y/15|0)%2)*5*s,y,1,15*s)}}
  poly(c,[[-w*1.1,30*s],[w*1.1,30*s],[w*1.2,20*s],[-w*1.2,20*s]],'#4a6078');poly(c,[[w*.2,30*s],[w*1.1,30*s],[w*1.2,20*s],[w*.2,20*s]],'#6b8399');
  for(let k=-2;k<=2;k++){c.fillStyle='#2b3b4d';c.fillRect(k*w*.5-2*s,30*s,4*s,6*s)}
  poly(c,[[-w*1.05,20*s],[0,-46*s],[w*1.05,20*s]],'#33455a');poly(c,[[w*.1,20*s],[0,-46*s],[w*1.05,20*s]],'#8ea3b6');poly(c,[[-w*.5,-6*s],[0,-46*s],[w*.6,-2*s],[w*.2,-8*s],[0,-2*s],[-w*.2,-10*s]],'#c3d1dd');
  c.fillStyle='#16212e';c.fillRect(-3*s,60*s,6*s,13*s);c.fillRect(-3*s,110*s,6*s,13*s);
  c.strokeStyle='rgba(226,238,248,.4)';c.lineWidth=1;c.beginPath();c.moveTo(0,-46*s);c.lineTo(w*1.05,20*s);c.moveTo(w*.8,30*s);c.lineTo(w,h);c.stroke();c.restore()}
function midLayer(){return L.mid||(L.mid=LB.cacheLayer(1300,H,c=>{const K=p1T().mid;
  /* courtine entre les tours : arches, crête enneigée */
  c.fillStyle='#34465a';c.fillRect(0,322,1300,60);for(let x=20;x<1300;x+=64){c.fillStyle='#22313f';c.beginPath();c.moveTo(x,382);c.lineTo(x,348);c.quadraticCurveTo(x+18,326,x+36,348);c.lineTo(x+36,382);c.fill();c.fillStyle='#4d6379';c.fillRect(x+36,330,4,52)}
  for(let x=0;x<1300;x+=20){c.fillStyle='#34465a';c.fillRect(x,314,11,9);c.fillStyle='#c3d1dd';c.fillRect(x,313,11,2)}
  c.fillStyle='rgba(226,238,248,.25)';c.fillRect(0,322,1300,1);
  for(const [x,top,s] of K.tours)tourP1(c,x,top,s);
  c.fillStyle=lin(c,0,250,0,380,[[0,'rgba(150,170,190,0)'],[1,'rgba(150,170,190,.55)']]);c.fillRect(0,250,1300,140);
},{k:1}))}
function midPlane(c,t,cam){const K=p1T().mid,x=-(((cam*K.par)%1300)+1300)%1300;c.globalAlpha=.9;c.drawImage(midLayer(),x,0,1300,H);c.drawImage(midLayer(),x+1300,0,1300,H);c.globalAlpha=1;
  /* mer de nuages au pied des tours : deux bancs qui dérivent */
  for(const [y,v,a] of K.sea){c.globalAlpha=a;for(let i=0;i<7;i++){const xx=(((i*230+t*v-cam*.4)%1500)+1500)%1500-260;c.drawImage(L.mist,xx,y-22,360,44)}}c.globalAlpha=1}
/* nuages mats devant la lune */
function moonClouds(c,t){for(const [y,w,v,a] of p1T().clouds){const x=((t*v+y*3)%(W+w*2))-w;c.globalAlpha=a;for(let k=0;k<6;k++){c.fillStyle=k%2?'#4a5e74':'#55697f';c.beginPath();c.ellipse(x+k*w/6,y+Math.sin(k*2.1)*5,w/5,9+((k*3)%4)*2,0,0,TAU);c.fill()}c.fillStyle='rgba(120,142,164,.5)';c.fillRect(x-10,y-11,w*.8,1.2)}c.globalAlpha=1}
/* premier plan : merlons sombres du parapet avant, chaîne gelée entre eux ; ils défilent plus vite que la terrasse */
function fore(c,t,cam){const K=p1T().fore,y=K.y;for(let k=Math.floor(cam*K.par/K.every)-1;k<Math.ceil((cam*K.par+W)/K.every)+1;k++){const x=k*K.every-cam*K.par+h2(k,3)*80,w=70+h2(k,4)*34,hh=22+h2(k,5)*12;
    const x2=(k+1)*K.every-cam*K.par+h2(k+1,3)*80;strk(c,Array.from({length:9},(_,i)=>[lerp(x+w,x2,i/8),y-hh+12+Math.sin(i/8*Math.PI)*(34+Math.sin(t*.8+k)*3)]),'#0b1119',3);
    poly(c,[[x,H],[x,y-hh],[x+w,y-hh],[x+w,H]],'#0b1119');poly(c,[[x,y-hh],[x+w,y-hh],[x+w-8,y-hh-7],[x+8,y-hh-7]],'#243243');poly(c,[[x+w,y-hh],[x+w+7,y-hh+4],[x+w+7,H],[x+w,H]],'#06090e');
    c.fillStyle=C.snowSh;c.beginPath();c.ellipse(x+w/2,y-hh-6,w/2-6,5,0,Math.PI,TAU);c.fill();c.fillStyle='rgba(226,238,248,.35)';c.fillRect(x,y-hh,w,1.3);
    for(let i=0;i<4;i++){const ix=x+8+i*(w-16)/3,l=6+h2(k,i+10)*12;c.fillStyle='#4a6680';c.beginPath();c.moveTo(ix-2.5,y-hh+1);c.lineTo(ix+2.5,y-hh+1);c.lineTo(ix,y-hh+1+l);c.fill()}}}
/* ---------- Frères : la glace les tient debout ----------
   part 0 : fissures de glace pâle dans la robe ; 1 : gueule de la capuche (glaçons en crocs, deux points pâles fixes) ;
   2 : cristaux qui percent l'épaule et le dos ; 3 : ourlet pris dans des racines de glace */
function shardI(c,x,y,a,l,w){c.save();c.translate(x,y);c.rotate(a);poly(c,[[-w,0],[w,0],[w*.3,-l]],'#5f7d96');poly(c,[[-w,0],[0,0],[w*.3,-l]],'#a9c8de');c.strokeStyle='rgba(226,238,248,.6)';c.lineWidth=1;c.beginPath();c.moveTo(-w,0);c.lineTo(w*.3,-l);c.stroke();c.restore()}
function broFrost(c,v,part){const r=rnd(140+v*17+part);
  if(part===0){for(let k=0;k<3;k++){let x=-22+k*22+r()*8,y=-4;const pts=[[x,y]];for(let i=0;i<5;i++){x+=(r()-.5)*12;y-=10+r()*12;pts.push([x,y])}strk(c,pts,'rgba(8,14,22,.6)',2.6);strk(c,pts,'rgba(170,205,230,.6)',1.1)}}
  else if(part===1){c.fillStyle='#04070b';c.fill(P('M-29 -108Q-36 -128 -26 -148Q-15 -152 -11 -140Q-7 -126 -12 -111Q-20 -105 -29 -108Z'));
    for(let i=0;i<5;i++){const u=i/4,x=lerp(-27,-12,u),y=lerp(-146,-139,u)-Math.sin(u*Math.PI)*3,l=7+r()*10;poly(c,[[x-2,y],[x+2,y],[x+.5,y+l]],i%2?'#bcd6e8':'#8fb0c8')}
    for(let i=0;i<4;i++){const u=i/3,x=lerp(-28,-14,u),y=lerp(-110,-112,u),l=4+r()*6;poly(c,[[x-1.6,y],[x+1.6,y],[x,y-l]],'#7f9fb8')}
    c.fillStyle='#bcd0de';c.fillRect(-25.5,-129,2.4,1.6);c.fillRect(-19.5,-129.6,2.4,1.6)}
  else if(part===2){shardI(c,18,-108,.5,16+r()*6,4);shardI(c,25,-96,.9,22+r()*8,5);shardI(c,27,-78,1.2,14+r()*6,4);if(v!==1)shardI(c,10,-114,.15,12,3.4);if(v===2)shardI(c,30,-56,1.3,12,3.4)}
  else{for(let i=0;i<11;i++){const x=-38+i*7.4,l=5+r()*12;poly(c,[[x-3.4,1],[x+3.4,1],[x+(r()-.5)*4,-l]],i%3?'#6f93ae':'#a9c8de')}}}
