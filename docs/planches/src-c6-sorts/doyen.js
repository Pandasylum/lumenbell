/* ================= Le Doyen vivant : les pièces cuites de VH, articulées =================
   Pose (repère du boss, pieds à l'origine, il regarde à gauche) : x place ; rot penché du buste (négatif : vers le Veilleur) ; dy genoux ; hx hy main lointaine, celle de la lanterne ; nx ny na nf main proche ; tete ; clos ; lum yeux ; lant lumière.
   np : 0 main, 1 poing. doigt : l'index levé devant les lèvres. lib : la lanterne a quitté sa main (chaîne ca angle, cr longueur). bl 0, 1, 2 : étoffes réellement ouvertes. */
const VD=(()=>{const Q={},K=1.12,{coude,seg}=K6;
/* étoffes, volant, barbe roussie et marques : celles du personnage (VH), états 0, 1, 2. Les robes 1 et 2 sont déjà penchées, on les redresse : le buste se penche ici de lui-même */
const PENTE=[0,6,14],DECH=[0,.42,.62],DECHL=[0,0,.32],BR=[null,[1,.92,.7,.95,1],[.7,.5,.74,.42,.66]];
function init(){}
const REP={x:560,rot:0,dy:0,hx:-58,hy:-98,nx:6,ny:-97,na:-2.85,nf:.5,np:0,tete:0,clos:0,lum:0,lant:1,lib:0,ca:PI/2,cr:44,doigt:0,bal:0,cle:0,fe:0};
/* repères utiles dans la scène */
const geo=P=>{const d=P.dy+Math.abs(Math.sin(P.x*.12))*1.6,co=Math.cos(P.rot),si=Math.sin(P.rot),w=70*si,sc=(x,y)=>[P.x+x*K,GY+y*K],B=(x,y)=>{const a=x,b=y+70;return sc(w+a*co-b*si,-70+d+a*si+b*co)},inv=(x,y)=>{const a=x-w,b=y+70-d;return[a*co+b*si,-70-a*si+b*co]};
  const bras=(S,h,a,b)=>{const q=inv(...h),D=Math.hypot(q[0]-S[0],q[1]-S[1]),m=Math.min(1,(a+b-1)/D);return[lp(S[0],q[0],m),lp(S[1],q[1],m)]},H=bras([-14,-109],[P.hx,P.hy],30,34),N=bras([24,-110],[P.nx,P.ny],32,34),wr=B(...H),h=[wr[0]-9*K,wr[1]+3*K],u=[Math.cos(P.ca),Math.sin(P.ca)];
  return{d,w,co,si,B,sc,H,N,main:h,pr:B(...N),coeur:B(-8,-86),bouche:B(-34,-131),lant:P.lib?[h[0]+u[0]*P.cr,h[1]+u[1]*P.cr]:[h[0],h[1]+36],pied:[P.x,GY],ourlet:i=>sc((i?4:-25)+(i?17:20)*si*.0,-19+d*.5)}};
function draw(c,P,t,o){o=o||{};const G=geo(P),bl=o.bl||0,b=Math.sin(t*1.3)*1.2,v=o.v||0;c.save();c.translate(P.x,GY);c.scale(K,K);
  /* pieds : chacun reste posé pendant que l'autre passe */if(Math.abs(v)>6||o.pieds)for(const [i,x0] of [[0,-26],[1,8]]){const f=((P.x/58+i*.5)%1+1)%1,st=f<.5?lp(-13,13,f*2):lp(13,-13,(f-.5)*2),lv=f<.5?0:Math.sin((f-.5)*TAU)*5;const X=x0+st;piece(c,`M${X-19} ${1-lv}Q${X-18} ${-7-lv} ${X-4} ${-10-lv}L${X+9} ${-10-lv}L${X+10} ${1-lv}Z`,.26,{r:'corne',w:2})}
  /* robe : elle suit le buste, l'ourlet traîne derrière la marche */c.save();c.transform(1,0,-G.si-PENTE[bl]/76,1,0,0);c.transform(1,0,Math.max(-.12,Math.min(.12,v*.0006))*-1,1,0,0);c.scale(1+.0025*Math.abs(G.d)+.006*Math.sin(P.x*.12),1-(G.d)/120);if(o.brule)o.brule(c);pose(c,VH.Q.robe[bl]);c.restore();
  c.translate(G.w,G.d);c.translate(0,-70);c.rotate(P.rot);c.translate(0,70);
  /* bras lointain, lanterne */const H=[G.H[0],G.H[1]],E=coude([-14,-108],H,30,34,-1);VH.manche(c,[-14,-109+b],E,H,.42,t,1,DECHL[bl]);
  if(!P.lib&&!o.sansL){c.save();c.translate(H[0]-9,H[1]+4);c.rotate(-P.rot+P.bal+Math.sin(t*1.2)*.05);if(o.morte)carcasse(c,0,0,1.05,t);else K6.lanterne(c,0,0,1.05*(1+(o.gonfle||0)),P.lant,{t,cas:bl});c.restore()}
  poing(c,H[0],H[1],Math.atan2(H[1]-E[1],H[0]-E[0])*.45+PI*.55*Math.sign(H[1]-E[1]||1)*(H[0]<E[0]?1:.3),-1,{v:.6,k:.68});
  if(bl>1)ET.lambeau(c,-26,-94+b,30,11,.12-P.rot,t,{s:4,v:.5});pose(c,VH.Q.mant[bl],0,b);
  const tx=-17,ty=-121+b;c.save();c.translate(tx,ty);c.rotate(-.05+P.tete-P.rot*.55+.02*Math.sin(t*.7));c.scale(.8,.8);VH.visage(c,t,{st:0,mu:0,lum:P.lum,clos:P.clos>.02?P.clos:null,br:BR[bl]});if(bl)VH.marques(c,bl,t);c.restore();
  if(P.lant>.1&&!P.lib&&!o.morte){c.save();c.globalCompositeOperation='screen';lueur(c,H[0]+6,H[1]-28,38,.24*P.lant);c.restore()}
  /* bras proche. Le haut du bras reste sous le volant, l'avant-bras passe devant ; levé, il emporte le bord du volant. Le coude tombe toujours : en avant quand la main est devant, en dehors quand elle est derrière l'épaule (entre les deux, le bras tourne en profondeur) */
  const h=G.N,S_=[24,-110+b],dv=h[1]<-90,le=S01(-h[1],104,18),ea=coude(S_,h,32,34,-1),eb=coude(S_,h,32,34,1),wb=S(h[0]-S_[0],-6,12)*le*(eb[1]>ea[1]?1:0),e=[lp(ea[0],eb[0],wb),lp(ea[1],eb[1],wb)];
  if(dv)pose(c,VH.Q.vol[bl],0,b);VH.manche(c,S_,e,h,.52,t+2,0,DECH[bl]);
  if(dv){const L=Math.hypot(e[0]-S_[0],e[1]-S_[1])||1,ux=(e[0]-S_[0])/L,uy=(e[1]-S_[1])/L,q=L*lp(.8,.12,le),P2=(x,y)=>[S_[0]+ux*x-uy*y,S_[1]+uy*x+ux*y],R=[P2(-18,-17),P2(q-3,-17),P2(q+4,-6),P2(q+5,5),P2(q-2,17),P2(-18,17)];c.save();c.beginPath();R.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.clip();pose(c,VH.Q.vol[bl],0,b);if(le>.2){ligne(c,R.slice(1,5),T('bure',.06,.8*le),3);ligne(c,R.slice(1,5).map(p=>[p[0]-ux*2.2,p[1]-uy*2.2]),T('bure',.74,.7*le),1)}c.restore()}
  if(bl===1)ET.lambeau(c,44,-109+b,33,11,-.1-P.rot,t,{s:7,v:.42});if(bl>1)ET.lambeau(c,31,-124+b,44,13,-.2-P.rot,t,{s:9,v:.4});if(!dv)pose(c,VH.Q.vol[bl],0,b);const A=P.na-P.rot;
  if(P.doigt>.5){/* le poing devant la barbe, l'index dressé sur les lèvres */poing(c,h[0],h[1],-2.3-P.rot,1,{v:.62,k:.64});const a=-1.72-P.rot,x=h[0]-6,y=h[1]-7;seg(c,x,y,a,8.5,2.5,2.2,'peau',.62);seg(c,x+Math.cos(a)*8,y+Math.sin(a)*8,a+.06,7,2.2,1.9,'peau',.66);seg(c,x+Math.cos(a)*14.5,y+Math.sin(a)*14.5,a+.1,5,1.9,1.5,'peau',.7)}
  else if(P.np>.5){if(P.cle>0){c.save();c.translate(h[0],h[1]);c.rotate(A);c.translate(12,1);c.rotate(P.cr_||0);clef(c,0,0,P.ck==null?.1:P.ck,.62);c.restore()}poing(c,h[0],h[1],A,1,{v:.62,k:.68})}else main(c,h[0],h[1],A,1,{v:.62,k:.62,f:P.nf,e:.25,t});
  c.restore();return G}
/* le point faible : sous l'étole, là où sa main se pose toujours, la robe est fendue et quelque chose le regarde. k : ouverture, 0 à 1 */
const FEN=[14,-86],fente=(c,P,t,k)=>{if(k<=.02)return;const g=geo(P),e=ez(k),p=g.B(...FEN);c.save();c.globalCompositeOperation='screen';lueur(c,p[0],p[1],58*e,.55*e);c.restore();c.save();c.translate(...p);c.scale(K,K);c.rotate(P.rot+.16);const bat=.5+.5*Math.sin(t*5.2),
  /* une déchirure en long, plus ouverte à hauteur de l'œil, qui file dans l'étoffe en haut et en bas */G_=[[1,-31],[-2.5,-22],[-6.5,-13],[-11.5,-5],[-11,3],[-7,10],[-4.5,17],[-1,25]],D_=[[1,-31],[4,-21],[7,-14],[12,-6],[12.5,2],[8.5,9],[5,15],[-1,25]],o=(L,x,y)=>L.map(q=>[q[0]*(x==null?e:x*e),q[1]*(.5+.5*e)*(y||1)]),A=o(G_),B=o(D_);
  poly(c,[...A,...B.slice().reverse()],T('ombre',.02));poly(c,[...o(G_,.82,.88),...o(D_,.82,.88).reverse()],T('ombre',.2));poly(c,[...o(G_,.62,.62),...o(D_,.62,.62).reverse()],T('lum',.13+.07*bat));
  /* chair tendue autour de l'œil */for(const [a,b] of [[2,5],[3,6]])ligne(c,courbe6([A[a],[A[a][0]*.3,A[a][1]-1],[B[b][0]*.3,B[b][1]+1],B[b]]),T('ombre',.42),1.3*e);
  K6.oeil(c,.3,-1.5,.8*e,S01(k,.3,.5),-.8,.05,-.1);
  /* racines : elles courent à plat sous l'étoffe et la soulèvent, de plus en plus fines */for(const [L,w] of [[[B[2],[12,-20],[17,-24],[24,-25]],2],[[B[5],[14,13],[17,19],[24,21]],2.1],[[A[5],[-12,14],[-13,20],[-18,25]],1.8]]){const Q=courbe6(L.map(q=>[q[0]*(L[0]===q?1:e),q[1]]));for(let i=0;i<Q.length-1;i++){const f=1-i/Q.length;ligne(c,[Q[i],Q[i+1]],T('bure',.16),(w*2.1*f+.8)*e)}for(let i=0;i<Q.length-1;i++){const f=1-i/Q.length;ligne(c,[[Q[i][0]-.5,Q[i][1]-.7],[Q[i+1][0]-.5,Q[i+1][1]-.7]],T('bure',.5),(w*.9*f+.3)*e)}}
  /* les bords : l'étoffe se retourne en pans inégaux, doublure claire à gauche, ombre à droite */const pli=(L,s,v,w)=>{const Z=L.map(([x,y],i)=>[x+s*w[i]*e,y+(i%2?1.8:-.8)*e]);poly(c,[...L,...Z.reverse()],T('bure',v));ligne(c,L,T('bure',v+.24),1)};pli(A,-1,.5,[0,2.2,3.6,5.6,3.2,4.8,2.4,0]);pli(B,1,.24,[0,1.8,4.2,3,5.2,2.8,2.6,0]);
  for(const [i,L,s] of [[2,A,1],[4,A,1],[5,A,1],[3,B,-1],[5,B,-1],[6,B,-1]])ligne(c,[L[i],[L[i][0]+s*2.2*e,L[i][1]+4.5*e]],T('bure',.56),.8);c.restore()},courbe6=L=>{const P=[];for(let i=0;i<=9;i++)P.push(bz(L,i/9));return P};
/* ce qui reste de sa lanterne quand elle a éclaté : le toit soulevé, les barreaux ouverts comme des pétales, plus une vitre, un fil de fumée */
function carcasse(c,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);c.translate(0,31);const m=(d,w,z,r)=>{c.strokeStyle=T(r||'fer',z);c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke(new Path2D(d))},pl=(P,v,r)=>poly(c,P,T(r||'laiton',v));
  /* barreaux du fond, puis le socle, noirci */for(const d of ['M-4 11Q-6 4 -3 -3','M4 11Q8 5 5 -1'])m(d,1.6,.16);pl([[-11,11],[0,14],[11,11],[8.5,16.5],[0,18.5],[-8.5,16.5]],.2);pl([[-11,11],[-3,13.4],[-3.6,17.6],[-8.5,16.5]],.5);pl([[-6,12.3],[5,12.8],[2,10.2],[-3,10]],.03,'ombre');
  /* barreaux de devant, tordus vers l'extérieur */for(const [d,h] of [['M-9 12Q-15 5 -19 -6L-23 -9','M-9.6 11Q-15.6 5 -19.6 -6'],['M9 12Q17 7 18 -4L22 -10','M8.6 11Q16.2 6 17.4 -4'],['M1 13.5Q2 6 9 1L10 -4','M.6 13Q1.4 6 8.4 1']]){m(d,3.4,.04);m(d,2.1,.3);m(h,.8,.82)}
  /* dents de verre restées dans le cadre */for(const P of [[[-9,10.6],[-6.4,3],[-5,11]],[[4,11.4],[6,5.4],[8,11]]]){pl(P,.3,'lum');ligne(c,[P[0],P[1]],T('lum',.9,.9),.7)}
  /* le toit pend, de travers, à l'anneau */c.save();c.translate(0,-28);c.rotate(.34+.07*Math.sin(t*1.7));c.translate(0,28);for(const P of [[[-14,-8.6],[-6.2,-17.4],[6.2,-17.4],[14,-8.6],[7,-7],[4,-10],[-1,-6],[-6,-9]],[[-6.8,-17],[-1.6,-26],[1.6,-26],[6.8,-17]]]){pl(P,.24);c.save();trace6(c,P);c.clip();c.fillStyle=T('laiton',.6);c.fillRect(-14,-27,10.5,24);c.fillStyle=T('laiton',.08);c.fillRect(5,-27,12,24);c.restore()}m('M-14 -8.6L-6.2 -17.4',1,.9,'laiton');c.restore();m('M0 -26L0 -28',2,.5);c.strokeStyle=T('laiton',.6);c.lineWidth=1.9;c.beginPath();c.arc(0,-30,3.6,0,TAU);c.stroke();
  /* fumée : un fil qui monte et se défait */{const A=[],Z=[];for(let i=0;i<=14;i++){const u=i/14,X=4+Math.sin(u*7-t*2.2)*9*u,Y=4-78*u,w=(1.4+4.4*u)*(1-u)*1.6;A.push([X-w,Y]);Z.push([X+w,Y])}poly(c,A.concat(Z.reverse()),T('ombre',.62,.38))}c.restore()}
const trace6=(c,P)=>{c.beginPath();P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath()};
/* grande clé de fer : l'anneau porte la lanterne de l'ordre ; x vers le panneton ; rl : retournée sur son axe (1 à -1) */
function clef(c,x,y,a,s,rl,v){v=v||.46;c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);const f=rl==null?1:rl;c.lineJoin='round';
  for(const [w,z,d] of [[8,.03,0],[5.4,v,0],[1.7,v+.42,-1.5]]){c.strokeStyle=T('fer',z);c.lineWidth=w;c.beginPath();c.moveTo(0,d);c.lineTo(-4,-9+d);c.lineTo(-14,-14+d);c.lineTo(-25,-8+d);c.lineTo(-29,d);c.lineTo(-25,8+d);c.lineTo(-14,14+d);c.lineTo(-4,9+d);c.closePath();c.stroke()}
  c.fillStyle=T('lum',.5);c.beginPath();c.ellipse(-15,0,4.6,3.2,0,0,TAU);c.fill();c.fillStyle=T('lum',.85);c.beginPath();c.ellipse(-16,-.8,2.2,1.5,0,0,TAU);c.fill();
  piece(c,'M-1 -4.6L7 -4.6L7 4.6L-1 4.6Z',v+.06,{r:'laiton',w:2});piece(c,'M7 -2.9L62 -2.4L64 0L62 2.4L7 2.9Z',v,{r:'fer',w:1.3,t:.4});
  c.save();c.scale(1,f||.02);piece(c,'M40 1L60 1L60 17L54 17L54 11L50 11L50 19L44 19L44 10L40 10Z',v+.04,{r:'fer',w:2,t:.4});c.restore();c.restore()}
return{K,Q,init,REP,geo,draw,carcasse,clef,fente,FEN}})();
