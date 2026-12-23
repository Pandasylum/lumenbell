TITRE='Blessures du Chef aux Ramures'
sub("RAM.chef=(c,o,I)=>{",rd('chef_corps.js')+"RAM.chef=(c,o,I)=>{CB.set(o.brk);")
sub("bake(c,'torso',[-62,-140,130,190],torso);","bake(c,...CB.v('torso',[-62,-140,130,190],torso));")
sub("bake(c,'mantle',[-66,-160,150,110],mantle);","bake(c,...CB.v('mantle',[-66,-160,150,110],mantle));CB.pend(c,t,lean);")
sub("bake(c,'paul',[-46,-66,96,122],paul)","bake(c,...CB.v('paul',[-46,-66,96,122],paul))")
sub("seg(c,'uaN',[-28,-32,124,66],upArm(0),","seg(c,...CB.v('uaN',[-28,-32,124,66],upArm(0)),")
sub("seg(c,'faN',[-22,-32,112,64],foArm(0),","seg(c,...CB.v('faN',[-22,-32,112,64],foArm(0)),")
sub("seg(c,'faF',[-22,-32,112,64],foArm(1),","seg(c,...CB.v('faF',[-22,-32,112,64],foArm(1)),")
sub("c.rotate(ja);bake(c,'jaw',[-50,-16,72,58],jawP);","c.rotate(ja-(CB.n()>1?.2+.04*Math.sin(t*3.1):0));bake(c,...CB.v('jaw',[-50,-16,72,58],jawP));")
sub("bake(c,'mask',[-44,-50,76,84],mask);","bake(c,...CB.v('mask',[-44,-50,76,84],mask));if(CB.n()){CB.goutte(c,12,8,t,.2,70);if(CB.n()>1)CB.goutte(c,-19,6,t,.65,70)}")
sub("eye(c,-22.6,-10,3.6,2.5,","eye(c,CB.n()>1?-17:-22.6,-10,CB.n()>1?4.2:3.6,2.5,")
# l'autre ramure : brisée à son tour au niveau 2
sub("bake(c,'ant'+(f?1+(Bn.cas||0):0),","bake(c,'ant'+(f?1+(Bn.cas||0):Bn.cas?'F':0),")
sub("ant(I.BF,false,1.3,RAM._kf||(RAM._kf={}));","ant(I.BF,false,1.3,I.BF.k||(I.BF.k={}));")
sub("const draw=(c,o)=>RAM.chef(c,o,{BN:BR[o.brk|0],BF});","const BF2={base:BF.base,pts:[[34,-52],[66,-69],[80,-80]],w:BF.w,wf:17,cas:1,tines:[[.26,-2.55,40,11],[.74,-1.75,56,10]]};const draw=(c,o)=>RAM.chef(c,o,{BN:BR[o.brk|0],BF:window.__AV&&(o.brk|0)>1?BF2:BF});")
# posture et choc
sub("P.brk=ramureN(t,ko);","P.brk=ramureN(t,ko);const uB=P.brk?t-ramureT(P.brk,ko):-1;if(!arr&&!f&&!ko)P=RAM.CB.pose(P,t,P.brk,uB>4?-1:uB,!!gr||!!S.roar);")
sub("  ramureTombe(t,ko);\n","  ramureTombe(t,ko);RAM.CB.choc(X,t,P.brk,uB,CR.head,GY);\n")
