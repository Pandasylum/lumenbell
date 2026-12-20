# Planche « personnages d'une seule pièce » · C1 : accroches dans le Colosse (site/ch1/index.html). Rien n'est redessiné.
# Après (LIS.on) : les pièces du corps sont cuites SANS leur liseré propre ; le Colosse entier est peint dans un calque, puis
# UN seul liseré est posé sur sa silhouette, une seule ombre de sol lie les jambes au buste ; les halos et le souffle restent hors du calque.
rep("const COLOSSE=(()=>{","const COLOSSE=(()=>{\n  const LIS={on:true,keep:false,fr:0,Lc:null,shade:.34,\n    lay(k,W,H){if(!LIS[k])LIS[k]=document.createElement('canvas');const e=LIS[k];if(e.width!==W||e.height!==H){e.width=W;e.height=H}const x=e.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,W,H);return x},\n    alt(c,k){const x=LIS[k].getContext('2d');x.setTransform(c.getTransform());x.globalAlpha=c.globalAlpha;return x}};")
rep("function bake(box,fn,rim,sh){","function bakeK(...a){LIS.keep=true;const r=bake(...a);LIS.keep=false;return r}\n  function bake(box,fn,rim,sh){if(LIS.on&&!LIS.keep)rim=null;")
for k in ["SP.ham=bake(","SP.ball=bake(","SP.paulRP=bake("]:rep(k,k.replace('bake(','bakeK('))
rep("function halo(c,x,y,r,a){if(a<=0)return;","function halo(c,x,y,r,a){if(a<=0)return;if(LIS.Lc&&c===LIS.Lc)c=LIS.alt(c,LIS.fr?'HF':'HB');")
rep("if(o.breath!=null){const N=","if(o.breath!=null){const c_=c;if(LIS.Lc&&c===LIS.Lc)c=LIS.alt(c,'SM');const N=")
rep("c.fillRect(x+r*.4,y-r*.3,1.6,1.6)}}\n      c.restore()}","c.fillRect(x+r*.4,y-r*.3,1.6,1.6)}}\n      c.restore();c=c_}")
rep("c.scale(1.25,1.25);img(c,o.brise?SP.headB:SP.head);","c.scale(1.25,1.25);img(c,o.brise?SP.headB:SP.head);LIS.fr=1;")
rep("c.strokeStyle='rgba(255,138,72,.55)';c.lineWidth=1.2;c.beginPath();b.forEach(","c.strokeStyle=LIS.on?'rgba(0,0,0,0)':'rgba(255,138,72,.55)';c.lineWidth=1.2;c.beginPath();b.forEach(")
rep("    if(!(fl>.01||et>.01))return core(c,o,g);","    if(LIS.on)return lisse(c,o,g,fl,et);\n    if(!(fl>.01||et>.01))return core(c,o,g);")
rep("  function core(c,o,g){","""  /* lissage : le corps entier dans un calque, un seul liseré (même couleur et même décalage que celui des pièces), une seule ombre de sol */
  function lisse(c,o,g,fl,et){const cv=c.canvas,W=cv.width,H=cv.height,T=c.getTransform();
    const x=LIS.lay('L',W,H);LIS.lay('HB',W,H);LIS.lay('HF',W,H);LIS.lay('SM',W,H);x.setTransform(T);LIS.Lc=x;LIS.fr=0;
    const fr=o.front;let rig;try{rig=core(x,Object.assign({},o,{front:null}),g)}finally{LIS.Lc=null}
    const m=LIS.lay('M',W,H),R=SP.R,dx=T.a*3+T.c,dy=T.b*3+T.d;
    m.drawImage(LIS.L,0,0);m.globalCompositeOperation='destination-out';m.drawImage(LIS.L,dx,dy);m.globalCompositeOperation='source-in';m.fillStyle='rgba(255,138,72,.9)';m.fillRect(0,0,W,H);
    x.setTransform(1,0,0,1,0,0);x.drawImage(LIS.M,0,0);
    x.globalCompositeOperation='source-atop';x.setTransform(T);const dr=(o.drop||0)+(o.plie||0)*26,gr=x.createLinearGradient(0,dr-150,0,dr+8);gr.addColorStop(0,'rgba(12,2,22,0)');gr.addColorStop(1,'rgba(12,2,22,'+LIS.shade+')');x.fillStyle=gr;x.fillRect(-700,-700,1400,760);
    x.setTransform(1,0,0,1,0,0);
    if(et>.01){x.fillStyle='rgba(30,22,48,'+.5*Math.min(1,et)+')';x.fillRect(0,0,W,H)}
    if(fl>.01){x.fillStyle='rgba(255,246,214,'+Math.min(1,fl)+')';x.fillRect(0,0,W,H)}
    x.globalCompositeOperation='source-over';
    c.save();c.setTransform(1,0,0,1,0,0);const go=c.globalCompositeOperation;c.globalCompositeOperation='screen';c.drawImage(LIS.HB,0,0);c.globalCompositeOperation=go;c.drawImage(LIS.L,0,0);c.globalCompositeOperation='screen';c.drawImage(LIS.HF,0,0);c.globalCompositeOperation=go;c.drawImage(LIS.SM,0,0);c.restore();
    if(fr)fr(rig);return rig}
  function core(c,o,g){""")
rep("return {draw,ik,L1,L2,cuireAile,","return {LIS,rebuild(){SP=null},draw,ik,L1,L2,cuireAile,")
