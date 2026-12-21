# points d'accroche : chaque fonction de dessin citée passe par NV quand « Après » est actif (sinon le dessin du jeu)
def wrap(name,args):
  global s
  i=s.index('const D2=(()=>{');k=s.index('function '+name+'('+args+')',i)
  s=s[:k]+'function '+name+'(...a){return NV.on&&NV.'+name+'?NV.'+name+'(...a):'+name+'_0(...a)}\nfunction '+name+'_0('+args+')'+s[k+len('function '+name+'('+args+')'):]
for fn,ar in [('mound','k,t,rg'),('binds','g,t,rg,Bs'),('tellRoots','k,t'),('spike','x,y,u,s,seed'),('ronceJet','src,tgt,d,seed'),('ballDraw','x,y,r,rot,t'),('bindRoots','cxC,gy,ch,u,t0s,fade'),
  ('flame2','c,x,y,h,an,al'),('spike2','c,x,y,h,w,lean,amb'),('whip2','c,Q,ambK'),('leafRain','c,x,y,d,n,seed'),('armQ','c,a,i,u,sap,amb,fall,t'),('acornQ','c,x,y,s,rot,sap')]:
  wrap(fn,ar)
def r2(x,y):
  global s
  i=s.index('const D2=(()=>{');assert s.count(x,i)==1,(x[:80],s.count(x,i));s=s[:i]+s[i:].replace(x,y)
r2('const bindPts=i=>{','const bindPts=i=>{if(NV.on)return NV.bindPts(i);')
r2('const collar=()=>{if(lift<=.2)return;','const collar=()=>{if(lift<=.2)return;if(NV.on)return NV.collar(clp((lift-.2)/.6,0,1),t,rgm);')
r2('if(clip&&lift>.05){X.beginPath()','if(!NV.on&&clip&&lift>.05){X.beginPath()')
r2('const R=CH.draw(X,o);','o.heap=clip?lift:split>0?lift*(1-split):0;o.clipY=(lerp(GY+40,feetY-92,lift*(1-split))-feetY)/sc;const R=CH.draw(X,o);')
r2('CR={ch:cc,top:','NV.CR=CR={ch:cc,top:')
r2('o.lash={k,ph:u*26}','o.lash={k,ph:u*26,r,d:H.map(s=>u-s)}')
r2('o.lash={k:lash.k,ph:lash.ph,tgt:','o.lash={k:lash.k,ph:lash.ph,r:lash.r,d:lash.d,tgt:')
r2('CH.staffDown(X,b,tp,t)}','NV.on?NV.staffFall(X,h,drop,t):CH.staffDown(X,b,tp,t)}')
r2('CH.brokenTine(X,','(NV.on?NV.tine:CH.brokenTine)(X,')
r2('EG.forEach((E,i)=>{if(!E.top)drawEg(E,i)});','EG.forEach((E,i)=>{if(!E.top)drawEg(E,i)});if(NV.on)NV.front(gather,t,rgm);')
r2('EG.forEach((E,i)=>drawEg(E,i));','EG.forEach((E,i)=>drawEg(E,i));if(NV.on)NV.front(gather,t,rgm*(1-split));')
r2('THROWERS=[1,2,6]','THROWERS=[1,2,6],THR2=[4,5]')
r2('THROWERS[Math.floor','(NV.on?THR2:THROWERS)[Math.floor')

r2("PO.raise,r)","(NV.on?NV.PO:PO).raise,r)")
r2("PO.twirl,EIO(win(u,0,.4))","(NV.on?NV.PO:PO).twirl,EIO(win(u,0,.4))")
i0=s.index('const D2=(()=>{');s=s[:i0]+s[i0:].replace("PO.lift,","(NV.on?NV.PO:PO).lift,")
r2("rib(Q,6,4,'#1f160d',GREEN(.7));","(NV.on?NV.chain(X,Q,.7,-u*30):rib(Q,6,4,'#1f160d',GREEN(.7)));")
r2("if(B.r>1&&!B.air){","if(NV.on)B=NV.orb(B,u);if(B.r>1&&(!B.air||NV.on)){")
r2("rib(Q,6,4,'#1f160d',GREEN(.35+.4*B.tether))","(NV.on?NV.chain(X,Q,.3+.4*B.tether,u*6):rib(Q,6,4,'#1f160d',GREEN(.35+.4*B.tether)))")

rep('function miniVortex(th,t,m,nat){if(th.vy==null)return;','function miniVortex(th,t,m,nat){if(th.vy==null)return;if(NV.on&&S.ph===2)return NV.vortex(th,t,m,nat);')

r2("const dx=Math.cos(an)*len*d.sz,dy=Math.sin(an)*len*d.sz;c.save();c.globalAlpha=al;","if(NV.on)return NV.ecl(c,p,an,len,d,al);const dx=Math.cos(an)*len*d.sz,dy=Math.sin(an)*len*d.sz;c.save();c.globalAlpha=al;")

r2(".transformPoint({x:lerp(-56,-40,rz),y:lerp(-64,-176,rz)})",".transformPoint(NV.on?{x:lerp(-170,-228,rz),y:lerp(-40,-196,rz)}:{x:lerp(-56,-40,rz),y:lerp(-64,-176,rz)})")

r2("  rageUnder(t);","  rageUnder(t);if(NV.armVide)NV.armVide(t);")

r2("const drawEg=(E,i)=>{","const drawEg=(E,i)=>{if(NV.on)return NV.eg(i,{t,f,fu,arr,gather,split,rgm,Bt,eyes,rz:raiseOf(i,t),B0:X.getTransform()});")
r2("if(f&&fu>1.0&&fu<5+TZ){const a=","if(NV.on){if(f&&fu>1&&fu<5.8)NV.cordes(fu,t,feetY)}else if(f&&fu>1.0&&fu<5+TZ){const a=")
