/* ---- la salle vue de plus loin (l'entrée du chapitre) : mêmes pièces, même marbre, l'œil recule de TP.CAM.z et descend de TP.CAM.h.
   Devant la margelle, la nef continue de cinq travées jusqu'à la porte ; son sol est plus bas (SB), quatre marches montent à la salle. À CAM = 0, rien de tout cela n'entre dans le cadre du jeu. ---- */
const SB=-150,NM=4,PR_=1600,HT={},neutre=f=>{const C=TP.CAM,s={...C};Object.assign(C,{x:0,h:0,z:0,vx:0,vy:0});try{return f()}finally{Object.assign(C,s)}},
 calque=f=>neutre(()=>{const e=document.createElement('canvas');e.width=2600;e.height=1360;const c=e.getContext('2d');c.setTransform(2,0,0,2,340,140);f(c);return e}),
 porter=(c,e,Z)=>{const C=TP.CAM,k=(F+Z)/(F+Z+C.z),dy=C.h*F/(F+Z+C.z);c.drawImage(e,VX+(-170-VX)*k,VY+(-70-VY)*k+dy,1300*k,680*k)};
/* la face d'un dé : bloc de marbre veiné, panneau creusé, plinthe */
const DEF={},socle=(c,X,Z,v)=>{const e=DEF[v]||(DEF[v]=plat(112,-SB,3,c=>{TP.marbre(c,null,[0,0,112,-SB],50,74,(x,y)=>v+.06-.1*y/-SB,77,{va:.4});for(const [m,q,r] of [[17,v-.24,'temple'],[19,v+.2,'temple'],[21,.6,'orT'],[23.5,v-.1,'temple']]){c.fillStyle=T(r,q);c.fillRect(m,m+4,112-2*m,-SB-2*m-14)}TP.veines(c,[25,30,62,80],4,31,.6);TP.moulure(c,0,112,-SB-16,16,v+.1);TP.moulure(c,0,112,0,9,v+.22)})),a=P(X-56,0,Z),b=P(X+56,SB,Z);c.drawImage(e,a[0],a[1],b[0]-a[0],b[1]-a[1])};
function travees(c,pres){const C=TP.CAM,z=c.getTransform().a,vd=(u,Z)=>.4+.22*cl((Z-(pres?PR_:0)+(pres?1500:0))/1500)+.15*Math.max(0,u*.8+.2)+.06*(1-Math.abs(u)),pr=Z=>F+Z+C.z,bout=pres?0:1;
 const {bg,eg,ed,tr}=HT;pose(c,bg,-172,VX-835*KD(.36),cote(XV,U0),0,HS,z);
 c.save();c.globalCompositeOperation='screen';for(let i=1;i<5;i++){if(pr(ZC[i]+TR/2)<200)continue;const [x,y,s]=P(XV,285,ZC[i]+TR/2);c.save();c.translate(x,y);c.scale(.62,1.25);LB.da.glow(c,0,0,250*s,'255,176,96',.42);c.restore()}c.restore();
 {const E=48,N=44;for(let k=0;k<N;k++)pose(c,tr[k*tr.length/N|0],-172,VX-W*KD(.36),cote(-W-E+E*k/N,U0),0,HS,z);pose(c,eg,-172,VX-W*KD(.366),cote(-W,U0),0,HS,z)}
 pose(c,ed,VX+W*KD(.366),1130,cote(W,U0),0,HS,z);
 for(let i=4;i>0;i--)if(pr(ZC[i])>560)NCH.creuse(c,{mur:'d',plan:W,u:ZC[i]+TR/2,q:112,h0:0,hs:285,ht:432,T:26,v:.38,e:.6,pf:.6,ds:18,us:82,vide:i>1,pd:70,L:[.42,.62,.7]});
 if(pr(ZC[0])>560)NCH.creuse(c,{mur:'g',plan:W,u:ZC[0]+TR/2+30,q:84,h0:62,hs:322,ht:444,T:22,v:.15,e:.88,pf:.8,ds:32,us:26,L:[.36,.42,.82],lueur:.5});
 if(bout){TP.voute(c,pf,ZC[5],ZF_-60,1,18,vd,86)}TP.doubleau(c,pf,ZC[5],34,34,vd);
 for(let i=4;i>=0;i--){if(pr(ZC[i])<90)break;TP.voute(c,pf,ZC[i],ZC[i+1],3,18,vd,80+i);if(i&&pr(ZC[i])>150)TP.doubleau(c,pf,ZC[i],34,34,vd)}
 for(const d of [-1,1])poutre(c,d,z)}
function hall(c){const C=TP.CAM,z=c.getTransform().a;if(!HT.fond){SOLE=SOLE||dallage();HT.bg=basGauche();HT.eg=eleve(true);HT.ed=eleve(false);HT.tr=[0,1,2,3,4,5,6,7,8,9,10].map(k=>tranche(HT.eg,.64-.036*k,.72-.036*k,.5-.036*k,k<5?1:k===5?2:3));
  HT.fond=calque(c=>{pose(c,absideMur(),430,770,rond,0,HA,2);coupole(c);triomphe(c)});HT.autel=calque(c=>{autel(c);cierges(c)});HT.marg=calque(c=>margelle(c,{libre:1}));
  HT.pl=plat(2000,-SB,2,c=>{TP.marbre(c,null,[0,0,2000,-SB],50,110,(x,y)=>.36-.12*y/-SB,91);TP.moulure(c,0,2000,0,9,.66);TP.moulure(c,0,2000,9,5,.62,{r:'orT'});TP.moulure(c,0,2000,-SB-26,26,.3)});
  HT.lo=plat(1500,800,1.3,c=>{c.drawImage(SOLE,150*1.15,(FL-1580)*1.15,1500*1.15,800*1.15,0,0,1500,800);
   /* l'allée d'en bas : de grandes dalles unies, sans incrustation ; le motif, vu si couché, se brouillait */const r=rn(9);for(let y=0;y<800;y+=160){const v=.36+.05*r();c.fillStyle=lg(c,596,y,904,y+160,[[0,T('temple',v-.03)],[.5,T('temple',v+.06)],[1,T('temple',v)]]);c.fillRect(596,y,308,160);TP.veines(c,[600,y+6,300,148],9,y+13,.55);c.fillStyle=T('temple',v+.2,.55);c.fillRect(596,y,308,2.4);c.fillStyle=T('temple',.1,.6);c.fillRect(596,y+157,308,3)}
   c.save();c.globalCompositeOperation='screen';c.fillStyle='rgba(255,196,132,.16)';c.fillRect(596,0,308,800);c.restore()})}
 c.fillStyle=T('temple',.14);c.fillRect(-170,-70,1300,680);
 poseSol(c,SOLE,VY+(OE+C.h)*KD(.3),Math.min(560,P(0,0,ZB_)[1]+1),z);porter(c,HT.fond,ZF_-60);travees(c,0);
 for(let i=5;i>1;i--)for(const d of [-1,1])TP.colonne(c,d*(W-20),ZC[i],36,HV,{v:d<0?.47+.02*i:.6+.012*i});
 porter(c,HT.autel,ZA);for(const [X,Z,h] of LA){const [x,y,s]=P(X,h,Z);TP.coupe(c,x,-70,y,s)}
 const kf=(F+ZF_)/(F+ZF_+C.z),yf=VY+(215-VY)*kf+C.h*F/(F+ZF_+C.z);c.save();c.globalCompositeOperation='screen';let G=c.createRadialGradient(VX,yf,10*kf,VX,yf+25*kf,330*Math.pow(kf,.6));G.addColorStop(0,'rgba(255,206,140,.42)');G.addColorStop(.4,'rgba(255,170,110,.17)');G.addColorStop(1,'rgba(255,150,110,0)');c.fillStyle=G;c.fillRect(-170,-70,1300,680);c.restore();
 porter(c,HT.marg,ZB_);
 /* le sol bas, les marches */const Zs=ZB_-34*NM,s0=P(0,SB,Zs);{const H=OE+C.h-SB,d=1/z,e=HT.lo;for(let y=s0[1];y<612;y+=d){const s=(y+d/2-VY)/H,Z=F*(1/s-1)-C.z,Z2=F*(1/((y+d*1.5-VY)/H)-1)-C.z,n=Math.max(.8,(Z-Z2)*e.q),v=((-(Z-Zs))%800+800)%800;if(F+Z+C.z<20)break;c.drawImage(e,0,Math.max(0,Math.min(e.height-n,v*e.q-n/2)),e.width,n,VX-750*s,y,1500*s,d*1.35)}}
 for(let i=0;i<NM;i++){const h1=-42-i*36,Z0=ZB_-34*i,Za=Z0-34,hb=i===NM-1?SB:h1-36,a=P(-W,h1,Z0),b=P(W,h1,Z0),e=P(W,h1,Za),f=P(-W,h1,Za);if(i<NM-1||h1>SB){poly(c,[a,b,e,f],T('temple',.74-.04*i));const g=P(W,hb,Za);c.fillStyle=lg(c,0,f[1],0,g[1],[[0,T('temple',.42)],[1,T('temple',.22)]]);c.fillRect(f[0],f[1],e[0]-f[0],Math.max(0,g[1]-f[1]));c.fillStyle=T('orT',.7);c.fillRect(f[0],f[1],e[0]-f[0],Math.max(.5,2.2*f[2]));for(let X=-W+50;X<W;X+=100){const q=P(X+(i%2)*50,h1,Za),r=P(X+(i%2)*50,hb,Za);ligne(c,[q,r],T('temple',.12,.7),Math.max(.3,1.4*q[2]))}}}
 for(const d of [-1,1]){const x=P(d*W,0,ZB_)[0];pose(c,HT.pl,d<0?-170:x,d<0?x:1130,cote(d*W,-1939),SB,0,z)}
 for(const d of [-1,1])TP.colonne(c,d*(W-20),ZC[1],36,HV,{v:d<0?.46:.6,nu:1});
 /* les cinq travées de devant : les mêmes pièces, une période plus près */if(C.z>20){C.z-=PR_;try{const p=new Path2D(),q=P(-W,0,ZC[5]+30),r=P(W,0,ZC[5]+30);travees(c,1);for(let i=5;i>=0;i--)if(F+ZC[i]+C.z>220)for(const d of [-1,1]){TP.coffre(c,d*(W-20)-56,d*(W-20)+56,SB,0,ZC[i]-56,ZC[i]+56,d<0?.4:.56);socle(c,d*(W-20),ZC[i]-56,d<0?.4:.56);TP.moulure(c,P(d*(W-20)-56,0,ZC[i]-56)[0],P(d*(W-20)+56,0,ZC[i]-56)[0],P(0,-6,ZC[i]-56)[1],Math.max(.6,5*P(0,0,ZC[i]-56)[2]),.62,{r:'orT'});TP.colonne(c,d*(W-20),ZC[i],36,HV,{v:d<0?.46:.6,nu:1})}}finally{C.z+=PR_}}
 c.save();c.globalCompositeOperation='soft-light';G=c.createRadialGradient(VX,230,20,VX,250,640);G.addColorStop(0,'rgba(255,214,140,.85)');G.addColorStop(.5,'rgba(255,196,130,.5)');G.addColorStop(1,'rgba(255,180,130,.12)');c.fillStyle=G;c.fillRect(-170,-70,1300,680);c.restore();
 c.save();c.globalCompositeOperation='multiply';G=c.createRadialGradient(580,270,240,540,270,760);G.addColorStop(0,'rgba(255,255,255,1)');G.addColorStop(1,'rgba(140,122,176,1)');c.fillStyle=G;c.fillRect(-170,-70,1300,680);c.restore()}
