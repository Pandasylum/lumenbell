/* ================= L'ENTRÉE (v2) : LES ÉGARÉS HISSÉS =================
   Entre dans D2. Un seul mouvement pour tous : une racine sort du pied du chef, prend l'égaré par la ceinture, dans le dos, et le ramène vers le tronc qui monte.
   Ceux de gauche viennent vers la droite, ceux de droite vers la gauche, du plus proche au plus loin ; personne ne croise personne, personne n'est tourné comme une image.
   Corps : EGR (fil « Redessiner les égarés du C3 ») ; poses couche, assis, pend. Tout est tenu par la ceinture, bras et jambes suivent avec du retard. */
(()=>{
  const {sm,cl,spl}=NV.kit,{rz,sub,mx}=NV.k2,cx=715;
  /* d : au sol [x,y,taille,pose] ; a : dans la masse [x,y,taille] et pose tenue ; m : tourné vers la droite */
  NV.EGT=[
    {k:0,m:0,d:[452,500,.9,'couche'],a:[540,494,.84],p:{pend:.8,pit:1.2}},
    {k:3,m:1,d:[962,498,.9,'couche'],a:[898,494,.82],p:{pend:.8,pit:1.2}},
    {k:1,m:0,d:[540,484,.9,'assis'],a:[592,480,.84],p:{bow:.3,reach:.35}},
    {k:4,m:1,d:[868,486,.9,'couche'],a:[836,480,.82],p:{bow:.22,reach:.3}},
    {k:6,m:0,d:[640,486,.88,'couche'],a:[688,482,.86],p:{bow:.26,reach:.2}},
    {k:2,m:0,d:[498,468,.76,'couche'],a:[646,418,.72],p:{pend:.55,pit:.95}},
    {k:5,m:1,d:[914,468,.76,'assis'],a:[798,420,.74],p:{pend:.55,pit:.9}},
    {k:7,m:1,d:[806,470,.7,'couche'],a:[762,372,.6],p:{pend:.62,pit:1}},
    {k:8,m:0,d:[596,470,.7,'couche'],a:[666,376,.6],p:{pend:.62,pit:1}}];
  const RG=(()=>{const o=NV.EGT.map((E,i)=>[Math.abs(E.d[0]-cx),i]).sort((a,b)=>a[0]-b[0]),r=[];o.forEach(([,i],n)=>r[i]=n/8);return r})();
  NV.EGK={part:1.95,pas:1.35,dur:2.15,prise:[1.0,.08,.75]};   /* premier départ, écart du premier au dernier, durée d'un trajet, course des racines (départ, écart, durée) */
  const avance=(fu,i)=>cl((fu-NV.EGK.part-RG[i]*NV.EGK.pas)/NV.EGK.dur),ST=[],POS=[];
  const P0=(E,v)=>v<=0?{[E.d[3]]:1}:null;
  /* la pose à l'instant v (0 au sol, 1 dans la masse) */
  function posture(E,v){const lev=sm(v/.3),ar=sm((v-.68)/.32),o={couche:0,assis:0,pend:0,bow:0,reach:0};o[E.d[3]]=1-lev;for(const z in E.p)o[z]=(o[z]||0)+E.p[z]*ar;o.pend=Math.min(1,o.pend+lev*(1-ar));o.pit=mx(1.12,E.p.pit||1.12,ar);return o}
  function place(i,v){const E=NV.EGT[i],[x0,y0,s0]=E.d,[x1,y1,s1]=E.a,s=mx(s0,s1,sm(v)),K=EGR,b0=E._b0||(E._b0=K.ceinture(Object.assign({k:E.k,mir:E.m,t:0,calme:0},posture(E,0)))),b1=E._b1||(E._b1=K.ceinture(Object.assign({k:E.k,mir:E.m,t:0,calme:0},posture(E,1)))),
      A=[x0+b0[0]*s0,y0+b0[1]*s0],B=[x1+b1[0]*s1,y1+b1[1]*s1],u=sm((v-.08)/.92),e=u*u*(3-2*u)*.35+u*.65,h=sm(v/.34)*(1-sm((v-.6)/.4));
      /* hauteur : le sol sous lui, plus celle de la ceinture dans la pose du moment ; les pieds ne passent donc jamais sous terre */
      const by=v<=0?b0[1]:v>=1?b1[1]:K.ceinture(Object.assign({k:E.k,mir:E.m,t:0,calme:0},posture(E,v)))[1];
      return{s,x:mx(A[0],B[0],e),y:mx(y0,y1,Math.pow(e,1.15))+by*s-h*20,sol:mx(y0,Math.max(y1,y0-14),e),E}}
  /* balancement : un pendule tiré par la ceinture, bras et jambes chacun à leur rythme */
  function pendule(i,p,t){let s=ST[i];if(!s||t<s.t-.001||t-s.t>.3){s=ST[i]={t,x:p.x,y:p.y,a:0,va:0,b:0,vb:0,c:0,vc:0,v:0};return s}const dt=t-s.t;if(dt<=0)return s;const n=Math.ceil(dt/.012),h=dt/n,v=(p.x-s.x)/dt*(p.E.m?-1:1),T=cl(v/330,-.6,.95);s.x=p.x;s.y=p.y;s.t=t;s.v=v;
    for(let j=0;j<n;j++){s.va+=((T-s.a)*46-s.va*6.4)*h;s.a+=s.va*h;s.vb+=((T*1.25-s.b)*30-s.vb*4.2)*h;s.b+=s.vb*h;s.vc+=((T*.9-s.c)*38-s.vc*4.6)*h;s.c+=s.vc*h}return s}
  /* cuisson d'avance : pendant qu'il arrive, les pièces de la montée sont préparées une image sur deux, deux au plus à la fois ; rien ne se cuit pendant la montée */
  let CH={n:0,z:0};const VC=[0,.1,.16,.22,.3,.6,.78,.88,1],petit=document.createElement('canvas');petit.width=petit.height=2;const pc=petit.getContext('2d');
  function chauffe(t){if(CH.t!=null&&t<CH.t)CH={n:0,z:0};CH.t=t;if(CH.n>=9*VC.length||(CH.z^=1))return;const X0=X;for(let j=0;j<3&&CH.n<9*VC.length;j++){const i=CH.n%9,v=VC[Math.floor(CH.n/9)],E=NV.EGT[i],m0=EGR.M.size,m=X0.getTransform();X=pc;pc.setTransform(m.a*.86,0,0,m.d*.86,0,0);HZ=E.h||0;EGR.egare(Object.assign({id:'c'+i,k:E.k,mir:E.m,anc:1,t:t+(j+1)*1e-4,calme:0,spk:mx(.5,.62,sm(v)),eyes:1,swing:.35},posture(E,v)));HZ=0;X=X0;if(EGR.M.size===m0)CH.n++;else break}}
  NV.eg=(i,q)=>{if(i===0&&q.arr)chauffe(q.t);const E=NV.EGT[i],{t,f,fu,gather,split,rgm,Bt,eyes,rz:lv}=q,c=X,v=q.arr?0:f?avance(fu,i):gather>0?1:0,p=place(i,v),s=pendule(i,p,t),po=posture(E,v),vol=v>0&&v<1?1:0,prise=f?sm((fu-NV.EGK.prise[0]-NV.EGK.prise[1]*RG[i]*8-NV.EGK.prise[2]+.1)/.25):v;
    const o=Object.assign({id:'c'+i,k:E.k,mir:E.m,anc:1,t,beat:Bt,mouth:Math.max(v>0&&v<1?.9*Math.sin(Math.min(1,v*1.3)*Math.PI):0,Bt*(1-split)*(v>=1?1:.15)),rage:rgm,spk:mx(.5,.62,sm(v)),eyes:Math.max(.12,v>0&&v<1?.45:0,v>=1||!f?eyes*(1-split*.8):eyes*.5),swing:s.a,swB:s.b,swJ:s.c,calme:v>=1?1:0},po);
    if(v>=1){o.pend=Math.max(0,(o.pend||0)-lv*.5);o.raise=lv;o.reach=((o.reach||0)*(.85+.15*Math.sin(t*2+i))+rgm*.25)*(1-lv)*(1-split*.7);o.swB=(.1+.07*Math.sin(t*1.5+i*1.7))+rgm*.12*Math.sin(t*7+i);o.swJ=.06*Math.sin(t*1.2+i)}
    /* l'à-coup de la prise : le dos se creuse quand la racine se tend */
    else if(prise>0&&v<.2)o.gon=3*Math.sin(prise*Math.PI);
    if(i===0)NV.EGT.forEach((Z,n)=>{/* ombres au sol, toutes avant les corps : larges quand ils sont posés, courtes et pâles en l'air */const vn=q.arr?0:f?avance(fu,n):v,z=n?place(n,vn):p,u=cl((z.sol-z.y)/150);if(Z.a[1]<460&&vn>=1)return;HZ=0;el(z.x+(Z.m?12:-12)*(1-u),z.sol+3,(74-34*u)*z.s,(9-3*u)*z.s,'rgba(3,5,2,'+(.5-.28*u)*(1-split)+')')});
    if(v>=1)o.sv=1;HZ=E.h==null?E.h=Math.round(cl((.86-E.a[2])/.26)*15)/100:E.h;   /* brume fixe : elle fait partie de la cuisson, la faire glisser recuirait tout à chaque image */
    if(v>=1&&!split&&i>1&&i<7)o.sj=1;   /* dans la masse : la jambe du fond est cachée par les ronces, elle n'est pas tracée */
    c.save();c.translate(p.x,p.y);c.scale(p.s,p.s);const Q=EGR.egare(o);HZ=0;
    /* la racine qui le tient : deux tours à la ceinture */
    if(prise>.02){const D=EGR.N9[E.k],W=30.5*D.w,an=Q.an;c.save();if(E.m)c.scale(-1,1);c.rotate(an);c.translate(-25*D.w,2);c.lineCap='round';for(const [y,w,z]of[[-3,6.2,0],[4,5,.25]]){const g=sm((prise-z)/.75),a0=.05,a1=.05+g*3.05;if(g<=0)continue;for(const [col,lw,dy]of[['#17110c',w+2.4,1],['#4a3722',w,0],['#8d7248',w*.3,-w*.24]]){c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.ellipse(1.5*D.w,y+dy-3,W,6,.06,a0,a1);c.stroke()}}c.restore()}
    if(lv>.05&&v>=1){const m=c.getTransform(),b=EGR.ceinture(o),h=Q.hn,d=EGR.dirM(Q.en,Q.hn),P=new DOMPoint((E.m?-1:1)*(h[0]+d[0]*16)-b[0],h[1]+d[1]*16-b[1]).matrixTransform(m);POS[i]=q.B0.inverse().transformPoint({x:P.x,y:P.y});HANDPOS[i]=[POS[i].x,POS[i].y]}
    c.restore()};
  /* les racines : elles courent au sol du bâton vers chacun, les prennent, puis se retirent dans le tronc en les tirant */
  NV.cordes=(fu,t,feetY)=>{const c=X,K=NV.EGK;for(let n=8;n>=0;n--){const i=RG.indexOf(n/8),E=NV.EGT[i],v=avance(fu,i),g=sm((fu-K.prise[0]-K.prise[1]*n)/K.prise[2]);if(g<=0||v>=1)continue;const p=place(i,v),sd=p.x<cx?-1:1,h0=mx(GY+1,Math.min(GY-20,p.y+16),sm(v*1.4)),S=[cx+sd*mx(sd<0?52:20,26,sm(v*2)),h0],e=[p.x-sd*4*p.s,p.y],T=sm(v/.14),L=Math.hypot(e[0]-S[0],e[1]-S[1]);
      const sag=mx(10,2,T),Q=spl([S,[mx(S[0],e[0],.3),mx(S[1],GY+2,1-T)+(1-T)*2-T*sag],[mx(S[0],e[0],.68),mx(mx(S[1],e[1],.68),GY+1,1-T)+Math.sin(t*3+i)*1.5*(1-T)],[mx(S[0],e[0],.93),mx(e[1],GY-6,(1-T)*.6)],e],8);
      if(L<14)continue;rz(c,sub(Q,g),0,0,{w:u=>mx(15,8,u)*(g<1?Math.min(1,(1-u)*6+.1):1),epi:g>=1?0:1,pas:7,le:7,sd:i,sap:.5*(1-v)});
      if(g<1){const z=sub(Q,g).pop();if(z)for(const [dx,s]of[[-7,5],[4,7],[11,4]]){c.fillStyle='#3a2c1a';c.beginPath();c.moveTo(z[0]+dx-s,GY+5);c.lineTo(z[0]+dx,GY+4-s*1.4);c.lineTo(z[0]+dx+s,GY+5);c.fill()}}}}
})();
