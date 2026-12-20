/* Planche « la Sans-Fond » : les dessins « Après » (dans l'IIFE du chapitre ; rien de ce fichier ne va dans le jeu tel quel).
   La forme II redessinée dans la DA du C1 : une seule chair (celle des tentacules de la forme I, mate), pas de rouille sur elle.
   1. le manteau : masse mate cuite une fois (aplat, plan éclairé, plan d'ombre, assise sombre au bord, côtes, pores, couronne, touches,
      liseré clair vers la lune, liseré chaud côté lanterne) ; ses festons sont les assises de ses bras ;
   2. la gueule : lèvre charnue, deux rangs de dents d'ivoire à deux tons, gorge noire ; au fond, la lumière volée, petite et fixe (elle ne pulse pas) ;
   3. une tentacule unique pour tout (bras, liens, sorts) : ruban effilé, face éclairée et face d'ombre qui suivent la lumière sans saut, liseré
      seulement côté lumière, ventouses côté ombre, crochets d'ivoire, assise renflée au départ, bout en crosse qui serre ;
   4. les liens : chaque pièce tenue par une tentacule qui part du bord du manteau et fait deux tours sur la pièce (tour arrière, pièce, tour avant).
   Coût : manteau cuit une fois (un drawImage par image), tentacules en quelques remplissages ; aucun calque plein écran, aucun halo. */
var SFN={fix:true,force:null};
(function(){
  const TAU=Math.PI*2,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lp=(a,b,k)=>a+(b-a)*k;
  const LX=-.55,LY=-.835;                               // la lumière : la lune, en haut à gauche (même côté que le liseré des pièces)
  const CH='#0f4652',CH_L='#185f69',CH_D='#09303a',CH_A='#05202a',BORD='rgba(2,15,21,.9)',LIS='rgba(204,250,236,.8)',CHAUD='rgba(255,196,150,.34)';
  const VENT='#86b9ae',VENT_C='#062831',DENT='#ddd3b6',DENT_O='#8e866f';
  let A=null,AG=null;                                   // ce que DA4 prête (SFN.lie) : MED, IM_, K, rondePos, bronze (lu au premier dessin : certaines constantes sont posées plus bas dans DA4)
  SFN.lie=g=>{AG=g;A=null;CORPS=null};const AA=()=>A||(A=AG());
  const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
  /* ---------- la tentacule : un ruban sur une ligne de points (centre, demi-largeur) ---------- */
  const bz=(P,u)=>{const v=1-u;return[v*v*v*P[0][0]+3*v*v*u*P[1][0]+3*v*u*u*P[2][0]+u*u*u*P[3][0],v*v*v*P[0][1]+3*v*v*u*P[1][1]+3*v*u*u*P[2][1]+u*u*u*P[3][1]]};
  /* ligne : n points de la courbe, largeur de w0 à w1 ; crosse : le bout s'enroule vers la face d'ombre (une prise) */
  function ligne(P,w0,w1,n,crosse,assise){const Q=[];for(let i=0;i<=n;i++){const u=i/n;let e=lp(w0,w1,Math.pow(u,.85))/2;if(assise)e*=1+.4*Math.pow(Math.max(0,1-u/.16),2);Q.push([...bz(P,u),e])}
    let lon=0;for(let i=1;i<=n;i++)lon+=Math.hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]);if(crosse&&lon>w0*2){const a=Q[n-1],b=Q[n],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;let tx=dx/l,ty=dy/l;const nx=-ty,ny=tx,s=(nx*LX+ny*LY)>0?-1:1,rc=Math.min(Math.max(3,w1*1.05),lon*.08),cx=b[0]+nx*s*rc,cy=b[1]+ny*s*rc;
      let an=Math.atan2(b[1]-cy,b[0]-cx);const m=7;for(let j=1;j<=m;j++){an-=s*1.45*TAU/2/m*1.4;const rr=rc*(1-j/m*.45);Q.push([cx+Math.cos(an)*rr,cy+Math.sin(an)*rr,w1/2*(1-j/m*.55)])}}
    return Q}
  function ruban(c,Q,al,o={}){if(al<=0||Q.length<3)return;const n=Q.length-1,U=[],D=[],M=[],S_=[],N=[];
    for(let i=0;i<=n;i++){const a=Q[Math.max(0,i-1)],b=Q[Math.min(n,i+1)];let tx=b[0]-a[0],ty=b[1]-a[1];const l=Math.hypot(tx,ty)||1;tx/=l;ty/=l;const nx=-ty,ny=tx,e=Q[i][2];
      const s=cl((nx*LX+ny*LY)*2.6,-1,1);N.push([nx,ny,s,tx,ty]);U.push([Q[i][0]+nx*e,Q[i][1]+ny*e]);D.push([Q[i][0]-nx*e,Q[i][1]-ny*e]);
      M.push([Q[i][0]+nx*e*s*.12,Q[i][1]+ny*e*s*.12]);S_.push([Q[i][0]-nx*e*s,Q[i][1]-ny*e*s])}
    const poly=(X,Y,i0=0,i1=n)=>{c.beginPath();c.moveTo(X[i0][0],X[i0][1]);for(let i=i0+1;i<=i1;i++)c.lineTo(X[i][0],X[i][1]);for(let i=i1;i>=i0;i--)c.lineTo(Y[i][0],Y[i][1]);c.closePath()};
    c.save();c.globalAlpha*=al;c.lineJoin='round';c.lineCap='round';
    const dk=o.loin?.55:0;
    poly(U,D);c.fillStyle=dk?'#0a3440':CH;c.fill();c.strokeStyle=BORD;c.lineWidth=Math.max(1,Q[0][2]*.11);c.stroke();
    poly(M,S_);c.fillStyle=dk?'#062530':CH_D;c.fill();
    /* l'assise : le départ dans l'ombre du manteau (deux pas, pas de dégradé) */
    if(o.assise){const k=Math.max(2,Math.round(n*.1));poly(U,D,0,k);c.fillStyle='rgba(3,20,27,.5)';c.fill();poly(U,D,k,Math.min(n,k*2));c.fillStyle='rgba(3,20,27,.22)';c.fill()}
    /* liseré clair : seulement là où le bord regarde la lumière */
    c.strokeStyle=o.loin?'rgba(170,230,215,.35)':LIS;c.lineWidth=Math.max(.8,Q[0][2]*.13);c.beginPath();let on=false;
    for(let i=1;i<n;i++){const s=N[i][2];if(Math.abs(s)>.45){const e=Q[i][2]*.8,x=Q[i][0]+N[i][0]*e*s,y=Q[i][1]+N[i][1]*e*s;on?c.lineTo(x,y):c.moveTo(x,y);on=true}else on=false}c.stroke();
    /* touche chaude : le flanc tourné vers la lanterne du Veilleur (à gauche), sur les gros bras seulement */
    if(!o.loin&&Q[0][2]>=7){c.strokeStyle=CHAUD;c.lineWidth=Q[0][2]*.18;c.beginPath();on=false;for(let i=Math.round(n*.12);i<n*.62;i++){const sw=-N[i][0];if(Math.abs(sw)>.55){const e=Q[i][2]*.62*Math.sign(sw),x=Q[i][0]+N[i][0]*e,y=Q[i][1]+N[i][1]*e;on?c.lineTo(x,y):c.moveTo(x,y);on=true}else on=false}c.stroke()}
    /* ventouses (face d'ombre) */
    if(!o.loin){const V=[];for(let i=2;i<n-1;i+=2){const s=N[i][2],e=Q[i][2];if(Math.abs(s)<.4||e<2.6)continue;V.push([Q[i][0]-N[i][0]*e*s*.5,Q[i][1]-N[i][1]*e*s*.5,e*.3,Math.atan2(N[i][4],N[i][3])])}
      if(V.length){c.fillStyle=VENT;c.beginPath();for(const[x,y,r,a]of V){c.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r);c.ellipse(x,y,r,r*.72,a,0,TAU)}c.fill();c.fillStyle=VENT_C;c.beginPath();for(const[x,y,r]of V){c.moveTo(x+r*.42,y);c.arc(x,y,r*.42,0,TAU)}c.fill()}}
    /* crochets d'ivoire sur la face d'ombre : la Sans-Fond reste un monstre */
    if(o.crocs){const Lt=[],Sh=[];for(let i=3;i<n-2;i+=3){const sg=Math.sign(N[i][2])||1,e=Q[i][2],bx=Q[i][0]-N[i][0]*e*sg,by=Q[i][1]-N[i][1]*e*sg,ox=-N[i][0]*sg,oy=-N[i][1]*sg,tx=N[i][3],ty=N[i][4],h=e*1.5+3,b=e*.42+1,tp=[bx+ox*h+tx*h*.55,by+oy*h+ty*h*.55];
        Lt.push([[bx-tx*b,by-ty*b],tp,[bx,by]]);Sh.push([[bx,by],tp,[bx+tx*b,by+ty*b]])}
      for(const[L_,col]of[[Lt,DENT],[Sh,DENT_O]]){c.fillStyle=col;c.beginPath();for(const[p,q,r]of L_){c.moveTo(...p);c.lineTo(...q);c.lineTo(...r);c.closePath()}c.fill()}}
    c.restore()}
  /* les deux signatures du jeu, redessinées : tentacule(c,p0,p1,p2,p3,w,a,crocs) et chair(c,p,w,fin,al) */
  const dep=P=>Math.atan2(P[1][1]-P[0][1],P[1][0]-P[0][0]);
  SFN.tentacule=(c,p0,p1,p2,p3,w,a,crocs)=>{const P=[p0,p1,p2,p3];ruban(c,ligne(P,w*1.15,Math.max(2.4,w*.2),18,w>=9,true),cl(a/.8),{crocs,assise:true});if(w>=9)collet(c,p0,w*1.15,dep(P),cl(a/.8))};
  SFN.chair=(c,p,w,fin=.1,al=1)=>{ruban(c,ligne(p,w,Math.max(3,w*fin),18,true,true),al,{assise:true});collet(c,p[0],w,dep(p),al)};
  /* ---------- deux tours sur une pièce : ellipse autour de la pièce (repère de la pièce), une moitié derrière, une moitié devant ---------- */
  function tours(c,T,devant,al){const{x,y,ang,R,ry,w,ph}=T,ca=Math.cos(ang),sa=Math.sin(ang),m=22,P=[];
    for(let j=0;j<=m;j++){const f=ph+j/m*TAU*1.15,lx=Math.cos(f)*R,ly=Math.sin(f)*ry+j/m*w*1.05-w*.5;P.push([x+lx*ca-ly*sa,y+lx*sa+ly*ca,Math.sin(f)>0,w*(1-j/m*.35)])}
    c.save();c.globalAlpha*=al;c.lineCap='round';c.lineJoin='round';
    const passe=(col,k,dx,dy)=>{c.strokeStyle=col;c.lineWidth=w*.85*k;c.beginPath();let on=false;for(let j=0;j<m;j++){const a=P[j],b=P[j+1];if(a[2]!==devant){on=false;continue}if(!on)c.moveTo(a[0]+dx,a[1]+dy);c.lineTo(b[0]+dx,b[1]+dy);on=true}c.stroke()};
    passe(BORD,1.22,0,0);passe(devant?CH:CH_D,1,0,0);if(devant){passe(CH_D,.45,-LX*w*.22,-LY*w*.22);passe(LIS,.16,LX*w*.34,LY*w*.34)}
    c.restore()}
  /* ---------- les liens vers les pièces de sa ronde ---------- */
  const RT={tete:40,epL:30,epR:30,cage:30,ancre:24,veilleuse:20,yL:18,yR:18,rR1:26,rR2:26,brasLH:18,brasLB:18,brasRH:18};
  const GROS=new Set(['tete','epL','epR','cage','ancre']);
  const PRISE={};
  /* départ sur le bord du manteau, dans la direction de la pièce (continu : la pièce tourne autour d'elle sans à-coup) */
  function bord(med,a,k=1){const r=med.r,ro=med.rot||0,ca=Math.cos(a),sa=Math.sin(a),lx=ca*1.08*r*k,ly=(sa>0?.38+.08*sa:sa*1.02)*r*k+.12*r,cr=Math.cos(ro),sr=Math.sin(ro);return[med.x+lx*cr-ly*sr,med.y+lx*sr+ly*cr]}
  function lien(c,n,q,med,tent,t){const al=cl(tent/.75)*(1-cl((q.tenu||0)/.4));if(al<=0)return;const z=q.z??0,a=Math.atan2((q.y-med.y)/.8,q.x-med.x),p0=bord(med,a,z<0?.8:.97),gros=GROS.has(n),seed=n.length*1.7+n.charCodeAt(0)*.13;
    const R=(RT[n]||18)*(q.sx||1)*1.05,ry=R*.36,ang=q.r||0,ca=Math.cos(ang),sa=Math.sin(ang);
    /* le tour commence du côté qui regarde le départ */
    const vx=(p0[0]-q.x)*ca+(p0[1]-q.y)*sa,vy=-(p0[0]-q.x)*sa+(p0[1]-q.y)*ca,ph=Math.atan2(vy/ry,vx/R),w1=gros?7.5:5.5,w0=gros?17:12;
    const ex=Math.cos(ph)*R,ey=Math.sin(ph)*ry-w1*.5,E=[q.x+ex*ca-ey*sa,q.y+ex*sa+ey*ca];
    let tx=-Math.sin(ph)*R,ty=Math.cos(ph)*ry;const tl=Math.hypot(tx,ty)||1;tx/=tl;ty/=tl;const Tx=tx*ca-ty*sa,Ty=tx*sa+ty*ca;
    const L=Math.hypot(E[0]-p0[0],E[1]-p0[1]),ox=Math.cos(a),oy=Math.sin(a)*.8,sw=Math.sin(t*1.3+seed)*9,sw2=Math.cos(t*1.05+seed)*7;
    const P=[p0,[p0[0]+ox*L*.32+sw,p0[1]+oy*L*.32+L*.14+sw2],[E[0]+Tx*L*.32,E[1]+Ty*L*.32],E];
    const T={x:q.x,y:q.y,ang,R,ry,w:w1,ph};PRISE[n]={T,al};
    tours(c,T,false,al);ruban(c,ligne(P,w0,w1,14,false,false),al,{assise:true});
    if(z>=0){const k=cl(z/.35)*al;if(k>0)collet(c,p0,w0,a,k)}}
  /* le collet : l'attache du bras sur le manteau (pli sombre dessous, bourrelet éclairé dessus) */
  function collet(c,p,w,a,k){c.save();c.globalAlpha*=k;c.translate(p[0],p[1]);c.rotate(a+Math.PI/2);c.fillStyle='rgba(3,20,27,.75)';c.beginPath();c.ellipse(0,w*.05,w*.62,w*.24,0,0,TAU);c.fill();
    c.strokeStyle=LIS;c.lineWidth=Math.max(.8,w*.07);c.beginPath();c.ellipse(0,-w*.04,w*.56,w*.18,0,Math.PI*1.1,Math.PI*1.7);c.stroke();c.restore()}
  SFN.lien=lien;
  SFN.tient=(c,n)=>{const p=PRISE[n];if(!p)return;delete PRISE[n];tours(c,p.T,true,p.al)};
  /* Anneaux : l'anneau tenu, deux tours sur le jonc, devant l'anneau */
  SFN.anneauPrise=(c,q,r,or)=>{const T={x:q[0],y:q[1]+2,ang:0,R:7,ry:12,w:6,ph:Math.PI*.9};tours(c,T,true,1)};
  /* ---------- le manteau, cuit une fois (rayon 80 de la maquette) ---------- */
  const R0=80,XS=[1.24,.88,.53,.18,-.18,-.53,-.88,-1.24],NY=x=>.2+.1*(1-Math.abs(x)/1.24),BY=x=>NY(x)+.34-.06*Math.abs(x);
  function manteau(r){const p=new Path2D();p.moveTo(-1.24*r,.2*r);p.bezierCurveTo(-1.32*r,-.72*r,-.78*r,-1.2*r,0,-1.22*r);p.bezierCurveTo(.78*r,-1.2*r,1.32*r,-.72*r,1.24*r,.2*r);
    for(let i=0;i<7;i++){const a=XS[i],b=XS[i+1],m=(a+b)/2;p.quadraticCurveTo(m*r,BY(m)*r+.1*r,b*r,NY(b)*r)}p.closePath();return p}
  let CORPS=null;
  function cuire(){const sc=(AA().K||5/3)*1.35,w=300,h=200,ox=150,oy=128,e=document.createElement('canvas');e.width=Math.round(w*sc);e.height=Math.round(h*sc);const x=e.getContext('2d');x.setTransform(sc,0,0,sc,ox*sc,oy*sc);
    const r=R0,body=manteau(r);x.fillStyle=CH;x.fill(body);x.save();x.clip(body);
    /* plan éclairé (lune, en haut à gauche) et plan d'ombre (à droite), à bords nets */
    x.fillStyle=CH_L;x.beginPath();x.moveTo(-1.3*r,.3*r);x.bezierCurveTo(-1.32*r,-.72*r,-.78*r,-1.24*r,.05*r,-1.24*r);x.bezierCurveTo(-.45*r,-1.06*r,-.92*r,-.62*r,-.96*r,.3*r);x.closePath();x.fill();
    x.fillStyle=CH_D;x.beginPath();x.moveTo(.42*r,-1.2*r);x.bezierCurveTo(1.05*r,-.98*r,1.4*r,-.4*r,1.3*r,.35*r);x.lineTo(.84*r,.4*r);x.bezierCurveTo(1.0*r,-.28*r,.86*r,-.84*r,.42*r,-1.2*r);x.closePath();x.fill();
    /* côtes : du sommet jusqu'aux creux des festons, là où partent les bras (un sillon sombre, une arête claire à gauche) */
    for(let i=1;i<7;i++){const X=XS[i],path=()=>{x.beginPath();x.moveTo(X*.12*r,-1.1*r);x.quadraticCurveTo(X*1.08*r,-.78*r,X*r,NY(X)*r)};
      path();x.strokeStyle='rgba(3,20,27,.78)';x.lineWidth=.05*r;x.stroke();x.save();x.translate(-.032*r,-.01*r);path();x.strokeStyle='rgba(150,226,210,.2)';x.lineWidth=.018*r;x.stroke();x.restore()}
    /* touches de pinceau, dans la forme */
    const R_=rnd(907);x.lineCap='round';for(let i=0;i<90;i++){const px=(R_()*2.5-1.25)*r,py=(R_()*1.7-1.2)*r,an=Math.atan2(py+1.2*r,px)+(R_()-.5)*.4,l=(.08+R_()*.16)*r;
      x.strokeStyle=i%3?'rgba(2,14,19,.22)':'rgba(130,206,192,.12)';x.lineWidth=(.012+R_()*.02)*r;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+Math.cos(an)*l*.5+2,py+Math.sin(an)*l*.5,px+Math.cos(an)*l,py+Math.sin(an)*l);x.stroke()}
    /* assise : le bord du manteau plus sombre, festonné */
    x.fillStyle='rgba(3,20,27,.72)';x.beginPath();x.moveTo(-1.4*r,(NY(-1.24)-.12)*r);for(let i=7;i>=0;i--){const X=XS[i];if(i<7){const m=(X+XS[i+1])/2;x.quadraticCurveTo(m*r,(BY(m)-.04)*r,X*r,(NY(X)-.12)*r)}else x.lineTo(X*r,(NY(X)-.12)*r)}
    x.lineTo(1.4*r,(NY(1.24)-.12)*r);x.lineTo(1.4*r,r);x.lineTo(-1.4*r,r);x.closePath();x.fill();
    /* couronne : la cloche vivante (un bourrelet au sommet) */
    x.fillStyle=CH_D;x.beginPath();x.ellipse(0,-1.1*r,.34*r,.11*r,0,0,TAU);x.fill();x.fillStyle=CH;x.beginPath();x.ellipse(-.02*r,-1.13*r,.28*r,.075*r,0,0,TAU);x.fill();
    x.strokeStyle='rgba(204,250,236,.5)';x.lineWidth=.02*r;x.beginPath();x.ellipse(-.02*r,-1.13*r,.26*r,.065*r,0,Math.PI*1.1,Math.PI*1.8);x.stroke();
    /* quatre pores (à la place des boucles) : creux noirs, lèvre basse éclairée, trois petites dents */
    [[-.86,-.5,-.7],[-.46,-.86,-.35],[.46,-.86,.35],[.86,-.5,.7]].forEach(([u,v,an])=>{x.save();x.translate(u*r,v*r);x.rotate(an);x.fillStyle=CH_A;x.beginPath();x.ellipse(0,.01*r,.15*r,.085*r,0,0,TAU);x.fill();
      x.fillStyle='#020c11';x.beginPath();x.ellipse(0,0,.11*r,.055*r,0,0,TAU);x.fill();x.fillStyle=DENT_O;x.beginPath();for(const k of[-.05,0,.05]){x.moveTo((k-.018)*r,.05*r);x.lineTo(k*r,.012*r);x.lineTo((k+.018)*r,.05*r)}x.fill();
      x.strokeStyle='rgba(150,226,210,.4)';x.lineWidth=.016*r;x.beginPath();x.ellipse(0,0,.13*r,.075*r,0,.15,Math.PI-.15);x.stroke();x.restore()});
    x.restore();
    /* liserés : clair vers la lune (haut gauche), chaud vers la lanterne (flanc gauche, bas) */
    const rim=(dx,dy,col,a,clip)=>{const m=document.createElement('canvas');m.width=e.width;m.height=e.height;const y=m.getContext('2d');y.drawImage(e,0,0);y.globalCompositeOperation='destination-out';y.drawImage(e,dx*sc,dy*sc);
      y.globalCompositeOperation='source-in';y.fillStyle=col;y.fillRect(0,0,m.width,m.height);x.save();x.setTransform(1,0,0,1,0,0);if(clip){x.beginPath();x.rect(...clip.map(v=>v*sc));x.clip()}x.globalAlpha=a;x.drawImage(m,0,0);x.restore()};
    rim(1.7,1.5,'#cff7e8',.85);rim(2.2,-.3,'#ffc496',.42,[0,oy-.7*r,ox-.4*r,h]);
    return{img:e,w,h,ox,oy}}
  /* ---------- la Sans-Fond (même signature que le jeu) ---------- */
  function bras(c,r,t,ouvert,k,x0,crocs,w,long,loin){const s=(m,o)=>Math.sin(t*(1.1+.13*k)*m+k*1.9+o)*r*.2,y0=NY(x0)-.06,sg=Math.sign(x0)||1,L=long*(.42+.58*ouvert),ev=crocs?.5:.18;
    const P=[[x0*r,y0*r],[(x0*1.22+sg*.12)*r+s(.6,0)*.3,(y0+L*.3)*r],[(x0*1.0-sg*ev*.6)*r-s(.8,2),(y0+L*.66)*r],[(x0*1.15+sg*ev)*r+s(1,4),(y0+L)*r]];
    ruban(c,ligne(P,w*r,Math.max(2.2,w*r*.16),loin?12:16,!loin,true),loin?.85:1,{crocs:crocs&&ouvert>.6,assise:!loin,loin})}
  SFN.sansFond=(c,x,y,r,t,a=1,ouvert=1,Q={})=>{if(a<=0||r<2)return;const pli=Q.pli||0,clos=Q.clos||0,lum=Q.lum??1;
    if(!CORPS)CORPS=cuire();c.save();c.globalAlpha*=a;c.translate(x,y);c.rotate(Q.rot||0);c.scale(lp(1,.52,pli),lp(1,1.34,pli));
    /* bras : filaments loin derrière, puis les bras des creux de festons (les deux du bord à crochets) */
    for(let k=0;k<3;k++){const x0=(k-1)*.5;bras(c,r,t,ouvert,k+7,x0,false,.09,2.3+(k%2)*.3,true)}
    [[XS[3],.17,1.7],[XS[4],.17,1.8],[XS[2],.2,1.95],[XS[5],.2,2.0],[XS[1],.27,1.7],[XS[6],.27,1.75]].forEach(([x0,w,l],k)=>bras(c,r,t,ouvert,k,x0,w>.2,w,l,false));
    const C=CORPS,f=r/R0;c.drawImage(C.img,-C.ox*f,-C.oy*f,C.w*f,C.h*f);
    bouche(c,r,t,ouvert,clos,lum);c.restore()};
  /* la gueule du manteau : lèvre, gorge, la lumière volée tout au fond (fixe), deux rangs de dents */
  function dents(c,cx,cy,rx,ry,n,l,lar,rotA,cols,cut){const Lt=[],Sh=[];for(let i=0;i<n;i++){const a=i/n*TAU+rotA,d=TAU/n*lar,ll=l*(i%2?.72:1),
        b1=[cx+Math.cos(a-d)*rx,cy+Math.sin(a-d)*ry],b2=[cx+Math.cos(a+d)*rx,cy+Math.sin(a+d)*ry],bm=[cx+Math.cos(a)*rx,cy+Math.sin(a)*ry],tp=[cx+Math.cos(a+d*.5)*rx*(1-ll),cy+Math.sin(a+d*.5)*ry*(1-ll)];
      const lit=((b1[0]-bm[0])*LX+(b1[1]-bm[1])*LY)>0;(lit?Lt:Sh).push([b1,bm,tp]);(lit?Sh:Lt).push([bm,b2,tp])}
    for(const[L_,col]of[[Lt,cols[0]],[Sh,cols[1]]]){c.fillStyle=col;c.beginPath();for(const[p,q,s]of L_){c.moveTo(...p);c.lineTo(...q);c.lineTo(...s);c.closePath()}c.fill()}}
  function bouche(c,r,t,ouvert,clos,lum){const gy=-r*.34,rx=r*.6*(.5+.5*ouvert),ry=r*.5*(.18+.82*ouvert);
    c.fillStyle=CH_A;c.beginPath();c.ellipse(0,gy+r*.03,rx*1.2,ry*1.22,0,0,TAU);c.fill();                       // le bourrelet de la lèvre, dans l'ombre
    c.fillStyle=CH;c.beginPath();c.ellipse(0,gy,rx*1.14,ry*1.15,0,0,TAU);c.fill();
    c.strokeStyle=LIS;c.lineWidth=Math.max(1,r*.018);c.beginPath();c.ellipse(0,gy,rx*1.12,ry*1.13,0,Math.PI*1.02,Math.PI*1.62);c.stroke();
    c.strokeStyle=CHAUD;c.lineWidth=r*.025;c.beginPath();c.ellipse(0,gy,rx*1.1,ry*1.1,0,Math.PI*.7,Math.PI*1.0);c.stroke();
    c.save();c.beginPath();c.ellipse(0,gy,rx,ry,0,0,TAU);c.clip();c.fillStyle='#01070b';c.fillRect(-rx,gy-ry,rx*2,ry*2);
      c.strokeStyle='#062430';c.lineWidth=r*.035;for(const k of[.66,.36]){c.beginPath();c.ellipse(0,gy+r*.03*(1-k),rx*k,ry*k,0,0,TAU);c.stroke()}
      if(lum>0){const ly=gy+r*.06,rr=r*.15,g=c.createRadialGradient(0,ly,0,0,ly,rr);g.addColorStop(0,`rgba(240,255,253,${lum})`);g.addColorStop(.45,`rgba(108,232,238,${.85*lum})`);g.addColorStop(1,'rgba(20,110,130,0)');c.fillStyle=g;c.fillRect(-rr,ly-rr,rr*2,rr*2)}
      dents(c,0,gy,rx*.98,ry*.98,10,.4*ouvert,.36,.31,['#8f8771','#5c5748']);
      dents(c,0,gy,rx*1.06,ry*1.06,14,.46*ouvert,.36,.1,[DENT,DENT_O]);
    c.restore();
    /* la gueule close : des pétales de chair qui se rabattent */
    if(clos>0){const np=6;for(let k=0;k<np;k++){const a0=k/np*TAU-.52,a1=(k+1)/np*TAU-.52,am=(a0+a1)/2,P0=[Math.cos(a0)*rx*1.1,gy+Math.sin(a0)*ry*1.12],P1=[Math.cos(a1)*rx*1.1,gy+Math.sin(a1)*ry*1.12],
        M=[Math.cos(am)*rx*1.12,gy+Math.sin(am)*ry*1.15],T2=[M[0]*(1-clos),gy+(M[1]-gy)*(1-clos)],lit=(Math.cos(am)*LX+Math.sin(am)*LY)>0;
      c.beginPath();c.moveTo(...P0);c.quadraticCurveTo(...M,...P1);c.lineTo(...T2);c.closePath();c.fillStyle=lit?CH_L:k%2?CH:CH_D;c.fill();c.strokeStyle=BORD;c.lineWidth=Math.max(1,r*.016);c.stroke()}}}
  /* la grande gueule (Gouffre, crachats, contres dorés) : gorge noire, lèvre charnue, trois couronnes de dents d'ivoire qui tournent ; la lumière volée au fond, petite et fixe */
  SFN.gueule=(c,t,r,a)=>{if(a<=0||r<3)return;const M_=AA().IM_();c.save();c.globalAlpha*=cl(a);c.translate(...M_);
    c.fillStyle=CH_A;c.beginPath();c.arc(0,r*.04,r*1.12,0,TAU);c.fill();c.fillStyle=CH;c.beginPath();c.arc(0,0,r*1.06,0,TAU);c.fill();
    c.strokeStyle=LIS;c.lineWidth=Math.max(1.2,r*.02);c.beginPath();c.arc(0,0,r*1.04,Math.PI*1.02,Math.PI*1.62);c.stroke();c.strokeStyle=CHAUD;c.lineWidth=r*.03;c.beginPath();c.arc(0,0,r*1.02,Math.PI*.7,Math.PI*1.0);c.stroke();
    c.fillStyle='#01070b';c.beginPath();c.arc(0,0,r,0,TAU);c.fill();
    c.fillStyle='#03141b';c.beginPath();c.arc(-r*.04,-r*.05,r*.62,0,TAU);c.fill();c.fillStyle='#01070b';c.beginPath();c.arc(r*.02,r*.03,r*.5,0,TAU);c.fill();
    const rr=r*.16,g=c.createRadialGradient(0,0,0,0,0,rr);g.addColorStop(0,'rgba(240,255,253,1)');g.addColorStop(.45,'rgba(108,232,238,.85)');g.addColorStop(1,'rgba(20,110,130,0)');c.fillStyle=g;c.fillRect(-rr,-rr,rr*2,rr*2);
    for(const[k,n,sens,cols,l]of[[.45,9,1,['#4c4a40','#302e28'],.42],[.7,13,-1,['#8d856f','#5c5748'],.4],[1,18,1,[DENT,DENT_O],.36]])dents(c,0,0,r*k,r*k,n,l,.26,t*.5*sens,cols);
    c.restore()};
  /* la ronde (rage 2) : chaque cloche tenue par une tentacule, lâchée quand elle part (skip) */
  SFN.ronde=(c,t,n,a,skip,v)=>{if(a<=0)return;AA();const MED=A.MED,med={x:MED.x,y:MED.y,r:MED.r};for(let i=0;i<n;i++){if(skip&&skip[i])continue;const[x,y,z]=A.rondePos(i,n,t,v),sc=1.05+.15*z,q={x,y,r:Math.sin(t*6+i)*.25,sx:sc,sy:sc,z};
      lien(c,'ronde'+i,q,med,.75*a,t);A.bronze(c,x,y,sc,q.r,a);SFN.tient(c,'ronde'+i)}};
  RT.ronde0=RT.ronde1=RT.ronde2=RT.ronde3=RT.ronde4=RT.ronde5=RT.ronde6=16;
})();
