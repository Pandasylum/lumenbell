# scene.js = site/src/js/09-hub-scene.js + la proposition
import sys
s=open(sys.argv[1]+'/site/src/js/09-hub-scene.js',encoding='utf-8').read()
def rep(a,b,k=1):
    global s
    assert s.count(a)==k,(s.count(a),a[:80]); s=s.replace(a,b)
def bloc(a,b,n):
    global s
    i=s.index(a);j=s.index(b,i);s=s[:i]+n+s[j:]
rep("const HB=(()=>{","const HB2=(()=>{")
rep("/* ---- ciel, lune, montagnes ---- */",open('nuages.js').read()+"/* ---- ciel, lune, montagnes ---- */")
rep("const M=()=>{const mr=","const M=()=>{if(geo.aff)return{x:geo.mx,y:geo.my,r:geo.mr};const mr=")
bloc("  /* ciel brossé, plus clair","  const r=rn(7);for(let i=0;i<190","""  /* ciel brossé : longues touches qui suivent la lune et s'éteignent en s'éloignant */
  {const q=rn(41);c.lineCap='round';for(let i=0;i<110;i++){const d=m.r*(1.08+q()*2.2),a=q()*TAU,l=.16+q()*.3,f=1-cl((d/m.r-1)/3.8);c.strokeStyle=i%3?'rgba(140,162,222,'+(.03*f*f)+')':'rgba(6,10,30,'+(.045*f)+')';c.lineWidth=(4+q()*11)*geo.cen.u;c.beginPath();c.ellipse(m.x,m.y,d*1.25,d,0,a,a+l);c.stroke()}}
""")
rep("[[0,'#0a1024'],[.38,'#1b2647'],[.74,'#3f4e78'],[1,'#7685ab']]","[[0,'#080c20'],[.34,'#18224a'],[.7,'#3a4a7c'],[.9,'#6a7bab'],[1,'#8d9bc4']]")
bloc("  /* bancs lointains éclairés","  crete(c,-mg,W+mg,hz+H*.012","""  /* cumulus dressés à l'horizon, de part et d'autre : ils tiennent les bords et laissent la lune seule au milieu ; un banc étiré devant elle */
  const L=[m.x,m.y],CR=['#141b3a','#26315a','#435180','#7b8ab8','#bcc8ea','#f6f7ff'],fd='#7887b4';
  for(const [d,w,h,s,v,k] of [[-4.7,3,1.05,41,.2,.4],[4.9,3,1,43,.2,.4],[-3.2,2.9,1.12,11,.24,.5],[3.1,2.3,.86,37,.24,.5],[-2,1.9,.62,23,.3,.55],[2.05,1.7,.56,31,.3,.55],[-1.3,1.3,.26,47,.38,.5],[1.35,1.2,.26,53,.38,.5]]){const x=m.x+d*m.r;if(x+w*m.r<-mg||x-w*m.r>W+mg)continue;amas(c,x,hz+H*.03,m.r*w,m.r*h,s,CR,v,k,L,fd)}
  bancN(c,m.x-m.r*.62,m.y+m.r*.3,m.r*1.9,m.r*.24,5,CR,.36,.5,L);bancN(c,m.x+m.r*.95,m.y-m.r*.2,m.r*1.5,m.r*.18,11,CR,.36,.5,L);
""")
rep("[1,'rgba(150,164,204,.55)']","[1,'rgba(158,172,212,.7)']")
rep("teinte(LOIN,'#7f8db4',.5),W/2,h2)","teinte(LOIN,'#7f8db4',.5),m.x,h2)")
rep("teinte(LOIN,'#5c6a92',.36),W/2,h2)","teinte(LOIN,'#5c6a92',.36),m.x,h2)")
rep("function mer(){const hz=geo.hz,t=geo.towers,Y=[hz+H*.045],","function mer(){const hz=geo.hz,t=geo.towers,ml=M();let Y=[hz+H*.045];const ")
rep("Y.push(yb,lp(yb,ym,.52),ym,lp(ym,yf,.5),yf,yf+(H-yf)*.34,yf+(H-yf)*.7);","if(geo.aff){for(const q of [...t].sort((a,b)=>a.y-b.y))Y.push(q.y+AFF.nue*q.s);Y=Y.sort((a,b)=>a-b).filter((y,i,a)=>!i||y-a[i-1]>H*.018);const z=Y[Y.length-1];Y.push(z+(H-z)*.5)}else Y.push(yb,lp(yb,ym,.52),ym,lp(ym,yf,.5),yf,yf+(H-yf)*.34,yf+(H-yf)*.7);")
rep("const z=Math.max(6,(y-hz)*.2),","const z=Math.max(H*.012,(y-hz)*(geo.aff?.24:.2)),")
bloc("    const e=can(w,h,c=>nuee(c,","    return{e,x:-mg,y:y-z*1.05","""    const v=lp(.44,.17,Math.pow(f,.6)),e=can(w,h,c=>bandeN(c,{w,h,z,seed:13+j*17,R:teinte(MER2,'#0c1126',.04+.16*f),lx:ml.x+mg,ly:ml.y-y,larg:geo.aff?geo.L*lp(.3,.42,f):W*(.5-.1*f),v,k:lp(.62,.7,f),creux:geo.aff?.9:.5}),D*(j>4?.75:1));
""")
rep("const ETEINT=","const MER2=['#10172f','#1f2a50','#3b4a78','#6b7bab','#aebce2','#f1f5ff'];\nconst ETEINT=")
rep("side=t.x<W/2?1:-1,eye=","side=t.x<M().x?1:-1,eye=")
rep("function rempart(){","function rempart(){if(geo.aff)return bastion();")
rep("/* ---- vivants ---- */",open('affiche.js').read()+"/* ---- vivants ---- */")
bloc("function sprites(){const L=[400,-120];","  vo=can(256,64","""function sprites(){const R=['#141c3a','#28345c','#46557f','#7c8ab4','#bcc8e8','#f1f5ff'];nu=[5,14].map(s=>can(420,150,c=>bancN(c,210,100,300,46,s,R,.36,.42,[400,-200]),1.6));
""")
rep("const ord=[[2,3],[1,4],[0,5]];","const ord=geo.ord;")
rep("ord.forEach((pr,gi)=>{rang(","ord.forEach(([gi,...pr])=>{rang(")
rep("l=chaude(face);","l=geo.aff?lan2:chaude(face);")
rep("if(!R&&gi)voile(","if(!R&&gi>0)voile(")
rep("for(const q of LG)langue(c,q,f);","for(const q of geo.aff?LGA:LG)langue(c,q,f);")
rep("const langue=(c,q,f)=>","/* grande tour de l'affiche : mêmes langues, plus larges et doublées à contretemps */\nconst LGA=[...LG.map(q=>[...q.slice(0,4),q[4]*1.22,q[5]*1.1,q[6]]),...LG.map((q,i)=>[...q.slice(0,4).map(([x,y],j)=>[x*(1-.1*j)+(i%2?3:-3),y-6+j*3]),q[4]*.95,q[5]*1.25,q[6]+.47])];\nconst langue=(c,q,f)=>")
rep("c.drawImage(vo,x,y+(r()-.5)*H*.05,w,w*.16)","const yy=y+(r()-.5)*H*.05;if(vu(x,yy,x+w,yy+w*.16))c.drawImage(vo,x,yy,w,w*.16)")
rep("c.globalAlpha=.94;c.drawImage(nu[q],x,geo.hz*y-h*.5,wd,h)","c.globalAlpha=.94;if(vu(x,geo.hz*y-h*.5,x+wd,geo.hz*y+h*.5))c.drawImage(nu[q],x,geo.hz*y-h*.5,wd,h)")
# le fond derrière le Veilleur est repeint une image sur trois, comme le reste du décor, et recopié entre-temps ; lui est dessiné à chaque image
rep("let bande=0,entieres=0,etincelle=null;","let bande=0,entieres=0,etincelle=null,der=null,derOk=false,passe=0;   /* passe : 0 tout, 1 le fond seul, 2 le Veilleur et l'étincelle seuls */")
rep("cx.clip();Vz=[a/D,b/D,e/D,f/D];try{peint()}finally{cx.restore()}}","""cx.clip();Vz=[a/D,b/D,e/D,f/D];
    try{if(z.heros){const w=e-a,h=f-b;if(!der)der=veille(mk(1,1));if(der.width!==w||der.height!==h){der.width=w;der.height=h;derOk=false}
        if(!derOk||bande===0){passe=1;peint();const q=der.getContext('2d');q.globalCompositeOperation='copy';q.drawImage(cv,a,b,w,h,0,0,w,h);derOk=true}
        else{cx.setTransform(1,0,0,1,0,0);cx.globalAlpha=1;cx.drawImage(der,a,b)}
        passe=2;peint()}else peint()}finally{passe=0;cx.restore()}}""")
rep("else{if(entieres>0)entieres--;","else{derOk=false;if(entieres>0)entieres--;")
rep("bande=(bande+1)%3;","V.heros=true;bande=(bande+1)%3;")
rep("  c.globalAlpha=1;vfxBase();c.scale(D,D);if(vu(0,0,W,sky.h))","  c.globalAlpha=1;vfxBase();c.scale(D,D);const of=o*A.fg*.35,vp=geo.vp,S2=vp.s;if(passe<2){if(vu(0,0,W,sky.h))")
rep("const of=o*A.fg*.35;if(vu(0,RP.y0-2,W,H))","if(vu(0,RP.y0-2,W,H))")
rep("const vp=geo.vp,S2=vp.s,l=","const l=")
rep("c.drawImage(l,l.x+of,l.y,l.w,l.h);c.globalAlpha=1;","c.drawImage(l,l.x+of,l.y,l.w,l.h);c.globalAlpha=1}\n  if(passe===1)return;")
open('scene.js','w',encoding='utf-8').write(s)
