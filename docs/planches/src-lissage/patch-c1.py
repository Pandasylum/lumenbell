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
# Vie du haut du corps pendant l'entrée (Après) : épaules qui roulent, bras en balancier opposé aux jambes, buste qui tombe dans le pas, tête qui suit le choc
rep("return{lift:p.lift,wx:0,dip,walking:p.k?1:0,leg:k=>(k==='f'?p.f:p.n)-ix}}",
"""const H=COL_VIE,D=P.duree;let sw=0;for(let i=0;i<P.pas;i++){const g=i===P.pas-1?0:(i%2?-1:1),u=clamp01((t-i*D-H.retard)/(D*H.glisse)),e=u*u*(3-2*u);sw+=(g-sw)*e}
  const imp=CW.eT!=null?Math.pow(Math.max(0,1-(tm-CW.eT)/H.choc),2):0,air=(p.lift.f+p.lift.n)/P.lever;
  return{lift:p.lift,wx:0,dip,walking:p.k?1:0,leg:k=>(k==='f'?p.f:p.n)-ix,sw,imp,air}}
const COL_VIE={on:true,retard:.08,glisse:.95,choc:.7,epaule:9,bras:20,leve:6,tord:.03,pique:.05,tete:.07,porte:.02};""")
rep("p[0]+=MN[0]*m;p[1]+=MN[1]*m",
"""let vn=[0,0],vt=0;if(COL_VIE.on&&wk.sw!=null){const V2=COL_VIE,sw=wk.sw,im=wk.imp;
    p[3]+=V2.epaule*sw;p[4]-=V2.epaule*sw;p[2]+=V2.tord*sw;p[5]+=V2.bras*sw;p[6]-=V2.leve*Math.max(0,-sw);vn=[-V2.bras*sw,-V2.leve*Math.max(0,sw)];
    p[0]-=V2.pique*im+V2.porte*wk.air;vt=-V2.tete*im}
  p[0]+=MN[0]*m;p[1]+=MN[1]*m""")
rep("nn:[R.nn[0]+RU.nn[0],R.nn[1]+RU.nn[1]]","nn:[R.nn[0]+RU.nn[0]+vn[0],R.nn[1]+RU.nn[1]+vn[1]]")
rep("tete:R.tete+RU.tete","tete:R.tete+RU.tete+vt")
