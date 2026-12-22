/* Phase I, sous la tour. À gauche une nef qui file vers l'escalier ; à droite l'alcôve du géant, éclairée par un puits de jour d'où tombe la cendre.
   Indices : la chaîne ouverte et ses deux empreintes, le bracelet d'homme, le tabouret usé, les traits gravés à deux hauteurs. */
const S1=(()=>{const {T,TAU,cl,lp,rn,lg,poly,B,lisse,ligne,brise,depot,piece,chaine}=K5,D=D5,{W,H,GY,AI}=D,V=[322,322];let F=null,A=null,M=null,GP=[800,404];
const NEF=D.ogive(262,104,216,394,112),ALC=D.ogive(752,232,176,394,150,12);
function fond(c){c.fillStyle='#0e0f15';c.fillRect(-AI,0,1300,H);
  /* ---- nef : quatre travées, de plus en plus noyées dans le jour gris ---- */
  {let k=1,P=NEF;const N=5;const e=NEF.map(p=>D.rec(V,p,.26));poly(c,e,'#b4b9bc');D.brume(c,V[0]-14,V[1]-20,70,70,.8,'238,241,243');
    /* premières marches au fond */for(let i=0;i<7;i++){c.fillStyle=T('pierre',.74+.03*i);c.fillRect(288,341-i*4.4,46-i*2,3.4);c.fillStyle=T('pierre',.5+.05*i);c.fillRect(288,344.2-i*4.4,46-i*2,1.2)}
    for(let j=N-1;j>=0;j--){const a=Math.pow(.76,j),b=Math.pow(.76,j+1),Q=NEF.map(p=>D.rec(V,p,a)),z=.16+.1*j;D.voute(c,V,Q,b/a,2,(u,v)=>z+.16*Math.sin(Math.PI*u)*0+(u<.3?.24:u>.7?.02:.1)+.1*v,11+j);
      /* sol de la travée */const y0=V[1]+(394-V[1])*b,y1=V[1]+(394-V[1])*a,xl=Q[0][0],xr=Q[Q.length-1][0];poly(c,[[D.rec(V,NEF[0],b)[0],y0],[D.rec(V,NEF[NEF.length-1],b)[0],y0],[xr,y1],[xl,y1]],T('pierre',.34+.1*j));
      /* nervure */const I=NEF.map(p=>D.rec([262,300],p,.9)).map(p=>D.rec(V,p,a));c.lineJoin='round';brise(c,I.map((p,i)=>[(p[0]+Q[i][0])/2,(p[1]+Q[i][1])/2]),T('pierre',.05+.09*j),Math.max(2,15*a));brise(c,I.map((p,i)=>[(p[0]+Q[i][0])/2+1,(p[1]+Q[i][1])/2]),T('pierre',.3+.12*j),Math.max(1.4,11*a));brise(c,I,T('pierre',.62+.08*j,.85),Math.max(.8,1.8*a));
      D.brume(c,V[0]-10,V[1]-30,110*a+30,120*a+20,.13,'214,219,222')}}
  /* ---- alcôve ---- */
  {const k=.7,Q=ALC.map(p=>D.rec(V,p,k));c.save();c.beginPath();ALC.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.clip();
    /* mur du fond : le jour tombe d'en haut, à droite */const vb=(x,y)=>{const d=Math.hypot((x-690)/210,(y-150)/250);return .36+.52*Math.pow(Math.max(0,1-d*.62),1.2)};K4.rangs(c,null,[430,20,420,370],25,52,vb,31,{r:'pc5',bruit:.1,touche:.1});
    D.voute(c,V,ALC,k,3,(u,v)=>u<.28?.12:u<.62?.14+.2*v+.2*u:.38+.28*(1-Math.abs(u-.8)*2.2)+.08*v,41);
    /* puits de jour dans la voûte */{const x=664,y=46;c.save();c.translate(x,y);c.scale(1,.36);c.fillStyle=T('pierre',.05);c.beginPath();c.arc(0,0,62,0,TAU);c.fill();c.fillStyle='#d9dee0';c.beginPath();c.arc(0,6,52,0,TAU);c.fill();c.fillStyle='#f4f6f6';c.beginPath();c.arc(6,14,38,0,TAU);c.fill();c.restore();for(const d of [-26,0,26]){c.fillStyle=T('fer',.1);c.fillRect(x+d-3,y-17,6,38);c.fillStyle=T('fer',.7);c.fillRect(x+d-3,y-17,1.4,38)}c.strokeStyle=T('pierre',.95);c.lineWidth=2;c.beginPath();c.ellipse(x,y,61,21,0,.15,Math.PI-.15);c.stroke()}
    /* platine de fer géante, quatre boulons */{piece(c,'M566 92L632 84L640 146L572 156Z',[566,84,74,72],.36,{r:'fer',w:4});for(const [x,y] of [[576,100],[624,95],[630,138],[581,146]]){c.fillStyle=T('fer',.03);c.beginPath();c.arc(x+1,y+1.5,5.5,0,TAU);c.fill();c.fillStyle=T('fer',.72);c.beginPath();c.arc(x,y,4.2,0,TAU);c.fill();c.fillStyle=T('fer',.98);c.fillRect(x-2.4,y-2.6,2.2,2.2)}for(const [w,v] of [[15,.03],[10,.42],[2.4,.9]]){c.strokeStyle=T('fer',v);c.lineWidth=w;c.beginPath();c.ellipse(603,124,17,15,0,0,TAU);c.stroke()}
      /* coulures sombres sous la platine */B(c,null,[570,156,66,110],16,T('pierre',.04,.3),5,1.57,60,4)}
    c.restore()}
  /* ---- mur de face ---- */
  const vf=(x,y)=>{const n=Math.max(0,1-Math.hypot((x-262)/210,(y-300)/210)),a=Math.max(0,1-Math.hypot((x-752)/330,(y-200)/280));return .2+.17*n+.19*a-(y<70?.05:0)};
  D.mur(c,[-AI,-10,1300,406],[NEF,ALC],38,84,vf,21,{});
  D.claveaux(c,NEF,24,p=>.3+.2*(p[0]>262?1:0)+.05,51);D.claveaux(c,ALC,32,p=>.3+.26*cl((p[0]-640)/300)-.06*(p[1]<120),52);
  /* pilier engagé entre les deux baies : trois pans, chapiteau, socle */
  {const x=443,pv=(a,b,v)=>D.pan(c,[[a,118],[b,118],[b,380],[a,380]],1.4,9,()=>v,61+a|0,{an:1.4,bruit:.07});c.fillStyle='rgba(4,4,8,.45)';c.fillRect(x+36,90,18,304);pv(x-40,x-20,.24);pv(x-20,x+20,.42);pv(x+20,x+38,.6);
    piece(c,`M${x-56} 88L${x+56} 88L${x+42} 122L${x-43} 122Z`,[x-56,88,112,34],.44,{r:'pierre',w:5});piece(c,`M${x-62} 72L${x+62} 72L${x+56} 90L${x-56} 90Z`,[x-62,72,124,18],.58,{r:'pierre',w:3});piece(c,`M${x-46} 372L${x+44} 372L${x+58} 402L${x-60} 402Z`,[x-60,372,118,30],.46,{r:'pierre',w:5});depot(c,x-66,x+62,73,9,8);depot(c,x-74,x+70,404,9,9);
    /* traits gravés par centaines : à hauteur d'homme, et bien plus haut */const r=rn(77),tr=(y,h,n,l)=>{for(let j=0;j<n;j++)for(let i=0;i<8;i++){const X=x-17+i*4.5+(i>3?1.4:0),Y=y+j*(h+3.4);if(r()<.05)continue;c.strokeStyle=T('pierre',.05,.9);c.lineWidth=1.5;c.beginPath();c.moveTo(X,Y);c.lineTo(X+(r()-.5)*1.5,Y+h*(.8+r()*.3));c.stroke();c.strokeStyle=T('cendre',.95,.7);c.lineWidth=.7;c.beginPath();c.moveTo(X+1.1,Y);c.lineTo(X+1.1,Y+h*.9);c.stroke();if(i===3||i===7){c.strokeStyle=T('cendre',.95,.7);c.lineWidth=.9;c.beginPath();c.moveTo(X-14.5,Y+h*.85);c.lineTo(X+1.5,Y+h*.15);c.stroke()}}};tr(140,11,4);tr(280,7,8)}
  /* murs des ailes : une torchère vide, une niche */
  for(const [x,s] of [[60,1],[-86,1],[1062,-1]]){D.pan(c,[[x-20,120],[x+20,120],[x+20,384],[x-20,384]],1.3,9,u=>.2+(s>0?.16*u:.2*(1-u)),70+x,{an:1.4});piece(c,`M${x-32} 100L${x+32} 100L${x+22} 124L${x-22} 124Z`,[x-32,100,64,24],.36,{r:'pierre',w:4});piece(c,`M${x-22} 374L${x+22} 374L${x+34} 400L${x-34} 400Z`,[x-34,374,68,26],.34,{r:'pierre',w:4});depot(c,x-36,x+36,101,7,x)}
  c.fillStyle=lg(c,0,-10,0,150,[[0,'rgba(6,6,10,.72)'],[1,'rgba(6,6,10,0)']]);c.fillRect(-AI,-10,1300,170);
  /* ---- sol ---- */
  D.dalles(c,V,394,(x,y)=>.27+.44*Math.max(0,1-Math.hypot((x-670)/360,(y-440)/120))+.22*Math.max(0,1-Math.hypot((x-285)/170,(y-410)/90)),15,{});
  D.brume(c,690,432,330,48,.42,'222,227,230');D.brume(c,790,250,220,200,.42,'214,219,223');D.brume(c,280,404,130,16,.2);
  depot(c,-AI,40,402,15,21);depot(c,360,520,408,9,22)}
/* devant le géant : la dune qui l'ensevelit, le tabouret, le bracelet */
function devant(c){D.dune(c,[[560,408],[612,398],[660,380],[712,356],[764,342],[812,338],[866,336],[930,330],[990,338],[1050,366],[1140,388]],426,.62,33);depot(c,540,720,431,9,34);depot(c,690,900,436,11,35);depot(c,860,1130,433,12,36);
  /* grande main de fer qui dépasse */
  c.save();c.translate(800,402);c.scale(.95,.95);DZ.griffe(c,0,0,-.18,.46,.35,0,0);c.restore();K5.nappe(c,[[790,400],[812,388],[842,390],[872,404]],9,5);
  /* tabouret usé, tourné vers la chaîne */{const x=676,y=452;c.fillStyle='rgba(5,5,9,.45)';c.beginPath();c.ellipse(x+6,y+2,34,5,0,0,TAU);c.fill();for(const [a,b,v] of [[-15,-21,.3],[15,22,.2],[2,3,.4]]){poly(c,[[x+a-3,y-32],[x+a+3,y-32],[x+b+3,y+(a===2?5:0)],[x+b-3,y+(a===2?5:0)]],T('cuir',v));poly(c,[[x+a-3,y-32],[x+a-1,y-32],[x+b-1,y+(a===2?5:0)],[x+b-3,y+(a===2?5:0)]],T('cuir',v+.3))}ligne(c,[[x-18,y-12],[x+19,y-11]],T('cuir',.16),3.4);c.fillStyle=T('cuir',.14);c.beginPath();c.ellipse(x,y-32,25,7.5,0,0,TAU);c.fill();c.fillStyle=T('cuir',.55);c.beginPath();c.ellipse(x,y-35,25,7,0,0,TAU);c.fill();c.fillStyle=T('cuir',.76);c.beginPath();c.ellipse(x-2,y-35.6,20,5,0,0,TAU);c.fill();c.fillStyle=T('cuir',.46);c.beginPath();c.ellipse(x+2,y-34.6,13,3,0,0,TAU);c.fill()}
  /* bracelet à taille d'homme, ouvert, avec son bout de chaîne */{const x=742,y=462;for(const [w,v] of [[7,.03],[4.6,.5],[1.3,.95]]){c.strokeStyle=T('fer',v);c.lineWidth=w;c.beginPath();c.ellipse(x,y,13,6.5,-.1,.5,TAU-.2);c.stroke()}chaine(c,[[x+13,y+2],[x+22,y+6],[x+32,y+3],[x+42,y+7]],4.4,7,.5)}}
/* fermoir géant, ouvert : deux mâchoires ; dessus, une petite main et une immense, dans la cendre */
const fermoir=()=>DZ.cale(170,140,85,24,c=>{const arc=(a0,a1,dx)=>{for(const [w,v] of [[24,.03],[19,.34],[7,.56],[2,.95]]){c.strokeStyle=T('fer',v);c.lineWidth=w;c.lineCap='butt';c.beginPath();c.arc(dx-(w<8?(w<3?8:4):0)*0,48,34+(w<8?(w<3?8.4:3):0),a0,a1);c.stroke()}};
  c.save();c.translate(-4,0);c.rotate(.24);arc(Math.PI*.52,Math.PI*1.42,0);c.restore();c.save();c.translate(6,0);c.rotate(-.34);arc(-Math.PI*.42,Math.PI*.44,0);c.restore();
  piece(c,'M-14 -4L14 -4L17 18L-17 18Z',[-17,-4,34,22],.5,{r:'fer',w:3});c.fillStyle=T('fer',.03);c.beginPath();c.arc(0,7,5,0,TAU);c.fill();c.fillStyle=T('fer',.8);c.beginPath();c.arc(-.6,6.2,3.4,0,TAU);c.fill();
  /* empreintes */const m=(x,y,s,a,col)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);c.fillStyle=col;c.beginPath();c.ellipse(0,0,3.6,4.2,0,0,TAU);c.fill();for(let i=0;i<4;i++){c.beginPath();c.ellipse(-3.3+i*2.2,-7.4+Math.abs(i-1.4)*.9,.95,3,(i-1.5)*.14,0,TAU);c.fill()}c.beginPath();c.ellipse(5,-1.6,1,2.7,.9,0,TAU);c.fill();c.restore()};m(-36,46,2.3,-.2,T('cendre',.95,.8));m(39,40,1.05,.3,T('cendre',.98,.95))},3);
function avant(c){/* avant-plan sombre : pilier brisé, chaîne au sol */
  D.masse(c,[[-AI,0],[-108,0],[-96,120],[-110,300],[-92,540],[-AI,540]],.045);brise(c,[[-108,0],[-96,120],[-110,300],[-92,540]],T('pierre',.42,.7),2);D.masse(c,[[1090,0],[W+AI,0],[W+AI,540],[1072,540],[1086,330]],.045);brise(c,[[1090,0],[1086,330],[1072,540]],T('pierre',.5,.7),2);
  D.talus(c,-AI-60,190,52,61);D.talus(c,740,W+AI+80,50,62);for(let i=0;i<7;i++){const x=856+i*31,y=524-Math.sin(i*1.3)*7;c.save();c.translate(x,y);c.rotate((i%2?.1:-.14)+(i%2?0:.05));for(const [w,v] of [[11,.02],[7,.24],[1.8,.7]]){c.strokeStyle=T('fer',v);c.lineWidth=w;c.beginPath();c.ellipse(0,0,21,i%2?5:11,0,0,TAU);c.stroke()}c.restore()}depot(c,846,1080,545,17,63)}
function init(){F=D.cuire(fond);M=D.cuire(devant);A=D.cuire(avant,1);S1.fer=fermoir()}
/* le géant dort debout dans la cendre : respire, et parfois entrouvre les yeux */
function geant(c,t){c.save();c.beginPath();c.rect(480,0,660,392);c.clip();DZ.draw(c,...[GP[0]+18,GP[1]+146],t*.62,{s:.86,dort:1});c.restore()}
function arriere(c,t,perso){D.poser(c,F);
  /* jour : le puits */D.rai(c,[[614,44],[714,44],[960,430],[560,430]],.36,t,7,7);D.rai(c,[[300,300],[336,300],[430,452],[215,452]],.16,t,3,9);
  /* la grande chaîne, ouverte */{const w=Math.sin(t*.62)*7,L=[[603,136],[604+w*.2,176],[602+w*.6,214],[600+w,250]];chaine(c,L,11.5,9,.46);c.save();c.translate(600+w,254);c.rotate(-w*.012);DZ.pose(c,S1.fer);c.restore()}
  D.cendres(c,t,{n:70,b:[590,40,250,380],z:2.2,vy:34,v:.96,a:.85,seed:5});
  /* la barre arrachée au mur, plantée dans la dune */c.save();c.translate(972,392);c.rotate(.2);c.scale(.86,.86);DZ.barre(c);c.restore();
  if(perso){geant(c,t)}
  c.save();c.translate(0,perso?Math.sin(t*.71)*-1.6:0);D.poser(c,M);c.restore();
  /* la dune glisse quand il respire */for(let i=0;i<4;i++){const u=((t*.16+i*.27)%1),X=[706,778,930,1010][i],Y=[362,344,334,346][i];c.fillStyle=T('cendre',.86,.8*Math.sin(Math.PI*u));for(let j=0;j<8;j++)c.fillRect(X-u*(30+j*5)+Math.sin(j*7)*6,Y+u*u*(44+j*5)+j,2.4,1.5)}
  D.coulee(c,664,64,300,t,0,1.7);D.coulee(c,414,96,280,t,2,.8);D.coulee(c,96,130,250,t,4,.7);D.bancs(c,t,412,.11,4,5)}
function devantLive(c,t){D.cendres(c,t,{n:46,z:2.4,vy:17,vx:5,v:.8,a:.75,seed:8});D.poser(c,A);D.cendres(c,t*1.3,{n:12,z:5,vy:30,vx:9,v:.5,a:.55,seed:12})}
return{init,arriere,avant:devantLive}})();
