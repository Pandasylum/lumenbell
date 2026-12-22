/* ---- composition d'affiche (écran large d'ordinateur) ---- */
const AFF=HUB_T.affiche;
/* bastion rompu : boîte de pierre vue en perspective, dessus dallé, flanc tourné vers la lune, face à l'ombre. X en repère du bord des pieds, f profondeur (1 = pieds) */
const DAL2=['#0d1226','#1a2241','#2f3b61','#53628e','#8f9cc6','#dde5fa'],MUR2=['#070914','#0e1328','#1a2241','#303c62','#6d7ba8','#e3eafc'];
let RP2=null;
function bastion(){const vp=geo.vp,hz=geo.hz,S=vp.s,vx=geo.mx,Yp=vp.y,m=46*S,mg=26,P=(X,f,h)=>[vx+(X-vx)*f,hz+(Yp-hz-(h||0))*f];
  const F=[.86,.905,.95,1,1.055,1.12],X1=vp.x+150*S,q0=rn(37),bord=F.map((f,i)=>X1+[-18,10,-4,22,2,14][i]*S*.8);
  const Xg=vx-(vx+60)/F[0]-m,pas=m*1.35;
  /* dalles : cb(quadrilatère, x, y, rangée) */
  const dalles=cb=>{for(let j=0;j<F.length-1;j++){const xe=Math.min(bord[j],bord[j+1])+(j%2?6:-4)*S;for(let X=X1-Math.ceil((X1-Xg)/pas)*pas-(j%2)*pas*.5;X<xe;X+=pas){const z=Math.min(X+pas,xe);if(z-X<pas*.16)continue;const p=[P(X+1.2,F[j]),P(z-1.2,F[j]),P(z-1.2,F[j+1]),P(X+1.2,F[j+1])];p[2][1]-=1.4;p[3][1]-=1.4;if(p[1][0]<-60)continue;cb(p,(p[0][0]+p[1][0]+p[2][0]+p[3][0])/4,(p[0][1]+p[2][1])/2,j)}}};
  const y0=Math.floor(P(0,F[0],78*S)[1]-8);RP={y0};RP2={P,F,dalles,m,S,bord,y0};
  const blocs=[];   /* faces chaudes à la lanterne : mur du parapet */
  fg=can(W+mg*2,H-y0+4,c=>{c.translate(mg,-y0);const q=rn(91),h0=30*S,fB=F[0],fA=F[0]-.055;
    const pier=(p,v,n)=>{poly(c,p,css(ramp(MUR2,v)));if(n){c.strokeStyle=css(ramp(MUR2,Math.min(1,v+.28)),.7);c.lineWidth=1.1;c.beginPath();c.moveTo(...p[0]);c.lineTo(...p[1]);c.stroke()}};
    /* pan de pierre entre deux abscisses, de profil (flanc) : assises en perspective */
    const flanc=(X,f0,f1,hb,ht,v0,s)=>{const rg=Math.max(1,Math.round(Math.abs(ht-hb)/(11*S)));for(let i=0;i<rg;i++){const a=lp(hb,ht,i/rg),b=lp(hb,ht,(i+1)/rg),nn=Math.max(1,Math.round((f1-f0)/.05));for(let j=0;j<nn;j++){const u=lp(f0,f1,j/nn),w=lp(f0,f1,(j+1)/nn);poly(c,[P(X,u,b),P(X,w,b),P(X,w,a),P(X,u,a)],css(ramp(MUR2,v0+(q()-.5)*.12)))}}
      c.strokeStyle='rgba(8,11,26,.5)';c.lineWidth=1.1;for(let i=1;i<rg;i++){const a=lp(hb,ht,i/rg);c.beginPath();c.moveTo(...P(X,f0,a));c.lineTo(...P(X,f1,a));c.stroke()}};
    const face=(Xa,Xb,f,hb,ht,v)=>{const hh=11*S,rg=Math.max(1,Math.round(Math.abs(ht-hb)/hh));for(let i=0;i<rg;i++){const a=lp(hb,ht,i/rg),b=lp(hb,ht,(i+1)/rg);for(let X=Xa-(i%2)*m*.26;X<Xb;){const w=m*(.42+q()*.34),u=Math.max(X,Xa),z=Math.min(X+w,Xb);X+=w;if(z-u<2)continue;const p=[P(u+.8,f,b),P(z-.8,f,b),P(z-.8,f,a),P(u+.8,f,a)];p[2][1]-=1.3;p[3][1]-=1.3;pier(p,v+(q()-.5)*.1,1)}}};
    const deb=pt=>{c.beginPath();pt.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath()};
    /* parapet du fond : muret puis merlons, le dernier est cassé */
    const Xm=bord[0]-58*S,M=[];for(let X=Xm-64*S,i=0;X>Xg-m;X-=112*S,i++)M.push([X,X+64*S,i===0?46*S:70*S+(q()-.5)*5*S,i===0]);
    deb([P(Xg,fA,h0),P(Xm,fA,h0),P(Xm,fB,h0),P(Xg,fB,h0)]);c.fillStyle=css(ramp(MUR2,.7));c.fill();
    face(Xg,Xm,fB,0,h0,.2);flanc(Xm,fA,fB,0,h0,.72);
    c.strokeStyle='rgba(227,234,252,.75)';c.lineWidth=1.5;c.beginPath();c.moveTo(...P(Xg,fB,h0));c.lineTo(...P(Xm,fB,h0));c.stroke();
    for(const [a,b,h,brk] of M.reverse()){const t=[P(a,fA,h),P(b-(brk?20*S:0),fA,h),P(b-(brk?24*S:0),fB,h),P(a,fB,h)];
      if(brk){flanc(b-22*S,fA,fB,h0,h,.7);face(a,b-22*S,fB,h0,h,.22);poly(c,[P(b-22*S,fB,h0),P(b-22*S,fB,h0+9*S),P(b-9*S,fB,h0+7*S),P(b-4*S,fB,h0)],css(ramp(MUR2,.3)));poly(c,[P(b-22*S,fB,h0+9*S),P(b-22*S,fA,h0+9*S),P(b-9*S,fA,h0+7*S),P(b-9*S,fB,h0+7*S)],css(ramp(MUR2,.8)))}
      else{flanc(b,fA,fB,h0,h,.7);face(a,b,fB,h0,h,.22)}
      poly(c,t,css(ramp(MUR2,.84)));B(c,null,[t[0][0],t[0][1],t[1][0]-t[0][0],t[2][1]-t[0][1]],4,'rgba(70,84,130,.35)',Math.abs(a|0)%997+3,.02,m*.5,2);
      c.strokeStyle='rgba(238,243,255,.9)';c.lineWidth=1.7;c.beginPath();c.moveTo(...t[3]);c.lineTo(...t[2]);c.lineTo(...P(brk?b-22*S:b,fB,h0));c.stroke()}
    /* dessus du bastion, dalle par dalle, plus clair vers le bord (côté lune) */
    deb([P(Xg,F[0]),...F.map((f,i)=>P(bord[i],f)),P(Xg,F[5])]);c.fillStyle=css(DAL2[0]);c.fill();
    dalles((p,x,y,j)=>{const k=cl((x-0)/(P(X1,1)[0]))*.36,v=.22+k+(q()-.5)*.14;poly(c,p,css(ramp(DAL2,v)));c.strokeStyle=css(ramp(DAL2,v+.24),.8);c.lineWidth=1.2;c.beginPath();c.moveTo(p[0][0]+1,p[0][1]+.6);c.lineTo(p[1][0]-1,p[1][1]+.6);c.stroke();
      if(q()<.34){const u=lp(p[0][0],p[1][0],.2+q()*.5);c.strokeStyle='rgba(8,11,24,.45)';c.beginPath();c.moveTo(u,p[0][1]+2);c.lineTo(u+9,lp(p[0][1],p[2][1],.45));c.lineTo(u+3,lp(p[0][1],p[2][1],.9));c.stroke()}});
    /* ombres : les merlons (la lune est derrière, à droite : elles filent vers nous et vers la gauche), puis le Veilleur */
    c.save();deb([P(Xg,F[0]),...F.map((f,i)=>P(bord[i],f)),P(Xg,F[5])]);c.clip();
    const om='rgba(8,11,28,.55)',dc=(X,f)=>P(X-(f-F[0])*560*S,f);
    poly(c,[P(Xg-200*S,F[0]),P(Xm,F[0]),dc(Xm,F[0]+.03),dc(Xg-200*S,F[0]+.03)],om);for(const [a,b,h] of M)poly(c,[dc(a,F[0]+.029),dc(b,F[0]+.029),dc(b,F[0]+.03+h/S*.0011),dc(a,F[0]+.03+h/S*.0011)],om);
    B(c,null,[0,P(0,F[0])[1],P(X1,1)[0],P(0,F[5])[1]-P(0,F[0])[1]],70,'rgba(8,11,26,.16)',67,.02,m*.7,4);B(c,null,[P(X1,1)[0]*.4,P(0,F[0])[1],P(X1,1)[0]*.6,P(0,F[5])[1]-P(0,F[0])[1]],46,'rgba(206,218,250,.1)',61,.02,m*.6,3);
    c.fillStyle='rgba(7,10,26,.6)';c.beginPath();c.moveTo(vp.x-24*S,vp.y-2);c.lineTo(vp.x+24*S,vp.y-2);c.lineTo(vp.x-34*S,P(0,F[5])[1]+4);c.lineTo(vp.x-120*S,P(0,F[5])[1]+4);c.closePath();c.fill();c.beginPath();c.ellipse(vp.x-2*S,vp.y+1,34*S,5.5*S,0,0,TAU);c.fill();c.restore();
    /* flanc rompu, tourné vers la lune : pierre par pierre, chaque assise a son retrait */
    const bas=-(H-P(0,F[5])[1])/F[5]-60*S,n=Math.ceil(-bas/(13*S));
    for(let i=n-1;i>=0;i--){const a=-(i+1)*13*S,b=-i*13*S;for(let j=0;j<5;j++){const X=(bord[j]+bord[j+1])/2+(q()-.5)*9*S+(i>2?-6*S*(1+(i*7%4)):0)-(i>5?(i-5)*3*S:0),f0=F[j]+.001,f1=F[j+1]-.001,v=.6-.035*i+(q()-.5)*.14;
        poly(c,[P(X-26*S,f0,b),P(X,f0,b),P(X,f1,b),P(X-26*S,f1,b)],css(ramp(MUR2,Math.max(.3,.8-.05*i))));poly(c,[P(X,f0,b),P(X,f1,b),P(X,f1,a),P(X,f0,a)],css(ramp(MUR2,v)));poly(c,[P(X-40*S,f1,b),P(X,f1,b),P(X,f1,a),P(X-40*S,f1,a)],css(ramp(MUR2,.2)));
        c.strokeStyle=css(ramp(MUR2,1),Math.max(.12,.72-.09*i));c.lineWidth=1.3;c.beginPath();c.moveTo(...P(X,f0,b));c.lineTo(...P(X,f1,b));c.stroke()}}
    /* face vers nous, à l'ombre */
    const fx=F[5],lim=i=>bord[5]-(i>2?6*S*(1+(i*5%3)):[0,7,3][i]*S)-(i>5?(i-5)*3*S:0);for(let i=0;i<n;i++){const b=-i*13*S,a=b-13*S;for(let X=Xg-(i%2)*m*.3-q()*m*.2;X<lim(i);){const w=m*(.5+q()*.45),z=Math.min(X+w,lim(i)),u=X;X+=w;const p=[P(u+1,fx,b),P(z-1,fx,b),P(z-1,fx,a),P(u+1,fx,a)];p[2][1]-=1.6;p[3][1]-=1.6;if(p[1][0]<-40)continue;pier(p,.19-.012*i+(q()-.5)*.09+.1*cl((p[1][0]/P(X1,1)[0]-.6)/.4),1)}}
    c.strokeStyle='rgba(222,230,250,.8)';c.lineWidth=1.8;c.beginPath();c.moveTo(...P(Xg,fx));c.lineTo(...P(bord[5],fx));c.stroke();
    /* herbe sèche entre les pierres */
    const touffe=(x,y,s,sd)=>{const g=rn(sd);for(let i=0;i<11;i++){const a=(g()-.5)*1.5-.35,l=s*(8+g()*14);c.strokeStyle=i%3?'#131a33':'#7583ad';c.lineWidth=1.5;c.lineCap='round';c.beginPath();c.moveTo(x+(g()-.5)*10*s,y);c.quadraticCurveTo(x+Math.sin(a)*l*.4,y-l*.7,x+Math.sin(a)*l*1.1,y-Math.cos(a)*l);c.stroke()}};
    touffe(...P(bord[5]-30*S,fx),S*.8,5);touffe(...P(Xm+16*S,F[0]+.004),S*.7,9);touffe(...P(vp.x-190*S,fx),S*.8,13);
    /* bloc de droite : reste du rempart, au tout premier plan ; il ferme l'image sous les boutons */
    {const x=geo.ox+geo.L,b=H,X0=x-150*S,Y=H-58*S,pt=[[X0+8*S,b+4],[X0,Y+36*S],[X0+20*S,Y+30*S],[X0+26*S,Y+8*S],[X0+62*S,Y+4*S],[X0+70*S,Y-20*S],[X0+118*S,Y-25*S],[X0+126*S,Y-46*S],[W+mg,Y-54*S],[W+mg,b+4]];
      poly(c,pt,css(ramp(MUR2,.08)));c.save();deb(pt);c.clip();for(let i=0,y=Y-60*S;y<b;y+=15*S,i++)for(let X=X0-(i%2)*20*S;X<W+mg;){const w=S*(26+q()*22);poly(c,[[X+1,y+1],[X+w-1,y+1],[X+w-1,y+15*S-1],[X+1,y+15*S-1]],css(ramp(MUR2,.2+(q()-.5)*.1+.16*cl(1-(X-X0)/(150*S)))));c.fillStyle='rgba(141,156,200,.22)';c.fillRect(X+2,y+1,w-4,1.2);X+=w}
      c.restore();for(const [i,j,d] of [[1,2,7],[3,4,8],[5,6,9],[7,8,10]]){const a=pt[i],e=pt[j];poly(c,[a,e,[e[0]+9*S,e[1]-d*S],[a[0]+13*S,a[1]-d*S]],css(ramp(MUR2,.74)));c.strokeStyle='rgba(238,243,255,.85)';c.lineWidth=1.6;c.beginPath();c.moveTo(...a);c.lineTo(...e);c.stroke()}
      for(const [i,j] of [[0,1],[2,3],[4,5],[6,7]]){const a=pt[i],e=pt[j];poly(c,[a,e,[e[0]+6*S,e[1]],[a[0]+6*S,a[1]]],css(ramp(MUR2,.6)))}}
    /* les coins se ferment */
    const v=c.createLinearGradient(0,0,P(X1,1)[0],0);v.addColorStop(0,'rgba(5,7,18,.55)');v.addColorStop(.55,'rgba(5,7,18,0)');c.globalCompositeOperation='source-atop';c.fillStyle=v;c.fillRect(-mg,y0,W,H);c.fillStyle=lg(c,0,H-70*S,0,H,[[0,'rgba(5,7,18,0)'],[1,'rgba(5,7,18,.6)']]);c.fillRect(-mg,H-70*S,W+mg*2,80*S)});fg.mg=mg;lan={};
  lan2=lueur(P,dalles,h0(S))}
const h0=S=>30*S;let lan2=null;
/* lumière de la lanterne sur les dalles et le muret : trois tons, posés pierre par pierre */
function lueur(P,dalles,hm){const vp=geo.vp,S=vp.s,x=vp.x+58*S,R=205*S,y0=RP.y0,C=['rgba(255,206,122,','rgba(246,166,92,','rgba(206,118,84,'];
  return Object.assign(can(R*2,H-y0,c=>{c.translate(R-x,-y0);dalles((p,a,b)=>{for(let i=0;i<3;i++){const g=(u,v,k)=>[lp(u[0],v[0],k),lp(u[1],v[1],k)],u=[g(p[0],p[1],i/3),g(p[0],p[1],(i+1)/3),g(p[3],p[2],(i+1)/3),g(p[3],p[2],i/3)],mm=(u[0][0]+u[2][0])/2,d=Math.hypot((mm-x)/R,(b-vp.y)/(R*.4));if(d<.95)poly(c,u,d<.36?C[0]+'.56)':d<.64?C[1]+'.36)':C[2]+'.2)')}});
  /* pierres du muret touchées */
  const q=rn(17),f=RP2.F[0],Xm=RP2.bord[0]-58*S;for(let i=0;i<3;i++)for(let X=x-R*1.1-(i%2)*14*S;X<Xm;){const w=S*(20+q()*16),z=Math.min(X+w,Xm),d=Math.abs((X+z)/2-x)/R+i*.1+(q()-.5)*.1,a=P(X+1,f,(i+1)*10*S),b=P(z-1,f,i*10*S);X+=w;if(d<.85&&z>X-w+4)poly(c,[a,[b[0],a[1]],[b[0],b[1]-1],[a[0],b[1]-1]],d<.35?C[0]+'.34)':d<.6?C[1]+'.24)':C[2]+'.14)')}},.75),{x:x-R,y:y0})}
