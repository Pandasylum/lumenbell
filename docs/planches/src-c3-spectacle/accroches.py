# ce que la planche demande au code du jeu : FILM, posé par une scène de la planche, prend la main sur la caméra, le fond, le corps du boss et le Veilleur. Sans FILM, le jeu est inchangé
rep('return{ENT3,NAI,','return{armsRest1:armsRest,ENT3,NAI,')
rep("const HXF=hx,HYF=HY,HS=1,","let FILM=null;const HXF=hx,HYF=HY,HS=1,")
rep("const cm=camOf(now);","const cm=FILM&&FILM.cam?(FILM.pose?(FILM.pose(X,now),null):FILM.cam(now)):camOf(now);")
rep("GC3.apres(X,now);drawOver(now)","GC3.apres(X,now);if(!FILM)drawOver(now)")
rep("if(S.mode==='intro'){const reste=","if(S.mode==='intro'&&!(FILM&&FILM.sansNom)){const reste=")
rep("if(S.ph===1){decor(X,W,H,now,{});CTN.voile()}","if(S.ph===1){const D_=()=>decor(X,W,H,now,{});FILM&&FILM.fond?FILM.fond(X,D_,now):D_();CTN.voile()}")
rep("decor(X,W,H,t,BRANCH.broken()?{branch:BRANCH.back}:{});CTN.voile();","{const D_=()=>decor(X,W,H,t,BRANCH.broken()?{branch:BRANCH.back}:{});FILM&&FILM.fond?FILM.fond(X,D_,t):D_()}CTN.voile();")
rep("GC3.egares.corps(fn,u)}else fn()}","GC3.egares.corps(fn,u)}else if(FILM&&FILM.corps)FILM.corps(fn,now);else fn()}")
rep("else{X.save();if(ms)X.translate(Math.sin(t*63)*ms,Math.cos(t*47)*ms*.5);","else{const F_=()=>{X.save();if(ms)X.translate(Math.sin(t*63)*ms,Math.cos(t*47)*ms*.5);")
rep("binds(bind,t,rgm,Bs);RAM.volShade(X,GY,vk)});X.restore()}","binds(bind,t,rgm,Bs);RAM.volShade(X,GY,vk)});X.restore()};FILM&&FILM.corps?FILM.corps(F_,t):F_()}")
rep("drawCue(now);DY3.braises(X);","if(FILM&&FILM.apres)FILM.apres(X,now);drawCue(now);DY3.braises(X);")
rep("if(S.mode==='dead')return{pose:'down',o:{k:1}};","if(FILM&&FILM.hero){const h=FILM.hero(t);if(h)return h}if(S.mode==='dead')return{pose:'down',o:{k:1}};")
rep("const p=u-hit(i),o=lit(i,p),","const p=u-hit(i),o=lit(i,p);if(FILM&&FILM.geste)FILM.geste(i,u,o);const ")
rep("br=Math.sin(t*1.5),fx=g*Math.cos(ph+.4)*13,","br=S.br==null?Math.sin(t*1.5):S.br,fx=g*Math.cos(ph+.4)*13+(S.dos||0),")
rep("LB.mem.use('c3-fin1');const r=K1E()","if(FILM&&FILM.geste&&i===0)return false;LB.mem.use('c3-fin1');const r=K1E()")
rep("return{hx:o.h+trem*1.6,crouch:G*o.g","return{mN:o.mN,hx:o.h+trem*1.6,crouch:G*o.g")
rep("if(ko)GC3.chef.corps(()=>{FIN2.masse(ku,t,rgm,0);ch=drawChef();FIN2.masse(ku,t,rgm,1);FIN2.eclat(ku,t)},ku,t);","if(ko){const C_=()=>{FIN2.masse(ku,t,rgm,0);ch=drawChef();FIN2.masse(ku,t,rgm,1);FIN2.eclat(ku,t)};FILM&&FILM.corps&&FILM.seul&&FILM.seul()?FILM.corps(C_,t):GC3.chef.corps(C_,ku,t)}")
rep("if(ko)FIN2.dessous(ku);","if(ko)FILM&&FILM.sous?FILM.sous(ku):FIN2.dessous(ku);")
rep("trail:Math.max(o.trail||0,p4?.6:0),antN:o.antN||(p4?ANT_REST:null)})}\n  drawStag(c,stagPose(o))}","trail:Math.max(o.trail||0,p4?.6:0),antN:o.antN||(p4?ANT_REST:null)})}\n  drawStag(c,FILM&&FILM.cerf?FILM.cerf(stagPose(o),c):stagPose(o))}")
rep("return{\n    intro:LB.cine.create","return{K5:{cam,scene,suite,w,bmp,poudre,eclat,bougieSol,vent,yeux,mur,foulee,PD,lum,intro,outro,nuit,pv,DD},\n    intro:LB.cine.create")
rep("const cam=(c,K,u,fin)=>{let n=1;","const cam=(c,K,u,fin)=>{if(FILM&&FILM.cam5)return FILM.cam5(c,u);let n=1;")
rep("decor(c,W,H,t,{noCortege:true,noSonneur:mute,branch:BRANCH.back});BRANCH.ground(c);CTN.voile();","decor(c,W,H,t,{noCortege:true,noSonneur:mute,branch:BRANCH.back});if(FILM&&FILM.bois)FILM.bois(c,t);BRANCH.ground(c);CTN.voile();")
rep("CR={ch:cc,top:sc2(R.top","if(FILM)FILM.toW=p=>sc2(CH.toG(o,p));CR={ch:cc,top:sc2(R.top")
rep("c.fillStyle='rgba(10,28,38,.3)'","c.fillStyle='rgba(10,28,38,'+.3*(S.ob==null?1:S.ob)+')'")
# le décor garde les coups : degats3.js et ces accroches viennent de src-contres-finaux (fil des contres finaux), repris tels quels
rep('const GF1=LB.foudre.make(','const CFK={deg:0,da:99,dur:0};'+lire('degats3.js')+'\nconst GF1=LB.foudre.make(')
for x,y in [("let L={},SIG='',spr={},AV=null;","const D3_=()=>CFK.D3||(CFK.D3=CFK.degats3({bois,touffe,poly,line,mix,B,rn,cl,lp,W,H,GY,TB,TX,YT,YC,HT,HC,WALL,dalles,pf,omb,coussin,RIM,C:()=>C}));let L={},SIG='',spr={},AV=null;"),
("function lay(c,key,x0,y0,x1,y1,paint,F){","function lay(c,key,x0,y0,x1,y1,paint,F){if(CFK.deg||CFK.dur)key+='#'+CFK.deg+(CFK.dur?'d':'');"),
("const M=L[mk_],u=F.u","const M=L[mk_+(CFK.deg||CFK.dur?'#'+CFK.deg+(CFK.dur?'d':''):'')],u=F.u"),
("arbre(c,x,w,b,l,C.wA,{","D3_().coupe(c,x,w,b,l,D3_().brule(x)?D3_().noir(C.wA):C.wA,{"),
("pa:i%2,rim:.34,vei:4,w:1})","pa:i%2,rim:.34,vei:4,w:1},arbre)"),
("arbre(c,x,w,b,l,C.wB,{","D3_().coupe(c,x,w,b,l,D3_().brule(x)?D3_().noir(C.wB):C.wB,{"),
("n:i%2?[]:[[.52,.2]]})","n:i%2?[]:[[.52,.2]]},arbre)"),
("yield*paintTower(q);yield;","yield*paintTower(q);D3_().tour(q);yield;"),
("VOUTE[n].forEach(([x,y,rx,ry],i)=>touffe(","VOUTE[n].forEach(([x,y,rx,ry],i)=>D3_().feuil(n)([x])&&touffe("),
("  WALL.forEach(([x0,x1,h0,h1,e0,e1],si)=>","  D3_().murs().forEach(([x0,x1,h0,h1,e0,e1],si)=>"),
("bancs(1,eco?2:4);if(o.back)","D3_().cimes(c);bancs(1,eco?2:4);if(o.back)"),
("'sol',XL,384,XR,H,q=>paintGround(q),F),F);","'sol',XL,384,XR,H,function*(q){yield*paintGround(q);D3_().sol(q)},F),F);"),
("if(ph===3&&!o.calme)paintHeave(q)},F),F);","if(ph===3&&!o.calme)paintHeave(q)},F),F);D3_().pierres(c);"),
("[60,40,1.05,4]].forEach(([x,y,s,i])=>{","[60,40,1.05,4]].forEach(([x,y,s,i])=>{if(CFK.deg&&(i===2||i===3||CFK.deg>2&&i===1))return;"),
("[RIM(.26),RIM(.17),RIM(.09)]),1-cov*.85)","[RIM(.26),RIM(.17),RIM(.09)]),(1-cov*.85)*(CFK.deg>1?.35:1))"),
("pose(c,lay(c,o.calme?'debC':'deb',","D3_().braise(c,tr);pose(c,lay(c,o.calme?'debC':'deb',"),
]:rep(x,y)
# le Veilleur derrière un corps plus proche de nous (fin des Égarés)
rep("  drawBack(now);\n","  drawBack(now);const Lh=FILM&&FILM.heroDerriere&&FILM.heroDerriere(now)?drawHero(now):null;\n")
rep("rageMid(now);const L=drawHero(now);if(enFin(1))","rageMid(now);const L=Lh||drawHero(now);if(enFin(1))")
# les marques au sol et la forêt suivent le chapitre : posées par fin.js, scène par scène
rep("D3_().pierres(c);","D3_().pierres(c);if(CFK.sol)CFK.sol(c);")
rep("if(o.back)o.back(c,tr);\n","if(o.back)o.back(c,tr);if(CFK.bois)CFK.bois(c,t,[0]);\n")
rep("function decor(x,W,H,t,o){return DEC.draw(x,t,o)}","function decor(x,W,H,t,o){const r=DEC.draw(x,t,o);if(CFK.bois)CFK.bois(x,t,[1,2]);return r}")
# la lumière de la tour : son bord ondule sans pointes, et s'arrête à la brèche
rep("for(let i=0;i<=10;i++)p.lineTo(TX-100+i*20,yT+Math.sin(i*1.4+t*1.7)*7+(i%2)*5);p.lineTo(TX+100,440);p.closePath();c.clip(p);","for(let i=0;i<=40;i++)p.lineTo(TX-100+i*5,yT+Math.sin(i*.35+t*1.7)*3+Math.sin(i*.13-t)*3);p.lineTo(TX+100,440);p.closePath();c.clip(p);if(CFK.D3)CFK.D3.reste(c);")
# en Difficile, les arbres venus au bord du chemin : sur le même plan que l'arbre du hibou, avant le sol
rep("if(brk)o.branch(c,tr);if(o.baie)","if(CFK.arbres)CFK.arbres(c,t);if(brk)o.branch(c,tr);if(o.baie)")
