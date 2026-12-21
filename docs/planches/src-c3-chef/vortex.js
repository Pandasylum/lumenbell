/* ================= LE VORTEX DE LA PHASE II (v2) : IL SE CHARGE =================
   La boule n'existe pas au départ : un grain naît avec la première fibre avalée, puis elle grossit à chaque élément absorbé (onze fibres, cinq longs brins), avec un petit coup de gonflement.
   Elle est pleine à l'instant où la fenêtre du relâcher s'ouvre (th.ti - act), jamais avant : la taille dit le temps. Mêmes données que le jeu (th.vy, th.vyEnd, th.res), dessin seul. */
(()=>{
  const {sm,cl,band}=NV.kit,FT=[['#0e160e','#2f4229','#7d9160'],['#151d10','#3d5030','#94a566']],NC=11,NB=5,NT=NC+NB;
  /* instant d'absorption (0 à 1 de la charge) : régulier, un long brin toutes les trois fibres */
  const ORD=[];for(let i=0,c=0,b=0;i<NT;i++)ORD.push(i%3===2&&b<NB?{b:1,n:b++}:{b:0,n:c++});ORD.forEach((o,i)=>o.a=.2+.78*i/(NT-1));
  NV.vortex=(th,t,m,nat)=>{if(th.vy==null)return;const D=dgv(),c=X,res=th.res,rT=res?resT(th):null,F=Math.max(.25,th.ti-D.act-th.vy),C=[CONTACT-34,HYF-122],sd=th.ti*100|0;
    const fin=res?Math.min(rT,t):th.vyEnd!=null?Math.min(th.vyEnd,t):t,k=(fin-th.vy)/F,full=k>=1&&!th.vyEnd;let al=1,def=0,d=-1;
    if(th.vyEnd!=null&&!res){def=sm((t-th.vyEnd)/.4);al=1-def;if(def>=1)return}else if(res){d=t-rT;if(d>.7)return;if(res!=='ok')al=1-cl(d/.3)}
    /* volume avalé et gonflement à chaque prise */
    let V=0,g=0;const fl=.34;for(const o of ORD){const u=(k-o.a)*F;V+=sm(u/.1)*(o.b?1.8:1);if(u>0&&u<.22)g+=Math.sin(u/.22*Math.PI)*(o.b?1.7:.8)}V/=NC+NB*1.8;
    const rb=V>0?(MVR*Math.pow(V,.5)+g)*(1-.08*(full?sm((k-1)*F/.25):0))*(1-.7*def):0,ec=res==='ok'&&d>=0,sh=full?Math.sin(t*50)*1.2:0;
    /* l'appel d'air : trois arcs qui se resserrent, tant qu'il charge */
    if(!res&&k<1&&!def){c.lineCap='round';for(let i=0;i<3;i++){const u=((t-th.vy)*1.5+i/3)%1,r=mxv(58,rb+4,u),a=i*2.1-t*4.5-u*2.4;c.strokeStyle='rgba(148,165,102,'+.5*Math.sin(u*Math.PI)*Math.min(1,k*4)+')';c.lineWidth=1.6;c.beginPath();c.ellipse(C[0],C[1],r,r*.85,0,a,a+1.1);c.stroke()}}
    /* les éléments : chacun quitte le sort à son tour, s'enroule et disparaît DANS la boule */
    const chute=t-(th.vyEnd!=null?th.vyEnd:t);
    ORD.forEach((o,i)=>{const dur=o.b?.5:.42,q=(k-o.a)/dur+1;if(q<=0||q>=(o.b?1.5:1)||res)return;const s=nat((i*7)%MVN,fin),a0=i*2.4,R0=52-(i%4)*5;
      const at=v=>{v=cl(v);const w=v*v*(3-2*v),r=mxv(R0,Math.max(2,rb*.55),sm((v-.45)/.55)),a=a0+v*7.5+t*.6,sx=C[0]+Math.cos(a)*r,sy=C[1]+Math.sin(a)*r*.85,e=sm(v/.62);return[mxv(s[0],sx,e),mxv(s[1],sy,e)-Math.sin(e*Math.PI)*16+chute*chute*300]};
      if(o.b){const h=cl(q),z=cl(q-.5)+0,P=[];if(h-z<.03)return;for(let j=0;j<=18;j++)P.push(at(z+(h-z)*j/18));const w=u=>.8+4.6*Math.sin(Math.min(1,u*.9+.08)*Math.PI),T=FT[o.n%2];c.save();c.globalAlpha*=al*Math.min(1,q*6);band(c,P,w,0,1.25,T[0]);band(c,P,w,.1,.8,T[1]);band(c,P,w,.45,.26,T[2]);c.restore()}
      else{const p=at(q),p2=at(q+.03),an=Math.atan2(p2[1]-p[1],p2[0]-p[0]);mvChip(m,i,p[0],p[1],(3.6+(i%3)*.5)*(q>.86?1-(q-.86)/.14*.6:1),an,al*Math.min(1,q*7))}});
    if(rb>1&&!ec){noyau(c,m,C[0]+sh,C[1],rb,{al,seed:sd,time:t,gy:HYF});c.save();c.globalAlpha*=al;
      /* ce qu'elle a mangé reste visible dessus, de plus en plus serré */
      const n=Math.round(V*9);for(let i=0;i<n;i++){const a=i*2.4+t*2.6,r=rb*(.3+.55*((i*.618)%1));mvChip(m,i,C[0]+sh+Math.cos(a)*r,C[1]+Math.sin(a)*r*.9,2.6,a+1.5,al)}
      noyauDessus(c,m,C[0]+sh,C[1],rb,full?cl((k-1)*F/.3):0,sd);c.restore()}
    if(ec){const r=rndS(sd);for(let i=0;i<MVN;i++){const a=r()*TAU,v=200+r()*220,x=C[0]+Math.cos(a)*(rb*.6+v*d),y=C[1]+Math.sin(a)*(rb*.6+v*d*.8)+300*d*d;mvChip(m,i,x,y,3.4,a+d*8,1-cl((d-.25)/.45))}eclats(c,C[0],C[1],d,12,NOY.t[m],260,sd,HYF+4)}};
  const mxv=(a,b,u)=>a+(b-a)*u;
})();
