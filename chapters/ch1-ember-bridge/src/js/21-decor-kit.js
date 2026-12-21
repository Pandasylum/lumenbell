/* Kit des décors du Chapitre I (DK) : réglages de la vie du décor (DK.T, par phase) et aides de dessin communes aux trois phases.
   Méthode (docs/decisions/2026-12-18-decors-c1-vivants.md, planche docs/planches/c1-decors-vivants.html) :
   1. un point de fuite par scène, toute masse a trois faces (dessus éclairé par la lune, face, flanc tourné vers le point de fuite) ;
   2. trois plans (premier plan, plan moyen, lointain), séparés par la brume, les plus proches les plus sombres ; 3. tout le fixe cuit en calques ;
   4. la vie = peu de pièces, froides et lentes (sprites recopiés, quelques tracés) ; rien de chaud ne bouge hors la braise et la lanterne ;
   5. mouvement réduit : horloge à 0, vols et chutes coupés. Aucun canvas ni tableau créé pendant une image. */
const DK=(()=>{
const TAU=Math.PI*2,rnd=LB.fx.rnd,P=d=>new Path2D(d),B=LB.da.brush;
const T={
  p1:{vp:[480,246],far:376,near:452,
    lune:[618,176,158],                                                        /* x, y, rayon : derrière la tête du Colosse ; toute la lumière froide du pont vient d'elle */
    sol:{lan:{x:PX+46,rx:150,ry:46,cols:['rgba(255,206,122,.46)','rgba(250,178,104,.30)','rgba(232,146,100,.16)']},   /* lumières posées sur les dalles : centre, rayons, trois tons (lanterne, braise du Colosse, souffle) */
      col:{x:BX-20,rx:190,ry:48,cols:['rgba(255,132,62,.30)','rgba(236,100,54,.2)','rgba(206,78,56,.11)']},
      feu:{x:(PX+BX)/2+10,rx:300,ry:56,cols:['rgba(255,176,84,.62)','rgba(250,132,58,.44)','rgba(214,86,50,.24)']}},
    stars:{n:10,f:[.7,1.5]},
    clouds:[[86,300,5,.95,0],[196,360,3.2,1,1]],                             /* y, largeur, vitesse (px/s), opacité, sprite */
    birds:{n:6,every:21,dur:12,size:5,flap:8,y:140},
    smoke:[{x:196,y:314,f:.36,K:{n:10,life:15,rise:92,drift:-44,r:[4,17]}},{x:222,y:320,f:.28,K:{n:8,life:17,rise:70,drift:-34,r:[3,13]}}],
    flag:{len:18,h:6.5,f:5,amp:2.4},win:{f:2.3,a:.32},
    wisps:[[388,170,20,.16],[419,230,31,.13],[443,190,25,.15]],               /* y, largeur, vitesse, opacité */
    sparks:{n:4,life:3.4,rise:64,spread:110},
    chain:{f:1.2,amp:5}},
  p2:{drip:[[404,128,6.5,0],[604,112,9,2.2],[1098,150,7.5,4.1]],  /* x, y de la pointe, période (s), décalage */
    cart:{every:26,dur:15,y:338},shimmer:{n:7,v:9},
    /* fond fixe de la Fonderie (36-p2-decor.js), repère monde de la maquette */
    fond:{vp:[667,384],lave:600,
      mur:{s:.78},                                             /* plan du mur du fond (échelle par rapport au premier plan) */
      nef:[.82,.63,.48,.36,.27,.2],                            /* doubleaux de la nef vue par le grand portail (part de la taille du portail), du plus proche au plus loin */
      portail:{x:566,w:202,y:330,fl:100},                      /* centré sur le point de fuite */
      ateliers:[[196,96],[318,96]],
      four:{cx:946,socle:[350,600],gorge:132,ventre:130,haut:66,cercles:[188,262,330]},
      piliers:[[166,34],[776,32]],rail:[180,880,96,150]}},
  p3:{sway:{a:.03,f:.9,a2:.012,f2:1.7},
    clap:{lag:.2,gain:1.7,max:.5,len:44,idle:.05},                          /* battant : retard (s), ampleur, butée (rad), longueur, souffle du vent */
    clouds:[[92,360,5,.6,0],[168,460,3,.66,1],[40,280,8,.42,0]],
    crows:[{x:68,y:345,s:1.15},{x:137,y:341,s:.9},{x:306,y:101,s:.7}],crow:{out:1.5,away:5.2,back:1.3},
    wisps:[[372,180,70,.2],[398,260,96,.16],[436,220,84,.18]],
    flag:{x:113,y:276,len:24,h:8,f:5.5,amp:3},flag2:[895,280],
    stars:{n:12,f:[.7,1.5]},shoot:{every:17,dur:.8},birds:{n:5,every:23,dur:13,size:4,flap:8,y:196},
    sea:[[296,300,7,.2],[311,380,11,.2],[325,340,16,.24],[304,260,5,.16]],     /* brume qui dérive sur la mer de nuages : y, largeur, vitesse, opacité */
    rope:{x:446,len:250,f:.8,amp:5},banner:{f:2.2,amp:3},recul:{s:.74,o:[398,165],dx:34},tours:[[92,.66],[862,.6],[604,.4],[212,.48]],toursY:306,win:{f:2.1,a:.3}}};
const lg=(c,x0,y0,x1,y1,st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(s=>g.addColorStop(s[0],s[1]));return g};
const rect=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
const poly=(c,p,col)=>{c.fillStyle=col;c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fill()};
/* nuage mat (silhouette de bosses, touche claire en haut, sombre en bas, bords fondus) : recopié, jamais redessiné */
function nuage(col,hi,lo,seed){return LB.cacheLayer(320,96,q=>{const r=rnd(seed),sh=new Path2D();
  for(let i=0;i<9;i++){const x=30+i*32+r()*14,rx=30+r()*26,ry=12+r()*16*Math.sin((i+.5)/9*Math.PI);sh.ellipse(x,62,rx,ry,0,0,TAU)}
  q.save();q.beginPath();q.rect(0,0,320,66);q.clip();q.fillStyle=col;q.fill(sh);q.clip(sh);B(q,null,[0,30,320,20],26,hi,3+seed,.05,40,3);B(q,null,[0,50,320,18],20,lo,4+seed,.05,46,5);q.restore();
  q.globalCompositeOperation='destination-out';q.fillStyle=lg(q,0,0,320,0,[[0,'rgba(0,0,0,1)'],[.18,'rgba(0,0,0,0)'],[.82,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);q.fillRect(0,0,320,96)},{k:1})}
const puff=rgb=>LB.cacheLayer(64,32,c=>{const g=c.createRadialGradient(32,16,0,32,16,32);g.addColorStop(0,'rgba('+rgb+',1)');g.addColorStop(1,'rgba('+rgb+',0)');c.translate(32,16);c.scale(1,.5);c.translate(-32,-16);c.fillStyle=g;c.fillRect(0,-16,64,64)},{k:1});
function nuages(c,list,spr,t){for(let i=0;i<list.length;i++){const [y,w,sp,a,k]=list[i],h=w*.3,span=W+w*1.4,x=span-((i*span*.37+t*sp)%span)-w*1.2;c.globalAlpha=a;c.drawImage(spr[k],x,y-h*.6,w,h)}c.globalAlpha=1}
function fanion(c,x,y,F,t,ph,col){const w1=Math.sin(t*F.f+ph)*F.amp,w2=Math.sin(t*F.f*1.3+ph+1.4)*F.amp,L=-F.len;
  c.fillStyle=col;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+L*.5,y+w1,x+L,y+3+w2);c.quadraticCurveTo(x+L*.5,y+w1*.8+F.h*.5,x,y+F.h);c.closePath();c.fill();
  c.fillStyle='rgba(8,4,18,.35)';c.beginPath();c.moveTo(x,y+F.h*.6);c.quadraticCurveTo(x+L*.5,y+w1*.8+F.h*.5,x+L,y+3+w2);c.quadraticCurveTo(x+L*.5,y+w1+F.h*.5,x,y+F.h);c.closePath();c.fill()}
function oiseaux(c,K,t,col){const tt=t%K.every;if(tt>=K.dur)return;const k=tt/K.dur,dir=Math.floor(t/K.every)%2?1:-1,bx=dir>0?-40+k*(W+80):W+40-k*(W+80),by=K.y-40*Math.sin(k*Math.PI);
  c.strokeStyle=col;c.lineWidth=1.4;c.lineCap='round';
  for(let i=0;i<K.n;i++){const x=bx-dir*(i*13+(i%2)*5),y=by+((i*7)%11-5)*1.6+Math.sin(t*1.3+i)*2,z=K.size*(.8+(i%3)*.15),a=.25+.5*Math.sin(t*K.flap+i*1.7);
    c.beginPath();c.moveTo(x-z,y-z*a);c.quadraticCurveTo(x-z*.4,y-z*.1,x,y);c.quadraticCurveTo(x+z*.4,y-z*.1,x+z,y-z*a);c.stroke()}}
return{T,TAU,rnd,P,B,lg,rect,poly,nuage,puff,nuages,fanion,oiseaux};
})();
