/* le mot est gravé dans le bronze : creux sombre, lèvre éclairée en bas à droite, lettres posées sur la courbe des cercles, usées et rayées */
const GRAVE=new Map();
function couronne(mot,nuit){const id=mot+nuit;let g=GRAVE.get(id);if(g)return g;g=document.createElement('canvas');g.width=960;g.height=288;const c=g.getContext('2d');c.scale(8,8);c.translate(60,48);c.font='800 13px '+LB.FONT.display;c.textAlign='center';
  const L=[...mot],W=L.map(l=>c.measureText(l).width+.7),tot=W.reduce((a,b)=>a+b,0),arc=x=>-27+.0026*x*x;
  const passe=(dx,dy,col)=>{c.fillStyle=col;let x=-tot/2;L.forEach((l,i)=>{const m=x+W[i]/2;x+=W[i];c.save();c.translate(m+dx,arc(m)+dy);c.rotate(Math.atan(.0052*m));c.scale(1-.00006*m*m,1);c.fillText(l,0,0);c.restore()})};
  /* un seul bord éclairé, en bas à droite ; le creux est net */
  passe(.55,.6,nuit?'rgba(190,120,96,.45)':'#e9a873');passe(0,0,nuit?'#24100f':'#3c140c');
  /* usure : quelques éclats francs, puis la cassure de la cloche à travers le dernier mot */
  c.globalCompositeOperation='destination-out';for(const [x,y,rx,ry] of [[-27,-25.5,1.5,.9],[-9,-35,1.1,.8],[13,-27,1.3,.7]]){c.beginPath();c.ellipse(x,y,rx,ry,.5,0,7);c.fill()}
  c.lineWidth=1.3;c.strokeStyle='#000';c.beginPath();[[27,-40],[30.5,-31],[27.5,-26],[31,-19],[29,-13]].forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();
  GRAVE.set(id,g);return g}
/* ================= Outro : ce qui arrive dans chaque plan =================
   Planche validée par Kevin (docs/planches/c2-outro.html ; décision docs/decisions/2026-12-23-c2-intro-outro.md). Les décors sont dans 83-cine-plans-outro.js ; ici, le jeu de chaque plan.
   1 : le Veilleur arrive, le jour descend le Phare, une mouette se pose sur l'épave, la clochette balance sans son. 2 : son ombre glisse de la cloche, le jour découvre le mot.
   3 : deux secousses, les Flèches oscillent, l'une perd sa pointe et s'éteint, les autres vacillent. 4 : la lueur se retire arbre par arbre, des racines avancent.
   5 : le vrai cerf du chapitre III (CERF3), à contre-jour : il marche, s'arrête, lève la tête, ouvre les yeux. Temps en secondes depuis le début du plan. */
(()=>{const {TAU,cl,lp,rn,lg,rect,P,poly,line,puff}=DK,Q=CDA,{seg,ez,pic,alea,piste,envol}=Q,O=Q.PLANS.outro,{AU_N,BRA,S1,M1,HC,VAL,fleche,socle,baie}=Q.KO;
  const pose=(c,i,id)=>{const o=Q.cuit('outro',i,id);c.drawImage(o.e,o.x,o.y,o.w,o.h)},teinte=(i,src,col)=>(c,m,g)=>{const o=g(src);c.drawImage(o.e,o.x,o.y,o.w,o.h);c.globalCompositeOperation='source-atop';c.fillStyle=col;c.fillRect(o.x,o.y,o.w,o.h)};
  const neuf=(i,f)=>{O[i].f=f};
  /* ---------- 1 : le matin ---------- */
  O[0].L.phareO={z:1.2,b:[260,-20,620,470],f:(c,m,g)=>{const o=g('phare');c.drawImage(o.e,o.x,o.y,o.w,o.h);c.globalCompositeOperation='source-atop';rect(c,260,-20,360,490,lg(c,350,0,500,0,[[0,'rgba(255,206,120,.62)'],[.45,'rgba(255,176,104,.34)'],[1,'rgba(255,150,110,0)']]))}};
  /* la cape du Lié : le tas mouillé est cuit, seul un pan libre bouge un peu au vent ; son autre bout reste pris sous le tas */
  const CB=['#10102e','#343c80','#a9aede'],CO=['#4a2f22','#b98a48','#ffe6a8'];
  O[0].L.etoffe={z:1.6,b:[330,GY-50,464,GY+24],f:c=>DK.etoffe(c,391,GY-1,106,29,3,{pal:CB,or:CO,sol:['#2a1f38','#7a586c','#eab08c'],lis:'214,222,255',s:-1})};
  function pan(c,t){const v=.3+.55*pic(t,1.1,.5,1.1)+.65*pic(t,4.2,.5,1.2),n=8,A=[],D=[];for(let i=0;i<=n;i++){const u=i/n,w=u*u*v*Math.sin(t*4.4-u*4.2),x=424+34*u,y=GY+1-9*Math.sin(Math.PI*Math.min(1,u*.9+.1))*(1-.55*u)-u*u*3.4*v+w*2.6;A.push([x-1.5*u,y]);D.push([x+3-2.4*u,y+7.5-1.6*u+w*1.1])}
    c.fillStyle='rgba(16,10,28,.24)';c.beginPath();c.ellipse(440,GY+6,18-2*v,2.4,0,0,TAU);c.fill();
    const M=(i,k)=>[lp(A[i][0],D[i][0],k),lp(A[i][1],D[i][1],k)];for(let i=0;i<n;i++){const p=(A[i+1][1]-A[i][1])/4.2;for(let j=0;j<4;j++){const a=j/4,b=a+.27;poly(c,[M(i,a),M(i+1,a),M(i+1,b),M(i,b)],DK.ton(CB,cl(.4-p*.34+[.2,.02,-.16,.04][j]+.07*Math.sin(i*2.1+j))))}}
    line(c,A,'rgba(255,222,190,.6)',.7);line(c,D.slice(0,n),DK.ton(CO,.18),1.900);line(c,D.slice(0,n),DK.ton(CO,.62),1.1);
    /* le bout effiloché traîne derrière le mouvement */for(let i=0;i<9;i++){const k=i/8,p=M(n,k),l=2+2.6*alea(i,9),d=v*Math.sin(t*4.4-4.6-k);line(c,[p,[p[0]+l*.6,p[1]+.6+d*.5],[p[0]+l,p[1]+1.4*alea(i,8)+d*1.3]],DK.ton(CB,.25+.5*alea(i,7)),.6)}}
  /* mouette de profil : elle plane, freine ailes hautes, se pose, replie ses ailes, tourne la tête */
  function mouette(c,x,y,s,d,fl,p,tete){c.save();c.translate(x,y);c.scale(s*d,s);c.lineCap='round';c.lineJoin='round';const cor=-.12-.28*(1-p)*0;c.rotate(cor);
    /* pattes : elles sortent au moment de se poser */if(p>0){c.strokeStyle='#d98a5e';c.lineWidth=1;c.beginPath();c.moveTo(-1,3);c.lineTo(-.4,3+5*p);c.moveTo(1.6,3);c.lineTo(2.4,3+5*p);c.stroke()}
    const aile=(col,k,dx)=>{c.fillStyle=col;c.beginPath();const a=fl*k,ux=-4+dx,tx=-9-3*Math.abs(a)+dx,ty=-15*a;c.moveTo(4+dx,-1);c.quadraticCurveTo(1+dx,-9*a-2,tx,ty);c.quadraticCurveTo(ux-2,-4*a+1,ux,1.4);c.closePath();c.fill()};
    if(p<1){c.globalAlpha=1-p;aile('#7c6480',.92,2);c.globalAlpha=1}
    c.fillStyle='#e6cfc6';c.beginPath();c.moveTo(-12,.2);c.quadraticCurveTo(-5,-4.4,3,-4.2);c.quadraticCurveTo(8,-3.6,8.6,-.6);c.quadraticCurveTo(6,4.2,-1,4);c.quadraticCurveTo(-7,3.4,-12,.2);c.fill();c.fillStyle='#a5838f';c.beginPath();c.moveTo(-8,1.4);c.quadraticCurveTo(0,5,7.6,1.4);c.quadraticCurveTo(4,4.6,-1,4);c.quadraticCurveTo(-5,3.6,-8,1.4);c.fill();
    if(p>0){c.globalAlpha=p;c.fillStyle='#8a7090';c.beginPath();c.moveTo(3.4,-3);c.quadraticCurveTo(-2,-4.6,-13.4,.2);c.quadraticCurveTo(-3,2.6,3.4,-3);c.fill();c.globalAlpha=1}
    c.save();c.translate(7.4,-3.8-2.6*p);c.scale(tete,1);c.fillStyle='#f4e2d6';c.beginPath();c.ellipse(0,0,3.2,2.9,0,0,TAU);c.fill();c.fillStyle='#e6a04e';c.beginPath();c.moveTo(2.6,-.6);c.lineTo(6.4,.5);c.lineTo(2.6,1.2);c.fill();c.fillStyle='#2a1c30';c.fillRect(.8,-1,1,1);c.restore();if(p>0){c.strokeStyle='#e6cfc6';c.lineWidth=4*p+.1;c.beginPath();c.moveTo(6,-1.6);c.lineTo(7,-4.4);c.stroke()}
    if(p<1){c.globalAlpha=1-p;aile('#c9aeb2',1,0);c.globalAlpha=1}c.restore()}
  const POS=[690,174];
  const VX=piste([[0,68],[.3,80],[2.1,152],[2.6,166],[8,166]]);
  neuf(0,(c,t,G)=>{const j=seg(t,0,5),tm=G.tm;G.L('ciel');
    G.dep(.35,()=>{const y=lp(398,360,j);c.save();c.beginPath();c.rect(-G.m,-80,W+2*G.m,472);c.clip();c.globalAlpha=.5+.4*j;c.drawImage(puff('255,216,150'),S1[0]-230,y-105,460,210);c.globalAlpha=1;c.fillStyle='#ffe9b4';c.beginPath();c.arc(S1[0],y,40,0,TAU);c.fill();c.fillStyle='#fffbe6';c.beginPath();c.arc(S1[0]-3,y-4,33,0,TAU);c.fill();c.restore();Q.cielVivant(G,null,[[130,360,3.4,.9,0],[250,460,2.4,.85,1]],AU_N)});
    G.dep(.7,()=>{Q.mer(G,M1);Q.brume(G,[[394,500,46,5,.8]],BRA)});G.L('phare');
    /* le jour descend la tour : la pointe d'abord, puis pierre après pierre */
    G.dep(1,()=>{const o=Q.cuit('outro',0,'phareO'),yl=lp(-60,470,ez((t-.4)/5)),n=48,h=o.h/n,ph=o.e.height/n;for(let i=0;i<n;i++){const y=o.y+i*h,a=ez((yl-y)/110+.5);if(a<=0)break;c.globalAlpha=a;c.drawImage(o.e,0,i*ph,o.e.width,ph,o.x,y,o.w,h+.3)}c.globalAlpha=1;Q.ecume(G,430,414,140,11,4,'255,240,216');Q.mouettes(G,3,440,110,150,40,6,'#3a2a48')});
    G.L('sol');G.dep(1,()=>pan(c,t));G.L('etoffe');G.L('ancien');
    G.dep(1,()=>{/* un reste de vapeur monte de l'épave */
      for(let i=0;i<7;i++){const u=((tm*.16+i/7)%1),x=688+18*Math.sin(i*2.3)+(i%2?60:0)+u*58+6*Math.sin(tm*.9+i),y=lp(i%2?366:300,150,u);c.globalAlpha=.30*Math.sin(Math.PI*u);c.drawImage(puff('232,190,176'),x-40-34*u,y-24-18*u,80+68*u,48+36*u)}c.globalAlpha=1;
      /* la clochette balance au vent : elle ne sonne pas */
      const b=.1+(.26*Math.sin(t*3.1)+.1*Math.sin(t*5.3+1))*(.4+.9*pic(t,1.1,.5,1.2)+.8*pic(t,4.2,.5,1.2));c.save();c.translate(863,GY-81);c.rotate(b);/* l'anneau passe dans le croc et porte la clochette */for(const [w,q] of[[1.9,'#2a1a20'],[1.1,'#d8a868']]){c.strokeStyle=q;c.lineWidth=w;c.beginPath();c.ellipse(0,2.2,1.9,3,0,0,TAU);c.stroke()}c.translate(0,4);c.fillStyle=lg(c,-7,0,7,0,[[0,'#ffe6a8'],[.45,'#c89a54'],[1,'#5e4428']]);c.fill(P('M-5 9C-4.5 -2 4.5 -2 5 9L7.5 12H-7.5Z'));c.fillStyle='#3a2620';c.beginPath();c.arc(-b*5,14,1.6,0,TAU);c.fill();c.restore();
      /* la mouette arrive du large et se pose sur la tête de l'Ancien */
      {const u=(t-1.5)/2.3,p=ez((t-3.62)/.3),X0=POS[0],Y0=POS[1];if(u>0){const k=cl(u),e=1-Math.pow(1-k,1.7),x=lp(1010,X0,e),y=lp(60,Y0-8,Math.pow(k,1.25))-34*Math.sin(Math.PI*Math.pow(k,1.6))*.5+(k>.86?-9*Math.sin(Math.PI*(k-.86)/.14)*.6:0),fl=k<.5?.35+.5*Math.sin(t*9):k<.84?.42+.05*Math.sin(t*4):.95+.5*Math.sin(t*22),pl=t<3.8?fl:lp(1,0,p),tt=t<4.6?1:t<5.5?lp(1,-1,ez((t-4.6)/.16)):lp(-1,1,ez((t-5.5)/.16));
        mouette(c,x,y+(t>3.8?Math.sin(t*2.4)*.3:0),1.15,-1,pl,p,Math.abs(tt)<.2?.2:tt);
        /* un peu de rouille tombe sous ses pattes */for(let i=0;i<8;i++){const v=t-3.8-.05*i;if(v>0&&v<.9){c.globalAlpha=1-v/.9;c.fillStyle=i%2?'#c9744a':'#7c4434';c.fillRect(X0+(i-4)*3+v*4*(i%3-1),Y0+2+120*v*v,1.8,1.8)}}c.globalAlpha=1}}
      /* le Veilleur : l'ombre longue raccourcit quand le soleil monte */
      const x=VX(t),l=lp(1.6,.92,j),mv=t<2.5;c.fillStyle='rgba(20,12,34,.42)';c.beginPath();c.moveTo(x-16,GY-1);c.lineTo(x+30,GY-1);c.quadraticCurveTo(x+80*l,GY+4,x+164*l,GY+16);c.quadraticCurveTo(x+176*l,GY+24,x+84*l,GY+18);c.closePath();c.fill();
      LB.watcherShadow(c,x,GY);LB.drawWatcher(c,x,GY,mv?'walk':'idle',t,Object.assign({id:82,scale:1.06,glow:.35},mv?{vit:Math.max(8,(VX(t+.05)-VX(t-.05))/.106)}:{anim:{tete:-.10*ez((t-3)/.6)*(1-ez((t-5)/.8))+.16*ez((t-5.1)/.8)+.012*Math.sin(t*2.9),flamme:1-.35*ez((t-5)/1)}}));
      for(let i=0;i<5;i++){const v=(t-.35-i*.45)/.6;if(v>0&&v<1){const X=VX(.35+i*.45);c.globalAlpha=.4*(1-v);c.drawImage(puff('240,190,160'),X-18-10*v,GY-10-8*v,36+20*v,16+6*v)}}c.globalAlpha=1;
      c.fillStyle='#fff0cc';const r=rn(8);for(let i=0;i<20;i++){const x=(r()*1000+tm*(5+r()*8))%1040-40,y=250+r()*190+Math.sin(tm*.6+i)*8;c.globalAlpha=.2+.5*Math.abs(Math.sin(tm*.7+i));c.fillRect(x,y,1.7,1.7)}c.globalAlpha=1});
    G.L('avant');G.dep(1.2,()=>Q.brume(G,[[470,560,50,7,.24],[536,760,80,-6,.4]],BRA))});
  /* ---------- 2 : la cloche ---------- */
  Object.assign(O[1].L,{clocheN:{b:[-90,-108,90,46],k:2.9,z:1.35,f:teinte(1,'cloche','rgba(26,12,40,.60)')},
    /* le sable qui la tient : elle repose dedans, la lèvre brisée s'y enfonce */
    butte:{b:[-130,-8,150,60],k:2.9,z:1.35,f:c=>{const p=P('M-128 40Q-104 26 -84 17Q-66 8 -50 14Q-34 20 -18 15Q0 9 18 13Q30 16 41 7Q54 -3 72 1Q94 9 116 23Q134 34 146 40Q80 52 0 52Q-80 52 -128 40Z');c.save();c.clip(p);rect(c,-130,-8,280,68,lg(c,-130,0,150,0,[[0,'#a8747c'],[.35,'#8a5f74'],[.62,'#5d4462'],[1,'#50405c']]));rect(c,-130,0,280,60,lg(c,0,8,0,46,[[0,'rgba(255,214,170,.28)'],[.4,'rgba(60,34,62,.10)'],[1,'rgba(74,54,82,.55)']]));const r=rn(21);c.lineCap='round';for(let i=0;i<60;i++){const x=-120+r()*250,y=12+r()*34,l=5+r()*12;c.strokeStyle=i%3?'rgba(34,18,44,.22)':'rgba(255,214,176,'+(.12+.26*cl((30-x)/150))+')';c.lineWidth=.5+r()*.7;c.beginPath();c.moveTo(x-l,y+1);c.quadraticCurveTo(x,y-1.4,x+l,y+.6);c.stroke()}for(let i=0;i<40;i++){c.fillStyle=i%2?'rgba(30,16,40,.4)':'rgba(255,224,188,.5)';c.fillRect(-120+r()*250,12+r()*32,.9,.6)}
      /* du sable, pas une peau lisse : des rides cassées (creux sombre, crête claire), des mottes et des galets qui portent leur ombre, plus serrés au pied de la lèvre */
      for(let i=0;i<34;i++){const x=-112+r()*230,y=8+r()*34,l=3+9*r(),h=1+2*r();c.fillStyle='rgba(28,14,40,.3)';c.beginPath();c.moveTo(x-l,y+h*.4);c.quadraticCurveTo(x-l*.2,y-h*.2,x+l,y+h*.2);c.quadraticCurveTo(x,y+h*1.5,x-l,y+h*.4);c.fill();c.fillStyle='rgba(255,214,176,'+(.14+.24*cl((40-x)/140))+')';c.beginPath();c.moveTo(x-l*.8,y+h*.1);c.lineTo(x-l*.1,y-h*.8);c.lineTo(x+l*.7,y);c.quadraticCurveTo(x,y-h*.1,x-l*.8,y+h*.1);c.fill()}
      for(let i=0;i<300;i++){const x=-124+r()*262,y=2+r()*42,q=.3+.7*r();c.fillStyle=r()<.55?'rgba(32,16,44,.34)':'rgba(255,218,182,.34)';c.fillRect(x,y,q,q*.7)}
      for(let i=0;i<30;i++){const x=i<16?-64+r()*112:-110+r()*232,y=i<16?12+r()*9:16+r()*26,q=1+2.6*r()*r()+(i<16?.6:0),a=r()*6,P_=[];for(let k=0;k<6;k++){const b=a+k*1.047,u=q*(.7+.6*r());P_.push([x+Math.cos(b)*u*1.3,y+Math.sin(b)*u*.7])}const fc=(Q,col)=>{c.fillStyle=col;c.beginPath();Q.forEach((p,k)=>k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()};fc(P_.map(p=>[p[0]+q*.9,p[1]+q*.5]),'rgba(24,10,36,.34)');fc(P_,i%3?'#6b4a66':'#8d6673');fc(P_.filter(p=>p[1]<=y+q*.15).concat([[x,y]]),x<20?'rgba(255,212,168,.6)':'rgba(196,150,160,.45)')}
      c.restore();
      /* sa crête s'éboule par paquets : jamais un contour lisse */for(let i=0;i<46;i++){const T_=[[-104,27],[-84,17],[-66,9],[-50,14],[-34,19],[-18,15],[0,10],[18,13],[30,15],[41,7],[54,-1],[72,2],[94,10],[116,23]],k=r()*(T_.length-1),j=k|0,u=k-j,x=lp(T_[j][0],T_[j+1][0],u),y=lp(T_[j][1],T_[j+1][1],u)+.6,q=.5+1.7*r()*r();c.fillStyle=r()<.5?'#a8747c':'#7c566c';c.beginPath();c.moveTo(x-q*1.6,y+q*.5);c.lineTo(x-q*.4,y-q*.8);c.lineTo(x+q*.6,y-q*.4);c.lineTo(x+q*1.5,y+q*.6);c.closePath();c.fill()}
      c.setLineDash([9,3,2,5,14,4,3,6]);
      c.strokeStyle='rgba(255,220,180,.65)';c.lineWidth=.7;c.stroke(P('M-104 27Q-84 16 -66 9.5Q-58 9 -50 14Q-34 20 -18 15Q0 9 18 13'));c.strokeStyle='rgba(18,8,26,.55)';c.lineWidth=1.6;c.stroke(P('M-58 9.6Q-50 13 -44 15.4Q-30 18.4 -18 13.6Q0 7.6 18 11.6Q30 14.6 40 6'));c.setLineDash([]);
      /* bas fondu dans la plage */c.globalCompositeOperation='destination-out';rect(c,-130,24,280,40,lg(c,0,30,0,50,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]));for(const[a,b]of[[-130,-92],[150,96]])rect(c,Math.min(a,b),-8,Math.abs(b-a),68,lg(c,a,0,b,0,[[0,'rgba(0,0,0,1)'],[1,'rgba(0,0,0,0)']]))}}});
  /* bord de l'ombre du Veilleur : capuche, épaule, cape ; elle s'en va en deux pas */
  const OX=piste([[1.3,-6],[2.1,34],[2.45,40],[3.3,84],[3.6,92],[4.4,170]]),ombre=(x,d)=>{const p=new Path2D();x+=d;p.moveTo(x-74,60);p.quadraticCurveTo(x-62,6,x-52,-22);p.quadraticCurveTo(x-44,-46,x-28,-54);p.quadraticCurveTo(x-30,-84,x-8,-108);p.lineTo(x+320,-140);p.lineTo(x+320,60);p.closePath();return p};
  neuf(1,(c,t,G)=>{const z=2.9,cx=480,cy=312,tm=G.tm,x=OX(t)+1.2*Math.sin(t*1.3)*(t<1.6),sec=ez((t-4.9)/.7),trem=sec*Math.sin(t*47)*.5;
    G.L('ciel');G.dep(.5,()=>{Q.cielVivant(G,null,[[190,420,3.2,.9,0],[320,520,2.2,.85,1]],AU_N);Q.brume(G,[[342,560,50,4,.8]],BRA)});G.L('sol');
    G.dep(1,()=>{c.save();c.translate(cx,cy+trem*.6);c.scale(z,z);
    /* ombre de la cloche vers la droite */
    c.fillStyle='rgba(18,10,28,.5)';c.beginPath();c.moveTo(-20,26);c.quadraticCurveTo(20,18,74,20);c.quadraticCurveTo(150,26,134,35);c.quadraticCurveTo(60,42,-20,26);c.fill();
    c.save();const cloche2=(id,cou,ha)=>{const o=Q.cuit('outro',1,id);c.drawImage(o.e,o.x,o.y,o.w,o.h);c.save();c.rotate(-.13);const g=couronne(_('CROWN','COURONNE'),!cou);c.drawImage(g,-60,-48,120,36);c.restore()};
    cloche2('cloche','#fff3d6','rgba(255,196,140,.5)');
    /* le jour rasant accroche le bord que l'ombre vient de quitter */
    if(t>1.3&&t<4.4){c.save();c.rotate(-.13);c.clip(P(HC));c.rotate(.13);c.globalAlpha=.5*Math.sin(Math.PI*cl((t-1.3)/3.1));const g=c.createLinearGradient(x-84,0,x-34,0);g.addColorStop(0,'rgba(255,220,150,0)');g.addColorStop(1,'rgba(255,220,150,1)');c.fillStyle=g;c.globalCompositeOperation='soft-light';c.fillRect(x-84,-110,70,150);c.restore()}
    c.restore();
    /* l'ombre du Veilleur : sept passes, de la plus large et légère à la plus étroite : le bord se fond sur l'arrondi */
    if(x<165)for(let i=0;i<7;i++){c.save();c.clip(ombre(x,(i-3)*3.6));c.globalAlpha=1/(7-i);cloche2('clocheN','','rgba(255,196,140,.16)');c.restore()}c.globalAlpha=1;
    pose(c,1,'butte');
    if(x<165){c.save();const o=Q.cuit('outro',1,'butte');c.beginPath();c.rect(-200,2,500,32);c.clip();const gs=lg(c,0,2,0,33,[[0,'rgba(22,10,34,0)'],[.4,'rgba(22,10,34,.2)'],[.6,'rgba(22,10,34,.14)'],[1,'rgba(22,10,34,0)']]);c.globalAlpha=.4;for(let i=0;i<8;i++){c.fillStyle=gs;const X=x+(i-3.5)*4.4;c.beginPath();c.moveTo(X-72,2);c.lineTo(X+240,2);c.lineTo(X+220,34);c.lineTo(X-96,34);c.closePath();c.fill()}c.restore()}
    /* le sable qui bouchait les lettres coule quand le jour arrive */
    c.save();c.rotate(-.13);for(let i=0;i<54;i++){const lx=-36+72*alea(i,1),t0=1.5+((lx+74+30)/170)*2.4+.5*alea(i,2),v=t-t0;if(v<0||v>1.5)continue;const s=.5+.5*alea(i,3),y=-31+5*alea(i,4)+Math.min(36*v*v*s+3*v,44);c.globalAlpha=.9*(1-v/1.5);c.fillStyle=i%3?'#ffdba6':'#c98f6c';c.beginPath();c.ellipse(lx+2*v*(alea(i,5)-.3),y,.22+.16*s,.32+.22*s,0,0,7);c.fill()}c.restore();c.globalAlpha=1;
    c.restore()});
    /* vent bas, poussière d'or, puis le sol se remet à trembler : les débris sautent */
    G.dep(1,()=>{c.lineCap='round';for(let i=0;i<18;i++){const v=(tm*(.28+.25*alea(i,1))+alea(i,2))%1,X=lp(-120,1080,v),Y=400+120*alea(i,3)+3*Math.sin(v*9+i);c.strokeStyle='rgba(255,226,190,'+.26*Math.sin(Math.PI*v)+')';c.lineWidth=1+alea(i,4);c.beginPath();c.moveTo(X,Y);c.quadraticCurveTo(X-16,Y-2,X-34-20*alea(i,5),Y);c.stroke()}
      if(t>4.9)for(let i=0;i<30;i++){const f=3.2+2.2*alea(i,2),v=((t-4.9)*f+alea(i,3))%1,X=60+840*alea(i,4),Y=424+96*alea(i,5),h=(5+8*alea(i,6))*sec;c.fillStyle='rgba(16,10,26,.4)';c.fillRect(X-1,Y+1,5,1.4);c.fillStyle=i%3?'#8a5648':'#e8a878';const s=1.8+2.4*alea(i,7);c.save();c.translate(X+s/2,Y-4*h*v*(1-v));c.rotate(v*3+i);c.fillRect(-s/2,-s/2,s,s);c.restore()}
      c.fillStyle='#fff0cc';const r=rn(8);for(let i=0;i<26;i++){const X=(r()*1000+tm*(5+r()*8))%1040-40,y=120+r()*330+Math.sin(tm*.6+i)*9;c.globalAlpha=.2+.55*Math.abs(Math.sin(tm*.7+i));c.fillRect(X,y,2,2)}c.globalAlpha=1});
    G.L('avant');G.dep(1.2,()=>Q.brume(G,[[536,760,80,-6,.4]],BRA))});
  /* ---------- 3 : la vallée ---------- */
  const [T1,T2]=Q.SECOUSSES=[1.3,2.1],cou3=[['#875a78','#ffd0a4','236,170,150',20],['#875a78','#ffd0a4','236,170,150',20],['#644668','#ffc79a','200,130,136',20],['#38294e','#ffbd8e','120,80,110',22],['#38294e','#ffbd8e','120,80,110',22]];
  VAL.forEach(([x,b,ty],i)=>{const by=b-cou3[i][3],w=(by-ty)*.36;O[2].L['fl'+i]={z:1.09,b:[x-w/2-2,ty-12,x+w/2+2,by+6],f:c=>fleche(c,x,by,ty,cou3[i][0],cou3[i][1],x<800?1:-1,cou3[i][2])}});
  Object.assign(O[2].L,{
    loinA:{z:1.09,y0:170,y1:480,f:(c,m)=>DK.crete(c,-m,W+m,322,26,3,['#e2a08c','#b27688','rgba(130,88,124,.7)','rgba(255,236,200,.8)'],1,480)},
    loinB:{z:1.09,y0:270,y1:480,f:(c,m)=>{for(const i of[0,1]){const [x,b,ty]=VAL[i];socle(c,x,b-20,ty,b+22,44,i+5,['#6b4a6c','#a56e80','#e8ab90'],x<800?1:-1)}DK.crete(c,-m,W+m,350,9,23,['#d0908a','#a06a82','rgba(116,78,116,.7)','rgba(255,232,196,.6)'],1,480)}},
    miA:{z:1.09,y0:280,y1:520,f:(c,m)=>DK.crete(c,-m,W+m,356,22,8,['#c28086','#855a7c','rgba(92,64,104,.75)','rgba(255,226,186,.7)'],1,520)},
    miB:{z:1.09,y0:290,y1:520,f:(c,m)=>{const [x,b,ty]=VAL[2];socle(c,x,b-20,ty,b+34,64,9,['#4e3860','#855a7c','#d99a86'],1);DK.crete(c,-m,W+m,382,10,33,['#a8707e','#744e72','rgba(80,56,96,.75)','rgba(255,226,186,.6)'],1,520)}}});
  /* oscillation : la secousse part du pied, la tour revient en deux ou trois balancements */
  const osc=(t,i)=>2.5*[T1,T2].reduce((a,q,j)=>{const u=t-q-.05*i;return u<=0?a:a+(j?.017:.011)*Math.exp(-u*.95)*Math.sin(u*(5.2+.5*i))*(1-Math.exp(-u*9))},0)+.0012*Math.sin(t*23+i)*ez(t/.6);
  const AL=[piste([[0,1],[2.9,1],[3.5,.52],[4.3,.72],[7,.66]]),piste([[0,1],[3.1,1],[3.8,.45],[4.6,.68],[7,.6]]),piste([[0,1],[2.1,1],[2.35,.62],[2.6,.7],[3.35,0],[7,0]]),piste([[0,1],[3.2,1],[3.9,.58],[4.9,.82],[7,.74]]),piste([[0,1],[3.0,1],[3.6,.6],[4.5,.84],[7,.78]])];
  neuf(2,(c,t,G)=>{const J=['#ffd27a','#fff3c8'],HJ='255,206,124',ch=1.1*ez(t/.8)+9*pic(t,T1,.04,.24)+11*pic(t,T2,.04,.3),dy=ch*.6*Math.sin(t*57),dx=ch*.22*Math.sin(t*43+1);
    const tour=i=>{const [x,b,ty]=VAL[i],by=b-cou3[i][3],h=by-ty,co=x<800?1:-1;c.save();c.translate(x,by);c.rotate(osc(t,i));c.translate(-x,-by);
      if(i===2&&t>T2){/* la pointe casse net, glisse du toit et tombe derrière le roc */const o=Q.cuit('outro',2,'fl2'),yc=ty+h*.25,f=(yc-o.y)/o.h,u=t-T2-.12;c.drawImage(o.e,0,o.e.height*f,o.e.width,o.e.height*(1-f),o.x,yc,o.w,o.h*(1-f));c.fillStyle='#3a2848';c.beginPath();c.moveTo(x-h*.07,yc+1);c.lineTo(x-h*.045,yc-4);c.lineTo(x-h*.02,yc-1);c.lineTo(x+h*.012,yc-5.5);c.lineTo(x+h*.035,yc-1.5);c.lineTo(x+h*.055,yc-3.6);c.lineTo(x+h*.075,yc+1);c.fill();
        /* le toit bascule en deux morceaux, on voit dessous sa charpente ; il perd ses tuiles et sa poussière */
        if(u<1.35){const v=Math.max(0,u),J=[[-.012,0],[.016,.2],[-.01,.42],[.02,.62],[.002,.8],[.026,1.02]].map(([a,b])=>[x+a*h,lp(o.y,yc,b)]);
          LB.matiere.bouffee(c,'c2terre',x+4,yc+2,v,h*.12,h*.10,7,{dur:1,v:.74,a:.7,g:9});
          for(const s of[-1,1]){const px=x+(s>0?20*ez(v/.45)+16*v*v:9*ez(v/.5)+5*v*v),py=yc+6*v+330*Math.max(0,v-(s>0?.2:.27))**2,an=(s>0?.35*ez(v/.4)+2.2*Math.max(0,v-.2):.2*ez(v/.5)+1.25*Math.max(0,v-.27));c.save();c.translate(px,py);c.rotate(an);c.translate(-x,-yc);
            /* le dessous : la gorge du toit, ses chevrons */c.save();c.beginPath();s>0?c.rect(x,yc-9,h*.12,20):c.rect(x-h*.12,yc-9,h*.12,20);c.clip();const ou=h*.026*Math.min(1,an*1.2);c.fillStyle='#1c1228';c.beginPath();c.ellipse(x,yc-.4,h*.088,ou+.3,0,0,TAU);c.fill();c.strokeStyle='#5a3f58';c.lineWidth=.8;for(let k=0;k<5;k++){const b=.3+k*.65;c.beginPath();c.moveTo(x,yc-1);c.lineTo(x+Math.cos(b)*h*.08,yc+Math.sin(b)*ou*.9);c.stroke()}c.restore();
            c.beginPath();J.forEach((q,k)=>k?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.lineTo(x+s*h*.4,yc);c.lineTo(x+s*h*.4,o.y);c.closePath();c.clip();c.drawImage(o.e,0,0,o.e.width,o.e.height*f,o.x,o.y,o.w,o.h*f);c.restore()}
          LB.matiere.eclats(c,x+6,yc,v,14,70,33,{n:'c2terre',an:-.6,ouv:2.6,s:.22,g:330,vie:1.3})}}
      else pose(c,2,'fl'+i);
      baie(c,x,by,ty,AL[i](t),J,HJ,co);c.restore()};
    /* pierres qui roulent d'un socle : elles rebondissent sur la pente */
    const roule=(i,n,s0,col,lu)=>{const [x,b,ty]=VAL[i],f=(b-ty)*.134;for(let j=0;j<n;j++){const v=t-(j%2?T2:T1)-.05-.09*j;if(v<0||v>1.9)continue;const d=alea(j,i)<.5?-1:1,X=x+d*(f*(.7+.5*alea(j,3))+v*(26+22*alea(j,4))*s0),sol=b-f*.2+(Math.abs(X-x)-f)*.92,Y=Math.min(sol+6,sol-Math.abs(Math.sin(v*(6+3*alea(j,5))))*12*s0*Math.exp(-v*1.1)),s=(1.6+2.6*alea(j,6))*s0;c.globalAlpha=cl((1.9-v)*2.4);c.save();c.translate(X,Y-s*.5);c.rotate(d*v*7);poly(c,[[-s,-s*.4],[s*.2,-s],[s,s*.2],[-s*.2,s*.9]],col);poly(c,[[-s,-s*.4],[s*.2,-s],[s*.1,0]],lu);c.restore();c.globalAlpha*=.3*(1-v/1.9);c.drawImage(puff('224,170,158'),X-9*s0,Y-6*s0,18*s0,10*s0)}c.globalAlpha=1};
    const pouss=(i,rgb,s0)=>{const [x,b]=VAL[i];for(const q of[T1,T2])for(let j=0;j<6;j++){const u=(t-q-.04*j)/1.9;if(u<=0||u>=1)continue;const d=j%2?1:-1;c.globalAlpha=.42*(1-u)*ez(u*6);const w=(46+80*u)*s0;c.drawImage(puff(rgb),x+d*(10+16*j+30*u)*s0-w/2,b-(6+20*u)*s0-w*.2,w,w*.42)}c.globalAlpha=1};
    c.save();c.translate(dx,dy);G.L('ciel');G.dep(.4,()=>Q.cielVivant(G,null,[[150,420,3.2,.9,0],[262,500,2.2,.85,1]],AU_N));
    G.dep(.6,()=>{pose(c,2,'loinA');tour(0);tour(1);pose(c,2,'loinB');pouss(0,'240,186,166',.7);pouss(1,'240,186,166',.7);Q.brume(G,[[340,460,40,4,.7]],BRA)});
    G.dep(.8,()=>{pose(c,2,'miA');tour(2);pose(c,2,'miB');roule(2,7,.7,'#4a3450','#d99a86');Q.faille(c,t,0);pouss(2,'232,176,160',.85);
      /* la fumée de la baie morte */if(t>3)for(let i=0;i<6;i++){const u=((t-3)*.34-i*.13);if(u<=0||u>=1)continue;c.globalAlpha=.34*Math.sin(Math.PI*u);const w=14+44*u;c.drawImage(puff('92,68,104'),560+22*u*u+4*Math.sin(t*2+i)-w/2,228-70*u-w*.3,w,w*.6)}c.globalAlpha=1;
      /* sapins : la secousse les couche l'un après l'autre */
      const r=rn(6),m=G.m;for(let i=0;i<70;i++){const x=-m+r()*(W+2*m),y=392+r()*20,h=7+r()*11,s=[T1,T2].reduce((a,q)=>{const u=t-q-Math.abs(x-480)/1600;return u<=0?a:a+Math.exp(-u*1.7)*Math.sin(u*13)},0)*h*.26;poly(c,[[x-h*.34,y],[x+s,y-h],[x+h*.34,y]],'#553a62');poly(c,[[x,y],[x+s,y-h],[x+h*.34,y]],'#9c6a80')}
      envol(c,t,230,392,9,T1+.12,'#3a2848',150);envol(c,t,690,394,11,T1+.2,'#3a2848',170);Q.brume(G,[[380,480,50,-4,.6]],'240,176,156')});
    G.dep(1,()=>{tour(3);tour(4);pose(c,2,'pres');roule(3,11,1.25,'#2a1f3e','#c98a78');roule(4,11,1.2,'#2a1f3e','#c98a78');pouss(3,'214,160,150',1.25);pouss(4,'214,160,150',1.2);
      Q.faille(c,t,1);   /* la fissure court jusqu'à nous (83-cine-faille.js) */
      Q.mouettes(G,3,470,170,260,50,5.4,'#3a2848')});c.restore()});
  /* ---------- 4 : la forêt ---------- */
  for(const[a,al]of[['r1',.62],['r2',.68],['r3',.74]])O[3].L[a+'N']=Object.assign({},O[3].L[a],{f:teinte(3,a,'rgba(2,13,13,'+al+')')});
  const LU4=piste([[0,.92],[2.15,.92],[2.42,1.25],[3.0,.72],[3.9,.62],[4.4,.42],[5.3,.36],[5.9,.22],[7,.17]]);
  /* une racine rampe : elle pousse par la pointe, se soulève, se recolle */
  const BOIS_N=['#050d0a','#0f2016','#1d3822','#35582f','#5e8142','#a3bd62'];
  const racine=(c,p,k,w,t,i)=>{if(k<=0)return;const N=22,P=[],M=[];for(let j=0;j<=N;j++){const s=j/N*k,u=1-s,x=u*u*u*p[0]+3*u*u*s*p[2]+3*u*s*s*p[4]+s*s*s*p[6]+8*Math.sin(s*10+i*2.1)*Math.sin(Math.PI*Math.min(1,s*1.2)),b=u*u*u*p[1]+3*u*u*s*p[3]+3*u*s*s*p[5]+s*s*s*p[7],e=w*(1-.72*s)*Math.pow(1-j/N,.45),y=b-(j>N-6?5.5*Math.abs(Math.sin(t*2.6+i))*Math.sin(Math.PI*(j-N+6)/6)*(1-s*.5):0)-e*.5;P.push([x,y]);M.push([x,b,e])}
    c.fillStyle='rgba(1,7,6,.42)';c.beginPath();M.forEach(([x,b,e],j)=>j?c.lineTo(x,b-e*.1):c.moveTo(x,b));for(let j=N;j>=0;j--){const[x,b,e]=M[j];c.lineTo(x+e*.35,b+e*.5+1)}c.fill();
    /* la ronce commune, sans épines, dans le vert de la nuit */LB.matiere.ronce(c,P,w*.5*Math.min(1,.45+k),{seed:21+i*7,nu:1,w1:.7,ton:BOIS_N,t:t*.6})};
  const RAC=[[250,560,330,520,400,520,446,452,18,1.9],[720,566,640,530,566,528,512,456,19,2.3],[120,548,240,500,330,498,404,444,15,2.8],[860,552,760,508,650,496,560,446,15,3.1],[470,570,452,530,498,500,476,440,16,2.6]];
  let IT3=null;
  neuf(3,(c,t,G)=>{/* le cerf du plan suivant se prépare, une pièce toutes les six images */if(t<.5)IT3=null;else{IT3=IT3||{i:CERF3.prepare(),n:0};if(!IT3.fini&&++IT3.n%6===0)IT3.fini=IT3.i.next().done}
    const tm=G.tm,a=LU4(t),n3=ez((t-2.5)/1.1),n2=ez((t-3.6)/1.2),n1=ez((t-5)/1.4);const noir=(y0,y1,al)=>{if(al>0)rect(c,-G.m-60,y0,W+2*G.m+120,y1-y0+30,lg(c,0,y0,0,y1,[[0,'rgba(2,13,13,0)'],[1,'rgba(2,13,13,'+al+')']]))};G.L('ciel');
    G.dep(.4,()=>{Q.cielVivant(G,null,[[120,420,3,.8,0]],{id:'fo',etoile:'#eef6cc',cols:['#234735','#8ea45c','rgba(12,36,32,.4)'],cols2:['#234735','#8ea45c','rgba(12,36,32,.4)']})});
    {const q=.5*(1-cl(a/.92));if(q>0){c.fillStyle='rgba(1,12,14,'+q+')';c.fillRect(-G.m-20,-20,W+2*G.m+40,H+40)}}
    G.dep(.6,()=>{c.globalAlpha=Math.min(1,.62*a);c.drawImage(puff('214,232,120'),180,175,600,230);c.globalAlpha=1});
    G.L('r1');if(n1>0)G.L('r1N',n1);G.dep(.6,()=>Q.brume(G,[[366,480,46,4,.7*(1-.55*n1)]],'176,200,120'));G.dep(.6,()=>noir(384,418,.62*n2));G.L('tour');
    G.dep(.7,()=>{baie(c,480,386,204,a,['#dcf07c','#fbffd8'],'214,240,130',1);
      /* la lumière qui s'en va : des grains quittent la baie et sont tirés vers le sol */
      for(let i=0;i<26;i++){const t0=2.4+i*.16,v=(t-t0)/1.9;if(v<=0||v>=1)continue;const d=i%2?1:-1,x=480+d*(6+(20+40*alea(i,1))*Math.sin(Math.PI*v*.6)),y=lp(272,398,Math.pow(v,1.7))-10*Math.sin(Math.PI*v);c.globalAlpha=.85*Math.sin(Math.PI*v);c.fillStyle='#eefca6';c.beginPath();c.arc(x,y,1.3,0,TAU);c.fill()}c.globalAlpha=1});
    G.L('r2');if(n2>0)G.L('r2N',n2);G.dep(.8,()=>{envol(c,t,330,338,8,2.45,'#0b2018',150);envol(c,t,640,334,9,2.55,'#0b2018',150);Q.brume(G,[[420,520,52,6,.6*(1-.6*n2)]],'150,180,104')});
    G.dep(.8,()=>noir(436,488,.72*n3));G.L('r3');if(n3>0)G.L('r3N',n3);
    G.dep(1.05,()=>{RAC.forEach((p,i)=>racine(c,p,piste([[p[9],0],[p[9]+.9,.34],[p[9]+1.3,.38],[p[9]+2.4,.78],[p[9]+2.8,.82],[p[9]+3.9,1]])(t),p[8],t,i))});
    G.dep(1,()=>{/* les lucioles s'éteignent des bords vers la Flèche */const r=rn(73);for(let i=0;i<26;i++){const x=r()*W+Math.sin(tm*.7+i)*14,y=300+r()*190+Math.cos(tm*.9+i)*8,k=(.55+.45*Math.sin(tm*2.1+i*2.7))*(1-ez((t-2.6-(1-Math.abs(x-480)/480)*3)/.7));if(k<=0)continue;c.globalAlpha=k;c.fillStyle='#e8f79a';c.beginPath();c.arc(x,y,1.5,0,TAU);c.fill();c.globalAlpha=k*.3;c.drawImage(puff('214,240,130'),x-10,y-5,20,10)}c.globalAlpha=1});
    G.dep(1.2,()=>Q.brume(G,[[536,760,90,-6,.55*(1-.6*n3)]],'70,110,72'))});
  /* ---------- 5 : le cerf ---------- */
  /* le cerf du chapitre III à contre-jour : le vrai dessin du boss (CERF3), gardé dans l'ombre : la clairière l'éclaire par derrière, un fil de lumière court sur son dos et ses bois. */
  const CONTRE=(()=>{const mk=()=>document.createElement('canvas');let E=null,F=null;const BX=[-215,-318,360,334];   // boîte autour des sabots, en unités de l'écran
    /* o : place des sabots, échelle, jour (0 noir, 1 plein contre-jour), pose du boss */
    return(c,t,o)=>{if(!E){E=mk();F=mk()}const M=c.getTransform(),k=Math.min(3,Math.abs(M.a)),w=Math.ceil(BX[2]*k),h=Math.ceil(BX[3]*k);if(E.width!==w||E.height!==h){E.width=F.width=w;E.height=F.height=h}
      const x=E.getContext('2d'),y=F.getContext('2d');for(const q of[x,y]){q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.globalAlpha=1;q.clearRect(0,0,w,h)}
      x.setTransform(k,0,0,k,-BX[0]*k,-BX[1]*k);x.lineCap=x.lineJoin='round';let Y=null;CERF3.draw(x,CERF3.pose(Object.assign({t:t+3,x:0,y:0,sc:o.s,vole:1,regard:(m,a)=>Y=[m,a]},o.p)));
      /* fil de lumière : la silhouette moins elle-même, décalée vers le bas */
      const d=1.25*k;y.drawImage(E,0,0);y.globalCompositeOperation='source-in';const g=y.createLinearGradient(0,0,0,h);g.addColorStop(0,'#f1ffc0');g.addColorStop(.5,'#c4e07c');g.addColorStop(1,'#6f9440');y.fillStyle=g;y.fillRect(0,0,w,h);y.globalCompositeOperation='destination-out';y.drawImage(E,d*.45,d);
      /* l'ombre : le dessin reste lisible dedans, de moins en moins vers le sol */
      x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-atop';const a=1-.42*o.jour,q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,'rgba(9,20,10,'+(a-.10)+')');q.addColorStop(.5,'rgba(7,17,9,'+a+')');q.addColorStop(1,'rgba(6,16,8,'+Math.min(1,a+.22)+')');x.fillStyle=q;x.fillRect(0,0,w,h);
      c.save();c.translate(o.x,o.y);const al=c.globalAlpha;c.drawImage(E,BX[0],BX[1],BX[2],BX[3]);c.globalAlpha=al*o.jour;c.drawImage(F,BX[0],BX[1],BX[2],BX[3]);c.globalAlpha=al;
      /* les yeux, seuls à donner leur propre lumière */
      if(Y&&Y[1]>.02){const m=Y[0];c.transform(m.a/k,m.b/k,m.c/k,m.d/k,m.e/k+BX[0],m.f/k+BX[1]);c.scale(1.12,1.12);c.translate(4,-1);CERF3.oeil(c,-37,15,1,Y[1],false,0);c.globalAlpha=1;CERF3.oeil(c,-50,-1,.55,Y[1]*.85,false,0)}
      c.restore();return Y}})();
  /* il marche dans la brume, tête basse, sans qu'on voie autre chose que ses bois ; le jour se lève derrière lui ; il s'arrête, lève la tête, ouvre les yeux, souffle, et baisse les bois vers nous */
  const T5={pas:[0,2.55],yeux:3.45,ecoute:4.3,baisse:5.2},X5=520,CY5=1.42,AMP=30,ECH=.46;
  const NK=piste([[0,-.26],[2.3,-.22],[2.62,-.30],[3.35,.17],[3.7,.12],[5.1,.13],[5.9,-.13],[8,-.16]]),HD=piste([[0,.06],[2.62,.10],[3.3,-.10],[3.8,-.02],[4.3,-.02],[4.55,.07],[5.1,.05],[5.9,-.05],[8,-.05]]),JR=piste([[0,.10],[1.2,.30],[2.6,.62],[3.6,1],[8,1]]),EAR=piste([[0,0],[4.2,0],[4.32,.9],[4.5,.1],[4.62,.8],[4.85,0],[5.3,0],[5.9,.5],[8,.5]]);
  neuf(4,(c,t,G)=>{const tm=G.tm,jr=JR(t),v=2*AMP*ECH/(.62*CY5),tx=Math.min(t,T5.pas[1]),x=X5+v*(T5.pas[1]-tx),mar=t<T5.pas[1],ph=tx/CY5+.18,oe=ez((t-T5.yeux)/.38);
    LB.nextCard(c,t,{n:3,name:'Hollow Roots',col:CH_COL[3],decor:()=>{G.L('bois');
      /* la clairière s'éclaire derrière lui */
      c.globalAlpha=.62*jr;c.drawImage(puff('150,186,84'),210,180,560,350);c.globalAlpha=.55*jr;c.drawImage(puff('206,232,140'),320,250,350,230);c.globalAlpha=1;
      /* le jour descend entre les troncs, en biais */
      c.save();c.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const a=.050*jr*(.65+.35*Math.sin(tm*.5+i*1.9)),X=[610,520,440,380][i],w=[36,54,30,44][i];const g=lg(c,0,120,0,470,[[0,'rgba(190,220,120,0)'],[.35,'rgba(190,220,120,'+a+')'],[1,'rgba(190,220,120,0)']]);poly(c,[[X,120],[X+w*.6,120],[X-96+w*1.4,470],[X-96,470]],g)}c.restore();
      G.dep(.8,()=>Q.brume(G,[[430,560,80,5,.42],[470,640,70,-4,.4]],'128,164,76'));
      /* ombre au sol, puis lui */
      c.globalAlpha=.75;c.drawImage(puff('3,10,5'),x-120,484,250,26);c.globalAlpha=.8;for(const[d,l]of[[-38,30],[-24,34],[34,32],[50,30]])c.drawImage(puff('2,7,4'),x+d-l/2,492,l,9);c.globalAlpha=1;
      const Y=CONTRE(c,t,{x,y:496,s:ECH,jour:jr,p:{feet:mar?CERF3.foulee(ph,AMP,1,1):{},neck:NK(t)+(mar?.022*Math.sin(ph*4*Math.PI):0),head:HD(t),drop:mar?3.4*Math.abs(Math.sin(ph*2*Math.PI)):0,pitch:mar?.010*Math.sin(ph*2*Math.PI):0,ear:EAR(t),eyes:oe,jaw:.28*pic(t,T5.ecoute-.1,.25,.5)+.2*pic(t,T5.baisse+.7,.3,.6)}});
      /* la brume lui passe devant les jambes, s'ouvre sous ses pas */
      G.dep(1,()=>Q.brume(G,[[500,640,58,-5,.62],[522,520,60,7,.5]],'84,116,54'));
      for(let i=0;i<4;i++){const q=.18+i*CY5/2,u=(t-q)/1.3;if(u<=0||u>=1||q>T5.pas[1])continue;const X=X5+v*(T5.pas[1]-q)+(i%2?66:-62);c.globalAlpha=.32*(1-u)*ez(u*5);c.drawImage(puff('150,184,96'),X-26-22*u,484-10*u,52+44*u,18+8*u)}c.globalAlpha=1;
      /* spores : elles montent, et s'écartent de lui */
      c.fillStyle='#d8ee84';for(let i=0;i<40;i++){let X=(i*137.5)%W,y=H-((t*14+i*53)%340);const d=Math.hypot(X-x,y-380),p=46*Math.exp(-d/90);X+=(X-x)/(d+1)*p;c.globalAlpha=(.2+.3*Math.abs(Math.sin(tm*.9+i)))*(.5+.5*jr);c.beginPath();c.arc(X+Math.sin(tm*.6+i)*7,y,1+(i%3)*.7,0,TAU);c.fill()}c.globalAlpha=1;
      /* son souffle part du mufle */if(Y){const m=Y[0],k=Math.min(3,Math.abs(c.getTransform().a)),bx=-215,by=-318,mx=x+(m.a*-98+m.c*56+m.e)/k+bx,my=496+(m.b*-98+m.d*56+m.f)/k+by;for(const q of[3.05,T5.ecoute,T5.baisse+.8])for(let i=0;i<7;i++){const u=(t-q-i*.09)/1.5;if(u<=0||u>=1)continue;const s=12+58*Math.sqrt(u);c.globalAlpha=.11*(1-u)*ez(u*6);c.drawImage(puff('214,232,166'),mx+6-(24+6*i)*Math.sqrt(u)-s/2,my+4+16*u-5*Math.sin(i*2)*u-s*.35,s,s*.7)}c.globalAlpha=1}}})});
})();
