[
("return{lx,ly,shake:rm?0:(A.shake||0)*ZR*sc}","{const h=g.hand||[46,-66];LB.prise=[G.X+h[0]*G.SX*cr-h[1]*G.SY*sr,G.Y+h[0]*G.SX*sr+h[1]*G.SY*cr,cr,sr,G.SX,G.SY,G.X,G.Y,G.R]}return{lx,ly,shake:rm?0:(A.shake||0)*ZR*sc}"),
# Égarés, rage 1 : les ronces de la voûte sont là, noires, avant le feu ; il part de la mèche et court dessus (voute7.js)
("const g=eo(w(u,T.voute[0],T.voute[1])),gz=","if(CFK.on)CFK.voute(c,u,t,{T,VOU,feu,ribbonR,braises});const g=CFK.on?0:eo(w(u,T.voute[0],T.voute[1])),gz="),
("ribbonR(c,P,q[4]*1.15,q[4]*.3,'#170d07','rgba(255,196,96,.9)',null,true,0);","ribbonR(c,P,q[4]*1.15,q[4]*.3,'#170d07','rgba(255,196,96,.9)',null,true,0);if(CFK.on&&part!==1)CFK.bout(c,P,q[4],i);"),
# Égarés, rage 2
(",fn=()=>drawBoss(now,ov,actors(now));if(u>=0){",",fn=()=>drawBoss(now,ov,actors(now));const F_=CFK.k==='egares2'&&CFK.f();if(F_){F_.fond(X,CFK.u);CFK.ens(F_,fn,CFK.u,()=>X,q=>{X=q})}else if(u>=0){"),
("  r2(u,L,ser){","  r2(u,L,ser){{const F_=CFK.f();if(F_){F_.dev(X,u,L);return}}"),
# Chef, rage 1
("else if(C.kind==='rage'){const ult=","else if(C.kind==='rage'&&CFK.f())CFK.f().dev(X,u,L);else if(C.kind==='rage'){const ult="),
("  rageUnder(t);RAM.armVide(t);","  rageUnder(t);RAM.armVide(t);const F_=(CFK.k==='chef1'||CFK.k==='chef2')&&CFK.f();if(F_)F_.fond(X,CFK.u);"),
("  else{X.save();if(ms)X.translate(","  else{const masse_=()=>{X.save();if(ms)X.translate("),
("binds(bind,t,rgm,Bs);RAM.volShade(X,GY,vk)});X.restore()}\n","binds(bind,t,rgm,Bs);RAM.volShade(X,GY,vk)});X.restore()};if(F_)CFK.ens(F_,masse_,CFK.u,()=>X,q=>{X=q});else masse_()}\n"),
# Souche et Cerf, rage 1
("const cStorm=u=>u==null?0:","const cStorm=u=>u==null||CFK.on?0:"),
("const cStrobe=(u,big)=>{if(u==null)return 0;","const cStrobe=(u,big)=>{if(u==null||CFK.on)return 0;"),
("function contre(c,lt,ca,L,tg,kind,seed,o){","function contre(c,lt,ca,L,tg,kind,seed,o){{const F_=CFK.f();if(F_){if(lt>=ca)F_.dev(c,lt-ca,L);return}}"),
("  if(bf)bf.boss(c);\n","  if(bf){const F_=CFK.f();if(F_&&!(CFK.u>=(CFK.k==='souche'?3.1:CFK.k==='cerf'?4.2:99)))F_.corps(c,g=>bf.boss(g),CFK.u);else bf.boss(c)}\n"),
("  const bf=GES.corps(F,g,t),behind=","  {const F_=CFK.f();if(F_)F_.fond(c,CFK.u)}const bf=GES.corps(F,g,t),behind="),
# ultimes : l'esprit prend la place du contre d'aujourd'hui, la fin reste
("  if(C.kind==='ult')GC3.chef.devant(X,u,t,L,CR.head,GY);","  if(C.kind==='ult'){const F_=CFK.f();if(F_)F_.dev(X,u,L);else GC3.chef.devant(X,u,t,L,CR.head,GY)}"),
("  if(ko)GC3.chef.corps(()=>{","  if(ko&&CFK.k==='chef'&&CFK.f()&&ku<3.2){const q_=CFK.f();if(!GC3.chef.faite)GC3.chef.lune(X,ku,t);q_.fond(X,ku);CFK.ens(q_,()=>{FIN2.masse(ku,t,rgm,0);ch=drawChef();FIN2.masse(ku,t,rgm,1);FIN2.eclat(ku,t)},ku,()=>X,q=>{X=q})}else if(ko&&(CFK.k!=='chef'||!CFK.f()||CFK.chef.sol(X,ku)||1))GC3.chef.corps(()=>{"),
("if(lt>ca)GC3.souche.devant(c,lt-ca,lt,L)}","if(lt>ca){const F_=CFK.k==='souche'&&CFK.f();if(F_)F_.dev(c,lt-ca,L);if(!F_||lt-ca>3.1)GC3.souche.devant(c,lt-ca,lt,L)}}"),
(" derriere(c,u,t){if(u<0)return;nuit(c,dbl("," derriere(c,u,t){if(u<0||CFK.k==='souche'&&CFK.f()&&u<2.75)return;nuit(c,dbl("),
("if(f<=.01&&(u<1||u>4.6)){fn(c);return}","if(CFK.on&&CFK.k==='souche'&&u<2.45||f<=.01&&(u<1||u>4.6)){fn(c);return}"),
(" derriere(c,u,t){if(u>T.fin)return;"," derriere(c,u,t){if(u>T.fin||CFK.on)return;"),
("fond(c,u,t,HA,ghost){if(u<0)return;this.jour(c,u,t);this.cloche(c,u,t);","fond(c,u,t,HA,ghost){if(u<0)return;if(!CFK.on){this.jour(c,u,t);this.cloche(c,u,t)}"),
(" devant(c,u,t,tg){if(u<0||u>5)return;"," devant(c,u,t,tg){if(u<0||u>5)return;if(CFK.on){CFK.f().dev(c,u,[238,238],tg);return}"),
("if(d>.01&&d<=.55)plie(c,","if(!CFK.on&&d>.01&&d<=.55)plie(c,"),
("const C=q[0]==='cerf'?A.cerf.cam(q[1])","const C=q[0]==='cerf'&&!CFK.on?A.cerf.cam(q[1])"),
("const k=lueur(u)*sm(w(u,.5,.9)),e=cl(sec(u,T.coups,1)),pl=","const k=(CFK.on?0:1)*lueur(u)*sm(w(u,.5,.9)),e=cl(sec(u,T.coups,1)),pl=(CFK.on?0:1)*"),
# le décor garde les coups (src-contres-finaux/degats3.js, validé), le feu y prend
("let L={},SIG='',spr={},AV=null;","const D3_=()=>CFK.D3||(CFK.D3=CFK.degats3(CFK.A3={bois,touffe,poly,line,mix,B,rn,cl,lp,W,H,GY,TB,TX,YT,YC,HT,HC,WALL,dalles,pf,omb,coussin,RIM,C:()=>C}));let L={},SIG='',spr={},AV=null;"),
("function lay(c,key,x0,y0,x1,y1,paint,F){","function lay(c,key,x0,y0,x1,y1,paint,F){if(CFK.deg||CFK.dur)key+='#'+CFK.deg+(CFK.dur?'d':'')+(CFK.mur?'m':'');"),
("const M=L[mk_],u=F.u","const M=L[mk_+(CFK.deg||CFK.dur?'#'+CFK.deg+(CFK.dur?'d':'')+(CFK.mur?'m':''):'')],u=F.u"),
("arbre(c,x,w,b,l,C.wA,{","D3_().coupe(c,x,w,b,l,D3_().brule(x)?D3_().noir(C.wA):C.wA,{"),
("pa:i%2,rim:.34,vei:4,w:1})","pa:i%2,rim:.34,vei:4,w:1},arbre)"),
("arbre(c,x,w,b,l,C.wB,{","D3_().coupe(c,x,w,b,l,D3_().brule(x)?D3_().noir(C.wB):C.wB,{"),
("n:i%2?[]:[[.52,.2]]})","n:i%2?[]:[[.52,.2]]},arbre)"),
("yield*paintTower(q);yield;","yield*paintTower(q);D3_().tour(q);yield;"),
# la ronce qui pend : elle s'embrase quand le feu la touche, de la pointe à la racine, puis tombe en morceaux
("  if(!i){drawCoil(g,t,bu,gone);","  if(!i){if(CFK.on)CFK.vr=v;drawCoil(g,t,bu,CFK.on&&v>=0?RGp(v,1.3,1.42):gone);"),
("const C=P1.rage1.coil,burn=bu>1?1:bu,k=Math.min(1,g*2.2);X.save();X.globalAlpha*=1-gone;\n  CTN.voute(t,k,burn);","const F_=CFK.on&&CFK.vr>=0,C=P1.rage1.coil,burn=F_?CFK.pend.feu(1):bu>1?1:bu,k=Math.min(1,g*2.2);X.save();X.save();X.globalAlpha*=1-gone;\n  if(F_)CFK.pend.noir(X);CTN.voute(t,k,F_?CFK.pend.feu(0):burn);X.restore();if(!F_)X.globalAlpha*=1-gone;"),
("const out=()=>{if(cur.length>1)vineS(cur.map(q=>[q[0],q[1]]),wd(cur[0][4]),wd(cur[cur.length-1][4]),front,burn,front);cur=[]};","const out=()=>{if(cur.length>1){const K_=cur,m=K_[K_.length>>1],s=m[4]/n,go=()=>{const Q=K_.map(q=>[q[0],q[1]]),g0=wd(K_[0][4]),g1=wd(K_[K_.length-1][4]);if(F_&&CFK.vr>1)flammeA(X,m[0],m[1]+4,g0*.8,26+12*Math.sin(t*15+m[4]),4*Math.sin(t*7+m[4]),t*13+m[4],.95);X.save();if(F_)CFK.pend.noir(X);vineS(Q,g0,g1,front,F_?CFK.pend.feu(s):burn,front);X.restore();if(F_&&CFK.vr>CFK.pend.rompt(s)){CFK.bout(X,Q,g0*.8,m[4]);CFK.bout(X,Q.slice().reverse(),g1*.8,m[4]+3)}};F_?CFK.pend.bout(X,s,m[0],m[1],go):go()}cur=[]};"),
("const Hd=S[0][n],tip=","if(F_&&CFK.vr>1.42){X.restore();return}const Hd=S[0][n],tip="),
("if(!p||p[2]<0)continue;const sd=i%2?1:-1;","if(!p||p[2]<0)continue;const burn=F_?CFK.pend.feu(s):bu>1?1:bu;const sd=i%2?1:-1;"),
("VOUTE[n].forEach(([x,y,rx,ry],i)=>touffe(","VOUTE[n].forEach(([x,y,rx,ry],i)=>D3_().feuil(n)([x])&&touffe("),
("WALL.forEach(([x0,x1,h0,h1,e0,e1],si)=>{const WY=446,rw=rn(570+si);","WALL.forEach(([x0,x1,h0,h1,e0,e1],si)=>{if(CFK.mur&&si===2){CFK.MUR.trou(c);return}const WY=446,rw=rn(570+si);"),
("  WALL.forEach(([x0,x1,h0,h1,e0,e1],si)=>","  D3_().murs().forEach(([x0,x1,h0,h1,e0,e1],si)=>"),
# Cerf, rage 2 : le muret du bord du chemin s'arrache (muret7.js) ; ses deux bornes et lui quittent le décor, la brèche y reste
("function paintBornes(c){BORNES.slice().reverse().forEach(([xn,zz],i)=>{","function paintBornes(c){BORNES.slice().reverse().forEach(([xn,zz],i)=>{if(CFK.mur&&xn<400)return;"),
# ses deux vraies mains, telles que dessinées, en pixels de la toile
("const BF=bras(c,SF,hF2,RG.bF,1,true,rim,-1);","const BF=bras(c,SF,hF2,RG.bF,1,true,rim,-1);LB.mains=[c.getTransform(),BF.H];"),
("const B=bras(c,SN,far?","const B=LB.mains[2]={};Object.assign(B,bras(c,SN,far?"),
("RG.bN,1,false,rim*.8,far?1:-1);","RG.bN,1,false,rim*.8,far?1:-1));"),
# il pose son bâton de lumière pour prendre la pierre à deux mains
("function hampe(c,sb,st,gl,col,sw,lamp){","function hampe(c,...a){const k=LB.lame_||0;if(!k)return hampe_(c,...a);c.save();c.globalAlpha*=1-k;const r=hampe_(c,...a);c.restore();return r}function hampe_(c,sb,st,gl,col,sw,lamp){"),
("bancs(1,eco?2:4);if(o.back)","D3_().cimes(c);bancs(1,eco?2:4);if(o.back)"),
("'sol',XL,384,XR,H,q=>paintGround(q),F),F);","'sol',XL,384,XR,H,function*(q){yield*paintGround(q);D3_().sol(q)},F),F);"),
("if(ph===3&&!o.calme)paintHeave(q)},F),F);","if(ph===3&&!o.calme)paintHeave(q)},F),F);D3_().pierres(c);if(CFK.mur===2)CFK.muretReste(c);"),
("[60,40,1.05,4]].forEach(([x,y,s,i])=>{","[60,40,1.05,4]].forEach(([x,y,s,i])=>{if(CFK.deg&&(i===2||i===3||CFK.deg>2&&i===1))return;"),
("[RIM(.26),RIM(.17),RIM(.09)]),1-cov*.85)","[RIM(.26),RIM(.17),RIM(.09)]),(1-cov*.85)*(CFK.deg>1?.35:1))"),
("pose(c,lay(c,o.calme?'debC':'deb',","D3_().braise(c,tr);pose(c,lay(c,o.calme?'debC':'deb',"),
# le bois ôté l'est pour de vrai, dans les pièces mêmes du corps (casse7.js) : la Souche ouverte par la hache, le Cerf percé par les flèches
("function drawStump(c,S){nd();","function drawStump(c,S){nd();const put=(c,s)=>put_(c,CFK.sou?CFK.sou(s,SP):s);"),
("const put=(c,s)=>c.drawImage(s.e,s.x0,s.y0,s.w,s.h);","const put=(c,s)=>c.drawImage(s.e,s.x0,s.y0,s.w,s.h),put_=put;"),
("c.translate(0,300);put(c,SP[k]);c.restore()}","c.translate(0,300);put(c,CFK.tor?CFK.tor(SP[k]):SP[k]);c.restore()}"),
(",mwz?1:0,fond);",",(mwz?1:0)+2*(CFK.nc?CFK.nc():0),fond);"),
("  c.restore();\n  VITE=false;","  if(CFK.trous)CFK.trous(c,tb);c.restore();\n  VITE=false;"),
("  petalesFin(c,v,true);c.restore();return P}","  if(CFK.trous)CFK.trous(c,P.tb);petalesFin(c,v,true);c.restore();return P}"),
("flux(c,T(sp([[-120,-296],","if(!(CFK.nc&&CFK.nc()>2))flux(c,T(sp([[-120,-296],"),
("if(br>0)FEN.forEach(","if(br>0&&!CFK.on)FEN.forEach("),
("g.globalAlpha=v;FEN.forEach(","g.globalAlpha=v;if(!CFK.on)FEN.forEach("),
("const n=T.coups.filter(h=>u>=h).length;FL.forEach(","const n=T.coups.filter(h=>u>=h).length;if(!CFK.on)FL.forEach("),
("const u=C.u;if(u<0||u>3.4)return;const v=u-RI;","const u=C.u;if(u<0||u>(CFK.on?9:3.4))return;const v=u-RI;"),
# Chef, rage 2 : la branche maîtresse suit la crosse
("function back(c){if(st.k==='fendue'){","function back(c){if(CFK.bra&&CFK.bra(c,outer,fibres,false)){scar(c);return}if(st.k==='fendue'){"),
("function front(c){if(st.k!=='tombe')return;","function front(c){if(CFK.bra&&CFK.bra(c,outer,fibres,true))return;if(st.k!=='tombe')return;"),
# en Normal, le bras de la Souche et le bois du Cerf tombent sous le premier coup de l'ultime
("tk=GS().wd&&GS().wd.armR?1:pg(lt,.2,.7);","tk=CFK.bras?CFK.bras(lt-ca):GS().wd&&GS().wd.armR?1:pg(lt,.2,.7);"),
("const A=armsRest(T);if(tk>=.5)delete A.R;const dig","const A=armsRest(T);if(tk>=(CFK.bras?.001:.5))delete A.R;const dig"),
("under:c=>{RG.veil(c,vk);armDown(c,tk);chunks(","under:c=>{RG.veil(c,vk);if(tk>0||!CFK.bras)armDown(c,tk);chunks("),
("lift:lf,tear,crown:1,crownFall:1,sh:{R:tk>=.5?'torn':1}","lift:lf,tear,crown:1,crownFall:1,sh:{R:tk>=(CFK.bras?.001:.5)?'torn':1}"),
("grow:1,trail:.6,vein:.4,antN:ANT_REST,","grow:1,trail:.6,vein:.4,antN:CFK.bois_?null:ANT_REST,"),
("function boisTombe(v){return","function boisTombe(v){if(CFK.bois_)return CFK.bois_(v,ANTW,{x:AX(v),y:AY(v),rot:AR(v)});return"),
# Égarés, rage 2 : l'arbre du bord du chemin (Difficile) tombe, sa souche reste
("  bois(c,[[272,196,17],[240,180,12],","  CFK.arbT={M,bois};bois(c,[[272,196,17],[240,180,12],"),
("  if(brk)o.branch(c,tr);if(o.baie)","  if(CFK.arbre7)CFK.arbre7(c);if(brk)o.branch(c,tr);if(o.baie)"),
# Cerf, rage 1 : c'est le bras de la Souche, au sol, qui prend feu et roule
("function armDown(c,k){return","function armDown(c,k){CFK.brasD=BN.armDown;if(CFK.on&&(CFK.k==='cerf1'&&CFK.u>=.3||CFK.k==='cerf2'||CFK.k==='cerf'))return;return"),
# Souche, rage 1 : le bois arraché est son vrai bois gauche ; contres7r.js le fait voler
("pendants(c,SP.gL,t,m,'sl',0)}else moignon(c,-17,-4);","pendants(c,SP.gL,t,m,'sl',0)}else moignon(c,-17,-4);if(CFK.on)CFK.aL=g=>put(g,SP.aL);"),
]
