# accroches : tout passe par BN.on (Après) ou l'ancien dessin (Avant)
sys.path.insert(0,str(H));from accord import accorder
bois=(H/'bois.js').read_text(encoding='utf-8').replace('/*NAISSANCE*/',(H/'naissance.js').read_text(encoding='utf-8'));bois=accorder(bois)
rep("const D3=(()=>{\n",bois+"\nconst D3=(()=>{\n")
# aiguillage des dessins du boss : D3 prend les fonctions de B3 au chargement
rep("const {drawStag,stagPose,drawStump,stumpPose,arm,chunks,makeChunks,pg,bump,sm,ez,ei,cl,L2,rnd,beat,polyP,strip,bzp,fillP}=B3;",
 "const {stagPose,stumpPose,arm,makeChunks,pg,bump,sm,ez,ei,cl,L2,rnd,beat,polyP,strip,bzp,fillP}=B3;const drawStag=(c,S)=>BN.on?BN.drawStag(c,S):B3.drawStag(c,S),drawStump=(c,S)=>BN.on?BN.drawStump(c,S):B3.drawStump(c,S),chunks=(c,l,t)=>BN.on?BN.chunks(c,l,t):B3.chunks(c,l,t);")
rep("function drawArms(c,S,A,vein){","function drawArms(c,S,A,vein){if(BN.on)return BN.bras2(c,S,A,vein);")
rep("function armDown(c,k){","function armDown(c,k){if(BN.on)return BN.armDown(c,k,STX,STY);")
rep("if(pc)B3.stumpPiece(c,PIECE[0],PIECE[1])","if(pc)(BN.on?BN:B3).stumpPiece(c,PIECE[0],PIECE[1])")
# galop : appui réel, distance parcourue
rep("ph=lt<b?run*5:(lt-b-.9)*1.6;amp=lt<b?36*Math.min(1,run*4):lt>b+.9&&ret<1?18:0}});","ph=lt<b?run*5:(lt-b-.9)*1.6;amp=lt<b?36*Math.min(1,run*4):lt>b+.9&&ret<1?18:0;if(BN.on){gR=lt>=b;gP=lt<b?.42+Math.abs(x-x0)/.84/190:.1+Math.abs(x-(CX-170))/.84/72}}});")
rep("let x=CX,low=0,pitch=0,feet=","let gR=false,gP=0,x=CX,low=0,pitch=0,feet=")
rep("feet:amp>0?gallop(ph,amp):feet})","feet:amp>0?(BN.on?BN.foulee(gP,(gR?22:40)*Math.min(1,amp/(gR?18:30)),1,gR):gallop(ph,amp)):feet,gal:BN.on&&amp>0&&!gR?Math.min(1,amp/30):0,gp:gP,run:amp>0})")
rep("if(amp>0)P.feet=gallop(ph,amp);else P.feet={}}}","if(amp>0){if(BN.on){const gR=lt>=b,gP=gR?.1+Math.abs(P.x-(CX-170))/.84/72:.42+Math.abs(P.x-CX)/.84/190;P.feet=BN.foulee(gP,(gR?22:40)*Math.min(1,amp/(gR?18:30)),1,gR);P.gal=gR?0:Math.min(1,amp/30);P.gp=gP}else P.feet=gallop(ph,amp)}else P.feet={}}}")

# fantômes de la charge : refaits quand on bascule Avant / Après
rep("let GHOST=null;\n","let GHOST=null;const raz=()=>{GHOST=null};\n")
rep("return{draw,over,cam,SC,ctrTime,","return{raz,draw,over,cam,SC,ctrTime,")

# ---- sorts et contres : SN prend la main sur les dessins, mêmes signatures ----
sorts=accorder((H/'sorts.js').read_text(encoding='utf-8'))
rep("\nreturn{raz,draw,over,cam,SC,ctrTime,","\n"+sorts+"\nreturn{raz,draw,over,cam,SC,ctrTime,") if s.count("\nreturn{raz,draw,over,cam,SC,ctrTime,")==1 else None
import re as _re
i0=s.index("const D3=(()=>{");i1=s.index("const SN=(()=>{")
def route(nm,args,call=None):
    global s,i1
    k="function "+nm+"("+args+"){"
    n=s.count(k,i0,i1);assert n==1,(nm,n)
    a=s.index(k,i0);body=k+"if(BN.on)return SN."+(call or nm+"("+_re.sub(r"=[^,]*","",args)+")")+";"
    s=s[:a]+body+s[a+len(k):];i1+=len(body)-len(k)
for nm,ar in [("shards","c,x,y,d,n,cols,v,seed,dir,spr"),("spike","c,x,d,h"),("onde","c,x"),("etau","c,u,sq,T"),("petals","c,T,a,b,from,wil"),("storm","c,T,k"),("leaf","c,x,y,s,rot,col"),("blossom","c,x,y,s,a"),("sapling","c,x,gy,g,wh,T,seed,hh"),("acorn","c,x,y,s,rot"),("puffball","c,x,gy,g,sw,b"),("spores","c,x,y,d,tx"),("firefly","c,x,y,a"),("bramble","c,u,T,sq,bare"),("branchArc","c,u,T,down"),("seveSol","c,x0,x1,lt,t0,ti"),("gust","c,d,big,seed,bare"),("ghost","c,x,y,s,ph,al"),("flowerA","c,x,y,r,rot,al"),("vesseL","c,x,y,r,rot"),("tornado","c,x,gy,h,w,T,ch,al")]:
    route(nm,ar)
route("leafA","c,x,y,s,rot,col,a","leaf(c,x,y,s,rot,col,a)")
rep("else if(sh==='flame')flammeA(c,x,y+s*.9","else if(BN.on&&(sh==='dot'||sh==='tri'))SN.chip(c,sh,col,x,y,s,rot);else if(sh==='flame')flammeA(c,x,y+s*.9")
# la racine qui pousse le Porteur
rep("if(rk>0){const tip=[px+16,y-40],b=[STX-160,STY+4],P=","if(rk>0&&BN.on)SN.pousse(c,[px+16,y-40],[STX-160,STY+4],rk,T);else if(rk>0){const tip=[px+16,y-40],b=[STX-160,STY+4],P=")
# les pétales de la boule partent des vraies fleurs de la ramure
rep("return[hd[0]+(R[0]-.5)*120,hd[1]+(R[1]-.5)*70,R[2]*6,3+R[3]*2,1]","if(BN.on&&BN.BM.list.length){const f=BN.BM.list[(i*5)%BN.BM.list.length];return[f.x,f.y,R[2]*6,5+R[3]*2,1]}return[hd[0]+(R[0]-.5)*120,hd[1]+(R[1]-.5)*70,R[2]*6,3+R[3]*2,1]")
rep("return[530+(R[0]-.5)*80-R[2]*40,170+(R[1]-.5)*60,R[2]*6,3+R[3]*2,1]","if(BN.on&&BN.BM.list.length){const f=BN.BM.list[(i*5)%BN.BM.list.length];return[f.x,f.y,R[2]*6,5+R[3]*2,1]}return[530+(R[0]-.5)*80-R[2]*40,170+(R[1]-.5)*60,R[2]*6,3+R[3]*2,1]")
rep("petal:{cols:['#ece08c','#d8a85a','#f2e8b0'],sh:'leaf'","petal:{cols:['#ece08c','#d8a85a','#f2e8b0'],sh:'petal'")
rep("if(sh==='leaf')leaf(c,x,y,s,rot,col);","if(BN.on&&sh==='petal')SN.petale(c,x,y,s,rot,i);else if(sh==='leaf'||sh==='petal')leaf(c,x,y,s,rot,col);")
# contre de la ronce, arche, floraison : la même matière
rep("if(Q.length<2)return;c.save();c.globalAlpha=k*(back?.55:1);","if(Q.length<2)return;if(BN.on){c.save();c.globalAlpha=k;SN.ronce(c,Q,back?3.4:5.6,T,{seed:7,p:back?BN.EO:SN.RON,nu:1,warm:back?0:.9*ta});if(!back&&ta>0){c.globalAlpha=k*ta;BN.tr(c,Q.map(q=>[q[0],q[1]-1.5]),'rgba(255,222,140,.9)',1.6)}c.restore();return}c.save();c.globalAlpha=k*(back?.55:1);")
rep("[p[0]+22,p[1]-Math.sin(a)*6]];c.strokeStyle='#22200f'","[p[0]+22,p[1]-Math.sin(a)*6]];if(BN.on){SN.ronce(c,BN.sp(P,4),5,T,{seed:x|0,nu:1});amber(c,P,1.6,ig);return}c.strokeStyle='#22200f'")
rep("P=BRC.slice(0,keep),p=polyP(strip(P,34,8,1));c.fillStyle","P=BRC.slice(0,keep),p=polyP(strip(P,34,8,1));if(BN.on){const Q=SN.brP(1,1-sink);SN.rameau(c,Q,1,T,amb);SN.motte(c,BRC[0][0],GYW+7,1-sink*.6,70,17)}else{c.fillStyle")
rep("if(amb>=1)amber(c,P,1.6,.7)}}","if(amb>=1)amber(c,P,1.6,.7)}}}")
rep("P=bzp(A,M,B,20),p=polyP(strip(P,46,16,1));c.fillStyle='#2c2c1d'","P=bzp(A,M,B,20),p=polyP(strip(P,46,16,1));if(BN.on){const al=1-pg(d,.4,1);BN.rub(c,P.map((q,i)=>[q[0]+7*Math.cos(i*.7),q[1]+6]),[17,14,12,14,17],BN.EO,{n:2,seed:4,li:.6,sec:1});BN.rub(c,P,[20,16,13,15,19],BN.EC,{n:3,seed:5,nl:1,li:.7,rim:1.3,warm:.8*al,sec:1});for(let i=3;i<18;i+=3)BN.doigt?BN.rub(c,BN.sp([P[i],[P[i][0]-3,P[i][1]-10*up],[P[i][0]+4,P[i][1]-22*up]],3),[5,3.4,.4],BN.EC,{li:.8}):0;BN.tr(c,P.slice(1,12).map(q=>[q[0]-6,q[1]-4]),'rgba(255,222,140,'+al+')',2.4);SN.motte(c,A[0],CY+4,1,70,3);SN.motte(c,B[0],CY+4,1,70,4)}else{c.fillStyle='#2c2c1d'")
rep("c.moveTo(q[0]-4,q[1]);c.lineTo(q[0]-12,q[1]-10);c.lineTo(q[0]+2,q[1]-4);c.fill()}}\n","c.moveTo(q[0]-4,q[1]);c.lineTo(q[0]-12,q[1]-10);c.lineTo(q[0]+2,q[1]-4);c.fill()}}}\n")
rep("c.rotate(rot);c.fillStyle=B3.PET[i%3];c.beginPath();c.ellipse(0,0,s,s*.55,0,0,TAU);c.fill();const a=","c.rotate(rot);if(BN.on)SN.petale(c,0,0,s*1.1,u*3+i,i,0,u2<CF.lift[0]?am:1-pg(u2,CF.hit+.2,CF.hit+.9));c.fillStyle=B3.PET[i%3];c.beginPath();c.ellipse(0,0,s,s*.55,0,0,TAU);if(!BN.on)c.fill();const a=")
# la lanterne du cerf : la nouvelle, éteinte
rep("B3.lantern(c,x,y-14,1.1,r,{})}","if(BN.on)LB.drawLantern(c,x,y-14,0,null,r,0);else B3.lantern(c,x,y-14,1.1,r,{})}")

rep("if(a>0){c.strokeStyle='rgba(255,214,120,'+a+')';c.lineWidth=1.4;c.stroke()}c.restore()}\n","if(a>0&&!BN.on){c.strokeStyle='rgba(255,214,120,'+a+')';c.lineWidth=1.4;c.stroke()}c.restore()}\n")
rep("if(d>-.45&&d<.5){if(d<0){","if(d>-.45&&d<.5){if(d<0&&BN.on)SN.fente(c,SHIELD[0]-6,GYW+8,pg(d,-.45,-.1));else if(d<0){")
rep("if(db)chunks(c,DEBRIS,db.debris);c.restore()}}","if(db)chunks(c,DEBRIS,db.debris);c.restore();if(BN.on&&sh_&&sk>0)SN.enfouir(c,sk,1-sm(pg(sk,.75,1)))}}")

# la naissance du cerf : une seule scène, de la foudre au brame
rep("boss:c=>{if(lt<ts){const S=stumpPose({t:T,antRise:TRZ.antSink(lt,ts)","boss:c=>{if(BN.on&&lt>=ca+CT.hit){BN.naissance(c,lt-ca-CT.hit,T,{stumpPose,armsRest,STX,STY,CX,CY});return}if(lt<ts){const S=stumpPose({t:T,antRise:BN.on?0:TRZ.antSink(lt,ts)")
rep("releaseFx(c,lt,H_,'bark');contre(c,lt,ca,L,TRUNK,'tir',105,{big:1,r:70})}})});","releaseFx(c,lt,H_,'bark');contre(c,lt,ca,L,TRUNK,'tir',105,{big:1,r:70});if(BN.on)BN.eclatsN(c,lt-ca-CT.hit,{shards,STX,STY,CX,CY})}})});")

# le fond proposé par le fil des décors (planche c3-fonds-cines), pour juger l'accord des couleurs
rep('draw:(c,t,o)=>DV.draw(c,t,o),front,','draw:(c,t,o)=>(NV.on?DV2:DV).draw(c,t,o),front:c=>NV.on?DV2.front(c):front(c),')
rep("BRG.ts=performance.now();DV.ring(a)}","BRG.ts=performance.now();DV.ring(a);DV2.ring(a)}")
rep("const BRANCH=(()=>{const COL='#0a110d',","const BRANCH=(()=>{const COL={toString:()=>NV.on?DV2.pal().fg[0]:'#0a110d'},")
rep("const DEC=(()=>{\n","const NV={on:true};\nconst DEC=(()=>{\n")

# le vortex du tenir : même mécanique (la boule grossit à mesure que les éléments s'y rangent), mieux lisible devant le cerf
rep("let VXS=[],VK=1;","const RB=()=>VT.rb*(BN.on&&VK===1?1.2:1);let VXS=[],VK=1;")
rep("rr=VT.rb*VK*","rr=RB()*VK*")
rep("const rk=VT.rb*VK*B.sc*(.3+.7*k);","const nv=BN.on&&!o.small,rk=RB()*VK*B.sc*(nv?.22+.78*k:.3+.7*k),nk=nv&&on?sm(pg(lt,st.ch,st.ch+.22)):0;if(nk>0)SN.tourbillon(c,o.mat,M.cols,B.C,rk,k,nk,lt,B.full?1:0,VT.spin);")
rep("r0=VT.rb*VK*B0.sc*(.3+.7*k0)","r0=RB()*VK*B0.sc*(BN.on&&!o.small?.22+.78*k0:.3+.7*k0)")
rep("if(on&&k>0)noyauDessus(c,o.mat,B.C[0],B.C[1],rk,B.full?B.cr:0,o.seed);","if(on&&k>0)noyauDessus(c,o.mat,B.C[0],B.C[1],rk,B.full?B.cr:0,o.seed);if(nk>0&&k>0)SN.bord(c,B.C,rk,nk,B.full?1:0,lt);")
rep("const V=vset(key,o),M=VMAT[o.mat]||VMAT.dust,N=o.N,res=st&&st.res","const V=vset(key,o),M=BN.on&&SN.VM[o.mat]?Object.assign({},VMAT[o.mat],SN.VM[o.mat]):VMAT[o.mat]||VMAT.dust,N=o.N,res=st&&st.res")
rep("C:full?[BALL[0]+Math.sin(t*70)*1.6,BALL[1]+Math.cos(t*83)*1.1]:BALL","C:full?[BALL[0]+Math.sin(t*70)*(BN.on?3:1.6),BALL[1]+Math.cos(t*83)*(BN.on?2.2:1.1)]:BALL")
# le cerf ne marche plus sur le Veilleur : il s'arrête quand ses bois touchent le dôme
s=s.replace("CX-232,ei(run)","CX-(BN.on?158:232),ei(run)").replace("lerp(CX-232,CX-170,rec)","lerp(CX-(BN.on?158:232),CX-(BN.on?118:170),rec)")
rep("LOWER(low*1.15,0));P.vein=low*.5;","LOWER(low*1.15,0));P.vein=low*.5;if(BN.on)P.x+=84*low;")
rep("if(low>.3)petals(c,T*1.4,0,.5,[x-170,CY-330],0);","{const hv=BN.on?VXS.reduce((m,h)=>h.ch!=null?Math.max(m,sm(pg(lt,h.ch,h.ch+.25))):m,0):0;if(low>.3&&hv<1){c.save();c.globalAlpha*=1-hv;petals(c,T*1.4,0,.5,[x-170,CY-330],0);c.restore()}}")
rep("lerp(n[3],s*(1-.25*v[2]),w)","lerp(n[3],s*(BN.on&&!o.small?1.2+.2*v[2]:1-.25*v[2]),w)")
rep("return[v[0],v[1],v[3]*2,s*.8,1]","return[v[0],v[1],v[3]*2,s*(BN.on&&!o.small?1.3:.8),1]")
