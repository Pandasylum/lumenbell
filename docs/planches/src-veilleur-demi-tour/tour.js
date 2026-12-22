  /* ==== demi-tour du Veilleur, 2.5D dessinée : trois dessins de chaque pièce (trois quarts, face, trois quarts opposé) et leurs poses intermédiaires ====
     La tête part d'abord, le bâton se lève et passe devant lui dans la même main, le buste puis le bassin suivent, les bottes se replacent une à une,
     la cape passe derrière lui et retombe. LB.watcherTour() : état du demi-tour d'un Veilleur ; LB.drawWatcherTour le dessine, face = 1 (droite) ou -1 (gauche). */
  const TV=LB.WATCHER_TOUR_T={a0:32,                             /* trois quarts de départ (degrés) ; l'arrivée est son symétrique */
    /* pièce : [retard, durée] (s) */
    tete:[0,.5],baton:[.04,.62],buste:[.08,.62],bassin:[.13,.6],pied1:[.1,.32],pied2:[.4,.32],cape:[.16,.78],
    fin:.94,leve:6,pas:5,                                          /* durée totale (s) ; levée du bâton, d'une botte (px) */
    pan:[1.15,9,.32],lampe:[.002,.25,11,.32],elan:38};            /* pans : retard, pulsation, amortissement ; lanterne : retard, maximum, pulsation, amortissement ; cape : élan */
  const TA0=TV.a0*PI/180,TC=Math.cos(TA0),TS=Math.sin(TA0);
  /* v (0 droite, 1 gauche) -> p = côté (1 à -1), q = part de la face, k = part du trois quarts, g = sens du dessin */
  const TT=v=>{const a=TA0+v*(PI-2*TA0),p=Math.cos(a)/TC,f=(Math.sin(a)-TS)/(1-TS),q=f/(Math.abs(p)+f);return{v,p,q,k:1-q,g:p<0?-1:1,s:Math.sin(a),c:Math.cos(a)}};
  const PZ=new Map(),lit=d=>{let a=PZ.get(d);if(!a){a=d.match(/[A-Za-z]|-?\d*\.?\d+/g).map(s=>/[A-Za-z]/.test(s)?s:+s);PZ.set(d,a)}return a};
  /* dessin intermédiaire entre deux tracés de même construction */
  const mf=(A,F,q)=>{if(q<=0)return Pd(A);const a=lit(A),f=lit(F),p=new Path2D();let i=0,y=0;const n=()=>{const v=a[i]+(f[i]-a[i])*q;i++;return v};
    while(i<a.length){const o=a[i];if(o!==f[i])throw Error('tracés différents : '+A+' / '+F);i++;
      if(o==='M'){const x=n();p.moveTo(x,y=n())}else if(o==='L'){const x=n();p.lineTo(x,y=n())}else if(o==='H')p.lineTo(n(),y);
      else if(o==='Q'){const b=[n(),n(),n()];p.quadraticCurveTo(b[0],b[1],b[2],y=n())}else if(o==='C'){const b=[n(),n(),n(),n(),n()];p.bezierCurveTo(b[0],b[1],b[2],b[3],b[4],y=n())}else p.closePath()}return p};
  const mc=(a,b,q)=>css(mixA(rgbOf(a),rgbOf(b),q));
  const fa=(c,p,col,al)=>{if(al<=.01)return;const g=c.globalAlpha;c.globalAlpha=g*Math.min(1,al);c.fillStyle=col;c.fill(p);c.globalAlpha=g};
  const sa_=(c,p,col,w,al)=>{if(al<=.01)return;const g=c.globalAlpha;c.globalAlpha=g*Math.min(1,al);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke(p);c.globalAlpha=g};
  /* pièce dessinée aussi de l'autre côté, d'autant plus qu'il est de face */
  const deux=(c,q,f)=>{f(1);if(q>.01){c.save();c.scale(-1,1);f(q);c.restore()}};
  /* ---- tête ---- */
  const HT={
    hood:['M-13 6C-19 -10 -18 -29 -6 -38C2 -43.5 13 -43 20.5 -35.5C19 -34 18.6 -32 19 -29C21 -20 20 -8 15 2C7 8 -6 9 -13 6Z','M-13 5C-19 -8 -19 -27 -11 -36C-5 -43 5 -43 11 -36C13.4 -33.3 15.1 -29.7 16.1 -25.6C18.5 -16.1 17.2 -4.1 13 5C7 8.6 -7 8.6 -13 5Z'],
    clair:['M-14 7C-20 -10 -18 -30 -6 -39C2 -44 13 -43.5 21 -36C12 -39 4 -37 0 -30C-5 -20 -4 -6 2 6Z','M-14 7C-20 -8 -20 -28 -11.5 -37C-5 -44.5 5 -44.5 11.5 -37C20 -28 20 -8 14 7C5 9 -5 9 -14 7Z'],
    lune:['M-15 -8C-17 -26 -9 -37 0 -41C8 -43 14 -42 19 -37C10 -40 1 -37 -4 -29C-8 -21 -9 -12 -8 -2Z','M-15 -14C-15 -28 -9 -38 0 -41C9 -38 15 -28 15 -14C13 -26 8 -34 0 -37C-8 -34 -13 -26 -15 -14Z'],
    pli:['M-3 -37C-10 -28 -11 -14 -7 4M3 -38C-4 -30 -5 -20 -3 -9','M-7 -38C-13.5 -29 -15 -14 -12 3M7 -38C13.5 -29 15 -14 12 3'],
    pliL:['M-4.6 -37C-11.6 -28 -12.6 -14 -8.6 4M1.6 -38.4C-5.6 -30 -6.6 -20 -4.6 -9','M-8.4 -37.6C-14.6 -29 -16.2 -14 -13.2 3M8.4 -37.6C14.6 -29 16.2 -14 13.2 3'],
    creux:['M3 -33C9 -37 16 -36.6 19.4 -33.4C22 -24 20.4 -9 14.6 .4C7 3 .6 -1 -.6 -9C-2.4 -19 -1 -28 3 -33Z','M-8 -33.4C-3 -37.6 3 -37.6 8 -33.4C13.2 -26 13 -9 6.8 .8C3 3.4 -3 3.4 -6.8 .8C-13 -9 -13.2 -26 -8 -33.4Z'],
    heaume:['M5.4 -30.6C10.6 -33.6 16 -33 18.6 -30C20.8 -21.6 19.4 -10 13.8 -1.6C8.4 -.6 3.8 -3.4 2.6 -9.6C1 -18 2 -26 5.4 -30.6Z','M-7.4 -30.8C-3 -33.8 3 -33.8 7.4 -30.8C11.8 -24 11.2 -9.6 5.8 -1.6C2.6 .2 -2.6 .2 -5.8 -1.6C-11.2 -9.6 -11.8 -24 -7.4 -30.8Z'],
    hd:['M13.4 -34L21 -31C22 -28 22 -26 21.6 -24.2L14 -25.4Z','M0 -35L11 -32C12 -29 12 -27 12 -24.4L0 -25.6Z'],
    hg:['M4 -30L13.4 -34L14 -25.4L2 -24.6Z','M-11 -32L0 -35L0 -25.6L-12 -24.4Z'],
    joue:['M15.6 -16L21.4 -16C20 -8 17 -3 13.6 -.8L14.6 -5Z','M4 -16L12 -16C11 -8 7 -2 2.4 .4L2.4 -5Z'],
    front:['M1 -25Q11 -26.6 22 -24.4L21.6 -22Q11 -24 1 -22.4Z','M-12 -24.6Q0 -26.6 12 -24.6L12 -22.4Q0 -24.2 -12 -22.4Z'],
    visT:['M3 -22.8L20.6 -21.4L20 -16.6L15.6 -16.9L14.6 -4.8L12 -4.8L11.2 -17.2L4 -17.6Z','M-9.4 -22.4L9.4 -22.4L8.7 -17L2 -17.1L1.4 -4.8L-1.4 -4.8L-2 -17.1L-8.7 -17Z'],
    visC:['M4.4 -21.4L19.6 -20.2L19.2 -18L14.4 -18.2L13.6 -6.4L12.8 -6.4L12.2 -18.4L5 -18.8Z','M-8 -21L8 -21L7.6 -18.5L1 -18.5L.45 -6.4L-.45 -6.4L-1 -18.5L-7.6 -18.5Z'],
    ourS:['M2.6 -33C-1.4 -28 -3 -19 -1.2 -9C.4 -1.4 6.6 3.2 14.6 .9','M-8 -33.4C-13.2 -26 -13.2 -12 -9 -3.4C-6.6 1.2 -3 2.8 0 2.8'],
    our:['M2.4 -33.4C-1.8 -28 -3.4 -19 -1.6 -9.2C0 -2 5.6 2.8 12 2','M-8.3 -33.6C-13.6 -26 -13.6 -12 -9.4 -3.4C-7 1.4 -3 3 0 3'],
    ourD:['M19.6 -33C21.8 -25 20.4 -9 14.6 .9C14 1.2 13.4 1.6 12 2','M8 -33.4C13.2 -26 13.2 -12 9 -3.4C6.6 1.2 3 2.8 0 2.8'],
    haut:['M2.6 -33.6C8.6 -38 15.6 -37.8 19.8 -34.4','M-8.2 -33.6C-3 -37.9 3 -37.9 8.2 -33.6'],
    hautL:['M6 -36.4C11 -38.4 16 -37.6 19.6 -34.8','M-5 -36.2C-2 -37.8 2 -37.8 5 -36.2'],
    chaud:['M6 -41.4Q14.6 -41.4 20 -35.8','M-7 -39.4Q0 -42.8 7 -39.4'],
    bord:['M-15.4 -12C-16.6 -26 -9 -37 -1 -40.6','M-16.4 -12C-17 -26 -11 -36.4 -3 -40.6']};
  function teteT(c,rim,cl_,fl,q){const k=1-q,m=n=>mf(HT[n][0],HT[n][1],q),hood=m('hood');
    c.fillStyle=KP.cape1;c.fill(hood);c.save();c.clip(hood);fa(c,m('clair'),mc('#232c68','#1f2760',q),1);fa(c,m('lune'),'rgba(118,136,224,.42)',1);sa_(c,m('pli'),'rgba(5,6,26,.6)',2.4,1);sa_(c,m('pliL'),'rgba(150,168,246,.45)',1,1);c.restore();
    fa(c,m('creux'),KP.nuit,1);
    const hm=m('heaume');c.fillStyle=lin(c,mx(1,0,q),-30,mx(19,0,q),mx(-6,-1,q),[[0,mc('#10153a','#2c376a',q)],[.55,'#26305f'],[1,mc('#3d4a80','#2c376a',q)]]);c.fill(hm);
    c.save();c.clip(hm);fa(c,Pd('M0 -17L6 -17C6 -9 8 -4 11 0L0 2Z'),'rgba(6,7,28,.6)',k*k);
    fa(c,m('hd'),mc('#56659f','#46548e',q),1);fa(c,m('hg'),mc('#2f3a70','#46548e',q),1);deux(c,q,a=>fa(c,m('joue'),mc('#465390','#3a4680',q),a));
    sa_(c,mf('M13.7 -34L14 -25.4','M0 -35L0 -25.6',q),'rgba(178,194,255,.55)',1,q);
    fa(c,m('front'),'rgba(6,7,28,.75)',1);c.fillStyle='rgba(8,9,32,.7)';for(const [a,b] of[[[7,-10],[-5.6,-10.4]],[[7.8,-6.6],[-4.6,-7]],[[16.8,-10.4],[5.6,-10.4]],[[16,-7],[4.6,-7]]]){c.beginPath();c.ellipse(mx(a[0],b[0],q),mx(a[1],b[1],q),.9,1.3,0,0,6.283);c.fill()}
    const g0=c.globalAlpha,vx=mx(12,0,q);c.globalAlpha=g0*(.75+.25*fl);c.translate(vx-12,0);c.fillStyle=grad(c,'lueurT',()=>{const g=c.createRadialGradient(12,-18,1,12,-17,14);g.addColorStop(0,'rgba(255,206,110,.62)');g.addColorStop(.5,'rgba(255,180,90,.2)');g.addColorStop(1,'rgba(255,170,80,0)');return g});c.fillRect(-4,-34,32,36);c.restore();
    const vt=m('visT');fa(c,vt,'#f6b64e',1);fa(c,m('visC'),'#fff4c6',1);if(cl_>.01)fa(c,vt,'#fffef0',cl_);
    sa_(c,m('ourS'),KP.laitonS,2.6,1);sa_(c,m('our'),KP.laiton,1.3,1);sa_(c,m('ourD'),KP.laitonS,2.6,q*2.2);sa_(c,m('ourD'),KP.laiton,1.3,q*2.2);
    sa_(c,m('haut'),KP.laiton,2,1);sa_(c,m('hautL'),KP.laitonL,1,1);sa_(c,m('chaud'),'rgba(255,222,150,'+(.5+.5*rim)+')',1.5,mx(1,.55,q));
    deux(c,q,a=>sa_(c,m('bord'),'rgba(172,188,255,.85)',1.3,a*mx(1,.75,q)))}
  /* ---- jambe : la botte tourne par sa pointe, le genou vient vers nous ---- */
  function jambeT(c,h,f,up,lo,rim,P){const q=P.q,k=1-q,al=c.globalAlpha,g=P.g;c.save();c.scale(g,1);h=[h[0]*g,h[1]];f=[f[0]*g,f[1]];
    const F=[f[0],f[1]-7.5-up],a0=ik(h,F,RG.cu,RG.ti,-1),b0=ik(h,F,RG.cu,RG.ti,1)[0],e=a0[1],kn=[mx(a0[0][0],(a0[0][0]+b0[0])/2,q),mx(a0[0][1],(a0[0][1]+b0[1])/2,q)];
    membre(c,h,[(h[0]+kn[0])/2,(h[1]+kn[1])/2],kn,[7,6.4,5.4],mc(KP.braie,'#0f1230',lo),'rgba(3,3,18,'+.5*k+')','rgba(96,112,190,'+.25*k+')',-1);
    const ul=Math.hypot(e[0]-kn[0],e[1]-kn[1])||1,u=[(e[0]-kn[0])/ul,(e[1]-kn[1])/ul],n=[-u[1],u[0]],at=(d,w)=>[kn[0]+u[0]*d+n[0]*w,kn[1]+u[1]*d+n[1]*w],cu=mc(KP.cuir,'#3d2829',lo),a=at(2,6.2),b=at(2,-6.2),gg=at(12,mx(5.4,5,q)),d=at(12,mx(-4.6,-5,q)),w1=mx(-5,-4.8,q),y1=mx(1,0,q),w2=mx(4.6,4.8,q),y2=mx(-1,0,q);
    c.save();c.translate(e[0],e[1]);if(up>.1)c.rotate(.05*up*k);
    fa(c,mf('M-5 -6L-6.2 3Q-7 6 -6 7.6L13.6 7.6Q15 3.4 8.6 1.6Q4.6 .4 4.4 -6Z','M-4.9 -6L-5.6 0Q-7.8 5.4 -5.6 9.4L5.6 9.4Q7.8 5.4 5.6 0Q5.3 -3 4.9 -6Z',q),cu,1);
    fa(c,mf('M4 -2Q5 .8 8.6 1.8Q14.2 3.6 13.8 5.4Q8 3 3.2 2.6Z','M-4.6 2.4Q-3 .2 0 .2Q3 .2 4.6 2.4Q3 5 0 5Q-3 5 -4.6 2.4Z'.replace('Q-3 5 -4.6 2.4Z','Z'),0),'rgba(255,206,150,'+mx(.3+.2*rim,.2,lo)+')',k*k);
    fa(c,Pd('M-4.4 3Q-2.6 .4 0 .4Q2.6 .4 4.4 3Q0 5.6 -4.4 3Z'),'rgba(255,206,150,'+mx(.3+.2*rim,.2,lo)+')',q*q);
    fa(c,mf('M-6.7 5.7H14.3L13.7 8H-6.2Z','M-6.9 7.5H6.9L6 9.9H-6Z',q),'#150d18',1);fa(c,mf('M-6 1.4L-1 -.6L-.6 1.2L-6.3 3.4Z','M-5.7 -1.6L5.7 -1.6L5.8 .3L-5.8 .3Z',q),KP.laiton,mx(.9,.55,lo));c.restore();
    c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo(gg[0],gg[1],e[0]+w1,e[1]+y1);c.lineTo(e[0]+w2,e[1]+y2);c.quadraticCurveTo(d[0],d[1],b[0],b[1]);c.closePath();c.fillStyle=cu;c.fill();
    c.save();c.clip();c.strokeStyle='rgba(14,6,18,'+mx(.5,.16,q)+')';c.lineWidth=5.4;const L=(s,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();if(s<0){c.moveTo(a[0],a[1]);c.quadraticCurveTo(gg[0],gg[1],e[0]+w1,e[1])}else{c.moveTo(b[0],b[1]);c.quadraticCurveTo(d[0],d[1],e[0]+w2,e[1])}c.stroke()};
    L(-1,'rgba(14,6,18,'+mx(.5,.3,q)+')',5.4);L(1,'rgba(14,6,18,'+.3*q+')',5.4);L(1,'rgba(255,206,150,'+mx(.26+.24*rim,.18,lo)*k+')',2.4);
    c.strokeStyle='rgba(20,8,16,.5)';c.lineWidth=1.1;c.beginPath();for(const v of[9,13,17]){const p=at(v,4),r=at(v+mx(1.6,0,q),mx(-3.5,-4,q));c.moveTo(p[0],p[1]);c.lineTo(r[0],r[1])}c.stroke();c.restore();
    c.save();c.translate(kn[0],kn[1]);c.rotate(Math.atan2(u[1],u[0])-PI/2);fa(c,mf('M-6.4 -4Q0 -8 6.8 -4.4Q8 1 4.6 5Q0 7.6 -4.8 5Q-7.8 1 -6.4 -4Z','M-6.6 -4.2Q0 -8 6.6 -4.2Q7.9 1 4.7 5Q0 7.6 -4.7 5Q-7.9 1 -6.6 -4.2Z',q),mc(KP.acier,'#262e56',lo),1);
    fa(c,mf('M.6 -6Q5 -6 6.8 -4.4Q8 1 4.6 5Q4 0 .6 -6Z','M-2.6 -5.4Q0 -6.6 2.6 -5.4Q3 1 0 4.4Q-3 1 -2.6 -5.4Z',q),'rgba(158,174,238,'+mx(.5,.22,lo)+')',1);sa_(c,mf('M-5.4 4.4Q0 7.4 5 4.6','M-5.2 4.5Q0 7.4 5.2 4.5',q),KP.laiton,1,1);c.restore();c.restore();c.globalAlpha=al;
    return[kn[0]*g,kn[1]]}
  /* ---- bras : coude trouvé dans la profondeur, puis ramené au dessin des deux trois quarts ---- */
  const v3=(S,H,la,lb,po)=>{const n=[H[0]-S[0],H[1]-S[1],H[2]-S[2]],d0=Math.hypot(n[0],n[1],n[2])||1,d=Math.min(d0,la+lb-.2);for(let i=0;i<3;i++)n[i]/=d0;const a=(la*la+d*d-lb*lb)/(2*d),h=Math.sqrt(Math.max(0,la*la-a*a)),z=po[0]*n[0]+po[1]*n[1]+po[2]*n[2],r=[po[0]-z*n[0],po[1]-z*n[1],po[2]-z*n[2]],l=Math.hypot(r[0],r[1],r[2])||1;return[S[0]+n[0]*a+r[0]/l*h,S[1]+n[1]*a+r[1]/l*h]};
  function brasT(c,S,E,Q,lo,rim,cote,k){const r=Math.hypot(Q[0]-E[0],Q[1]-E[1])||1,u=[(Q[0]-E[0])/r,(Q[1]-E[1])/r],n=[-u[1],u[0]],P=[Q[0]-u[0]*Math.min(4,r*.3),Q[1]-u[1]*Math.min(4,r*.3)];
    membre(c,S,E,P,[6.6,6,4.6],mc('#273171','#1a2254',lo),'rgba(5,6,28,'+.5*k+')','rgba(124,142,228,'+mx(.5,.35,lo)*k+')',cote);
    const at=(d,w)=>[E[0]+u[0]*d+n[0]*w,E[1]+u[1]*d+n[1]*w],L=Math.max(5,r-4),a=at(L*.3,6.4),b=at(L*.3,-6.4),d=at(L,-4.4),e=at(L,4.4);
    c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(d[0],d[1]);c.lineTo(e[0],e[1]);c.closePath();c.fillStyle=KP.cuir;c.fill();c.save();c.clip();
    const o=cote>0?[b,d]:[a,e],hi=cote>0?[a,e]:[b,d];c.strokeStyle='rgba(16,6,18,'+.5*k+')';c.lineWidth=5;c.beginPath();c.moveTo(o[0][0],o[0][1]);c.lineTo(o[1][0],o[1][1]);c.stroke();c.strokeStyle='rgba(255,210,150,'+(.3+.35*rim)*k+')';c.lineWidth=2.4;c.beginPath();c.moveTo(hi[0][0],hi[0][1]);c.lineTo(hi[1][0],hi[1][1]);c.stroke();
    c.strokeStyle=KP.laiton;c.lineWidth=1.5;c.lineCap='butt';c.beginPath();for(const v of[.42,.9]){const p=at(L*v,7),q=at(L*v,-7);c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1])}c.stroke();c.restore();return u}
  /* épaulière : z = 1 bras du bâton, -1 bras libre */
  function epaule(c,S,E,ta,z,sc,al){if(al<=.01)return;const ea=Math.max(-1.3,Math.min(1.3,nr(Math.atan2(E[1]-S[1],(E[0]-S[0])*z)-PI/2)));c.save();c.globalAlpha*=al;c.translate(S[0],S[1]);c.scale(z*sc,sc);c.rotate(ta*z+(ea-ta*z)*.24);
    pc(c,'M-9.4 1C-9.6 9 -4 12.6 1 12.4C6 12 9 8 8.6 1Z',KP.acierS,['M-9.4 6C-6 12 4 13 9 5L9 14H-10Z','rgba(143,157,219,.25)']);tr(c,'M-8.4 7.4C-5 12.4 4.6 12.8 8 6.4',KP.laiton,1.2);
    pc(c,'M-10.6 2.6C-12 -7 -5 -11.4 1 -11C8 -10.6 11.4 -4.6 10 2.4C6 7.6 -6 8 -10.6 2.6Z',KP.acier,['M-11 0C-12 -8 -5 -12 1 -11.6C4 -11.4 6 -10 7.6 -8C0 -9 -6 -6 -7.4 3Z','rgba(178,194,255,.55)','M-9 3C-3 5 5 4 10 -2L11 9H-9Z','rgba(6,7,30,.42)']);
    tr(c,'M-9.8 3C-5.4 7 5.4 6.8 9.4 2.4',KP.laiton,1.5);tr(c,'M-10 -2C-9.6 -8 -4 -10.8 1 -10.4','rgba(200,212,255,.9)',1);tr(c,'M.6 -10.6C2.6 -6 2.4 -1 .4 5.6','rgba(6,7,30,.5)',1.1);tr(c,'M1.8 -10.4C3.8 -6 3.6 -1 1.6 5.4','rgba(200,212,255,.4)',.8);c.restore()}
  /* ---- lanterne qui tourne : les montants de la cage défilent, l'éclat du laiton glisse ; à l'arrivée elle retombe sur le dessin du jeu ---- */
  const lai=(c,x0,x1,A,q)=>{const n=A.length-1,g=c.createLinearGradient(x0,0,x1,0);for(let i=0;i<=n;i++){const a=A[i],b=A[n-i];g.addColorStop(a[0]+(1-b[0]-a[0])*q,mc(a[1],b[1],q))}return g};
  function lanterneT(c,x,y,g,col,ang,lamp,S){const l1=Math.max(0,Math.min(1,lamp)),gl=Math.max(0,g)*l1,A=rgbOf(col),D=W.lantern.dark,tone=a=>css(l1<1?mixA(D,a,l1):a),t=clk,w=(1-S.p)/2;c.save();c.translate(x,y);c.rotate(ang);
    {const R=(16+30*gl)*1.8,rg=c.createRadialGradient(0,0,2,0,0,R);rg.addColorStop(0,'rgba(255,245,215,'+(.35+.5*gl)*l1+')');rg.addColorStop(.3,'rgba(255,222,134,'+(.13+.25*gl)*l1+')');rg.addColorStop(.6,'rgba(255,206,96,'+(.07*gl)*l1+')');rg.addColorStop(1,'rgba(255,200,90,0)');c.fillStyle=rg;c.beginPath();c.arc(0,0,R,0,6.283);c.fill()}
    c.scale(.95,.95);const br=lai(c,-13,13,[[0,'#5d3a22'],[.38,'#b07c3e'],[.7,'#e8b866'],[1,'#a06c34']],w),bi=f=>{f(1-w);c.save();c.scale(-1,1);f(w);c.restore()};
    const v=c.createRadialGradient(0,3,1,0,1,16);v.addColorStop(0,tone(mixA(A,[255,255,240],.75)));v.addColorStop(.45,tone(A));v.addColorStop(1,tone(mixA(A,[140,58,20],.5)));c.fillStyle=v;c.fill(Pd('M-10.6 -9H10.6L8.8 12H-8.8Z'));
    bi(a=>{fa(c,Pd('M-10.6 -9H-5.4L-4.6 12H-8.8Z'),'rgba(120,48,20,.3)',a);fa(c,Pd('M10.6 -9H5.4L4.6 12H8.8Z'),'rgba(120,48,20,.14)',a)});
    {const q=Math.sin(t*9)*1.1+Math.sin(t*15.7)*.5,h=1+.1*Math.sin(t*23)+.06*Math.sin(t*37),fl=(w,z,cc)=>{c.fillStyle=cc;c.beginPath();c.moveTo(q*z,11-19*h*z);c.bezierCurveTo(q*.4+2*w,11-12*z,5.4*w,11-7*z,4.4*w,11-2.4*z);c.quadraticCurveTo(0,13,-4.4*w,11-2.4*z);c.bezierCurveTo(-5.6*w,11-6.4*z,-1.6*w+q*.3,11-10*z,q*z,11-19*h*z);c.fill()};
      c.save();c.globalAlpha*=.4+.6*l1;fl(1.25,1.02,'rgba('+css(mixA(A,[255,150,50],.45)).slice(4,-1)+',.55)');fl(.92,.8,css(mixA(A,[255,248,214],.7)));fl(.5,.48,'#fffef4');const u=(t*.9)%1;c.globalAlpha*=1-u;c.fillStyle='#fff0b8';c.fillRect(2.2+Math.sin(t*5)*1.4,2-u*11,1.3,1.3);c.restore()}
    bi(a=>{fa(c,Pd('M-3.2 -7.4L-1.4 -7.4L-3 9L-4 9Z'),'rgba(255,255,240,.55)',a*(.35+.45*l1));fa(c,Pd('M8.8 -7L9.6 -7L8.4 5L7.8 5Z'),'rgba(255,255,240,.55)',a*(.35+.45*l1))});
    tr(c,'M-10.6 -9L-8.8 12M10.6 -9L8.8 12','#4b2c1b',2.3);
    /* cage à six pans : deux crans entre le départ et l'arrivée */
    {const po=[];for(let i=-3;i<=3;i++){const a=-S.v*2*PI/3+i*PI/3+PI/6;if(a>-PI/2-1e-6&&a<PI/2+1e-6)po.push(Math.sin(a))}po.sort((a,b)=>a-b);c.lineCap='round';c.strokeStyle='#5c381f';c.lineWidth=1.7;c.beginPath();for(const s of po){c.moveTo(s*9.8,-9);c.lineTo(s*8.4,12.4)}c.stroke();
      const e=[-1.03,...po.filter(s=>Math.abs(s)<.97),1.03];c.lineWidth=1.2;c.beginPath();for(let i=0;i<e.length-1;i++){const a=e[i]*9.8,b=e[i+1]*9.8,m=(a+b)/2;if(b-a<2)continue;c.moveTo(a,-3.8);c.quadraticCurveTo((a+m)/2-.3,-7.6,m,-8.7);c.quadraticCurveTo((b+m)/2+.3,-7.6,b,-3.8)}c.stroke();
      c.strokeStyle='rgba(255,226,154,.8)';c.lineWidth=.7;c.beginPath();for(const s of po){c.moveTo(s*9.8+.7,-8);c.lineTo(s*8.4+.7,12)}c.stroke()}
    c.fillStyle=br;c.fill(Pd('M-14 -8.6Q-8.6 -11.6 -6.2 -17.4H6.2Q8.6 -11.6 14 -8.6Q0 -5.6 -14 -8.6Z'));c.fill(Pd('M-6.8 -17Q-3 -20.6 -1.6 -26H1.6Q3 -20.6 6.8 -17Q0 -15.4 -6.8 -17Z'));
    bi(a=>{fa(c,Pd('M-14 -8.6Q-8.6 -11.6 -6.2 -17.4H-2.4Q-3.4 -11 -5 -7Q-10 -7.4 -14 -8.6Z'),'rgba(40,16,18,.42)',a);fa(c,Pd('M-6.8 -17Q-3 -20.6 -1.6 -26H-.4Q-1 -20 -2.6 -16.2Z'),'rgba(40,16,18,.42)',a);sa_(c,Pd('M5 -7.2Q3.6 -12 2.6 -16.6M1 -25Q1.4 -20 2.4 -17'),'rgba(60,26,20,.55)',1,a)});
    tr(c,'M-14 -8.6Q0 -5.4 14 -8.6','#ffe7a8',1.3);tr(c,'M-6.6 -17Q0 -15.2 6.6 -17','#ffe7a8',1);
    c.fillStyle=br;c.beginPath();c.arc(0,-26.6,2.2,0,6.283);c.fill();c.strokeStyle='#d9a656';c.lineWidth=1.6;c.beginPath();c.ellipse(0,-30.6,Math.max(.9,2.8*Math.abs(S.p)),2.8,0,0,6.283);c.stroke();
    c.fillStyle=br;c.fill(Pd('M-10.6 11.4Q0 14.4 10.6 11.4L8 16.4Q0 18.8 -8 16.4Z'));tr(c,'M-10.6 11.4Q0 14.4 10.6 11.4','#ffe7a8',1.1);c.fillStyle='#7a4d2a';c.fill(Pd('M-3 17.4H3L1.4 20.4H-1.4Z'));
    c.translate(0,20);c.rotate(-ang*1.5+Math.sin(clk*W.bell.f*.62)*W.bell.a*1.3*S.p);tr(c,'M0 0V3.4','#c79a55',1.1);
    c.fillStyle=lai(c,-6,6,[[0,'#8a5a2c'],[.4,'#e2b05c'],[.65,'#ffe7a8'],[1,'#b07c3e']],w);c.fill(Pd('M-3.8 10C-3.6 1.6 3.6 1.6 3.8 10L6 12.8H-6Z'));tr(c,'M-6 12.8H6','#5c381f',1);tr(c,'M-3.9 9.2H3.9','rgba(92,56,31,.7)',.7);c.fillStyle='#4a2f22';c.beginPath();c.arc(Math.sin(clk*W.bell.f*.62-.9)*1.6*S.p,14,1.5,0,6.283);c.fill();c.restore()}
  /* bâton : la crosse tourne sur elle-même (vue par la tranche au milieu, son trait garde son épaisseur) */
  function hampeT(c,sb,st,gl,col,sw,lamp,S){const a=Math.atan2(st[1]-sb[1],st[0]-sb[0]),L=Math.hypot(st[0]-sb[0],st[1]-sb[1]),lp=Math.min(1,lamp),w=(1-S.p)/2,X=-S.p,pz=d=>{const p=new Path2D();p.addPath(Pd(d),{a:X,b:0,c:0,d:1,e:0,f:0});return p};
    c.save();c.translate(st[0],st[1]);c.rotate(a+PI/2);c.lineCap='round';c.lineJoin='round';const cr=pz('M0 50C0 37 -20 34 -20.6 10C-21 -14 -15 -33 -2.4 -35.4C3 -36 4.4 -32 1.4 -30.6');
    c.fillStyle=lai(c,-3,3,[[0,'#2a1716'],[.45,'#6d4027'],[.8,'#9a6440'],[1,'#5a3422']],w);c.beginPath();c.moveTo(-2.7,L-6);c.lineTo(-2.1,46);c.lineTo(2.1,46);c.lineTo(2.7,L-6);c.closePath();c.fill();
    const g=S.g,g0=L-46,g1=L-104;c.strokeStyle='rgba(28,12,12,.55)';c.lineWidth=.9;c.beginPath();for(let y=L-14;y>L-44;y-=5){c.moveTo(-2.6*g,y);c.quadraticCurveTo(0,y-1,2.5*g,y-4)}for(let y=60;y>50;y-=4){c.moveTo(-2*g,y);c.lineTo(2*g,y-2.4)}c.stroke();
    c.fillStyle=lai(c,-3.4,3.4,[[0,'#2f1a18'],[.5,'#7a4530'],[.85,'#a8694a'],[1,'#5a3022']],w);c.fillRect(-3.2,g1,6.4,g0-g1);c.strokeStyle='rgba(30,12,14,.6)';c.lineWidth=1;c.beginPath();for(let y=g0-2;y>g1+5;y-=6){c.moveTo(-3,y);c.lineTo(3,y-5);c.moveTo(3,y);c.lineTo(-3,y-5)}c.stroke();
    const bg=(y,h,z)=>{c.fillStyle='#7a4d2a';c.fillRect(-z,y,2*z,h);c.fillStyle='#d9a656';c.fillRect(z*(.35*S.p-.55),y,z*1.1,h);c.fillStyle='#ffe7a8';c.fillRect(z*(.475*S.p-.175),y,z*.35,h)};bg(g0-1,3,4);bg(g1-2,3,4);bg(48,5,3.6);bg(L-12,3,3.8);
    c.save();c.translate(0,L);c.fillStyle='#b98542';c.fill(Pd('M-3.4 -9H3.4L2.4 -3L0 1.6L-2.4 -3Z'));c.fillStyle='rgba(255,231,168,.8)';c.fillRect(1.2*S.p-.6,-9,1.2,6.4);c.restore();
    sa_(c,cr,'#4b2c1b',5,1);sa_(c,cr,'#b98542',3.4,1);c.save();c.translate(-.8*S.p,.5);sa_(c,cr,'rgba(255,231,168,'+(.45+.45*lp)+')',1.1,1);c.restore();
    for(const [d,f] of[['M-19.6 22Q-28 18 -27.4 7Q-21.6 11 -20.6 18Z','#a06c34'],['M-20.8 -4Q-29 -10 -26 -20Q-20.4 -15 -20 -8Z','#c79350'],['M-9 38Q-20 41 -25 33Q-17 29.6 -11.6 34Z','#c79350'],['M-13.6 -28.6Q-17 -37.4 -9 -42.6Q-7 -36.4 -9.6 -31.6Z','#d9a656']]){const p=pz(d);c.fillStyle=f;c.fill(p);sa_(c,p,'rgba(75,44,27,.7)',.7,1)}
    c.restore();const ti=nr(a+PI/2),k=.45+.55*ez((Math.abs(ti)-.4)/.6),an=ti*k+sw,H=[st[0]+Math.sin(ti)*31,st[1]-Math.cos(ti)*31],C=[H[0]-Math.sin(an)*31,H[1]+Math.cos(an)*31];lanterneT(c,C[0],C[1],gl,col,an,lamp,S);return C}
  /* ---- le Veilleur pendant le demi-tour : repère de l'écran, pieds en 0 ---- */
  const BU={buste:['M-13 -38Q-16 -20 -12.6 -3Q2 1 15.4 -3Q18.6 -20 17 -38Z','M-16.5 -38Q-17.5 -20 -14.2 -3Q0 1 14.2 -3Q17.5 -20 16.5 -38Z'],
    cein:['M-13.4 -8Q2 -3.6 16.4 -8L16 -2.4Q2 2.2 -13 -2.4Z','M-15.4 -8Q0 -3.6 15.4 -8L15 -2.4Q0 2.2 -15 -2.4Z'],ceinL:['M-14 -8Q2 -3.6 17 -8L17 -6.4Q2 -2 -14 -6.4Z','M-16 -8Q0 -3.6 16 -8L16 -6.4Q0 -2 -16 -6.4Z'],
    mant:['M-19.6 -30C-20.6 -42 -9 -48.6 4 -48.4C15 -48.8 22.6 -42 23 -33C19 -28.4 14.6 -29 11.4 -31.6C7 -24.6 -1 -21 -8 -22.6C-14.6 -23.6 -19 -26 -19.6 -30Z','M-22.4 -31C-22.4 -42 -12 -48.5 0 -48.5C12 -48.5 22.4 -42 22.4 -31C19 -25.4 14 -22.6 8 -23.2C4 -20.4 -4 -20.4 -8 -23.2C-14 -22.6 -19 -25.4 -22.4 -31Z'],
    gal:['M-18.6 -28.4C-15 -24.6 -9 -23.4 -5 -23.8C2 -24.4 7.4 -27.6 10.6 -32.6L12 -33C15 -30.6 19 -30.4 22 -33.6','M-21.8 -31.6C-19 -26.4 -14 -24.1 -8 -24.5C-4 -21.8 4 -21.8 8 -24.5L8 -24.5C14 -24.1 19 -26.4 21.8 -31.6']};
  function veilleurT(c,G,m,t,dt,rim,mL,tu,lum){
    const B=TT(tu.v.bassin),U=TT(tu.v.buste),H=TT(tu.v.tete),S=TT(tu.v.baton),C=TT(tu.v.cape),R=TT(tu.v.pD),L=TT(tu.v.pG),h1=Math.max(0,Math.min(.034,dt));
    /* retards : pans de tissu et lanterne, dans le repère de l'écran */
    const om=m.tp==null||!(dt>0)?0:(U.p-m.tp)/dt;m.tp=U.p;if(m.sj==null)m.sj=m.sjv=m.pl=m.plv=0;const sp=(x,v,tg,w,z)=>{for(let i=0;i<2;i++){m[v]+=((tg-m[x])*w*w-2*z*w*m[v])*h1/2;m[x]+=m[v]*h1/2}};
    sp('sj','sjv',-om*TV.pan[0],TV.pan[1],TV.pan[2]);const sj=m.sj;
    const hy=RG.hip+(1-G.iy)*105+G.by0-G.souffle*.25+tu.plie,HP=[(2+G.q*26)*B.p,hy],ta=(G.q*.95+m.tw)*U.p-om*.008,ca=Math.cos(ta),sa=Math.sin(ta),br=1+G.souffle*.006,
      T=p=>[HP[0]+p[0]*ca-p[1]*br*sa,HP[1]+p[0]*sa+p[1]*br*ca],X=(a,f)=>U.g*(a*U.k+f*U.q),TX=(a,f)=>T([X(a[0],f[0]),mx(a[1],f[1],U.q)]),loc=f=>{c.save();c.translate(HP[0],HP[1]);c.rotate(ta);c.scale(U.g,br);f();c.restore()};
    /* repère du trois quarts, pour les prises */
    const hp0=[2+G.q*26,hy],t0=G.q*.95+m.tw,c0=Math.cos(t0),s0=Math.sin(t0),T0=p=>[hp0[0]+p[0]*c0-p[1]*br*s0,hp0[1]+p[0]*s0+p[1]*br*c0];
    /* bottes et hanches : D bras du bâton (droite du Veilleur), G l'autre */
    const fD=[mx(RG.pied[0]+G.pr,-RG.pied[1]-G.pv,R.v)-2*Math.sin(PI*R.v),mx(1.6,0,R.v)],fG=[mx(RG.pied[1]+G.pv,-RG.pied[0]-G.pr,L.v)+2*Math.sin(PI*L.v),mx(0,1.6,L.v)],hD=[HP[0]+mx(-5,-7,B.v)-B.q,HP[1]+mx(3,2,B.v)],hG=[HP[0]+mx(7,5,B.v)+B.q,HP[1]+mx(2,3,B.v)];
    /* cape : deux pans de tissu, celui qu'il quitte se range derrière lui, l'autre s'ouvre ; doublure de face */
    const anc=z=>{const p=U.p*z,x=(a,f,b)=>p>=0?a*U.k+f*U.q:b*U.k+f*U.q;return[[x(15,17,9),-40],[x(10,12,5),-37],[x(5,6,2),-32]].map(([a,y])=>{const q=T([-a*z,y]);return[q[0]*z,q[1]]})},
      pas=(p,z)=>{if(dt>0){m['a'+z]=Math.min(.05,(m['a'+z]||0)+dt);while(m['a'+z]>=1/60-1e-6){capePas(p,A[z],t,Math.min(2,G.vent),-G.cape*900-Math.abs(om)*TV.elan*(z===tu.dir?1:.35),G.capeUp*1500);m['a'+z]-=1/60}}for(let j=0;j<3;j++){p[j*CN][0]=A[z][j][0];p[j*CN][1]=A[z][j][1]}},A={};
    A[1]=anc(1);A[-1]=anc(-1);
    for(const z of[1,-1])if(!m.pan[z]){const p=m.pan[z]=capeInit(A[z]);for(let i=0;i<90;i++)capePas(p,A[z],t-1.5+i/60,.6,120,0)}
    pas(m.pan[1],1);pas(m.pan[-1],-1);
    const ouv=z=>ez((C.p*z+.8)/1.7),range=z=>{const w=ouv(z),p=m.pan[z];return p.map((a,n)=>{const j=n/CN|0,i=n%CN,r=i/(CN-1),o=A[z][j];return[mx(mx(o[0],-10+j*3.4,Math.min(1,r*2)),a[0],w),mx(mx(o[1],-9,r),a[1],w)]})},w1=ouv(1),w2=ouv(-1);
    for(const [f,u] of[[fD,tu.lD],[fG,tu.lG]]){c.fillStyle='rgba(0,0,0,'+.5*Math.max(0,1-u/9)+')';c.beginPath();c.ellipse(f[0]+4*(f===fD?R.p:L.p),f[1]+.6,mx(13,10,(f===fD?R:L).q),mx(2.3,3,(f===fD?R:L).q),0,0,6.283);c.fill()}
    {const P1=range(1),P2=range(-1),e=C.q;if(w1>.02&&w2>.02){c.fillStyle='#0b0e2c';c.beginPath();crb(c,P1.slice(2*CN),1);crb(c,P2.slice(2*CN).reverse().map(a=>[-a[0],a[1]]),0);c.closePath();c.fill()}
      const un=z=>{if((z>0?w1:w2)<.02)return;c.save();c.scale(z,1);cape(c,z>0?P1:P2,rim,e);c.restore()};un(C.p>=0?-1:1);un(C.p>=0?1:-1)}
    const jD=()=>jambeT(c,hD,fD,G.lr*R.k+tu.lD,R.v,rim,R),jG=()=>jambeT(c,hG,fG,G.lv*L.k+tu.lG,1-L.v,rim,L);let kD,kG;if(B.p>0){kG=jG();kD=jD()}else{kD=jD();kG=jG()}
    /* bâton : même main, il passe devant lui */
    const zS=(S.s-TS)/(1-TS),bp=p=>[p[0]*S.p,p[1]+zS*3-tu.lS],sb=bp(G.sb),st=bp(G.st);st[0]-=tu.dir*tu.lS*.9*-1;const an=Math.atan2(st[1]-sb[1],st[0]-sb[0]),ux=Math.cos(an),uy=Math.sin(an);
    {const e=[st[0]-ux*W.appui.baton,st[1]-uy*W.appui.baton];sb[0]=mx(e[0],sb[0],.0);sb[1]=e[1]}
    const a0=Math.atan2(G.st[1]-G.sb[1],G.st[0]-G.sb[0]),vx=Math.cos(a0),vy=Math.sin(a0),pr=(Q,R0)=>{const fx=Q[0]-G.h[0],fy=Q[1]-G.h[1];if(Math.hypot(fx,fy)<=R0)return 0;const p=fx*vx+fy*vy,d2=fx*fx+fy*fy-p*p;return d2<R0*R0?p-Math.sign(p)*Math.sqrt(R0*R0-d2):p},
      dl=Math.hypot(G.h[0]-G.sb[0],G.h[1]-G.sb[1])+mx(pr(T0(RG.sN),51),pr(T0(RG.sF),38.5),S.v),hD2=[sb[0]+ux*dl,sb[1]+uy*dl];
    /* bras du bâton */
    const p=U.p,SD=T([-(p>=0?9:15)*U.k-17*U.q,-36]),SG=T([(p>=0?15:9)*U.k+17*U.q,-36]),la=mx(27,20,U.v),lb=mx(25.5,20,U.v),fin=ez((Math.abs(p)-.45)/.55);
    let E=v3([SD[0],SD[1],18*U.c],[hD2[0],hD2[1],16+30*zS],26,25,[-.75,1,-.2]);{const e=ik(SD,hD2,la,lb,p>=0?1:-1)[0];E=mx2(E,e,fin)}
    /* bras libre */
    const pF0=(()=>{const q=T0(RG.sF),h=[G.h[0]-vx*21*(1-G.cnt),G.h[1]-vy*21*(1-G.cnt)];return h})(),l0=[mL[0],mL[1]],lF=[25.5,1+(mL[1]-2)*.7],lE=[9-mL[0]*.2,8+mL[1]*.4],le=p>=0?l0:lE;
    let hG2=T([le[0]*U.k+lF[0]*U.q+sj*.35,le[1]*U.k+lF[1]*U.q]);const k2=G.deux*ez(1-tu.v.baton*4);if(k2>0)hG2=mx2(hG2,pF0,k2);
    const ga=mx(20,27,U.v),gb=mx(20,25.5,U.v),g1=ik(SG,hG2,ga,gb,1),g2=ik(SG,hG2,ga,gb,-1),EG=mx2(g1[0],g2[0],ez(1-Math.max(0,p)));hG2=g1[1];
    const brG=()=>{const u=brasT(c,SG,EG,hG2,mx(1,0,U.v),rim*mx(1,.8,U.v),p>=0?-1:-1,mx(.45,1,U.k));mainL(c,[hG2[0]-u[0]*2,hG2[1]-u[1]*2],p>=-.2?u:u,G.mf+(1-G.mf)*k2)},
      brD=()=>{brasT(c,SD,E,hD2,U.v,rim*mx(.8,1,U.v),p>=0?-1:1,mx(.45,1,U.k))},ta1=ta;
    const Gdev=p<.12,Ddev=p>-.12;if(!Gdev)brG();if(!Ddev)brD();
    /* jupe : du genou gauche au genou droit de l'écran */
    {const g=B.g,k=B.k,q=B.q,KA=g>0?kD:[-kG[0],kG[1]],KB=g>0?kG:[-kD[0],kD[1]],TT0=a=>{const r=T([a[0]*g,a[1]]);return[r[0]*g,r[1]]},w0=TT0([-12*k-14*q,-5]),w1=TT0([15*k+14*q,-5]),hx=HP[0]*g,bas=Math.min(-5.5,Math.max(KA[1],KB[1])+1.5),xa=Math.min(KA[0]-mx(10,9,q),hx-mx(14,16.5,q)),xb=Math.max(KB[0]+mx(7,9,q),hx+mx(15,16.5,q)),sw=m.jx*k+sj*g*.8,
      gx=mx(Math.max(w1[0]+3+sw*.2,KB[0]+13),w1[0]+4+sw*.2,q),gy=mx(Math.min((w1[1]+bas)/2,KB[1]-4),(w1[1]+bas)/2,q);
      c.save();c.scale(g,1);const by=mx(-2,1,q),jup=()=>{c.beginPath();c.moveTo(w0[0],w0[1]);c.quadraticCurveTo(w0[0]-mx(3,4,q)+sw*.2,(w0[1]+bas)/2,xa+sw*.7,bas+1);c.quadraticCurveTo((xa*2+xb)/3+sw,bas+4.6,(xa+xb)/2+sw,bas+1);c.quadraticCurveTo((xa+xb*2)/3+sw,bas+mx(4,4.6,q),xb+sw*.8,bas+by);c.quadraticCurveTo(gx,gy,w1[0],w1[1]);c.closePath()};
      jup();c.fillStyle=KP.rob;c.fill();c.save();c.clip();const jx=(k,y)=>[w0[0]+(w1[0]-w0[0])*k+((xa+(xb-xa)*k+sw)-(w0[0]+(w1[0]-w0[0])*k))*y,w0[1]+(bas+5-w0[1])*y],pan=(a,b,col,al)=>{if(al<.01)return;const p=jx(a,0),q=jx(a,1),r=jx(b,1),s=jx(b,0);c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.lineTo(r[0],r[1]);c.lineTo(s[0],s[1]);c.closePath();const ga=c.globalAlpha;c.globalAlpha=ga*al;c.fillStyle=col;c.fill();c.globalAlpha=ga};
      const D1='rgba(5,6,28,.6)',L1='rgba(112,130,216,.26)';pan(-.3,mx(.2,.1,q),D1,1);pan(mx(.27,.12,q),mx(.36,.2,q),L1,1);pan(mx(.36,.2,q),mx(.46,.28,q),'rgba(5,6,28,.5)',1);pan(mx(.6,.9,q),1.4,'rgba(5,6,28,'+mx(.34,.6,q)+')',1);pan(.8,.88,L1,q);pan(.72,.8,'rgba(5,6,28,.5)',q);c.restore();
      c.lineCap='round';c.strokeStyle='rgba(255,214,150,'+(.4+.45*rim)*k+')';c.lineWidth=1.3;c.beginPath();c.moveTo(w1[0],w1[1]+3);c.quadraticCurveTo(gx-.6,gy,xb+sw*.8-.6,bas-2.6);c.stroke();
      c.strokeStyle='rgba(214,172,96,.75)';c.beginPath();c.moveTo(xa+sw*.7+1.5,bas-1.4);c.quadraticCurveTo((xa*2+xb)/3+sw,bas+2.2,(xa+xb)/2+sw,bas-1.4);c.quadraticCurveTo((xa+xb*2)/3+sw,bas+mx(1.6,2.2,q),xb+sw*.8-1.5,bas+mx(-4.4,-1.4,q));c.stroke();c.restore();tu.bas=bas}
    const q=U.q,k=U.k,mu=n=>mf(BU[n][0],BU[n][1],q);
    loc(()=>{const b=mu('buste');c.fillStyle=KP.rob;c.fill(b);c.save();c.clip(b);fa(c,Pd('M-16 -40H-5Q-8 -20 -5 0H-16Z'),'rgba(5,6,28,.55)',k);fa(c,Pd('M14 -40H20V0H13Q16.6 -20 14 -40Z'),'rgba(5,6,28,.3)',k);fa(c,Pd('M-20 -40H-10Q-12 -20 -10 0H-20ZM20 -40H10Q12 -20 10 0H20Z'),'rgba(5,6,28,.45)',q);c.restore()});
    /* tabard */
    {const g=U.g,p0=TX([1,-34],[-8,-34]),p1=TX([15,-34],[8,-34]),q0=TX([1.4,-2],[-8,-2]),q1=TX([15.6,-2],[8,-2]),tb=m.tx*U.p+sj,yb=Math.min(-5.5,tu.bas+4),dk=(p>0?kG[0]-hG[0]:kD[0]-hD[0])*k,b0=[q0[0]+tb*.9+dk*.45-g,yb-mx(4,5,q)],b1=[q1[0]+tb*.9+dk*.6+g*mx(2,1,q),yb-mx(6.5,5,q)],bm=[(b0[0]+b1[0])/2+tb*.25,yb+4.5];
      c.beginPath();c.moveTo(p0[0],p0[1]);c.lineTo(q0[0],q0[1]);c.quadraticCurveTo(q0[0]+tb*.15,(q0[1]+b0[1])/2,b0[0],b0[1]);c.lineTo(bm[0],bm[1]);c.lineTo(b1[0],b1[1]);c.quadraticCurveTo(q1[0]+tb*.15+g,(q1[1]+b1[1])/2,q1[0],q1[1]);c.lineTo(p1[0],p1[1]);c.closePath();
      c.fillStyle=lin(c,g*mx(20,0,q),-84,g*mx(4,0,q),-14,[[0,KP.cr0],[.5,'#e9d3b2'],[1,KP.cr1]]);c.fill();c.save();c.clip();
      const omb=(a,b,d,s,al)=>{const x=g*s,ga=c.globalAlpha;c.globalAlpha=ga*al;c.fillStyle=KP.crS;c.beginPath();c.moveTo(a[0]-2*x,a[1]);c.lineTo(a[0]+3.6*x,a[1]);c.lineTo(b[0]+3*x,b[1]);c.lineTo(d[0]+5*x,d[1]+3);c.lineTo(d[0]-3*x,d[1]);c.lineTo(b[0]-2*x,b[1]);c.fill();c.globalAlpha=ga};omb(p0,q0,b0,1,mx(1,.7,q));if(q>.02)omb(p1,q1,b1,-1,.7*q);
      c.fillStyle=KP.crS;c.beginPath();c.moveTo(q0[0]-2*g,q0[1]);c.lineTo(q1[0]+2*g,q1[1]);c.lineTo(q1[0]+2*g,q1[1]+mx(5,6.5,q));c.lineTo(q0[0]-2*g,q0[1]+mx(8,6.5,q));c.fill();
      c.strokeStyle='rgba(255,250,226,'+.75*k+')';c.lineWidth=2.2;c.beginPath();c.moveTo(p1[0]-1.4*g,p1[1]);c.lineTo(q1[0]-1.4*g,q1[1]);c.quadraticCurveTo(q1[0]+tb*.15-.4*g,(q1[1]+b1[1])/2,b1[0]-1.4*g,b1[1]);c.stroke();c.restore();
      c.strokeStyle='rgba(201,154,82,.95)';c.lineWidth=1.3;c.lineJoin='miter';c.beginPath();c.moveTo(b0[0]+.8*g,b0[1]-2.4);c.lineTo(bm[0],bm[1]-2.6);c.lineTo(b1[0]-.6*g,b1[1]-2.4);c.stroke();
      const m0=[(q0[0]+q1[0])/2,(q0[1]+q1[1])/2],kk=.56,ex=m0[0]+(bm[0]-m0[0])*kk*.82,ey=m0[1]+(bm[1]-m0[1])*kk,h=Math.max(.5,Math.min(1,(bm[1]-m0[1])/33));c.save();c.translate(ex,ey);c.rotate(Math.atan2(-(bm[0]-m0[0])*.8,bm[1]-m0[1]));c.scale(mx(.92,1.04,q)*h,mx(.92,1,q)*h);c.translate(-8.4,18.4);
      c.lineCap='round';c.lineJoin='round';c.strokeStyle=KP.encre;c.lineWidth=1.4;c.stroke(Pd('M5.2 -20.4H11.4L12.4 -13.6H4.4ZM4 -20.4L8.3 -24.6L12.6 -20.4'));c.beginPath();c.arc(8.3,-26,1.4,0,6.283);c.stroke();c.fillStyle='#e0913a';c.fill(Pd('M8.3 -19.4Q10.4 -16.6 8.3 -14.6Q6.2 -16.6 8.3 -19.4Z'));c.restore()}
    loc(()=>{const b=mu('cein');c.fillStyle=KP.cuir;c.fill(b);c.save();c.clip(b);fa(c,mu('ceinL'),'rgba(255,206,150,.45)',1);fa(c,Pd('M-14 -10H-6L-5 3H-14Z'),'rgba(14,5,16,.5)',k);fa(c,Pd('M-17 -10H-11L-10 3H-17ZM17 -10H11L10 3H17Z'),'rgba(14,5,16,.4)',q);c.restore();
      c.save();c.translate(mx(8.3,0,q),0);c.fillStyle=KP.laiton;c.fillRect(-3.7,-7.6+q*.8,7.4,8.4);c.fillStyle=KP.laitonL;c.fillRect(-3.7,-7.6+q*.8,7.4,1.6);c.fillStyle=KP.cuirS;c.fillRect(-1.8,-5.2+q*.8,3.6,4);c.restore()});
    /* épaulière du côté lointain, sous le mantelet */
    if(!Ddev)epaule(c,SD,E,ta,1,1-.42*k,cl(q*5));if(!Gdev)epaule(c,SG,EG,ta,-1,1-.42*k,cl(q*5));
    loc(()=>{const b=mu('mant');c.fillStyle='#26307a';c.fill(b);c.save();c.clip(b);fa(c,Pd('M-20 -30C-20 -42 -9 -49 4 -49L6 -44C-6 -44 -13 -38 -14 -28Z'),'rgba(126,144,232,.4)',k);fa(c,Pd('M11 -49L25 -48V-30L11.4 -31C13 -36 13 -43 11 -49Z'),'rgba(6,7,30,.42)',k);fa(c,Pd('M-8 -21C-4 -28 -3 -34 -4 -40L2 -40C3 -32 1 -26 -2 -21Z'),'rgba(6,7,30,.4)',k);
      fa(c,Pd('M-23 -30C-22 -42 -13 -48 -7 -49L-9 -44C-15 -41 -18 -36 -18 -29ZM23 -30C22 -42 13 -48 7 -49L9 -44C15 -41 18 -36 18 -29Z'),'rgba(126,144,232,.32)',q);fa(c,Pd('M-11 -50Q-9 -31 0 -29Q9 -31 11 -50Z'),'rgba(6,7,30,.5)',q);c.restore();
      sa_(c,mu('gal'),KP.laiton,1.4,1);sa_(c,Pd('M15 -46.4C20 -43.6 22.8 -39 23 -34'),'rgba(255,222,150,'+(.35+.5*rim)+')',1.3,k*k);
      const bx=mx(9.6,0,q),by=mx(-36,-28.5,q);c.fillStyle=KP.laitonS;c.beginPath();c.arc(bx,by,4,0,6.283);c.fill();c.fillStyle=KP.laiton;c.beginPath();c.arc(bx,by-.3,3.2,0,6.283);c.fill();c.fillStyle='#ffce6a';c.beginPath();c.arc(bx+.3*k,by-.6,1.6,0,6.283);c.fill()});
    /* tête : elle part la première et tourne sur le cou */
    {const N=T([4*U.p,-42]);c.save();c.translate(N[0]+(H.p-U.p)*2,N[1]+tu.plie*.2);c.rotate(ta*.35+(G.tete+m.hd)*H.p+(H.p-U.p)*.05);c.scale(H.g,1);teteT(c,rim,G.clin,G.flamme,H.q);c.restore()}
    /* lanterne : elle traîne derrière le geste */
    {const x=st[0],v=m.lx0==null||!(dt>0)?0:(x-m.lx0)/dt;m.lx0=x;sp('pl','plv',Math.max(-TV.lampe[1],Math.min(TV.lampe[1],v*TV.lampe[0])),TV.lampe[2],TV.lampe[3])}
    const LC=hampeT(c,sb,st,lum.gl,lum.col,G.lampe*S.p+m.pl,lum.lamp,S);
    if(!Ddev)poing(c,hD2,an,1);else{brD();poing(c,hD2,an,1);epaule(c,SD,E,ta,1,p<0?1-.42*k:1,1)}
    if(Gdev){brG();epaule(c,SG,EG,ta,-1,p>0?1-.42*k:1,p>0?cl(q*5):1)}
    return LC}
  /* ---- état : va(face, t) demande un sens ; chaque pièce part de là où elle est, donc un demi-tour peut être repris en route ---- */
  const TP=['tete','baton','buste','bassin','pD','pG','cape'];
  LB.watcherTour=face=>{const N={face:face||1,dir:face||1,t0:-9,on:false,v:{},p:face||1,lD:0,lG:0,lS:0,plie:0},b={},vit={};for(const n of TP){N.v[n]=face<0?1:0;b[n]=N.v[n];vit[n]=0}
    const r0={lD:0,lG:0,lS:0,plie:0},cfg=n=>n==='pD'?(N.dir<0?TV.pied1:TV.pied2):n==='pG'?(N.dir<0?TV.pied2:TV.pied1):TV[n],
      /* quintique : part avec la vitesse du geste interrompu, arrive arrêtée ; une pièce déjà lancée n'attend pas */
      val=(n,t)=>{const [d0,D]=cfg(n),d=vit[n]?0:d0,x1=N.dir<0?1:0,u=cl((t-N.t0-d)/D),u3=u*u*u;return cl(b[n]+(x1-b[n])*u3*(10-15*u+6*u*u)+vit[n]*D*(u-u3*(6-8*u+3*u*u)))};
    N.at=t=>{if(!N.on)return false;const e=t-N.t0;if(e>=TV.fin||e<-.01){N.on=false;for(const n of TP)N.v[n]=N.dir<0?1:0;N.p=N.dir;N.lD=N.lG=N.lS=N.plie=0;N.fini=true;return false}
      for(const n of TP)N.v[n]=val(n,t);const pas=n=>{const [d,D]=cfg(n);return TV.pas*Math.sin(PI*cl((e-d)/D))*Math.min(1,Math.abs((N.dir<0?1:0)-b[n])*2.5)},A=Math.min(1,Math.abs((N.dir<0?1:0)-b.baton)*2.5),u=cl((e-TV.baton[0])/TV.baton[1]);
      N.lD=pas('pD');N.lG=pas('pG');N.lS=TV.leve*A*Math.pow(Math.sin(PI*u),1.2);N.plie=2.2*A*Math.sin(PI*cl(e/.75));{const z=1-ez(e/.22);if(z>0)for(const n in r0)N[n]+=r0[n]*z}N.p=TT(N.v.baton).p;return true};
    N.va=(f,t)=>{if(f===N.dir)return;if(still()){N.dir=N.face=f;N.on=false;N.p=f;for(const n of TP)N.v[n]=f<0?1:0;return}
      const en=N.at(t),v={};if(en)for(const n of TP)v[n]=(N.v[n]-val(n,t-.008))/.008;for(const n of TP){b[n]=N.v[n];vit[n]=v[n]||0}for(const n in r0)r0[n]=en?N[n]:0;N.dir=f;N.t0=t;N.neuf=!N.on;N.on=true};
    return N};
  /* x, y = pieds ; k = échelle ; N = LB.watcherTour ; même retour que LB.drawWatcher. Hors du demi-tour : le dessin du jeu, inchangé */
  LB.drawWatcherTour=(c,x,y,k,N,pose,t,opt)=>{const on=N.at(t),f=on?1:N.dir;c.save();c.translate(x,y);c.scale(f*k,k);const r=LB.drawWatcher(c,0,0,pose,t,Object.assign({},opt,on||N.fini?{tour:N}:{},{far:!on&&f<0}));c.restore();return{lx:x+r.lx*f*k,ly:y+r.ly*k,shake:r.shake}};

