/* Phase III : les sorts et contres qui demandent leur propre dessin. Mêmes départs, mêmes arrivées, mêmes instants. */
(function(){
const{TAU,PI,cl,lp,S01,eo,G,H1,LAI,lueur,ruban,eclat,foudre,onde,gerbe,bez}=NV;const OR='255,214,120',FR='150,240,255';
/* éclair du Phare : la lampe se charge (arcs qui rentrent, couronne qui se resserre), puis la foudre pousse jusqu'au Veilleur en 0,13 s et claque à l'instant du jeu */
NV.eclair=(c,t,t0,h,src,I,froid)=>{const a=h-.15;if(t>t0&&t<a){const k=S01(t,t0,Math.max(.1,a-t0)),q=Math.floor(t*22);lueur(c,src[0],src[1],24+46*k,FR,.95);eclat(c,src[0],src[1],(10+26*k)*(1+.15*Math.sin(t*50)),'#f4ffff',t*3);
    for(let i=0;i<4;i++){const an=i*1.57+H1(q+i,2)*1.3,r=(20+34*k);foudre(c,[src[0]+Math.cos(an)*r,src[1]+Math.sin(an)*r],src,{w:1.3+k,al:.9*k,seed:q*7+i,br:1,amp:2.2})}
    const u=((t-t0)*2.6)%1;onde(c,src[0],src[1],52*(1-u)+8,52*(1-u)+8,`rgba(170,244,255,${.75*u*k})`,2+4*u)}
  if(t>=a&&t<h+.14){const k=S01(t,a,.13),al=1-S01(t,h,.14),sd=h*7%50|0;foudre(c,src,[I.x,I.y],{k,al,w:5.2,seed:sd,br:5});if(t>=h-.03){foudre(c,src,[I.x,I.y],{k:1,al:al*.55,w:2.4,seed:sd+9,br:2});eclat(c,I.x,I.y,58*al+8,'#f4ffff',.4);gerbe(c,I.x,I.y,S01(t,h-.03,.17)*.9+.05,14,70,'#d8fbff',sd)}lueur(c,src[0],src[1],56,FR,al)}};
/* fouet : la lame de vent suit la pointe, l'eau claque là où elle touche (le bras lui-même est dessiné par la tour) */
const F=new Float32Array(NV.NB*2),PT=[];for(let i=0;i<14;i++)PT.push([0,0]);
NV.fouetFx=(c,t,t0,ti,I)=>{if(t<=ti-.30||t>=ti+.5)return;if(t<ti+.16){const n=NV.NB-1,fin=1-S01(t,ti,.16);for(let j=0;j<14;j++){const g=Math.max(ti-.28,Math.min(t,ti)-(13-j)*.0085);NV.fouetPose(g,t0,ti,I,F);PT[j][0]=F[n*2];PT[j][1]=F[n*2+1]}c.globalAlpha=fin;ruban(c,PT,[[15,'rgba(150,240,232,.32)'],[7,'rgba(214,255,246,.75)'],[2.6,'#ffffff']],{t,p:1.3,v:.05});c.globalAlpha=1}
  const u=(t-ti)/.42;if(u>0&&u<1){eclat(c,I.x+4,I.y,46*(1-u),'#f0fffb',.5);gerbe(c,I.x+4,I.y,u,16,80,'#c8fff0',3);onde(c,I.x+4,I.y,12+54*eo(u),10+42*eo(u),`rgba(200,255,244,${1-u})`,9*(1-u)+1)}};
/* roue : la ronde de cloches devient la jante ; k = formation (0 : ovale de la ronde, 1 : roue debout) */
NV.roue=(c,x,y,r,sq,sp,or,a,k=1,n=10)=>{if(a<=0)return;c.save();c.globalAlpha*=a;const A=or?'#ffcf6a':'#7fe6f2',B=or?'#fff6d6':'#f4ffff',rg=or?OR:FR;lueur(c,x,y,r*1.7,rg,.35+.35*k,r*1.7*lp(.6,1,sq));
  /* rayons : lames de lumière, larges au moyeu */
  for(const[f,col]of[[1,A],[.42,B]]){c.fillStyle=col;c.globalAlpha=a*(.35+.6*k)*(f<1?1:.75);c.beginPath();for(let i=0;i<n;i++){const an=sp+(i+.5)*TAU/n,h=.075*f,R0=r*.2,R1=r*.93;c.moveTo(x+Math.cos(an-h*2.2)*R0,y+Math.sin(an-h*2.2)*R0*sq);c.lineTo(x+Math.cos(an)*R1,y+Math.sin(an)*R1*sq);c.lineTo(x+Math.cos(an+h*2.2)*R0,y+Math.sin(an+h*2.2)*R0*sq);c.closePath()}c.fill()}
  c.globalAlpha=a;onde(c,x,y,r,r*sq,A,13*(.4+.6*k));onde(c,x,y,r,r*sq,B,5.5*(.4+.6*k));onde(c,x,y,r*.24,r*.24*sq,A,8);c.fillStyle=B;c.beginPath();c.ellipse(x,y,r*.12,r*.12*sq,0,0,TAU);c.fill();
  /* les cloches de la ronde, prises dans la jante, bouche au dehors */
  for(let i=0;i<n;i++){const an=sp+i*TAU/n,px=x+Math.cos(an)*r,py=y+Math.sin(an)*r*sq;lueur(c,px,py,22,rg,.6*k);NV.bronze(c,px,py,lp(1.05,.92,k)*(r/95)**.5,lp(0,an-PI/2,k),1)}
  /* étincelles arrachées par la vitesse */
  if(k>.6){c.fillStyle=B;c.beginPath();for(let i=0;i<12;i++){const u=(rt*2.4+i/12)%1,an=sp*1.0+i*2.4,q=r*(1+.28*u),px=x+Math.cos(an)*q,py=y+Math.sin(an)*q*sq,s=3.2*(1-u);c.moveTo(px+s,py);c.lineTo(px,py+s*.6);c.lineTo(px-s*2.4*Math.sin(-an),py-s*2.4*Math.cos(an));c.closePath()}c.fill()}c.restore()};
/* petits projecteurs tournés vers le Veilleur */
NV.lampion=(c,m,v,fort,I)=>{const dx=I.x-m[0],dy=I.y-m[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,L=Math.min(l-26,96);c.save();c.globalAlpha*=v;for(const[f,a]of[[1,.24],[.62,.34],[.28,.6]]){const g=c.createLinearGradient(m[0],m[1],m[0]+dx/l*L,m[1]+dy/l*L);g.addColorStop(0,`rgba(206,250,255,${a*(fort?1.5:.9)})`);g.addColorStop(1,'rgba(206,250,255,0)');c.fillStyle=g;c.beginPath();c.moveTo(m[0]+nx*11*f,m[1]+ny*11*f);c.lineTo(m[0]+dx/l*L+nx*32*f,m[1]+dy/l*L+ny*32*f);c.lineTo(m[0]+dx/l*L-nx*32*f,m[1]+dy/l*L-ny*32*f);c.lineTo(m[0]-nx*11*f,m[1]-ny*11*f);c.fill()}c.restore();lueur(c,m[0],m[1],fort?46:30,FR,.85*v)};
})();
