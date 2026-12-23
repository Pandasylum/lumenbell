/* ---------- outro, plans refaits : mêmes dessins, mêmes textes, mêmes durées ---------- */
const N4=(()=>{const cristal=K4.cristal;
/* ---- 1 : il offre sa flamme ; la lanterne du Scribe ne prend pas ; il s'en va avec la lumière ---- */
const Z1=pis([[0,1.45],[1.4,1.5],[2.6,1.95],[3.9,2.0],[4.9,1.7],[7,2.7]]),X1=pis([[0,452],[1.4,480],[2.6,592],[3.9,596],[4.9,596],[7,694]]),Y1=pis([[0,322],[1.4,326],[2.6,352],[3.9,352],[4.9,352],[7,388]]);
const PX=pis([[.1,0],[1.95,1]]),TOUR=4.05,PART=4.75,FACE=pis([[0,0],[1.9,.02],[2.7,.07,'d'],[3.7,.05],[5,.12],[7,.15]]);
const m1=(p,t,lt,st,c)=>{const xa=496,x=lt<PART?lp(P3.VX,xa,PX(lt)):xa-(lt-PART)*150*S1(lt,PART-.1,.5),mar=lt<1.92&&lt>.12||lt>PART,offre=e3(S1(lt,2.05,.5))*(1-e3(S1(lt,3.6,.4))),gauche=lt>TOUR+.45;
  const lx=x+(gauche?-44:44)*1,pres=cl(1.25-Math.abs(lx-640)/260)*(gauche?.35:1),w=Math.max(0,pres*(.5+.5*offre));
  c.save();cadre(c,Z1(lt),X1(lt),Y1(lt));P3.SALLE.fond(c,t,{vx:x-P3.VX-(gauche?92:0),lan:1});P3.SALLE.pupitre(c);P3.SALLE.scribe(c,t,{slump:.45,quill:false,warm:w,vein:0,face:1,hand:[604,326],tete:-FACE(lt)*.5});P3.SALLE.buee(c,t,true);
  const L=P3.SALLE.lanterne;fanalMort(c,L[0]+3,L[1],.62,t,w);
  /* la glace pleure un instant, puis reprend */
  for(let i=0;i<4;i++){const d=lt-2.75-i*.34;if(d>0&&d<.62){const gx=L[0]-12+i*7,gy=L[1]+62+260*d*d;if(gy<436){c.fillStyle=i%2?'#ffe2b0':T('glace',.95);c.beginPath();c.ellipse(gx,gy,1.3,2.6,0,0,TAU);c.fill()}}}
  {const g=S1(lt,5.1,.9);if(g>0&&g<1.01)for(let i=0;i<5;i++)cristal(c,L[0]-13+i*7.5,L[1]+63,Math.PI+(i-2)*.12,(4+((i*5)%4)*2.4)*g,1.8,.14)}
  const N=LB.watcherTour(1),T0=t-lt;if(lt>=TOUR)N.va(-1,T0+TOUR);
  LB.drawWatcherTour(c,x,P3.HY,1,N,mar?'walk':offre>.02&&lt<3.95?'raise':'idle',t,{id:gauche?42:4,lamp:1,glow:.6,k:offre,vit:lt>PART?150:undefined});
  P3.SALLE.devant(c,t);c.restore();vig4(c)};
/* ---- 2 : la page entière, encore noire ; le gel boit les lignes une à une ; une seule tient ---- */
const RANG=[[12,.7],[2,1.05],[11,1.7],[3,2.1],[10,2.8],[4,3.2],[9,3.9]];
const encre2=()=>LB.cacheLayer(760,488,c=>{c.translate(380,244);const r=rn(62);for(let i=0;i<15;i++){const y=-204+i*30;if(i<2||i>12||i===5||i===6||i===7||i===8)continue;let x=-318;while(x<290){const l=70+r()*190;r();if(r()<2)ecrit(c,x-34,y,Math.min(l,316-x)+34,1,24,EN(.22),i*13+(x|0)+400,1,2);x+=l+10+r()*50}}},{jet:true,k:kM(1.4)});
const m2=(p,t,lt,st,c)=>{const z=pis([[0,1.0],[4.4,1.06],[8,1.36]])(lt),fx=pis([[0,480],[4.4,470],[8,446]])(lt),fy=pis([[0,280],[4.4,276],[8,276]])(lt);c.save();cadre(c,z,fx,fy);c.drawImage(Q.page,-E,-10,1300,560);
  c.save();c.translate(480,280);c.rotate(-.03);
  /* chaque ligne : le givre la traverse depuis le bord, l'encre se noie derrière lui */
  const I=Q.encre2,k=I.width/760;for(const [i,t0] of RANG){const u=S1(lt,t0,1.15),y=-204+i*30-20,sens=i%2,dx=lp(-345,345,u);if(u<1){const a=sens?-380:dx,b=sens?-dx:380;c.drawImage(I,(a+380)*k,(y+244)*k,(b-a)*k,30*k,a,y,b-a,30)}
    if(u>0&&u<1){const x=sens?-dx:dx,s=sens?-1:1,q=rn(i*7+3);for(let j=0;j<7;j++){const d=j*9,h=(15-j*1.7)*(.7+.5*q());cristal(c,x-s*d,y+24-j%2*7,s*(.9+.5*q())*(j%2?1:.7),h,1.9,.12)}c.fillStyle=T('neige',1,.8);c.beginPath();c.ellipse(x-s*18,y+20,30,5,0,0,TAU);c.fill()}
    if(u>0){const w=690*Math.min(1,u);c.save();c.globalAlpha=.34*Math.min(1,u*3);c.fillStyle=T('glace',.93);const x0=sens?345-w:-345;lisse(c,[[x0,y+21],[x0+w*.25,y+11],[x0+w*.55,y+15],[x0+w*.85,y+10],[x0+w,y+20],[x0+w*.7,y+29],[x0+w*.3,y+26]],1);c.fill();c.restore()}}
  c.fillStyle=EN(.03);c.font='italic 700 33px "Alegreya Sans",Georgia,serif';c.textAlign='left';c.textBaseline='alphabetic';const L=LINE();c.fillText(L[0],-318,-16);c.fillText(L[1],-318,24);
  /* le givre tente la ligne, et recule */
  for(let i=0;i<12;i++){const g=bo(lt,4.6+((i*5)%12)*.05,2.1);if(g<=.02)continue;const h=i%2,x=-312+i*51+((i*7)%5)*5,k=(.24+.1*((i*3)%4)/3)*(.35+.65*g);c.save();c.globalAlpha=Math.min(1,g*2);c.translate(x,h?84:-88);c.rotate(h?0:Math.PI);c.scale(k*(i%4<2?1:-1),k*g);c.drawImage(Q.fou[i%2],-75,-244,150,250);c.restore()}
  c.restore();
  gel4(c,.05+.62*Math.pow(S1(lt,.2,7),1.1),t);
  /* la lanterne du Veilleur s'éloigne : sa lumière glisse hors de la page */
  {const a=1-e3(S1(lt,.6,3)),x=lp(700,1240,e3(S1(lt,.3,3)));if(a>.01){c.save();c.globalAlpha=a;const g=c.createRadialGradient(x,280,20,x,280,470);g.addColorStop(0,'rgba(255,178,96,.36)');g.addColorStop(.45,'rgba(255,170,88,.22)');g.addColorStop(1,'rgba(255,160,80,0)');c.fillStyle=g;c.fillRect(x-470,-190,940,940);c.restore()}}
  c.restore();G4.neigeAir(c,t*.35,0);vig4(c)};
piece('encre2',encre2,['o2']);
/* ---- 3 : le givre monte, et nous avec lui ; la cloche se tait ; puis tout le pays, blanc ---- */
const MONTE=[.3,6.1];
const m3=(p,t,lt,st,c)=>{const A=CT4.i1,[tx,tby,ts]=A.tw,u=cl((lt-MONTE[0])/(MONTE[1]-MONTE[0])),r=u*u*(3-2*u)*.45+u*.55,y=lp(tby+22,tby-392*ts,r);
  const z=pis([[0,2.4],[4.7,2.3],[7.4,1]])(lt),fy=pis([[4.4,0],[6.6,1]])(lt),Y=lp(Math.max(112,y-16),262,fy);
  c.save();cadre(c,z,lp(tx+Math.sin(lt*.7)*10,480,fy),Y);
  planTour4(c,t,r);
  {const d=lt-4.0;if(d>0&&d<1.5){c.save();c.translate(tx,tby-180*ts);c.scale(.5,.5);paquets(c,-42,0,d,60,75);paquets(c,40,0,d-.12,60,76);paquets(c,0,-150,d-.3,90,77);c.restore()}}
  rafale(c,t,.2+.8*S1(lt,4.6,2.6),40,470,97);G4.neigeAir(c,t*1.2,0);G4.tempete(c,t*.5,.3+.55*p);c.restore();vig4(c)};
const planTour4=(c,t,r)=>CI.planTourFin(c,t,r,Q.t4f,Q.t4gf);
piece('t4f',()=>CI.tourFine(0),['o3']);piece('t4gf',()=>CI.tourFine(1),['o3']);
/* ---- 4 : les pas qui s'éloignent, la cendre qui les comble ; on remonte jusqu'à la fenêtre, qui faiblit ---- */
const Z4=pis([[0,2.3],[1.3,2.2],[3.5,1.85],[4.6,1.85],[7,1.12]]),X4=pis([[0,292],[1.3,318],[3.5,552],[4.6,560],[7,520]]),Y4=pis([[0,470],[1.3,462],[3.5,292],[4.6,284],[7,268]]);
const LU5=pis([[0,.95],[3.2,.95],[3.5,.6,'a'],[3.62,.9,'d'],[4.4,.85],[4.55,.35,'a'],[4.75,.7,'d'],[5.5,.6],[5.7,.12,'a'],[6.0,.3,'d'],[7,.16]]);
const m4=(p,t,lt,st,c)=>{const O=CT4.o4,[tx,tby]=O.tw;c.save();cadre(c,Z4(lt),X4(lt),Y4(lt));c.drawImage(Q.ciel5,-E,0,1300,430);
  const fl=cl(LU5(lt)+.05*Math.sin(t*11)*Math.sin(t*7)),s=1.08,X=tx,Y=tby+2;c.drawImage(Q.tVf,X-60,Y-214,120,230);
  {const by=Y-8*s,w=new Path2D('M-6 -97V-111Q-6 -119 0 -119Q6 -119 6 -111V-97Z');c.save();c.translate(X,by);c.scale(s,s);{const g=c.createRadialGradient(0,-103,1,0,-105,15),v=x=>css(ramp(['#1a1a22','#5f636c','#c3cad3','#ffffff'],x*(.3+.78*fl)));g.addColorStop(0,v(1));g.addColorStop(.45,v(.86));g.addColorStop(1,v(.5));c.fillStyle=g;c.fill(w)}c.fillStyle='rgba(20,18,24,.85)';c.fillRect(-.5,-119,1,22);c.fillRect(-6,-108,12,1);c.strokeStyle='rgba(214,220,228,'+.8*fl+')';c.lineWidth=1.2;c.stroke(new Path2D('M-7 -97V-111Q-7 -120 0 -120Q7 -120 7 -111V-97'));c.fillStyle='rgba(222,228,236,'+.75*fl+')';c.beginPath();c.moveTo(-13,-93);c.quadraticCurveTo(0,-96.4,13,-93);c.quadraticCurveTo(0,-91,-13,-93);c.fill();c.restore();c.globalAlpha=.75*fl;c.drawImage(Q.lueur,X-40,by-106*s-40,80,80);c.globalAlpha=1}
  c.drawImage(Q.sol5f,-E,340,1300,220);
  /* la cendre comble les pas, les plus proches d'abord */
  for(const [ph,dx] of [[0,0],[.4,34]])for(let k=0;k<13;k++){const u=(k+ph)/13,q=Math.pow(u,1.5),x=lp(tx-30,250,u)+dx*u+(k%2?6:-6)*lp(.4,1.4,u)-40*Math.sin(u*3),y=lp(tby+34,532,q),z=lp(.4,1.5,u),g=e3(S1(lt,.3+(1-u)*2.4,1.7));if(g<=.01)continue;c.fillStyle=neige5(.62+.2*u,.92*g);c.beginPath();c.ellipse(x,y+.6*z,8*z*(.5+.5*g),3.2*z*(.5+.5*g),-.12,0,TAU);c.fill();c.fillStyle=SU(.3,.34*g);c.beginPath();c.ellipse(x+2*z,y+1.2*z,5*z*g,1.3*z*g,-.12,0,TAU);c.fill()}
  /* d'abord la neige seule ; la cendre s'y mêle, et l'emporte */
  c.save();c.globalAlpha=.25+.75*S1(lt,.2,1.6);cendre4(c,t,14);c.globalAlpha=S1(lt,1.2,3);if(lt>1.2)cendre4(c,t*1.15+40,30);c.restore();c.restore();c.save();c.globalAlpha=1-.65*S1(lt,1,5);G4.neigeAir(c,t*.6,0);c.restore();vig4(c)};
piece('tVf',()=>LB.cacheLayer(120,230,c=>{K4.tour(c,60,214,1.08,{R:RC5,Rt:['#15151c','#2b2b35','#474852','#6a6b74','#94959b','#c4c5c8'],side:-1,baie:'#1a1a22'})},{jet:true,k:2.4}),['o4']);piece('sol5f',sol4c,['o4']);
/* ---- 5 : le tas s'affaisse une dernière fois ; la cendre retombe ; plus rien ne bouge ---- */
const CR=(()=>{const r=rn(141);return Array.from({length:54},(_,i)=>({s:i<30?-1:1,d:r()*.9,v:.7+r()*.8,z:2.5+r()*6.5,o:(r()-.5)*26,w:(r()-.5)*9,k:r(),b:i%9===0}))})();
const pente=(x)=>{const u=(x-486)/330;return Math.abs(u)>=1?492:492-128*Math.pow(1-u*u,.8)};
const eboule=(c,lt,t0,n0,n1,F)=>{for(let i=n0;i<n1;i++){const q=CR[i],d=lt-t0-q.d*.8;if(d<0)continue;const m=1-Math.exp(-d*1.5*q.v),x=486+q.s*(38+q.k*30)+q.s*m*(120+q.k*150)*F+q.o*.4,y=pente(x)+2+q.k*10-Math.abs(Math.sin(d*7*q.v))*9*Math.exp(-d*2.2),z=q.z*(q.b?1.8:1),a=q.k*6+q.w*m;c.save();c.translate(x,y);c.rotate(a);poly(c,[[-z,0],[-z*.4,-z*.55],[z*.7,-z*.5],[z,.1*z],[z*.3,z*.5],[-z*.7,z*.4]],SU(.16+.3*q.k));poly(c,[[-z,0],[-z*.4,-z*.55],[z*.7,-z*.5],[z*.3,-z*.1]],SU(.5+.34*q.k));c.restore()}};
/* la cendre soulevée par le choc : des écailles, ni fumée ni lueur ; elles retombent aussitôt */
const souleve=(c,d,D1,F)=>{if(d<0||d>D1)return;const r=rn(151);for(let i=0;i<70;i++){const x0=(r()-.5)*150,v=(60+r()*120)*F,a=(r()-.5)*1.5+x0*.006,w=r()*6,z=1+r()*2.6,k=r(),e=d-r()*.25;if(e<=0)continue;const m=(1-Math.exp(-e*1.9))/1.9,x=486+x0+Math.sin(a)*v*m*1.5+Math.sin(e*2+w)*5,y=392-Math.cos(a)*v*m+46*e*e;if(y>pente(x)+4)continue;c.save();c.translate(x,y);c.rotate(w+e*(3+w));c.scale(1,.35+.65*Math.abs(Math.sin(w+e*4)));poly(c,[[-z*1.6,0],[-z*.3,-z*.8],[z*1.5,-z*.2],[z*.2,z*.8]],k<.5?SU(.4+.4*k):CE(.45+.4*k));c.restore()}};
const m5=(p,t,lt,st,c)=>LB.nextCard(c,lt,{n:5,name:'Ashen Vigil',col:LB.CH_COL[5],decor:c=>{const z=pis([[0,1.32],[3.2,1.2],[8,1]])(lt),s=am(lt,2.62,2.2,46,4)+am(lt,5.4,1,46,5);c.save();cadre(c,z,480,pis([[0,372],[3.2,350],[8,270]])(lt)+s);decor6(c,lt,t);c.restore();vig4(c)}});
const decor6=(c,lt,t)=>{c.drawImage(Q.tas,-E,0,1300,560);
  /* la bûche du creux bascule et s'enfonce */
  const b=pis([[2.5,0],[2.78,1,'a'],[2.95,.86,'d'],[3.15,1],[5.35,1],[5.6,1.35,'a'],[5.8,1.28]])(lt);c.save();c.beginPath();c.rect(300,250,380,160-(b>0?0:0));c.clip();c.translate(498,390+5*b);c.rotate(-.66+.44*b);const l=50;poly(c,[[-l,-7],[l*.9,-10],[l,-2],[l*.92,9],[-l,10]],SU(.07));poly(c,[[-l,-7],[l*.9,-10],[l,-2],[-l*1.02,0]],SU(.26));for(let i=-4;i<5;i++)brise(c,[[i*l/5,-9],[i*l/5+4,-1],[i*l/5-1,9]],SU(0),2);brise(c,[[-l,-7],[l*.9,-10]],SU(.62),1.1);c.restore();
  /* bord du creux, devant la bûche */lisse(c,[[424,404],[452,406],[486,410],[520,407],[552,402],[566,420],[500,436],[420,424]],1);c.fillStyle=SU(.24);c.fill();for(let i=0;i<13;i++){const q=CR[i];c.save();c.translate(430+i*10.6,408+q.k*12);c.rotate(q.w*.3);poly(c,[[-9,0],[-4,-5],[7,-4],[9,2],[-6,4]],SU(.18+.26*q.k));poly(c,[[-9,0],[-4,-5],[7,-4],[2,-1]],SU(.46+.26*q.k));c.restore()}
  eboule(c,lt,2.62,0,30,1);eboule(c,lt,2.75,30,44,.8);eboule(c,lt,5.4,44,54,.6);souleve(c,lt-2.66,3,1);souleve(c,lt-5.42,2.4,.55);
  const O=CT4.o5,r=rn(121);c.save();c.globalAlpha=ez(cl(lt/O.montee));c.fillStyle=CE(.8,.6);c.beginPath();for(let i=0;i<O.flocons;i++){const u=(r()+t*(O.chute[0]+r()*O.chute[1]))%1,x=-E+r()*1300+Math.sin(t*.7+i)*14,y=u*580-20,z=2.4*Math.sin(u*Math.PI),a=t*.8+i;c.moveTo(x-z,y);c.lineTo(x+Math.sin(a)*z*.6,y-z*.6);c.lineTo(x+z,y);c.lineTo(x,y+z*.6)}c.fill();c.restore()};
return[m1,m2,m3,m4,m5]})();
