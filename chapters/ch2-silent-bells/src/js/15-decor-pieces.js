/* ---------- Pièces des décors du Chapitre II, taillées dans les matières communes (LB.bois, LB.objets, LB.vol.nues) ----------
   Un récif, une crête, un nuage, un espar, une voile, un navire : un seul dessin chacun pour la phase III, le menu, l'intro et la fin. Pas de contour ; le volume vient des pans, du jour et de l'ombre. Tout se cuit dans un calque. */
{const {TAU,cl,lp,rn,lg,rect,B,pp,poly,line,mix,ton}=DK;
const rvb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).join(',');
/* le bois commun dans une gamme de trois tons du lieu ; o : fer, chaud, chaudFer, jour, comme LB.bois.de */
const TR=new Map();DK.trousse=(pal,o)=>{const k=pal.join('');if(!o&&TR.has(k))return TR.get(k);const G=[0,.2,.42,.62,.82,1].map(v=>ton(pal,v)),K=LB.bois.de(Object.assign({bois:G,fer:G.map(h=>mix(h,'#141a20',.3))},o));if(!o)TR.set(k,K);return K};
const q2=DK.q2=(a,b,d)=>u=>[0,1].map(i=>(1-u)*(1-u)*a[i]+2*u*(1-u)*b[i]+u*u*d[i]);
/* une pièce ronde qui suit L(u) : demi-largeurs w0 au pied, w1 au bout ; s côté du jour */
DK.fut=(K,c,L,w0,w1,v,sd,s,o)=>{const P_=(u,t)=>{const a=L(u),b=L(Math.min(1,u+.02)),d=L(Math.max(0,u-.02)),l=Math.hypot(b[0]-d[0],b[1]-d[1])||1,w=lp(w0,w1,u)*(1-2*t),g=(b[1]-d[1])<0?1:-1;return[a[0]-(b[1]-d[1])/l*w*s*g,a[1]+(b[0]-d[0])/l*w*s*g]},A=L(0),M=L(.5),Z=L(1),l=Math.hypot(M[0]-A[0],M[1]-A[1])+Math.hypot(Z[0]-M[0],Z[1]-M[1]);
  K.planche(c,P_,l*1.4,Math.max(8,(w0+w1)*2.2),v,sd,Object.assign({net:1,bom:1.5,noeud:0,cl:(u,t)=>.3-.58*t},o))};
/* le bout rompu d'une pièce de bois : des esquilles de longueurs inégales ; a : angle, 0 vers le haut */
DK.esquilles=(c,pal,x,y,a,w,sd,s,l)=>{const r=rn(sd*13+7),n=5,h0=l||w*2.4;c.save();c.translate(x,y);c.rotate(a);for(let i=0;i<n;i++){const u=-w+2*w*i/(n-.2),h=h0*(.25+.75*r()*r()),e=w*.52,k=.24+.5*(s>0?i/4:1-i/4);poly(c,[[u,h0*.18],[u+e,h0*.18],[u+e*(.25+.5*r()),-h]],ton(pal,k));line(c,[[u+e*.8,h0*.1],[u+e*.55,-h*.7]],'rgba(3,9,14,.55)',Math.max(.5,w*.07))}c.restore()};
/* une étoffe tombée : la cape d'un Veilleur, lourde d'eau, en tas sur le sol. (x, y) milieu du pied, L longueur, H hauteur ; pal son bleu, or son galon, sol le sable qui la prend, s côté du jour.
   Le tas est une surface : deux bosses, des plis qui en tombent et s'écrasent au sol ; chaque facette prend le jour selon sa pente. Se cuit dans un calque. */
DK.etoffe=(c,x,y,L,H,seed,o)=>{const {pal,or,sol,lis,s}=o,r=rn(seed),NU_=96,NV=30,D=H*.62,g=(u,m,e)=>Math.exp(-Math.pow((u-m)/e,2)),pli=(u,k,f)=>{const a=Math.sin(u*k+f);return 1.12-Math.sqrt(a*a+.05)*1.1},
  /* hauteur du tissu au point (u le long, v du fond vers nous) */
  ht=(u,v)=>{const dos=.62*g(u,.36,.17)+.36*g(u,.6,.11)+.2*g(u,.82,.13)+.1*g(u,.12,.1),pr=Math.pow(Math.sin(Math.PI*Math.pow(cl(v),.62)*.97+.03),.8),w=(u-.4)/(.42+.8*v),ev=cl(v*1.7);
    return H*(dos*pr*1.18+cl(pr*1.6)*(.36*ev*(pli(w,8.5,.9+seed)-.4)*(.4+dos)+.08*(pli(w*1.2+v*.35,17,2.1)-.4)*ev+.12*(pli(v*1.4+u*2.2,5.2,seed*.7)-.4)+.05))},
  bord=u=>D*(.5+.2*Math.sin(u*9+seed)+.16*Math.sin(u*21+1)+.1*pli(u,26,1))*Math.pow(Math.sin(Math.PI*cl(.04+.92*u)),.34),fond=u=>-D*.34*Math.sin(Math.PI*cl(u)),
  P_=(u,v)=>[x-L/2+L*u+(v-.5)*3*Math.sin(u*6),y+lp(fond(u),bord(u),v)-Math.max(0,ht(u,v))];
  /* l'ombre qu'il pose, l'eau qui en sort */c.save();for(const [k,a] of[[1.1,.14],[1,.2],[.93,.26]]){c.fillStyle='rgba(16,10,28,'+a+')';c.beginPath();c.ellipse(x-s*L*.05,y+D*.34,L*.54*k,D*.62*k,0,0,TAU);c.fill()}
  for(let j=0;j<NV;j++)for(let i=0;i<NU_;i++){const u=i/NU_,v=j/NV,du=1/NU_,dv=1/NV,h=ht(u,v),a=(ht(u+du,v)-h)/(L*du),b=(ht(u,v+dv)-h)/(D*dv),n=1/Math.hypot(a,b*.8,1),k=(-a*s*-.86*-1+.16*b*-1+.46)*n,cr=cl((2*h-ht(u-du*2,v)-ht(u+du*2,v))/(H*.09));
    let q=cl(.02+.92*cl(k*.95+.02)-.16*cl(v-.7)*2+.2*cr-.22*cl(-cr));const A=P_(u,v),B_=P_(u+du*1.25,v),C=P_(u+du*1.25,v+dv*1.35),E=P_(u,v+dv*1.35);c.fillStyle=ton(pal,q);c.beginPath();c.moveTo(...A);c.lineTo(...B_);c.lineTo(...C);c.lineTo(...E);c.closePath();c.fill()}
  /* le trempé : des reflets courts sur les crêtes, le tissage par endroits */
  for(let i=0;i<150;i++){const u=.06+.88*r(),v=.12+.8*r(),e=.006,cr=2*ht(u,v)-ht(u-e*2,v)-ht(u+e*2,v),A=P_(u,v),B_=P_(u,Math.min(1,v+.05+.1*r()));if(cr>H*.02)line(c,[A,B_],'rgba('+lis+','+(.2+.5*r())+')',.4+.5*r());else if(cr<-H*.012)line(c,[A,B_],'rgba(5,6,24,'+(.25+.3*r())+')',.5+.6*r())}
  /* l'ourlet : galon de laiton, terni, arraché par places, et ses fils */
  {const G=[];for(let i=0;i<=80;i++)G.push(i/80);const q=u=>Math.sin(u*37+seed)+.6*Math.sin(u*13)>-.72;for(let i=1;i<=80;i++){const u=G[i],w=G[i-1];if(u<.05||u>.95)continue;const A=P_(w,.955),B_=P_(u,.955),k=cl(.5+.5*Math.sin(u*31+seed)+(ht(u,.8)-ht(w,.8))*-s*-.4);if(q(u)){line(c,[[A[0],A[1]+.5],[B_[0],B_[1]+.5]],'rgba(20,12,24,.6)',2.4);line(c,[A,B_],ton(or,.25+.55*k),1.7);if(k>.55)line(c,[[A[0],A[1]-.45],[B_[0],B_[1]-.45]],ton(or,.95),.5)}
      if(r()<(q(u)?.12:.75)){const l=1.4+2.6*r(),d=(r()-.5)*2.4;line(c,[[B_[0],B_[1]],[B_[0]+d*.4,B_[1]+l*.5],[B_[0]+d,B_[1]+l]],r()<.4?ton(or,.6):ton(pal,.3+.4*r()),.45)}}}
  /* le sable : il monte sur le bord, se pose dans les creux */
  for(let i=0;i<26;i++){const u=r()<.6?.7+.28*r():.03+.2*r(),A=P_(u,.9+.1*r()),w=3+6*r();c.fillStyle=ton(sol,.44+.2*r());c.globalAlpha=.55+.4*r();c.beginPath();c.moveTo(A[0]-w,A[1]+2.4);c.quadraticCurveTo(A[0]-w*.2,A[1]-1.6*r(),A[0]+w*.3,A[1]+.2);c.quadraticCurveTo(A[0]+w*.7,A[1]+1,A[0]+w,A[1]+2.6);c.closePath();c.fill()}c.globalAlpha=1;
  for(let i=0;i<110;i++){const A=P_(r()<.5?.66+.28*r():.06+.3*r(),.74+.26*Math.sqrt(r()));c.fillStyle=ton(sol,.4+.3*r());c.globalAlpha=.3+.4*r();c.fillRect(A[0],A[1],.4+.4*r(),.35+.25*r())}c.restore()};
/* une voile morte, pendue à sa vergue de A à Z : bas = longueurs des lambeaux, pal ; des plis lourds, le jour qui traverse le bord, une couture, des trous */
DK.voile=(c,A,Z,bas,pal,lis,s,sd)=>{const r=rn(sd),n=bas.length-1,T=u=>[lp(A[0],Z[0],u),lp(A[1],Z[1],u)+Math.sin(Math.PI*u)*2],l=Math.hypot(Z[0]-A[0],Z[1]-A[1]),hm=Math.max(...bas),pli=u=>Math.sin(u*17+sd)*.6+Math.sin(u*31+sd*2)*.4,V=new Path2D(),f=l/60;
  V.moveTo(...T(0));for(let i=1;i<=n;i++)V.lineTo(...T(i/n));for(let i=n;i>=0;i--){const p=T(i/n);V.lineTo(p[0]+f*(1.4*pli(i/n)+(i%2?1.4:-1.4)),p[1]+bas[i]);if(i){const m=T((i-.5)/n);V.lineTo(m[0]+f*(r()-.5)*2,m[1]+Math.min(bas[i],bas[i-1])*(.5+.38*r()))}}V.closePath();
  c.fillStyle=ton(pal,.4);c.fill(V);c.save();c.clip(V);const N=Math.round(9+l/9);for(let i=0;i<N;i++){const u=i/(N-1),p=T(u),k=.42+.3*pli(u)*s+.16*(s>0?u:(1-u)),w=l/N*.62,d=f*3*Math.sin(u*9+sd);poly(c,[[p[0]-w,p[1]],[p[0]+w,p[1]],[p[0]+w*1.3+d*.5,p[1]+hm*.55],[p[0]+w+d,p[1]+hm],[p[0]-w+d,p[1]+hm],[p[0]-w*1.2+d*.5,p[1]+hm*.5]],ton(pal,cl(k)))}
  for(let i=0;i<N*1.4;i++){const u=r(),p=T(u),h=hm*(.25+.6*r());line(c,[[p[0],p[1]+hm*.1*r()],[p[0]+f*1.4,p[1]+h*.5],[p[0]+f*2.4,p[1]+h]],r()<.5?'rgba(4,14,20,.32)':'rgba('+lis+',.2)',.8*Math.max(.7,f))}
  const a=T(0),z=T(1);poly(c,[a,z,[z[0],z[1]+hm*.13],[a[0],a[1]+hm*.13]],'rgba(4,14,20,.38)');line(c,[[a[0],a[1]+hm*.42],[(a[0]+z[0])/2,(a[1]+z[1])/2+hm*.47],[z[0],z[1]+hm*.4]],'rgba(4,14,20,.34)',.8);
  c.globalCompositeOperation='destination-out';for(let i=0;i<2+l/50;i++){const p=T(.12+.76*r()),x=p[0],y=p[1]+hm*(.25+.3*r()),q=f*(1+1.6*r());poly(c,[[x-q,y],[x-.4,y-q*1.3],[x+q,y-.5],[x+.3,y+q*1.7]],'#000')}c.restore();c.strokeStyle='rgba('+lis+',.28)';c.lineWidth=.7;c.stroke(V)};
/* le chanvre du chapitre : un cordage commis, le même qu'à la cale */
let OB=null;DK.objets=()=>OB||(OB=(()=>{const K=DK.trousse(['#0a1820','#27414a','#8fb5aa']);return LB.objets({bois:K,metal:K,corde:LB.bois.de({bois:['#0f1312','#262a24','#464838','#6d6a50','#a09a78','#dcd8b4'],fer:['#0f1312','#262a24','#464838','#6d6a50','#a09a78','#dcd8b4']}),lum:[.6,-.6]})})());
/* un nuage du jeu : des masses pleines, sans trait. col ton de l'ombre, lit ton du jour */
DK.banc=(c,x,y,w,h,s,col,lit,al)=>LB.vol.nues(c,x-w/2,y-h*.92,w,h*1.15,s,rvb(mix(col,lit,.52)),rvb(col),al||.92,1);
DK.nuage=(id,cols,seed)=>DK.spr('nu'+id,360,120,q=>{const N=(x,y,w,h,s)=>LB.vol.nues(q,x,y,w,h,s,rvb(mix(cols[0],cols[1],.5)),rvb(cols[0]),1,1);N(66,34,228,58,seed+4);/* ses deux bouts s'effilent : des masses plus basses devant */N(22,60,118,32,seed+9);N(218,62,120,30,seed+13)},1.8);
/* les terres au loin : des versants qui tournent, clairs vers le jour, à l'ombre de l'autre côté ; leur pied se perd dans l'air. cols : [jour, moyen, ombre, arête] ; s = 1 : lumière à droite */
DK.crete=(c,x0,x1,base,amp,seed,cols,s,bas)=>{const r=rn(seed*7+3),pied=Math.min(bas,base+amp*1.5),PK=[],L=[];
  /* des sommets inégaux, leurs épaules, puis la ligne qui les relie ; chaque versant est cassé en petites marches */
  for(let x=x0-60;x<x1+90;){const w=amp*(3.2+5.2*r()),h=amp*(.35+1.25*r()*r()+.25*r());PK.push([x,h,w,.75+.5*r()]);x+=w*(.7+.8*r())}
  const H_=x=>{let m=amp*.12;for(const [a,h,w,q] of PK){const d=(x-a)/(x<a?w*q:w*(2-q));if(Math.abs(d)<1)m=Math.max(m,h*Math.pow(1-Math.abs(d),1.25))}return m};
  for(let x=x0-20;x<x1+24;x+=4+amp*.12*r())L.push([x,base+amp*.55-H_(x)-(r()-.5)*amp*.09]);
  const F=pp([[x0-20,bas],...L,[x1+30,bas]]);c.save();c.fillStyle=lg(c,0,base-amp,0,pied,[[0,cols[1]],[1,cols[0]]]);c.fill(F);c.clip(F);
  for(const [a,h,w,q] of PK){if(h<amp*.3)continue;const y=base+amp*.55-h,g=-s,l=g<0?w*q:w*(2-q),n=4,E=[],Z=[];/* le versant à l'ombre : son bord descend de la cime en éperons dentelés */for(let i=0;i<=n;i++){const u=i/n;E.push([a+g*l*u*.98,y+h*(1-Math.pow(1-u,1.25))-2]);Z.push([a-g*w*.12*u+(i%2?1:-1)*w*.05*(.5+r())*(i?1:0),y+(pied-y)*u])}
    c.globalAlpha=.8;poly(c,[...E,[a+g*l,pied],...Z.slice().reverse()],cols[2]);c.globalAlpha=.42;for(let i=0;i<5;i++){const u=.12+.6*r(),X=a-g*l*u*.7,Y=y+h*(1-Math.pow(1-u*.7,1.25)),d=(pied-Y)*(.35+.4*r()),e=w*(.05+.08*r());poly(c,[[X,Y],[X-g*e*1.6,Y+d*.5],[X-g*e*.6,Y+d],[X+g*e*.5,Y+d*.45]],i%2?cols[2]:cols[0])}
    for(let i=0;i<4;i++){const u=.15+.6*r(),X=a+g*l*u,Y=y+h*(1-Math.pow(1-u,1.25)),d=(pied-Y)*(.3+.4*r()),e=w*(.05+.07*r());poly(c,[[X,Y],[X+g*e*1.4,Y+d*.5],[X+g*e,Y+d],[X-g*e*.4,Y+d*.5]],cols[1])}c.globalAlpha=1}
  c.fillStyle=lg(c,0,base-amp*.4,0,pied,[[0,'rgba('+rvb(cols[0])+',0)'],[1,'rgba('+rvb(cols[0])+',.92)']]);c.fillRect(x0-20,base-amp*2,x1-x0+60,bas-base+amp*2+2);
  c.globalAlpha=.5;for(let i=0;i<L.length-1;i++)if((L[i+1][1]-L[i][1])*s>.2)line(c,[L[i],L[i+1]],cols[3],.8);c.restore()};
/* un récif : des blocs qui se pressent, taillés en pans dont la clarté suit leur pente ; strates, fêlures, éboulis, pied mouillé. (x, y) milieu du pied, w demi-largeur, h hauteur, s côté du jour ;
   sec : hors de l'eau ; crete : points du haut imposés, pour un rocher qui porte une tour */
DK.recif=(c,x,y,w,h,seed,pal,lis,s,sec,crete,petit)=>{const r=rn(seed*31+11),nb=petit?1:3+(w>50)+(w>110)+(w>180),BL=[],c0=.34+.3*r();
  for(let k=0;k<nb;k++){const d=k?((k%2?1:-1)*(k+1>>1)*(.62/nb)+(r()-.5)*.08):0;BL.push([cl(c0+d),(k?.5:.72)/Math.sqrt(nb)*(.75+.5*r()),k?(.86-.2*(k+1>>1))*(.72+.45*r()):1.06,.1+.3*r(),(r()-.5)*.5])}
  const I=u=>{const X=x-w+2*w*u;for(let i=1;i<crete.length;i++)if(X<=crete[i][0]){const a=crete[i-1],b=crete[i];return y-lp(a[1],b[1],(X-a[0])/(b[0]-a[0]||1))}return 0},
   top=u=>{if(crete)return Math.max(0,I(u));let m=0;for(const [k,l,q,a,p] of BL){const d=(u-k)/l,e=Math.abs(d);if(e<1)m=Math.max(m,q*(e<a?1-p*d*.6:(1-p*d*.6)*Math.pow(1-(e-a)/(1-a),.72)))}return h*m*Math.pow(Math.sin(Math.PI*cl(u)),.42)};
  const cel=Math.max(4.5,Math.min(17,4+h*.1+w*.035)),N=Math.max(5,Math.min(34,Math.round(2*w/cel))),M=Math.max(2,Math.min(9,Math.round(h/cel*.8))),G=[];
  for(let i=0;i<=N;i++){const u=i===0||i===N?i/N:(i+(r()-.5)*.62)/N,H=top(u)*(i===0||i===N?1:.93+.14*r()),Q=[];for(let j=0;j<=M;j++){const v=Math.pow(j/M,.86),J=j===0||j===M?0:1;Q.push([x-w+2*w*u+J*(r()-.5)*cel*.8,y-H*(1-v)+(j===M?1.5:0)+J*(r()-.5)*Math.min(cel*.7,H/M),v*h*.55+(r()-.5)*cel*1.25+Math.sin(u*nb*6.3+seed)*cel*.55])}G.push(Q)}
  c.save();const F=pp([...G.map(q=>q[0]),[x+w,y+1.5],[x-w,y+1.5]]);c.fillStyle=ton(pal,.2);c.fill(F);c.clip(F);
  const V=[s*.66,-.62,.42],T=(a,b,d)=>{const p=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],q=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];let n=[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]];const l=Math.hypot(...n)||1,g=n[2]<0?-1/l:1/l,k=(n[0]*V[0]+n[1]*V[1]+n[2]*V[2])*g,b_=((a[1]+b[1]+d[1])/3-(y-h))/h,col=ton(pal,cl(.07+.86*Math.pow(cl(k*.62+.4),1.75)*(1-.42*cl(b_))+(r()-.5)*.07));c.fillStyle=c.strokeStyle=col;c.lineWidth=.7;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(d[0],d[1]);c.closePath();c.fill();c.stroke()};
  for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a=G[i][j],b=G[i+1][j],d=G[i+1][j+1],e=G[i][j+1];if(r()<.5){T(a,b,d);T(a,d,e)}else{T(a,b,e);T(b,d,e)}}
  /* la matière : touches dans le sens des blocs, strates usées, fêlures qui suivent les pans, éclats */
  const nuit=a=>'rgba(3,11,17,'+a+')',lit=a=>'rgba('+lis+','+a+')',ec=crete?.6:Math.max(.6,Math.min(1.2,h/60));
  if(!petit){B(c,null,[x-w,y-h,2*w,h],Math.round(w*.5),nuit(.2),seed+2,1.2*s,h*.16+3,2.2*ec);B(c,null,[x-w,y-h,2*w,h],Math.round(w*.34),lit(.09),seed+4,1.2*s,h*.13+3,1.6*ec);
   for(let k=0;k<w/14;k++){const i=1+r()*(N-3)|0,j=1+r()*(M-1)|0,n=Math.min(N,i+1+(r()*3|0)),A=[];for(let q=i;q<=n;q++)A.push([G[q][j][0],G[q][j][1]]);line(c,A,nuit(.5),1.1*ec);line(c,A.map(p=>[p[0]+.3,p[1]+1.1*ec]),lit(.2),.7*ec)}
   for(let k=0;k<w/22;k++){const i=1+r()*(N-1)|0,n=Math.min(M,2+(r()*M|0)),A=[];for(let q=0;q<=n;q++)A.push([G[i][q][0]+(q?(r()-.5)*2:0),G[i][q][1]]);line(c,A,nuit(.6),1.2*ec);line(c,A.map(p=>[p[0]+s*1.1*ec,p[1]]),lit(.2),.7*ec)}
   c.fillStyle=nuit(.32);for(let k=0;k<w*h/90;k++)c.fillRect(x-w+2*w*r(),y-h*r(),.8+r(),.7+.6*r());c.fillStyle=lit(.16);for(let k=0;k<w*h/150;k++)c.fillRect(x-w+2*w*r(),y-h*r(),.8+r(),.7)}
  if(!sec){/* le pied que la mer mouille : noir, puis des algues, puis la laisse de sel */const m=Math.min(h*.34,20);c.fillStyle=lg(c,0,y-m,0,y,[[0,'rgba(2,14,20,0)'],[.35,'rgba(2,14,20,.42)'],[1,'rgba(2,12,18,.72)']]);c.fillRect(x-w,y-m,2*w,m+2);if(!petit)for(let k=0;k<w*.5;k++){const X=x-w+2*w*r(),Y=y-m*(.1+.6*r());c.fillStyle='rgba(38,112,94,'+(.12+.24*r())+')';c.beginPath();c.ellipse(X,Y,1.5+3*r(),.8+1.3*r(),0,0,TAU);c.fill();if(k%3===0)line(c,[[X,Y-m*.5],[X+3+5*r(),Y-m*.5-r()]],lit(.12+.16*r()),.7)}}
  c.restore();
  /* le jour accroche l'arête par endroits seulement */for(let i=0;i<N;i++){const a=G[i][0],b=G[i+1][0],k=(b[1]-a[1])*s/(b[0]-a[0]);if(k>-.45&&r()<.72)line(c,[[a[0],a[1]+.5],[lp(a[0],b[0],.55+.45*r()),lp(a[1],b[1],.8)+.5]],lit(.28+.42*cl(k+.4)),(.7+.6*r())*ec)}
  if(!petit&&!crete&&w>24)for(let k=0;k<3+w/40;k++){const g=k%2?1:-1,q=(3+r()*.09*w)*(.7+.6*r()),X=x+g*w*(.72+.34*r());DK.recif(c,X,y+1+r()*2,q,q*(.7+.5*r()),seed*5+k,pal,lis,s,sec,null,1)}};
/* ---------- la grande épave dans l'eau : ligne d'eau en y 0, longueur ~270, arrière à gauche, brisée à droite (membrures à nu), deux mâts ----------
   o = {pal bois [ombre, moyen, clair], lis, s côté de la lumière, voile [ombre, moyen, clair]} */
DK.navire=(c,o)=>{const r=rn(o.seed||5),pal=o.pal,s=o.s||1,K=DK.trousse(pal),nu=a=>'rgba(3,11,17,'+a+')',lit=a=>'rgba('+o.lis+','+a+')',f=DK.fut,esq=(x,y,a,w,sd,l)=>DK.esquilles(c,pal,x,y,a,w,sd,s,l);c.save();c.lineCap='round';c.lineJoin='round';
  /* un mât : haubans et enfléchures, trois brins cerclés de fer, la hune, les vergues et leurs voiles mortes ; il a rompu en haut */
  const mat=(x,y,h,q,w,sv,sd)=>{c.save();c.translate(x,y);c.rotate(q);
    const H=[[-h*.32,.93],[-h*.26,.93],[-h*.2,.93],[h*.27,.93],[h*.2,.7]];for(const [a,b] of H){line(c,[[a,4],[a*.45,-h*b*.55+2],[0,-h*b]],nu(.8),1.3);line(c,[[a+.5*s,4],[a*.45+.5*s,-h*b*.55+2],[.4*s,-h*b]],lit(.24),.5)}for(let j=1;j<13;j++){const v=j/14;if(j===5||j===9)continue;line(c,[[-h*.32*(1-v),4-(h*.93+4)*v],[-h*.2*(1-v),4-(h*.93+4)*v+.8]],nu(.7),.9)}
    f(K,c,u=>[Math.sin(u*2)*.8,4-(h*.66+4)*u],w,w*.8,.4,sd,s,{noeud:1});f(K,c,u=>[w*.12,-h*.6-h*.4*u],w*.62,w*.44,.46,sd+1,s);esq(w*.12,-h,0,w*.46,sd,13);
    for(const u of[.12,.3,.47]){const Y=-h*u;rect(c,-w*1.05,Y,w*2.1,3.2,nu(.75));rect(c,-w*.98,Y,w*1.96,2.2,ton(pal,.26));rect(c,s>0?w*.2:-w*.8,Y,w*.6,1,ton(pal,.85))}
    /* la hune : un plancher rond, ses jambettes, sa lisse */{const Y=-h*.62,R=w*2.7;for(const g of[-1,-.35,.4,1])line(c,[[g*w*.7,Y+8],[g*R*.82,Y+1]],nu(.9),1.6);c.fillStyle=nu(.95);c.beginPath();c.ellipse(0,Y+1.6,R,w*.8,0,0,TAU);c.fill();K.planche(c,LB.bois.rectP(-R,Y-1.4,2*R,3.4),40,9,.46,sd+3,{net:1,noeud:0});for(let i=0;i<6;i++){const X=-R*.94+i*R*.376;if(i===3)continue;K.planche(c,LB.bois.rectP(X-.7,Y-8.5,1.6,7.6),16,5,.42+.1*(i%2),sd+i,{net:1,noeud:0})}K.planche(c,LB.bois.rectP(-R*1.02,Y-10,R*1.2,2),30,6,.62,sd+9,{net:1,noeud:0})}
    for(const [v,l,t] of sv){c.save();c.translate(0,-h*v);c.rotate(t);const b=[.62,.78,.5,.86,.66,.38,.7,.44,.6,.36,.5].map(q=>q*l*(.86+.28*r()));DK.voile(c,[-l*.94,1.4],[l*.9,1.4],b,o.voile,o.lis,s,sd+l|0);f(K,c,u=>[lp(-l,l,u),-.4-1.6*Math.sin(Math.PI*u)],1.7,1.5,.5,sd+l|0,s,{cl:(u,z)=>.2-.4*Math.abs(z-.35)});
      for(let i=0;i<7;i++){const X=lp(-l*.9,l*.86,i/6);line(c,[[X-.8,-2.8],[X+.4,.6],[X,3]],nu(.75),1.7);line(c,[[X-.6,-2.8],[X+.6,.6]],ton(o.voile,.82),.8)}c.restore()}
    c.restore()};
  /* membrures à nu, loin (l'autre bord) */
  for(let i=0;i<5;i++){const x=86+i*17,h=64-i*9;f(K,c,q2([x-4,8],[x-20,-h*.55],[x-6,-h]),3,2.2,.16,i+21,s);esq(x-6,-h,.5,2.2,i+3,7)}
  mat(-40,-40,188,-.1,4.4,[[.84,38,.06],[.5,52,-.05]],41);mat(38,-34,132,.16,3.8,[[.74,34,-.1]],61);
  const top=[[-140,-92],[-104,-86],[-100,-66],[-58,-60],[-54,-48],[0,-42],[58,-46],[84,-52]],yT=x=>{for(let i=1;i<top.length;i++)if(x<=top[i][0])return lp(top[i-1][1],top[i][1],(x-top[i-1][0])/(top[i][0]-top[i-1][0]));return -52};
  /* l'intérieur noir, là où la muraille manque */
  const HP=pp([...top,[92,-40],[82,-34],[98,-24],[88,-16],[102,-6],[94,12],[-112,12],[-126,-24],[-137,-62]]);c.fillStyle=ton(pal,.03);c.fill(HP);
  /* la muraille : bordages à clins, courbés par la tonture, chacun rompu à sa longueur */
  c.save();c.clip(pp([[-150,-110],...top.map(([a,b])=>[a,b-1]),[130,-60],[130,14],[-150,14]]));const Y=(x,q)=>lp(-58+Math.pow((x-10)/150,2)*-34,16,q/8),bout=[84,92,82,97,88,100,90,102,94,96],poupe=y=>-142+(y+92)*.27;
  for(let k=9;k>=0;k--){const xa=k<8?poupe(Y(-130,k)):-140;let x=xa;const fin=bout[k];while(x<fin-6){let l=44+r()*52;if(fin-x-l<20)l=fin-x;const a=x,b=x+l,m=(a+b)/2,v=cl(.36+s*m/360-k*.026+(r()-.5)*.13);K.planche(c,(u,t)=>{const X=lp(a,b,u);return[X+(b===fin?(1-Math.abs(t-.5)*2)*3*u:(0)),Y(X,k+t*1.1)]},l*1.7,17,v,k*17+(a+200|0),{noeud:r()<.3?1:0,bom:1.1,cl:(u,t)=>(t<.14?.12:0)-(t>.84?.16:0)});
      for(const X of[a+3,b-4])for(const t of[.3,.68])K.clou(c,X,Y(X,k+t),.62,v,k*5+(X|0)&63,0);x=b}
    esq(fin+1,Y(fin,k+.5),Math.PI/2,3.2,k+71,9);const L=[];for(let X=xa;X<=fin;X+=12)L.push([X,Y(X,k+1.06)]);line(c,L,nu(.42),1.1)}
  /* le château arrière : bordé droit, ses trois fenêtres dans l'épaisseur, une moulure */
  for(let i=0;i<4;i++)K.planche(c,LB.bois.pose([[-141+i*.8,-92+i*6.6],[-141+i*.8+.6,-92+(i+1)*6.6],[-99,-86+(i+1)*5.6],[-99.500,-86+i*5.6]]),70,14,.36+.03*i,i+301,{noeud:0});
  for(let i=0;i<3;i++){const X=-132+i*11.4,y=-83.5+i*1.3,A=(d,e)=>[[X-d,y+11+e],[X-d,y+2-d*.4],[X+3.6,y-2-d],[X+7.4+d,y+2-d*.4],[X+7.4+d,y+11+e]];poly(c,A(2.2,2),ton(pal,.2));poly(c,A(1.5,1),ton(pal,.62));poly(c,A(0,0),'#050d13');poly(c,s>0?[[X,y+11],[X,y+2],[X+1.6,y+1],[X+1.6,y+11]]:[[X+7.4,y+11],[X+7.4,y+2],[X+5.8,y+1],[X+5.8,y+11]],ton(pal,.4));line(c,[[X+3.7,y-1],[X+3.7,y+11]],ton(pal,.3),1);line(c,[[X,y+5.5],[X+7.4,y+5.5]],ton(pal,.3),.9);line(c,[[X-2,y+12.4],[X+9.4,y+12.4]],ton(pal,.92),1.3)}
  K.planche(c,LB.bois.pose([[-137,-66],[-136,-62],[-98,-60],[-98,-64]]),60,8,.62,311,{noeud:0});
  /* les sabords : un trou dans l'épaisseur, son mantelet relevé, ses pentures ; l'un pend */
  for(let i=0;i<4;i++){const x=-70+i*36,y=-30+i*1.2;poly(c,[[x-1.6,y-1.6],[x+12.6,y-1.6],[x+12.6,y+10.6],[x-1.6,y+10.6]],ton(pal,.24));rect(c,x,y,11,9,'#040b10');poly(c,s>0?[[x,y],[x+2.2,y+1.2],[x+2.2,y+9],[x,y+9]]:[[x+11,y],[x+8.8,y+1.2],[x+8.8,y+9],[x+11,y+9]],ton(pal,.5));line(c,[[x-1.4,y+9.8],[x+12.4,y+9.8]],ton(pal,.9),1.4);const d=i===2;c.save();c.translate(x+5.5,y-1.4);if(d)c.rotate(.34);poly(c,[[-6,3],[7,3],[7,5.500],[-5,5.500]],nu(.4));for(let j=0;j<2;j++)K.planche(c,LB.bois.pose(d?[[-6.4,j*4.6],[-6.4,j*4.6+4.6],[6.4,j*4.6+4.6],[6.4,j*4.6]]:[[-6.4-(1-j)*.9,-6+j*3.4],[-6.4,-2.6+j*3.4],[6.4,-2.6+j*3.4],[6.4+(1-j)*.9,-6+j*3.4]]),26,9,.54-.1*j,i*3+j+320,{noeud:0});c.restore()}
  /* mousse et sel au ras de l'eau */for(let i=0;i<70;i++){const x=-124+222*r(),y=10-22*r()*r();c.fillStyle='rgba(38,108,92,'+(.14+.26*r())+')';c.beginPath();c.ellipse(x,y,2+4*r(),1+1.6*r(),0,0,TAU);c.fill()}rect(c,-150,2,280,12,nu(.32));c.restore();
  /* la lisse et ses jambettes, posées sur la muraille */
  for(let i=0;i<9;i++){const x=-52+i*14,y=yT(x);if(i!==4&&i!==5)K.planche(c,LB.bois.rectP(x-1.3,y-9.5,2.8,10),18,7,.5,i+341,{net:1,noeud:0})}
  const lis=(L,e,v,sd)=>{for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],p=Math.hypot(b[0]-a[0],b[1]-a[1]);if(Math.abs(b[0]-a[0])<8)f(K,c,u=>[lp(a[0],b[0],u),lp(a[1],b[1],u)],e*.55,e*.55,v-.1,sd+i,s);else K.planche(c,LB.bois.pose([[a[0],a[1]-e*.6],[a[0],a[1]+e*.4],[b[0],b[1]+e*.4],[b[0],b[1]-e*.6]]),p*1.8,10,v,sd+i,{noeud:0})}line(c,L.map(([a,b])=>[a,b+e*.5+1]),nu(.5),1.5)};lis(top,3.8,.7,350);lis([[-54,-58],[-3,-52]],2.6,.74,360);lis([[30,-54],[62,-56]],2.6,.74,363);esq(-3,-52.4,1.7,1.4,9,6);esq(30,-54,-1.6,1.4,8,6);
  /* membrures à nu, près, et la quille qui les porte */
  K.planche(c,LB.bois.pose([[92,-11],[92,-4],[198,5],[198,-2]]),180,14,.42,371,{noeud:1});esq(198,1.5,1.65,3.2,17,12);
  for(let i=0;i<5;i++){const x=104+i*19,h=70-i*11+r()*8;f(K,c,q2([x,12],[x+14,-h*.5],[x-2,-h]),4.2,2.9,.46,i+381,s,{noeud:i%2});esq(x-2,-h,-.4,2.9,i+31,10)}
  c.restore()};
}
