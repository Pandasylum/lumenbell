/* ---------- Planche C4 · P1 · les Frères de givre (terrasse de la tour IV) ----------
   Décor : calques pré-rendus (ciel et lune mate, cimes, terrasse en tuile, mur des archives) ; en direct : neige, brume, Frères, Veilleur, sorts.
   Règles DA (docs/DA-REGLES.md) : masses mates, touches clippées, liseré clair, une seule lumière chaude (la lanterne du Veilleur).
   Givre #bfe4ff réservé à ce qui se lit (annonce) ; jamais de blanc pur. */
const W=960,H=540,TAU=Math.PI*2;
const cv=document.getElementById('cv'),ctx=cv.getContext('2d');
const cl=(v,a,b)=>v<(a==null?0:a)?(a==null?0:a):v>(b==null?1:b)?(b==null?1:b):v;
const lerp=(a,b,u)=>a+(b-a)*u,es=u=>{u=cl(u);return u*u*(3-2*u)},ez=u=>{u=cl(u);return u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2};
const L2=(a,b,u)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)];
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const P=d=>new Path2D(d);
const lin=(c,x0,y0,x1,y1,st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(q=>g.addColorStop(q[0],q[1]));return g};
/* pinceau du C1 (20-p1-bridge-decor.js), tel quel : touches clippées dans la forme */
const brush=(c,path,box,n,col,seed,ang,len,w)=>{const r=rnd(seed);c.save();c.clip(path);c.lineCap='round';for(let i=0;i<n;i++){const x=box[0]+r()*box[2],y=box[1]+r()*box[3],l=len*(.4+r()),a=ang+(r()-.5)*.5;c.strokeStyle=col;c.globalAlpha=.25+r()*.75;c.lineWidth=w*(.4+r());c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a)*l*.5+(r()-.5)*5,y+Math.sin(a)*l*.5,x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}c.restore()};
const poly=(c,pts,col)=>{c.fillStyle=col;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()};
const strk=(c,pts,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()};

/* palette du chapitre : bleu-blanc pâle mat */
const C={rim:'rgba(226,238,248,.55)',warmRim:'rgba(255,196,150,.3)',snow:'#c3d1dd',snowSh:'#8a9eb0',snowDk:'#62788c',
  robe:'#263649',robeSh:'#1a2636',robeLt:'#3c5068',robeDk:'#111a26',ice:'#2c4a63',steel:'#1a232d',frost:'#bfe4ff',skin:'#9fb0bf',skinSh:'#74879a'};

/* ---------- géométrie de la scène ---------- */
const VX=250,VY=410;           /* Veilleur : x et sol du C1 (PX 250), échelle 1 */
const BY=392;                  /* pieds des Frères : rang du fond, contre la balustrade */
const DECK_T=366,DECK_F=466;   /* arrière et bord avant de la terrasse */
const CRAN=120,NCRAN=8;        /* un contre = un cran ; 8 crans jusqu'à la porte (idée) */
const BRO0=470;                /* le Frère du cran n se tient à BRO0 + n*CRAN (monde) : le Frère actif est toujours devant le Veilleur */
const END=BRO0+NCRAN*CRAN+90;  /* mur des archives (monde) */
const BROS=Array.from({length:NCRAN},(_,i)=>({wx:BRO0+i*CRAN,v:i%3,s:[1,.96,1.03][i%3],dy:[0,-6,3][i%3]}));

/* ---------- calques fixes ---------- */
let L={};
function build(){
  /* ciel nocturne froid, lune mate (moins vive que la lanterne), étoiles rares */
  L.sky=LB.cacheLayer(W,H,c=>{const r=rnd(5);
    c.fillStyle=lin(c,0,0,0,380,[[0,'#0a1019'],[.4,'#22324a'],[.72,'#5e7489'],[1,'#a4b6c6']]);c.fillRect(0,0,W,H);
    for(let i=0;i<110;i++){const x=r()*W,y=r()*r()*240;c.fillStyle='rgba(214,228,240,'+(.12+r()*.45)+')';c.fillRect(x,y,r()<.9?1:2,1)}
    const moon=new Path2D();moon.arc(676,168,118,0,TAU);
    c.fillStyle=lin(c,0,50,0,286,[[0,'#9eacba'],[.6,'#8393a4'],[1,'#66778a']]);c.fill(moon);
    brush(c,moon,[558,50,236,236],70,'rgba(84,100,122,.2)',9,0,60,10);
    c.strokeStyle='rgba(226,238,248,.25)';c.lineWidth=1.5;c.beginPath();c.arc(676,168,117,-2.4,-.3);c.stroke();
  },{k:1});
  /* cimes de glace (parallaxe lente) : trois crêtes, la plus loin fondue dans la brume */
  L.far=LB.cacheLayer(1300,H,c=>{
    /* pics : flanc éclairé (côté lune) et flanc d'ombre, neige au sommet clippée dans le pic, liseré sur l'arête */
    const range=(base,hmin,hmax,wmin,wmax,seed,cols)=>{const r=rnd(seed);let x=-40;while(x<1340){const w=wmin+r()*(wmax-wmin),h=hmin+r()*(hmax-hmin),px=x+w*(.4+r()*.2),top=base-h;
        const pk=new Path2D();pk.moveTo(x,base+40);pk.lineTo(px-w*.08,top+h*.08);pk.lineTo(px,top);pk.lineTo(px+w*.1,top+h*.1);pk.lineTo(x+w,base+40);pk.closePath();
        c.fillStyle=cols[0];c.fill(pk);c.save();c.clip(pk);
        c.fillStyle=cols[1];c.fill(P('M'+px+' '+top+'L'+(px+w*.1)+' '+(top+h*.1)+'L'+(x+w)+' '+(base+40)+'L'+(px+w*.05)+' '+(base+40)+'Z'));
        c.fillStyle=cols[2];c.fill(P('M'+(x-10)+' '+(top+h*.34)+'L'+px+' '+(top-4)+'L'+(x+w+10)+' '+(top+h*.38)+'L'+(px+w*.14)+' '+(top+h*.3)+'L'+(px+w*.02)+' '+(top+h*.42)+'L'+(px-w*.12)+' '+(top+h*.3)+'Z'));
        brush(c,pk,[x,top,w,h],18,cols[3],seed+x|0,-1,20,3);c.restore();
        c.strokeStyle='rgba(226,238,248,.18)';c.lineWidth=1;c.beginPath();c.moveTo(px-w*.08,top+h*.08);c.lineTo(px,top);c.stroke();
        x+=w*(.55+r()*.3)}};
    range(330,110,190,120,200,3,['#3e5064','#33445a','#6b8197','rgba(150,172,194,.18)']);
    c.fillStyle=lin(c,0,200,0,340,[[0,'rgba(150,170,190,0)'],[1,'rgba(150,170,190,.45)']]);c.fillRect(0,200,1300,340);
    range(352,60,110,90,160,8,['#2c3c4f','#243243','#526a82','rgba(130,152,176,.15)']);
    c.fillStyle=lin(c,0,260,0,360,[[0,'rgba(150,170,190,0)'],[1,'rgba(150,170,190,.4)']]);c.fillRect(0,260,1300,280);
  },{k:1});
  /* terrasse : tuile de 960 qui se répète (balustrade, dalles à arête éclairée, congères, face de pierre) */
  L.deck=LB.cacheLayer(W,H,c=>{const r=rnd(17);
    /* balustrade : socle, fûts, main courante, neige dessus */
    c.fillStyle='#1a2532';c.fillRect(0,DECK_T-10,W,12);
    for(let x=0;x<W;x+=24){const px=x+12;c.fillStyle=(x/24)%4===0?'#26344a':'#202d3d';
      c.fill(P('M'+(px-5)+' '+(DECK_T-10)+'Q'+(px-8)+' '+(DECK_T-26)+' '+(px-4)+' '+(DECK_T-34)+'L'+(px+4)+' '+(DECK_T-34)+'Q'+(px+8)+' '+(DECK_T-26)+' '+(px+5)+' '+(DECK_T-10)+'Z'));
      c.strokeStyle=C.rim;c.lineWidth=1;c.beginPath();c.moveTo(px+4,DECK_T-33);c.quadraticCurveTo(px+8,DECK_T-26,px+5,DECK_T-11);c.stroke()}
    for(let x=0;x<W;x+=96){c.fillStyle='#2a394c';c.fillRect(x,DECK_T-50,18,42);c.fillStyle='#1a2532';c.fillRect(x+12,DECK_T-50,6,42);c.fillStyle=C.snow;c.beginPath();c.ellipse(x+9,DECK_T-52,13,4.5,0,0,TAU);c.fill()}
    const rail=P('M0 '+(DECK_T-44)+'H'+W+'V'+(DECK_T-34)+'H0Z');c.fillStyle='#2c3b4e';c.fill(rail);brush(c,rail,[0,DECK_T-46,W,14],80,'rgba(24,36,50,.4)',2,0,30,2);
    c.fillStyle=C.snow;let x=0;while(x<W){const w=30+r()*60;c.beginPath();c.ellipse(x+w/2,DECK_T-45,w/2+4,3+r()*2.5,0,Math.PI,TAU);c.fill();x+=w}
    c.fillStyle=C.rim;c.fillRect(0,DECK_T-45,W,1);
    /* fin de vie : une travée de la rambarde effondrée, ses morceaux dans la neige */
    c.clearRect(408,DECK_T-56,62,46);
    c.fillStyle='#41566b';c.fill(P('M406 '+(DECK_T-44)+'L414 '+(DECK_T-44)+'L418 '+(DECK_T-38)+'L410 '+(DECK_T-34)+'L406 '+(DECK_T-34)+'Z'));
    c.fill(P('M472 '+(DECK_T-44)+'L464 '+(DECK_T-41)+'L468 '+(DECK_T-34)+'L472 '+(DECK_T-34)+'Z'));
    c.fillStyle='#33445a';c.fill(P('M430 '+(DECK_T-10)+'L433 '+(DECK_T-20)+'L438 '+(DECK_T-16)+'L440 '+(DECK_T-10)+'Z'));
    /* statues sur la rambarde : veilleurs de pierre encapuchonnés, lanterne de pierre contre la poitrine ; l'une a perdu sa tête */
    const statue=(x0,broken,sd)=>{const r2=rnd(sd),x=0,y=0;c.save();c.translate(x0,DECK_T-50);c.scale(1.7,1.7);
      c.fillStyle='#34465a';c.fillRect(x-17,y-10,34,12);c.fillStyle='#41566b';c.fillRect(x-14,y-14,28,5);c.fillStyle='rgba(214,228,240,.2)';c.fillRect(x-17,y-10,34,1.3);
      const body=P('M'+(x-15)+' '+(y-14)+'Q'+(x-16)+' '+(y-46)+' '+(x-10)+' '+(y-62)+'L'+(x+10)+' '+(y-62)+'Q'+(x+16)+' '+(y-46)+' '+(x+15)+' '+(y-14)+'Z');
      c.fillStyle='#46596d';c.fill(body);c.save();c.clip(body);c.fillStyle='#34465a';c.fillRect(x-16,y-64,10,52);c.fillStyle='#566b80';c.fillRect(x+8,y-64,8,52);
      brush(c,body,[x-16,y-64,32,52],18,'rgba(16,26,38,.4)',sd,-Math.PI/2,16,2);c.restore();
      c.strokeStyle=C.rim;c.lineWidth=1.3;c.beginPath();c.moveTo(x+10,y-62);c.quadraticCurveTo(x+16,y-46,x+15,y-14);c.stroke();
      /* lanterne de pierre tenue à deux mains */
      c.fillStyle='#3a4c5f';c.fillRect(x-6,y-44,12,15);c.fillStyle='#1c2733';c.fillRect(x-3.5,y-41,7,9);c.fillStyle='#566b80';c.fillRect(x-8,y-46,16,3);
      if(!broken){const hd=P('M'+(x-11)+' '+(y-60)+'Q'+(x-12)+' '+(y-80)+' '+(x+1)+' '+(y-86)+'Q'+(x+13)+' '+(y-80)+' '+(x+11)+' '+(y-60)+'Z');
        c.fillStyle='#41566b';c.fill(hd);c.fillStyle='#0f1720';c.beginPath();c.ellipse(x-3,y-70,5,7,0,0,TAU);c.fill();
        c.strokeStyle=C.rim;c.beginPath();c.moveTo(x+1,y-86);c.quadraticCurveTo(x+13,y-80,x+11,y-62);c.stroke();
        c.fillStyle=C.snow;c.beginPath();c.ellipse(x+1,y-85,8,3,0,Math.PI,TAU);c.fill()}
      else{/* cou cassé, arête claire de la cassure */c.fillStyle='#566b80';c.fill(P('M'+(x-10)+' '+(y-62)+'L'+(x-4)+' '+(y-67)+'L'+(x+3)+' '+(y-63)+'L'+(x+10)+' '+(y-66)+'L'+(x+10)+' '+(y-62)+'Z'));
        c.save();c.setTransform(1,0,0,1,0,0);c.restore()}
      /* neige sur les épaules, glaçons au socle */
      c.fillStyle=C.snow;c.beginPath();c.ellipse(x-9,y-61,7,2.6,0,Math.PI,TAU);c.fill();c.beginPath();c.ellipse(x+9,y-61,7,2.6,0,Math.PI,TAU);c.fill();
      for(let k=0;k<5;k++){const ix=x-14+k*7;c.fillStyle='#5f7d96';c.beginPath();c.moveTo(ix-2,y+2);c.lineTo(ix+2,y+2);c.lineTo(ix,y+6+r2()*8);c.fill()}c.restore()};
    statue(192,false,301);statue(672,true,302);
    /* la tête tombée de la statue, dans la neige au pied de la rambarde */
    c.fillStyle='#3e5064';c.beginPath();c.ellipse(712,DECK_T+6,13,10,.4,0,TAU);c.fill();c.fillStyle='#0f1720';c.beginPath();c.ellipse(707,DECK_T+8,5,6,.4,0,TAU);c.fill();c.fillStyle=C.snow;c.beginPath();c.ellipse(714,DECK_T-2,11,3,0,Math.PI,TAU);c.fill();
    /* dalles : rangées en perspective douce, arête claire en haut, neige dans les joints */
    const floor=P('M0 '+DECK_T+'H'+W+'V'+DECK_F+'H0Z');
    c.fillStyle=lin(c,0,DECK_T,0,DECK_F,[[0,'#93a6b7'],[1,'#73889c']]);c.fill(floor);
    c.save();c.clip(floor);let y=DECK_T;const rows=[14,16,19,22,26];
    for(let i=0;i<rows.length;i++){const h=rows[i];let x=-((i*37)%60);while(x<W){const w=50+r()*60+i*8;
      c.fillStyle=['#8a9eb0','#8297aa','#93a6b7','#7a8fa3'][r()*4|0];c.beginPath();c.roundRect(x+1.5,y+1.5,w-3,h-3,3);c.fill();
      c.fillStyle='rgba(214,228,240,.18)';c.fillRect(x+4,y+2,w-10,1.4);
      if(r()<.35){c.fillStyle='rgba(195,209,221,.55)';c.beginPath();c.ellipse(x+w*r(),y+h-2,10+r()*20,2.2,0,0,TAU);c.fill()}
      x+=w}y+=h}
    brush(c,floor,[0,DECK_T,W,DECK_F-DECK_T],200,'rgba(52,70,90,.3)',31,0,24,3);
    /* congères le long de la balustrade */
    x=0;while(x<W){const w=60+r()*90;c.fillStyle=C.snowSh;c.beginPath();c.ellipse(x+w/2,DECK_T+3,w/2,7+r()*4,0,Math.PI,TAU);c.fill();c.fillStyle=C.snow;c.beginPath();c.ellipse(x+w/2,DECK_T+1,w/2-6,5+r()*3,0,Math.PI,TAU);c.fill();x+=w+r()*80}
    c.restore();
    /* bord avant : couronnement neigeux, puis face de pierre qui plonge dans le vide */
    c.fillStyle=C.snow;x=0;while(x<W){const w=40+r()*70;c.beginPath();c.ellipse(x+w/2,DECK_F,w/2+6,4+r()*3,0,0,TAU);c.fill();x+=w}
    c.fillStyle=C.rim;c.fillRect(0,DECK_F-4,W,1);
    const face=P('M0 '+(DECK_F+3)+'H'+W+'V'+H+'H0Z');c.fillStyle=lin(c,0,DECK_F,0,H,[[0,'#2c3b4c'],[1,'#121a24']]);c.fill(face);
    c.save();c.clip(face);y=DECK_F+5;for(let row=0;row<5;row++){let x=-r()*50;const h=15+r()*4;while(x<W){const w=34+r()*50;c.fillStyle='rgba('+(r()<.5?'110,134,158':'8,14,22')+','+(.1+r()*.2)+')';c.beginPath();c.roundRect(x+1.5,y+1.5,w-3,h-3,3);c.fill();x+=w}y+=h}
    /* stalactites de glace sous le bord */
    for(let x=6;x<W;x+=18+r()*26){const h=6+r()*20;c.fillStyle=r()<.5?'#5f7d96':'#4a6680';c.beginPath();c.moveTo(x-3,DECK_F+3);c.lineTo(x+3,DECK_F+3);c.lineTo(x+.5,DECK_F+3+h);c.fill()}
    c.restore();
  },{k:1});
  /* façade de la tour au bout de la terrasse : parallèle à l'écran, posée sur l'arrière de la terrasse (comme la balustrade) ;
     la porte s'ouvre de face, la terrasse passe devant. Origine du calque = angle de la tour (wx). */
  L.wall=LB.cacheLayer(520,H,c=>{const r=rnd(41);c.translate(40,0);const Y=DECK_T+2;
    const wall=P('M0 0H480V'+Y+'H0Z');c.fillStyle=lin(c,0,0,480,0,[[0,'#2c3a4a'],[.3,'#232f3d'],[1,'#141c26']]);c.fill(wall);
    c.save();c.clip(wall);let y=Y;for(let row=0;row<20;row++){const h=24+r()*6;y-=h;let x=-r()*60;while(x<480){const w=46+r()*60;c.fillStyle=['#2f3e4f','#283646','#344557','#25323f'][r()*4|0];c.beginPath();c.roundRect(x+2,y+2,w-4,h-4,3);c.fill();
      c.fillStyle='rgba(214,228,240,.1)';c.fillRect(x+4,y+3,w-10,1.2);if(r()<.3){c.fillStyle='rgba(195,209,221,.35)';c.fillRect(x+4,y+h-5,w*.5,2.2)}x+=w}}
    brush(c,wall,[0,0,480,Y],220,'rgba(10,16,24,.35)',43,0,18,3);c.restore();
    /* angle de la tour : chaînage de pierres plus claires, liseré côté lune */
    for(let yy=Y;yy>0;yy-=28){const w=(yy/28|0)%2?22:14;c.fillStyle='#3a4b5e';c.fillRect(0,yy-26,w,25);c.fillStyle='rgba(214,228,240,.14)';c.fillRect(0,yy-26,w,1.3)}
    c.fillStyle=C.rim;c.fillRect(0,0,1.5,Y);
    /* porte : ogive de face, encadrement de claveaux, battants ferrés */
    const dx=96,dw=124,top=Y-196,sp=top+64;
    const ogive=(m)=>P('M'+(dx-m)+' '+Y+'V'+sp+'Q'+(dx-m)+' '+(top-m*.6)+' '+(dx+dw/2)+' '+(top-m*1.4)+'Q'+(dx+dw+m)+' '+(top-m*.6)+' '+(dx+dw+m)+' '+sp+'V'+Y+'Z');
    const fr=ogive(14);c.fillStyle='#3a4b5e';c.fill(fr);c.save();c.clip(fr);
    for(let k=0;k<14;k++){const a=Math.PI+k*Math.PI/13;c.strokeStyle='rgba(16,24,34,.55)';c.lineWidth=1.5;c.beginPath();c.moveTo(dx+dw/2+Math.cos(a)*40,sp+Math.sin(a)*60);c.lineTo(dx+dw/2+Math.cos(a)*120,sp+Math.sin(a)*140);c.stroke()}
    for(let yy=sp;yy<Y;yy+=26){c.fillRect(0,0,0,0);c.strokeStyle='rgba(16,24,34,.55)';c.beginPath();c.moveTo(dx-14,yy);c.lineTo(dx,yy);c.moveTo(dx+dw,yy);c.lineTo(dx+dw+14,yy);c.stroke()}
    c.restore();
    c.strokeStyle=C.rim;c.lineWidth=1.5;c.beginPath();c.moveTo(dx-14,Y);c.lineTo(dx-14,sp);c.quadraticCurveTo(dx-14,top-8,dx+dw/2,top-20);c.stroke();
    /* embrasure : l'intérieur des archives, sombre ; quelques rayonnages devinés (visibles quand les battants s'ouvrent) */
    const door=ogive(0);c.fillStyle='#070b10';c.fill(door);c.save();c.clip(door);
    /* au fond, l'escalier des archives à peine éclairé par la lune : quelques marches, rien d'autre */
    for(let k=0;k<6;k++){const yy=Y-8-k*11,w=dw*.5-k*6;c.fillStyle='rgba(70,92,116,'+(.22-k*.03)+')';c.fillRect(dx+dw/2-w/2,yy,w,2)}
    c.restore();
    /* givre au bas des battants, neige sur l'encadrement */
    c.fillStyle='rgba(195,209,221,.6)';c.beginPath();c.ellipse(dx+dw/2,Y,dw*.55,6,0,Math.PI,TAU);c.fill();
    c.fillStyle=C.snow;c.beginPath();c.ellipse(dx+dw/2,top-22,16,3.5,0,Math.PI,TAU);c.fill();
    /* support du treuil (roue dessinée en direct) */
    c.fillStyle='#232f3c';c.fillRect(dx+dw+46,top+20,24,44);c.fillStyle='rgba(214,228,240,.16)';c.fillRect(dx+dw+46,top+20,24,1.3);
    /* seuil posé sur la terrasse, devant la porte (vu de face, il descend vers le joueur) */
    c.fillStyle='#46596d';c.beginPath();c.moveTo(dx-18,Y);c.lineTo(dx+dw+18,Y);c.lineTo(dx+dw+26,Y+14);c.lineTo(dx-26,Y+14);c.fill();
    c.fillStyle='#33455a';c.fillRect(dx-26,Y+14,dw+52,5);c.fillStyle='rgba(214,228,240,.22)';c.fillRect(dx-18,Y,dw+36,1.3);
  },{k:1});
  L.mist=LB.cacheLayer(64,32,c=>{const g=c.createRadialGradient(32,16,0,32,16,32);g.addColorStop(0,'rgba(176,196,214,1)');g.addColorStop(1,'rgba(176,196,214,0)');c.translate(32,16);c.scale(1,.5);c.translate(-32,-16);c.fillStyle=g;c.fillRect(0,-16,64,64)},{k:1});
  L.vig=LB.cacheLayer(W,H,c=>{const g=c.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.9);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.55)');c.fillStyle=g;c.fillRect(0,0,W,H)},{k:1});
  /* corps des Frères (sans le bras qui bouge ni la lanterne) : un calque par variante */
  L.broB=[0,1,2].map(v=>LB.cacheLayer(130,200,c=>{c.translate(66,190);broBody(c,v,0)},{k:2}));
  L.broF=[0,1,2].map(v=>LB.cacheLayer(130,200,c=>{c.translate(66,190);broBody(c,v,1)},{k:2}));
  L.broD=[0,1,2].map(v=>LB.cacheLayer(130,200,c=>{c.translate(66,190);broDos(c,v)},{k:2}));
}

/* ---------- Frère de givre : novice en robe, de trois quarts tourné vers la gauche (vers le Veilleur) ----------
   Pieds en (0,0), environ 1,4 fois la taille du Veilleur. Neige sur les épaules et la capuche, visage effacé (vide pâle). */
function broBody(c,v,front){const r=rnd(60+v*13),hd=[0,5,-3][v],ht=[0,.1,-.05][v];
  if(!front){
  /* robe en cloche, plus large au sol */
  const robe=P('M-40 0Q-33 -44 -26 -82Q-24 -100 -20 -108L-8 -116L14 -114Q24 -104 26 -88Q31 -42 38 0Q20 5 0 3Q-20 5 -40 0Z');
  c.fillStyle=C.robe;c.fill(robe);
  c.save();c.clip(robe);
  c.fillStyle=C.robeSh;c.fill(P('M-44 4Q-34 -44 -24 -86L-12 -112L-4 -60Q-8 -20 -10 6Z'));        /* plan d'ombre, face avant */
  c.fillStyle=C.robeLt;c.fill(P('M16 -112Q30 -90 31 -40L40 4L28 4Q22 -50 10 -110Z'));             /* plan éclairé, dos (côté lune) */
  c.fillStyle=C.robeDk;c.fill(P('M-2 -64Q0 -30 -5 4L3 4Q5 -30 4 -64Z'));c.fill(P('M-26 -30Q-28 -12 -30 4L-24 4Q-22 -14 -20 -30Z'));c.fill(P('M18 -40Q22 -16 24 4L29 4Q26 -18 22 -40Z'));
  brush(c,robe,[-44,-118,86,122],46,'rgba(16,26,38,.5)',71+v,-Math.PI/2,40,3);
  brush(c,robe,[-44,-118,86,122],22,'rgba(140,166,190,.22)',81+v,-Math.PI/2,30,2);
  c.restore();
  c.strokeStyle=C.rim;c.lineWidth=1.6;c.beginPath();c.moveTo(14,-114);c.quadraticCurveTo(24,-104,26,-88);c.quadraticCurveTo(31,-42,38,0);c.stroke();
  /* ceinture de corde, nœud qui pend */
  strk(c,[[-26,-72],[0,-69],[27,-66]],'#1b2530',3.4);strk(c,[[-4,-69],[-6,-54],[-3,-44]],'#1b2530',2.2);
  /* neige au bas de la robe */
  broFrost(c,v,0);
  c.fillStyle=C.snowSh;c.beginPath();c.ellipse(0,1,44,6,0,Math.PI,TAU);c.fill();c.fillStyle=C.snow;c.beginPath();c.ellipse(-2,0,37,4,0,Math.PI,TAU);c.fill();
  broFrost(c,v,3);
  return}
  /* pèlerine courte sur les épaules (couvre l'attache des bras) */
  const cape=P('M-28 -100Q-32 -86 -24 -78Q0 -72 28 -80Q32 -94 25 -106Q12 -118 -10 -117Z');
  c.fillStyle='#202f42';c.fill(cape);c.save();c.clip(cape);c.fillStyle=C.robeSh;c.fill(P('M-34 -100Q-30 -80 -18 -76L-10 -116Z'));c.fillStyle=C.robeLt;c.fill(P('M14 -116Q32 -100 28 -78L20 -78Q24 -100 8 -116Z'));
  brush(c,cape,[-32,-118,64,44],16,'rgba(16,26,38,.45)',99+v,-1.3,16,2);c.restore();
  strk(c,[[-24,-78],[0,-73],[28,-80]],'rgba(16,26,38,.6)',1.6);strk(c,[[10,-117],[25,-106],[28,-82]],C.rim,1.4);
  /* capuche pointue ; ouverture profonde tournée vers la gauche */
  c.save();c.translate(-4,-112+hd);c.rotate(ht);c.translate(4,112);
  const hood=P('M-24 -104Q-34 -132 -22 -152Q-10 -168 6 -162Q22 -152 22 -128Q20 -114 14 -110Z');
  c.fillStyle='#2a3b50';c.fill(hood);
  c.save();c.clip(hood);c.fillStyle=C.robeLt;c.fill(P('M4 -164Q24 -150 22 -118L12 -112Q16 -140 -2 -162Z'));
  brush(c,hood,[-34,-170,60,64],20,'rgba(16,26,38,.4)',91+v,-1.2,18,2);c.restore();
  c.strokeStyle=C.rim;c.lineWidth=1.6;c.beginPath();c.moveTo(-10,-166);c.quadraticCurveTo(8,-164,21,-140);c.stroke();
  /* ouverture : ombre profonde, épaisseur du tissu sur le bord arrière, vide pâle à la place des traits */
  c.fillStyle='#0a1119';c.fill(P('M-29 -108Q-35 -128 -25 -147Q-16 -151 -12 -140Q-8 -126 -13 -112Q-20 -106 -29 -108Z'));
  strk(c,[[-25,-148],[-14,-142],[-10,-126],[-14,-111]],'#4a6078',2.6);
  c.fillStyle='rgba(172,194,212,.16)';c.beginPath();c.ellipse(-21,-127,4.2,9,-.15,0,TAU);c.fill();
  broFrost(c,v,1);
  /* neige sur la capuche */
  c.fillStyle=C.snowSh;c.fill(P('M-16 -158Q-2 -170 18 -150Q4 -157 -16 -154Z'));c.fillStyle=C.snow;c.fill(P('M-14 -159Q-2 -170 16 -152Q2 -161 -14 -157Z'));
  c.restore();
  /* neige sur la pèlerine (épaules) */
  c.fillStyle=C.snowSh;c.fill(P('M6 -116Q22 -118 30 -98Q20 -106 6 -110Z'));c.fillStyle=C.snow;c.fill(P('M6 -117Q22 -120 29 -101Q19 -110 6 -113Z'));
  c.fillStyle=C.snowSh;c.fill(P('M-28 -100Q-22 -112 -10 -116Q-18 -108 -26 -96Z'));c.fillStyle=C.snow;c.fill(P('M-28 -101Q-22 -114 -11 -117Q-18 -111 -27 -99Z'));
  broFrost(c,v,2);
}
/* vue de dos (le pivot, comme celui du Colosse au C1) : mêmes matières, mêmes liserés ; capuche pointue dont la pointe retombe dans le dos */
function broDos(c,v){const hd=[0,5,-3][v];
  const robe=P('M-38 0Q-32 -44 -25 -84Q-22 -104 -14 -112L14 -112Q22 -104 25 -84Q32 -44 38 0Q19 5 0 3Q-19 5 -38 0Z');
  c.fillStyle=C.robe;c.fill(robe);c.save();c.clip(robe);
  c.fillStyle=C.robeSh;c.fill(P('M-42 4Q-34 -44 -24 -86L-12 -114L-8 -60Q-12 -20 -14 6Z'));
  c.fillStyle=C.robeLt;c.fill(P('M14 -114Q28 -90 30 -40L40 4L26 4Q22 -50 10 -112Z'));
  c.fillStyle=C.robeDk;c.fill(P('M-3 -64Q-1 -30 -4 4L4 4Q5 -30 3 -64Z'));c.fill(P('M-22 -36Q-24 -14 -26 4L-20 4Q-18 -16 -16 -36Z'));c.fill(P('M16 -36Q20 -14 22 4L27 4Q24 -16 20 -36Z'));
  brush(c,robe,[-42,-118,84,122],46,'rgba(16,26,38,.5)',171+v,-Math.PI/2,40,3);brush(c,robe,[-42,-118,84,122],20,'rgba(140,166,190,.22)',181+v,-Math.PI/2,30,2);c.restore();
  c.strokeStyle=C.rim;c.lineWidth=1.6;c.beginPath();c.moveTo(14,-112);c.quadraticCurveTo(25,-100,25,-84);c.quadraticCurveTo(32,-44,38,0);c.stroke();
  strk(c,[[-25,-70],[0,-68],[25,-70]],'#1b2530',3.4);
  c.fillStyle=C.snowSh;c.beginPath();c.ellipse(0,1,42,6,0,Math.PI,TAU);c.fill();c.fillStyle=C.snow;c.beginPath();c.ellipse(0,0,36,4,0,Math.PI,TAU);c.fill();
  const cape=P('M-29 -98Q-31 -82 -23 -76Q0 -70 23 -76Q31 -82 29 -98Q15 -117 0 -117Q-15 -117 -29 -98Z');
  c.fillStyle='#202f42';c.fill(cape);c.save();c.clip(cape);c.fillStyle=C.robeSh;c.fill(P('M-32 -100Q-30 -80 -18 -74L-8 -118Z'));c.fillStyle=C.robeLt;c.fill(P('M10 -118Q32 -100 26 -74L18 -74Q22 -100 4 -118Z'));c.restore();
  strk(c,[[-23,-76],[0,-71],[23,-76]],'rgba(16,26,38,.6)',1.6);strk(c,[[6,-117],[22,-106],[29,-90]],C.rim,1.4);
  c.save();c.translate(0,hd);
  const hood=P('M-17 -106Q-24 -134 -9 -154Q0 -167 9 -154Q24 -134 17 -106Z');c.fillStyle='#2a3b50';c.fill(hood);
  c.save();c.clip(hood);c.fillStyle=C.robeSh;c.fill(P('M-20 -104Q-22 -134 -8 -156L-4 -104Z'));c.fillStyle=C.robeLt;c.fill(P('M6 -158Q22 -136 16 -106L10 -106Q14 -134 2 -158Z'));c.restore();
  c.strokeStyle=C.rim;c.lineWidth=1.6;c.beginPath();c.moveTo(2,-164);c.quadraticCurveTo(22,-138,17,-108);c.stroke();
  /* pointe de la capuche qui retombe dans le dos */
  c.fillStyle='#1d2b3d';c.fill(P('M-4 -150Q-8 -122 -3 -92L4 -92Q6 -122 4 -150Z'));
  c.fillStyle=C.snowSh;c.fill(P('M-12 -152Q0 -170 12 -152Q0 -158 -12 -150Z'));c.fillStyle=C.snow;c.fill(P('M-10 -153Q0 -170 10 -154Q0 -160 -10 -152Z'));
  c.restore();
  c.fillStyle=C.snowSh;c.fill(P('M6 -117Q22 -118 30 -98Q20 -106 6 -111Z'));c.fillStyle=C.snow;c.fill(P('M6 -118Q22 -120 29 -101Q19 -110 6 -114Z'));
  c.fillStyle=C.snowSh;c.fill(P('M-6 -117Q-22 -118 -30 -98Q-20 -106 -6 -111Z'));c.fillStyle=C.snow;c.fill(P('M-6 -118Q-22 -120 -29 -101Q-19 -110 -6 -114Z'));
  broFrost(c,v,0);broFrost(c,v,3);broFrost(c,v,2);c.save();c.scale(-1,1);broFrost(c,v,2);c.restore();
}
/* pivot : de côté, écrasé, de dos, puis de l'autre côté (même découpage que col3Tourn du C1) ; u de 0 à 1, de fs vers fe */
function broTurn(u,fs,fe){if(u<=0)return{face:fs,etr:1};if(u>=1)return{face:fe,etr:1};
  if(u<.28)return{face:fs,etr:1-.42*ez(u/.28)};
  if(u<.72)return{dos:1,etr:.82+.18*Math.sin((u-.28)/.44*Math.PI)};
  return{face:fe,etr:.58+.42*ez((u-.72)/.28)}}
/* bras : deux bras ; épaules sous la pèlerine ; coude calculé (deux segments), toujours plié vers le bas.
   Gestes : rest (mains jointes, la main lointaine tient la lanterne), lift (la lanterne levée à deux mains, devant la poitrine),
   down (la main proche paume vers le sol), reach (la main proche, paume vers le haut). */
const SH_N=[-18,-102],SH_F=[8,-106],UA=26,FA=28;
const POSE={rest:{hn:[-22,-62],hf:[-13,-64],palm:'hold'},lift:{hn:[-50,-94],hf:[-42,-96],palm:'hold'},down:{hn:[-52,-46],hf:[-13,-64],palm:'down'}};
const mixPose=(a,b,u)=>({hn:L2(a.hn,b.hn,u),hf:L2(a.hf,b.hf,u),palm:u>.35?b.palm:a.palm});
function ik(S,Hd){let d=[Hd[0]-S[0],Hd[1]-S[1]],l=Math.hypot(d[0],d[1])||1;const mx=UA+FA-1.5;let H=Hd;if(l>mx){H=[S[0]+d[0]/l*mx,S[1]+d[1]/l*mx];l=mx}
  const ca=cl((UA*UA+l*l-FA*FA)/(2*UA*l),-1,1),al=Math.acos(ca),a0=Math.atan2(H[1]-S[1],H[0]-S[0]);
  const e1=[S[0]+Math.cos(a0+al)*UA,S[1]+Math.sin(a0+al)*UA],e2=[S[0]+Math.cos(a0-al)*UA,S[1]+Math.sin(a0-al)*UA];
  return{E:e1[1]>e2[1]?e1:e2,H}}
function hand(c,H,dir,palm,col,sh){c.save();c.translate(H[0],H[1]);c.rotate(Math.atan2(dir[1],dir[0]));if(dir[0]<0){c.scale(1,-1)}
  c.fillStyle=sh;c.beginPath();c.ellipse(1,0,5.6,4,0,0,TAU);c.fill();c.fillStyle=col;c.beginPath();c.ellipse(1.5,-.8,4.6,3,0,0,TAU);c.fill();
  if(palm==='up'){for(let k=0;k<4;k++)strk(c,[[4,-2+k*1.3],[9,-3.5+k*1.3],[11.5,-6+k*1.3]],k%2?sh:col,1.9);strk(c,[[1,-3],[5,-7]],col,1.9)}
  else if(palm==='down'){for(let k=0;k<4;k++)strk(c,[[4,-2+k*1.3],[10,k*1.6],[12,3+k*1.6]],k%2?sh:col,1.9)}
  c.restore()}
function sleeve(c,S,E,H,col,sh,rim){const C2=L2(E,H,.8),nrm=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;return[-dy/l,dx/l]};
  const n1=nrm(S,E),n2=nrm(E,C2),ne=[(n1[0]+n2[0])/2,(n1[1]+n2[1])/2],off=(p,n,w)=>[p[0]+n[0]*w,p[1]+n[1]*w];
  const L_=[off(S,n1,8),off(E,ne,7),off(C2,n2,10)],R_=[off(S,n1,-8),off(E,ne,-7),off(C2,n2,-10)];
  /* le pan de la manche pend sous l'avant-bras (côté le plus bas) */
  const lo=L_[2][1]>R_[2][1]?L_:R_;poly(c,[lo[1],lo[2],[lo[2][0]+2,lo[2][1]+12],L2(lo[1],lo[2],.35)],sh);
  poly(c,L_.concat(R_.slice().reverse()),col);
  /* moitié basse dans l'ombre : la manche se détache du fond par ses deux tons et son liseré */
  const mid=[L2(L_[0],R_[0],.5),L2(L_[1],R_[1],.5),L2(L_[2],R_[2],.5)];poly(c,lo.concat(mid.slice().reverse()),sh);
  poly(c,[L_[2],R_[2],L2(R_[2],R_[1],.25),L2(L_[2],L_[1],.25)],sh);
  if(rim){const hi=lo===L_?R_:L_;strk(c,hi,rim,1.6)}}
function broArms(c,pz,t,o){
  /* bras lointain (plus sombre), puis la lanterne qu'il tient, puis le bras proche */
  const f=ik(SH_F,pz.hf);sleeve(c,SH_F,f.E,f.H,'#1c2a3b','#111a26',null);hand(c,f.H,[f.H[0]-f.E[0],f.H[1]-f.E[1]],'hold','#7d8e9d','#5f7082');
  const lp=[f.H[0]-1,f.H[1]+15];strk(c,[f.H,[lp[0],lp[1]-9]],C.steel,1.4);broLantern(c,lp,o.w||0,o.br||0,t);
  const n=ik(SH_N,pz.hn);sleeve(c,SH_N,n.E,n.H,'#34485f','#18232f','rgba(226,238,248,.6)');hand(c,n.H,[n.H[0]-n.E[0],n.H[1]-n.E[1]],pz.palm,C.skin,C.skinSh);
  return{hn:n.H,lant:lp}}
/* lanterne de glace des novices : éteinte, pleine de glace ; w = blanchit (annonce), br = brisée (0 à 1) */
function broLantern(c,at,w,br,t){if(br>=1)return;c.save();c.translate(at[0],at[1]+Math.sin(t*1.3)*.6);
  if(br>0){c.globalAlpha=1-br}
  poly(c,[[-6,-8],[6,-8],[7,7],[-7,7]],w>0?lerpCol([111,147,174],[191,228,255],w):'#6f93ae');
  poly(c,[[-6,-8],[0,-8],[-1,7],[-7,7]],w>0?lerpCol([84,118,146],[160,206,236],w):'#54768f');
  c.fillStyle=C.steel;c.fillRect(-8,-11,16,3.5);c.fillRect(-8,7,16,3);c.fillRect(-1,-8,2,15);
  c.fillStyle='rgba(226,238,248,.45)';c.fillRect(-7.5,-11,15,1.2);
  if(w>.4){const s=(w-.4)/.6*5;star(c,0,-1,s,4,t*.5,'rgba(236,246,252,.95)')}
  c.restore()}
function lerpCol(a,b,u){u=cl(u);return'rgb('+a.map((v,i)=>Math.round(lerp(v,b[i],u))).join(',')+')'}
function star(c,x,y,r,n,rot,col){c.fillStyle=col;c.beginPath();for(let i=0;i<n*2;i++){const a=rot+i*Math.PI/n,rr=i%2?r*.3:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}c.closePath();c.fill()}
/* un Frère complet ; o : {hand, open, w (lanterne qui blanchit), br (lanterne brisée), shake} */
function drawBro(c,x,y,b,o,t){o=o||{};x+=o.dx||0;const s=b.s,pz=o.pose||POSE.rest,fc=o.face==null?1:o.face,fx=Math.sign(fc||1)*(o.etr==null?1:o.etr);
  c.save();c.translate(x+(o.shake?Math.sin(t*60)*o.shake:0),y+b.dy-(o.bob||0));c.scale(s*fx,s);
  c.fillStyle='rgba(6,12,20,.35)';c.beginPath();c.ellipse(2,2,40,6,0,0,TAU);c.fill();
  if(o.dos){c.drawImage(L.broD[b.v],-66,-190,130,200);c.restore();return{hand:[x,y-80],lant:[x,y-60],chest:[x,y-90],mouth:null}}
  c.drawImage(L.broB[b.v],-66,-190,130,200);
  const a=broArms(c,pz,t,o);
  c.drawImage(L.broF[b.v],-66,-190,130,200);
  c.restore();
  /* coordonnées monde de la main proche et de la lanterne (pour les sorts) */
  const W_=p=>[x+p[0]*s*fx,y+b.dy+p[1]*s];return{hand:W_(a.hn),lant:W_(a.lant),chest:W_([-8,-90]),mouth:W_([-22,-126])}}
/* buée : petites bouffées pâles qui montent devant la capuche quand un Frère parle */
function breath(c,m,d,dir){if(!m||d<0||d>1.4)return;for(let k=0;k<3;k++){const u=cl((d-k*.12)/1.1);if(u<=0||u>=1)continue;c.fillStyle='rgba(206,220,232,'+(.45*(1-u))+')';c.beginPath();c.ellipse(m[0]-dir*(6+u*22+k*4),m[1]-u*14-k*2,3+u*6,2+u*3.5,0,0,TAU);c.fill()}}

/* ---------- vivant : neige, brume ---------- */
const FLAKES=(()=>{const r=rnd(77);return Array.from({length:150},()=>({x:r()*W,y:r()*H,z:.3+r()*.9,s:r()*6.28,v:14+r()*22}))})();
function snow(c,t,cam){for(const f of FLAKES){const y=(f.y+t*f.v*f.z)%(H+10)-5,x=((f.x+Math.sin(t*.7+f.s)*12*f.z-cam*f.z*.6)%W+W)%W,r=.7+f.z*1.3;
  c.fillStyle='rgba(214,228,240,'+(.25+f.z*.45)+')';c.fillRect(x-r/2,y-r/2,r,r)}}
const MIST=(()=>{const r=rnd(100);return[0,1].map(b=>Array.from({length:8},()=>({x:r()*1300,y:(b?452:356)+(r()-.5)*30,w:140+r()*200,h:b?22:40,a:b?.16:.26})))})();
function mist(c,t,cam,band){if(band===1)fore(c,t,cam);c.save();for(const m of MIST[band]){const x=((m.x-cam*(band?1:.4)+t*(band?6:10))%1300+1300)%1300-170;c.globalAlpha=m.a;c.drawImage(L.mist,x-m.w,m.y-m.h,m.w*2,m.h*2)}c.restore()}

/* ---------- décor composé ---------- */
/* réverbères : fût de fer derrière la rambarde, potence, lanterne éteinte pleine de glace au bout d'une chaîne, qui se balance */
const POSTS=[300,780,1260,1740];
function lampPost(c,x,t,i){const base=DECK_T-6,top=150;
  c.fillStyle='#1a232d';c.fillRect(x-4,top,8,base-top);c.fillStyle='rgba(159,184,204,.35)';c.fillRect(x+2,top,1.2,base-top);
  c.fillStyle='#232f3c';c.fillRect(x-7,base-14,14,14);c.fillRect(x-6,top-4,12,6);
  /* potence courbe vers la gauche, volute */
  strk(c,[[x,top+6],[x-18,top+2],[x-34,top+8]],'#1a232d',3.4);strk(c,[[x-4,top+22],[x-16,top+10]],'#1a232d',2.2);
  c.fillStyle=C.snow;c.beginPath();c.ellipse(x-16,top+1,12,2.4,-.1,Math.PI,TAU);c.fill();c.beginPath();c.ellipse(x,top-4,7,2.4,0,Math.PI,TAU);c.fill();
  /* balancement : vent lent + rafale ; la lanterne pend sous la potence */
  const g=.5+.5*Math.sin(t*.37+i*1.7),a=Math.sin(t*1.25+i)*(.06+.12*g);const px=x-34,py=top+8,len=34;
  const lx=px+Math.sin(a)*len,ly=py+Math.cos(a)*len;strk(c,[[px,py],[lx,ly-8]],C.steel,1.4);
  c.save();c.translate(lx,ly);c.rotate(a);
  c.fillStyle='#1a232d';c.beginPath();c.moveTo(-8,-6);c.lineTo(0,-12);c.lineTo(8,-6);c.fill();
  poly(c,[[-7,-6],[7,-6],[6,12],[-6,12]],'#4f7190');poly(c,[[-7,-6],[0,-6],[0,12],[-6,12]],'#3c5a76');
  c.fillStyle='rgba(191,228,255,.35)';c.fillRect(-4,0,3,8);c.fillStyle='#1a232d';c.fillRect(-8,12,16,3);c.fillRect(-1,-6,2,18);
  for(let k=0;k<3;k++){c.fillStyle='#6f93ae';c.beginPath();c.moveTo(-6+k*5,15);c.lineTo(-3+k*5,15);c.lineTo(-4.5+k*5,21+k%2*4);c.fill()}
  c.restore();
  /* bannière gelée, déchirée, raide : elle ne bouge presque plus */
  if(i%2===0){const bx=x+3,by=top+16,f=Math.sin(t*2.1+i)*1.2*g;c.fillStyle='#2c3e52';
    c.fill(P('M'+bx+' '+by+'L'+(bx+26)+' '+(by+2+f*.3)+'L'+(bx+28+f)+' '+(by+56)+'L'+(bx+20+f)+' '+(by+48)+'L'+(bx+16+f)+' '+(by+64)+'L'+(bx+9+f*.6)+' '+(by+50)+'L'+(bx+2)+' '+(by+60)+'Z'));
    c.fillStyle='#22324a';c.fill(P('M'+(bx+14)+' '+by+'L'+(bx+26)+' '+(by+2)+'L'+(bx+28+f)+' '+(by+56)+'L'+(bx+20+f)+' '+(by+48)+'Z'));
    c.strokeStyle='rgba(159,184,204,.45)';c.lineWidth=1.2;c.beginPath();c.arc(bx+14,by+24,6,0,TAU);c.stroke();
    c.fillStyle=C.snow;c.fillRect(bx,by-2,27,2.5);for(let k=0;k<4;k++){c.fillStyle='#6f93ae';c.beginPath();c.moveTo(bx+3+k*7,by+56-k%2*6);c.lineTo(bx+6+k*7,by+56-k%2*6);c.lineTo(bx+4.5+k*7,by+63);c.fill()}}}
/* rafales : traînées de neige soufflée au ras des dalles, par vagues */
function gusts(c,t,cam){const g=Math.max(0,Math.sin(t*.37));if(g<.2)return;const r=rnd(9);c.save();
  for(let i=0;i<14;i++){const y=DECK_T+8+r()*(DECK_F-DECK_T-12),sp=180+r()*140,x=((r()*1400-t*sp-cam)%1400+1400)%1400-200,l=30+r()*60;
    c.globalAlpha=(g-.2)*.5*(.4+r()*.6);c.fillStyle='#c3d1dd';c.fillRect(x,y,l,1.4);c.fillRect(x+l*.3,y-2,l*.4,1)}c.restore()}
function decor(c,t,cam,ds){
  c.drawImage(L.sky,0,0,W,H);moonClouds(c,t);
  c.globalAlpha=.75;c.drawImage(L.far,-cam*.12-60,0,1300,H);c.globalAlpha=1;
  mist(c,t,cam,0);
  midPlane(c,t,cam);
  const off=((cam%W)+W)%W;c.drawImage(L.deck,-off,0,W,H);c.drawImage(L.deck,W-off,0,W,H);
  floorP(c,cam);balVolume(c,cam);
  POSTS.forEach((px,i)=>{const x=px-cam;if(x>-60&&x<W+60&&x<END-cam-30)lampPost(c,x,t,i)});
  const wx=END-cam;if(wx<W+40){c.drawImage(L.wall,wx-40,0,520,H);wallVolume(c,wx);doorMech(c,t,wx,ds||{pull:0,open:0,lt:-9})}
  gusts(c,t,cam);
}

/* ---------- Veilleur (jeu, tel quel) ---------- */
function hero(c,T,x,pose,o){c.fillStyle='rgba(6,12,20,.4)';c.beginPath();c.ellipse(x,VY+1,30,5,0,0,TAU);c.fill();
  let r=null;try{r=LB.drawWatcher(c,x,VY,pose,T,Object.assign({id:1},o||{}))}catch(e){console.error(e)}
  return r&&r.lx!=null?[r.lx,r.ly]:[x+30,VY-140]}

/* ---------- sorts (aplats découpés, liseré clair ; givre = signal) ---------- */
/* annonce : fleur de givre qui se forme devant la paume (l'air se fige) */
function frostBloom(c,x,y,u,t){if(u<=0)return;const R=4+u*20;c.save();c.translate(x,y);c.rotate(t*.3);
  c.fillStyle='rgba(28,52,78,'+(.75*u)+')';for(let i=0;i<6;i++){c.rotate(TAU/6);c.beginPath();c.moveTo(-3.4,0);c.lineTo(0,-R-3);c.lineTo(3.4,0);c.fill()}
  for(let i=0;i<6;i++){c.rotate(TAU/6);c.fillStyle='rgba(191,228,255,'+(.55+.4*u)+')';c.beginPath();c.moveTo(-1.6,0);c.lineTo(0,-R);c.lineTo(1.6,0);c.fill();
    if(u>.4){const b=R*.55;c.beginPath();c.moveTo(0,-b);c.lineTo(-R*.25,-b-R*.22);c.lineTo(-R*.18,-b+2);c.fill();c.beginPath();c.moveTo(0,-b);c.lineTo(R*.25,-b-R*.22);c.lineTo(R*.18,-b+2);c.fill()}}
  c.fillStyle='rgba(236,246,252,.9)';c.beginPath();c.arc(0,0,2.4,0,TAU);c.fill();c.restore()}
/* éclat de glace lancé : lame en losange, deux tons, liseré */
function shard(c,x,y,a,s){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);
  poly(c,[[-22,0],[-4,-5],[16,0],[-4,5]],'#6f97b6');poly(c,[[-22,0],[-4,5],[16,0]],'#47708f');strk(c,[[-20,-.5],[-4,-4.6],[15,-.3]],'rgba(226,238,248,.7)',1.2);
  c.restore()}
/* éclats qui volent (bris de garde ou de lanterne) */
function bits(c,x,y,d,n,cols,v,seed,dur){dur=dur||.6;if(d<0||d>dur)return;const r=rnd(seed);for(let i=0;i<n;i++){const a=-Math.PI/2+(r()-.5)*4,sp=v*(.4+r()),px=x+Math.cos(a)*sp*d,py=y+Math.sin(a)*sp*d+420*d*d,z=(3+r()*5)*(1-d/dur),q=r()*6+d*9;
  c.fillStyle=cols[i%cols.length];c.beginPath();c.moveTo(px+Math.cos(q)*z,py+Math.sin(q)*z);c.lineTo(px+Math.cos(q+2.2)*z,py+Math.sin(q+2.2)*z);c.lineTo(px+Math.cos(q+4)*z*.6,py+Math.sin(q+4)*z*.6);c.fill()}}
const ICE=['#dbe6ef','#9fb8cc','#5d7389','#bfe4ff'],AMB=['#ffe6a8','#f2b866','#b87a3e'];
/* fissure de givre au sol : trace qui court du Frère vers le Veilleur (annonce), puis pointes de glace */
function crackPts(x0,x1,seed){const r=rnd(seed),p=[];const n=14;for(let i=0;i<=n;i++){const u=i/n;p.push([lerp(x0,x1,u),lerp(BY+6,VY+4,u)+(i%2?-3:3)*(r()+.3)])}return p}
function crack(c,pts,u){if(u<=0)return;const n=Math.max(1,Math.floor(u*(pts.length-1))),f=u*(pts.length-1)-n+1,last=L2(pts[n-1],pts[Math.min(n,pts.length-1)],cl(f));
  const q=pts.slice(0,n).concat([last]);strk(c,q.map(p=>[p[0],p[1]+1.5]),'rgba(20,34,48,.7)',3.4);strk(c,q,'rgba(191,228,255,.95)',1.8)}
function spike(c,x,y,d,h){if(d<0||d>.75)return;const up=es(d/.12),down=1-es((d-.5)/.25),k=up*down;if(k<=0)return;const hh=h*k;
  poly(c,[[x-9,y],[x-2,y-hh],[x+8,y]],'#6f97b6');poly(c,[[x-2,y-hh],[x+8,y],[x+1,y]],'#47708f');strk(c,[[x-8,y-1],[x-2,y-hh]],'rgba(226,238,248,.7)',1.2)}

/* ---------- repère d'avancée (proposé) : fil fin en haut, un cran par contre ; le point chaud = le Veilleur ---------- */
let SHOW_HUD=true;
function hud(c,cr){if(!SHOW_HUD)return;const x0=330,x1=630,y=26;c.fillStyle='rgba(10,16,24,.5)';c.fillRect(x0-6,y-6,x1-x0+12,12);
  c.fillStyle='rgba(143,163,182,.5)';c.fillRect(x0,y-1,x1-x0,2);const px=lerp(x0,x1,cl(cr/NCRAN));c.fillStyle='rgba(214,228,240,.85)';c.fillRect(x0,y-1,px-x0,2);
  for(let i=0;i<=NCRAN;i++){const x=lerp(x0,x1,i/NCRAN);c.fillStyle=i<=cr+.01?'#d6e4f0':'#5d7389';c.fillRect(x-1,y-4,2,8)}
  /* porte au bout */
  c.fillStyle='#8fa3b6';c.beginPath();c.moveTo(x1+8,y+5);c.lineTo(x1+8,y-2);c.quadraticCurveTo(x1+12,y-7,x1+16,y-2);c.lineTo(x1+16,y+5);c.fill();
  c.fillStyle='#ffd27a';c.beginPath();c.arc(px,y,3.2,0,TAU);c.fill()}

/* ---------- scènes ---------- */
/* état commun : cam (cran courant * CRAN), Frères posés, Frère actif = celui du cran courant */
function drawBros(c,t,cam,act){const out=[];BROS.forEach((b,i)=>{const x=b.wx-cam;if(x<-80||x>W+80){out[i]=null;return}out[i]=drawBro(c,x,BY,b,act&&act[i],t)});return out}
/* un échange : annonce (au), coups (hits), garde ou esquive, contre (lunge), puis un cran.
   kind 'eclats' : paume levée, fleur de givre, trois éclats -> bloquer. kind 'gel' : paume vers le sol, fissure, pointes -> esquiver. */
const EX={an:.0,an2:.9,hit:[1.25,1.55,1.85],cnt:2.35,step:4.35,dur:5.2};
function exchange(c,lt,t,cr,kind,o){o=o||{};
  const cam=cr*CRAN+CRAN*es((lt-EX.step)/.85),i=cr,b=BROS[i];
  decor(c,t,cam);
  /* bras du Frère actif : monte pendant l'annonce, retombe au contre */
  const raise=es((lt-EX.an)/.6)*(1-es((lt-(EX.cnt+.75))/.5)),tgt=kind==='gel'?POSE.down:POSE.lift;
  const lant=es((lt-EX.an)/.8)*(1-es((lt-(EX.cnt+.6))/.2)),br=cl((lt-(EX.cnt+.68))/.5);
  const act={};for(let j=0;j<i;j++)act[j]={br:1};act[i]={pose:mixPose(POSE.rest,tgt,raise),w:lant,br,shake:lt>EX.cnt+.68&&lt<EX.cnt+.95?1.4:0};
  const BR=drawBros(c,t,cam,act);const me=BR[i];
  /* Veilleur : garde / esquive aux impacts, contre (élan du C1), puis marche d'un cran */
  let pose='idle',k,ho={},hx=VX;
  if(kind==='eclats'){for(const h of EX.hit)if(lt>=h-.18&&lt<h+.22){pose='block';k=1}}
  else{const d=lt-(EX.hit[0]-.2);if(d>=0&&d<.9){pose='dodgeSide';k=Math.sin(cl(d/.9)*Math.PI)}}
  if(lt>=EX.cnt&&lt<EX.cnt+2.0){pose='lunge';k=lt-EX.cnt}
  if(lt>=EX.step&&lt<EX.step+.85){pose='walk'}
  const L0=hero(c,t,hx,pose,{k});
  if(pose==='block'){for(const h of EX.hit)if(lt>=h-.18&&lt<h+.22)LB.drawBlock(c,hx,VY,lt-(h-.18),.4)}
  /* sorts */
  if(me){
    if(kind==='eclats'){
      frostBloom(c,me.lant[0]-34,me.lant[1]-4,es((lt-.3)/.6)*(lt<EX.hit[2]?1:1-es((lt-EX.hit[2])/.3)),t);
      EX.hit.forEach((h,j)=>{const t0=h-.42,u=(lt-t0)/.42;if(u>=0&&u<1){const a=[me.lant[0]-36,me.lant[1]+(j-1)*6],z=[hx+84,VY-76+(j-1)*18],p=L2(a,z,u*u);shard(c,p[0],p[1],Math.atan2(z[1]-a[1],z[0]-a[0])+Math.PI,1)}
        bits(c,hx+84,VY-76+(j-1)*18,lt-h,10,ICE,240,30+j)});
    }else{
      const pts=crackPts(me.hand[0]+4,hx+20,7+cr);crack(c,pts,es((lt-.35)/.6)*(1-es((lt-2.1)/.3)));
      if(lt>EX.hit[0]-.25)pts.forEach((p,j)=>{if(j%2)return;spike(c,p[0],p[1],lt-(EX.hit[0]-.25)-(1-j/pts.length)*.3,22+(j%4)*6)});
    }
    /* contre : la lanterne du Frère se brise en éclats de glace, une pointe chaude au point d'impact */
    const d=lt-(EX.cnt+.68);bits(c,me.lant[0],me.lant[1],d,16,ICE,260,90+cr);bits(c,me.lant[0],me.lant[1],d,6,AMB,200,95+cr,.35);
    if(d>=0&&d<.1){c.fillStyle='rgba(255,226,160,'+(.7*(1-d/.1))+')';star(c,me.lant[0],me.lant[1],16,4,.4,c.fillStyle)}
    /* neige qui tombe des épaules quand la garde du Frère cède */
    bits(c,me.chest[0]+10,me.chest[1]-20,lt-(EX.cnt+.75),10,[C.snow,C.snowSh],90,120+cr,.9);
  }
  mist(c,t,cam,1);snow(c,t,cam);c.drawImage(L.vig,0,0,W,H);
  hud(c,cr+es((lt-EX.step)/.85));
}

const SC=[
  {id:'entree',lab:'1 · Entrée',dur:12,note:'<b>Cinématique d\'entrée.</b> Les Frères parlent deux à deux, face à face (gestes lents, buée devant les capuches). Le Veilleur arrive : ils se taisent et se retournent lentement vers lui, du plus proche au plus loin. Le premier fait signe : il lève sa lanterne de glace, et les autres lanternes blanchissent une à une. Tout finit aux positions du combat (même cadre, même Veilleur) : le jeu reprend sans coupure.',
   f:(c,lt,t)=>{const cam=0;decor(c,t,cam);
     const x=lt<5?lerp(-40,VX,es(lt/5)):VX,act={},sig=es((lt-7.6)/.8)*(1-es((lt-10.4)/.8));
     BROS.forEach((b,i)=>{const pair=i%2===0,tn=cl((lt-(3.4+i*.35))/1.6),talk=1-es((lt-(3+i*.3))/.6);
       /* le premier de chaque paire regarde son voisin (vers la droite), puis se retourne vers le Veilleur ; l'autre regarde déjà à gauche et se tait */
       const tr=pair?broTurn(tn,-1,1):{face:1,etr:1},face=tr.face,ph=t*1.6+i*.9+(pair?0:Math.PI),g=talk*Math.max(0,Math.sin(ph));
       const hn=[POSE.rest.hn[0]-10*g,POSE.rest.hn[1]-14*g];
       let pz={hn,hf:POSE.rest.hf,palm:g>.3?'up':'hold'};
       if(i===0)pz=mixPose(pz,POSE.lift,sig);
       const wv=i===0?sig:es((lt-(8.2+i*.18))/.3)*(1-es((lt-(9.6+i*.1))/.6))*.8;
       act[i]={pose:pz,face,etr:tr.etr,dos:tr.dos,w:wv,bob:g*1.2,talk:talk*Math.max(0,Math.sin(ph-.6))}});
     const B=drawBros(c,t,cam,act);
     BROS.forEach((b,i)=>{const a=act[i],m=B[i]&&B[i].mouth;if(!m||a.talk<=0)return;const per=2.2,d=((t+i*.7)%per);breath(c,m,d*a.talk,Math.sign(a.face||1))});
     hero(c,t,x,lt<5?'walk':'idle');mist(c,t,cam,1);snow(c,t,cam);c.drawImage(L.vig,0,0,W,H);hud(c,0)}},
  {id:'main',lab:'2 · La main tendue',dur:9,note:'<b>Avant le combat, sans texte.</b> Même cadre que le jeu. Le plus proche des Frères s\'avance et tend la main, paume ouverte, vers la lanterne du Veilleur. Elle reste là un instant, puis retombe ; un peu de neige glisse de la manche, et il reprend sa place. Rien d\'autre ne se dit.',
   f:(c,lt,t)=>{const cam=0;decor(c,t,cam);
     const go=es((lt-.3)/1.6)*(1-es((lt-6.6)/1.4)),gdx=-78*go,reach=es((lt-1.9)/1.6)*(1-es((lt-5.4)/.9));
     /* la main va vers la lanterne (repère du Frère, échelle b.s) */
     const b=BROS[0],bx=b.wx-cam+gdx;const lx=VX+63+14,ly=VY-146+22;const tgt=[(lx-bx)/b.s,(ly-(BY+b.dy))/b.s];
     const pz={hn:L2(POSE.rest.hn,tgt,reach),hf:POSE.rest.hf,palm:reach>.4?'up':'hold'};
     const act={0:{pose:pz,dx:gdx,bob:Math.abs(Math.sin(lt*5))*1.5*(go>.02&&go<.98?1:0)}};drawBros(c,t,cam,act);
     hero(c,t,VX,'idle');
     bits(c,bx-40,BY-100,lt-5.6,10,[C.snow,C.snowSh],60,140,1);
     mist(c,t,cam,1);snow(c,t,cam);c.drawImage(L.vig,0,0,W,H);hud(c,0)}},
  {id:'eclats',lab:'3 · Éclats : bloquer',dur:EX.dur,note:'<b>Sort à bloquer.</b> Une seule annonce : la main se lève, la lanterne de glace blanchit et l\'air se fige en fleur de givre devant la paume. Trois éclats partent, le Veilleur bloque. <b>Contre</b> : l\'élan du C1, la lanterne du Frère se brise, sa main retombe, et le Veilleur avance <b>d\'un cran</b> (le repère en haut aussi).',
   f:(c,lt,t)=>exchange(c,lt,t,0,'eclats')},
  {id:'gel',lab:'4 · Gel au sol : esquiver',dur:EX.dur,note:'<b>Sort à esquiver.</b> Une seule annonce : la paume se tourne vers le sol et une fissure de givre court jusqu\'au Veilleur. Les pointes de glace jaillissent le long de la fissure, le Veilleur s\'écarte. <b>Contre</b> : même élan, la lanterne du Frère se brise, un cran de plus.',
   f:(c,lt,t)=>exchange(c,lt,t,1,'gel')},
  {id:'avancee',lab:'5 · L\'avancée',dur:EX.dur*3,note:'<b>L\'avancée.</b> Chaque contre fait passer un Frère : le suivant prend le relais. Les Frères dépassés restent debout derrière, lanterne brisée, immobiles. La porte des archives se rapproche à droite. Ici trois crans d\'affilée (huit dans la planche pour aller au mur, chiffre à fixer).',
   f:(c,lt,t)=>{const n=Math.min(2,Math.floor(lt/EX.dur)),l=lt-n*EX.dur;exchange(c,l,t,5+n,n%2?'gel':'eclats')}},
  {id:'fin',lab:'6 · Fin : la porte',dur:9,note:'<b>Fin de phase.</b> Le Veilleur arrive devant la porte des archives. Les chaînes gelées du mécanisme se tendent d\'un coup (le givre saute des maillons), la roue du treuil tourne, tirée de l\'intérieur, et les battants s\'ouvrent sur le noir : derrière, la garde n\'a jamais cessé (vers la Sentinelle, phase II). La porte et ses chaînes sont visibles dès qu\'on s\'en approche.',
   f:(c,lt,t)=>{const cam=NCRAN*CRAN;decor(c,t,cam,{pull:es((lt-2.8)/.35),open:es((lt-3.4)/2.6),lt});const brk={};for(let i=0;i<NCRAN;i++)brk[i]={br:1};drawBros(c,t,cam,brk);
     const x=lt<1.6?lerp(VX-60,VX,es(lt/1.6)):VX;hero(c,t,x,lt<1.6?'walk':'idle');
     mist(c,t,cam,1);snow(c,t,cam);c.drawImage(L.vig,0,0,W,H);hud(c,NCRAN)}}
];
/* porte des archives et son mécanisme : deux chaînes partent des anneaux des battants, montent à une poulie au-dessus de l'ogive,
   puis filent vers le treuil à droite. Quand le treuil tourne (tiré de l'intérieur), les chaînes se tendent et ouvrent les battants vers l'intérieur.
   ds : pull (0 molle, 1 tendue), open (0 fermée, 1 ouverte), lt (temps local, pour le givre qui saute). */
function doorMech(c,t,wx,ds){const dx=wx+96,dw=124,Y=DECK_T+2,top=Y-196,sp=top+64,TY=sp-24,pull=ds.pull,op=ds.open;
  /* tympan fixe (bois sombre ferré) dans l'ogive, au-dessus des battants */
  const og=P('M'+dx+' '+TY+'V'+sp+'Q'+dx+' '+top+' '+(dx+dw/2)+' '+top+'Q'+(dx+dw)+' '+top+' '+(dx+dw)+' '+sp+'V'+TY+'Z');
  c.fillStyle='#1b2533';c.fill(og);c.fillStyle=C.steel;c.fillRect(dx,TY-6,dw,6);c.fillStyle='rgba(159,184,204,.3)';c.fillRect(dx,TY-6,dw,1.2);
  /* battants : gond sur le piédroit, ils pivotent vers la terrasse ; vu de face, le bord libre se rapproche du gond et descend un peu (il vient vers nous) */
  const th=op*1.25,half=dw/2,wf=half*Math.cos(th),dn=half*Math.sin(th)*.22,ring=[];
  for(const sd of [-1,1]){const hx=sd<0?dx:dx+dw,fxe=hx-sd*wf,q=[[hx,TY],[hx,Y],[fxe,Y+dn],[fxe,TY+dn]];
    c.fillStyle=lerpCol([29,39,51],[52,68,86],op);poly(c,q,c.fillStyle);
    for(let k=1;k<3;k++){const u=k/3;strk(c,[L2(q[0],q[3],u),L2(q[1],q[2],u)],'rgba(8,12,18,.6)',1.5)}
    for(const u of [.12,.5,.86]){const a=L2(q[0],q[1],u),b=L2(q[3],q[2],u);c.fillStyle=C.steel;poly(c,[a,b,[b[0],b[1]+8],[a[0],a[1]+8]],C.steel)}
    if(op>.05)strk(c,[q[3],q[2]],C.rim,1.4);
    c.fillStyle='rgba(195,209,221,'+(.55*(1-op))+')';poly(c,[[q[1][0],q[1][1]-6],q[1],q[2],[q[2][0],q[2][1]-6]],c.fillStyle);
    ring.push([fxe+sd*7,lerp(TY,Y,.42)+dn])}
  if(op<.02){c.fillStyle='#0b1118';c.fillRect(dx+dw/2-1.5,TY,3,Y-TY)}
  /* treuil au-dessus de l'ogive (son axe traverse le mur : on le tourne de l'intérieur), poulies en haut des piédroits */
  const WH=[dx+dw/2,top-58],WR=22,PL=[dx-26,TY+6],PR=[dx+dw+26,TY+6];
  const link=(a,b,sag)=>{const n=Math.max(4,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/7));let prev=a;
    for(let i=1;i<=n;i++){const u=i/n,p=[lerp(a[0],b[0],u),lerp(a[1],b[1],u)+Math.sin(u*Math.PI)*sag];const m=L2(prev,p,.5),an=Math.atan2(p[1]-prev[1],p[0]-prev[0]);
      c.save();c.translate(m[0],m[1]);c.rotate(an);if(i%2){c.fillStyle=C.steel;c.fillRect(-4.5,-1.6,9,3.2)}else{c.fillStyle=C.steel;c.beginPath();c.ellipse(0,0,5,3.2,0,0,TAU);c.fill();c.fillStyle='#2c3a48';c.beginPath();c.ellipse(0,0,2.6,1.1,0,0,TAU);c.fill()}
      c.fillStyle='rgba(195,209,221,'+(.7*(1-pull))+')';c.fillRect(-4.5,-3.2,9,1.4);c.restore();prev=p}};
  const sag=12*(1-pull),jolt=ds.lt>2.8&&ds.lt<3.4?Math.sin(ds.lt*60)*1.5*(1-(ds.lt-2.8)/.6):0;
  for(const [Pq,R,sd] of [[PL,ring[0],-1],[PR,ring[1],1]]){
    c.fillStyle='#232f3c';c.fillRect(Pq[0]-4,Pq[1]-14,8,10);c.fillStyle=C.steel;c.beginPath();c.arc(Pq[0],Pq[1],8,0,TAU);c.fill();c.fillStyle='#3a4b5e';c.beginPath();c.arc(Pq[0],Pq[1],2.6,0,TAU);c.fill();
    link([WH[0]+sd*WR*.8,WH[1]+WR*.5],[Pq[0],Pq[1]-8],sag*.5+jolt);                 /* du treuil à la poulie */
    link([Pq[0]-sd*7,Pq[1]+2],R,sag*.7+jolt);                                       /* de la poulie à l'anneau du battant */
    c.strokeStyle=C.steel;c.lineWidth=2.4;c.beginPath();c.arc(R[0],R[1],5,0,TAU);c.stroke()}
  c.fillStyle='#232f3c';c.fillRect(WH[0]-30,WH[1]-6,60,12);
  const ang=pull*.8+op*5.5;c.save();c.translate(WH[0],WH[1]);c.rotate(ang);
  c.strokeStyle=C.steel;c.lineWidth=6;c.beginPath();c.arc(0,0,WR,0,TAU);c.stroke();c.strokeStyle='rgba(159,184,204,.4)';c.lineWidth=1.2;c.beginPath();c.arc(0,0,WR+2.6,-2.4,-.6);c.stroke();
  for(let k=0;k<6;k++){c.rotate(TAU/6);c.fillStyle=C.steel;c.fillRect(-2,0,4,WR-2);c.fillStyle='#5f7d96';c.beginPath();c.moveTo(-3,WR+3);c.lineTo(3,WR+3);c.lineTo(0,WR+3+(op>.1?2:7));c.fill()}
  c.fillStyle='#2c3a48';c.beginPath();c.arc(0,0,7,0,TAU);c.fill();c.restore();
  c.fillStyle=C.snow;c.beginPath();c.ellipse(WH[0],WH[1]-WR-4,10,2.6,0,Math.PI,TAU);c.fill();
  const d=ds.lt-2.8;bits(c,WH[0],WH[1],d-.2,10,ICE,160,230,.8);
  for(const [Pq,R,k] of [[PL,ring[0],0],[PR,ring[1],1]]){const q=L2(Pq,R,.5);bits(c,q[0],q[1],d-k*.05,6,ICE,120,240+k,.6);bits(c,Pq[0],Pq[1],d-.1,5,ICE,120,250+k,.6)}
}

/* ---------- lecture ---------- */
let cur=0,lt=0,loop=false,T0=null,last=0;
const note=document.getElementById('note'),tl=document.querySelector('#tl i'),pl=document.getElementById('plans');
SC.forEach((s,i)=>{const b=document.createElement('button');b.textContent=s.lab;b.onclick=()=>go(i);pl.appendChild(b)});
function go(i){cur=i;lt=0;[...pl.children].forEach((b,j)=>b.classList.toggle('on',j===i));note.innerHTML=SC[i].note}
document.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{loop=b.dataset.l==='boucle';document.querySelectorAll('[data-l]').forEach(x=>x.classList.toggle('on',x===b))});
document.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{SHOW_HUD=b.dataset.h==='1';document.querySelectorAll('[data-h]').forEach(x=>x.classList.toggle('on',x===b))});
function fit(){const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);ctx.setTransform(cv.width/W,0,0,cv.height/H,0,0)}
addEventListener('resize',fit);
build();fit();go(0);
let clock=0;
function frame(ts){if(T0==null)T0=ts;const dt=Math.min(.05,(ts-(last||ts))/1000);last=ts;
  if(!window.__FREEZE){clock+=dt;lt+=dt}
  if(lt>SC[cur].dur){if(loop)lt=0;else go((cur+1)%SC.length)}
  ctx.setTransform(cv.width/W,0,0,cv.height/H,0,0);ctx.clearRect(0,0,W,H);
  SC[cur].f(ctx,lt,clock);tl.style.width=(100*lt/SC[cur].dur)+'%';
  requestAnimationFrame(frame)}
/* pour les captures : window.__SHOW(i, lt) */
window.__SHOW=(i,l)=>{go(i);lt=l;clock=l+3;window.__FREEZE=true;ctx.setTransform(cv.width/W,0,0,cv.height/H,0,0);ctx.clearRect(0,0,W,H);SC[cur].f(ctx,lt,clock)};
requestAnimationFrame(frame);
