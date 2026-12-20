# C3 : accroches (aucune forme redessinée). Après (LIS3.on) : mass() (aplat, ombre propre, liseré) traite une forme faite de plusieurs
# morceaux (bras de la souche : os, coude, avant-bras, poing ; bois du cerf : merrain et andouillers) comme UNE seule forme. Aujourd'hui l'ombre
# et le liseré sont découpés en pair-impair : là où deux morceaux se recouvrent, l'ombre s'inverse et un liseré passe en travers de la jointure.
rep("function mass(c,p,box,l,P,o){","""const LIS3=window.LIS3={on:true,rs(){},T:null,
  tmp(c){const cv=c.canvas;if(!LIS3.T)LIS3.T=document.createElement('canvas');const e=LIS3.T;if(e.width<cv.width||e.height<cv.height){e.width=Math.max(e.width,cv.width);e.height=Math.max(e.height,cv.height)}
    const x=e.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,e.width,e.height);x.setTransform(c.getTransform());return x},
  put(c){c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(LIS3.T,0,0);c.restore()},
  mass(c,p,box,l,P,o){o=o||{};const d1=o.d1||5,d2=o.d2||30,[bx,by,bw,bh]=box,big=[bx-300,by-300,bw+600,bh+600];
    c.save();c.clip(p);
    c.fillStyle=P.lit;c.fillRect(bx-4,by-4,bw+8,bh+8);
    c.save();c.translate(-l[0]*d1,-l[1]*d1);c.fillStyle=P.base;c.fill(p);c.restore();
    let x=LIS3.tmp(c);x.fillStyle=P.sh;x.fillRect(...big);x.globalCompositeOperation='destination-out';x.fillStyle='#000';x.translate(l[0]*d2,l[1]*d2);x.fill(p);LIS3.put(c);
    if(o.brush!==false){const a=o.ang==null?-1.57:o.ang;brush(c,box,o.n||Math.round(bw*bh/200),P.tch,o.seed||1,a,o.len||18,o.w||2.4);brush(c,box,o.n2||Math.round(bw*bh/420),P.dk,(o.seed||1)+7,a,o.len||16,o.w||2.4)}
    if(o.paint)o.paint(c);
    const rw=o.rw||2.4;x=LIS3.tmp(c);x.fillStyle=RIM(o.ra||.55);x.fill(p);x.globalCompositeOperation='destination-out';x.fillStyle='#000';x.translate(-l[0]*rw,-l[1]*rw);x.fill(p);LIS3.put(c);
    c.restore()}};
function mass(c,p,box,l,P,o){if(LIS3.on)return LIS3.mass(c,p,box,l,P,o);""")
rep("let SP=null;","let SP=null;LIS3.rs=()=>{SP=null};")
# un seul sens de tracé pour tous les morceaux d'une forme : sinon (règle non nulle) le coude et le poing de la souche se trouent (on voit le fond au travers)
rep("  mass(c,p,box,l,P,o){o=o||{};","  cw(P){if(!LIS3.on)return P;let a=0;for(let i=0;i<P.length;i++){const q=P[i],r=P[(i+1)%P.length];a+=q[0]*r[1]-r[0]*q[1]}return a<0?P.slice().reverse():P},\n  mass(c,p,box,l,P,o){o=o||{};")
rep("path.addPath(polyP(strip(Q1,58,40,1)));path.addPath(polyP(strip(Q2,40,24,1)));","path.addPath(polyP(LIS3.cw(strip(Q1,58,40,1))));path.addPath(polyP(LIS3.cw(strip(Q2,40,24,1))));")
rep("for(const sg of G.segs)addPts(p,strip(sg.P,sg.w0,sg.w1,.8));","for(const sg of G.segs)addPts(p,LIS3.cw(strip(sg.P,sg.w0,sg.w1,.8)));")
# Plus clair (retour de Kevin, 20 déc.) : l'écorce sombre (souche, cerf) remonte vers un gris-vert de lune, pour se lire sur le décor ; l'os ne bouge pas
rep("  mass(c,p,box,l,P,o){o=o||{};","""  clair:{ton:[169,174,146],sh:.14,base:.25,lit:.28,rim:.15,seuil:70},
  pal(P){const K=LIS3.clair,h=s=>{const m=/^#([0-9a-f]{6})$/i.exec(s);return m?[0,2,4].map(i=>parseInt(m[1].substr(i,2),16)):null},b=h(P.base);
    if(!b||b[0]+b[1]+b[2]>3*K.seuil)return P;const mx=(s,k)=>{const v=h(s);return v?'rgb('+v.map((x,i)=>Math.round(x+(K.ton[i]-x)*k)).join(',')+')':s};
    return Object.assign({},P,{sh:mx(P.sh,K.sh),base:mx(P.base,K.base),lit:mx(P.lit,K.lit),_r:K.rim})},
  mass(c,p,box,l,P,o){o=o||{};P=LIS3.pal(P);if(P._r)o=Object.assign({},o,{ra:(o.ra||.55)+P._r});""")
# Pied de la souche (retour de Kevin, 20 déc.) : elle SORT du sol au lieu d'être posée dessus. Contreforts qui plongent dans la terre,
# bourrelet de terre et de mousse qui mange le bas du tronc, dalles soulevées par la poussée, bas du tronc assombri au contact.
rep("c.fillStyle='#020302';for(const g of[-1,1]){c.beginPath();c.ellipse(BX+g*14,BY+22,11,7,g*.35,0,TAU);c.fill()}",
"""c.fillStyle='#020302';for(const g of[-1,1]){c.beginPath();c.ellipse(BX+g*14,BY+22,11,7,g*.35,0,TAU);c.fill()}
    if(LIS3.on){const E={sh:'#0b100a',base:'#182016',lit:'#2f3a29',tch:'rgba(80,96,70,.3)',dk:'rgba(0,0,0,.35)'},ST={sh:'#1a2019',base:'#2e372c',lit:'#4f5a49',tch:'rgba(120,130,110,.25)',dk:'rgba(0,0,0,.3)'};
      /* contact : le bas du tronc s'assombrit en entrant dans la terre */
      c.save();c.clip(polyP(STUMP));const gr=c.createLinearGradient(0,-60,0,8);gr.addColorStop(0,'rgba(6,10,6,0)');gr.addColorStop(1,'rgba(6,10,6,.75)');c.fillStyle=gr;c.fillRect(-260,-70,520,80);c.restore();
      /* racines qui quittent le tronc et plongent sous les dalles */
      for(const [a,m,b,w0] of [[[-176,-8],[-214,-6],[-246,12],22],[[-120,-2],[-146,4],[-164,16],18],[[-44,2],[-52,8],[-66,18],16],[[52,2],[62,8],[78,18],16],[[124,-2],[152,4],[172,16],18],[[180,-8],[220,-6],[252,12],22]]){
        const P=bzp(a,m,b,10);mass(c,polyP(LIS3.cw(strip(P,w0,4,.9))),[Math.min(a[0],b[0])-30,-30,Math.abs(b[0]-a[0])+60,60],lS,BARK,{d1:2,d2:6,brush:false,rw:1.4,ra:.45})}
}""")
# l'ombre propre de la souche (décalage de 70) laissait une bande sombre à bord net au tiers bas du tronc : décalage court, le pied s'assombrit par le contact ;
# sprite élargi pour que le bourrelet et les contreforts ne soient pas coupés
rep("s.stump=spr(-240,-260,250,30,c=>{const p=polyP(STUMP);mass(c,p,[-210,-245,420,255],lS,BARK,{d1:7,d2:70,","s.stump=spr(LIS3.on?-300:-240,-260,LIS3.on?300:250,LIS3.on?40:30,c=>{const p=polyP(STUMP);mass(c,p,[-210,-245,420,255],lS,BARK,{d1:7,d2:LIS3.on?16:70,")
# le sol (dalles soulevées, terre retournée, mousse) ne suit pas la souche : calque à part, posé au sol, dessiné devant le pied sans balancement ni secousse
rep("  });\n  decorate(s);","""  });
  /* le pied (dalles soulevées, terre retournée, mousse) : u = ouverture du sol (0 fermé, 1 ouvert), hw = demi-largeur du trou (celle du tronc au ras du sol) */
  if(LIS3.on){const E={sh:'#0b100a',base:'#182016',lit:'#2f3a29',tch:'rgba(80,96,70,.3)',dk:'rgba(0,0,0,.35)'},ST={sh:'#1a2019',base:'#2e372c',lit:'#4f5a49',tch:'rgba(120,130,110,.25)',dk:'rgba(0,0,0,.3)'};
    LIS3.pied=(c,u,hw)=>{const r=rnd(77),f=hw/205;
      /* fissures qui partent du trou */
      c.strokeStyle='rgba(4,6,3,.8)';c.lineCap='round';for(let i=0;i<8;i++){const sd=i%2?1:-1,x0=sd*(hw-6),L=36+r()*40,y0=6+r()*8;c.lineWidth=2.4-i*.15;c.beginPath();c.moveTo(x0,y0);c.lineTo(x0+sd*L*.5,y0+(r()-.4)*8);c.lineTo(x0+sd*L,y0+(r()-.4)*12);c.stroke()}
      /* dalles poussées : à plat dans le parvis, puis soulevées et basculées vers l'extérieur à mesure que le tronc passe */
      for(const [x,y,w,h,a] of [[-236,4,40,11,-.38],[-196,10,34,10,.22],[-150,12,30,9,-.12],[-96,14,28,8,.16],[100,14,28,8,-.18],[150,12,30,9,.14],[200,10,34,10,-.24],[240,4,40,11,.4]]){
        const X=Math.sign(x)*Math.max(Math.abs(x)*(.72+.28*u),hw+w*.3),Y=12+(y-12)*u-7*Math.sin(Math.PI*u),A=a*u+(x<0?-.5:.5)*Math.sin(Math.PI*u)*.5,k=Math.cos(A),s2=Math.sin(A);
        const q=[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].map(([p0,p1])=>[X+p0*k-p1*s2,Y+p0*s2+p1*k]);mass(c,polyP(q),[X-w,Y-w,2*w,2*w],lS,ST,{d1:2,d2:5,brush:false,rw:1.3,ra:.45})}
      /* terre retournée : la lèvre du trou, qui cache la coupe du tronc */
      for(let i=0;i<11;i++){const v=i/10,x=(-1+2*v)*(hw+40)+(r()-.5)*16,cx=Math.min(1,Math.abs(x)/(hw+40)),y=12-6*(1-cx),w=(26+r()*16)*(.55+.45*u),h=9+r()*4,a1=r(),a2=r(),cl=r()<.5?E.base:E.sh;
        fillP(c,[[x-w*.7,y+6],[x-w*.4,y-5-a1*6],[x+w*.3,y-6-a2*5],[x+w*.75,y+5],[x+w*.1,y+9]],cl)}
      for(let i=0;i<9;i++){const x=(-1+2*r())*hw,y=10+r()*4,w=(6+r()*9)*u,b1=r(),b2=r();if(w>1)fillP(c,[[x-w,y+2],[x-w*.5,y-3-b1*3],[x+w*.4,y-2-b2*3],[x+w,y+2],[x+w*.2,y+4],[x-w*.4,y+4]],MOSS[i%3])}};
    LIS3.hw=rise=>{if(rise>218)return 30+92*Math.max(0,(430-rise)/212);const T=[[-218,118],[-170,122],[-120,124],[-70,132],[-30,150],[-6,172],[6,200]],y=-rise;for(let i=1;i<T.length;i++)if(y<=T[i][0]){const a=T[i-1],b=T[i],q=(y-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*Math.max(0,Math.min(1,q))}return 200};
    s.pied=spr(-300,-30,300,40,c=>LIS3.pied(c,1,200))}
  decorate(s);""")
# le trou derrière le tronc, puis la lèvre du sol devant lui : pendant la sortie de terre (S.rise) le sol s'ouvre et s'écarte ; ensuite le calque fixe
rep("function drawStump(c,S){need();const t=S.t,sx=Math.sin(t*61)*S.shake,sy=Math.cos(t*47)*S.shake*.6;","""function drawStump(c,S){need();const t=S.t,sx=Math.sin(t*61)*S.shake,sy=Math.cos(t*47)*S.shake*.6;
  if(LIS3.on&&SP.pied&&S.split<=0&&S.rise>0){const hw=LIS3.hw(S.rise);c.save();c.translate(S.x,S.y);c.fillStyle='#050704';c.beginPath();c.ellipse(8,6,hw+8,9,0,0,TAU);c.fill();c.fillStyle='#10150d';c.beginPath();c.ellipse(8,3,hw+2,4,0,Math.PI,TAU);c.fill();c.restore()}""")
rep("c.fillRect(-14,-240,30,250);c.restore()}}\n  c.restore()}","c.fillRect(-14,-240,30,250);c.restore()}}\n  c.restore();if(LIS3.on&&SP.pied&&S.split<=0){c.save();c.translate(S.x,S.y);if(S.rise>0){const hw=LIS3.hw(S.rise);LIS3.pied(c,Math.max(0,Math.min(1,(hw-30)/170)),hw)}else put(c,SP.pied);c.restore()}}")
