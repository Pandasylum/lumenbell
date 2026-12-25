# Planche « La septième tour » : le vrai hub du jeu (site/index.html), avec la scène et la tour ajoutées par-dessus.
# Usage : python3 build.py <dépôt> <page du hub> [planche.html]. Lit le dépôt, ne l'écrit pas.
import sys,pathlib,base64,gzip
H=pathlib.Path(__file__).resolve().parent;R=pathlib.Path(sys.argv[1]);rd=lambda f:(H/f).read_text(encoding='utf-8')
s=(R/'site/index.html').read_text(encoding='utf-8')
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
rep('<link rel="stylesheet" href="fonts.css">','<style id="polices">'+(R/'site/fonts.css').read_text(encoding='utf-8')+'<'+'/style>')
# sons communs ajoutés au hub
son=lambda k:'"%s":"%s",'%(k,base64.b64encode((R/'shared/sounds'/(k+'.mp3')).read_bytes()).decode())
rep('window.LB_SND={','window.LB_SND={'+''.join(map(son,['lampe-eteinte','sourd-profond','grondement','grosse-cloche'])))
# chapitres : les quatre qui manquent, pour voir le hub après la fin du C6
rep("LB.feats.tours(Math.max(...HUB_CH.filter(c=>!c.soon).map(c=>c.n)));","LB.feats.tours(3);for(const [n,t,r,v,l] of [[4,'Frostbound',.667,.6,1100],[5,'Ashen Vigil',.561,.7,1300],[6,'The Breach',.5,.85,2400],[7,'The First Bell',.42,1.1,9000]])if(!HUB_CH.some(c=>c.n===n))HUB_CH.push({n,title:t,path:'#',bell:{rate:r,vol:v,lp:l}});Object.assign(LB.CH_COL,{6:'#bb8bff',7:'#ffffff'});")
rep("  towers:6, ","  towers:7, ")
rep("n%geo.towers.length","n%6")
rep("HUB_T.towers).map((a,i)=>{const r=a","6).map((a,i)=>{const r=a",2)
S7="towers.push({n:7,x:cen.x,y:cen.y+%s,s:H*%s/372,depth:.5,h:372*H*%s/372,w:86*H*%s/372});"
rep("  return{aff:true,L,ox,towers,cen,ord:A.ord,",S7%('0','.555','.555','.555')+"\n  return{aff:true,L,ox,towers,cen,ord:[[0,3],[0,2],[1,4],[-1,6],[-1,1],[2,5],[-1,0]],")
rep("  return{ord:[[0,2,3],[1,1,4],[2,0,5]],towers,",S7%('0','.42','.42','.42')+"\n  return{ord:[[0,2,3],[1,1,4],[-1,6],[2,0,5]],towers,")
rep("st[n]=!open?'closed'","st[n]=!open||n===7&&!RV.out?'closed'")
rep("function endSeen(n){return LB.store.get('lb-ch'+n+'-end','0')==='1'}","function endSeen(n){return n<=PLN.fini}")
rep("function readLit(){","function readLit(){return [1,2,3,4,5,6];")
rep("const backN=+params.get(LB.HUB.back)||0;","const backN=1;")
rep("location.href=c.path+'?from='+LB.HUB.from","PLN.retour()")
rep("function vfxIdle(){if(","function vfxIdle(){if(RV.on||")
rep("function open(n,quiet){","function open(n,quiet){if(RV.on)return;")
# dessin
rep("const HB=(()=>{",rd('scene.js')+"const HB=(()=>{")
rep("return{draw,cote,amas,bancN}})();",rd('septieme.js')+"return{draw,cote,amas,bancN}})();")
rep("for(const q of [...t].sort((a,b)=>a.y-b.y))Y.push","for(const q of t.slice(0,6).sort((a,b)=>a.y-b.y))Y.push")
rep("function tour(t){const {n,s,depth}=t,st=shown[n],","function tour(t,off){if(t.n===7)return tour7(t);const {n,s,depth}=t,st=off?'done':shown[n],")
rep("const lum=fenetre(c,n,st,eye)","const lum=fenetre(c,n,off?'closed':st,eye)")
rep("function tours(){twr=geo.towers.map(tour)}","function tours(){twr=geo.towers.map(t=>tour(t));twrN=null}")
rep("rempart();sprites();","rempart();sprites();sprites7();fgN=null;")
rep("  if(entieres<=0&&","  if(RV.on){entieres=2;if(!twrN)twrN=geo.towers.slice(0,6).map(t=>tour(t,1));if(!fgN)nuitFg()}\n  if(entieres<=0&&")
rep("vfxBase();c.scale(D,D);","vfxBase();c.scale(D,D);{const v=RV.vue();if(v){const z=v.z;c.translate(geo.cen.x*(1-z)+v.x*geo.cen.u*.7,geo.cen.y*(1-z)+v.y*geo.cen.u*.7);c.scale(z,z)}}")
rep("  {const b=R?null:vol(),K=T_.oiseaux;","  if(RV.on)voile7(c);\n  {const b=R?null:vol(),K=T_.oiseaux;")
rep("q.y+b*q.z*.07,q.w,q.h)}};\n","q.y+b*q.z*.07,q.w,q.h);if(RV.on)onde7(c,q.at,ri+1<rows.length?rows[ri+1].at:1e9)}};\n")
rep("pos=i=>[geo.towers[i].x+par(geo.towers[i])];","pos=i=>[geo.towers[i].x+par(geo.towers[i])];P7=par;")
rep("    if(gi===2){const p=R?","    if(gi===2&&!RV.out&&!RV.on){const p=R?")
rep("    for(const i of pr){const t0=","    for(const i of pr){if(i===6){septieme(c,par(geo.towers[6]));continue}const t0=")
rep("else c.drawImage(img.e,x+img.ox,y+img.oy,img.w,img.h);\n      if(on){","else c.drawImage(img.e,x+img.ox,y+img.oy,img.w,img.h);const l7=RV.L(n);if(RV.on&&l7<1){const k=twrN[i];c.globalAlpha=1-l7;c.drawImage(k.e,x+k.ox,y+k.oy,k.w,k.h);c.globalAlpha=1}\n      if(on){")
rep("rgbOf(col),.34*a);","rgbOf(col),.34*a*l7);")
rep("clocheD(c,x,y,s,n,on);","clocheD(c,x,y,s,n,on&&l7>.4);")
rep("c.strokeStyle=on?css(LB.CH_COL[a.n],.75):","const l7=Math.min(RV.L(a.n),RV.L(b.n));if(on&&l7<1){c.strokeStyle='rgba(214,224,250,.1)';c.lineWidth=1.1;c.beginPath();c.moveTo(X0,Y0);c.quadraticCurveTo(mxx,my,X1,Y1);c.stroke()}if(on&&l7<=.01)continue;c.strokeStyle=on?css(LB.CH_COL[a.n],.75*l7):")
rep("Math.sin(v*Math.PI)*.9);c.beginPath()","Math.sin(v*Math.PI)*.9*l7);c.beginPath()")
rep("  if(vu(0,RP.y0-2,W,H))LB.vol.pose(","  if(RV.on){penombre(c,par);point7(c,o)}\n  if(vu(0,RP.y0-2,W,H))LB.vol.pose(")
rep("RP.y0,fg.w,fg.h);const al=R?","RP.y0,fg.w,fg.h);if(RV.on){const n=RV.nuit();if(n>.004){c.globalAlpha=n;LB.vol.pose(c,fgN,fg.bx,-fg.mg+of,RP.y0,fg.w,fg.h);c.globalAlpha=1}}const al=R?")
rep("LB.audio.play(k,{bus:g.amb,","LB.audio.play(k,{bus:RV.bus(k,g),")
# le hub est dans un cadre : un clic sur la page autour ne doit pas couper le son
rep("function background(off){bg=off;","function background(off){off=off&&document.hidden;bg=off;")
# boucle, pilotage
rep("function frame(now){T=now/1000;","function frame(now){if(window.__fige)return;const d7=Math.min(.1,Math.max(0,now/1000-T));T=now/1000;RV.pas(d7);")
rep("LB.hubStart=start;","""LB.hubStart=start;LB.lang.set('fr');PLN.son=()=>{LB.audio.prime();if(!amb.on)amb.start()};PLN.RV=RV;PLN.LB=LB;PLN.C=RV_T;PLN.retour=()=>{vfx.enter=null;leaving=false;$('hub').classList.remove('vfx-leave');$('hcard').classList.remove('vfx-out');close(false);amb.start()};
PLN.va=(v,t)=>{PLN.fini=v==='avant'?5:6;if(v==='scene')RV.jouer(t||0);else RV.poser(v==='apres');PLN.vue=v};PLN.dessine=(t7,t)=>{T=t;if(t7!=null){RV.t=t7;RV.cale()}if(!geo)layout();HB.draw()};PLN.ouvre=n=>open(n);""")
rep("</style>\n</head>",".hhead,.gear,#tutoBtn,#featBtn,.hfoot{opacity:var(--ui7,1)}html.r7 .hhead,html.r7 .gear,html.r7 .tpill,html.r7 .hfoot{opacity:var(--ui7,1)!important;transition:none!important;pointer-events:none}\n</style>\n</head>")
s=s.replace('<script>',"<script>window.PLN={fini:5,vue:'avant'};</script><script>",1)
pathlib.Path(sys.argv[2]).write_text(s,encoding='utf-8')
if len(sys.argv)>3:
    z=base64.b64encode(gzip.compress(s.encode(),9,mtime=0)).decode();p=rd('planche.html');assert p.count('/*PAGE*/')==1
    pathlib.Path(sys.argv[3]).write_text(p.replace('/*PAGE*/','const PAGE="'+z+'";'),encoding='utf-8')
