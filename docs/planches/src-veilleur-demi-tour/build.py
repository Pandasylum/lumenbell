# Demi-tour du Veilleur au hub : la vraie page du hub (site/index.html) avec le demi-tour glissé dans le Veilleur commun.
# Usage : python3 build.py <dépôt> <planche.html> [page seule.html]. Lit le dépôt, ne l'écrit pas.
import sys,pathlib,base64,gzip
H=pathlib.Path(__file__).resolve().parent;R=pathlib.Path(sys.argv[1]);rd=lambda f:(H/f).read_text(encoding='utf-8')
def rep(s,a,b,k=1):
    assert s.count(a)==k,(s.count(a),a[:90]);return s.replace(a,b)
def page():
    s=(R/'site/index.html').read_text(encoding='utf-8')
    # --- shared/js/20-watcher.js
    s=rep(s,"  LB.drawWatcher=(c,x,y,pose,t,opt)=>{",rd('tour.js')+"  LB.drawWatcher=(c,x,y,pose,t,opt)=>{")
    s=rep(s,"  function cape(c,p,rim){","  function cape(c,p,rim,dbl){")
    G="    c.strokeStyle='rgba(214,172,96,.85)';c.lineWidth=2;c.beginPath();const u=(K,q)"
    s=rep(s,G,"    if(dbl>.01){c.fillStyle='rgba(6,7,30,'+.5*dbl+')';c.fillRect(-150,-120,300,130)}\n"+G)
    s=rep(s,"    let LC=null;veilleur(c,Gb,m,","""    let LC=null;const tu=o.tour;
    if(tu&&tu.on){if(tu.neuf||!m.pan){tu.neuf=false;m.pan={};m.pan[-tu.dir]=m.cp;m.tp=m.lx0=null;m.sj=m.sjv=m.pl=m.plv=0}LC=veilleurT(c,Gb,m,t,rm?0:dt,rim,mL,tu,{gl,col,lamp})}
    else{if(tu&&tu.fini){tu.fini=false;if(m.pan){const d=tu.dir;m.cp=m.pan[d];m.pan=null;m.ac=0;m.tx+=m.sj*d;m.vtx=(m.vtx||0)+m.sjv*d;if(s){s.sw=Math.max(-.32,Math.min(.32,m.pl*d));s.sv=m.plv*d;G.lampe+=s.sw}}}
    veilleur(c,Gb,m,""")
    s=rep(s,"g.beam.w,g.beam.al);c.restore()}});","g.beam.w,g.beam.al);c.restore()}})}")
    # --- site/src/js/09-hub-scene.js : le Veilleur, sa lumière au sol et son halo ; rien d'autre
    s=rep(s,"l=chaude(face);c.globalAlpha=R?1:.92+.08*Math.sin(T*5.1)*Math.sin(T*3.3+1);c.drawImage(l,l.x+of,l.y,l.w,l.h);c.globalAlpha=1;",
      "nv=window.PLN.apres,TW=PLN.tv?PLN.tv(T):T;if(!VT)VT=LB.watcherTour(face);if(nv)VT.va(face,TW);const fl=nv?(VT.at(TW),VT.p):face,al=R?1:.92+.08*Math.sin(T*5.1)*Math.sin(T*3.3+1);for(const z of[1,-1]){const w=(1+fl*z)/2;if(w<.01)continue;const l=chaude(z);c.globalAlpha=al*w;c.drawImage(l,l.x+of,l.y,l.w,l.h)}c.globalAlpha=1;")
    s=rep(s,"glow(c,vp.x+of+face*60*S2,","glow(c,vp.x+of+fl*60*S2,")
    s=rep(s,"c.save();c.translate(vp.x+of,vp.y);c.scale(face*S2,S2);LB.drawWatcher(c,0,0,'idle',T,{glow:.55,breath:!R,far:face<0});c.restore()}",
      "if(nv)LB.drawWatcherTour(c,vp.x+of,vp.y,S2,VT,'idle',TW,{glow:.55,breath:!R});else{VT=null;c.save();c.translate(vp.x+of,vp.y);c.scale(face*S2,S2);LB.drawWatcher(c,0,0,'idle',T,{glow:.55,breath:!R,far:face<0});c.restore()}}")
    s=rep(s,"const HB=(()=>{","const HB=(()=>{let VT=null;")
    s=rep(s,"return{draw}})();","return{draw,cote:()=>VT&&PLN.apres?VT.p:face}})();")
    s=rep(s,"return{x:vp.x+face*60*vp.s","return{x:vp.x+HB.cote()*60*vp.s")
    # --- planche : rien n'est enregistré, « Entrer » ne quitte pas la page
    s=rep(s,"function endSeen(n){return LB.store.get('lb-ch'+n+'-end','0')==='1'}","function endSeen(n){return n<=2}")
    s=rep(s,"function readLit(){","function readLit(){return[1,2];")
    s=rep(s,"location.href=c.path+'?from='+LB.HUB.from","vfx.enter=null;vfx.spark=null;leaving=false;$('hub').classList.remove('vfx-leave');$('hcard').classList.remove('vfx-out');close(false)")
    s=rep(s,"function frame(now){T=now/1000;","function frame(now){if(PLN.main)return;T=now/1000;")
    s=rep(s,"if(!vfx.idle)vfx.idle=T;{const t=geo.towers[n-1];face=","if(!vfx.idle)vfx.idle=T;if(!PLN.force){const t=geo.towers[n-1];face=")   # bouton de la planche
    s=rep(s,"let drawnAt=0,wdAt=0;","window.HUBP={LB,tour:n=>open(n),face:f=>{PLN.force=true;face=f},sens:()=>face,image(t){T=t;HB.draw()},geo:()=>geo,commence(){$('gate').hidden=true}};let drawnAt=0,wdAt=0;")
    return s.replace('<script>','<script>window.PLN=window.PLN||{apres:true};</script><script>',1)
if __name__=='__main__':
    s=page()
    if len(sys.argv)>3:pathlib.Path(sys.argv[3]).write_text(s,encoding='utf-8')
    if (H/'planche.html').exists():
        o=rep(rd('planche.html'),'/*PAGE*/','const PAGE="'+base64.b64encode(gzip.compress(s.encode(),9)).decode()+'";');pathlib.Path(sys.argv[2]).write_text(o,encoding='utf-8');print(len(o))
