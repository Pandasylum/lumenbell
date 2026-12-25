/* ===== le Clocher : la neige du premier plan portée par la caméra, la neige qui se pose sur le Colosse éteint, le nuage de cendre de la grêle (planche docs/planches/c1-defauts.html, validée le 25 décembre) ===== */
const HIVER=(()=>{const {ez,cl,lerp,sin,cos,choc,TAU}=DEF,LG=LB.grands,HZ=LG.HZ,HV={};
/* la neige au premier plan : même cadrage que le lieu, un peu amplifié (elle est plus près de nous), secousse comprise */
HV.flocons=(c,tm,k,SEC,t,g)=>{const z=k.z,x=Math.max(480/z,Math.min(960-480/z,k.x)),y=Math.max(270/z,Math.min(540-270/z,k.y)),Z=1+(z-1)*1.2,s=reduce||!LB.access.get('shake')?0:Math.max(0,...SEC.map(([a,f,d])=>f*choc(t,a,d,0)));c.save();c.translate(480+sin(t*83)*s*.6,270+cos(t*71)*s*1.1);c.scale(Z,Z);c.translate(-x,-y);BEL3.neige(c,tm,g);c.restore()};
/* gros plan : les flocons s'écartent avec le lieu, mais ne deviennent pas des disques */
HV.gros=z=>1/Math.sqrt(z);
/* petites toiles de travail, à la taille réduite où la neige se peint ; rendues dès que la scène est finie */
const TL={};LB.mem.set('c1-hiver',{uses:[],free:()=>{for(const n in TL){LB.mem.zero(TL[n]);delete TL[n]}}});
const toile=(n,w,h)=>{LB.mem.use('c1-hiver');const o=TL[n]||(TL[n]=document.createElement('canvas'));if(o.width!==w||o.height!==h){o.width=w;o.height=h}const x=o.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.clearRect(0,0,w,h);return x};
/* ---- 10. la neige : elle se pose sur tout ce qui regarde le ciel. Colonne par colonne, son propre contour est relevé d'une épaisseur en bosses ; une pente raide n'en garde presque pas ---- */
HV.pose=(c,o,t,E)=>{const {corps,p,T,X3,CS,D}=E,k=ez((t-1.45)/1.7)*(1-.3*ez((t-T.oeil)/.6));/* son feu la fait fondre, puis elle part */if(k<=.01||t>=T.eclat+.02)return;
 const QF=.5,lg=LB.ailes.rw(c.canvas),w=Math.ceil(lg*QF),h=Math.ceil(c.canvas.height*QF),M=toile('m',w,h),N=toile('n',w,h),B=toile('b',w,h),T0=c.getTransform(),TR=new DOMMatrix([T0.a*QF,0,0,T0.d*QF,(T0.e+(lg-c.canvas.width)/2)*QF,T0.f*QF]),z=TR.a;   /* peinte à demi-taille, et seulement là où elle peut tenir : du haut du corps à la taille */
 const y0=Math.max(0,Math.floor((D-440*CS)*TR.d+TR.f)),y1=Math.min(h,Math.ceil((D-112*CS)*TR.d+TR.f)),H_=y1-y0;if(H_<2)return;
 M.save();M.beginPath();M.rect(0,y0,w,H_);M.clip();M.setTransform(TR);corps(M,{...p,dos:null,feu:0});M.restore();M.setTransform(1,0,0,1,0,0);
 /* l'épaisseur suit son corps, pas l'écran : les bosses restent où elles sont quand la caméra bouge */
 const ox=X3(),ep=x=>k*(7.5+4.6*sin(x*.071+1)+3*sin(x*.163+2.2)+1.6*sin(x*.31)),pas=8,a=Math.max(0,Math.floor((ox-230*CS)*z+TR.e)),b=Math.min(w,Math.ceil((ox+230*CS)*z+TR.e));
 /* bande par bande, son image est décalée en hauteur ; chaque bande est cisaillée pour rejoindre la suivante : aucun escalier, peu de tracés */
 const leve=f=>{let p=f((a-TR.e)/z-ox)*z;for(let x=a;x<b;x+=pas){const q=f((x+pas-TR.e)/z-ox)*z,s=(q-p)/pas;N.setTransform(1,s,0,1,0,p-s*x);N.drawImage(M.canvas,x,y0,pas,H_,x,y0,pas,H_);p=q}N.setTransform(1,0,0,1,0,0)};
 leve(X=>-Math.max(0,ep(X)));
 /* on ne garde que le dessus : la bande relevée, plus un peu de ce qu'elle recouvre */
 N.globalCompositeOperation='destination-out';leve(X=>Math.max(0,k*(3.4+2.2*sin(X*.11+4)+1.5*sin(X*.27))));
 /* plus rien sous les bras ni sur les dalles */N.setTransform(TR);const G=N.createLinearGradient(0,D-205*CS,0,D-120*CS);G.addColorStop(0,'rgba(0,0,0,0)');G.addColorStop(1,'#000');N.fillStyle=G;N.fillRect(ox-400,D-205*CS,800,260*CS);
 /* matière : ventre bleu, dessus clair, lisière blanche ; le même amas, décalé vers le bas, donne ses ombres */
 N.setTransform(1,0,0,1,0,0);N.globalCompositeOperation='source-in';N.fillStyle='#7d83bb';N.fillRect(a,y0,b-a,H_);
 const cop=(d,q,x_,y_)=>d.drawImage(q.canvas,a,y0,b-a,H_,a+x_,y0+y_,b-a,H_),couche=(dy,dx,col,al)=>{B.setTransform(1,0,0,1,0,0);B.globalAlpha=1;B.globalCompositeOperation='source-over';B.clearRect(a,y0,b-a,H_);cop(B,N,0,0);B.globalCompositeOperation='destination-in';cop(B,N,dx*z,-dy*z);B.globalCompositeOperation='source-in';B.fillStyle=col;B.fillRect(a,y0,b-a,H_);N.globalCompositeOperation='source-atop';N.globalAlpha=al;cop(N,B,0,0);N.globalAlpha=1};
 couche(2.6*k,.6,'#b3b9e2',1);couche(5.2*k,1.2,'#dfe3fa',1);
 /* l'ombre qu'elle porte sur lui */
 B.setTransform(1,0,0,1,0,0);B.globalCompositeOperation='source-over';B.clearRect(a,y0,b-a,H_);cop(B,N,0,3.4*k*z);B.globalCompositeOperation='source-in';B.fillStyle='#0b0620';B.fillRect(a,y0,b-a,H_);B.globalCompositeOperation='destination-in';cop(B,M,0,0);
 c.save();LB.ailes.raw(c);for(const [q,al] of [[B,.6],[N,1]]){c.globalAlpha=al;c.drawImage(q.canvas,a,y0,b-a,H_,a/QF,y0/QF,(b-a)/QF,H_/QF)}c.restore()};
/* quand il éclate, les paquets partent, avec leur épaisseur */
HV.paquets=(c,o,t,E)=>{const {T,X3,CS,D}=E,u0=t-T.eclat;if(u0<=0||u0>1.1)return;for(let i=0;i<26;i++){const x=lerp(-110,150,i/25),y=-232-34*sin(i*1.9),vx=x*2.1+90*(HZ(i,3)-.5),vy=-210-230*HZ(i,4),u=u0,X=X3()+(x+vx*u)*CS,Y=D+(y+vy*u+560*u*u)*CS,r=(3.5+6*HZ(i,5))*(1-.45*u);if(Y>D+4)continue;c.save();c.globalAlpha=cl((1.1-u)*3);c.translate(X,Y);c.rotate(u*(4+6*HZ(i,6))*(i%2?1:-1));for(const [q,dx,dy,col] of [[1,0,1,'#7d83bb'],[.84,-.5,-1,'#dfe3fa']]){c.fillStyle=col;c.beginPath();for(let j=0;j<7;j++){const a=j/7*TAU,R=r*q*(.75+.45*HZ(i*7+j,7));c[j?'lineTo':'moveTo'](dx+cos(a)*R*1.25,dy+sin(a)*R)}c.fill()}c.restore()}};
/* ---- 11. le nuage de cendre : son souffle monte, s'étale sous le ciel et s'y éteint en cendre. Des bouffées pleines, froides dessus, chauffées dessous par la braise qu'elles portent ---- */
const CE=['#1c1430','#3b2a50','#7a6390'],CO=['#271a38','#54395f','#a58cb0'],FE=['#3a1424','#8f3222','#ef8436'];
HV.nuee=(c,t,q,fin,H,a)=>{const n=ez((q-.24)/.26),s=ez((q-fin-.02)/.55);if(n<=.01||s>=1)return;const cx=PX+150,ox=PX+262,oy=74;
 /* éclat de l'intérieur quand une braise s'en détache */
 const ec=H.reduce((m,h)=>{const d=a.t-h.at+.55;return d>-.08&&d<.3?Math.max(m,d<0?1+d/.08:1-d/.3):m},0);
 const P=[];for(let i=0;i<40;i++){const u=HZ(i,41),r=i%3,X=cx-235+470*((i+.5*HZ(i,47))/40),d=Math.abs(X-ox)/470,m=ez((n*1.55-d)/.55);if(m<=0)continue;const env=Math.pow(sin(Math.PI*cl((X-cx+262)/524)),.6),y=30-26*env*(u-.2)+[16,2,-16][r]*env+sin(t*1.3+i*2)*2.6,R=(34+30*HZ(i,43))*(.45+.75*env)*(.4+.6*m)*(1+.35*s);P.push([lerp(ox,X,.35+.65*m)+sin(t*.7+i)*5-26*s,lerp(oy,y,m)-16*s,R,r,m,i])}
 c.save();
 /* la lueur basse, dans la masse */
 LG.brume(c,[cx-340,-90,cx+340,170],g=>{const pose=(T,x,y,r,al,ro,sy)=>{g.save();g.globalAlpha=al;g.translate(x,y);g.rotate(ro);g.scale(1,sy);g.drawImage(LG.bouffee(T,Math.abs(Math.round(x*7))%4),-r,-r,2*r,2*r);g.restore()};
  P.filter(p=>p[3]===2).forEach(([x,y,R,,m,i])=>pose(CE,x,y,R*1.25,m*(1-s),sin(t*.4+i)*.3,.72));
  /* ventre : la braise éclaire par-dessous, donc bouffées retournées */
  P.filter(p=>p[3]===0).forEach(([x,y,R,,m,i])=>pose(FE,x,y+15,R*.9,m*(1-s)*(.62+.2*sin(t*5+i*1.7)+.4*ec)*(1-.6*s),Math.PI+sin(t*.5+i)*.3,.5));
  P.filter(p=>p[3]===1).forEach(([x,y,R,,m,i])=>pose(i%2?CE:CO,x,y-2,R*1.05,m*(1-s),sin(t*.5+i)*.35,.66));
  P.filter(p=>p[3]===0&&p[5]%2===0).forEach(([x,y,R,,m,i])=>pose(CO,x+8,y-20,R*.8,.85*m*(1-s),sin(t*.45+i)*.3,.62))});
 /* braises prises dedans, puis qui s'en échappent, avec la cendre */
 if(!reduce)for(let i=0;i<46;i++){const u=(t*(.35+.4*HZ(i,61))+HZ(i,62))%1,x=cx+(HZ(i,63)-.5)*400+sin(t*2+i)*8,y=46+18*HZ(i,64)+110*u*u,al=n*(1-s)*sin(Math.PI*Math.min(1,u*1.05));if(al<=.02)continue;c.globalAlpha=al*(i%3?.95:.55);c.fillStyle=i%3?(i%2?'#ffb350':'#ff7d2c'):'#8d7a96';const z=(i%3?1.5:2.1)+HZ(i,65)*1.3;c.beginPath();c.ellipse(x,y,z*.7,z*1.35,.3*sin(t*3+i),0,TAU);c.fill()}
 c.restore()};
return HV})();
