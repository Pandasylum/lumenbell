[
# Égarés, rage 2
(",fn=()=>drawBoss(now,ov,actors(now));if(u>=0){",",fn=()=>drawBoss(now,ov,actors(now));const F_=CFK.k==='egares2'&&CFK.f();if(F_){F_.fond(X,CFK.u);CFK.ens(F_,fn,CFK.u,()=>X,q=>{X=q})}else if(u>=0){"),
("  r2(u,L,ser){","  r2(u,L,ser){{const F_=CFK.f();if(F_){F_.dev(X,u,L);return}}"),
# Chef, rage 1
("else if(C.kind==='rage'){const ult=","else if(C.kind==='rage'&&CFK.f())CFK.f().dev(X,u,L);else if(C.kind==='rage'){const ult="),
("  rageUnder(t);RAM.armVide(t);","  rageUnder(t);RAM.armVide(t);const F_=CFK.k==='chef1'&&CFK.f();if(F_)F_.fond(X,CFK.u);"),
("  else{X.save();if(ms)X.translate(","  else{const masse_=()=>{X.save();if(ms)X.translate("),
("binds(bind,t,rgm,Bs);RAM.volShade(X,GY,vk)});X.restore()}\n","binds(bind,t,rgm,Bs);RAM.volShade(X,GY,vk)});X.restore()};if(F_)CFK.ens(F_,masse_,CFK.u,()=>X,q=>{X=q});else masse_()}\n"),
# Souche et Cerf, rage 1
("const cStorm=u=>u==null?0:","const cStorm=u=>u==null||CFK.on?0:"),
("const cStrobe=(u,big)=>{if(u==null)return 0;","const cStrobe=(u,big)=>{if(u==null||CFK.on)return 0;"),
("function contre(c,lt,ca,L,tg,kind,seed,o){","function contre(c,lt,ca,L,tg,kind,seed,o){{const F_=CFK.f();if(F_){if(lt>=ca)F_.dev(c,lt-ca,L);return}}"),
("  if(bf)bf.boss(c);\n","  if(bf){const F_=CFK.f();if(F_&&!(CFK.k==='souche'&&CFK.u>=2.3))F_.corps(c,g=>bf.boss(g),CFK.u);else bf.boss(c)}\n"),
("  const bf=GES.corps(F,g,t),behind=","  {const F_=CFK.f();if(F_)F_.fond(c,CFK.u)}const bf=GES.corps(F,g,t),behind="),
# ultimes : l'esprit prend la place du contre d'aujourd'hui, la fin reste
("  if(C.kind==='ult')GC3.chef.devant(X,u,t,L,CR.head,GY);","  if(C.kind==='ult'){const F_=CFK.f();if(F_)F_.dev(X,u,L);else GC3.chef.devant(X,u,t,L,CR.head,GY)}"),
("  if(ko)GC3.chef.corps(()=>{","  if(ko&&CFK.k==='chef'&&CFK.f()&&ku<3.2){const q_=CFK.f();if(!GC3.chef.faite)GC3.chef.lune(X,ku,t);q_.fond(X,ku);CFK.ens(q_,()=>{FIN2.masse(ku,t,rgm,0);ch=drawChef();FIN2.masse(ku,t,rgm,1);FIN2.eclat(ku,t)},ku,()=>X,q=>{X=q})}else if(ko)GC3.chef.corps(()=>{"),
("if(lt>ca)GC3.souche.devant(c,lt-ca,lt,L)}","if(lt>ca){const F_=CFK.k==='souche'&&CFK.f();if(F_)F_.dev(c,lt-ca,L);if(!F_||lt-ca>2.3)GC3.souche.devant(c,lt-ca,lt,L)}}"),
(" derriere(c,u,t){if(u<0)return;nuit(c,dbl("," derriere(c,u,t){if(u<0||CFK.k==='souche'&&CFK.f()&&u<2.4)return;nuit(c,dbl("),
("if(f<=.01&&(u<1||u>4.6)){fn(c);return}","if(CFK.on&&CFK.k==='souche'&&u<2.3||f<=.01&&(u<1||u>4.6)){fn(c);return}"),
(" derriere(c,u,t){if(u>T.fin)return;"," derriere(c,u,t){if(u>T.fin||CFK.on)return;"),
("fond(c,u,t,HA,ghost){if(u<0)return;this.jour(c,u,t);this.cloche(c,u,t);","fond(c,u,t,HA,ghost){if(u<0)return;if(!CFK.on){this.jour(c,u,t);this.cloche(c,u,t)}"),
(" devant(c,u,t,tg){if(u<0||u>5)return;"," devant(c,u,t,tg){if(u<0||u>5)return;if(CFK.on){CFK.f().dev(c,u,[238,238],tg);return}"),
("if(d>.01&&d<=.55)plie(c,","if(!CFK.on&&d>.01&&d<=.55)plie(c,"),
("const C=q[0]==='cerf'?A.cerf.cam(q[1])","const C=q[0]==='cerf'&&!CFK.on?A.cerf.cam(q[1])"),
("const k=lueur(u)*sm(w(u,.5,.9)),e=cl(sec(u,T.coups,1)),pl=","const k=(CFK.on?0:1)*lueur(u)*sm(w(u,.5,.9)),e=cl(sec(u,T.coups,1)),pl=(CFK.on?0:1)*"),
]
