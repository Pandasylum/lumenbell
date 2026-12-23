/* Phase I, sous la tour. La voûte a cédé au-dessus du géant : le jour gris et la cendre tombent par la brèche, en un seul pan de lumière. Tout le reste est dans l'ombre.
   À gauche, une nef file vers l'escalier. Indices : la chaîne ouverte et ses deux empreintes, le bracelet d'homme, le tabouret usé, les traits gravés à deux hauteurs. */
const S1=(()=>{const PI=Math.PI,{T,TAU,cl,lp,rn,lg,poly,B,lisse,ligne,brise,depot,piece,chaine,nappe}=K5,D=D5,{W,H,GY,AI}=D,V=[322,322];let F=null,A=null,M=null,M2=null,M3=null,CH=null,GP=[800,404];
const NEF=D.ogive(262,98,222,394,112),ALC=D.ogive(752,236,190,394,166,12);
/* le pan de jour : de la brèche au sol */const JR=[[596,20],[748,20],[968,404],[588,404]],JS=[[600,392],[962,392],[1040,545],[520,545]],BR=[[560,-12],[588,20],[606,34],[640,30],[664,46],[700,40],[722,50],[748,34],[770,24],[790,-12]];
function fond(c){c.fillStyle='#08090f';c.fillRect(-AI,0,1300,H);
  /* ---- nef : quatre travées noyées dans le jour ---- */
  {const N=5,e=NEF.map(p=>D.rec(V,p,.26));poly(c,e,'#e9ebe6');for(let i=0;i<7;i++){c.fillStyle=T('pierre',.62+.05*i);c.fillRect(290,341-i*4.4,42-i*2,3.4);c.fillStyle=T('pierre',.36+.07*i);c.fillRect(290,344.2-i*4.4,42-i*2,1.2)}
    for(let j=N-1;j>=0;j--){const a=Math.pow(.76,j),b=Math.pow(.76,j+1),Q=NEF.map(p=>D.rec(V,p,a)),z=.1+.13*j;D.voute(c,V,Q,b/a,2,(u,v)=>z+(u<.3?.16:u>.7?.02:.05)+.12*v,11+j);
      const y0=V[1]+(394-V[1])*b,y1=V[1]+(394-V[1])*a,xl=Q[0][0],xr=Q[Q.length-1][0],bl=D.rec(V,NEF[0],b)[0],br=D.rec(V,NEF[NEF.length-1],b)[0];poly(c,[[bl,y0],[br,y0],[xr,y1],[xl,y1]],T('pierre',.24+.12*j));
      /* le jour couché au milieu de l'allée */poly(c,[[lp(bl,br,.36),y0],[lp(bl,br,.74),y0],[lp(xl,xr,.72),y1],[lp(xl,xr,.26),y1]],T('pierre',.5+.11*j));depot(c,xl,lp(xl,xr,.2),y1,7*a,j+3);depot(c,lp(xl,xr,.8),xr,y1,6*a,j+9);
      const I=NEF.map(p=>D.rec([262,300],p,.9)).map(p=>D.rec(V,p,a)),mi=I.map((p,i)=>[(p[0]+Q[i][0])/2,(p[1]+Q[i][1])/2]);c.lineJoin='round';brise(c,mi,T('pierre',.0+.09*j),Math.max(2,15*a));brise(c,mi.map(p=>[p[0]+1,p[1]]),T('pierre',.17+.13*j),Math.max(1.4,11*a));brise(c,I,T('pierre',.6+.09*j,.95),Math.max(.8,2.1*a));
      D.brume(c,V[0]-8,V[1]-26,70*a+22,84*a+16,.13,'226,230,228')}}
  /* ---- alcôve ---- */
  {const k=.72;c.save();c.beginPath();ALC.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.clip();
    const mf=q=>K4.rangs(c,null,[430,20,420,380],31,66,q,31,{r:'pc5',bruit:.09,touche:.06,joint:.0});
    mf((x,y)=>.13+.1*Math.max(0,1-Math.hypot((x-700)/260,(y-230)/240)));
    D.voute(c,V,ALC,k,3,(u,v)=>u<.3?.05:u<.62?.07+.08*v:.2+.3*(1-Math.abs(u-.82)*2.6)+.06*v,41);
    /* pénombre, puis plein jour, découpés dans les mêmes pierres */
    D.eclat(c,[[570,20],[772,20],[852,120],[850,404],[556,404]],()=>mf((x,y)=>.45-.08*(y/400)));D.eclat(c,[[596,20],[752,20],[850,170],[850,404],[584,404]],()=>mf((x,y)=>.9-.34*Math.pow(y/400,1.3)-.12*Math.abs(x-690)/160));
    /* coulures sombres et salpêtre */B(c,null,[600,60,230,240],26,T('pierre',.1,.22),5,1.57,70,5);B(c,null,[600,60,230,240],22,T('cendre',.98,.3),6,1.57,54,4);
    /* platine de fer géante, quatre boulons */{c.fillStyle='rgba(6,7,12,.5)';c.fill(new Path2D('M574 100L642 90L652 156L580 168Z'));piece(c,'M566 92L632 84L640 146L572 156Z',[566,84,74,72],.34,{r:'fer',w:5});for(const [x,y] of [[576,100],[624,95],[630,138],[581,146]]){c.fillStyle=T('fer',.0);c.beginPath();c.arc(x+1,y+1.5,5.8,0,TAU);c.fill();c.fillStyle=T('fer',.72);c.beginPath();c.arc(x,y,4.4,0,TAU);c.fill();c.fillStyle=T('fer',1);c.fillRect(x-2.4,y-2.6,2.4,2.4)}for(const [w,v] of [[16,.0],[11,.42],[2.6,.95]]){c.strokeStyle=T('fer',v);c.lineWidth=w;c.beginPath();c.ellipse(603,124,17,15,0,0,TAU);c.stroke()}}
    c.restore()}
  /* ---- mur de face, presque noir ---- */
  const vf=(x,y)=>.085+.13*Math.pow(Math.max(0,1-Math.hypot((x-262)/200,(y-300)/220)),1.4)+.1*Math.pow(Math.max(0,1-Math.hypot((x-980)/200,(y-300)/220)),1.2)+.02*(y>330);
  D.mur(c,[-AI,-10,1300,406],[NEF,ALC],33,74,vf,21,{});
  /* crépi tombé : grandes plaques plus claires, bords francs */for(const P of [[[92,150],[150,140],[176,176],[158,232],[112,244],[84,206]],[[494,250],[512,246],[516,330],[500,372],[486,330]],[[1000,120],[1070,110],[1110,160],[1080,230],[1016,212]]]){c.save();c.globalAlpha=.8;poly(c,P,T('pierre',.23));c.restore();brise(c,[P[0],P[1],P[2]],T('pierre',.44,.8),1.4);brise(c,P.slice(3),T('pierre',.02,.9),2.4)}
  D.claveaux(c,NEF,24,p=>.2+.26*cl((p[0]-230)/130),51);D.claveaux(c,ALC,34,p=>.16+.4*cl((p[0]-700)/240),52);
  /* voûte : voûtains noirs, nervures qui partent des piliers */
  c.fillStyle='rgba(5,6,11,.62)';c.fill(new Path2D(`M${-AI} -10H1130V96Q1070 20 1010 96Q960 -20 752 -14Q500 -16 443 92Q380 -10 262 -10Q120 -8 66 92Q10 0 ${-AI} 60Z`));
  for(const [P,k] of [[[[443,96],[400,8],[262,-16]],.42],[[[66,96],[110,4],[262,-16]],.2],[[[66,96],[30,20],[-100,-10]],.12],[[[443,96],[474,-6],[600,-22]],.7],[[[1012,96],[980,-6],[880,-22]],.5],[[[1012,96],[1050,20],[1140,-4]],.2]])D.nervure(c,P,15,k);
  /* la brèche : ciel gris, tranches de pierre cassée, moellons qui pendent */
  {const e=BR.map(([x,y])=>[x-7,y+15]);poly(c,e,T('pierre',.03));poly(c,BR.map(([x,y])=>[x+3,y+9]),T('pierre',.78));for(let i=1;i<BR.length-1;i++)brise(c,[BR[i],[BR[i][0]+3,BR[i][1]+9]],T('pierre',.1),1.6);poly(c,BR,'#dfe3e0');c.save();c.beginPath();BR.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.clip();poly(c,[[560,-12],[800,-12],[800,14],[700,24],[640,12],[560,20]],'#f7f7f1');c.restore();brise(c,BR.slice(1,-1).map(([x,y])=>[x+3,y+9]),T('pierre',1),1.6);brise(c,e.slice(1,-1),T('pierre',.42,.8),1.4);for(const [x,y,w,h,a] of [[572,16,34,20,.12],[606,36,30,17,-.1],[634,42,26,15,.1],[668,52,34,19,-.05],[704,55,26,16,.14],[738,46,34,18,-.2],[768,28,30,19,-.12]]){c.save();c.translate(x,y);c.rotate(a);poly(c,[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]],T('pierre',.05));poly(c,[[-w/2+1,-h/2],[w/2-1,-h/2],[w/2-2,h/2-2.5],[-w/2+2,h/2-2.5]],T('pierre',x<660?.62:.44));poly(c,[[-w/2+1,-h/2],[-w/2+6,-h/2],[-w/2+7,h/2-2.5],[-w/2+2,h/2-2.5]],T('pierre',x<660?.95:.7));poly(c,[[-w/2+2,h/2-5],[w/2-2,h/2-5],[w/2-2,h/2-2.5],[-w/2+2,h/2-2.5]],T('pierre',.18));c.restore()}
    for(const [a,b,y,n] of [[591,622,28,6],[652,686,43,4],[692,718,47,5],[722,756,37,7]])depot(c,a,b,y,6,n)}
  /* piliers ronds */D.pilier(c,66,400,306,21,{sd:1,k:.34,v:.1});D.pilier(c,-104,406,312,24,{sd:1,k:.16,v:.07});D.pilier(c,1012,402,308,25,{sd:-1,k:.72,v:.1});
  D.pilier(c,443,404,312,30,{sd:1,k:.66,v:.13});
  /* traits gravés par centaines : à hauteur d'homme, et bien plus haut */{const x=440,r=rn(77),tr=(y,h,n,m)=>{for(let j=0;j<n;j++)for(let i=0;i<m;i++){const X=x-20+i*4.7+(i>3?1.6:0),Y=y+j*(h+3.6);if(r()<.05)continue;c.strokeStyle=T('pierre',.0,.9);c.lineWidth=1.7;c.beginPath();c.moveTo(X,Y);c.lineTo(X+(r()-.5)*1.5,Y+h*(.8+r()*.3));c.stroke();c.strokeStyle=T('cendre',.95,.8);c.lineWidth=.8;c.beginPath();c.moveTo(X+1.2,Y);c.lineTo(X+1.2,Y+h*.9);c.stroke();if(i===3||i===7){c.strokeStyle=T('cendre',.95,.8);c.lineWidth=1;c.beginPath();c.moveTo(X-14.5,Y+h*.85);c.lineTo(X+1.5,Y+h*.15);c.stroke()}}};tr(152,12,4,9);tr(286,7,7,9)}
  D.banniere(c,-20,112,58,168,.16,7);D.banniere(c,1078,120,54,160,.24,8);
  /* ---- sol : dalles sombres, un pan de jour couché dessus ---- */
  const so=q=>D.dalles(c,V,394,q,15,{w:112});so((x,y)=>.15+.03*Math.sin(x*.01)-.05*((y-394)/150));
  D.eclat(c,[[556,392],[1000,392],[1096,545],[452,545]],()=>so(()=>.34));D.eclat(c,JS,()=>so((x,y)=>.66-.12*((y-394)/150)));
  D.eclat(c,[[250,392],[322,392],[330,470],[196,470]],()=>so((x,y)=>.5-.34*((y-394)/76)));
  D.congere(c,-AI-20,56,408,26,.34,21,1);D.congere(c,86,166,402,12,.36,23,1);D.congere(c,356,520,412,20,.5,22,1);
  D.bloc(c,120,418,34,15,.2,.05);D.bloc(c,398,430,44,20,.3,-.08);D.bloc(c,364,436,20,11,.26,.2);
  /* le sentier des soirs : les dalles nettes, de la nef au tabouret */{c.save();c.globalAlpha=.5;for(let i=0;i<11;i++){const u=i/10,x=lp(300,650,u),y=lp(408,446,Math.sqrt(u))+(i%2?4:-3);c.fillStyle=T('cendre',.12);c.beginPath();c.ellipse(x,y,8.5,2.7,-.08,0,TAU);c.fill();c.fillStyle=T('cendre',.86,.7);c.beginPath();c.ellipse(x-1,y+2.7,7,.9,-.08,0,TAU);c.fill()}c.restore()}
  c.fillStyle=lg(c,0,470,0,545,[[0,'rgba(6,7,12,0)'],[1,'rgba(6,7,12,.6)']]);c.fillRect(-AI,470,1300,80);c.fillStyle=lg(c,-AI,0,70,0,[[0,'rgba(5,6,11,.7)'],[1,'rgba(5,6,11,0)']]);c.fillRect(-AI,0,260,H)}
/* devant le géant : la dune qui l'ensevelit, le tabouret, le bracelet */
/* vide 1 : sans la grande main ; part 1 : la dune seule, 2 : le reste (la dune s'écroule quand il se lève) */
function devant(c,vide,part){if(part!==2){D.dune(c,[[556,410],[606,400],[656,380],[708,354],[762,340],[812,336],[866,334],[930,326],[990,332],[1050,358],[1150,386]],430,.68,33);
  /* le jour s'arrête net sur la dune */c.save();c.globalCompositeOperation='source-atop';poly(c,[[968,300],[1140,300],[1140,545],[1016,545]],'rgba(14,18,30,.62)');poly(c,[[540,300],[588,404],[540,440]],'rgba(14,18,30,.5)');c.restore()}if(part===1)return;
  D.congere(c,520,700,436,15,.7,34,1);D.congere(c,850,1150,440,22,.5,36,-1);for(const [x,y,w,h,v,a] of [[596,428,46,24,.5,-.12],[560,436,24,13,.4,.2],[902,440,52,26,.56,.1],[944,446,26,14,.5,-.2]])D.bloc(c,x,y,w,h,v,a);D.congere(c,880,980,449,9,.72,39,1);
  /* grande main de fer qui dépasse */
  if(vide!==1){c.save();c.translate(806,414);c.scale(.98,.98);DZ.mainLibre(c,-8,0,Math.PI+.2,-1,.56,{f:.5,e:.8});DZ.poignet(c,0,0,Math.PI+.16,.5);c.restore()}D.congere(c,792,900,436,42,.7,51,1);
  /* tabouret usé, tourné vers la chaîne */{const x=676,y=452;c.fillStyle='rgba(6,7,12,.6)';c.beginPath();c.ellipse(x+14,y+3,40,5.5,0,0,TAU);c.fill();for(const [a,b,v] of [[-15,-21,.3],[15,22,.2],[2,3,.4]]){poly(c,[[x+a-3,y-32],[x+a+3,y-32],[x+b+3,y+(a===2?5:0)],[x+b-3,y+(a===2?5:0)]],T('cuir',v));poly(c,[[x+a-3,y-32],[x+a-1,y-32],[x+b-1,y+(a===2?5:0)],[x+b-3,y+(a===2?5:0)]],T('cuir',v+.45))}ligne(c,[[x-18,y-12],[x+19,y-11]],T('cuir',.1),3.8);c.fillStyle=T('cuir',.08);c.beginPath();c.ellipse(x,y-31,26,8,0,0,TAU);c.fill();c.fillStyle=T('cuir',.6);c.beginPath();c.ellipse(x,y-35,26,7.4,0,0,TAU);c.fill();c.fillStyle=T('cuir',.92);c.beginPath();c.ellipse(x-2,y-35.8,21,5.2,0,0,TAU);c.fill();c.fillStyle=T('cuir',.55);c.beginPath();c.ellipse(x+2,y-34.6,13,3,0,0,TAU);c.fill()}
  /* bracelet à taille d'homme, ouvert, avec son bout de chaîne */{const x=742,y=462;c.fillStyle='rgba(6,7,12,.45)';c.beginPath();c.ellipse(x+10,y+5,30,4,0,0,TAU);c.fill();for(const [w,v] of [[8,.0],[5.2,.45],[1.5,1]]){c.strokeStyle=T('fer',v);c.lineWidth=w;c.beginPath();c.ellipse(x,y,14,7,-.1,.5,TAU-.2);c.stroke()}chaine(c,[[x+13,y+2],[x+22,y+6],[x+32,y+3],[x+42,y+7]],4.8,7,.5)}}
/* fermoir géant, ouvert : deux mâchoires ; dessus, une petite main et une immense, dans la cendre */
const fermoir=()=>DZ.cale(200,180,100,24,c=>{const R=43,Y=56,arc=(a0,a1)=>{for(const [w,v,d] of [[38,.0,0],[32,.27,0],[20,.36,1.5],[2.4,.62,-13.2],[2.6,1,15]]){c.strokeStyle=T('fer',v);c.lineWidth=w;c.lineCap='butt';c.beginPath();c.arc(0,Y,R+d,a0,a1);c.stroke()}};
  const G=[-5,0,.24,PI*.54,PI*1.42],Z=[7,0,-.34,-PI*.42,PI*.42],dans=(q,f)=>{c.save();c.translate(q[0],q[1]);c.rotate(q[2]);f();c.restore()};
  for(const q of [G,Z])dans(q,()=>{arc(q[3],q[4]);/* bout de mâchoire : tranche, œil du verrou */const a=q===G?q[3]:q[4];c.save();c.translate(Math.cos(a)*R,Y+Math.sin(a)*R);c.rotate(a);poly(c,[[-17,-5],[17,-5],[19,5],[-15,5]],T('fer',.06));poly(c,[[-15,-4],[16,-4],[17,2],[-14,2]],T('fer',.62));c.fillStyle=T('fer',.02);c.beginPath();c.arc(1,-1,4,0,TAU);c.fill();c.restore()});
  piece(c,'M-17 -6L17 -6L21 21L-21 21Z',[-21,-6,42,27],.5,{r:'fer',w:3});c.fillStyle=T('fer',.03);c.beginPath();c.arc(0,8,6,0,TAU);c.fill();c.fillStyle=T('fer',.8);c.beginPath();c.arc(-.7,7,4,0,TAU);c.fill();
  /* les traces : la cendre est restée dans le grain du fer là où des mains ont serré. L'immense empoigne toute la mâchoire de gauche : quatre doigts en travers, le pouce plus bas. La petite tient entière sur celle de droite */
  const r=rn(77),pr=(q,f,trous,al)=>{const L=LB.cacheLayer(200,180,x=>{x.translate(100,24);x.save();x.translate(q[0],q[1]);x.rotate(q[2]);x.beginPath();x.arc(0,Y,R+16.5,0,TAU);x.arc(0,Y,R-16,0,TAU,true);x.clip();f(x);x.restore();x.globalCompositeOperation='destination-out';for(const [X,V,D,n] of trous)for(let i=0;i<n;i++){const a=r()*TAU,d=D*Math.sqrt(r()),w=.4+1.1*r()*r();x.globalAlpha=.3+.5*r();x.beginPath();x.ellipse(X+Math.cos(a)*d,V+Math.sin(a)*d,w*(1+r()),w*.7,r()*3,0,TAU);x.fill()}},{k:3});c.save();c.globalAlpha=al;c.drawImage(L,-100,-24,200,180);c.restore()};
  const K=T('cendre',.9),polar=(a,d)=>[Math.cos(a)*d,Y+Math.sin(a)*d];
  pr(G,x=>{x.fillStyle=K;/* doigts pleins, larges au dos du fer, en pointe d'ongle au bord intérieur ; les plis ne sont que des fentes */
    const doigt=(a,w,d0,d1,pl)=>{x.save();const [X,V]=polar(a,R);x.translate(X,V);x.rotate(a+PI);x.beginPath();x.moveTo(-d0,-w*.46);x.quadraticCurveTo(-4,-w*.6,1,-w*.45);x.quadraticCurveTo(d1*.5,-w*.5,d1-4,-w*.38);x.quadraticCurveTo(d1+1.2,-w*.3,d1+1.2,0);x.quadraticCurveTo(d1+1.2,w*.3,d1-4,w*.38);x.quadraticCurveTo(d1*.5,w*.5,1,w*.45);x.quadraticCurveTo(-4,w*.6,-d0,w*.46);x.closePath();x.fill();x.globalCompositeOperation='destination-out';for(const u of pl){x.lineWidth=1.1;x.beginPath();x.moveTo(u,-w*.7);x.quadraticCurveTo(u+1.6,0,u,w*.7);x.stroke()}x.restore()};
    [[.862,9,18,7.5,[-4]],[.957,10,18,14,[1]],[1.053,9.6,18,12,[0]],[1.141,7.8,18,4.5,[-5]]].forEach(q=>doigt(PI*q[0],q[1],q[2],q[3],q[4]));doigt(PI*.71,11.5,18,2,[-7])},[[-46,52,34,210]],.62);
  pr(Z,x=>{const [X,V]=polar(.12,R+.5);x.translate(X,V);x.rotate(.46);x.scale(1.75,1.75);x.fillStyle=K;/* paume, talon, quatre doigts écartés, pouce */x.beginPath();x.moveTo(-3.6,-1.6);x.quadraticCurveTo(0,-3,3.4,-1.5);x.quadraticCurveTo(4,2,2.6,5);x.quadraticCurveTo(0,6.2,-2.6,4.8);x.quadraticCurveTo(-4.2,2,-3.6,-1.6);x.fill();
    for(let k=0;k<4;k++){const a=(k-1.5)*.17,l=[4.4,5.4,5.1,3.9][k];x.save();x.translate(-2.9+k*1.95,-2.7+Math.abs(k-1.4)*.35);x.rotate(a);x.beginPath();x.ellipse(0,-l*.28,.86,l*.27,0,0,TAU);x.ellipse(0,-l*.82,.8,l*.23,0,0,TAU);x.fill();x.restore()}x.save();x.translate(4.6,.6);x.rotate(.85);x.beginPath();x.ellipse(0,-1.4,.98,2.7,0,0,TAU);x.fill();x.restore()},[[47,50,18,34]],.8);
  /* le bord du fer reprend sa lumière par-dessus */const re=(q,a0,a1)=>dans(q,()=>{c.strokeStyle=T('fer',1,.6);c.lineWidth=1.8;c.beginPath();c.arc(0,Y,R+15.6,a0,a1);c.stroke()});re(G,PI*.62,PI*1.2);re(Z,-.1,.5)},3);
function avant(c){/* avant-plan : pilier rompu à gauche, maillons géants à droite, à contre-jour */
  D.masse(c,[[-AI,0],[-120,0],[-112,140],[-124,300],[-104,540],[-AI,540]],.0);brise(c,[[-120,0],[-112,140],[-124,300],[-104,540]],T('pierre',.4,.8),2);
  D.talus(c,-AI-60,150,46,61);D.bloc(c,-34,530,90,44,.1,-.1);nappe(c,[[-76,480],[-34,470],[10,476]],9,8);D.talus(c,770,W+AI+80,46,62);for(let i=0;i<8;i++){const x=842+i*34,y=520-Math.sin(i*1.1)*9;c.save();c.translate(x,y);c.rotate((i%2?.12:-.16));for(const [w,v] of [[14,.0],[9.5,.16],[2.2,.72]]){c.strokeStyle=T('fer',v);c.lineWidth=w;c.beginPath();c.ellipse(0,w<3?-2.4:0,24,i%2?6:13,0,0,TAU);c.stroke()}c.restore()}depot(c,830,1100,546,20,63)}
function init(){F=D.cuire(fond);M=D.cuire(devant);A=D.cuire(avant,1);S1.fer=fermoir();CH=D.chaud([F],222,392,250,.95)}
/* le géant dort debout dans la cendre : respire, et parfois entrouvre les yeux */
function geant(c,t,o){c.save();c.beginPath();c.rect(480,0,660,392);c.clip();DZ.draw(c,GP[0]+18,GP[1]+146,t*.62,{s:.86,dort:1,oeil:o&&o.oeil});c.restore()}
/* o (phase I en combat) : chaine 0 sans la chaîne du mur, geant (c) à la place du dormeur, oeil 0 à 1, main 0 sans la main qui dépasse */
function arriere(c,t,perso,o){o=o||{};D.poser(c,F);if(perso)CH(c,t);
  /* la grande chaîne, ouverte */if(o.chaine!==0){const w=Math.sin(t*.62)*7,L=[[603,132],[603+w*.2,150],[602+w*.5,168],[600+w*.7,184]];chaine(c,L,13.5,4,.5);c.save();c.translate(600+w*.7,188);c.rotate(-w*.012);DZ.pose(c,S1.fer);c.restore()}
  /* la barre arrachée au mur, plantée dans la dune */if(o.barre!==0){c.save();c.translate(972,392);c.rotate(.2);c.scale(.86,.86);DZ.barre(c);c.restore()}
  if(o.geant)o.geant(c);else if(perso)geant(c,t,o);
  D.rai(c,[[600,30],[748,30],[1000,440],[548,440]],.42,t,7,7);D.rai(c,[[296,296],[340,296],[410,452],[205,452]],.2,t,3,9);
  /* la cendre tombe par la brèche */D.cendres(c,t,{n:110,b:[596,30,300,370],z:2.6,vy:42,vx:16,v:1,a:.9,seed:5});D.coulee(c,712,56,284,t,0,3.2);D.coulee(c,744,44,292,t,1.6,1.8);D.coulee(c,648,40,330,t,3.1,1.3);
  c.save();c.translate(0,perso?Math.sin(t*.71)*-1.6:0);if(o.main===0&&!M2)M2=D.cuire(c=>devant(c,1));if(o.dune==null)D.poser(c,o.main===0?M2:M);else{/* la dune s'affaisse et s'étale */if(!M3)M3=[1,2].map(p=>D.cuire(c=>devant(c,1,p)));const k=o.dune;c.save();c.translate(800,438);c.scale(1+.1*(1-k),k);c.translate(-800,-438);D.poser(c,M3[0]);c.restore();D.poser(c,M3[1])}c.restore();
  /* la dune glisse quand il respire */for(let i=0;i<4;i++){const u=((t*.16+i*.27)%1),X=[706,778,930,1010][i],Y=[362,344,334,346][i];c.fillStyle=T('cendre',.95,.85*Math.sin(Math.PI*u));for(let j=0;j<8;j++)c.fillRect(X-u*(30+j*5)+Math.sin(j*7)*6,Y+u*u*(44+j*5)+j,2.4,1.5)}
  D.coulee(c,470,98,290,t,2,1);D.coulee(c,94,98,290,t,4,.8);D.bancs(c,t,410,.12,4,5)}
function devantLive(c,t){D.cendres(c,t,{n:46,z:2.4,vy:17,vx:5,v:.9,a:.75,seed:8});D.poser(c,A);D.cendres(c,t*1.3,{n:12,z:5,vy:30,vx:9,v:.5,a:.55,seed:12})}
return{init,arriere,avant:devantLive,GP,cuit:f=>D.cuire(f)}})();
