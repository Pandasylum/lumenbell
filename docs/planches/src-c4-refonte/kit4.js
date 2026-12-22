/* ================= C4 · kit de la refonte (commun aux planches P1, P2, P3, cinés) =================
   Une source froide (la lune), une source chaude (la lanterne du Veilleur). Pierre, glace, neige et tissu : quatre matières, une seule rampe chacune.
   Tout ce qui est fixe est cuit une fois (LB.cacheLayer) ; en direct, seulement ce qui bouge. S'appuie sur LB.da, LB.vol, LB.fx ; ne recrée rien de ce qui y est. */
const K4=(()=>{
const D=LB.da,V=LB.vol,{TAU,cl,ez,lp,rn,lg,poly,brush:B}=D,{ramp,css,mx}=V;
const E=170;                                                       /* ailes : décor prolongé pour le téléphone en paysage */
const R={
  pierre:['#071229','#10244a','#1d3d6b','#356391','#5f96b8','#a3cfdc','#e8f5ee'],
  loin:['#214a7c','#386a9a','#5a8fb5','#86b6cb','#b5d6dc','#e6f1e6'],
  glace:['#0d3565','#1c5f94','#3f96bf','#86cfe0','#c9f0f2','#fbfff6'],
  neige:['#3b6f9f','#6ba0c2','#a2cbdb','#d6ebec','#f8fcf1'],
  fer:['#050b18','#0d1a2e','#1a3048','#31506c','#6f9db6','#cfe6ea'],
  robe:['#050d1e','#0b1c36','#142f52','#214a74','#3c7299','#8fc0d2','#e2f3ee'],
  bois:['#0b0d16','#1a1b28','#2e2c38','#4a4248','#75645c','#b39a80'],
  or:['#1d1410','#4a3320','#7d5a32','#b48a4c','#e6c886','#fff3cf'],
  chaud:['#3a1c12','#8a4a20','#d98a38','#ffc768','#fff0c0']};
const T=(r,v,a)=>css(ramp(R[r],v),a==null?1:a);
const lisse=(c,P,ferme)=>{const n=P.length;c.beginPath();if(ferme){c.moveTo((P[n-1][0]+P[0][0])/2,(P[n-1][1]+P[0][1])/2);for(let i=0;i<n;i++){const q=P[(i+1)%n];c.quadraticCurveTo(P[i][0],P[i][1],(P[i][0]+q[0])/2,(P[i][1]+q[1])/2)}c.closePath()}
  else{c.moveTo(P[0][0],P[0][1]);for(let i=1;i<n-1;i++)c.quadraticCurveTo(P[i][0],P[i][1],(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2);c.lineTo(P[n-1][0],P[n-1][1])}};
const ligne=(c,P,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';lisse(c,P);c.stroke()};
const brise=(c,P,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()};
const forme=pts=>{const p=new Path2D();pts.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));p.closePath();return p};
/* rangs de pierres dans une forme : ton par bloc (vf(x,y) de 0 à 1), arête claire dessus, joint sombre, éclats, touches */
function rangs(c,p,b,hh,sw,vf,seed,o){o=o||{};const r=rn(seed),rr=o.r||'pierre',J=o.j||1.4;c.save();if(p)c.clip(p);c.fillStyle=T(rr,o.joint==null?.06:o.joint);c.fillRect(b[0],b[1],b[2],b[3]);
  for(let y=b[1]-r()*hh*.4;y<b[1]+b[3];){const h=hh*(.84+r()*.32);for(let x=b[0]-r()*sw;x<b[0]+b[2];){const w=sw*(.6+r()*.8),m=x+w/2,v=vf(m,y+h/2)+(r()-.5)*(o.bruit==null?.1:o.bruit),j=J/2;
      const q=[[x+j,y+j+r()],[x+w-j,y+j+r()],[x+w-j-r(),y+h-j],[x+j+r(),y+h-j]];poly(c,q,T(rr,v));
      c.fillStyle=T(rr,v+.2,.75);c.fillRect(x+j+1,y+j+.3,w-J-2,J*.8);if(r()<.6){c.fillStyle=T(rr,v-.12,.6);c.fillRect(x+j+1,y+h-J*1.6,w-J-2,J)}
      if(r()<.35){const u=x+w*(.2+r()*.5);c.fillStyle=T(rr,v+(r()<.5?.12:-.12),.6);poly(c,[[u,y+h*.35],[u+w*.24,y+h*.3],[u+w*.18,y+h*.6],[u-2,y+h*.62]],c.fillStyle)}
      x+=w}y+=h}
  B(c,null,b,Math.round(b[2]*b[3]/900),T(rr,.95,o.touche==null?.13:o.touche),seed*3+1,o.an==null?-.3:o.an,hh*1.6,hh*.16);B(c,null,b,Math.round(b[2]*b[3]/800),T(rr,0,.2),seed*5+1,o.an==null?-.3:o.an,hh*1.8,hh*.22);c.restore()}
/* corniche de neige : bourrelet peint en trois tons, lèvre qui déborde ; le clair est du côté s (1 : droite) */
function neige(c,x0,x1,y,h,seed,s){const r=rn(seed),w=x1-x0,n=Math.max(3,Math.round(w/16)),H=[],L=[];for(let i=0;i<=n;i++){const u=i/n,e=Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,u*.96+.02))),.35);H.push([x0-3+(w+6)*u,y-h*e*(.65+r()*.5)]);L.push([x1+3-(w+6)*u,y+h*(.12+r()*.42)])}
  const P=H.concat(L);lisse(c,P,1);c.fillStyle=T('neige',.42);c.fill();c.save();c.clip();c.translate((s||1)*-1.2,-h*.3);lisse(c,P,1);c.fillStyle=T('neige',.74);c.fill();c.translate((s||1)*2,-h*.26);lisse(c,P,1);c.fillStyle=T('neige',.98);c.fill();c.restore()}
/* glaçons sous une arête */
function glacons(c,x0,x1,y,len,seed,pas){const r=rn(seed);for(let x=x0+r()*6;x<x1;x+=(pas||7)*(.5+r()*1.2)){const l=len*(.25+r()*r()*1.1),w=1.4+l*.07;poly(c,[[x-w,y],[x+w,y],[x+.3,y+l]],T('glace',.5));poly(c,[[x,y],[x+w,y],[x+.3,y+l]],T('glace',.86));if(l>len*.6){c.fillStyle=T('glace',1,.9);c.fillRect(x+w*.3,y,.8,l*.45)}}}
/* cristal : prisme de glace à trois pans, pointe biseautée ; (x,y) pied, a angle (0 : vers le haut), l longueur, w demi-largeur, v clarté */
function cristal(c,x,y,a,l,w,v){if(l<1)return;v=v||0;c.save();c.translate(x,y);c.rotate(a);const t=l*.74;
  poly(c,[[-w,0],[-w*.86,-t],[-w*.1,-l],[w*.9,-t*.9],[w,0]],T('glace',.3+v));poly(c,[[w*.2,0],[w*.3,-t*.94],[-w*.1,-l],[w*.9,-t*.9],[w,0]],T('glace',.74+v));poly(c,[[-w*.35,0],[-w*.25,-t],[-w*.1,-l],[w*.3,-t*.94],[w*.2,0]],T('glace',.5+v));
  poly(c,[[-w*.86,-t],[-w*.1,-l],[-w*.25,-t]],T('glace',.88+v));c.strokeStyle=T('glace',1,.85);c.lineWidth=Math.max(.7,w*.16);c.beginPath();c.moveTo(w,-1);c.lineTo(w*.9,-t*.9);c.lineTo(-w*.1,-l);c.stroke();c.restore()}
/* pic : aiguille rocheuse à facettes, versant de lune (s) et versant d'ombre, coulées de neige */
function pic(c,x,base,w,h,r,o){const s=o.s||1,rr=o.r||'loin',k=o.k,m=o.m,ap=[x,base-h],n=4,Sp=[ap],Cl=[ap],Om=[ap];let a=x,b=x,d=x;
  for(let i=1;i<=n;i++){const u=i/n,y=base-h*(1-u);a=x+s*w*.12*Math.sin(i*2.4+x)*u+(r()-.5)*w*.08;b=x+s*w*.5*Math.pow(u,1.12)*(1+(r()-.5)*.26);d=x-s*w*.55*Math.pow(u,1.05)*(1+(r()-.5)*.26);Sp.push([a,y+(r()-.5)*h*.04]);Cl.push([b,y+(r()-.5)*h*.09]);Om.push([d,y+(r()-.5)*h*.09])}
  Sp[n][1]=Cl[n][1]=Om[n][1]=base;
  poly(c,Cl.concat(Sp.slice(1).reverse()),T(rr,m+k));poly(c,Om.concat(Sp.slice(1).reverse()),T(rr,m-k*.55));
  for(let i=1;i<n;i++){poly(c,[Sp[i],Cl[i],[lp(Sp[i+1][0],Cl[i+1][0],.45),Sp[i+1][1]]],T(rr,m+k*(1.35+.3*r())));poly(c,[Sp[i-1],Sp[i],[lp(Sp[i][0],Cl[i][0],.6),Cl[i][1]]],T(rr,m+k*(.55+.4*r())));
    poly(c,[Sp[i],Om[i],[lp(Sp[i+1][0],Om[i+1][0],.4),Sp[i+1][1]]],T(rr,m-k*(.95+.3*r())));poly(c,[Sp[i-1],Sp[i],[lp(Sp[i][0],Om[i][0],.5),Om[i][1]]],T(rr,m-k*(.2+.3*r())))}
  /* neige accrochée au sommet et dans les couloirs */
  poly(c,[ap,[lp(Sp[1][0],Cl[1][0],.95),Cl[1][1]-2],[lp(Sp[1][0],Cl[1][0],.6),Cl[1][1]+h*.1],[lp(Sp[1][0],Cl[1][0],.35),Cl[1][1]-h*.02],[Sp[1][0],Sp[1][1]+h*.12]],T('neige',.96,o.a||1));poly(c,[ap,[lp(Sp[1][0],Om[1][0],.9),Om[1][1]-1],[lp(Sp[1][0],Om[1][0],.5),Om[1][1]+h*.05],[Sp[1][0],Sp[1][1]+h*.12]],T('neige',.4,o.a||1));
  for(let i=0;i<3;i++){const u=.38+i*.17,q=r(),x1=lp(Sp[2][0],Cl[3][0],.2+q*.6),y1=base-h*(1-u);poly(c,[[x1,y1],[x1+s*w*.03,y1+h*.02],[x1+s*w*.07,y1+h*.17],[x1+s*w*.02,y1+h*.14]],T('neige',.9,.8*(o.a||1)))}
  brise(c,[Cl[2],Cl[1],ap],T(rr,1,.7),1.1)}
/* tour de l'ordre, en pierres posées sur l'ellipse que voit un œil à eye (LB.vol.revol) ; (x, by) pied, s échelle, side : côté de la lune. Même silhouette que LB.da.fleche */
function tour(c,x,by,s,o){o=o||{};const side=o.side||1,Rp=o.R||R.pierre,Rt=o.Rt||R.pierre,base={eye:-60,D:420,side,R:Rp},f=o.fin||1;c.save();c.translate(x,by-8*s);c.scale(s,s);let v;
  const lum=(k,b)=>a=>b+.1*Math.cos(a)+k*Math.pow(Math.max(0,(Math.sin(a)*side-.1)/.9),1.3);
  V.revol(c,{...base,prof:y=>27-(8-y)*.08,y0:8,y1:-6,hh:6.5*f,sw:11*f,seed:3+x|0,lum:lum(.62,.2)});
  V.revol(c,{...base,prof:y=>15+(y+80)/76*6.5,y0:-5,y1:-81,hh:7.4*f,sw:10*f,seed:13+x|0,lum:lum(.7,.17)});
  v=V.revol(c,{...base,prof:y=>22,y0:-84,y1:-92,hh:4,sw:7*f,seed:23+x|0,lum:lum(.6,.26)});V.arete(c,v,-92,Rp,side,1.1,1.1);
  V.revol(c,{...base,prof:y=>14.6,y0:-92,y1:-123,hh:5.4*f,sw:7*f,seed:33+x|0,lum:lum(.7,.17)});
  c.fillStyle=o.baie||T('pierre',.02);c.fill(new Path2D('M-6 -97V-111Q-6 -119 0 -119Q6 -119 6 -111V-97Z'));c.strokeStyle=css(ramp(Rp,.8));c.lineWidth=1.1;c.stroke(new Path2D('M'+(side*6)+' -97V-111Q'+(side*6)+' -119 0 -119'));
  v=V.revol(c,{...base,R:Rt,prof:y=>20,y0:-124,y1:-128,hh:4,sw:6*f,seed:43+x|0,lum:lum(.6,.16)});
  V.revol(c,{...base,R:Rt,prof:y=>{const u=(-127-y)/49;return Math.max(.8,20*(1-u)*(1-.42*Math.sin(Math.PI*u)*.55))},y0:-127,y1:-176,hh:4.1*f,sw:4.6*f,j:.35,bruit:.16,ecaille:1,seed:53+x|0,lum:lum(.62,.14)});
  if(o.neige!==0){/* neige sur le versant du toit, sur la collerette ; glaçons dessous */
    c.fillStyle=T('neige',.95);c.fill(new Path2D(side>0?'M0 -178Q3 -160 12 -141Q17 -132 20 -129Q12 -131 9 -127Q6 -133 3 -129Q0 -138 -3 -134Q-2 -160 0 -178Z':'M0 -178Q-3 -160 -12 -141Q-17 -132 -20 -129Q-12 -131 -9 -127Q-6 -133 -3 -129Q0 -138 3 -134Q2 -160 0 -178Z'));
    c.fillStyle=T('neige',.45);c.fill(new Path2D(side>0?'M0 -178Q-3 -160 -9 -144Q-6 -146 -3 -136Q-1 -160 0 -178Z':'M0 -178Q3 -160 9 -144Q6 -146 3 -136Q1 -160 0 -178Z'));
    glacons(c,-20,20,-123.5,9,77+x|0,3.2);neige(c,-21,21,-92.5,3.4,91+x|0,side);glacons(c,-21,21,-84,12,97+x|0,3.6)}
  c.restore()}
/* lueur courte, en trois aplats (jamais un disque flou) réservée aux petites sources */
const lueur=D.glow;
/* nappe de lumière sur un calque : fond en bas d'une forme */
const voile=(c,y0,y1,col,a0,a1,x0,x1)=>{c.fillStyle=lg(c,0,y0,0,y1,[[0,css(col,a0)],[1,css(col,a1)]]);c.fillRect(x0==null?-E:x0,Math.min(y0,y1),(x1==null?1300:x1-x0),Math.abs(y1-y0))};
/* tissu : bande souple de plis verticaux entre deux lignes (haut H, bas L, listes de même longueur) ; ton par pli */
/* chandelier de fer (salle des miroirs, archives) */
const lustre=()=>LB.cacheLayer(150,140,c=>{c.translate(75,8);const f=v=>T('fer',v);/* chandelier de fer : couronne, bougies mortes, glaçons */for(const s of [-1,1]){ligne(c,[[0,4],[s*30,14],[s*56,52]],f(.2),4);ligne(c,[[0,3],[s*30,12],[s*56,50]],f(.66),1)}poly(c,[[-6,-4],[6,-4],[9,20],[-9,20]],f(.26));poly(c,[[-6,-4],[-2,-4],[-4,20],[-9,20]],f(.7));
    c.strokeStyle=f(.1);c.lineWidth=10;c.beginPath();c.ellipse(0,56,60,13,0,0,TAU);c.stroke();c.strokeStyle=f(.3);c.lineWidth=7;c.beginPath();c.ellipse(0,56,60,13,0,0,Math.PI);c.stroke();c.strokeStyle=f(.8);c.lineWidth=1.3;c.beginPath();c.ellipse(0,53,60,13,0,.1,Math.PI-.1);c.stroke();
    for(let i=0;i<9;i++){const a=i/9*TAU+.2,x=Math.cos(a)*58,y=55+Math.sin(a)*12,h=12+((i*5)%4)*3;poly(c,[[x-3.4,y],[x+3.4,y],[x+3,y-h],[x-3,y-h]],T('neige',.34));poly(c,[[x-3.4,y],[x-.6,y],[x-.6,y-h],[x-3,y-h]],T('neige',.86));brise(c,[[x,y-h],[x+1,y-h-4]],f(.1),1.2)}
    neige(c,-52,52,46,5,161,-1);glacons(c,-58,58,66,30,163,9)},{k:Math.min(LB.dpr,1.6)});
return{lustre,E,R,T,D,V,TAU,cl,ez,lp,rn,lg,poly,B,css,ramp,mx,lisse,ligne,brise,forme,rangs,neige,glacons,cristal,pic,tour,lueur,voile}})();
