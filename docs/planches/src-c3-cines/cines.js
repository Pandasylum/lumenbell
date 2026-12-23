/* ---------- intro et outro du C3, animées (AP). Mêmes plans, mêmes durées, mêmes légendes, mêmes dessins ; chaque personnage a un geste, un poids et une réaction. lt : temps dans le plan. ---------- */
const AP=(()=>{const intro_=[],outro_=[],w=(u,a,b)=>clp((u-a)/(b-a),0,1),mix=lerp,bmp=(v,a,b)=>v<=0||v>=a+b?0:v<a?sm(v/a):1-sm((v-a)/b),av=x=>1-Math.pow(1-clp(x,0,1),2.6),ac=x=>Math.pow(clp(x,0,1),2.2);
/* suite de poses : [instant, valeurs, allure (0 douce, 1 chute, 2 élan)] */
const EA=[sm,ac,av],suite=(T,u)=>{if(u<=T[0][0])return Object.assign({},T[0][1]);let n=1;while(n<T.length-1&&T[n][0]<u)n++;const a=T[n-1],b=T[n],q=EA[b[2]||0](w(u,a[0],b[0])),r={};for(const k in a[1]){const x=a[1][k],y=b[1][k]==null?x:b[1][k];r[k]=Array.isArray(x)?x.map((v,i)=>mix(v,y[i],q)):mix(x,y,q)}return r};
const cam=(c,K,u,fin)=>{let n=1;while(n<K.length-1&&K[n][0]<u)n++;const a=K[n-1],b=K[n],q=sm(w(u,a[0],b[0]));camS(c,mix(a[1],b[1],q),mix(a[2],b[2],q),mix(a[3],b[3],q))};
/* pas : la distance commande les jambes (40 unités par foulée), le pied posé ne glisse pas */
const foulee=(d,s)=>d/(40*s)*TAU;
/* feuilles poussées par un coup de vent */
const FE=['#4d6a3a','#7c8a46','#8a6a34','#35502f'];
function vent(c,u,d,n,sd,y0,y1,v){if(u<0||u>d)return;const r=rn(sd);for(let i=0;i<n;i++){const a=r(),b=r(),e=r(),z=.7+r()*.9,q=u-a*d*.45;if(q<=0)continue;const x=1010-q*(v||520)*(.7+.6*e),y=mix(y0,y1,b)+Math.sin(q*4+i)*16*z+q*18;if(x<-60)continue;c.save();c.translate(x,y);c.rotate(q*6+i);c.scale(1,Math.cos(q*7+i*2)*.8);c.fillStyle=FE[i%4];c.beginPath();c.moveTo(-5*z,0);c.quadraticCurveTo(0,-3.4*z,5*z,0);c.quadraticCurveTo(0,3.4*z,-5*z,0);c.fill();c.restore()}}
let PSP=null;function poudre(c,x,y,v,s,sd,col){if(v<=0||v>=1.5)return;if(!PSP){PSP={};}const k=col||'150,156,126';if(!PSP[k]){const q=PSP[k]=document.createElement('canvas');q.width=q.height=64;const g=q.getContext('2d'),h=g.createRadialGradient(32,32,2,32,32,32);h.addColorStop(0,'rgba('+k+',.6)');h.addColorStop(.5,'rgba('+k+',.3)');h.addColorStop(1,'rgba('+k+',0)');g.fillStyle=h;g.fillRect(0,0,64,64)}
  const r=rn(sd);c.save();for(let i=0;i<9;i++){const a=r(),b=r(),e=1-Math.pow(1-v/1.5,3),R=(10+30*e*(.6+.6*b))*s;c.globalAlpha=.75*(1-v/1.5)*Math.min(1,v/.06);c.drawImage(PSP[k],x+(i%2?1:-1)*(12+90*a)*s*e-R*1.3,y-(5+28*b)*s*e-R*.7,R*2.6,R*1.4)}c.restore()}
const eclat=(c,x,y,v,n,cols,V,sd,gy)=>{if(v<=0||v>1.1)return;const r=rn(sd);for(let i=0;i<n;i++){const a=-Math.PI*(.12+.76*r()),q=V*(.4+.7*r()),z=1+r()*2.2,px=x+Math.cos(a)*q*v,py=Math.min(gy,y+Math.sin(a)*q*v+300*v*v);c.save();c.globalAlpha=1-sm(w(v,.7,1.1));c.translate(px,py);c.rotate(v*9+i);c.fillStyle=cols[i%cols.length];c.fillRect(-z,-z*.5,z*2,z);c.restore()}};
/* bougie tombée : elle roule et fume */
const bougieSol=(c,x,y,s,u,t)=>{if(u<0)return;const q=av(u/.6),h=Math.abs(Math.sin(clp(u/.5,0,1)*Math.PI))*7*s;c.save();c.translate(x-14*s*q,y-h);c.rotate(-1.5*q);c.fillStyle='#e9dcb6';c.fillRect(-2.4*s,-12*s,4.8*s,12*s);c.fillStyle='#b9a77f';c.fillRect(.6*s,-12*s,1.8*s,12*s);c.restore();for(let i=0;i<3;i++){const v=(u*.5+i/3)%1;c.globalAlpha=.35*(1-v)*(1-w(u,2,3));el(c,x-22*s+Math.sin(t*1.4+i)*3*v,y-4*s-v*20*s,(1+v*3)*s,(1+v*2)*s,'#c6cdb8')}c.globalAlpha=1};
const REP={lean:.05,k:0,g:[-28,-57],r:0};

/* A · la forêt : on part du village et de ses trois bougies qui montent vers la tour ; un coup de vent, des feuilles, puis la tour entière */
intro_[0]=(p,t,lt,st,c)=>{cam(c,[[0,1.75,640,352],[.9,1.72,632,350],[4.1,1.12,500,276],[6,1.03,484,270]],lt);
  scene(c,t,{cov:.9*sm(p),back:(c,t)=>{for(let i=0;i<3;i++){const d=lt*15+i*2,x=742+i*40-d,s=.4;PERSO.vill(c,x,434+(i%2),s,t,{k:i,ph:foulee(d,s)+i*2,gris:.18,P:{lean:.1+.03*Math.sin(t*2+i),k:0,g:[-28,-56+Math.sin(t*3+i)*1.5]}})}}});
  vent(c,lt-1.6,3,26,31,150,470,430);c.restore();nuit(c,CT.a.nuit[0]+CT.a.nuit[1]*sm(p));vent(c,lt-2.2,2.6,9,33,300,540,820);DEC.front(c)};

/* B · les offrandes : ils arrivent chargés, s'agenouillent l'un après l'autre, posent leur gerbe, puis lèvent leur bougie vers la tour */
const VB=[{k:0,x:436,y:450,t:1.5,d0:120},{k:1,x:492,y:452,t:2.55,d0:190},{k:2,x:552,y:470,t:3.6,d0:270}];
intro_[1]=(p,t,lt,st,c)=>{cam(c,[[0,1.9,590,400],[1.5,2.15,500,408],[2.9,2.2,496,410],[4.5,2.15,508,410],[5.3,2.1,496,402],[7,1.62,470,346]],lt);
  const lum_=VB.map((V,i)=>sm(w(lt,5.05+i*.16,5.6+i*.16)));
  const pose=(c,V,i)=>{const s=pv(V.y)*1.12,u=lt-V.t,q=w(u,-V.d0/74,0),d=V.d0*(1-(q<.85?q*1.081:1-Math.pow((1-q)/.15,2)*.0811)),x=V.x+Math.max(0,d),va=q<1;
    const porteG=[[-9,{lean:.14,k:0,g:[-26,-52],b:[13,-62],a:.55}],[0,{lean:.16,k:0,g:[-26,-52],b:[12,-60],a:.5}],[.16,{lean:.04,k:0,g:[-27,-55],b:[4,-46],a:.3}],[.32,{lean:.12,k:.2,g:[-26,-52],b:[-8,-34],a:.05}],[.62,{lean:.36,k:.9,g:[-22,-38],b:[-22,-14],a:-.2},1],[.72,{lean:.42,k:1,g:[-22,-34],b:[-25,-10],a:-.25}],[1.05,{lean:.78,k:1,g:[-22,-34],b:[-38,2],a:0}],[1.3,{lean:.82,k:1,g:[-22,-30],b:[-38,2],a:0}],[1.9,{lean:.3,k:1,g:[-24,-40],b:[-38,2],a:0}],[1e3,{lean:.3,k:1,g:[-24,-40],b:[-38,2],a:0}]],P=suite(porteG,u);
    const L=lum_[i];P.lean=mix(P.lean,-.1,L);P.g=[mix(P.g[0],-20,L),mix(P.g[1],-74,L)];P.lean+=va?.03*Math.sin(foulee(d,s)*2):.012*Math.sin(t*1.8+i);
    const ch=bmp(u-.6,.05,.3);const gb=()=>{c.save();c.translate(x+P.b[0]*s,V.y+P.b[1]*s);c.rotate(P.a+(va?Math.sin(foulee(d,s)*2)*.04:0));DV.gerbe(c,0,0,s*1.15);c.restore()};
    if(u<.35)gb();PERSO.vill(c,x,V.y+ch*1.5,s,t,{k:V.k,ph:foulee(d,s),still:!va,tete:-.25*L+.2*bmp(u-.9,.3,.7),P});if(u>=.35)gb();
    if(L>0)lum(c,x+P.g[0]*s,V.y+(P.g[1]-14)*s,34*s,.55*L);poudre(c,x-6,V.y+1,(u-.6)*1.3,.3,41+i);poudre(c,x-38*s,V.y+2,(u-1.06)*1.3,.22,51+i)};
  /* les deux premiers sont derrière les bornes du chemin, le dernier devant */
  scene(c,t,{perso:c=>{pose(c,VB[0],0);pose(c,VB[1],1)}});pose(c,VB[2],2);
  vent(c,lt-5,2,12,37,300,470,300);c.restore();nuit(c,.06);DEC.front(c)};

/* C · la cloche veut sonner, les racines la retiennent ; la poussière tombe, et l'on descend jusqu'au Sonneur, qui chante seul */
const TIR=[.85,1.75,2.3];
intro_[2]=(p,t,lt,st,c)=>{cam(c,[[0,2.75,TX+4,136],[.8,2.95,TX,132],[2.6,3.1,TX,134],[4.3,1.9,600,300],[5.4,1.85,700,372],[7,2.05,712,392]],lt);
  const ti=TIR.reduce((z,a,i)=>z+bmp(lt-a,.09,.5)*[1,.8,.45][i],0),vb=TIR.reduce((z,a)=>z+(lt>a&&lt<a+.45?Math.sin((lt-a)*70)*(1-(lt-a)/.45):0),0),cy=TP(TX,-150)[1];
  scene(c,t,{noSonneur:true,noBell:1});
  /* la cloche tire d'un côté, puis de l'autre ; les racines se tendent */
  c.save();c.translate(TX+(vb*1.4+ti*3)*(lt>1.7&&lt<2.25?-1:1),cy);c.scale(1-.05*ti,1+.035*ti);c.rotate(ti*.05*(lt>1.7&&lt<2.25?-1:1));c.translate(-TX,-cy);bride(c,t);c.restore();
  TIR.forEach((a,i)=>{const k=[1,.8,.4][i];poudre(c,TX,cy+44,(lt-a-.05)*1.1,.36*k,61+i,'120,130,120');eclat(c,TX+(i%2?-22:22),cy+38,lt-a-.04,6*k|0,['#3a2f22','#6d5236','#4d6a3a'],60*k,71+i,cy+190)});
  /* une feuille arrachée tombe de la baie jusqu'au Sonneur : la caméra la suit */
  {const u=w(lt,2.35,5.2);if(u>0&&u<1){const x=mix(TX+14,SON.x-120,sm(u))+Math.sin(u*13)*16,y=mix(cy+34,SON.y-6,Math.pow(u,1.25));c.save();c.translate(x,y);c.rotate(Math.sin(u*13)*.9);c.scale(1,.5+.5*Math.abs(Math.cos(u*10)));f(c,[[-6,0],[0,-4.4,6,0],[0,4.4,-6,0]],'#7c8a46');tr(c,[[-6,0],[5,0]],'#4d6a3a',.9);c.restore()}}
  const e=bmp(lt-4.9,.5,1.3);PERSO.sonneur(c,SON.x,SON.y-2,1.05,t,{lean:-.05*e+.03*Math.sin(t*1.7),tete:.16*e,leve:.9*sm(w(lt,5.5,5.9))*(1-.4*sm(w(lt,6.3,6.8))),chime:w(lt,5.95,6.9)<1?w(lt,5.95,6.9):0});PERSO.notes(c,SON.x-26,SON.y-84,t,.9);c.restore();nuit(c,.03);DEC.front(c)};

/* D · le perdu : le vent souffle sa bougie, il tombe à genoux, les racines lui crèvent le dos ; les deux autres reculent */
const DD={souffle:1.35,tombe:2.25,perce:2.95,leve:4.35},PD=[[0,{lean:.06,k:0,g:[-28,-58],r:0}],[1.1,{lean:-.04,k:0,g:[-26,-64],r:0}],[DD.souffle,{lean:.2,k:0,g:[-20,-56],r:-.2},2],[1.75,{lean:.3,k:.1,g:[-17,-52],r:-.1}],[2.02,{lean:.12,k:.15,g:[-19,-54],r:0}],[DD.tombe,{lean:.55,k:1,g:[-26,-22],r:-.7},1],[2.55,{lean:.72,k:1,g:[-24,-12],r:-.9}],[2.9,{lean:.8,k:1,g:[-22,-10],r:-1}],[3.1,{lean:-.34,k:.9,g:[-30,-44],r:-1},2],[3.55,{lean:-.24,k:.9,g:[-32,-40],r:-1}],[3.95,{lean:.62,k:1,g:[-28,-8],r:-1}],[DD.leve,{lean:.58,k:.85,g:[-26,-14],r:-1}],[5,{lean:.34,k:0,g:[-22,-24],r:-1}],[5.5,{lean:.22,k:0,g:[-24,-26],r:-1}],[1e3,{lean:.22,k:0,g:[-24,-26],r:-1}]];
intro_[3]=(p,t,lt,st,c)=>{const D=CT.d,x0=528,y=468;cam(c,[[0,1.85,500,392],[1.3,2.05,512,398],[2.2,2.15,516,404],[DD.perce+.12,2.35,522,404],[4.1,2.2,518,404],[5.4,1.85,505,386],[7,1.75,500,380]],lt);
  scene(c,t,{cov:.95,luc:0,back:(c,t)=>D.bois.forEach((e,i)=>yeux(c,e[0]+[-14,0,38,44][i],e[1]-6,.7+.12*sm(w(lt,5.4,6.6)),sm((lt-4.5-i*.32)/.7),t,i)),
  /* derrière les bornes du chemin */perso:c=>{
  /* les deux autres : ils cherchent, se retournent au craquement, reculent pas à pas */
  [{k:1,x:404,y:452,f:1,d:0},{k:2,x:640,y:457,f:0,d:.18}].forEach((V,i)=>{const s=pv(V.y)*1.1,a=3.15+V.d,rec=30*sm(w(lt,a+.15,a+1.25))+14*sm(w(lt,5.2+V.d,6.2+V.d)),mv=(lt>a+.15&&lt<a+1.25)||(lt>5.2+V.d&&lt<6.2+V.d),P=suite([[0,{lean:.08,k:0,g:[-28,-60],r:0}],[1.2+V.d,{lean:.02,k:0,g:[-29,-68],r:0}],[1.6+V.d,{lean:.16,k:0,g:[-24,-58],r:0}],[a-.1,{lean:.14,k:0,g:[-28,-62],r:0}],[a+.12,{lean:-.24,k:.12,g:[-22,-66],r:.1},2],[a+1.3,{lean:-.14,k:.05,g:[-26,-66],r:0}],[6.4,{lean:-.18,k:.1,g:[-23,-64],r:0}],[1e3,{lean:-.18,k:.1,g:[-23,-64],r:0}]],lt);
    P.g[1]+=lt>a?Math.sin(lt*31+i)*.7:0;mur(c,V.x+(V.f?-1:1)*rec,V.y,s,t,{k:V.k,still:!mv,ph:-foulee(rec,s),tete:-.05,peur:sm(w(lt,a,a+.2)),P},!!V.f)})}});
  const s=pv(y)*1.18,P=suite(PD,lt),rt=lt<DD.perce?0:.62*av(w(lt,DD.perce,3.3))+.38*sm(w(lt,3.9,5.1)),tb=lt>2.6&&lt<2.95?Math.sin(lt*70)*1.1:lt>3.05&&lt<4?Math.sin(lt*55)*.8*(1-w(lt,3.4,4)):0;
  P.lean+=.02*Math.sin(t*2.1);const va=sm(w(lt,5.45,6.5)),x=x0-24*va,out=lt>DD.souffle+.05,vide=lt>DD.tombe-.02;
  poudre(c,x0,y+2,(lt-DD.tombe)*1.2,.5,81);PERSO.vill(c,x+tb,y,s*(1+D.grow*sm(w(lt,3.9,5.2))),t,{k:0,still:!(lt>5.45&&lt<6.5),ph:foulee(24*va,s),out,vide,fume:lt>DD.souffle+.1&&!vide?1:0,roots:rt,tete:.25*bmp(lt-1.45,.2,.5)-.1*sm(w(lt,4.8,5.3)),P});
  bougieSol(c,x0-24*s,y+3,s,lt-DD.tombe,t);eclat(c,x0+8,y-34,lt-DD.perce,16,['#7a3f31','#5a4128','#a08455','#532a26'],130,83,y+4);poudre(c,x0+10,y-20,(lt-DD.perce)*1.2,.45,84,'120,96,70');
  vent(c,lt-.95,1.6,20,35,350,470,620);c.restore();nuit(c,.16+.12*sm(w(lt,1.3,4)));DEC.front(c)};

/* E · le Veilleur entre, les yeux du bois s'ouvrent, il lève sa lanterne : ils reculent */
intro_[4]=(p,t,lt,st,c)=>{const E=CT.e,u=clp(lt/3.1,0,1),x=mix(E.from,VX,sm(u)),k=sm(w(lt,3.45,3.95))*(1-.35*sm(w(lt,5.2,5.9))),z=1.1-.1*sm(w(lt,.2,3.2));camS(c,z,mix(400,480,sm(w(lt,.2,3.2))),mix(300,270,sm(w(lt,.2,3.2))));
  scene(c,t,{lan:sm((x-40)/170)*(.7+.5*k),back:(c,t)=>SC3.WOOD.forEach((e,i)=>{const pr=Math.abs(e[0]-VX)/700,fe=sm(w(lt,3.75+pr*.8,4.05+pr*.8));yeux(c,e[0]+(e[0]<VX?-8:10)*fe,e[1]-6,e[2]*(1.15-.15*fe),.95*sm((lt-1.1-i*.26)/.7)*(1-(i%3===2?.5:.92)*fe),t,i)})});
  const r=veil(c,x,u<1?'walk':k>.02?'raise':'idle',lt,u<1?{}:{k,glow:1});if(k>0&&r)lum(c,r.lx,r.ly,70+60*k,.45*k);c.restore();nuit(c,.08-.06*sm(lt/3));DEC.front(c);LB.title(c,lt,E.titre,{col:LB.CH_COL[3],sub:_('Chapter III · Hollow Roots','Chapitre III · Hollow Roots')})};
/* outro 1 · il marche jusqu'à la lanterne morte, tend la sienne, l'étincelle passe et la flamme prend d'un coup */
outro_[0]=(p,t,lt,st,c)=>{const O=CT.o1,x=mix(VX-40,VX+92,sm(w(lt,0,1.75))),fy=tel()?TEL.o1fy:O.fy,ig=sm(w(lt,O.ig,O.ig+.22))*(1+.35*bmp(lt-O.ig,.16,.7));
  cam(c,[[0,1.75,330,fy],[1.7,2,420,fy+24],[3,2.12,440,fy+30],[3.3,1.98,440,fy+24],[6,1.55,440,fy-26]],lt);scene(c,t,{ph:3,lan:1,nappes:[napL(ig*(.94+.06*Math.sin(t*6)))]});
  c.save();c.translate(LP.x,LP.y+38*LP.s);c.rotate(.05*bmp(lt-O.ig,.06,.5)*Math.sin(lt*22));c.translate(-LP.x,-LP.y-38*LP.s);lanterne(c,Math.min(1.25,ig),t);c.restore();
  const k=sm(w(lt,1.7,2.2))*(1-sm(w(lt,O.baisse[0],O.baisse[0]+1))),r=veil(c,x,lt<1.75?'walk':'raise',t,lt<1.75?{}:{k,glow:1}),L=r&&r.lx!=null?[r.lx,r.ly]:[x+60,HYF-150],u=w(lt,O.spark[0],O.ig),at=v=>[mix(L[0],FL[0],v),mix(L[1],FL[1],v)-Math.sin(v*Math.PI)*34];
  if(u>0&&u<1){const e=u*u*(1.6-.6*u);LB.fx.ruban(c,v=>at(v)[0],v=>at(v)[1],Math.max(0,e-.38),e,.62,t,LB.fx.RUBAN.or);const q=at(e);lum(c,q[0],q[1],16,.9);el(c,q[0],q[1],3,3,'#fff6d6')}
  const z=lt-O.ig;if(z>0){lum(c,FL[0],FL[1],60+90*bmp(z,.1,.9),.75*bmp(z,.08,1.1));if(z<1.4)onde(c,FL[0],FL[1]+30,12+z*150,'255,222,150',(1-z/1.4)*.55,1.8,.16);const q=rn(17);for(let i=0;i<16;i++){const a=q(),b=q(),T=.7+q()*1.1,v=z/T;if(v>=1)continue;c.globalAlpha=1-v;el(c,FL[0]+(a-.5)*70*v+Math.sin(z*6+i)*4,FL[1]-v*(40+60*b)+v*v*14,1.7*(1-v*.5),1.7*(1-v*.5),i%3?'#ffd98e':'#fff3c4')}c.globalAlpha=1}
  const cw=w(lt,O.clochette[0],O.clochette[0]+O.clochette[1]);if(cw>0&&cw<1)for(let i=0;i<2;i++)onde(c,L[0]-4,L[1]+26,6+cw*22+i*8,'246,232,180',(1-cw)*.55,1.2);
  c.restore();nuit(c,.14*(1-Math.min(1,ig)));DEC.front(c)};

/* outro 2 · au matin, les perdus rouvrent les yeux : l'un regarde ses mains, un autre aide le dernier à se lever, puis ils rentrent */
const M_=(...K)=>K.map(k=>[k[0],{lean:k[1],k:k[2],g:k[3],r:0,te:k[4]||0},k[5]||0]);
const REV=[{k:0,x:560,y:449,mar:3.35,T:M_([0,.78,1,[-24,-6],.3],[.9,.8,1,[-24,-6],.3],[1.4,.24,1,[-22,-30],-.1],[1.7,.2,1,[-25,-48],.22],[2.35,.2,1,[-26,-50],.26],[2.55,.44,1,[-24,-24],.1],[3,.02,0,[-20,-40],-.1,2],[3.35,.08,0,[-22,-36],0],[99,.08,0,[-22,-36],0])},
 {k:1,x:668,y:455,f:1,mar:4.1,T:M_([0,.3,1,[-20,-26],.25],[.55,.3,1,[-20,-26],.25],[1.05,.02,0,[-20,-44],0,2],[1.6,.1,0,[-24,-46],.1],[2.1,.5,.15,[-34,-34],.05],[2.45,.52,.2,[-36,-32],.05],[2.95,-.06,0,[-30,-52],0,2],[3.5,.04,0,[-28,-50],0],[99,.06,0,[-22,-38],0])},
 {k:2,x:726,y:455,mar:4.25,T:M_([0,.86,1,[-24,-5],.35],[1.5,.86,1,[-24,-5],.35],[1.95,.4,1,[-26,-24],-.05],[2.4,.36,1,[-26,-33],-.1],[2.95,.0,0,[-29,-51],-.05,2],[3.5,.06,0,[-28,-50],0],[99,.08,0,[-22,-38],0])}];
outro_[1]=(p,t,lt,st,c)=>{const O=CT.o2;monteCadre(c,TEL.o2,()=>{cam(c,[[0,2.05,640,400],[1.3,2.15,640,404],[3,2.05,632,400],[4.3,1.6,560,370],[7,1.08,450,286]],lt);
  scene(c,t,{ph:4,lan:.35,luc:0,nappes:[napL(.35)],back:(c,t)=>O.x.slice(0,3).forEach((x0,i)=>{const d=Math.max(0,lt-1-i*.5)*22,x=x0-90-d;PERSO.vill(c,x,433+i%3,.44+(i%3)*.03,t,{k:i%3,ph:foulee(d,.44)+i*1.9,still:d<=0,out:true,vide:true,fume:0,gris:.32,P:{lean:.1,k:0,g:[-20,-36]}})}),perso:c=>{
  REV.forEach((V,i)=>{const s=pv(V.y)*1.18,P=suite(V.T,lt),u=lt-V.mar,d=u<=0?0:58*(u<.6?u*u/1.2:u-.3),tour=V.f?sm(w(lt,3.55,4.05)):1,x=V.x-d,y=V.y-(V.y>452?3:0)*sm(w(u,0,1.5)),mv=d>0,q=Math.sin(foulee(d,s)*2);if(mv){P.lean+=.03*q;P.g=[P.g[0]+3*q,P.g[1]]}P.lean+=.015*Math.sin(t*1.9+i);
    const o={k:V.k,still:!mv,ph:foulee(d,s),out:true,vide:true,fume:0,tete:P.te,yeux:lt<[.9,.4,1.6][i]?0:1,P};
    /* il se retourne en passant par le dos : jamais un corps écrasé */
    if(V.f&&tour<1)tour<.5?(tour<.25?mur(c,x,y,s,t,o,true):PERSO.vill(c,x,y,s,t,Object.assign({},o,{dos:1,still:true,P:null}))):(tour<.75?PERSO.vill(c,x,y,s,t,Object.assign({},o,{dos:1,still:true,P:null})):PERSO.vill(c,x,y,s,t,o));else PERSO.vill(c,x,y,s,t,o);
    const lv=[2.55,.6,2.5][i];eclat(c,V.x+4,V.y-34*s,lt-lv,14,['#5a4128','#7a5a36','#35251a','#a08455'],70,90+i,V.y+4);poudre(c,V.x,V.y+2,(lt-lv)*1.1,.35,95+i,'196,186,150')});}});
  lanterne(c,.9,t);
  veil(c,VX,'idle',t);c.restore()});nuit(c,.2*(1-sm(p*1.6)));chaud(c,.07*sm(p));c.save();c.globalAlpha=.4;DEC.front(c);c.restore()};

/* outro 3 · la lumière grimpe la tour, la caméra monte avec elle ; puis une étincelle court et allume le cercle, bougie après bougie */
outro_[2]=(p,t,lt,st,c)=>{const O=CT.o3,up=Math.pow(sm(w(lt,.5,3)),.9),N=O.n,b=sm((up-.7)/.3),T0=2.75,DT=.13,fin=T0+N*DT;let tot=0;
  const pos=i=>{const a=i/N*TAU+Math.PI*.5;return[TX+Math.cos(a)*O.rx,O.cy+Math.sin(a)*O.ry,Math.sin(a)]},al=i=>sm(w(lt,T0+i*DT,T0+i*DT+.22));
  const cand=(c,i)=>{const [x,y]=pos(i),u=al(i),z=lt-T0-i*DT;c.save();c.translate(x,y);c.scale(1.45,1.45);el(c,-2,0,6,1.6,'rgba(8,26,34,.4)');c.fillStyle='#cbb98c';c.fillRect(-2.4,-9,4.8,9);c.fillStyle='#efe3bd';c.fillRect(-1,-8.4,2,8);if(u>0){const f_=1+.7*bmp(z,.1,.4);lum(c,0,-13,17*f_,.5*u*f_);DV.flamme(c,0,-9,11*u*f_,t,i)}c.restore()};
  const court=(c,av)=>{const v=(lt-T0)/DT;if(v<-1||v>N)return;const q=pos(v);if((q[2]>=0)!==av)return;for(let j=6;j>=0;j--){const e=pos(v-j*.16);c.globalAlpha=1-j/7;el(c,e[0],e[1]-16-Math.abs(Math.sin(v*Math.PI))*5,2.6-j*.3,2.6-j*.3,j?'#ffcf7a':'#fffbe0')}c.globalAlpha=1;lum(c,q[0],q[1]-16,22,.8)};
  for(let i=0;i<N;i++)tot+=al(i)/N;
  cam(c,[[0,1.95,TX+10,392],[.6,1.95,TX+6,388],[2.55,1.75,TX,165],[2.95,1.7,TX,160],[4.1,1.3,455,318],[6,1.2,458,300]],lt);
  scene(c,t,{nappes:[napL(1),['nC',TX,444,250,36,['rgba(255,206,122,.34)','rgba(248,184,108,.24)','rgba(226,156,96,.13)'],tot]],back:c=>{for(let i=0;i<N;i++)if(pos(i)[2]<0)cand(c,i);court(c,false)},baie:c=>{monte(c,up,t);baie(c,b*(1+.25*bmp(lt-2.7,.1,.8)))}});
  /* le front de lumière soulève feuilles et poussière d'or le long de la pierre */
  if(up>0&&up<1){const yT=mix(436,72,up),q=rn(5);for(let i=0;i<14;i++){const v=(lt*1.3+q())%1;c.globalAlpha=(1-v)*.9;el(c,TX+(q()-.5)*140,yT+10-v*46+q()*16,1.6,1.6,i%3?'#ffd98e':'#fff3c4')}c.globalAlpha=1}
  for(let i=0;i<N;i++)if(pos(i)[2]>=0)cand(c,i);court(c,true);
  const rr=w(lt,fin,fin+1.1);if(rr>0&&rr<1){onde(c,TX,O.cy,O.rx*(1+rr*.5),'255,222,150',.7*(1-rr),2.2,O.ry/O.rx);const q=rn(8);for(let i=0;i<22;i++){const a=q()*TAU,h=q();c.globalAlpha=1-rr;el(c,TX+Math.cos(a)*O.rx*(1+rr*.12),O.cy+Math.sin(a)*O.ry-rr*(30+60*h),1.6,1.6,'#ffd98e')}c.globalAlpha=1}
  lanterne(c,1,t);c.restore();nuit(c,.1*(1-up));DEC.front(c)};

/* outro 4 · la cloche sonne à toute volée, la poussière tombe, les oiseaux partent ; le Sonneur s'arrête, écoute, et répond */
outro_[3]=(p,t,lt,st,c)=>{const O=CT.o4,bell=[TX,TP(TX,-140)[1]];cam(c,[[0,2.7,TX,140],[.88,2.9,TX,138],[1.02,2.66,TX,141],[2,2.6,TX+6,144],[3.9,1.75,650,320],[4.6,1.9,706,376],[7,2.15,716,396]],lt);
  let ec=0;O.glas.forEach(n=>{const d=lt-n;if(d>0&&d<O.duree)ec=Math.max(ec,1-d/O.duree)});
  scene(c,t,{noSonneur:true,nappes:[napL(1)],baie:c=>{monte(c,1,t);baie(c,.8+.2*ec)}});lanterne(c,1,t);DEC.ringBell(O.glas.map(n=>lt-n));
  O.glas.forEach((n,j)=>{const d=lt-n;eclat(c,TX-14,bell[1]+36,d-.03,7,['#7f8c74','#4d6a3a','#c9a869'],70,104+j,bell[1]+230);if(d>0&&d<2.2){const b=d/2.2;for(let i=0;i<3;i++)onde(c,bell[0],bell[1],30+av(b)*(230+i*40)-i*22,'255,230,166',(1-b)*(.7-i*.18),2.8*(1-b)+.5-i*.1,.92)}});
  /* oiseaux surpris par le premier coup */
  {const u=lt-.98;if(u>0&&u<2.6){const q=rn(23);for(let i=0;i<7;i++){const a=q(),b=q(),e=q(),v=u-a*.18;if(v<=0)continue;const x=TX+(a-.5)*70+(b-.35)*230*v,y=bell[1]-34-v*(70+50*e)+Math.sin(v*5+i)*5,z=3.6+2.4*e,h=Math.sin(v*19+i*2)*z*.9;c.strokeStyle='#0d1f26';c.lineWidth=1.5;c.lineCap='round';c.beginPath();c.moveTo(x-z*1.5,y-h);c.quadraticCurveTo(x-z*.5,y-h*.5-1,x,y);c.quadraticCurveTo(x+z*.5,y-h*.5-1,x+z*1.5,y-h);c.stroke()}}}
  const ec2=sm(w(lt,3.35,3.75))*(1-sm(w(lt,4.7,5.1))),rep=sm(w(lt,5,5.22));let ch=-1;const d5=lt-O.clochette[2];if(d5>0&&d5<1.1)ch=d5/1.1;
  PERSO.sonneur(c,SON.x,SON.y-2,1.05,t,{chime:ch,lean:.07*ec2-.05*rep,tete:.24*ec2+.08*rep,leve:-.25*ec2+rep*(1+.14*Math.sin(Math.max(0,d5)*15)*Math.exp(-Math.max(0,d5)*1.6))});if(lt<3.3||lt>5.1){c.save();c.globalAlpha=lt<3.3?1-sm(w(lt,2.9,3.3)):sm(w(lt,5.1,5.6));PERSO.notes(c,SON.x-26,SON.y-84,t,.9);c.restore()}
  c.restore();nuit(c,.02);DEC.front(c)};

/* outro 5 · le nord : une rafale traverse la plaine, la fenêtre lutte, la neige glisse du rocher, la lumière meurt */
outro_[4]=(p,t,lt,st,c)=>{const Q=CT.o5;cam(c,[[0,1,480,270],[1.6,1.03,490,270],[5.3,1.42,622,270],[5.62,1.44,624,268],[7,1.3,590,268]],lt);nord(c,lt,t);
  {const u=lt-1.9;if(u>0&&u<3.4){const q=rn(41);c.lineCap='round';for(let i=0;i<46;i++){const a=q(),b=q(),e=q(),v=u-a*1.7;if(v<=0||v>1.5)continue;const x=-120+v*(760+380*e),y=210+b*300+Math.sin(v*4+i)*18,l=40+70*e;c.globalAlpha=.55*Math.sin(v/1.5*Math.PI);c.strokeStyle='#eef6fb';c.lineWidth=.8+1.6*e;c.beginPath();c.moveTo(x-l,y+6);c.quadraticCurveTo(x-l*.4,y-7,x,y+Math.sin(v*6)*4);c.stroke()}c.globalAlpha=1;for(let i=0;i<4;i++)poudre(c,80+u*330+i*70-120,456+i*8,.12+((u*.6+i*.23)%1),1.5,111+i,'214,228,238')}}
  {const u=lt-5.3;poudre(c,700,442,u*.9,.8,121,'214,228,238');eclat(c,706,408,u,12,['#d3e0e7','#a9c0cd','#eef6fb'],46,122,446)}
  c.restore();vnord(c)};
return{intro:intro_,outro:outro_}})();
