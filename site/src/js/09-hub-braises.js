/* ---------- Braises d'accueil (planche docs/planches/hub-braises-tour-i.html, décision docs/decisions/2026-12-30-hub-braises-tour-i.md) ----------
   Tour I jamais ouverte : à chaque arrivée d'une des 4 étincelles (la vraie, pas un temps), des braises jaillissent de la cloche et dessinent le contour du bouton « Entrer », avec le mot ; elles retombent et s'éteignent. Toucher la tour OU la plaque ouvre la carte comme d'habitude : l'effet ne bloque aucun appui.
   Tours II à VII débloquées et jamais ouvertes : la même braise, sans plaque ni mot, en petite gerbe à l'échelle de la tour visée.
   Tout réglage dans BRAISES_T. Dessin en px CSS, dans le contexte du hub (appelé par vfxTop). Mouvement réduit : rien (vfxIdle ne lance déjà plus d'étincelle). */
const BRAISES_T={
  seed:11,
  flash:{dur:.22,r:[10,26],a:.85,rgb:'255,230,150'},
  vol:{delay:.02,spread:.3,dur:.2,var:.2,trail:3},          // départ selon l'éloignement du point touché (s), durée du vol, traînée
  tient:1.72,tientVar:.25,monte:.75,montH:[34,46],derive:18,  // fin : la braise se détache, monte et s'éteint
  fin:3,                                                       // durée totale (s)
  mot:{in:[.3,.3],out:[1.7,.28],font:'800 19px',ls:.6,pad:32,min:99.45,h:48,shadow:'rgba(255,214,110,.45)',blur:7},
  ombre:{a:.34,r:52,sq:.55},                                   // pierre à peine plus sombre derrière le mot
  place:{k:34},                                                // le haut de la plaque est k·échelle sous la cloche
  pal:[4,4,3,3,2],vif:4,                                          // plaque : or vers orange, indices dans la rampe du feu commun (LB.matiere.R.feu)
  petit:{dur:.9,n:[10,20],r:[34,78],sz:[1.3,3.4],fall:16,flash:[8,20],min:.55,core:.09,trail:4,brake:3.2,gros:1.3,cols:[5,4,3,2,1]}                                // gerbe : cœur clair, or, orange, rouge, rouge sombre (même rampe)  // petite gerbe des tours II à VII : rayon et taille × échelle de la tour (au moins min)
};
const brHex=i=>{const h=LB.matiere.R.feu[i];return[h,rgbOf(h)]};   // la couleur du feu est celle du jeu entier (rampe commune)
const brRng=s=>()=>(s=(s*1664525+1013904223)>>>0)/4294967296;
const brCl=v=>v<0?0:v>1?1:v,brEo=u=>1-Math.pow(1-u,3);
/* contour du bouton « Entrer » (LB.FRAME_T.cut) pour une largeur w, une hauteur h */
const brContour=(w,h)=>[[0,7],[.09*w,2],[.33*w,6],[.57*w,0],[.84*w,5],[w,0],[w-5,.46*h],[w,h-6],[.81*w,h],[.54*w,h-6],[.26*w,h-1],[3,h-5],[6,.52*h]];
let BR=null;
const BRAISES={
  /* à l'arrivée de l'étincelle sp (vfxSpark) */
  start(sp){const n=sp.n;if(sp.quiet||rm()||BR||dejaCommence(n))return;const t=geo.towers[n-1],B={x:t.x,y:t.y-BAIE(n)*t.s};
    BR=n===1?{n,at:T,p0:[B.x,B.y],...BRAISES.plaque(t,B)}:{n,at:T,p0:[B.x,B.y],petit:BRAISES.gerbe(n,t.s)}},
  plaque(t,B){const K=BRAISES_T,M=K.mot,r=brRng(K.seed),fnt=M.font+' '+getComputedStyle(document.documentElement).getPropertyValue('--font-display');
    cx.save();cx.font=fnt;cx.letterSpacing=M.ls+'px';const label=LB._('Enter','Entrer'),tw=cx.measureText(label).width;cx.restore();
    const w=Math.max(M.min,Math.round(tw+M.pad)),h=M.h,ox=t.x-w/2,oy=B.y+K.place.k*t.s,V=brContour(w,h).map(v=>[ox+v[0],oy+v[1]]);V.push(V[0]);
    const seg=[];let tot=0;for(let i=0;i<V.length-1;i++){const l=Math.hypot(V[i+1][0]-V[i][0],V[i+1][1]-V[i][1]);seg.push([tot,l]);tot+=l}
    const at=s=>{s=((s%tot)+tot)%tot;for(let i=0;i<seg.length;i++)if(s<=seg[i][0]+seg[i][1]){const u=(s-seg[i][0])/seg[i][1];return[V[i][0]+(V[i+1][0]-V[i][0])*u,V[i][1]+(V[i+1][1]-V[i][1])*u]}return V[0]};
    const s3=seg[3][0],CORN=[[0,7],[w,0],[w,h-6],[3,h-5]].map(v=>[ox+v[0],oy+v[1]]),TOUCH=[ox+.57*w,oy],slots=[];
    // serrées et grosses aux coins et au point touché, rares et fines au milieu des côtés, avec des trous ; or vers orange
    let s=0;while(s<tot){const p0=at(s3+s),dc=Math.min(...CORN.map(q=>Math.hypot(q[0]-p0[0],q[1]-p0[1]))),dt=Math.hypot(TOUCH[0]-p0[0],TOUCH[1]-p0[1]),f=Math.max(Math.exp(-dc/9),Math.exp(-dt/11));
      s+=(5.2-3.6*f)*(.75+.5*r());if(s>=tot)break;const p=at(s3+s);if(f<.3&&r()<.16)continue;
      const off=r()<.28?(r()<.5?-1:1)*(1.5+r()*2.2):0,nx=(r()-.5)*2,ny=(r()-.5)*2,vivid=r()<.05+.15*f;
      slots.push({p:[p[0]+nx*off*.6,p[1]+ny*off],d:Math.min(s,tot-s)/(tot/2),sz:(.85+1.7*f)*(.8+.5*r())+(vivid?.5:0),vivid,col:brHex(vivid?K.vif:K.pal[Math.min(4,Math.floor((1-f*.8)*r()*5))]),ph:r()*6.28,jx:(r()-.5)*.8,jy:(r()-.5)*.8,
        dur:K.vol.dur+r()*K.vol.var,bend:(r()-.5)*40,rel:r(),drift:(r()-.5)*K.derive,rise:K.montH[0]+r()*K.montH[1]})}
    return{slots,label,fnt,cxp:t.x,cyp:oy+h/2,box:[ox,oy,w,h]}},
  /* petite gerbe : braises en éventail vers le haut, qui retombent */
  gerbe(n,s){const P=BRAISES_T.petit,r=brRng(BRAISES_T.seed+n),k=Math.max(P.min,s),f=brCl((s-.3)/.7),N=Math.round(P.n[0]+(P.n[1]-P.n[0])*f),g=1+(P.gros-1)*(1-f),L=[],a0=r()*6.28;
    for(let i=0;i<N;i++){const a=a0+i/N*6.28+(r()-.5)*.35,v=P.r[0]+r()*(P.r[1]-P.r[0]);
      L.push({a,v:v*k,sz:(P.sz[0]+r()*(P.sz[1]-P.sz[0]))*Math.min(1.2,Math.max(.6,k))*g,ph:r()*6.28,late:r()*.04,fall:P.fall*k})}
    return L},
  /* la plaque est-elle touchée ? (x, y en px de la fenêtre) : renvoie la tour à ouvrir */
  hit(x,y){if(!BR||!BR.box)return 0;const q=cv.getBoundingClientRect(),b=BR.box,px=x-q.left,py=y-q.top;return px>=b[0]-6&&px<=b[0]+b[2]+6&&py>=b[1]-6&&py<=b[1]+b[3]+6?BR.n:0},
  stop(){BR=null},
  on(){return BR},
  draw(c){if(!BR)return;const K=BRAISES_T,t=T-BR.at;
    if(card||setOpen||tutoOpen||featOpen||finOpen||leaving||RV.on||rm()||t<0){BR=null;return}
    if(BR.petit){BRAISES.drawPetit(c,t);return}
    if(t>K.fin){BR=null;return}
    const M=K.mot,P0=BR.p0,word=brCl((t-M.in[0])/M.in[1])*(1-brCl((t-M.out[0])/M.out[1])),cxp=BR.cxp,cyp=BR.cyp;
    const dia=(x,y,h,col,a)=>{c.globalAlpha=a;c.fillStyle=col;c.beginPath();c.moveTo(x,y-h*1.25);c.lineTo(x+h,y);c.lineTo(x,y+h*1.25);c.lineTo(x-h,y);c.closePath();c.fill()};
    c.save();
    if(word>0){const O=K.ombre,g=c.createRadialGradient(cxp,cyp,2,cxp,cyp,O.r);g.addColorStop(0,'rgba(6,8,18,'+O.a*word+')');g.addColorStop(.6,'rgba(6,8,18,'+O.a*.6*word+')');g.addColorStop(1,'rgba(6,8,18,0)');
      c.save();c.translate(cxp,cyp);c.scale(1,O.sq);c.translate(-cxp,-cyp);c.fillStyle=g;c.fillRect(cxp-O.r,cyp-O.r,O.r*2,O.r*2);c.restore()}
    if(t<K.flash.dur){const k=1-t/K.flash.dur;glow(c,P0[0],P0[1],K.flash.r[0]+(K.flash.r[1]-K.flash.r[0])*(1-k),K.flash.rgb,K.flash.a*k)}
    for(const e of BR.slots){const t0=K.vol.delay+K.vol.spread*e.d,u=(t-t0)/e.dur,rel=K.tient+K.tientVar*e.rel;if(u<=0||t>=rel+K.monte)continue;
      let x,y,a=1,sz=e.sz,tw=1;
      if(t<t0+e.dur){const q=brEo(brCl(u)),mx=(P0[0]+e.p[0])/2+e.bend*.3,my=Math.min(P0[1],e.p[1])-8-Math.abs(e.bend)*.4,w=1-q;x=w*w*P0[0]+2*w*q*mx+q*q*e.p[0];y=w*w*P0[1]+2*w*q*my+q*q*e.p[1];sz=e.sz*(1.35-.35*q);
        for(let j=1;j<=K.vol.trail;j++){const qq=Math.max(0,q-j*.07),ww=1-qq;dia(ww*ww*P0[0]+2*ww*qq*mx+qq*qq*e.p[0],ww*ww*P0[1]+2*ww*qq*my+qq*qq*e.p[1],sz*(1-j*.22),e.col[0],.5-j*.12)}}
      else if(t<rel){x=e.p[0]+e.jx*Math.sin(t*3+e.ph)*.5;y=e.p[1]+e.jy*Math.sin(t*2.4+e.ph);tw=e.vivid?.65+.35*Math.sin(t*9+e.ph):.82+.18*Math.sin(t*5+e.ph)}
      else{const v=brCl((t-rel)/K.monte);x=e.p[0]+e.drift*v+Math.sin(v*5+e.ph)*3*v;y=e.p[1]-e.rise*brEo(v);a=1-v}
      if(e.vivid)glow(c,x,y,5+sz*2,e.col[1],.5*a*tw);
      dia(x,y,sz*(e.vivid?1.25:1),e.col[0],a*tw*(e.vivid?.95:.8))}
    c.restore();c.globalAlpha=1;
    if(word>0){c.save();c.font=BR.fnt;c.textAlign='center';c.textBaseline='middle';c.letterSpacing=M.ls+'px';
      const g=c.createLinearGradient(0,cyp-9,0,cyp+9);g.addColorStop(0,'#fffbe3');g.addColorStop(.55,LB.BRAND.lantern);g.addColorStop(1,'#f4c542');c.globalAlpha=word;c.shadowColor=M.shadow;c.shadowBlur=M.blur;c.fillStyle=g;c.fillText(BR.label,cxp,cyp+1);c.restore()}},
  drawPetit(c,t){const P=BRAISES_T.petit,K=BRAISES_T;if(t>P.dur+.05){BR=null;return}const P0=BR.p0,s=Math.max(P.min,geo.towers[BR.n-1].s);
    c.save();if(t<P.core){const k=1-t/P.core;glow(c,P0[0],P0[1],(P.flash[0]+(P.flash[1]-P.flash[0])*(1-k))*s/.6,K.flash.rgb,K.flash.a*k)}
    const col=u=>LB.matiere.R.feu[P.cols[Math.min(P.cols.length-1,Math.floor(u*P.cols.length))]],pos=(e,u)=>{const q=1-Math.pow(1-u,P.brake);return[P0[0]+Math.cos(e.a)*e.v*q,P0[1]+Math.sin(e.a)*e.v*q+e.fall*u*u]};
    for(const e of BR.petit){const u=brCl((t-e.late)/(P.dur-e.late));if(u<=0||u>=1)continue;const h=e.sz*(1-.5*u),al=u<.7?1:1-(u-.7)/.3;
      c.lineCap='round';let [px,py]=pos(e,Math.max(0,u-P.trail*.035));   // traînée : un trait continu qui s'affine et s'éteint
      for(let j=P.trail-1;j>=0;j--){const uu=Math.max(0,u-j*.035),[tx,ty]=pos(e,uu),k=1-(j+.5)/P.trail;c.globalAlpha=al*k*.85;c.strokeStyle=col(uu);c.lineWidth=Math.max(.5,h*1.5*k);c.beginPath();c.moveTo(px,py);c.lineTo(tx,ty);c.stroke();px=tx;py=ty}
      const [x,y]=pos(e,u);c.globalAlpha=al;c.fillStyle=col(u);c.beginPath();c.moveTo(x,y-h*1.25);c.lineTo(x+h,y);c.lineTo(x,y+h*1.25);c.lineTo(x-h,y);c.closePath();c.fill();
      if(u<.5)glow(c,x,y,3+h*1.6,'255,190,90',.35*al)}
    c.restore();c.globalAlpha=1}
};
