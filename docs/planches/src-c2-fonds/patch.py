# Points d'accroche dans le chapitre construit (exécuté par build.py : rep, H).
rd=lambda f:(H/f).read_text(encoding='utf-8')
# la salle des miroirs vit dans la portée de DEC (17-decors.js) ; PL est lu au moment de dessiner
rep("return{T,SALLE,CALE:CALE_D,RECIFS};",rd('salle-outils.js')+rd('salle.js')+"return{T,SALLE,SALLE2,CALE:CALE_D,RECIFS};")
# Phase I : l'eau reflète en ondulant (bandes d'un reflet réduit) et laisse voir les dalles éclairées
rep("try{ctx.drawImage(c,0,Math.round((GY-h)*sc),LB.ailes.rw(c),Math.round(h*sc),-E,-h,W+2*E,h)}catch(e){}ctx.restore()}","try{if(PL.on())refletOnde(c,sc,h,E);else ctx.drawImage(c,0,Math.round((GY-h)*sc),LB.ailes.rw(c),Math.round(h*sc),-E,-h,W+2*E,h)}catch(e){}ctx.restore()}")
rep("g.addColorStop(0,'rgba(20,80,82,.18)');g.addColorStop(1,'rgba(2,8,9,.75)');ctx.fillStyle=g;ctx.fillRect(-E,GY,W+2*E,H-GY);","g.addColorStop(0,PL.on()?'rgba(20,80,92,.06)':'rgba(20,80,82,.18)');g.addColorStop(1,PL.on()?'rgba(2,9,18,.46)':'rgba(2,8,9,.75)');ctx.fillStyle=g;ctx.fillRect(-E,GY,W+2*E,H-GY);")
rep("function mirrorFloor(){","""let REF_=null;const REF_T={n:16,k:.6,f:1.5,amp:[.5,5]};
function refletOnde(c,sc,h,E){const T=REF_T,bw=Math.round(LB.ailes.rw(c)*T.k),bh=Math.round(h*.5*sc*T.k);if(!REF_)REF_=document.createElement('canvas');if(REF_.width!==bw||REF_.height!==bh){REF_.width=bw;REF_.height=bh}
  const x=REF_.getContext('2d');x.globalCompositeOperation='copy';x.setTransform(1,0,0,-1,0,bh);x.drawImage(c,0,Math.round((GY-h)*sc),LB.ailes.rw(c),Math.round(h*sc),0,0,bw,bh);
  const tm=LB.motion.reduced()?0:rt,H2=h*.5;ctx.scale(1,-2);   /* l'appelant a posé translate(0,GY) scale(1,-.5) : on revient au repère droit */
  for(let i=0;i<T.n;i++){const u=i/T.n,a=T.amp[0]+(T.amp[1]-T.amp[0])*u*u,dx=Math.sin(tm*T.f+i*1.15)*a+Math.sin(tm*T.f*.6-i*.7)*a*.6;ctx.drawImage(REF_,0,Math.floor(u*bh),bw,Math.ceil(bh/T.n),-E+dx-3,u*H2,W+2*E+6,H2/T.n+.5)}}
function mirrorFloor(){""")
# Cinématiques : les pièces du jeu gardées telles quelles sont rendues accessibles à la planche
rep("return(nom,i,t)=>{i=Math.max(0,Math.min(4,i|0));const c=ctx;c.save();   // t < 0 au rejeu : plan 1","const Mx=(nom,i,t)=>{i=Math.max(0,Math.min(4,i|0));const c=ctx;c.save();   // t < 0 au rejeu : plan 1")
rep("c.restore();vignette(c);c.restore()}};","c.restore();vignette(c);c.restore()};Mx.X={decombres,sansFond,cerf,FIXES};return Mx};")
rep("free:()=>{M=null}}})();","free:()=>{M=null},X:()=>(M||(M=bati())).X}})();")
# Phase II, entrée par la trappe : le plafond de la ciné devient celui de la cale redessinée
rep("function plafond(){const a=LB.ailes.X,","function plafond(){if(PL.on()){ctx.save();ctx.translate(-DX,0);PL.CALE.plafond(ctx);ctx.restore();return}const a=LB.ailes.X,")
# la fente en zigzag de la Lame de fond : le mur détruit la remplace (Après seulement)
rep("d=L.dt,u=t-d,fis=sm_(t,2.0,.28)","d=L.dt,u=t-d,fis=PL.on()?0:sm_(t,2.0,.28)")
# Phase II : les cloches pendues ont la rouille et le volume de l'Ancien redessiné
rep("return DA2.plane('p1','cloche'+i,SC,()=>bgCache(","const N_=PL.on();return DA2.plane('p1','cloche'+(N_?'n':'')+i,SC,()=>bgCache(")
rep("5*s+2,'#4a2c24','#a06a50')","5*s+2,N_?'#241d1f':'#4a2c24',N_?'#867060':'#a06a50')")
rep("c.rotate((i%2?1:-1)*.07);c.scale(s,s);","c.rotate((i%2?1:-1)*.07);c.scale(s,s);if(N_){PL.pendue(c,x<LANT.x?1:-1,90+i);c.restore();return}")
