/* ================= GO : l'ombre des six géants =================
   Le vrai boss, dans sa vraie pose, changé en ombre froide : silhouette sombre, relief à peine lisible, liseré de lune, un seul détail coloré qui s'allume quand il arme son coup.
   GO.geant(c, k, x, y, t, o) : k 0 à 5 (Colosse, Ancien de Rouille, Cerf, Scribe, Désenchaîné, Dragon) ; x, y : ses pieds au sol ; il regarde à gauche.
   o : {lev 0 à 1 il sort du sol, g secondes par rapport à l'impact (de -1.2 à 1.3 ; null au repos), casse secondes depuis qu'on l'a brisé (null sinon), s taille, jour 0 à 1 la lumière dans son dos, de : x du fantôme, l'ombre au sol part de ses pieds}
   Rend {det : le détail coloré à l'écran, touche : le point que son coup atteint au sol ou devant lui, coeur : où le frapper, fini : plus rien à dessiner}. */
const GO=(()=>{const {cl,sm,lp,w,calque,pose,plein,garde,fin,lisere,vrai,fond,brume,meche,piste,casse,TAU,HZ}=OM,DG=Math.PI/180;
const mi=(a,b,u)=>[lp(a[0],b[0],u),lp(a[1],b[1],u)],borne=(m,o,r)=>{const u=[m[0]-o[0],m[1]-o[1]],l=Math.hypot(u[0],u[1]);return l>r?[o[0]+u[0]*r/l,o[1]+u[1]*r/l]:m};
/* ---- I. le Colosse : le marteau levé à deux mains, abattu ---- */
const C0={hx:0,hy:2,b:-.015,v:-.027,a:-.028,te:-.2,ja:0,el:1,dF:0,dN:0,mx:34,my:-96,ma:-62,mg:150,sw:-1,se:-1,F:-56,P:66,yeux:.3,foy:.55};
const c1=piste([[-1.25,{}],[-.66,{hx:20,hy:12,b:.04,v:.05,a:.08,te:-.3,ja:5,dF:16,dN:8,el:.96,mx:78,my:-214,ma:-38,mg:158,se:1,yeux:.8,foy:1}],[-.24,{hx:42,hy:28,b:.08,a:.2,dF:26,mx:92,my:-212,ma:-14}],/* le marteau passe au-dessus de lui : on le voit descendre */[-.14,{hx:8,hy:14,b:-.03,a:.03,mx:28,my:-232,ma:-84,F:-74,dN:-14},'vif'],[0,{hx:-30,hy:27,b:-.13,v:-.1,a:-.14,te:-.22,ja:16,mx:-76,my:-106,ma:-208,mg:178,dF:4,dN:-46,F:-92,yeux:1,foy:1},'vif'],[.36,{hy:29,ja:12}],[1.3,{...C0}]],C0);
const colosse=(g,P,t)=>{/* bras armé, tout son poids recule et le marteau tremble */if(g!=null&&g>-.8&&g<-.14){const f=sm(w(g,-.8,-.35))*(1-sm(w(g,-.22,-.14)));P={...P,ma:P.ma+2.6*f*Math.sin(g*78),mx:P.mx+1.6*f*Math.sin(g*91),my:P.my+1.6*f*Math.cos(g*83),a:P.a+.007*f*Math.sin(g*70)}}const K=BOSS.ch1.COLOSSE,b=Math.sin(t*1.3),p={hx:P.hx,hy:P.hy+b*.8,b:P.b,v:P.v,a:P.a+.006*b,te:P.te,ja:P.ja,el:P.el,dF:P.dF,dN:P.dN,F:[P.F,-35.5,0],P:[P.P,-25,0],H:[-138,-118],ho:.4,N:[112,-104],ng:1,no:.4,bt:[-112,-20],bs:30,pl:0,pr:0,q:[150,-56,104,18,196,-26],wL:0,wR:0,pL:0,pR:0,feu:1,foy:P.foy,ca:0,ra:0,rl:0,yeux:P.yeux,t};
  const S=K.os(p),nr=S.A(70+p.dN/p.el,-215),fr=S.A(-70+p.dF/p.el,-215),a=P.ma*DG,D=[Math.cos(a),Math.sin(a)];let m=borne([P.mx,P.my],nr,130),B0=[m[0]-D[0]*34,m[1]-D[1]*34];const q=borne(B0,fr,130);m=[m[0]+q[0]-B0[0],m[1]+q[1]-B0[1]];B0=q;
  Object.assign(p,{ham:{x:m[0]+D[0]*P.mg,y:m[1]+D[1]*P.mg,a},hamDer:0,hamAv:P.ma<-66,main:m,N:m,ng:1,H:B0,hg:1,ns:P.sw,hs:P.se,bo:0});K.vif(g,p);const T=S.T(-52,-232);return{det:[[S.coeur[0],S.coeur[1],46,'255,140,60',1]],pointe:[p.ham.x,p.ham.y],coeur:S.tete}};
/* ---- II. l'Ancien de Rouille : l'ancre arrachée de son dos, abattue ---- */
const A0={X:0,arm:1.62,clap:2.11,lean:0,lit:.45,fl:0,hr:0};
const c2=piste([[-1.25,{}],[-.86,{arm:-1.9,lean:.04},'out'],[-.8,{clap:2.11}],[-.42,{X:18,arm:-1.02,clap:-1.02,lean:.12,lit:1,fl:.7,hr:.05}],[-.18,{X:20,arm:-.98,clap:-.98,lean:.14}],[0,{X:-34,arm:-3.45,clap:-3.45,lean:-.16,fl:1,hr:-.05},'in'],[.36,{X:-36,arm:-3.5,clap:-3.5}],[.62,{X:-26,arm:-3.1,clap:-3.1,lean:-.06,fl:.3}],[.96,{X:8,arm:-1.25,clap:-1.25,lean:.05,lit:.7}],[1.24,{X:0,arm:-1.9,clap:2.11,lean:0,lit:.45,fl:0}]],A0);
const ancien=(g,P,t,u)=>{const A=BOSS.ch2,dos=u==null||u<-.86||u>1.23;g.translate(0,-430);let r=null;A.temps(t);A.sur(g,()=>{A.ANCIEN.draw({X:700+P.X*1,X0:700,hot:0,A:{},G:{jet:0,tire:0,stomp:0,coup:u!=null&&u>0&&u<.6?u:-1,roar:0,glas:0,batt:0,mou:0},lean:P.lean,rt:t,idle:u==null,lit:P.lit,meca:true,flare:P.fl,bb:0,legs:null,hr:P.hr,onBack:dos,noAnchor:false,armA:dos?A.ARM_REST:P.arm,clap:dos?A.BACK_DIR:P.clap,rh:dos?{x:80,y:-120}:{x:80+Math.cos(P.arm)*82,y:-202+Math.sin(P.arm)*82},larm:0,dth:0,thrown:null})});return{det:[[-6+P.X*.4,-190,62,'70,220,210',1]],pointe:[P.X-190,-10],coeur:[-20+P.X*.4,-250]}};
/* ---- III. le Cerf : il se cabre, puis abat ses bois ---- */
const Z=(a,b)=>[a,b],E0={x:0,pitch:0,neck:0,head:0,drop:0,jaw:0,eyes:.55,vein:0,fnx:0,fny:0,ffx:0,ffy:0};
const c3=piste([[-1.25,{}],[-.45,{x:16,pitch:.3,neck:.3,head:.26,jaw:.75,eyes:1,vein:.8,fnx:-78,fny:-168,ffx:-40,ffy:-140}],[-.2,{x:20,pitch:.33,neck:.34,head:.3}],[0,{x:-84,pitch:-.06,neck:-.9,head:-.45,jaw:.2,vein:1,drop:10,fnx:-34,fny:0,ffx:-22,ffy:0},'in'],[.38,{x:-88,neck:-.95}],[1.3,{...E0}]],E0);
const cerf=(g,P,t,u)=>{const B=BOSS.ch3,s=.84,f=P.fnx||P.ffx?{fn:[-86+P.fnx,P.fny],ff:[-84+P.ffx,P.ffy]}:{};const S=B.B3.stagPose({x:P.x+10,y:0,t,pitch:P.pitch,neck:P.neck+.012*Math.sin(t*1.1),head:P.head,drop:P.drop,jaw:P.jaw,eyes:P.eyes,vein:P.vein,feet:f});const m0=g.getTransform().invertSelf();let q=null;S.regard=(m,ea)=>{const z=m0.multiply(m),T=(x,y)=>[z.a*x+z.c*y+z.e,z.b*x+z.d*y+z.f];q=T(-42,9);B.BN.oeil(g,-37,15,1,ea,false,0);g.globalAlpha=1;B.BN.oeil(g,-50,-1,.55,ea*.85,false,0);g.globalAlpha=1};B.BN.drawStag(g,S);return{det:q?[[q[0],q[1],20,'180,220,90',1]]:[],pointe:[-250,-20],coeur:[-150,-290]}};
/* ---- IV. le Scribe de givre : la plume levée, puis tirée d'un trait ---- */
const S0={x:600,y:326,qa:-1.9,sl:.16,l:0,q:0,n:0};
const c4=piste([[-1.25,{}],[-.42,{x:655,y:235,qa:-.8,sl:.45,l:.075,q:-.012,n:.05}],[-.18,{x:663,y:229,qa:-.95,sl:.4,l:.1,q:-.01,n:.09}],[.02,{x:562,y:326,qa:.35,sl:.2,l:-.1,q:.03,n:-.1},'in'],[.16,{x:554,y:333,qa:.5,sl:.35,l:-.12,q:.042,n:-.13},'out'],[.42,{x:567,y:329,qa:.3,l:-.085,q:.025,n:-.05}],[1.3,{...S0}]],S0);
const scribe=(g,P,t)=>{g.translate(-730,-448);BOSS.ch4.GE3.dessine(g,t,P,{});return{det:[[P.x-730+4,P.y-448-14,64,'150,210,245',1]],pointe:[P.x-730-60,P.y-448+30],coeur:[8,-262]}};
/* ---- V. le Désenchaîné : la barre à deux mains, de haut en bas ---- */
let R5=null;
const desench=(g,P,t)=>{const G=BOSS.ch5.GT,B={...G.REPOS,x:0,Y:0,s:.9,oeil:.7};if(!R5)R5=(()=>{const K=[[-1.25,{}],[-.5,{rot:.12,dy:10,ec:14,gx:132,gy:-342,ba:2.05,pg:70,n1:112,n2:112,tr:.02,tx:-4,fx:-176,fy:-236,ff:.35,fe:.6,f1:104,f2:112,fa:.1,by:-14,br:-.3,bx:-6,oeil:1}],[-.18,{rot:.16,gx:136,gy:-348,ba:2.15}],[-.075,{rot:-.04,ec:20,gx:40,gy:-392,ba:.5,n1:116,n2:122,tr:-.08,by:-26,br:-.5,bx:-14,fx:-120,fy:-200},'vif'],[0,{rot:-.34,dy:30,ec:44,gx:-66,gy:-150,ba:-1.62,pg:66,n1:112,n2:118,tr:-.16,tx:-6,ty:8,by:6,br:-.1,bx:-10,fx:-70,fy:-120,ff:.7,f1:96,f2:92,fa:-.2}],[.36,{dy:33}],[1.3,{...B}]];return piste(K,B)})();
  const Q=R5(P.g==null?-2:P.g);G.draw(g,Q,t,{});const h=G.geo(Q,t),e=h.M(h.R([-92+Q.tx,-338+Q.ty]));return{det:[[e[0],e[1],30,'214,224,240',1]],pointe:[-230,-20],coeur:[-30,-330]}};
/* ---- VI. le Dragon : il se cabre et mord ---- */
const c6=piste([[-1.25,{}],[-.42,{dx:22,ro:.09,hx:-92,hy:-356,ha:.18,g:.35,a1:-.26,a2:-.22,q:-24,oe:1}],[-.16,{hx:-86,hy:-362,g:.95,ha:.12}],[0,{dx:-30,ro:-.05,hx:-196,hy:-136,ha:-.42,g:.75,a1:.16,a2:.12,q:22},'in'],[.07,{g:.12},'in'],[.38,{hy:-128}],[1.3,{dx:0,ro:0,hx:-180,hy:-263,ha:-.12,g:.12,a1:0,a2:0,q:0,oe:.6}]],{dx:0,ro:0,hx:-180,hy:-263,ha:-.12,g:.12,a1:0,a2:0,q:0,oe:.6});
const dragon=(g,P,t)=>{const N=BOSS.ch6.NR;g.translate(-690,-452);const G=N.draw(g,{...N.REP,...P,x:650+P.dx},t,{sansL:true});return{det:[[G.oeil[0]-690,G.oeil[1]-452,26,'170,110,255',1]],pointe:[G.gueule[0]-690,G.gueule[1]-452],coeur:[G.oeil[0]-650,G.oeil[1]-440]}};
/* B : boîte du dessin ; s : taille sur la planche ; y : ses pieds dans son repère ; ar : le détail au repos, puis armé */
const L=[
 {id:'I',nom:'Colosse',B:[-330,-470,330,30],s:1.02,p:c1,f:colosse,h:330},
 {id:'II',nom:'Ancien de Rouille',B:[-390,-600,480,9],s:.8,p:c2,f:ancien,h:360},
 {id:'III',nom:'Cerf',B:[-480,-600,300,30],s:.82,p:c3,f:cerf,h:490},
 {id:'IV',nom:'Scribe de givre',B:[-260,-440,300,30],s:1.04,p:c4,f:scribe,h:360},
 {id:'V',nom:'Désenchaîné',B:[-340,-520,340,30],s:.94,p:t=>({g:t}),f:desench,h:380},
 {id:'VI',nom:'Dragon',B:[-400,-720,470,30],s:.76,p:c6,f:dragon,h:460}];
function geant(c,k,x,y,t,o){o=o||{};const G=L[k],s=G.s*(o.s||1),lev=o.lev==null?1:o.lev,g=o.g==null?null:o.g,P=G.p(g==null?-9:g);if(lev<=0)return{fini:1};
  const arme=g==null?0:g<0?sm(w(g,-1.1,-.4)):1-sm(w(g,.35,1.2)),mort=o.casse!=null&&o.casse>=0?o.casse:null,d=fin(c,s,G.B,o.px||7.5e5);let I;
  const F=calque('g-vrai',G.B,d,q=>{I=G.f(q,P,t,g)});
  /* l'ombre : le relief écrasé, bleu nuit, plus clair vers le haut */
  const O=calque('g-ombre',G.B,d,q=>pose(q,F));plein(O,'color','#4f6ba6');plein(O,'multiply','#5a74b8');plein(O,'source-over','rgba(9,13,38,.4)');{const q=O.g.createLinearGradient(0,-G.h,0,0);q.addColorStop(0,'rgba(110,146,220,.16)');q.addColorStop(.5,'rgba(30,44,96,.1)');q.addColorStop(1,'rgba(4,6,20,.6)');plein(O,'source-over',q)}garde(O,F);
  O.g.globalAlpha=.85;pose(O.g,lisere('g-bord',F,2.4,1.8,'#a9c8ff'));O.g.globalAlpha=1;
  /* le seul détail coloré */const D=I.det.map(q=>[q[0],q[1],q[2],.34+.66*arme]);if(D.length){const q=vrai('g-detail',F,D);/* tout ce qui passe devant prend sa teinte : une seule couleur */q.g.globalAlpha=.75;plein(q,'source-atop',`rgba(${I.det[0][3]},.3)`);q.g.globalAlpha=1;pose(O.g,q);O.g.save();O.g.globalCompositeOperation='color';O.g.globalAlpha=.8;plein(q,'source-in',`rgb(${I.det[0][3]})`);O.g.globalCompositeOperation='color';pose(O.g,q);O.g.restore()}
  fond(O,-G.h*.12,10,.82);
  /* la lune derrière lui : une brume claire qui se lève avec lui et découpe sa silhouette */if(o.jour){const v=o.jour*sm(w(lev,.1,1))*(o.casse==null?1:1-sm(w(o.casse,.6,2.2)))*(o.al==null?1:o.al),R=G.h*1.05*s;if(v>.01){c.save();c.translate(x-10*s,y-G.h*.58*s);c.scale(1,.86);const q=c.createRadialGradient(0,0,R*.1,0,0,R);q.addColorStop(0,`rgba(178,200,246,${.5*v})`);q.addColorStop(.45,`rgba(132,160,226,${.36*v})`);q.addColorStop(.75,`rgba(96,124,200,${.14*v})`);q.addColorStop(1,'rgba(80,108,190,0)');c.fillStyle=q;c.fillRect(-R,-R,2*R,2*R);c.restore();for(let i=0;i<16;i++){const p=(t*.05+HZ(i,61))%1,X=x+(HZ(i,62)-.5)*R*1.5,Y=y-(.1+.8*p)*G.h*1.1*s,L=[];for(let j=0;j<=9;j++){const u=j/9;L.push([X+(u-.5)*(110+90*HZ(i,63)),Y+11*Math.sin(u*4+i+t*.4)])}meche(c,L,13+12*HZ(i,64),'#cddcfb',.2*v*Math.sin(Math.PI*p))}}}
  /* l'ombre au sol : elle part des pieds du fantôme, s'élargit, et le géant en sort */const al=o.al==null?1:o.al,vie=mort==null?1:1-sm(w(mort,.6,2.3)),so=sm(w(lev,0,.3))*vie*al;
  c.save();c.globalAlpha*=so;{const W=G.h*.62*s*(.35+.65*sm(w(lev,0,.5))),q=c.createRadialGradient(0,0,W*.1,0,0,W);q.addColorStop(0,'rgba(5,7,24,.85)');q.addColorStop(.55,'rgba(6,9,30,.55)');q.addColorStop(1,'rgba(6,9,30,0)');c.save();c.translate(x,y+3);c.scale(1,.12);c.fillStyle=q;c.fillRect(-W,-W,2*W,2*W);c.restore();
    if(o.de!=null){const y0=o.dey==null?y+12:o.dey,q=c.createLinearGradient(o.de,0,x,0);q.addColorStop(0,'rgba(5,7,24,.6)');q.addColorStop(1,'rgba(5,7,24,.45)');c.fillStyle=q;c.beginPath();c.moveTo(o.de-9,y0-2);c.quadraticCurveTo(lp(o.de,x,.5),y0-8,x-W*.3,y-W*.05);c.lineTo(x+W*.2,y+W*.09);c.quadraticCurveTo(lp(o.de,x,.5),y0+9,o.de-6,y0+3);c.fill()}}c.restore();
  const dy=(1-sm(lev))*G.h*.82,M=p=>[x+p[0]*s,y+(p[1]+dy)*s];
  c.save();c.globalAlpha*=al*.95*sm(w(lev,.02,.45));c.translate(x,y);c.scale(s,s);let fini=0;
  if(mort!=null)fini=casse(c,O,mort,o.hit||I.coeur,{sol:4,sens:o.sens==null?-.3:o.sens,chaud:o.chaud,dur:1.75});
  else if(dy>.5){c.beginPath();c.rect(G.B[0],G.B[1],G.B[2]-G.B[0],-G.B[1]+3);c.clip();pose(c,O,0,dy)}else pose(c,O);
  c.restore();
  if(lev<1||mort==null)brume(c,x,y+4,t,G.h*.8*s,G.h*.4*s,lev<1?16:8,'#24356e',(lev<1?.7:.32)*so,11);
  /* sa lueur */if(mort==null||mort<.12)for(const q of I.det){const p=M(q),a=al*sm(w(lev,.6,1))*(.16+.55*arme);if(a>.01&&p[1]<y){c.save();c.globalCompositeOperation='screen';LB.da.glow(c,p[0],p[1],q[2]*2.2*s*(.8+.4*arme),q[3],a);c.restore()}}
  return{det:I.det.map(M),touche:M(I.pointe),coeur:M(I.coeur),I,s,fini}}
return{geant,L,init(){BOSS.ch5.init();BOSS.ch6.init()}}})();
