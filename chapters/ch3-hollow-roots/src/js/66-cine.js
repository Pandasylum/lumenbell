/* ---------- intro et outro du Chapitre III (cadre commun LB.cine, shared/js/24-cine.js, comme aux Chapitres I et II) ----------
   Maquette validée le 7 décembre 2026 (docs/planches/c3-menu-intro-outro.html). Intro : 5 plans, le dernier porte le titre (LB.title).
   Outro : 6 plans, le dernier est le carton « à suivre » (LB.nextCard, seule implémentation). Une légende par plan (HTML sous l'image), les
   paroles de la berceuse en graphie de chanson (song:true). Les durées sont dans CINE3_D (6 à 7 s, comme au Chapitre I), les autres temps dans CT.
   Le décor, le Veilleur et les villageois sont ceux du combat (decor, LB.drawWatcher, villageois). Aucun Math.random : rng à graine.
   Drapeaux « vue » : lb-ch3-intro (écrit à la fin ou au passage) ; l'outro n'a pas de drapeau (rejouable depuis le menu). */
const CINE3_D={intro:[6,7,7,7,6],outro:[6,7,6,7,7,7]};
const CT={
  perso:{base:435,k:.017,min:.42},                                             /* échelle d'un villageois selon sa profondeur : 0,42 au loin (sol à 432), 1,02 près du Veilleur */
  b:{from:[-90,-120,-150],to:[470,420,370],y:[446,452,458],t0:.2,step:1.15,walk:2.8,drop:.5,grow:.6,sheaf:34},   /* B : cortège, gerbes */
  c:{z:[2.9,1.75],fx:[451,690],fy:[150,372],hold:.4,cloche:[451,134],souffle:1.4},                              /* C : cloche puis Sonneur (hold : part du plan sans bouger) */
  d:{perdu:2.5,debut:2.7,duree:3.2,yeux:[3.6,.5,1.2],y:466,x:520,grow:.18,tremble:40,pas:[396,640],yv:456},     /* D : la nuit, un villageois se perd */
  e:{walk:3.6,from:-70,to:170,titre:.6,yeux:[1.4,.35,1]},                                                       /* E : le Veilleur entre dans le bois */
  o1:{x:500,y:388,s:1.15,veilleur:372,ig:3.1,igD:.6,spark:[2.4,.8],ring:[3.1,1.4],clochette:[3.6,1.2],lever:1.6,baisse:[4.6,1.2]},   /* outro 1 : la lanterne */
  o2:{t0:1.2,step:.55,marche:5.8,x:[470,560,640,720,420,780],y:[444,450,446,452,452,444],ve:250},              /* outro 2 : le matin */
  o3:{mont:[.6,3.2],cercle:[1.2,.22,.5],n:14,rx:250,ry:24,cx:453,cy:452},                                      /* outro 3 : la tour, le cercle de bougies */
  o4:{zoom:4.4,glas:[.9,3.2],clochette:[.9,3.2,5.2],duree:1.6,ky:486},                                         /* outro 4 : le Sonneur */
  o5:{zoom:7},                                                                                                  /* outro 5 : le nord */
  o6:{montee:2.5,oscille:6}                                                                                     /* outro 6 : carton */
};
const CINE3=(()=>{
  const {sm,GYW,glow,clampCam,cam,tone,vig,mist,motes,eyes,ringW,note,lantern}=FX3;
  const ps=y=>Math.max(CT.perso.min,CT.perso.min+CT.perso.k*(y-CT.perso.base));
  const vill=(c,x,y,s,t,o,flip)=>{c.save();c.translate(x,0);if(flip)c.scale(-1,1);villageois(c,0,y,s,t,o);c.restore()};
  function sheaf(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(0,1,12,3,0,0,7);c.fill();
    c.strokeStyle='#cdb877';c.lineWidth=1.6;c.lineCap='round';for(let k=-4;k<=4;k++){c.beginPath();c.moveTo(k*.9,0);c.lineTo(k*3.2,-22+Math.abs(k)*.5);c.stroke()}
    c.fillStyle='#9a8240';for(let k=-4;k<=4;k++){c.beginPath();c.ellipse(k*3.2,-22,1.2,3,k*.14,0,7);c.fill()}
    c.strokeStyle='#6a4a22';c.lineWidth=2;c.beginPath();c.moveTo(-6,-9);c.lineTo(6,-9);c.stroke();c.restore()}
  /* le Sonneur : de trois quarts, assis, face tournée vers la tour, il chante et agite sa clochette (celle des sceptres) */
  function sonneur(c,x,y,s,t,o){o=o||{};const ph=t*3.1;c.save();c.translate(x,y);c.scale(s,s);
    c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(2,1,24,4,0,0,7);c.fill();
    c.fillStyle='#1a120b';c.beginPath();c.moveTo(-16,0);c.lineTo(-14,-9);c.lineTo(14,-9);c.lineTo(17,0);c.fill();c.fillStyle='#2e2114';c.fillRect(-14,-10,28,2.4);
    c.fillStyle='#0f1a16';c.beginPath();c.moveTo(-15,-9);c.quadraticCurveTo(-18,-26,-9,-38);c.lineTo(10,-38);c.quadraticCurveTo(20,-24,18,-9);c.closePath();c.fill();
    c.fillStyle='#223a30';c.beginPath();c.moveTo(-15,-9);c.quadraticCurveTo(-18,-26,-9,-38);c.lineTo(-5,-37);c.quadraticCurveTo(-11,-24,-9,-9);c.fill();
    c.strokeStyle='rgba(185,207,90,.5)';c.lineWidth=.9;c.beginPath();c.moveTo(-15,-9);c.quadraticCurveTo(-18,-26,-9,-38);c.stroke();
    c.save();c.translate(-1,-44);c.rotate(-.12+.04*Math.sin(ph*.5));
    c.fillStyle='#0b1411';c.beginPath();c.moveTo(-9,4);c.quadraticCurveTo(-13,-8,-3,-14);c.quadraticCurveTo(9,-14,11,-3);c.quadraticCurveTo(12,4,5,7);c.closePath();c.fill();
    c.fillStyle='#d2a77f';c.beginPath();c.moveTo(-9,-1);c.quadraticCurveTo(-11,3,-7,6);c.quadraticCurveTo(-3,7,-1,3);c.quadraticCurveTo(-3,-1,-9,-1);c.fill();
    c.fillStyle='#4a2a1e';c.beginPath();c.ellipse(-6,3.4,2.2,1.2+1.5*(.5+.5*Math.sin(ph*2)),0,0,7);c.fill();
    c.strokeStyle='#e9f6b0';c.globalAlpha=.8;c.lineWidth=.8;c.beginPath();c.moveTo(-10,-4);c.quadraticCurveTo(-7,-7,-3,-6);c.stroke();c.globalAlpha=1;c.restore();
    const sw=Math.sin(ph*2)*.5,hx=-23,hy=-34;
    c.lineCap='round';c.strokeStyle='#0b1411';c.lineWidth=7;c.beginPath();c.moveTo(-6,-33);c.quadraticCurveTo(-18,-28,hx,hy);c.stroke();c.strokeStyle='#223a30';c.lineWidth=5;c.stroke();
    c.fillStyle='#d2a77f';c.beginPath();c.ellipse(hx,hy,2.6,2.2,0,0,7);c.fill();
    c.save();c.translate(hx,hy);c.rotate(sw);c.strokeStyle='#8a6a30';c.lineWidth=1.2;c.beginPath();c.moveTo(0,0);c.lineTo(0,5);c.stroke();
    c.fillStyle='#c79a46';c.beginPath();c.moveTo(-6,15);c.quadraticCurveTo(-6,6,0,5);c.quadraticCurveTo(6,6,6,15);c.closePath();c.fill();c.fillStyle='#f0cf86';c.beginPath();c.moveTo(-6,15);c.quadraticCurveTo(-6,6,0,5);c.lineTo(-1.5,15);c.fill();
    c.fillStyle='#3a2a12';c.beginPath();c.arc(0,16,1.8,0,7);c.fill();c.restore();
    if(o.chime>0)for(let k=0;k<2;k++)ringW(c,hx,hy+10,8+o.chime*26+k*9,'240,225,150',(1-o.chime)*.8,1.5);
    c.restore()}
  const ray=(c,x,y,a,rgb)=>{c.save();c.globalCompositeOperation='screen';const g=c.createLinearGradient(x,y,x-330,y+400);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(1,'rgba('+rgb+',0)');c.fillStyle=g;c.beginPath();c.moveTo(x-30,y);c.lineTo(x+40,y);c.lineTo(x-260,y+430);c.lineTo(x-430,y+430);c.fill();c.restore()};
  const veilleur=(c,x,s,pose,t,o)=>{c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(x,GYW+42,44,7,0,0,7);c.fill();LB.drawWatcher(c,x,GYW+40,pose,t,Object.assign({scale:s,glow:.3},o||{}))};
  const postL=(c,t,lit)=>lantern(c,CT.o1.x,CT.o1.y,CT.o1.s,lit,t);
  /* ---------- intro ---------- */
  const intro=[
   /* A : la forêt, la tour qui veille, la lumière qui faiblit */
   (p,t,lt,st,c)=>{const z=lerp(1.0,1.2,sm(p)),[zz,fx,fy]=clampCam(z,lerp(500,470,p),lerp(250,230,p));cam(c,zz,fx,fy);decor(c,W,H,t,{});c.restore();
     tone(c,'rgba(0,10,8,'+(.1+.34*sm(p)+.05*Math.sin(lt*3))+')');mist(c,lt,380,4,'120,190,160',.16,4,3);motes(c,t,24,8,'235,255,170',.5,40,420);vig(c,.5)},
   /* B : le cortège de bougies, les gerbes au pied de la tour (berceuse, 1re partie) */
   (p,t,lt,st,c)=>{const B=CT.b,[z,fx,fy]=clampCam(1.5,lerp(330,430,p),350);cam(c,z,fx,fy);decor(c,W,H,t,{});
     for(let i=0;i<3;i++){const t0=B.t0+i*B.step,y=B.y[i],u=cl((lt-t0)/B.walk,0,1),x=lerp(B.from[i],B.to[i],u),mv=u>0&&u<1;
       vill(c,x,y,ps(y),lt,{k:i,ph:lt*5.2+i,still:!mv,lit:0},true);
       const d=cl((lt-(t0+B.walk+B.drop))/B.grow,0,1);if(d>0)sheaf(c,B.to[i]+B.sheaf,y+6,.95*sm(d)+.05)}
     c.restore();tone(c,'rgba(0,10,8,.12)');motes(c,t,18,12,'255,224,120',.5,160,440);vig(c,.5)},
   /* C : la cloche de laiton, muette, puis, plus bas, quelqu'un qui chante (berceuse, fin) */
   (p,t,lt,st,c)=>{const K=CT.c,u=sm((p-K.hold)/(1-K.hold)),[z,fx,fy]=clampCam(lerp(K.z[0],K.z[1],u),lerp(K.fx[0],K.fx[1],u),lerp(K.fy[0],K.fy[1],u));cam(c,z,fx,fy);decor(c,W,H,t,{});
     c.lineCap='round';for(let i=0;i<5;i++){const px=432+i*9,sw=Math.sin(t*.7+i)*1.5;c.strokeStyle='#050e08';c.lineWidth=3.2-i*.3;c.beginPath();c.moveTo(px,96);c.quadraticCurveTo(px+sw+6-i*3,118,px+sw*1.4+(i-2)*4,150+i*6);c.stroke();
       c.strokeStyle='rgba(185,207,90,.35)';c.lineWidth=.9;c.beginPath();c.moveTo(px-1,100);c.quadraticCurveTo(px+sw+5-i*3,120,px+sw*1.4+(i-2)*4-1,146+i*6);c.stroke()}
     glow(c,K.cloche[0],K.cloche[1],60,'255,230,150',Math.max(0,Math.sin(lt*K.souffle))*.5*(1-u)*.5);
     c.restore();tone(c,'rgba(0,10,8,.08)');motes(c,t,16,13,'235,255,170',.5,50,430);vig(c,.55)},
   /* D : un villageois se perd : la bougie s'éteint, les racines sortent, les yeux s'allument */
   (p,t,lt,st,c)=>{const D=CT.d,[z,fx,fy]=clampCam(1.9,505,392);cam(c,z,fx,fy);decor(c,W,H,t,{});
     const tr=sm((lt-D.debut)/D.duree),out=lt>D.perdu;
     vill(c,D.pas[0],D.yv,ps(D.yv),t,{k:1,still:true,lit:0},false);vill(c,D.pas[1],D.yv,ps(D.yv),t,{k:2,still:true,lit:0},true);
     const sh=tr>0&&tr<1?Math.sin(lt*D.tremble)*1.6*tr:0,gr=ps(D.y)*(1+D.grow*tr);
     c.save();c.translate(sh,0);vill(c,D.x,D.y,gr,t,{k:0,still:true,roots:tr,out,lit:0},false);c.restore();
     c.save();c.globalCompositeOperation='screen';glow(c,D.x-14*gr,D.y-95*gr,70*tr+10,'185,207,90',.5*tr);glow(c,D.x,D.y-60*gr,120*tr+1,'185,207,90',.18*tr);c.restore();
     c.restore();
     [[150,300,.9],[300,280,.7],[760,300,.8],[880,330,.6]].forEach((e,i)=>eyes(c,e[0],e[1],e[2]*.9,.8*sm((lt-D.yeux[0]-i*D.yeux[1])/D.yeux[2]),16));
     tone(c,'rgba(0,10,8,'+(.14+.1*tr)+')');vig(c,.6)},
   /* E : le Veilleur entre dans le bois ; titre */
   (p,t,lt,st,c)=>{const E=CT.e;cam(c,1,480,270);decor(c,W,H,t,{});c.restore();
     [[262,338,.5],[372,352,.42],[560,322,.55],[640,368,.62],[884,372,.55]].forEach((e,i)=>eyes(c,e[0],e[1],e[2],.55*sm((lt-E.yeux[0]-i*E.yeux[1])/E.yeux[2]),11));
     const u=cl(lt/E.walk,0,1);veilleur(c,lerp(E.from,E.to,sm(u)),1.35,u<1?'walk':'idle',lt);
     tone(c,'rgba(0,8,6,'+(.18-.1*sm(lt/3))+')');vig(c,.55);
     LB.title(c,lt,E.titre,{col:LB.CH_COL[3],sub:_('Chapter III · Hollow Roots','Chapitre III · Hollow Roots')})}
  ];
  /* ---------- outro ---------- */
  const outro=[
   /* 1 : la lanterne de la tour, éteinte, que le Veilleur rallume */
   (p,t,lt,st,c)=>{const O=CT.o1,[z,fx,fy]=clampCam(2.1,430,360);cam(c,z,fx,fy);decor(c,W,H,t,{});
     const ig=sm((lt-O.ig)/O.igD);postL(c,t,ig);
     const k=sm(lt/O.lever)*(1-sm((lt-O.baisse[0])/O.baisse[1]));veilleur(c,O.veilleur,1.2,'raise',t,{k});
     const u=cl((lt-O.spark[0])/O.spark[1],0,1);if(u>0&&u<1){const sx0=O.veilleur+64*1.2*.95,sy0=GYW+40-150*1.2,px=lerp(sx0,O.x,u),py=lerp(sy0,O.y+24,u)-Math.sin(u*Math.PI)*40;
       c.save();c.globalCompositeOperation='screen';glow(c,px,py,26,'255,226,140',.9);glow(c,px,py,8,'255,252,220',1);c.restore()}
     const w=cl((lt-O.ring[0])/O.ring[1],0,1);ringW(c,O.x,O.y+22,10+w*120,'255,226,140',(1-w)*.8,3,.6);ringW(c,O.x,O.y+22,10+w*80,'255,246,200',(1-w)*.6,2,.6);
     const cw=cl((lt-O.clochette[0])/O.clochette[1],0,1);if(cw>0&&cw<1)for(let i=0;i<2;i++)ringW(c,O.veilleur+52*1.2,GYW+40-112*1.2,6+cw*26+i*8,'240,225,150',(1-cw)*.7,1.6);
     c.restore();tone(c,'rgba(0,10,8,'+(.2-.14*ig)+')');vig(c,.5)},
   /* 2 : au matin, les égarés ont retrouvé leur visage et rentrent au village (à gauche) */
   (p,t,lt,st,c)=>{const O=CT.o2,[z,fx,fy]=clampCam(lerp(1.0,1.12,sm(p)),lerp(520,430,p),lerp(290,300,p));cam(c,z,fx,fy);decor(c,W,H,t,{});
     for(let i=0;i<O.x.length;i++){const u=cl((lt-(O.t0+i*O.step))/O.marche,0,1),x=O.x[i]-u*(O.x[i]+120),mv=u>0&&u<1;
       if(x>-80)vill(c,x,O.y[i],ps(O.y[i]),t,{k:i%3,ph:lt*3.4+i,still:!mv,out:true,lit:0},false)}
     veilleur(c,O.ve,1.2,'idle',t);postL(c,t,.9);c.restore();
     ray(c,640,0,.30*sm(p*1.6),'255,234,170');ray(c,820,0,.2*sm(p*1.6),'255,234,170');tone(c,'rgba(255,236,190,'+(.04+.06*sm(p))+')');
     mist(c,t,410,5,'200,225,190',.2*(1-sm(p)),21,4);motes(c,t,20,15,'255,240,190',.55,60,420);vig(c,.4)},
   /* 3 : la tour reprend sa lumière, un cercle de bougies se ferme autour d'elle (berceuse, 2e partie) */
   (p,t,lt,st,c)=>{const O=CT.o3,[z,fx,fy]=clampCam(1.15,460,270);cam(c,z,fx,fy);decor(c,W,H,t,{});
     const up=sm((lt-O.mont[0])/O.mont[1]);postL(c,t,1);
     for(let y=430;y>lerp(430,100,up);y-=34)glow(c,453,y,86,'215,245,140',.16*Math.min(1,(y-100)/120+.3)*Math.min(1,up*4));
     glow(c,453,lerp(430,134,up),110,'225,250,150',.34*up);glow(c,451,134,70,'255,235,160',.55*sm((up-.7)/.3));
     for(let i=0;i<O.n;i++){const a=i/O.n*6.2832+.4,u=sm((lt-O.cercle[0]-i*O.cercle[1])/O.cercle[2]),cx=O.cx+Math.cos(a)*O.rx,cy=O.cy+Math.sin(a)*O.ry;
       if(u>0){glow(c,cx,cy-6,26,'255,214,120',.6*u);c.fillStyle='#e8dcb8';c.fillRect(cx-1.4,cy-8,2.8,8);c.fillStyle='rgba(255,246,200,'+u+')';c.beginPath();c.ellipse(cx,cy-12,2.2,4.5*(.85+.15*Math.sin(t*12+i)),0,0,7);c.fill()}}
     const rr=sm((lt-O.cercle[0]-O.n*O.cercle[1])/1.2);if(rr>0){c.save();c.globalCompositeOperation='screen';ringW(c,O.cx,O.cy,O.rx,'255,224,140',.35*rr,3,O.ry/O.rx);ringW(c,O.cx,O.cy,O.rx*(1+(1-rr)*.2),'215,245,140',.5*rr*(1-rr)*2,2,O.ry/O.rx);c.restore()}
     c.restore();tone(c,'rgba(0,8,6,'+(.12*(1-up))+')');motes(c,t,28,17,'235,255,170',.55,60,430);vig(c,.45)},
   /* 4 : le chant ; celui qui sonne est un Sonneur, assis à droite de la tour */
   (p,t,lt,st,c)=>{const O=CT.o4,u=sm(lt/O.zoom),[z,fx,fy]=clampCam(lerp(2.5,1.5,u),lerp(451,690,u),lerp(150,330,u));cam(c,z,fx,fy);decor(c,W,H,t,{});
     postL(c,t,1);
     const beat=n=>{const d=lt-n;return d>0&&d<O.duree?d/O.duree:-1};
     O.glas.forEach(n=>{const b=beat(n);if(b>=0){for(let i=0;i<3;i++)ringW(c,451,134,14+b*(90+i*26),'255,226,150',(1-b)*(.7-i*.18),3-i*.6,.9);c.save();c.globalCompositeOperation='screen';glow(c,451,134,70,'255,226,150',.5*(1-b));c.restore()}});
     let chime=-1;O.clochette.forEach(n=>{const d=lt-n;if(d>0&&d<1.1)chime=d/1.1});
     sonneur(c,911,O.ky,1.7,t,{chime});
     for(let i=0;i<5;i++){const q=((t*.5+i*.2)%1);note(c,870-q*70+Math.sin(q*9+i)*8,O.ky-84-q*110,1.1,Math.sin(q*3.14)*.9,-.3)}
     c.restore();tone(c,'rgba(0,10,8,.1)');vig(c,.5)},
   /* 5 : le nord, fermé au monde par le froid : une autre tour, sa lueur qui faiblit (pas de lanterne) */
   (p,t,lt,st,c)=>{const [z,fx,fy]=clampCam(lerp(1.0,1.12,sm(lt/CT.o5.zoom)),lerp(480,560,sm(lt/CT.o5.zoom)),270);cam(c,z,fx,fy);frost(c,lt,t);c.restore()},
   /* 6 : à suivre (LB.nextCard), même format qu'aux Chapitres I et II ; l'emblème deviné du chapitre suivant : un livre de glace ouvert */
   (p,t,lt,st,c)=>{LB.nextCard(c,lt,{n:4,name:'Frostbound',col:LB.CH_COL[4],decor:c=>livre(c,lt,t)})}
  ];
  function frost(c,lt,t){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#04080f');g.addColorStop(.6,'#0b1a2a');g.addColorStop(1,'#17304a');c.fillStyle=g;c.fillRect(0,0,W,H);
    glow(c,480,330,380,'120,180,230',.22);
    const r=rng(4);for(let L=0;L<3;L++){c.fillStyle=['#0d2236','#0a1a2a','#07121e'][L];c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=40){c.lineTo(x,400+L*30+Math.sin(x*.011+L*2)*26+(r()-.5)*14)}c.lineTo(W,H);c.fill()}
    c.save();c.translate(640,420);c.fillStyle='rgba(8,20,34,.9)';c.beginPath();c.moveTo(-26,0);c.lineTo(-18,-200);c.lineTo(-28,-214);c.lineTo(0,-290);c.lineTo(28,-214);c.lineTo(18,-200);c.lineTo(26,0);c.fill();
    const f=Math.max(0,.4+.3*Math.sin(t*2.3)*Math.sin(t*.7)-.12*lt/7);glow(c,0,-170,90,'160,215,255',.5*f);c.fillStyle='rgba(215,240,255,'+(.8*f)+')';c.fillRect(-4,-176,8,22);c.restore();
    mist(c,t,395,7,'150,190,225',.3,8,6);
    for(let i=0;i<110;i++){const q=rng(i+3),x=(q()*W+t*(18+q()*22)+Math.sin(t+i)*14)%W,y=(q()*H+t*(24+q()*30))%H;c.fillStyle='rgba(225,240,255,'+(.25+q()*.5)+')';c.beginPath();c.arc(x,y,.8+q()*1.6,0,7);c.fill()}
    vig(c,.55)}
  /* fond du carton « à suivre » (le texte est LB.nextCard, comme aux Chapitres I et II) : fond sombre bleu glace, le livre de glace ouvert, flocons */
  function livre(c,lt,t){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#02040a');g.addColorStop(.5,'#06121e');g.addColorStop(1,'#0c2a3a');c.fillStyle=g;c.fillRect(0,0,W,H);
    c.save();c.globalCompositeOperation='screen';for(let i=0;i<6;i++){const x=140+i*140+Math.sin(t*.5+i)*30;c.fillStyle='rgba(120,190,240,.04)';c.beginPath();c.moveTo(x,-20);c.lineTo(x+34,-20);c.lineTo(x-60+i*8,560);c.lineTo(x-170+i*8,560);c.fill()}c.restore();
    const bob=Math.sin(t*.9)*5,by=345+bob,fl=Math.sin(t*1.3)*2.5;c.save();c.globalAlpha=sm(lt/CT.o6.montee);
    glow(c,480,by-30,270,'150,210,255',.2+.06*Math.sin(t*1.6));glow(c,480,by-80,130,'225,246,255',.16);
    const Q=(a,b,cc,u)=>[(1-u)*(1-u)*a[0]+2*(1-u)*u*b[0]+u*u*cc[0],(1-u)*(1-u)*a[1]+2*(1-u)*u*b[1]+u*u*cc[1]];
    const top=(s,u)=>Q([480,by-14],[480+s*90,by-66+(s>0?fl:0)],[480+s*172,by-44+(s>0?fl*1.6:0)],u),bot=(s,u)=>Q([480,by+36],[480+s*90,by+6],[480+s*176,by+34],u),P=(s,u,v)=>{const A=top(s,u),B=bot(s,u);return[A[0]+(B[0]-A[0])*v,A[1]+(B[1]-A[1])*v]};
    const poly=pt=>{c.beginPath();for(let i=0;i<=20;i++){const p=pt(i/20);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}};
    c.fillStyle='#07182a';c.beginPath();c.moveTo(480,by+54);c.quadraticCurveTo(390,by+34,296,by+52);c.lineTo(292,by+64);c.quadraticCurveTo(390,by+48,480,by+68);c.quadraticCurveTo(570,by+48,668,by+64);c.lineTo(664,by+52);c.quadraticCurveTo(570,by+34,480,by+54);c.fill();
    c.fillStyle='#0d2a44';c.beginPath();c.moveTo(480,by+44);c.quadraticCurveTo(388,by+22,300,by+36);c.lineTo(286,by-34);c.quadraticCurveTo(300,by-52,320,by-52);c.lineTo(334,by-50);c.quadraticCurveTo(480,by-90,626,by-50);c.lineTo(640,by-52);c.quadraticCurveTo(660,by-52,674,by-34);c.lineTo(660,by+36);c.quadraticCurveTo(572,by+22,480,by+44);c.fill();
    c.strokeStyle='rgba(150,210,255,.55)';c.lineWidth=2;c.stroke();
    for(const s of[-1,1]){
      for(let k=3;k>=1;k--){c.save();c.translate(s*k*1.6,k*2.2);poly(u=>P(s,u,1));c.strokeStyle='rgba(205,236,255,'+(.55-k*.12)+')';c.lineWidth=1.3;c.stroke();c.restore()}
      c.beginPath();for(let i=0;i<=20;i++){const p=top(s,i/20);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}for(let i=20;i>=0;i--){const p=bot(s,i/20);c.lineTo(p[0],p[1])}c.closePath();
      const gr=c.createLinearGradient(480+s*172,0,480,0);gr.addColorStop(0,'rgba(140,195,240,.62)');gr.addColorStop(.7,'rgba(205,236,255,.82)');gr.addColorStop(1,'rgba(150,200,235,.7)');c.fillStyle=gr;c.fill();c.strokeStyle='rgba(235,250,255,.9)';c.lineWidth=1.6;c.stroke();
      c.save();c.clip();c.fillStyle='rgba(255,255,255,.2)';c.beginPath();c.moveTo(480+s*60,by-80);c.lineTo(480+s*92,by-80);c.lineTo(480+s*30,by+60);c.lineTo(480+s*8,by+60);c.fill();c.fillStyle='rgba(255,255,255,.12)';c.beginPath();c.moveTo(480+s*118,by-80);c.lineTo(480+s*128,by-80);c.lineTo(480+s*86,by+60);c.lineTo(480+s*76,by+60);c.fill();c.restore()}
    c.strokeStyle='rgba(40,90,140,.6)';c.lineWidth=1.5;c.lineCap='round';
    for(let k=0;k<6;k++){const v=.2+k*.11,u0=.2,u1=[.86,.9,.7,.88,.8,.55][k];c.beginPath();for(let i=0;i<=12;i++){const p=P(-1,u0+(u1-u0)*i/12,v);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}c.stroke()}
    {const m=P(1,.46,.4);c.save();c.translate(m[0],m[1]);c.strokeStyle='rgba(30,85,140,.75)';c.lineWidth=1.8;for(let k=0;k<6;k++){c.save();c.rotate(k*Math.PI/3+t*.05);c.beginPath();c.moveTo(0,0);c.lineTo(0,-22);c.moveTo(0,-12);c.lineTo(-6,-18);c.moveTo(0,-12);c.lineTo(6,-18);c.stroke();c.restore()}c.restore();
     for(let k=0;k<2;k++){c.beginPath();for(let i=0;i<=10;i++){const p=P(1,.2+(.5-k*.12)*i/10,.78+k*.1);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}c.stroke()}}
    c.strokeStyle='rgba(190,230,255,.9)';c.lineWidth=2.4;c.beginPath();c.moveTo(488,by+34);c.quadraticCurveTo(494,by+56,486,by+72);c.stroke();
    const rr=rng(33);for(let i=0;i<18;i++){const s=i%2?1:-1,p=top(s,.12+rr()*.85),h=7+rr()*16;c.fillStyle='rgba(240,252,255,'+(.6+.3*Math.sin(t*2+i))+')';c.beginPath();c.moveTo(p[0]-3,p[1]+2);c.lineTo(p[0]+(rr()-.5)*4,p[1]-h);c.lineTo(p[0]+3,p[1]+2);c.fill()}
    c.restore();
    for(let i=0;i<46;i++){const q=rng(121+i),x=q()*W,u=(q()+t*(.04+q()*.07))%1,y=560-u*580;c.fillStyle='rgba(225,240,255,'+(.4*Math.sin(u*Math.PI))+')';c.beginPath();c.arc(x+Math.sin(t*1.4+i)*8,y,1+q()*2,0,7);c.fill()}
    mist(c,t,520,6,'60,120,160',.4,8,4);vig(c,.55)}
  /* légendes : les paroles de la berceuse (song) sont les 1re et 2e parties du chant du village ; formulations proposées, à confirmer par le projet Lore */
  const CAP={
   intro:[['In the heart of the forest, a village keeps a tower without knowing why.','Au cœur de la forêt, un village garde une tour sans savoir pourquoi.'],
     ['Seven brave souls stood united against adversity.',"Sept vaillants s'unirent contre l'adversité.",1],
     ['And the six followed the strongest, forever.','Et les six suivirent le plus fort, à jamais.',1],
     ['The bell fell silent. That night, villagers lost themselves in the forest.','La cloche s\'est tue. Cette nuit-là, des villageois se sont perdus dans la forêt.'],
     ['','']],
   outro:[["The Watcher has relit the light in the tower's dead lantern.",'Dans la lanterne éteinte de la tour, le Veilleur a rallumé la lumière.'],
     ['By morning, the lost ones have their faces back. They walk home to the village.','Au matin, les égarés ont retrouvé leur visage. Ils rentrent au village.'],
     ['They closed a ring around the enemy, so that it would never flee.',"Ils firent cercle autour de l'ennemi, pour qu'il ne s'enfuie jamais.",1],
     ['The one who sang was a Bellringer. He rings the bell, and will never leave the tower.','Celui qui chantait était un Sonneur. Il sonne la cloche, et ne quittera plus la tour.'],
     ['Deep in a land the cold has sealed off from the world, another tower is failing.',"Tout au fond d'une contrée que le froid a fermée au monde, une autre tour faiblit."],
     ['Chapter IV · Frostbound. To be continued.','Chapitre IV · Frostbound. À suivre.']]};
  const mkScenes=(k,sh)=>()=>CINE3_D[k].map((d,i)=>({d,en:CAP[k][i][0],fr:CAP[k][i][1],song:!!CAP[k][i][2],col:k==='outro'&&i===5?LB.CH_COL[4]:'',draw:sh[i],cue:cues3(k,i)}));
  return{
    intro:LB.cine.create({key:'intro',scenes:mkScenes('intro',intro)}),
    outro:LB.cine.create({scenes:mkScenes('outro',outro)})}
})();
const INTRO3=CINE3.intro,OUTRO3=CINE3.outro;
