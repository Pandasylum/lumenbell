/* ---------- intro et outro du Chapitre III (cadre commun LB.cine, shared/js/24-cine.js, comme aux Chapitres I et II) ----------
   Dessin : planche validée le 22 déc. 2026 (docs/planches/c3-fonds-cines.html, décision docs/decisions/2026-12-22-c3-fonds-cines.md) ; plans, caméras, durées,
   légendes et musique du 8 déc. 2026, inchangés. Intro : 5 plans, le dernier porte le titre (LB.title). Outro : 6 plans, de la nuit de la phase III à l'aube
   (plan 2), puis le nord (plan 5) et le carton « à suivre » (LB.nextCard). Une légende par plan (HTML sous l'image), les paroles de la berceuse en graphie
   de chanson (song:true). Durées dans CINE3_D, autres temps dans CT (les sons de 84-sfx.js les lisent). Décor : DEC (13-decor.js) ; villageois et Sonneur :
   PERSO (14-villageois.js) ; repères : SC3 (60-da-scenes.js). Aucun Math.random.
   Drapeaux « vue » : lb-ch3-intro (écrit à la fin ou au passage) ; l'outro n'a pas de drapeau (rejouable depuis le menu). */
const CINE3_D={intro:[6,7,7,7,6],outro:[6,7,6,7,7,7]};
const CT={
  a:{z:[1,1.15],fx:[480,470],fy:[270,250],nuit:[.02,.26]},                                                       /* A : la forêt, la tour qui veille */
  b:{z:1.5,fx:[360,440],fy:360,t0:.2,step:1.15,walk:3.2,drop:.4,grow:.6,from:512,u:[.2,.5,.8],to:[[418,438],[455,437],[492,439]],sheaf:14},   /* B : le cortège monte le chemin, gerbes au pied */
  c:{z:[2.9,1.75],fy:[132,372],fx1:690,hold:.4},                                                                /* C : cloche muette puis Sonneur (hold : part du plan sans bouger) */
  d:{z:1.9,fx:505,fy:392,perdu:2.5,debut:2.7,duree:3.2,yeux:[3.6,.5,1.2],y:466,x:520,grow:.18,tremble:40,pas:[396,640],yv:456,
     recul:[3.4,1.6,9],leve:[1,1.6,1],peur:[3.1,3.3,.5],bois:[[338,377],[398,391],[606,384],[668,396]]},                                                            /* D : la nuit, un villageois se perd */
  e:{walk:3.6,from:-70,titre:.6,yeux:[1.4,.35,1]},                                                              /* E : le Veilleur entre à sa place de combat */
  o1:{z:1.7,fx:400,fy:340,ig:3.1,igD:.6,spark:[2.4,.8],ring:[3.1,1.4],clochette:[3.6,1.2],lever:1.6,baisse:[4.6,1.2]},   /* outro 1 : la lanterne */
  o2:{t0:1.2,step:.55,marche:5.8,x:[470,560,640,720,420,780]},                                                  /* outro 2 : le matin, les égarés rentrent au loin */
  o3:{mont:[.6,3.2],cercle:[1.2,.22,.5],n:14,rx:196,ry:10,cy:442},                                              /* outro 3 : la tour, le cercle de bougies */
  o4:{zoom:4.4,glas:[.9,3.2],clochette:[.9,3.2,5.2],duree:1.6},                                                 /* outro 4 : le Sonneur */
  o5:{zoom:7,vitre:[2.2,3.4]},                                                                                                  /* outro 5 : le nord */
  o6:{montee:2.5},                                                                                   /* outro 6 : carton */
  tel:{o1fy:368,o2:18,bas:40}   /* téléphone en paysage : la légende est posée sur l'image (dès y 468) ; le cadre remonte pour garder les pieds du Veilleur au-dessus */
};
const CINE3=(()=>{
  const {VX,TX,TP,sm,pv,pathX,SON}=SC3,TAU=Math.PI*2,B=LB.da.brush,lin=LB.da.lg,poly=LB.da.poly,rn=LB.da.rn,{f,tr,el}=PERSO;
  const lum=(c,x,y,r,a)=>{if(a<=0)return;c.save();c.globalAlpha*=Math.min(1,a);c.drawImage(DEC.warm(),x-r,y-r,2*r,2*r);c.restore()};
  const nuit=(c,a)=>{if(a>0){c.fillStyle='rgba(6,20,34,'+a+')';c.fillRect(0,0,W,H)}},chaud=(c,a)=>{if(a>0){c.fillStyle='rgba(255,224,160,'+a+')';c.fillRect(0,0,W,H)}};
  const camS=SC3.cam;
  /* le Veilleur des cinés : même appui (HYF) et même taille (HS) qu'en combat, sur les dalles du premier plan ; à GY il marchait au bord du fond, trop haut pour sa taille */
  const veil=(c,x,pose,t,o)=>{c.save();c.translate(x,HYF);c.scale(HS,HS);LB.watcherShadow(c,0,0);const r=LB.drawWatcher(c,0,0,pose,t,o||{});c.restore();return r&&r.lx!=null?{lx:x+r.lx*HS,ly:HYF+r.ly*HS}:null};
  const scene=(c,t,o)=>DEC.draw(c,t,Object.assign({noCortege:true,noVig:true,calme:true,lan:0,ph:1,cine:true,K:LB.coarse?1:LB.dpr},o||{}));
  const mur=(c,x,y,s,t,o,flip)=>{c.save();c.translate(x,0);if(flip)c.scale(-1,1);PERSO.vill(c,0,y,s,t,o);c.restore()};
  const TEL=CT.tel,tel=()=>LB.cine.wing()>0;
  /* cadre remonté de dy sans zoom : les derniers TEL.bas du sol s'étirent jusqu'au bas de l'image, sans couture */
  const monteCadre=(c,dy,fn)=>{if(!tel()){fn();return}c.save();c.translate(0,-dy);fn();c.restore();const k=c.canvas.height/H,y=Math.round((H-dy-TEL.bas)*k),w=c.canvas.width,h=Math.round(TEL.bas*k);c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.drawImage(c.canvas,0,y,w,h,0,y,w,c.canvas.height-y);c.restore()};
  /* regards du bois : deux amandes qui s'ouvrent, clignent et suivent ; aucune lueur ronde */
  const yeux=(c,x,y,s,a,t,i)=>{if(a<=.02)return;const cl=((t*.9+i*1.7)%3.7)<.14?.12:1,h=Math.min(1,a*1.4)*cl;c.save();c.translate(x+Math.sin(t*.6+i)*1.4,y);c.scale(s,s);
    for(const g of[-1,1]){c.save();c.translate(g*11,0);c.scale(g,h);c.rotate(.2);f(c,[[-9,3],[-1,-8,10,-4],[4,6,-9,3]],'#7f9a3e');f(c,[[-6.5,2],[0,-5.4,7.5,-3],[2.6,3.6,-6.5,2]],'#cfe06a');f(c,[[-2,.6],[1,-3.4,3.8,-1.8],[2,1.8,-2,.6]],'#f8ffd2');c.restore()}c.restore()};
  /* anneau d'onde : trait effilé, plus fin en haut */
  /* onde de cloche, en coups de pinceau (LB.fx.onde) : r rayon, a force restante, w épaisseur */
  const onde=(c,x,y,r,rgb,a,w,sy)=>{if(a<=.01)return;const g=c.globalAlpha;c.globalAlpha=g*Math.min(1,a*1.3);LB.fx.onde(c,x,y,r,r*(sy||1),.3,w*2.4,['rgb('+rgb+')','#fff6dc'],r*.012);c.globalAlpha=g};
  /* ---- lanterne du pied de la tour : potence de fer forgé, laiton, verre à quatre pans ---- */
  const LP=SC3.LP,FL=[LP.x,LP.y+18*LP.s];
  function lanterne(c,lit,t){const s=LP.s,q=Math.sin(t*1.1)*.03;c.save();c.translate(LP.x,LP.y);c.scale(s,s);
    el(c,-6,72,20,4,'rgba(8,26,34,.42)');const Fe=['#24363c','#142329','#5f7f7a'],La=['#a87c3a','#6a4a22','#f0cf85'];
    f(c,[[-12,72],[-9,66],[9,66],[12,72]],Fe[0]);f(c,[[2,66],[9,66],[12,72],[2,72]],Fe[2]);f(c,[[-7,66],[-4,60],[4,60],[7,66]],Fe[1]);
    f(c,[[-3,62],[-2.2,40],[2.2,40],[3,62]],Fe[0]);f(c,[[.8,62],[.8,40],[2.2,40],[3,62]],Fe[2]);f(c,[[-4.4,52],[4.4,52],[4.4,55.4],[-4.4,55.4]],La[0]);f(c,[[-4.4,52],[4.4,52],[4.4,53],[-4.4,53]],La[2]);
    /* volutes */
    tr(c,[[-2,44],[-13,45,-13,37]],Fe[0],2.6);tr(c,[[2,44],[13,45,13,37]],Fe[2],2);
    c.translate(0,38);c.rotate(q);c.translate(0,-38);
    if(lit>0)lum(c,0,20,46,.5*lit);
    f(c,[[-13,38],[-11,34],[11,34],[13,38],[8,42],[-8,42]],La[0]);f(c,[[-13,38],[13,38],[8,42],[-8,42]],La[1]);f(c,[[-11,34],[11,34],[11.6,35.2],[-11.6,35.2]],La[2]);
    f(c,[[-9.6,34],[-12,6],[12,6],[9.6,34]],lit>0?DV.mix('#1c3038','#b87a34',Math.min(1,lit)):'#1c3038');
    if(lit>0){c.globalAlpha=Math.min(1,lit);f(c,[[-6.6,34],[-8.4,8],[3,8],[2,34]],'#f2b85c');f(c,[[-5,34],[-5,14],[2,14],[2,34]],'#ffd98e');c.globalAlpha=1;DV.flamme(c,0,33,19*Math.min(1,.25+lit*.75),t*1.1,1)}
    else{f(c,[[-6.4,32],[-8,9],[-4.6,9],[-3.6,32]],'rgba(190,214,200,.26)');c.fillStyle='#3a2a18';c.fillRect(-.6,28,1.2,5)}
    for(const [x0,x1,w,k] of[[-9.6,-12,2.2,0],[-2.6,-3.4,1.6,0],[4,5,1.6,1],[9.6,12,2.4,2]])tr(c,[[x0,34],[x1,6]],La[k],w);
    f(c,[[-15,7],[-12,2],[12,2],[15,7]],La[0]);f(c,[[4,2],[12,2],[15,7],[5,7]],La[2]);f(c,[[-12,2],[-5,-3,-4,-9],[4,-9],[5,-3,12,2]],La[1]);f(c,[[0,2],[1,-4,1,-9],[4,-9],[5,-3,12,2]],La[0]);tr(c,[[4.4,-8],[6,-3,12,1.6]],La[2],1.2);el(c,0,-11,3,2.6,La[0]);el(c,.8,-11.8,1.4,1.1,La[2]);
    c.restore()}
  const napL=a=>['nL2',LP.x,466,190,46,['rgba(255,206,122,.5)','rgba(248,184,108,.32)','rgba(226,156,96,.17)'],a];
  /* ---- racines qui bâillonnent la cloche ---- */
  function bride(c,t){c.save();{const q=DV.baie(),a=TP(TX,-128)[1];q.rect(TX-46,a-14,92,110);c.clip(q)}const C=DV.pal(),T=[C.mid[0],C.fg[1],C.mid[2]],p=TP(TX,-150),y0=p[1]-22,s=Math.sin(t*.7)*1.2;
    const L=[[[-30,-8,7],[-24,14,8],[-12,34,7],[6,44,6],[22,58,4],[27,76,1]],[[26,-12,8],[24,10,8],[16,28,7],[-2,40,6],[-20,54,4.4],[-28,74,2.6],[-26,92,1]],[[-10,-14,6],[-8,8,6],[-3,26,5],[-8,48,4],[2,68,3],[-3,92,1]],[[12,-14,5],[10,6,5],[14,26,4.4],[9,50,3.4],[15,70,2.4],[11,86,1]]];
    L.forEach((K,i)=>DV.bois(c,K.map((q,j)=>[TX+q[0]+s*j*.18*(i%2?1:-1),y0+q[1],q[2]]),18,T,{seed:300+i,rim:.75,vei:3,w:1.1,s:1}));
    const r=rn(44);for(let i=0;i<9;i++){const x=TX-26+r()*52,y=y0+4+r()*66,a=r()*TAU,z=4+r()*3;c.fillStyle=C.mousse[i%3];c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a-.8)*z,y+Math.sin(a-.8)*z,x+Math.cos(a)*z*1.5,y+Math.sin(a)*z*1.5);c.quadraticCurveTo(x+Math.cos(a+.8)*z,y+Math.sin(a+.8)*z,x,y);c.fill()}c.restore()}
  /* baie du clocher : grise éteinte, chaude allumée (jamais de lueur à la pointe) */
  const baie=(c,k)=>{if(k<=0)return;const p=DV.baie(),y=TP(TX,-150)[1];c.save();c.clip(p);c.globalAlpha=k;c.fillStyle='#8a5a2a';c.fillRect(TX-40,y-60,80,130);c.fillStyle='#c98a3e';c.beginPath();c.ellipse(TX,y+26,26,40,0,0,TAU);c.fill();c.fillStyle='#f0c272';c.beginPath();c.ellipse(TX,y+36,16,26,0,0,TAU);c.fill();c.restore()};
  /* la lumière qui monte sur la pierre : trois pans, front en flammèches douces */
  function monte(c,up,t){if(up<=0)return;const yT=lerp(436,72,up),k=Math.min(1,up*3),hw=y=>57+27*(y-115)/315;c.save();const p=new Path2D();p.moveTo(TX-100,440);p.lineTo(TX-100,yT+10);for(let i=0;i<=10;i++)p.lineTo(TX-100+i*20,yT+Math.sin(i*1.4+t*1.7)*7+(i%2)*5);p.lineTo(TX+100,440);p.closePath();c.clip(p);
    c.globalCompositeOperation='overlay';const pan=(a,b,col)=>poly(c,[[TX+a*hw(430),430],[TX+a*hw(115),115],[TX+a*66,115],[TX+a*66,92],[TX+b*66,92],[TX+b*66,115],[TX+b*hw(115),115],[TX+b*hw(430),430]],col);
    pan(-1,-.4,'rgba(232,140,60,'+.42*k+')');pan(-.4,.4,'rgba(255,176,84,'+.6*k+')');pan(.4,1,'rgba(255,206,120,'+.66*k+')');c.globalCompositeOperation='source-over';
    c.strokeStyle='rgba(255,232,178,'+.85*k+')';c.lineWidth=2;c.beginPath();c.moveTo(TX+hw(430),430);c.lineTo(TX+hw(115),115);c.moveTo(TX+66,115);c.lineTo(TX+66,92);c.stroke();c.lineWidth=1.2;c.globalAlpha=.6;c.beginPath();c.moveTo(TX+.4*hw(430),430);c.lineTo(TX+.4*hw(115),115);c.stroke();c.restore()}
  const intro=[
   (p,t,lt,st,c)=>{const A=CT.a;camS(c,lerp(A.z[0],A.z[1],sm(p)),lerp(A.fx[0],A.fx[1],p),lerp(A.fy[0],A.fy[1],p));scene(c,t,{cov:.9*sm(p)});c.restore();nuit(c,A.nuit[0]+A.nuit[1]*sm(p));DEC.front(c)},
   (p,t,lt,st,c)=>{const Q=CT.b;camS(c,Q.z,lerp(Q.fx[0],Q.fx[1],sm(p)),Q.fy);scene(c,t);
     /* les trois sont déjà sur le chemin à l'ouverture, échelonnés : personne n'apparaît ; ils arrivent aux mêmes instants qu'avant */
     Q.u.map((u,i)=>{const t0=Q.t0+i*Q.step,ar=t0+Q.walk,q=clp(lt/ar,0,1),e=q<.86?q*1.075:1-Math.pow((1-q)/.14,2)*.0755,y0=Q.from+i*40,y=lerp(y0,Q.to[i][1],1-Math.pow(1-e,1.35)),v=clp((y-460)/60,0,1),x=lerp(Q.to[i][0],pathX(y,u),v*v*(3-2*v))+(i-1)*30*v;return{i,x,y,q,t0}}).sort((a,b)=>a.y-b.y).forEach(({i,x,y,q,t0})=>{
       const d=lt-(t0+Q.walk+Q.drop-.25),pli=d>0?Math.sin(Math.min(1,d/1.3)*Math.PI):0,pose=sm(d/.6),s=pv(y);
       const vit=q<1?Math.min(1,(1-q)*8):0;
       PERSO.vill(c,x,y,s,lt,{k:i,ph:lt*5.2*1+i,still:vit<.2,dos:1,pli,porte:1-sm(d/.25)});
       if(d>.05){const gx0=x+15*s,gy0=y-44*s;DV.gerbe(c,lerp(gx0,Q.to[i][0]+Q.sheaf,pose),lerp(gy0,Q.to[i][1]+3,pose),s*1.12)}});
     c.restore();nuit(c,.06);DEC.front(c)},
   (p,t,lt,st,c)=>{const K=CT.c,u=sm((p-K.hold)/(1-K.hold));camS(c,lerp(K.z[0],K.z[1],u),lerp(TX,K.fx1,u),lerp(K.fy[0],K.fy[1],u));scene(c,t,{noSonneur:true});
     bride(c,t);PERSO.sonneur(c,SON.x,SON.y-2,1.05,t);PERSO.notes(c,SON.x-26,SON.y-84,t,.9);c.restore();nuit(c,.03);DEC.front(c)},
   (p,t,lt,st,c)=>{const D=CT.d,tm=sm((lt-D.debut)/D.duree),out=lt>D.perdu;camS(c,D.z,D.fx,D.fy);
     scene(c,t,{cov:.95,luc:0,back:(c,t)=>D.bois.forEach((e,i)=>yeux(c,e[0]+[-14,0,38,44][i],e[1]-6,.7,sm((lt-D.yeux[0]-i*D.yeux[1])/D.yeux[2]),t,i))});
     const rec=sm((lt-D.recul[0])/D.recul[1])*D.recul[2];mur(c,D.pas[0]-rec,D.yv,pv(D.yv),t,{k:1,still:true,leve:sm((lt-D.leve[0])/D.leve[2]),tete:-.04,peur:sm((lt-D.peur[0])/D.peur[2])},true);mur(c,D.pas[1]+rec,D.yv,pv(D.yv),t,{k:2,still:true,leve:sm((lt-D.leve[1])/D.leve[2]),tete:-.03,peur:sm((lt-D.peur[1])/D.peur[2])},false);
     const tb=tm>0&&tm<1?Math.sin(lt*D.tremble)*.9*Math.sin(tm*Math.PI):0,g=pv(D.y)*(1+D.grow*tm);PERSO.vill(c,D.x+tb,D.y,g,t,{k:0,still:true,out,roots:tm,tete:sm((lt-D.perdu)/1.2)*.16-tm*.1});
     c.restore();nuit(c,.16+.12*tm);DEC.front(c)},
   (p,t,lt,st,c)=>{const E=CT.e,u=clp(lt/E.walk,0,1),x=lerp(E.from,VX,sm(u));scene(c,t,{lan:sm((x-40)/170),back:(c,t)=>SC3.WOOD.forEach((e,i)=>yeux(c,e[0],e[1]-6,e[2]*1.1,.9*sm((lt-E.yeux[0]-i*E.yeux[1])/E.yeux[2]),t,i))});
     veil(c,x,u<1?'walk':'idle',lt);nuit(c,.08-.06*sm(lt/3));DEC.front(c);LB.title(c,lt,E.titre,{col:LB.CH_COL[3],sub:_('Chapter III · Hollow Roots','Chapitre III · Hollow Roots')})}];
  const outro=[
   (p,t,lt,st,c)=>{const O=CT.o1,ig=sm((lt-O.ig)/O.igD);camS(c,O.z,O.fx,tel()?TEL.o1fy:O.fy);scene(c,t,{ph:3,lan:1,nappes:[napL(ig*(.94+.06*Math.sin(t*6)))]});lanterne(c,ig,t);
     const k=sm(lt/O.lever)*(1-sm((lt-O.baisse[0])/O.baisse[1])),r=veil(c,VX,'raise',t,{k}),L=r&&r.lx!=null?[r.lx,r.ly]:[VX+60,HYF-150],u=clp((lt-O.spark[0])/O.spark[1],0,1),at=v=>[lerp(L[0],FL[0],v),lerp(L[1],FL[1],v)-Math.sin(v*Math.PI)*46];
     if(u>0&&u<1){LB.fx.ruban(c,v=>at(v)[0],v=>at(v)[1],Math.max(0,u-.34),u,.62,t,LB.fx.RUBAN.or);const q=at(u);lum(c,q[0],q[1],13,.8);el(c,q[0],q[1],3,3,'#fff6d6')}
     const w=clp((lt-O.ring[0])/O.ring[1],0,1);if(w>0&&w<1)onde(c,FL[0],FL[1],8+w*70,'255,222,150',(1-w)*.6,1.6*(1-w)+.4,.6);if(ig>0&&w<1)for(let i=0;i<9;i++){const a=i/9*TAU+.3,d=w*(22+i%3*9),y=FL[1]+Math.sin(a)*d*.7+w*w*22;c.globalAlpha=1-w;el(c,FL[0]+Math.cos(a)*d,y,1.5,1.5,'#ffd98e')}c.globalAlpha=1;
     const cw=clp((lt-O.clochette[0])/O.clochette[1],0,1);if(cw>0&&cw<1)for(let i=0;i<2;i++)onde(c,L[0]-4,L[1]+26,6+cw*22+i*8,'246,232,180',(1-cw)*.55,1.2);
     c.restore();nuit(c,.14*(1-ig));DEC.front(c)},
   (p,t,lt,st,c)=>{const O=CT.o2;monteCadre(c,TEL.o2,()=>{camS(c,lerp(1,1.12,sm(p)),lerp(520,430,p),lerp(290,300,p));
     scene(c,t,{ph:4,lan:.35,luc:0,nappes:[napL(.35)],back:(c,t)=>O.x.forEach((x0,i)=>{const q=clp((lt-(O.t0+i*O.step))/O.marche,0,1),x=x0-q*(x0+120),y=433+(i%3),mv=q>0&&q<1;if(x>-60-LB.ailes.X)PERSO.vill(c,x,y,.44+(i%3)*.03,t,{k:i%3,ph:lt*4.4+i*1.9,still:!mv,out:true,fume:0,gris:.32})})});
     lanterne(c,.9,t);veil(c,VX,'idle',t);c.restore()});nuit(c,.2*(1-sm(p*1.6)));chaud(c,.07*sm(p));c.save();c.globalAlpha=.4;DEC.front(c);c.restore()}   /* l'aube : bords à peine assombris */,
   (p,t,lt,st,c)=>{const O=CT.o3,up=sm((lt-O.mont[0])/O.mont[1]),N=O.n,b=sm((up-.7)/.3);let tot=0;
     const cand=(c,i)=>{const a=i/N*TAU+.4,u=sm((lt-O.cercle[0]-i*O.cercle[1])/O.cercle[2]);if(u<=0)return;const x=TX+Math.cos(a)*O.rx,y=O.cy+Math.sin(a)*O.ry;el(c,x-2,y,6,1.6,'rgba(8,26,34,.4)');c.fillStyle='#cbb98c';c.fillRect(x-2.4,y-9,4.8,9);c.fillStyle='#efe3bd';c.fillRect(x-1,y-8.4,2,8);lum(c,x,y-13,13,.4*u);DV.flamme(c,x,y-9,10*u,t,i)};
     for(let i=0;i<N;i++)tot+=sm((lt-O.cercle[0]-i*O.cercle[1])/O.cercle[2])/N;
     camS(c,1.15,460,270);scene(c,t,{nappes:[napL(1),['nC',TX,444,250,36,['rgba(255,206,122,.34)','rgba(248,184,108,.24)','rgba(226,156,96,.13)'],tot]],back:c=>{for(let i=0;i<N;i++)if(Math.sin(i/N*TAU+.4)<0)cand(c,i)},baie:c=>{monte(c,up,t);baie(c,b)}});
     for(let i=0;i<N;i++)if(Math.sin(i/N*TAU+.4)>=0)cand(c,i);
     const rr=sm((lt-O.cercle[0]-N*O.cercle[1])/1.2);if(rr>0&&rr<1)onde(c,TX,O.cy,O.rx*(1+(1-rr)*.06),'255,222,150',.5*Math.sin(rr*Math.PI),1.6,O.ry/O.rx);
     lanterne(c,1,t);c.restore();nuit(c,.1*(1-up));DEC.front(c)},
   (p,t,lt,st,c)=>{const O=CT.o4,u=sm(lt/O.zoom),bell=[TX,TP(TX,-140)[1]];camS(c,lerp(2.5,1.5,u),lerp(TX,690,u),lerp(140,330,u));let eclat=0;O.glas.forEach(n=>{const d=lt-n;if(d>0&&d<O.duree)eclat=Math.max(eclat,1-d/O.duree)});
     scene(c,t,{noSonneur:true,nappes:[napL(1)],baie:c=>{monte(c,1,t);baie(c,.86+.14*eclat)}});lanterne(c,1,t);DEC.ringBell(O.glas.map(n=>lt-n));
     O.glas.forEach(n=>{const d=lt-n;if(d>0&&d<O.duree){const b=d/O.duree;for(let i=0;i<3;i++)onde(c,bell[0],bell[1],30+b*(70+i*24),'255,230,166',(1-b)*(.7-i*.18),2.4*(1-b)+.5-i*.1,.92)}});
     let chime=-1;O.clochette.forEach(n=>{const d=lt-n;if(d>0&&d<1.1)chime=d/1.1});PERSO.sonneur(c,SON.x,SON.y-2,1.05,t,{chime});PERSO.notes(c,SON.x-26,SON.y-84,t,.9);c.restore();nuit(c,.02);DEC.front(c)},
   (p,t,lt,st,c)=>{const u=sm(lt/CT.o5.zoom);camS(c,lerp(1.0,1.12,u),lerp(480,560,u),270);nord(c,lt,t);c.restore();vnord(c)},
   (p,t,lt,st,c)=>{LB.nextCard(c,lt,{n:4,name:'Frostbound',col:LB.CH_COL[4],decor:c=>livre2(c,lt,t)})}];

  /* ---- outro 5, le nord : même monde que le C4 (gris-bleu d'acier, pics, grande lune derrière les nuages) ; la tour, pas encore découverte, reste une silhouette sombre ; sa fenêtre s'éteint au gris ---- */
  let NL=null;LB.mem.set('c3-nord',{uses:['intro','outro'],free:()=>{if(NL)for(const k in NL)LB.mem.zero(NL[k]);NL=null}});
  const pics=(c,base,h,seed,T,pas)=>{const r=rn(seed),X0=-220,X1=W+220,S=[];let x=X0;while(x<X1){const w=pas*(.7+r()*.8),hh=h*(.45+r()*.7);S.push([x,w,hh]);x+=w*.62}
    S.forEach(([x,w,hh],i)=>{const y=base,sx=x+w*(.46+((i*7)%5)*.03),top=y-hh,k=n=>((i*13+n*7)%10)/10;poly(c,[[x-w*.12,y+60],[x+w*.14,y-hh*.3],[x+w*.24,y-hh*.46],[sx-w*.08,y-hh*.84],[sx,top],[sx+w*.1,y-hh*.8],[x+w*.76,y-hh*.42],[x+w*.9,y-hh*.2],[x+w*1.14,y+60]],T[0]);
      poly(c,[[sx,top],[sx+w*.1,y-hh*.8],[x+w*.76,y-hh*.42],[x+w*.9,y-hh*.2],[x+w*1.14,y+60],[sx+w*.06,y+60],[sx-w*.04,y-hh*.3],[sx+w*.05,y-hh*.55]],T[1]);
      poly(c,[[sx,top],[sx+w*.1,y-hh*.8],[sx+w*(.17+k(1)*.06),y-hh*.62],[sx+w*.09,y-hh*.66],[sx+w*.05,y-hh*.52],[sx-w*.01,y-hh*.68],[sx-w*.07,y-hh*.62],[sx-w*.08,y-hh*.84]],T[2])})};
  const neige=(c,pts,T,h)=>{const p=new Path2D();DV.suite(p,pts,true);p.lineTo(W+240,H+40);p.lineTo(-240,H+40);p.closePath();c.fillStyle=T[0];c.fill(p);c.save();c.clip(p);c.translate(0,h);c.fillStyle=T[1];c.fill(p);c.translate(0,h*2.2);c.fillStyle=T[2];c.fill(p);c.restore();c.strokeStyle='rgba(226,240,250,.55)';c.lineWidth=1.4;const q=new Path2D();DV.suite(q,pts,true);c.stroke(q)};
  function bakeN(){if(NL)return;const k=1.5,lay=fn=>LB.cacheLayer(W+400,H,c=>{c.translate(200,0);fn(c)},{k});NL={
    fond:lay(c=>{c.fillStyle=lin(c,0,0,0,H,[[0,'#0b1522'],[.36,'#1c3247'],[.62,'#3d5a70'],[.8,'#7b95a5']]);c.fillRect(-200,0,W+400,H);B(c,null,[-200,20,W+400,200],40,'rgba(150,186,214,.05)',5,-.05,280,16);const r=rn(12);for(let i=0;i<150;i++){c.fillStyle='rgba(232,242,250,'+(.1+r()*.5)+')';c.fillRect(-200+r()*(W+400),r()*r()*240,1.2,1.2)}
      const m=new Path2D(),M=[300,170,84];m.arc(...M,0,TAU);LB.da.glow(c,300,170,170,'170,196,214',.2);c.fillStyle=lin(c,0,86,0,254,[[0,'#dbe6ea'],[1,'#8fa7b5']]);c.fill(m);c.save();c.clip(m);[[-.3,-.3,.34,.22,.3],[.3,.1,.26,.3,.6],[-.25,.45,.3,.16,0]].forEach(q=>el(c,300+q[0]*84,170+q[1]*84,q[2]*84,q[3]*84,'rgba(120,146,164,.34)',q[4]));B(c,null,[216,86,168,168],40,'rgba(240,248,252,.12)',9,-.35,50,8);c.restore();
      const L=[300,170];LB.da.banc(c,250,318,460,96,11,'#4a6579','#a9bfcb','rgba(30,50,68,.42)',L);LB.da.banc(c,760,276,440,90,23,'#33495c','#7b94a4','rgba(20,36,52,.45)',L);LB.da.banc(c,-30,262,360,80,31,'#54707f','#a9bfcb','rgba(36,56,72,.4)',L);
      pics(c,392,150,5,['#6f8a9a','#5b7687','#b9cbd4'],150);c.fillStyle=lin(c,0,290,0,410,[[0,'rgba(150,176,192,0)'],[1,'rgba(168,192,206,.75)']]);c.fillRect(-200,290,W+400,120);pics(c,418,104,9,['#4b6678','#3a5467','#93abb9'],128);c.fillStyle=lin(c,0,340,0,430,[[0,'rgba(150,176,192,0)'],[1,'rgba(160,186,202,.7)']]);c.fillRect(-200,340,W+400,90)}),
    sol:lay(c=>{const s=rn(21);
      /* sapins noirs sous la neige, au pied des pics */
      for(let i=0;i<46;i++){const x=-200+i*30+s()*18,h=20+s()*26,y=414+s()*6;if(Math.abs(x-640)<74)continue;poly(c,[[x-h*.24,y],[x,y-h],[x+h*.24,y]],'#2c4456');poly(c,[[x,y-h],[x+h*.24,y],[x+h*.1,y],[x+h*.02,y-h*.6]],'#7d97a6')}
      neige(c,[[-240,432],[-60,414],[120,426],[330,404],[480,420],[640,398],[800,420],[980,408],[1200,428]],['#a5bcca','#7f9bac','#668497'],5);
      /* rocher et tour : silhouette commune de la tour du hub, sombre et sans matière */
      /* l'éperon rocheux : il sort de la neige (sa base est enfouie), plateau plat plus large que le socle de la tour, pans côté lune à gauche, neige sur les replats */
      poly(c,[[528,472],[540,436],[556,424],[562,410],[580,404],[586,391],[694,391],[702,402],[716,406],[724,420],[738,430],[748,472]],'#1a2a38');
      poly(c,[[528,472],[540,436],[556,424],[562,410],[580,404],[586,391],[600,391],[596,408],[582,418],[578,434],[562,446],[556,472]],'#3a5568');poly(c,[[612,391],[640,391],[632,410],[618,420],[614,440],[600,440],[606,414]],'#26394a');poly(c,[[694,391],[702,402],[716,406],[724,420],[738,430],[748,472],[700,472],[690,430],[678,412],[676,391]],'#121f2b');
      [[[554,425],[561,410.5],[580,404],[587,409],[572,416],[566,424]],[[534,446],[541,435],[556,424],[566,431],[552,440],[544,452]],[[698,404],[703,401.6],[716,405.6],[724,417],[712,412]]].forEach((q,i)=>poly(c,q,i<2?'#a9c0cd':'#7f9aaa'));
      poly(c,[[584,392],[588,387.6],[692,387.6],[697,392],[688,394.6],[664,393],[640,395],[612,393],[596,395.4]],'#9db6c4');LB.da.fleche(c,640,391,122,'#111d2a','#0b141e');
      /* congère contre le socle */
      f(c,[[590,391.6],[598,386,606,389.4],[622,392.4,640,390.4],[660,388.4,676,390],[686,387.6,692,391.6],[640,396,590,391.6]],'#b7ccd7');
      neige(c,[[-240,462],[-40,448],[180,464],[400,440],[610,422],[760,440],[960,430],[1200,452]],['#bccfd9','#93adbc','#7793a5'],6);
      /* la route perdue : poteaux que la neige avale, de moins en moins hauts */
      [[118,520,62],[250,486,42],[356,462,29],[440,446,20],[506,435,14],[556,427,10]].forEach(([x,y,h],i)=>{poly(c,[[x-h*.6,y+h*.1],[x,y-1],[x+h*.1,y+1],[x-h*.5,y+h*.18]],'rgba(38,60,78,.35)');c.save();c.translate(x,y);c.rotate((i%2?.1:-.08));c.fillStyle='#22333f';c.fillRect(-h*.05,-h,h*.1,h*1.02);c.fillStyle='#6d8798';c.fillRect(-h*.05,-h,h*.03,h);if(i<4){c.fillStyle='#22333f';c.fillRect(-h*.05,-h*.84,h*.42,h*.07)}c.fillStyle='#e3edf2';c.beginPath();c.ellipse(0,-h,h*.1,h*.05,0,0,TAU);c.fill();c.restore();c.fillStyle='#d3e0e7';c.beginPath();c.ellipse(x,y+1,h*.2,h*.06,0,0,TAU);c.fill()});
      neige(c,[[-240,510],[-40,520],[150,502],[380,524],[600,500],[820,516],[1010,496],[1200,506]],['#9db5c3','#7391a3','#587589'],8)}),
    brume:LB.cacheLayer(320,70,c=>{const r=rn(3);for(let i=0;i<9;i++){c.save();c.translate(60+r()*200,35+(r()-.5)*12);c.scale(1,.24);const w=50+r()*40,g=c.createRadialGradient(0,0,0,0,0,w);g.addColorStop(0,'rgba(206,222,232,.5)');g.addColorStop(1,'rgba(206,222,232,0)');c.fillStyle=g;c.fillRect(-w,-w,2*w,2*w);c.restore()}},{k:1})}}
  const N_R=rn(4711),N_S=Array.from({length:120},(_,i)=>{const q=N_R;return[q(),q(),q(),q(),i%3]});
  function flocons(c,t,n,vx,col){c.fillStyle=col||'#eef6fb';const E=W+360;for(let i=0;i<n;i++){const s=N_S[i],z=s[4]+1,x=((s[0]*E+t*vx*(z*.5+.3)+Math.sin(t*(.8+s[2])+i)*10)%E+E)%E-180,y=(s[1]*(H+20)+t*(26+z*20))%(H+20)-10,r=.7+z*.55+s[3]*.5;c.globalAlpha=.25+z*.2;c.beginPath();c.ellipse(x,y,r*1.25,r,.4,0,TAU);c.fill()}c.globalAlpha=1}
  function nord(c,lt,t){LB.mem.use('c3-nord');bakeN();c.drawImage(NL.fond,-200,0,W+400,H);
    const br=(y,n,sd,a,v)=>{for(let i=0;i<n;i++){const r=rn(sd+i*5),w=300+r()*260,S=W+800,x=((r()*S+t*v*(.7+r()*.6))%S)-600;c.globalAlpha=a*(.7+r()*.5);c.drawImage(NL.brume,x,y+r()*26-w*.12,w,w*.24)}c.globalAlpha=1};
    br(368,5,40,.6,9);c.drawImage(NL.sol,-200,0,W+400,H);
    /* la fenêtre du clocher : bleue, elle vacille, puis il ne reste que le gris de la vitre */
    const s=270/186,yb=391-8*s,v=clp(1-sm((lt-CT.o5.vitre[0])/CT.o5.vitre[1]),0,1),fv=v*(.72+.28*Math.sin(t*7.1)*Math.sin(t*2.7+1));c.save();c.translate(640,yb);c.scale(s,s);const w=new Path2D('M-7.4 -96V-111Q-7.4 -120 0 -120Q7.4 -120 7.4 -111V-96Z');c.fillStyle='#66737c';c.fill(w);c.globalAlpha=fv;c.fillStyle='#8fc8ea';c.fill(w);c.fillStyle='#e4f5ff';c.beginPath();c.ellipse(0,-104,3,7*(.6+.4*fv),0,0,TAU);c.fill();c.globalAlpha=1;c.strokeStyle='#111d2a';c.lineWidth=1.4;c.beginPath();c.moveTo(0,-121);c.lineTo(0,-96);c.moveTo(-8,-107);c.lineTo(8,-107);c.stroke();c.restore();
    br(414,4,70,.5,-13);
    /* neige soulevée au ras du sol */
    c.lineCap='round';for(let i=0;i<9;i++){const u=((t*.16+i*.37)%1),x=-160+u*(W+320),y=452+((i*37)%70),l=60+((i*23)%60);c.globalAlpha=.5*Math.sin(u*Math.PI);c.strokeStyle='#e6f0f6';c.lineWidth=1.3;c.beginPath();c.moveTo(x-l,y+3);c.quadraticCurveTo(x-l*.4,y-5,x,y+Math.sin(t*2+i)*2);c.stroke()}c.globalAlpha=1;
    flocons(c,t,LB.lowMem?60:120,34)}
  let vn=null;const vnord=c=>{if(!vn)vn=LB.cacheLayer(W,H,q=>{const g=q.createRadialGradient(W*.52,H*.5,H*.5,W*.5,H*.5,H*1.05);g.addColorStop(0,'rgba(6,12,22,0)');g.addColorStop(1,'rgba(6,12,22,.62)');q.fillStyle=g;q.fillRect(0,0,W,H)},{k:.5});c.drawImage(vn,0,0,W,H)};
  /* ---- outro 6 : le livre de glace, seul dans la nuit du nord ---- */
  function livre2(c,lt,t){LB.mem.use('c3-nord');bakeN();c.fillStyle=lin(c,0,0,0,H,[[0,'#060c15'],[.55,'#0e2233'],[1,'#23445a']]);c.fillRect(0,0,W,H);
    c.save();c.globalAlpha=.16;c.drawImage(NL.fond,-200,60,W+400,H);c.restore();
    /* table de neige */
    const E=LB.ailes.X+220;f(c,[[-E,H+20],[-E,470],[200,440,480,446],[760,440,W+E,474],[W+E,H+20]],'#3c5b70');f(c,[[-E,H+20],[-E,486],[200,456,480,462],[760,456,W+E,490],[W+E,H+20]],'#2c485c');tr(c,[[-E,470],[200,440,480,446],[760,440,W+E,474]],'rgba(200,224,238,.5)',1.4);
    const al=sm(lt/CT.o6.montee),bob=Math.sin(t*.9)*4,by=352+bob;c.save();c.globalAlpha=al;
    el(c,480,456,176-bob*3,13,'rgba(8,18,28,.5)');
    /* couverture : cuir pris dans la glace, coins de métal */
    f(c,[[480,by+58],[380,by+34,288,by+50],[270,by-36],[360,by-60,480,by-26],[600,by-60,690,by-36],[672,by+50],[580,by+34,480,by+58]],'#0c1c2b');f(c,[[480,by+52],[382,by+29,294,by+43],[277,by-34],[362,by-56,480,by-22],[598,by-56,683,by-34],[666,by+43],[578,by+29,480,by+52]],'#1d3a50');
    for(const s of[-1,1]){poly(c,[[480+s*203,by-34],[480+s*180,by-41],[480+s*184,by-27],[480+s*200,by-18]],'#7d9fb4');poly(c,[[480+s*186,by+43],[480+s*166,by+38],[480+s*170,by+27],[480+s*190,by+27]],'#5d7f95')}
    /* pages : tranches, puis page du dessus, bombée ; elles respirent */
    const res=Math.sin(t*1.1)*2;
    for(const s of[-1,1]){for(let k=4;k>=0;k--){const d=k*2.4,o=k*1.7;f(c,[[480,by-18+d],[480+s*70,by-70+d+(s>0?res:-res*.5),480+s*(184+o),by-48+d],[480+s*(178+o),by+32+d],[480+s*76,by+8+d,480,by+42+d]],k?['#a9c6d6','#7fa2b7','#9dbccd','#6f93a9'][k-1]:s<0?'#c3d9e4':'#dcebf2')}
      c.save();const p=new Path2D();p.moveTo(480,by-18);p.quadraticCurveTo(480+s*70,by-70+(s>0?res:-res*.5),480+s*184,by-48);p.lineTo(480+s*178,by+32);p.quadraticCurveTo(480+s*76,by+8,480,by+42);p.closePath();c.clip(p);
      f(c,[[480,by-24],[480+s*34,by-54],[480+s*30,by+30],[480,by+46]],s<0?'rgba(70,104,128,.5)':'rgba(96,132,156,.42)');f(c,[[480+s*96,by-80],[480+s*126,by-80],[480+s*88,by+50],[480+s*66,by+50]],'rgba(255,255,255,.3)');f(c,[[480+s*140,by-80],[480+s*148,by-80],[480+s*116,by+50],[480+s*108,by+50]],'rgba(255,255,255,.22)');
      B(c,null,[480+(s<0?-184:0),by-70,184,120],16,'rgba(90,128,152,.16)',31+s,.2*s,60,5);c.restore()}
    /* écriture à demi effacée, flocon gravé */
    c.lineCap='round';const Lg=(s,v,u0,u1,a)=>{c.strokeStyle='rgba(46,82,110,'+a+')';c.lineWidth=1.6;c.beginPath();for(let i=0;i<=10;i++){const u=u0+(u1-u0)*i/10,x=480+s*u*178,yt=by-18-Math.sin(u*2.2)*36+u*0,y=yt+v*62+u*2;i?c.lineTo(x,y+Math.sin(i*2.1+v*9)*.7):c.moveTo(x,y)}c.stroke()};
    for(let k=0;k<6;k++)Lg(-1,.2+k*.12,.16,[.88,.8,.9,.7,.84,.5][k],.62-k*.07);for(let k=0;k<2;k++)Lg(1,.84+k*.1,.2,.66-k*.2,.4);
    c.save();c.translate(576,by-16);c.scale(1,.86);c.rotate(-.06);c.strokeStyle='#2f6488';c.lineWidth=2;for(let k=0;k<6;k++){c.save();c.rotate(k*Math.PI/3);c.beginPath();c.moveTo(0,-3);c.lineTo(0,-25);c.moveTo(0,-11);c.lineTo(-6,-17);c.moveTo(0,-11);c.lineTo(6,-17);c.moveTo(0,-18);c.lineTo(-4,-22);c.moveTo(0,-18);c.lineTo(4,-22);c.stroke();c.restore()}c.restore();
    /* une page se soulève et retombe, sans se tourner */
    {const q=Math.pow(Math.max(0,Math.sin(t*.55)),2),a=q*.9,x1=480+Math.cos(a)*182,y1=by-48-Math.sin(a)*84,x2=480+Math.cos(a)*176,y2=by+32-Math.sin(a)*80;if(q>.01){f(c,[[480,by-18],[lerp(550,520,q),by-70-q*58,x1,y1],[x2,y2],[lerp(556,526,q),by+8-q*50,480,by+42]],'rgba(226,240,247,.94)');f(c,[[480,by-18],[lerp(550,520,q),by-70-q*58,x1,y1],[x1-10,y1+4],[lerp(550,520,q),by-58-q*54,480,by-10]],'#ffffff');tr(c,[[x1,y1],[x2,y2]],'#8fb2c6',1.4)}}
    /* cristaux de givre sur la tranche haute et la reliure */
    const r=rn(33);for(let i=0;i<22;i++){const s=i%2?1:-1,u=.1+r()*.88,x=480+s*u*184,y=by-18-Math.sin(u*2.4)*38+u*4-(u>.8?(u-.8)*10:0),h=9+r()*20,w=2.4+r()*3,l=(r()-.5)*9;poly(c,[[x-w,y+3],[x+l,y-h],[x+w,y+3]],'#a9cde0');poly(c,[[x+l,y-h],[x+w,y+3],[x+w*.1,y+3]],'#eefaff')}
    [[288,by+48,14],[318,by+44,9],[352,by+40,18],[640,by+42,12],[664,by+48,17],[604,by+38,10]].forEach(([x,y,h])=>{poly(c,[[x-3,y],[x+3,y],[x+.4,y+h]],'#9fc4d8');poly(c,[[x,y],[x+3,y],[x+.4,y+h]],'#e2f3fb')});
    /* signet */
    f(c,[[484,by+40],[500,by+58,490,by+82],[496,by+90],[486,by+87],[480,by+94],[480,by+80],[488,by+58,476,by+42]],'#4f86a8');tr(c,[[484,by+41],[499,by+58,489,by+82]],'#a9d6ee',1.2);
    c.restore();
    flocons(c,t,LB.lowMem?40:80,12);
    vnord(c)}
  /* légendes : les paroles de la berceuse (song) sont les 1re et 2e parties du chant du village ; formulations proposées, à confirmer par le projet Lore */
  const CAP={
   intro:[["In the heart of the forest, a village looks after a tower. No one remembers why. They only say it brings good fortune, and that abandoning it would bring bad luck.","Au cœur de la forêt, un village garde une tour. Personne ne sait plus pourquoi. On dit seulement qu'elle porte chance et que l'abandonner porterait malheur."],
     ['Seven brave souls stood united against adversity.',"Sept vaillants s'unirent contre l'adversité.",1],
     ['And the six followed the strongest, forever.','Et les six suivirent le plus fort, à jamais.',1],
     ["Every evening, the tower bell called the villagers home. But one night, it fell silent. Some were in the forest. They did not find their way back.","Chaque soir, la cloche de la tour appelait les villageois à rentrer. Mais une nuit, elle s'est tue. Certains étaient dans la forêt. Ils n'ont pas retrouvé leur chemin."],
     ['','']],
   outro:[["The Watcher relights the tower's dead lantern with the flame from his own. Both burn with the same flame.","Le Veilleur rallume la lanterne éteinte de la tour avec la flamme de sa propre lanterne. Les deux brûlent de la même flamme."],
     ["By morning, the light has returned to the lost ones. They remember nothing and return to the village. There, people will say the tower brought them good fortune.","Au matin, la lumière est revenue aux égarés. Ils ne se souviennent de rien et rentrent au village. Là-bas, on dira que la tour leur a porté chance."],
     ['They closed a ring around the enemy, so that it would never flee.',"Ils firent cercle autour de l'ennemi, pour qu'il ne s'enfuie jamais.",1],
     ["The one who sang was a Bellringer. He rings the tower bell and sings what the village repeats without understanding. He will never leave it.","Celui qui chantait était un Sonneur. Il fait sonner la cloche de la tour et chante ce que le village répète sans le comprendre. Il ne la quittera plus."],
     ["Far to the north, in a land the cold has cut off from the world, another tower is failing. No one climbs it to keep watch anymore. People have forgotten why it stands there.","Loin au nord, dans une contrée que le froid a coupée du monde, une autre tour faiblit. Plus personne ne monte la garder. On a oublié pourquoi elle est là."],
     ['Chapter IV · Frostbound. To be continued.','Chapitre IV · Frostbound. À suivre.']]};
  const mkScenes=(k,sh)=>()=>CINE3_D[k].map((d,i)=>({d,en:CAP[k][i][0],fr:CAP[k][i][1],song:!!CAP[k][i][2],col:k==='outro'&&i===5?LB.CH_COL[4]:'',draw:sh[i],cue:cues3(k,i)}));
  return{
    intro:LB.cine.create({key:'intro',scenes:mkScenes('intro',intro)}),
    outro:LB.cine.create({tale:'outro',scenes:mkScenes('outro',outro)})}   /* tale : « Toute l'histoire » (shared/js/31-feats.js), l'outro n'a pas de clé de vue */
})();
const INTRO3=CINE3.intro,OUTRO3=CINE3.outro;
