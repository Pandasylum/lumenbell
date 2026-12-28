/* ================= PS : d'une salle à l'autre, une courte montée =================
   Un seul mouvement : la salle suivante est posée en haut à droite de celle qu'on quitte (DX, DY), une cage d'escalier les relie, la caméra suit le Veilleur de l'une à l'autre. Pas de noir.
   PERSPECTIVE. Les deux salles sont des images peintes : elles glissent d'un bloc. La cage, elle, est un vrai volume, repeint à chaque image avec l'œil des salles (fuite à 600, 345 ; TP) : l'œil monte avec le Veilleur, l'horizon reste à hauteur de ses yeux.
   Tout point a sa place (x, y) dans le plan de ses pieds et sa profondeur k : 1 ses pieds, KF le bord avant du sol (là où finit celui des salles), KB le mur du fond, KP le devant des piliers. o(x, y, k) donne l'écran.
   Matière : marbre, moulures et vitrail du temple (TP), colonnes en relief (GB.fut), aux teintes des deux salles ; le devant des marches est la bordure peinte de la salle.
   PS.pose(k) : bâtit la cage (k -> k+1). PS.image(c, u, a, I) : l'image à u secondes du départ ; I : la salle quittée, déjà peinte. PS.trajet().T : tout le passage. */
const PS=(()=>{const {cl,lp,sm,w}=OM,{lg,poly,ligne}=K6,{arc}=S7,T=TP.T,OX=600,OY=345,S0=900/1112.5,L=50,H=29,N=6,CY=2*L,KF=1.14,KB=.78,KP=1.17,PI_=60,DY=N*H,HAUT=-290;
/* les teintes et les colonnes de chaque salle (0 à 5), puis le sommet (6) */
const OV=['#2a1420','#5a3222','#7b5b31','#b48c4c','#e2c484','#fff2cd'],TI=[null,
 {temple:['#0f1c38','#20405f','#4a7488','#8fa8a8','#cfd3c2','#f2ead4','#fffcf0'],orT:['#132a30','#24544f','#48907c','#8dbd8c','#e6d592','#fff6d2'],orV:OV},
 {temple:['#141a34','#2a3850','#5b6c70','#97a48e','#d0d0aa','#f4eccb','#fffdf2'],orT:['#241a22','#54401f','#7b6031','#b4934c','#e2ca84','#fff2cd'],orV:OV},
 {temple:['#111a42','#2a4274','#5d80aa','#9cbad0','#d0e0e6','#f2f6f0','#ffffff'],orT:['#241c3a','#4f4152','#7e6846','#b4944f','#e2cb8a','#fff7d8'],orV:OV},
 {temple:['#1c1634','#43355a','#7f6a84','#bb9fa6','#e2ccc4','#f8eadb','#fffcf4'],orT:['#241c34','#4c425e','#837d96','#b9b6c6','#e4e2e8','#ffffff'],orV:OV},
 {temple:['#160c30','#38235f','#715199','#ae91c4','#dfcee4','#f8eef4','#fffcff'],orT:['#241030','#5a3040','#7b5b31','#b48c4c','#e2c484','#fff2cd'],orV:OV,obs:['#0b0618','#1d1136','#3b2466','#6f4ba6','#b48fe0','#f3e2ff']},
 {temple:['#0d1230','#232c54','#46527c','#74809f','#a5adc2','#d3d8e4','#f6f7fb'],orT:['#241a22','#54401f','#7b6031','#b4934c','#e2ca84','#fff2cd'],orV:OV}];
const VE=['I','II','III','IV','V','VI','VI'],te=(k,f)=>{/* cuit en jouant : moins de piqûres par pierre */const t=TP.taille;t.trous=.3;try{return TI[k]?GB.teinte(TI[k],f):f()}finally{t.trous=1}};
const huit=b=>{const k=Math.PI/4,d=((b+k/2)%k+k)%k-k/2;return .924/Math.cos(d)-1},cour=(b,h)=>Math.cos(2*b+h*.068),
 ecai=(b,h)=>{const u=h/25,j=Math.floor(u),a=((b*9/Math.PI+(j&1)/2)%1+1)%1-.5,k=u-j-Math.pow(Math.abs(a)*2,1.7)*.5;return k>0?.1*(1-k)*(1-.5*Math.abs(a)):.06*Math.max(0,-k)*(1-.5*(.5-Math.abs(a)))},
 cann={rel:b=>-.07*Math.pow(.5+.5*Math.cos(b*18),1.6),pr:2};
/* le fût de chaque salle : cannelé, torse, écorce, cristal à huit pans, faisceau, écailles ; au sommet, cannelé */
const FU=[cann,{rel:(b,h)=>{const q=cour(b,h);return .13*Math.sqrt(.5+.5*q)-.075+(q<-.9?.055*Math.sqrt((-.9-q)*10):0)},pr:2.6,or:(b,h)=>cl((-.9-cour(b,h))/.013+.5),rO:'orV'},
 {rel:(b,h)=>.05*Math.sin(b*9+1.3*Math.sin(h*.021+b*2))+.03*Math.sin(b*17+h*.03+1.7*Math.sin(h*.013)),pr:2.6},{rel:huit,pr:0},{rel:b=>.17*Math.pow(Math.abs(Math.cos(b*4)),.7)-.1,pr:2.2},{rel:ecai,pr:.7,r:'obs',v:.34},cann],PANS=[0,0,0,1,1,0,0];
let k0=-1,E=0,XA,XB,IA,IB,X0,DX,FO=null,CO=null,MU=[],PL=[],MS=[],PF=[],LUT=null,CX=0,CY_=0;
const V0=335,LENT=V_*.7;
function mesures(){E=Math.min(170,Math.max(0,LB.ailes?LB.ailes.X:0));XA=960+E;IA=XA+PI_;X0=IA+22;IB=X0+N*L+34;XB=IB+PI_;DX=XB+E}
const haut=x=>-DY*cl((x-X0)/((N-1)*L)),o=(x,y,k)=>[OX+(x-CX-OX)*k,OY+(y-CY_-OY)*k];
/* ---- ce qui ne change pas est peint une fois ---- */
const toile=(l,h,q,f)=>{const e=document.createElement('canvas');LB.mem.watch&&LB.mem.watch(e);e.width=Math.ceil(l*q);e.height=Math.ceil(h*q);const c=e.getContext('2d');c.imageSmoothingQuality='high';c.scale(q,q);f(c);e.l=l;e.h=h;return e};
/* la même pièce aux teintes des deux salles, l'une fondue dans l'autre de gauche à droite */
const fond2=(A,B)=>{const g=B.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='destination-in';g.fillStyle=lg(g,B.width*.12,0,B.width*.88,0,[[0,'rgba(0,0,0,0)'],[1,'#000']]);g.fillRect(0,0,B.width,B.height);const a=A.getContext('2d');a.setTransform(1,0,0,1,0,0);a.drawImage(B,0,0);LB.mem.zero(B);return A};
/* le mur du fond : l'assise, la fenêtre dans l'axe de la volée, la main courante et la plinthe qui montent avec elle */
function fond(c,k){const N_=K7.TE[VE[k0+1]],l=IB-IA,m=X0+(N-1)*L*.5-IA+10,yb=ZV-DY*.5-172-HAUT,Y=(x,d)=>ZV+haut(x+IA)+d-HAUT;
 TP.marbre(c,null,[0,0,l,ZV-HAUT+20],40,86,(x,y)=>.3+.24*Math.exp(-Math.pow((x-m-(y-yb)*.12)/170,2))*Math.exp(-Math.pow((y-yb+40)/300,2)),41,{va:.3});
 const g=(q,v,r)=>{c.fillStyle=T(r||'temple',v);c.fill(arc(m,q,yb+12+(q-80)*.4,yb-170,yb-300-(q-80)*1.15))};g(110,.1);g(105,.16);{const b=q=>[q,yb+12+(q-80)*.4,yb-170,yb-300-(q-80)*1.15];TP.cadre(c,m,b(92),b(109),34,.6,k*9+5)}g(92,.2);{const q=88;TP.jonc(c,arc(m,q,yb+12+(q-80)*.4,yb-170,yb-300-(q-80)*1.15),.56)}g(84,.08);TP.vitrail(c,m,75,yb,yb-170,yb-288,VE[k0],75,{med:2,cl:.4,froid:N_[1],froid2:N_[2]})/* les verres des deux tours : en bas celle qu'on quitte, en haut celle qui vient */;TP.moulure(c,m-116,m+116,yb+12,12,.66);TP.moulure(c,m-100,m+100,yb+26,7,.5,{r:'orT'});
 const trait=(d,h,v,r)=>{const P=[0,X0-IA,X0-IA+(N-1)*L,l].map(x=>[x,Y(x,d)]);poly(c,[...P,...P.slice().reverse().map(([x,y])=>[x,y+h])],T(r||'temple',v))};
 /* la même bande, pierre par pierre : un joint, un ton et un reflet cassé à chacune */const q=K6.rn(k*13+5),suite=(d,h,v,pas,jour)=>{for(let a=0;a<l-1;){const c1=X0-IA,c2=X0-IA+(N-1)*L;let b=Math.min(l,a+pas*(.8+.5*q()));for(const z of [c1,c2,l])if(a<z-1&&b>z-26)b=Math.min(b,z);const f=(x,e)=>[x,Y(x,d+e)],t=v+(q()-.5)*.12;poly(c,[f(a+.8,0),f(b-.8,0),f(b-.8,h),f(a+.8,h)],T('temple',t));poly(c,[f(a+.8,h-h*.22),f(b-.8,h-h*.22),f(b-.8,h),f(a+.8,h)],T('temple',t-.14));ligne(c,[f(b,-.5),f(b,h)],T('temple',.1,.85),1.4);if(q()<.8){const u=lp(a,b,.05+.25*q()),w_=lp(a,b,.55+.38*q());ligne(c,[f(u,.8),f(w_,.8)],T('temple',Math.min(1,t+jour)),1.5)}a=b}};
 /* l'ombre de la main courante sur le mur, puis elle : dessus clair, ventre, dessous sombre */trait(-70,14,.06);for(const [d,h,v,r] of [[-86,3,.08],[-83,13,.3],[-70,4,.3],[-66,4,.6,'orT'],[-62,2,.18,'orT']])trait(d,h,v,r);suite(-83,13,.66,92,.26);
 for(const [d,h,v,r] of [[-30,2,.1],[-28,34,.2],[-6,3,.6,'orT']])trait(d,h,v,r);suite(-28,21.5,.5,78,.28);suite(-2.5,8.5,.44,78,.1);
 /* le haut se perd dans l'ombre */c.fillStyle=lg(c,0,0,0,230,[[0,T('temple',.02,.85)],[1,T('temple',.02,0)]]);c.fillRect(0,0,l,230)}
/* le devant des marches, au bord avant : arête, filet et perles d'or pris dans la bordure peinte de la salle, sur un seul mur dans l'ombre */
function devantM(c,im){const q=im.width/1300,l=IB-IA,y0=ZV-DY-20,X=x=>x-IA,Y=y=>y-y0,h=27/KF,bande=(s,x,y,n)=>c.drawImage(im,(s+170)*q,(496.6+70)*q,n*KF*q,27*q,X(x),Y(y),n+.4,h),m=new Path2D();
 m.moveTo(0,Y(ZV));m.lineTo(X(X0),Y(ZV));for(let i=1;i<=N;i++){m.lineTo(X(X0+(i-1)*L),Y(ZV-i*H));m.lineTo(X(i<N?X0+i*L:IB),Y(ZV-i*H))}m.lineTo(l,Y(700));m.lineTo(0,Y(700));m.closePath();
 TP.marbre(c,m,[0,0,l,700-y0],38,88,(x,y)=>.2-.1*cl((y-20-DY-haut(x+IA))/170),23,{va:.2});
 bande(388,IA,ZV,X0-IA);for(let i=1;i<=N;i++){const x=X0+(i-1)*L,y=ZV-i*H,n=i<N?L:IB-x;bande(i<N?486:388,x,y,n);c.fillStyle=lg(c,0,Y(y+h),0,Y(y+h+16),[[0,'rgba(14,12,44,.5)'],[1,'rgba(14,12,44,0)']]);c.fillRect(X(x),Y(y+h),n,16);if(i>1||1){c.fillStyle=T('temple',.9,.7);c.fillRect(X(x),Y(y),1.2,H)}}}
/* une colonne adossée : son fût (il se répète tous les 520, une bague d'or à chaque reprise) et sa base, celle-ci peinte pour dix hauteurs de l'œil */
const RC=25,HF=520,ZB_=2;
function colonnePassage(k,sens,ok){/* torsade et cristal : pierre polie, comme dans leur salle */const R=k===1||k===3?{...FU[k],creux:GB.assises(0,HF,RC,k,HF/6,0,1)}:FU[k],P0=PANS[k]?{rel:huit,pr:0,poli:k===3}:{},vL=[-220,420,-420],p={fut:null,B:[],sens},B=p.B,L=[],F=(c,h0,h1,p)=>GB.fut(c,0,0,RC,h0,h1,{L:vL,marge:1.9,v:.5,...p}),tor=(a,b,q)=>h=>{const u=(h-a)/(b-a)*2-1;return q+.16*Math.sqrt(Math.max(0,1-u*u))};
 const pied=g=>g.translate(60-OX,HF-(OY+TP.OE));/* le pied à h = 0 */
 /* en huit tronçons ; les écailles sont peintes plus fin, puis réduites */L.push(()=>p.fut=toile(120,HF,ZB_,()=>{}));for(let n=0;n<8;n++)L.push(()=>te(k,()=>{const a=Math.max(0,n*HF/8-1.5),b=(n+1)*HF/8,c=p.fut.getContext('2d');if(R.r){const e=toile(120,HF/8+30,3,g=>{g.translate(0,-(7-n)*HF/8+15);pied(g);F(g,a,b,R)});c.drawImage(e,0,(7-n)*HF/8-15,120,HF/8+30);LB.mem.zero(e)}else{c.save();pied(c);F(c,a,b,R);c.restore()}}));
 L.push(()=>te(k,()=>{const c=p.fut.getContext('2d');c.save();pied(c);F(c,0,11,{r:R.r?'orV':'orT',q:tor(0,11,1.04)});F(c,HF*.5,HF*.5+9,{r:R.r?'orV':'orT',q:tor(HF*.5,HF*.5+9,1.03)});c.restore()}));
 for(let i=0;i<10;i++){const e=lp(sens?-DY:0,sens?0:DY,(i+.5)/10),d=-e,f=(h0,h1,p)=>{const q=p.q;return[h0+d,h1+d,{...p,...(q?{q:h=>q(h-d)}:{}),...(p.rel?{rel:(b,h)=>p.rel(b,h-d)}:{})}]};/* l'œil est à OE + e au-dessus du pied : on descend le pied d'autant */
  L.push(()=>B[i]=toile(120,90,ZB_,c=>te(k,()=>{c.translate(60-OX,68-(OY+TP.OE+e));for(const q of [[0,9,{q:()=>1.62,...P0,v:.52}],[9,22,{q:tor(9,22,1.4),...P0,v:.55}],[22,26,{q:()=>1.3,...P0,v:.36}],[26,36,{q:tor(26,36,1.16),r:R.r?'orV':'orT',v:.5}]])F(c,...f(...q))})))}
 L.push(()=>ok(p));return L}
/* bâtir une cage demande du temps : le jeu le fait pièce par pièce (etapes), la planche d'un coup (pose) */
function etapes(k){libere();k0=k;mesures();const q=Math.min(2,LB.dpr||2),L=[],l=IB-IA,T2={};/* deux teintes, puis l'une fondue dans l'autre */const deux=(n,h,z,f,ok)=>{L.push(()=>T2[n+0]=toile(l,h,z,c=>te(k,()=>f(c,0))),()=>T2[n+1]=toile(l,h,z,c=>te(k+1,()=>f(c,1))),()=>ok(fond2(T2[n+0],T2[n+1])))};
 deux('f',ZV-HAUT+20,q*.9,c=>fond(c,k),e=>FO=e);deux('d',DY+190,q*1.1,(c,j)=>devantM(c,CUITES[k+1+(k<5?j:0)]),e=>CO=e);
 for(const j of [0,1]){L.push(()=>MU[j]=toile(320,ZV-HAUT+170,q*.7,c=>te(k+j,()=>TP.marbre(c,null,[0,0,320,ZV-HAUT+170],40,86,()=>j?.36:.27,57+j,{va:.25}))));
  /* la face du pilier et celle du socle, pierre par pierre : [pilier, socle] de chaque côté */for(const [n,l,h,v] of [[0,PI_,820-HAUT,.44],[1,68,700,.42]])L.push(()=>PF[j*2+n]=toile(l,h,q,c=>te(k+j,()=>TP.marbre(c,null,[0,0,l,h],44,62,()=>v,91+j*7+n,{va:.2}))));
  L.push(...colonnePassage(k+j,j,p=>PL[j]=p));
  /* les deux massifs : au-dessus de la salle quittée, sous celle qui vient */
  L.push(()=>MS[j]=toile(1330,DY+120,1,c=>te(k+j,()=>{const h=DY+120;TP.marbre(c,null,[0,0,1330,h],40,96,()=>j?.12:.2,17,{va:.2});TP.moulure(c,0,1330,j?0:h-16,14,j?.3:.5);TP.moulure(c,0,1330,j?16:h-24,6,.5,{r:'orT'})})))}
 return L}
function pose(k){if(juste(k))return;for(const f of etapes(k))f()}
function libere(){for(const e of [FO,CO,...MU,...MS,...PF,...PL.flatMap(p=>[p.fut,...p.B])])if(e)LB.mem.zero(e);FO=CO=null;MU=[];MS=[];PL=[];PF=[];k0=-1;LUT=null}
/* ---- sa marche : le même pas de la salle aux marches ---- */
/* le sommet n'est pas une salle de la montée : le jeu prête son dessin, SOM = {fond, avant, HX, GY} ; on y est plus loin. Il paraît donc à l'échelle des salles, puis la caméra recule : le Veilleur garde sa taille à côté de tout le reste */
let SOM=null;const arrivee=()=>DX+(k0===5?KV*SOM.HX:HX),recul=u=>k0===5?sm(w(u,trajet().c1,trajet().T)):0;
function trajet(){if(LUT)return LUT;const P=[],dt=1/120,FIN=arrivee();let x=HX,v=0;for(let i=0;i<120*14;i++){P.push(x);const r=FIN-x,vv=r<HX+190?Math.max(LENT,Math.sqrt(Math.max(0,LENT*LENT+360*(r-(HX+20))))):V0;v+=Math.max(-420*dt,Math.min(520*dt,Math.min(V0,vv)-v));x+=v*dt;if(x>=FIN){P.push(FIN);break}}P.T=(P.length-1)*dt;/* la caméra part quand il approche du pilier, et se pose quand il entre dans l'autre salle */const quand=X=>P.findIndex(q=>q>=X)*dt;P.c0=quand(800);P.c1=quand(DX-50);return LUT=P}
const ou=u=>{const P=trajet(),i=cl(u/P.T)*(P.length-1),n=Math.floor(i);return lp(P[n],P[Math.min(P.length-1,n+1)],i-n)};
/* en largeur, un seul élan ; en hauteur, elle suit ses pieds, en plus rond */
const cam=u=>{const P=trajet();return[DX*sm(w(u,P.c0,P.c1)),-DY*sm(w(ou(u),X0-120,X0+N*L+80))]};
function veil(c,u,a){const x=ou(u),z=KV,ph=(x-X0+1.1*L)/CY,D=.6,sw=q=>q<D?0:sm(cl((q-D)/.2)),b=v=>Math.max(0,Math.min(N,v)),n=Math.floor(ph),m=Math.floor(ph+.5),La=b(2*(n+sw(ph-n))),Lb=b(2*(m+sw(ph+.5-m))-1),Lc=b((x-X0)/L+.2),
  corps=lp(Math.min(La,Lb)+.2*Math.abs(La-Lb),Lc,.65),y=ZV-corps*H,h=corps>0&&corps<N?H/z:0,mar=cl(Math.min(corps,N-corps)*9),air=v=>h?16*Math.min(1,Math.abs(v-Math.round(v))*8):0;
 /* sur le sol, l'ombre de la salle ; sur les marches, celle de chaque botte suffit */c.fillStyle='rgba(6,8,24,'+.45*(1-mar)+')';c.beginPath();c.ellipse(x+3,y+1,46-14*mar,4.5,0,0,7);c.fill();
 if(u>=trajet().T){/* arrivé */LB.drawWatcher(c,x,y,'idle',a,{id:'v',lanternCol:LB.WATCHER_T.lantern.idle,scale:z});return x}
 LB._mo={ph,h:h*.6,pas:D*CY/z/2,yr:-(La-corps)*H/z,yv:-(Lb-corps)*H/z,or:air(La),ov:air(Lb)};LB.drawWatcher(c,x,y,'walk',a,{id:'v',lanternCol:LB.WATCHER_T.lantern.idle,scale:z});LB._mo=null;return x}
/* ---- la cage, en volume ---- */
/* un ton de marbre à la place x : de la teinte d'une salle à celle de l'autre */
const TON=new Map(),ton=(r,v,x)=>{const i=Math.round(cl((x-IA)/(IB-IA))*12),j=Math.round(cl(v)*50),n=k0+r+i+'_'+j;let q=TON.get(n);if(!q){const lu=k=>te(k,()=>T(r,j/50)).match(/[\d.]+/g).slice(0,3).map(Number),A=lu(k0),B=lu(k0+1);q='rgb('+A.map((a,m)=>Math.round(lp(a,B[m],i/12)))+')';if(TON.size>900)TON.clear();TON.set(n,q)}return q};
/* une image posée sur un plan qui nous fait face */
const plan=(c,e,x,y,k)=>{const p=o(x,y,k);c.drawImage(e,p[0],p[1],e.l*k,e.h*k)};
/* une bande de mur de profil, au plan x, de la profondeur ka (devant) à kb : sa pierre est posée colonne par colonne, en vraie fuite */
const zk=k=>900/(S0*k)-900,Z0=zk(KP),Z1=zk(KB);
function profil(c,e,x,ka,kb){const d=x-CX-OX,a=OX+d*ka,b=OX+d*kb,q=e.width/e.l,s=a<b?1:-1,U=X=>Math.max(0,(zk((X-OX)/d)-Z0)/(Z1-Z0)*(e.l-6));for(let X=a;(b-X)*s>0;X+=s){const X2=(b-X-s)*s>0?X+s:b,k=(X+X2)/2,kk=(k-OX)/d,u=U(X),u2=U(X2);c.drawImage(e,Math.min(u,u2)*q,0,Math.max(1,Math.abs(u2-u)*q),e.height,Math.min(X,X2)-.3,OY+(HAUT-CY_-OY)*kk,Math.abs(X2-X)+.6,e.h*kk)}return[a,b]}
/* le mur de côté au plan x, du devant du pilier au fond ; j : 0 à gauche, 1 à droite */
function cote(c,j){const x=j?IB:IA,d=x-CX-OX;if(j?d<=0:d>=0)return;const ps=j?-DY:0,[a,b]=profil(c,MU[j],x,KP,KB);
 const Q=(...L_)=>L_.map(([y,k])=>o(x,y+ps,k));/* plus sombre vers nous, la plinthe et son filet d'or filent vers le fond */
 poly(c,Q([HAUT-ps,KP],[HAUT-ps,KB],[ZV,KB],[ZV,KP]),lg(c,a,0,b,0,[[0,'rgba(12,10,40,.36)'],[1,'rgba(12,10,40,.05)']]));
 poly(c,Q([ZV-26,KP],[ZV-26,KB],[ZV,KB],[ZV,KP]),ton('temple',j?.5:.36,x));poly(c,Q([ZV-30,KP],[ZV-30,KB],[ZV-26,KB],[ZV-26,KP]),ton('temple',.76,x));poly(c,Q([ZV-7,KP],[ZV-7,KB],[ZV-4,KB],[ZV-4,KP]),ton('orT',.6,x));
 /* la porte par où il passe : une ouverture en arc dans l'épaisseur du mur */const kd=.98,kf=.855,h=ZV-196,ARC=e_=>{const L_=[[ZV,kd+e_]];for(let i=0;i<=14;i++){const t=i/14*Math.PI;L_.push([h-e_*110-Math.sin(t)*(44+e_*110),lp((kd+kf)/2+(kd-kf)/2*Math.cos(t),(kd+kf)/2,-e_*7*0)+e_*Math.cos(t)])}L_.push([ZV,kf-e_]);return Q(...L_)};
 poly(c,ARC(.026),ton('temple',.16,x));poly(c,ARC(.021),ton('temple',.66,x));{/* l'encadrement en claveaux : tons et joints, en peu de tracés */const E_=ARC(.021),I=ARC(.006),m=(A,B,t)=>[lp(A[0],B[0],t),lp(A[1],B[1],t)],J=[];for(const [i,n] of [[0,4],[15,4]])for(let t=0;t<n;t++)J.push([i+t/n,i+(t+1)/n]);for(let i=1;i<15;i+=2)J.push([i,i+2]);const P=(L_,t)=>{const i=Math.min(15,Math.floor(t));return m(L_[i],L_[i+1],t-i)};c.fillStyle=ton('temple',.8,x);c.beginPath();J.forEach(([a_,b_],n)=>{if(n%2)return;[P(E_,a_),P(E_,b_),P(I,b_),P(I,a_)].forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]))});c.fill();c.strokeStyle=ton('temple',.2,x);c.lineWidth=1.3;c.beginPath();J.forEach(([,b_])=>{const A=P(E_,b_),B=P(I,b_);c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1])});c.stroke()}poly(c,ARC(.006),ton('orT',.5,x));const V=ARC(0);c.save();c.beginPath();V.forEach(p=>c.lineTo(p[0],p[1]));c.clip();
 const pf=o(x+(j?PI_:-PI_),0,kf)[0],pa=o(x,0,kf)[0],yh=o(0,h-60+ps,kf)[1],yb=o(0,ZV+ps,kd)[1];c.fillStyle=lg(c,0,yh,0,yb,[[0,ton('temple',.05,x)],[1,ton('temple',.16,x)]]);c.fillRect(Math.min(a,b)-80,yh-40,Math.abs(a-b)+160,yb-yh+60);
 /* le retour du fond de la porte, en pleine lumière, et son seuil */c.fillStyle=lg(c,pa,0,pf,0,[[0,ton('temple',.52,x)],[1,ton('temple',.2,x)]]);c.fillRect(Math.min(pa,pf),yh-40,Math.abs(pa-pf),yb-yh+60);/* ses assises, d'un seul tracé */c.strokeStyle=ton('temple',.14,x);c.lineWidth=1.2;c.beginPath();for(let i=1;i<7;i++){const y=o(0,ZV+ps-38*i,kf)[1],y1=o(0,ZV+ps-38*(i-1),kf)[1],xm=lp(pa,pf,i%2?.42:.66);c.moveTo(pa,y);c.lineTo(pf,y);c.moveTo(xm,y);c.lineTo(xm,y1)}c.stroke();const s2=x+(j?PI_:-PI_);poly(c,[o(x,ZV+ps,kd),o(s2,ZV+ps,kd),o(s2,ZV+ps,kf),o(x,ZV+ps,kf)],ton('temple',.42,x));c.restore()}
/* une marche : sa contremarche si on la voit, son dessus du mur au bord avant */
function marche(c,x0,x1,y,yb,suit){const q=(x,y_,k)=>o(x,y_,k),K1=1.04;if(yb!=null&&x0-CX-OX>0){const A=q(x0,yb,KB),B=q(x0,y,KB),C=q(x0,y,KF),D=q(x0,yb,KF);poly(c,[A,B,C,D],lg(c,A[0],0,D[0],0,[[0,ton('temple',.5,x0)],[1,ton('temple',.3,x0)]]));poly(c,[q(x0,y+6,KB),B,C,q(x0,y+6,KF)],ton('temple',.7,x0));poly(c,[q(x0,y+8.5,KB),q(x0,y+6,KB),q(x0,y+6,KF),q(x0,y+8.5,KF)],ton('orT',.5,x0))}
 const a=q(x0,y,KB),b=q(x1,y,KB),e=q(x1,y,KF),f=q(x0,y,KF);if(a[1]>=f[1])return;const m=q(x0,y,K1),n=q(x1,y,K1),X=(x0+x1)/2;
 poly(c,[a,b,n,m],lg(c,0,a[1],0,m[1],[[0,ton('temple',.4,X)],[.3,ton('temple',.56,X)],[1,ton('temple',.64,X)]]));poly(c,[m,n,e,f],lg(c,0,m[1],0,f[1],[[0,ton('temple',.76,X)],[1,ton('temple',.88,X)]]));
 /* joints : ils filent vers le même point que ceux des salles */for(let x=x0+L/2;x<x1-4;x+=L)ligne(c,[q(x,y,KB),q(x,y,K1)],ton('temple',.34,X),1);ligne(c,[q(x0,y,.9),q(x1,y,.9)],ton('temple',.36,X),.9);for(let x=x0+L*.2;x<x1-4;x+=L*1.9)ligne(c,[q(x,y,K1),q(x,y,KF)],ton('temple',.4,X),1);
 ligne(c,[m,n],ton('orT',.62,X),1.8);ligne(c,[f,e],ton('temple',.98,X),1.5);
 /* l'ombre de la marche suivante */if(suit){const g=q(x1-15,y,KB),h=q(x1-15,y,KF);poly(c,[g,b,e,h],lg(c,h[0],0,e[0],0,[[0,'rgba(20,16,56,0)'],[1,'rgba(20,16,56,.42)']]))}}
/* le pilier : l'épaisseur du mur entre deux salles, son socle, et une colonne de la salle adossée devant */
function pilierPassage(c,j){const x0=j?IB:XA,x1=j?XB:IA,pied=ZV-(j?DY:0),x=j?IB:IA,m=(x0+x1)/2,g=x0-CX-OX>0,d=x1-CX-OX<0,H0=HAUT-60,bas=760,face=(xa,xb,ya,yb,k,v,r)=>{const A=o(xa,ya,k),B=o(xb,yb,k);c.fillStyle=lg(c,A[0],0,B[0],0,[[0,ton(r||'temple',v+.1,x)],[1,ton(r||'temple',v-.1,x)]]);c.fillRect(A[0],A[1],B[0]-A[0],B[1]-A[1])},
  flanc=(X,ya,yb,ka,kb,v,r)=>poly(c,[o(X,ya,ka),o(X,ya,kb),o(X,yb,kb),o(X,yb,ka)],ton(r||'temple',v,x));
 /* côté cage, le mur de profil est déjà là ; côté salle, on voit l'épaisseur du pilier */if(!j&&g||j&&d){const X=j?x1:x0,[a,b]=profil(c,MU[j],X,KP,1);poly(c,[o(X,H0,KP),o(X,H0,1),o(X,bas,1),o(X,bas,KP)],lg(c,a,0,b,0,j?[[0,'rgba(12,10,40,.2)'],[1,'rgba(12,10,40,.4)']]:[[0,'rgba(255,244,220,.2)'],[1,'rgba(255,244,220,.02)']]))}
 const pan=(e,xa,xb,ya,k)=>{const A=o(xa,ya,k),B=o(xb,ya+e.h,k);c.drawImage(e,A[0],A[1],B[0]-A[0],B[1]-A[1]);c.fillStyle=lg(c,A[0],0,B[0],0,[[0,'rgba(255,248,230,.12)'],[.3,'rgba(255,248,230,0)'],[.6,'rgba(12,10,40,0)'],[1,'rgba(12,10,40,.2)']]);c.fillRect(A[0],A[1],B[0]-A[0],B[1]-A[1])};
 /* la face : ses assises */face(x0,x1,H0,bas,KP,.44);pan(PF[j*2],x0,x1,H0,KP);
 {const A=o(x0,H0,KP),B=o(x0,bas,KP);ligne(c,[A,B],ton('temple',.82,x),1.3)}
 /* la colonne, puis le socle où elle pose : dessus vu d'en haut ou dessous, selon l'œil */const e=PL[j],kc=1.2,ke=1.265,s=(a,b,ya,yb,v,r)=>{const u=m-a,w_=m+a;if(u-CX-OX>0)flanc(u,ya,yb,ke+b,1.05,v+.16,r);if(w_-CX-OX<0)flanc(w_,ya,yb,ke+b,1.05,v-.2,r);if(ya-CY_>OY)poly(c,[o(u,ya,ke+b),o(w_,ya,ke+b),o(w_,ya,1.1),o(u,ya,1.1)],ton(r||'temple',v+.3,x));if(yb-CY_<OY)poly(c,[o(u,yb,ke+b),o(w_,yb,ke+b),o(w_,yb,1.1),o(u,yb,1.1)],ton(r||'temple',v-.3,x));face(u,w_,ya,yb,ke+b,v,r);if(yb-ya>60)pan(PF[j*2+1],u,w_,ya,ke+b);
  /* son flanc : les mêmes assises, qui filent vers le fond */if(yb-ya>60)for(const [X,d] of [[u,1],[w_,-1]])if((X-CX-OX)*d>0)for(let i=0,y=ya;y<Math.min(yb,CY_+640);y+=44,i++){const A=o(X,y,ke+b),B=o(X,y,1.05),C=o(X,y+44,ke+b),D=o(X,y+44,1.05),t=v+(d>0?.16:-.2),f=i%2?.36:.62,q=(P,Q,k)=>[lp(P[0],Q[0],k),lp(P[1],Q[1],k)];if(Math.min(A[1],B[1])>545)break;poly(c,i%2?[A,q(A,B,f),q(C,D,f),C]:[q(A,B,f),B,D,q(C,D,f)],ton('temple',t-.06+.03*(i%3),x));if(i){ligne(c,[A,B],ton('temple',t-.26,x),1.3);ligne(c,[[A[0],A[1]+1.3],[B[0],B[1]+1.3]],ton('temple',t+.16,x),.8)}ligne(c,[q(A,B,f),q(C,D,f)],ton('temple',t-.24,x),1.1)}const A=o(u,ya,ke+b),B=o(w_,ya,ke+b);ligne(c,[A,B],ton(r||'temple',v+.36,x),1.2)};
 const S=(L_=>pied-CY_>OY?L_:L_.reverse())([[34,.0,pied+34,bas,.42],[38,.012,pied+26,pied+34,.5,'orT'],[42,.02,pied,pied+26,.6]]);for(const q of S)s(...q);
 const eil=j?-DY-CY_:-CY_,i=Math.max(0,Math.min(9,Math.floor((j?(eil+DY):eil)/DY*10)));for(let n=0;n<3;n++){const p=o(m-60,pied-24-HF*(n+1),kc);if(p[1]+HF*kc>-5&&p[1]<560)c.drawImage(e.fut,p[0],p[1],120*kc,HF*kc+.5)}{const p=o(m-60,pied-68,kc),yf=OY+(pied-CY_-OY)*1.235-OY-(pied-CY_-OY)*kc;c.drawImage(e.B[i],p[0],p[1]+yf,120*kc,90*kc)}}
function cage(c){const a=o(IA,0,KB);plan(c,FO,IA,HAUT,KB);cote(c,0);cote(c,1);
 marche(c,IA,X0,ZV,null,1);for(let i=1;i<=N;i++)marche(c,X0+(i-1)*L,i<N?X0+i*L:IB,ZV-i*H,ZV-(i-1)*H,i<N);
 /* le jour du vitrail descend sur les marches */const m=X0+(N-1)*L*.5+10,yb=ZV-DY*.5-172;TP.rai(c,[o(m-70,yb-250,KB),o(m+70,yb-250,KB),o(m+70,yb,KB),o(m-70,yb,KB)].slice(0,4),[o(m-30,ZV-DY*.6,1.1),o(m+120,ZV-DY*.9,1.1)].concat([o(m+120,ZV-DY*.9,.85),o(m-30,ZV-DY*.6,.85)]),'255,240,205',.1);
 plan(c,CO,IA,ZV-DY-20,KF)}
/* ---- l'image ---- */
const salle=(c,k,a,I)=>{if(I)c.drawImage(I,...I.b);else{SA[k].decor(c,a);FA.toile(c,k,CAD(k),a,{la:1,lum:0})}SA[k].air(c,a)};
function image(c,u,a,I){[CX,CY_]=cam(u);const rc=recul(u),z_=lp(1,1/KV,rc),g=(-E-4)/z_,d=(964+E)/z_,yh=rc?-60:-4,yl=rc?660:552,vu=(x0,x1)=>x1-CX>g&&x0-CX<d,dans=(x0,x1,f)=>{c.save();c.beginPath();c.rect(Math.max(g,x0-CX),yh,Math.min(d,x1-CX)-Math.max(g,x0-CX),yl);c.clip();c.translate(-CX,-CY_);f();c.restore()},mo=(c_,f)=>{c.save();c.translate(DX,-DY);if(k0===5){c.translate(0,ZV);c.scale(KV,KV);c.translate(0,-SOM.GY)}f();c.restore()},xs=rc?-1e4:XB;
 c.save();if(rc){c.translate(0,lp(ZV,SOM.GY,rc));c.scale(z_,z_);c.translate(0,-ZV)}
 if(vu(-200,XA))dans(-400,XA+1,()=>{c.drawImage(MS[0],XA-1330,-70-MS[0].h,1330,MS[0].h);salle(c,k0,a,I)});
 if(vu(XB,DX+1200))dans(xs-1,DX+1400,()=>{mo(c,()=>k0===5?SOM.fond(c,a):salle(c,k0+1,a));if(!rc)c.drawImage(MS[1],XB,-DY+(k0===5?ZV+(540-SOM.GY)*KV:546),1330,MS[1].h)});
 const ca=!rc&&vu(XA-20,XB+20);if(ca){/* ses murs de côté vont jusqu'au devant des piliers : ils passent devant les salles */const x0=Math.min(XA-CX,o(IA,0,KP)[0]),x1=Math.max(XB-CX,o(IB,0,KP)[0]);c.save();c.beginPath();c.rect(x0,-4,x1-x0,548);c.clip();cage(c);c.restore()}
 c.save();c.translate(-CX,-CY_);const x=veil(c,u,a);c.restore();
 /* les colonnes de devant de chaque salle, sans déborder dans la cage */if(x<HX+220)dans(-400,XA,()=>SA[k0].devant(c));if(x>DX-320)dans(xs,DX+1400,()=>mo(c,()=>k0===5?SOM.avant(c,a):SA[k0+1].devant(c)));
 if(ca){if((IA+IB)/2-CX>OX){pilierPassage(c,1);pilierPassage(c,0)}else{pilierPassage(c,0);pilierPassage(c,1)}}
 c.restore();/* les lanternes gagnées restent là ; au sommet, elles s'effacent */jauge(c,[0,1,2,3,4,5].map(i=>i<=k0?1:0),0,a,1-rc)}
/* la salle quittée, une fois pour toutes : ses blessures y restent */
function garde(Q,t,a){const e=document.createElement('canvas'),z=Math.min(2,LB.dpr||2);LB.mem.watch&&LB.mem.watch(e);e.b=[-170,-70,1300,680];e.width=1300*z;e.height=680*z;const c=e.getContext('2d');c.setTransform(z,0,0,z,170*z,70*z);palier(c,t,a,Q,{long:1,pas:1});return e}
/* la cage k est-elle bâtie, et pour cette largeur d'écran ? */const juste=k=>k0===k&&!!FO&&!!CO&&!!MS[1]&&PL.length===2&&!!PL[1].fut&&E===Math.min(170,Math.max(0,LB.ailes?LB.ailes.X:0));
return{pose,etapes,juste,image,libere,garde,cam,ou,trajet,sommet(o){SOM=o}}})();
