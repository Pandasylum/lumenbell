# C2 : accroches (aucune forme redessinée). Après (LIS2.on) :
#  - la lueur intérieure des cloches (creux des étages, lèvre de la tête) reste DANS la pièce : aujourd'hui elle déborde en nuage translucide
#    sous chaque étage (on voit le fond à travers le bassin de l'Ancien et entre les étages du Phare) ;
#  - le reste ne bouge pas (l'Ancien a déjà un seul liseré ; le Phare reste un assemblage de pièces portées par la méduse : c'est son récit).
rep("function bronze(x0,x1){","""const LIS2={on:true,fr:[],
  glowIn(c,x,y,r,rgb,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(.35,`rgba(${rgb},${a*.4})`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)},
  set(){for(const f of LIS2.fr)try{f()}catch(e){}}};
function bronze(x0,x1){""")
rep("globalCompositeOperation='source-atop';glow(c,","globalCompositeOperation='source-atop';(LIS2.on?LIS2.glowIn:glow)(c,",6)
rep("LB.mem.set('phare',{uses:['menu','intro','outro','p3'],free:()=>{L=null;TR.free();CDA.free()}});","LIS2.fr.push(()=>{L=null;TR.free();CDA.free()});LB.mem.set('phare',{uses:['menu','intro','outro','p3'],free:()=>{L=null;TR.free();CDA.free()}});")
rep("LB.mem.set('sansfond',{uses:['p3','menu'],free:()=>{L=null;TR.free()}});","LIS2.fr.push(()=>{L=null;TR.free()});LB.mem.set('sansfond',{uses:['p3','menu'],free:()=>{L=null;TR.free()}});")
rep("function blit(e,ga){","function blit(e,ga){if(e===B1)LIS2.B1=e;")
rep("const PC={","const PC=LIS2.PC={",2)
