/* ---------- le dernier plan du Chapitre IV, repris là où il s'arrêtait : la tour V dans la neige grise (chapters/ch4-frostbound, films ; même cadre, même dessin) ----------
   NEIGE.dessine(c, lt, K, lueur) : lt instant du plan du Chapitre IV, K cadrage, lueur la fenêtre. */
const NEIGE=(()=>{const {TAU,cl,lp,rn,lg,poly,B,lisse,brise,css,ramp}=K4,D=LB.da,V=LB.vol,E=170,{piece,Q}=CINE5,TW=[560,368],COMBLE=[.3,2.4];
const R={pierre:K4.R.pierre,loin5:['#34353f','#50505a','#74727a','#9b979a','#c0bab6','#e6e0d6'],
  glace:['#2c3a4e','#50697e','#86a0b0','#b0c6cf','#d8e4e7','#f4f6f4'],
  neige:['#3b6f9f','#6ba0c2','#a2cbdb','#d6ebec','#f8fcf1'],
  cendre:['#101118','#25262f','#454550','#6f6e78','#a3a2a8','#d5d6d8','#f2f3f1'],suie:['#0b0a0d','#1a171b','#322b2e','#544a4a','#82746e','#b5a89e']},T=(r,v,a)=>css(ramp(R[r],v),a==null?1:a);
const avancee=(t,a,d)=>cl((t-a)/d),es=u=>{u=cl(u);return u*u*(3-2*u)};
const voile=(c,y0,y1,col,a0,a1,x0,x1)=>{c.fillStyle=lg(c,0,y0,0,y1,[[0,css(col,a0)],[1,css(col,a1)]]);c.fillRect(x0,Math.min(y0,y1),x1-x0,Math.abs(y1-y0))};
const neige5=(v,a)=>css(ramp(['#3c3b45','#66656e','#95949a','#c2c1c2','#e9e8e4'],v),a==null?1:a);
/* corniche de neige : bourrelet peint en trois tons ; le clair est du côté s (1 : droite) */
function neige(c,x0,x1,y,h,seed,s){const r=rn(seed),w=x1-x0,n=Math.max(3,Math.round(w/16)),H=[],L=[];for(let i=0;i<=n;i++){const u=i/n,e=Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,u*.96+.02))),.35);H.push([x0-3+(w+6)*u,y-h*e*(.65+r()*.5)]);L.push([x1+3-(w+6)*u,y+h*(.12+r()*.42)])}
  const P=H.concat(L);lisse(c,P,1);c.fillStyle=neige5(.4);c.fill();c.save();c.clip();c.translate((s||1)*-1.2,-h*.3);lisse(c,P,1);c.fillStyle=neige5(.66);c.fill();c.translate((s||1)*2,-h*.26);lisse(c,P,1);c.fillStyle=neige5(.92);c.fill();c.restore()}
/* glaçons sous une arête */
function glacons(c,x0,x1,y,len,seed,pas){const r=rn(seed);for(let x=x0+r()*6;x<x1;x+=(pas||7)*(.5+r()*1.2)){const l=len*(.25+r()*r()*1.1),w=1.4+l*.07;poly(c,[[x-w,y],[x+w,y],[x+.3,y+l]],T('glace',.5));poly(c,[[x,y],[x+w,y],[x+.3,y+l]],T('glace',.86));if(l>len*.6){c.fillStyle=T('glace',1,.9);c.fillRect(x+w*.3,y,.8,l*.45)}}}
/* pic : aiguille rocheuse à facettes, versant clair et versant d'ombre, coulées de neige */
function pic(c,x,base,w,h,r,o){const s=o.s||1,rr=o.r||'loin',k=o.k,m=o.m,ap=[x,base-h],n=4,Sp=[ap],Cl=[ap],Om=[ap];let a=x,b=x,d=x;
  for(let i=1;i<=n;i++){const u=i/n,y=base-h*(1-u);a=x+s*w*.12*Math.sin(i*2.4+x)*u+(r()-.5)*w*.08;b=x+s*w*.5*Math.pow(u,1.12)*(1+(r()-.5)*.26);d=x-s*w*.55*Math.pow(u,1.05)*(1+(r()-.5)*.26);Sp.push([a,y+(r()-.5)*h*.04]);Cl.push([b,y+(r()-.5)*h*.09]);Om.push([d,y+(r()-.5)*h*.09])}
  Sp[n][1]=Cl[n][1]=Om[n][1]=base;
  poly(c,Cl.concat(Sp.slice(1).reverse()),T(rr,m+k));poly(c,Om.concat(Sp.slice(1).reverse()),T(rr,m-k*.55));
  for(let i=1;i<n;i++){poly(c,[Sp[i],Cl[i],[lp(Sp[i+1][0],Cl[i+1][0],.45),Sp[i+1][1]]],T(rr,m+k*(1.35+.3*r())));poly(c,[Sp[i-1],Sp[i],[lp(Sp[i][0],Cl[i][0],.6),Cl[i][1]]],T(rr,m+k*(.55+.4*r())));
    poly(c,[Sp[i],Om[i],[lp(Sp[i+1][0],Om[i+1][0],.4),Sp[i+1][1]]],T(rr,m-k*(.95+.3*r())));poly(c,[Sp[i-1],Sp[i],[lp(Sp[i][0],Om[i][0],.5),Om[i][1]]],T(rr,m-k*(.2+.3*r())))}
  /* neige accrochée au sommet et dans les couloirs, jamais hors de la montagne */
  c.save();c.beginPath();Cl.concat(Om.slice(1).reverse()).forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.clip();
  poly(c,[ap,[lp(Sp[1][0],Cl[1][0],.95),Cl[1][1]-2],[lp(Sp[1][0],Cl[1][0],.6),Cl[1][1]+h*.1],[lp(Sp[1][0],Cl[1][0],.35),Cl[1][1]-h*.02],[Sp[1][0],Sp[1][1]+h*.12]],neige5(.9,o.a||1));poly(c,[ap,[lp(Sp[1][0],Om[1][0],.9),Om[1][1]-1],[lp(Sp[1][0],Om[1][0],.5),Om[1][1]+h*.05],[Sp[1][0],Sp[1][1]+h*.12]],neige5(.48,o.a||1));
  for(let i=0;i<3;i++){const u=.38+i*.17,q=r(),x1=lp(Sp[2][0],Cl[3][0],.2+q*.6),y1=base-h*(1-u);poly(c,[[x1,y1],[x1+s*w*.03,y1+h*.02],[x1+s*w*.07,y1+h*.17],[x1+s*w*.02,y1+h*.14]],neige5(.82,.8*(o.a||1)))}
  c.restore();brise(c,[Cl[2],Cl[1],ap],T(rr,1,.5),.9)}
/* tour de l'ordre, en pierres posées sur l'ellipse que voit l'œil */
function tour(c,x,by,s,o){o=o||{};const side=o.side||1,Rp=o.R||R.pierre,Rt=o.Rt||R.pierre,base={eye:-60,D:420,side,R:Rp},f=o.fin||1;c.save();c.translate(x,by-8*s);c.scale(s,s);let v;
  const lum=(k,b)=>a=>b+.1*Math.cos(a)+k*Math.pow(Math.max(0,(Math.sin(a)*side-.1)/.9),1.3);
  V.revol(c,{...base,prof:y=>27-(8-y)*.08,y0:8,y1:-6,hh:6.5*f,sw:11*f,seed:3+x|0,lum:lum(.62,.2)});
  V.revol(c,{...base,prof:y=>15+(y+80)/76*6.5,y0:-5,y1:-81,hh:7.4*f,sw:10*f,seed:13+x|0,lum:lum(.7,.17)});
  v=V.revol(c,{...base,prof:y=>22,y0:-84,y1:-92,hh:4,sw:7*f,seed:23+x|0,lum:lum(.6,.26)});V.arete(c,v,-92,Rp,side,1.1,1.1);
  V.revol(c,{...base,prof:y=>14.6,y0:-92,y1:-123,hh:5.4*f,sw:7*f,seed:33+x|0,lum:lum(.7,.17)});
  c.fillStyle=o.baie||T('pierre',.02);c.fill(new Path2D('M-6 -97V-111Q-6 -119 0 -119Q6 -119 6 -111V-97Z'));c.strokeStyle=css(ramp(Rp,.8));c.lineWidth=1.1;c.stroke(new Path2D('M'+(side*6)+' -97V-111Q'+(side*6)+' -119 0 -119'));
  v=V.revol(c,{...base,R:Rt,prof:y=>20,y0:-124,y1:-128,hh:4,sw:6*f,seed:43+x|0,lum:lum(.6,.16)});
  V.revol(c,{...base,R:Rt,prof:y=>{const u=(-127-y)/49;return Math.max(.8,20*(1-u)*(1-.42*Math.sin(Math.PI*u)*.55))},y0:-127,y1:-176,hh:4.1*f,sw:4.6*f,j:.35,bruit:.16,ecaille:1,seed:53+x|0,lum:lum(.62,.14)});
  if(o.neige!==0){/* neige sur le versant du toit, sur la collerette ; glaçons dessous */
    const P1=new Path2D(side>0?'M0 -178Q3 -160 12 -141Q17 -132 20 -129Q12 -131 9 -127Q6 -133 3 -129Q0 -138 -3 -134Q-2 -160 0 -178Z':'M0 -178Q-3 -160 -12 -141Q-17 -132 -20 -129Q-12 -131 -9 -127Q-6 -133 -3 -129Q0 -138 3 -134Q2 -160 0 -178Z'),P2=new Path2D(side>0?'M0 -178Q-3 -160 -9 -144Q-6 -146 -3 -136Q-1 -160 0 -178Z':'M0 -178Q3 -160 9 -144Q6 -146 3 -136Q1 -160 0 -178Z');
    c.fillStyle=neige5(.42);c.fill(P2);c.save();c.clip(P1);c.fillStyle=lg(c,side*20,0,-side*4,0,[[0,neige5(.62)],[.4,neige5(.94)],[1,neige5(.6)]]);c.fillRect(-24,-180,48,56);/* creux du vent, tuiles qui percent, grain */const r=rn(61);for(let i=0;i<11;i++){const y=-168+38*r(),x=side*(-176-y)*-.36*r()*side*side,w=1.5+4*r();lisse(c,[[x*side*-1-w,y],[x*side*-1,y-1.2],[x*side*-1+w,y+.6],[x*side*-1,y+1.3]],1);c.fillStyle=neige5(i%3?.5:1,.4);c.fill()}K5.grain(c,90,()=>[-20+40*r(),-176+50*r(),.2+.4*r()],neige5(.3,.5));c.fillStyle=lg(c,0,-140,0,-126,[[0,neige5(.4,0)],[1,neige5(.34,.7)]]);c.fillRect(-24,-142,48,18);c.restore();
    glacons(c,-20,20,-123.5,9,77+x|0,3.2);neige(c,-21,21,-92.5,3.4,91+x|0,side);glacons(c,-21,21,-84,12,97+x|0,3.6)}
  c.restore()}
const CE=(v,a)=>css(ramp(R.cendre,v),a==null?1:a),SU=(v,a)=>css(ramp(R.suie,v),a==null?1:a);
const RC5=['#17171f','#30313b','#565761','#82838b','#b2b3b7','#dfe0e0'];
const ciel5=()=>LB.cacheLayer(1300,430,c=>{c.translate(E,0);c.fillStyle=lg(c,0,0,0,400,[[0,'#0c0d14'],[.34,'#22232d'],[.62,'#4c4b54'],[.84,'#8d8683'],[1,'#c9bfb4']]);c.fillRect(-E,0,1300,430);
  const r=rn(15);for(let i=0;i<60;i++){c.fillStyle='rgba(230,232,236,'+(.12+r()*.4)+')';c.fillRect(-E+r()*1300,r()*r()*150,1.4,1.4)}
  const N=(x,y,w,h,s,a,b)=>D5.nuee(c,x-w*.5,y-h*.7,w,h*1.9,s,b,a,.8);N(180,120,420,54,11,'38,39,48','84,83,94');N(760,92,520,60,23,'34,35,43','76,75,86');N(420,196,460,44,31,'74,72,80','134,129,130');N(980,212,360,46,37,'80,78,85','146,139,136');N(-60,230,340,40,41,'78,76,83','138,132,131');
  const q=rn(31);for(let x=-150;x<1130;x+=96+q()*80)pic(c,x,384,150+q()*80,60+q()*q()*110,q,{m:.4,k:.14,r:'loin5',a:.45});c.save();voile(c,290,390,'#b8aea6',0,.8,-E,1130);c.restore()},{jet:true,k:1.2});
const sol4c=()=>LB.cacheLayer(1300,220,c=>{c.translate(E,-340);const [tx,tby]=TW,r=rn(55),champ=(P,v0,v1,s)=>{const p=new Path2D();p.moveTo(-190,580);p.lineTo(-190,P[0][1]);P.forEach((q,i)=>{const n=P[i+1];n?p.quadraticCurveTo(q[0],q[1],(q[0]+n[0])/2,(q[1]+n[1])/2):p.lineTo(1150,q[1])});p.lineTo(1150,580);p.closePath();const y=Math.min(...P.map(q=>q[1]));c.fillStyle=lg(c,0,y,0,y+140,[[0,neige5(v0)],[1,neige5(v1)]]);c.fill(p);c.save();c.clip(p);/* vagues que le vent a laissées, grain de neige */const q=rn(s*3);for(let i=0;i<26;i++){const X=-190+1340*q(),Y=y+14+120*q()*q(),l=40+100*q(),e=1.2+3*q()*(1+(Y-y)/70);lisse(c,[[X-l,Y+e*.4],[X-l*.4,Y-e*.7],[X+l*.1,Y-e],[X+l*.7,Y-e*.2],[X+l,Y+e*.5],[X+l*.2,Y+e*.3]],1);c.fillStyle=neige5(1,.32);c.fill();lisse(c,[[X-l*.7,Y+e*.6],[X+l*.1,Y+e*.4],[X+l,Y+e*.7],[X+l*.3,Y+e*2]],1);c.fillStyle=neige5(v1-.3,.3);c.fill()}K5.grain(c,700,()=>{const e=q();return[-190+1340*q(),y+4+150*e,.4+.9*q()*(.5+e)]},neige5(1,.6));K5.grain(c,500,()=>{const e=q();return[-190+1340*q(),y+4+150*e,.4+.8*q()*(.5+e)]},SU(.3,.3));
    /* traînées de cendre, couchées par le vent */for(let i=0;i<9;i++){const x=-150+r()*1260,yy=y+16+r()*120,w=60+r()*110;for(let k=0;k<3;k++)K5.ombre(c,x+(r()-.5)*w,yy+(r()-.5)*5,w*(.4+.5*r()),3+4*r(),.12)}c.restore()};
  champ([[-170,372],[60,360],[260,376],[460,362],[600,370],[800,356],[980,372],[1130,364]],.5,.34,51);
  /* rocher sous la tour : il sort de la neige, sa base n'a pas de bord */for(const [x,z,q,k,a] of [[-50,23,.3,3,-.1],[56,21,.36,17,.2],[-20,31,.27,8,.1],[24,28,.33,29,-.15],[80,11,.32,41,0],[-78,10,.28,47,.3]]){c.save();c.translate(tx+x,tby+4-z*.22);c.rotate(a);{const r=CAIL5.r;CAIL5.r='cendre';caillou5(c,z,k,.8,q);CAIL5.r=r}c.restore()}
  /* la congère monte contre lui et le couvre par endroits */{const q=rn(71),L=[[tx-190,tby+30]];for(let i=0;i<=22;i++){const u=i/22,e=Math.pow(Math.sin(Math.PI*u),.7);L.push([tx-176+352*u,tby+20-e*(13+6*q()+3*Math.sin(u*17))])}L.push([tx+190,tby+30]);const p=new Path2D();p.moveTo(...L[0]);for(let i=1;i<L.length-1;i++)p.quadraticCurveTo(...L[i],(L[i][0]+L[i+1][0])/2,(L[i][1]+L[i+1][1])/2);p.lineTo(tx+190,tby+60);p.lineTo(tx-190,tby+60);p.closePath();c.save();c.clip(p);c.fillStyle=lg(c,0,tby-4,0,tby+36,[[0,neige5(.8)],[.5,neige5(.56)],[1,neige5(.46)]]);c.fillRect(tx-200,tby-20,400,90);for(let i=0;i<16;i++)K5.ombre(c,tx-150+300*q(),tby+12+20*q(),14+26*q(),2+3*q(),.16);K5.grain(c,260,()=>[tx-180+360*q(),tby-6+40*q(),.4+.8*q()],neige5(1,.5));K5.grain(c,120,()=>[tx-180+360*q(),tby-6+40*q(),.4+.7*q()],SU(.3,.35));c.restore()}
  champ([[-170,404],[140,390],[340,406],[600,388],[760,402],[960,388],[1130,400]],.66,.44,53);champ([[-170,452],[120,436],[380,456],[640,434],[880,450],[1130,440]],.86,.5,57);champ([[-170,510],[200,496],[460,514],[760,494],[1130,506]],.98,.66,59);
  /* des pas qui s'éloignent de la tour, presque recouverts */for(const [,ph,dx] of [[0,0,0],[1,.4,34]])for(let k=0;k<13;k++){const u=(k+ph)/13,q=Math.pow(u,1.5),x=lp(tx-30,250,u)+dx*u+(k%2?6:-6)*lp(.4,1.4,u)-40*Math.sin(u*3),y=lp(tby+34,532,q),s=lp(.4,1.5,u),a=.5+.3*u;K5.ombre(c,x,y,8.6*s,3.4*s,a);K5.ombre(c,x-1.2*s,y-.5*s,4.6*s,1.7*s,a);/* la neige chassée devant, au jour */poly(c,[[x-5*s,y+2.6*s],[x+1*s,y+2.1*s],[x+6*s,y+1.2*s],[x+4*s,y+3*s],[x-1*s,y+3.8*s]],neige5(1,.4*a))}},{jet:true,k:1.9});
const tourV=()=>LB.cacheLayer(120,230,c=>{tour(c,60,214,1.08,{R:RC5,Rt:['#15151c','#2b2b35','#474852','#6a6b74','#94959b','#c4c5c8'],side:-1,baie:'#1a1a22'});},{jet:true,k:2.4});
/* cendre : écailles sombres et claires, un tracé par ton */
function cendre(c,t,n){for(let j=0;j<3;j++){const r=rn(13+j);c.fillStyle=[SU(.14,.9),SU(.5,.8),CE(.95,.75)][j];c.beginPath();for(let i=0;i<n;i++){const s=.8+r()*1.5,x0=r()*1300,y=(r()*560+t*(9+r()*15)*s)%560-10,x=-E+((x0+Math.sin(t*.9+i)*20*s+t*14*s)%1300+1300)%1300,a=t*(1+r()*2)+i,q=Math.cos(a)*2.9*s,w=Math.sin(a)*2.9*s,f=.35+.65*Math.abs(Math.sin(a*1.3));c.moveTo(x-q,y-w);c.lineTo(x-w*.5*f,y+q*.5*f);c.lineTo(x+q*.9,y+w*.9);c.lineTo(x+w*.42*f,y-q*.42*f)}c.fill()}}
/* flocons : trois grosseurs, un remplissage chacune */
const FL=(()=>{const r=rn(77);return Array.from({length:LB.lowMem?90:150},()=>[r()*1300,r()*560,r(),r()*6.28,14+r()*22])})();
function neigeAir(c,t,cam,a,x0,w){x0=x0==null?-E:x0;w=w||960+2*E;for(let j=0;j<3;j++){c.fillStyle=['rgba(180,216,230,.55)','rgba(226,244,244,.8)','rgba(250,255,248,.95)'][j];c.beginPath();for(let i=j;i<FL.length;i+=3){const f=FL[i],z=.35+j*.38+f[2]*.2,y=((f[1]+t*f[4]*z*1.4)%560)-10,x=x0+((((f[0]+Math.sin(t*.7+f[3])*14*z-cam*z-t*12*z)%w)+w)%w),r=.7+z*1.25;c.moveTo(x+r,y);c.ellipse(x,y,r,r*.86,0,0,TAU)}c.fill()}}
function dessine(c,t,lt,K,lueur){const [tx,tby]=TW;c.save();CINE5.cadrer(c,K,lt);c.drawImage(Q.ciel4,-E,0,1300,430);
  const fl=cl(lueur+.05*Math.sin(t*11)*Math.sin(t*7)),s=1.08,X=tx,Y=tby+2;c.drawImage(Q.tour4,X-60,Y-214,120,230);
  {const by=Y-8*s,w=new Path2D('M-6 -97V-111Q-6 -119 0 -119Q6 -119 6 -111V-97Z');c.save();c.translate(X,by);c.scale(s,s);{const g=c.createRadialGradient(0,-103,1,0,-105,15),v=x=>css(ramp(['#1a1a22','#5f636c','#c3cad3','#ffffff'],x*(.3+.78*fl)));g.addColorStop(0,v(1));g.addColorStop(.45,v(.86));g.addColorStop(1,v(.5));c.fillStyle=g;c.fill(w)}c.fillStyle='rgba(20,18,24,.85)';c.fillRect(-.5,-119,1,22);c.fillRect(-6,-108,12,1);c.strokeStyle='rgba(214,220,228,'+.8*fl+')';c.lineWidth=1.2;c.stroke(new Path2D('M-7 -97V-111Q-7 -120 0 -120Q7 -120 7 -111V-97'));c.fillStyle='rgba(222,228,236,'+.75*fl+')';c.beginPath();c.moveTo(-13,-93);c.quadraticCurveTo(0,-96.4,13,-93);c.quadraticCurveTo(0,-91,-13,-93);c.fill();c.restore();c.globalAlpha=.75*fl;c.drawImage(Q.lueur4,X-40,by-106*s-40,80,80);c.globalAlpha=1}
  c.drawImage(Q.sol4,-E,340,1300,220);
  /* la cendre comble les pas, les plus proches d'abord */
  for(const [ph,dx] of [[0,0],[.4,34]])for(let k=0;k<13;k++){const u=(k+ph)/13,q=Math.pow(u,1.5),x=lp(tx-30,250,u)+dx*u+(k%2?6:-6)*lp(.4,1.4,u)-40*Math.sin(u*3),y=lp(tby+34,532,q),z=lp(.4,1.5,u),g=es(avancee(lt,COMBLE[0]+(1-u)*COMBLE[1],1.7));if(g<=.01)continue;c.fillStyle=neige5(.62+.2*u,.92*g);for(const e of [1.25,1,.72]){c.globalAlpha=.45;c.beginPath();c.ellipse(x,y+.4*z,8.4*z*e*(.5+.5*g),3.4*z*e*(.5+.5*g),-.12,0,TAU);c.fill()}c.globalAlpha=1}
  /* d'abord la neige seule ; la cendre s'y mêle, et l'emporte */
  c.save();c.globalAlpha=.25+.75*avancee(lt,.2,1.6);cendre(c,t,14);c.globalAlpha=avancee(lt,1.2,3);if(lt>1.2)cendre(c,t*1.15+40,30);c.restore();c.restore();c.save();c.globalAlpha=1-.65*avancee(lt,1,5);neigeAir(c,t*.6,0);c.restore();CINE5.vignette(c)}
piece('ciel4',ciel5);piece('sol4',sol4c);piece('tour4',tourV);
piece('lueur4',()=>LB.cacheLayer(80,80,c=>{const g=c.createRadialGradient(40,40,2,40,40,40);g.addColorStop(0,'rgba(222,229,238,.6)');g.addColorStop(.4,'rgba(214,222,232,.22)');g.addColorStop(1,'rgba(214,222,232,0)');c.fillStyle=g;c.fillRect(0,0,80,80)},{jet:true,k:1}));
return{dessine,pieces:['ciel4','sol4','tour4','lueur4','vig']}})();
