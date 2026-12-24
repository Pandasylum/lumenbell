[
("function col3CnFoudre(u,T){","function col3CnFoudre(u,T){if(CFK.on)return CFK[CFK.k].pose(u,T);"),
("if(S&&S.k==='bolt'&&!a){","if(S&&S.k==='bolt'&&!a&&!CFK.on){"),
("  else if(S.k==='bolt'){\n    k3ondesCloche","  else if(S.k==='bolt'){\n    if(CFK.on){CFK[CFK.k]===CFK.coulee?CFK.coulee.devant(c,u,tm,k.x0,lant3(),k.tete):CFK.trempe.devant(c,u,tm,k.x0,DECK-170,lant3(),k.tete,k.coeur);return}\n    k3ondesCloche"),
("  drawBoss3();\n  drawHits3();","  if(CFK.on&&COL3.cs){const x=CFK[CFK.k],u=x.u=R.time-COL3.cs.t0;x.derriere(ctx,u,R.time,COL3.k.x0,DECK-170);CFK.corps(drawBoss3,x)}else drawBoss3();\n  drawHits3();"),
("const or_=bosse(t,.2,T.foudre+1,.5);if(or_)k3orage(c,tm,or_);","const or_=CFK.on?0:bosse(t,.2,T.foudre+1,.5);if(or_)k3orage(c,tm,or_);const cu=t-T.foudre+1;if(CFK.on)CFK.trempe.derriere(c,cu,t,BX3,D-170);"),
("if(t>T.foudre&&t<T.pas)p.flash=","if(CFK.on)CFK.trempe.fin(p,cu);if(t>T.foudre&&t<T.pas&&!CFK.on)p.flash="),
("const g=colosse(c,t,p);masse(c,t,true);","let g;if(CFK.on&&cu<6.5)CFK.trempe.corps(c,x=>{g=colosse(x,t,p)},cu);else g=colosse(c,t,p);masse(c,t,true);"),
("  k3ondesCloche(c,t-T.foudre+R_CN.bolt.hit-R_CN.bolt.ring,tt,1.35);k3solFendu","  if(CFK.on)CFK.trempe.devant(c,cu,t,BX3,D-170,[0,0],tt,co);else{k3ondesCloche(c,t-T.foudre+R_CN.bolt.hit-R_CN.bolt.ring,tt,1.35);k3solFendu"),
("k3fumee(c,BX3+x,D+y,u-.4-i*.17,6,80+i))}}","k3fumee(c,BX3+x,D+y,u-.4-i*.17,6,80+i))}}}"),
("const e=t>T.foudre&&t<T.foudre+.07?.3:0;","const e=!CFK.on&&t>T.foudre&&t<T.foudre+.07?.3:0;"),
]
