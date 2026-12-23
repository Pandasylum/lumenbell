/* Gestes de combat de la Sans-Fond : le corps arme, pousse et encaisse. Tout part des menaces (instants, points d'impact, vol des pièces : ceux du jeu).
   F(t) donne la posture à un instant ; les bras et la jupe prennent la même posture un peu plus tard (F(t-.13)) : ils traînent derrière le corps. */
const MG=(()=>{const{PI,cl,lp}=NV,S01=(t,a,d)=>cl((t-a)/d),sm=k=>k*k*(3-2*k),out=k=>1-(1-k)**3,dur=k=>k*k*k;
  /* clés : [temps, valeur, allure] ; rien = douce, 1 = départ sec, 2 = de plus en plus vite */
  const cle=(t,l)=>{if(t<=l[0][0])return l[0][1];for(let i=1;i<l.length;i++)if(t<=l[i][0]){const k=cl((t-l[i-1][0])/Math.max(.001,l[i][0]-l[i-1][0])),a=l[i][2];return l[i-1][1]+(l[i][1]-l[i-1][1])*(a===1?out(k):a===2?dur(k):sm(k))}return l[l.length-1][1]};
  /* les menaces déjà vues restent en mémoire le temps que le corps revienne au repos */
  let VU=new Map();const lis=()=>{for(const h of S.threats)if(h.t0<=gt+.5)VU.set(h,h);for(const h of VU.keys())if(gt>finit(h)+1.6||gt<h.t0-1)VU.delete(h)},finit=h=>Math.max(h.ti||0,h.tb||0,(h.ts||0)+(h.D||0),h.ta||0);
  /* dx, dy : place (px) ; pen : penche (haut du dôme) ; et : s'étire (+) ou se tasse (-) ; ev : la jupe s'ouvre ; rot : roulis ; o : gueule ; clos : gueule serrée */
  const N0=()=>({sl:0,gr:0,dx:0,dy:0,pen:0,et:0,ev:0,rot:0,o:0,clos:0}),aj=(P,V,k=1)=>{for(const n in V)P[n]+=V[n]*k};
  const pousse=(t,a,z,A,B,ap=.55)=>{/* arme de a à z, part à z d'un coup sec, revient */const l=(x,y)=>[[a,0],[z-.04,x],[z+.10,y,1],[z+.10+ap*.45,-y*.22],[z+.10+ap,0]],P={};for(const n in N0())P[n]=cle(t,l(A[n]||0,B[n]||0));return P};
  const F=t=>{const P=N0();for(const h of VU.values()){
      if(h.k==='ring')aj(P,pousse(t,h.t0,h.tl,{dx:9,dy:-3,pen:.07,et:.05,ev:-.10,clos:.3},{dx:-20,dy:5,pen:-.13,et:-.07,ev:.14,rot:-.03},.42),.85);
      else if(h.k==='moon'){const a=h.t0,s=h.ts,m=h.ta,e=h.ts+h.D,an=[...VU.values()].find(x=>x.k==='anch'&&Math.abs(x.t0-e)<1e-3),z=an?an.ti:e+1.2,v=(b,c,d,f,g,r)=>cle(t,[[a,0],[s-.05,b],[m-.42,b*1.12],[m,c,2],[m+.36,d,1],[z-.62,f],[z-.26,f*1.08],[z,g,2],[z+.16,g*1.15,1],[z+.62,r],[z+1.25,0]]);
        /* elle se vrille en arrière, tout le corps part avec l'ancre, remonte par-dessus, puis s'abat */
        aj(P,{dx:v(30,-38,-26,16,-34,4),dy:v(-4,16,6,-22,24,-5),pen:v(.17,-.21,-.14,.14,-.20,.04),et:v(-.05,.05,.02,.12,-.09,.03),ev:v(-.10,.18,.08,-.16,.20,-.04),rot:v(.07,-.10,-.05,.05,-.12,.02),clos:v(.35,0,0,.45,0,0),o:v(-.1,.25,.1,-.1,.3,0)})}
      else if(h.k==='trap'){const n=h.blows||1;aj(P,{dx:cle(t,[[h.t0,0],[h.t0+.25,12],[h.tl,-14],[h.tb+.2,-14],[h.tb+.9,0]]),pen:cle(t,[[h.t0,0],[h.t0+.25,.09],[h.tl,-.11],[h.tb+.2,-.11],[h.tb+.9,0]]),dy:cle(t,[[h.t0,0],[h.tl,-6],[h.tb+.2,-6],[h.tb+.9,0]])});
        for(let i=0;i<n;i++){const z=h.ta+i*(h.step||0),A=i?.13:.36;aj(P,pousse(t,z-A,z,{dx:10*(i?.5:1),dy:-8,pen:.07,et:.09,ev:-.13},{dx:-13,dy:9,pen:-.09,et:-.11,ev:.20,o:.12},.34))}}
      else if(h.k==='burst'){const z=h.ta,k=sm(S01(t,h.t0+.1,Math.max(.1,z-h.t0-.25))),q=t<z?k:0;aj(P,{dy:cle(t,[[h.t0,0],[z-.1,12],[z+.12,-26,1],[z+.6,8],[z+1.1,0]]),et:cle(t,[[h.t0,0],[z-.1,-.10],[z+.1,.10,1],[z+.5,-.05],[z+1,0]]),ev:cle(t,[[h.t0,0],[z-.1,-.24],[z+.1,.40,1],[z+.55,-.08],[z+1.1,0]]),pen:cle(t,[[h.t0,0],[z-.1,.05],[z+.1,-.08,1],[z+.7,0]])});P.dx+=q*q*2.4*Math.sin(t*46)}   // elle se ramasse sur la lueur, tremble, s'ouvre d'un coup
      else if(h.k==='lbeam'){const s=h.ts,e=s+h.D,d=h.side?1:-1;aj(P,{dx:cle(t,[[h.t0,0],[s-.05,11*d],[e,-20,0],[e+.12,-24,1],[e+.6,0]]),pen:cle(t,[[h.t0,0],[s-.05,.10*d],[e,-.15],[e+.12,-.18,1],[e+.6,0]]),et:cle(t,[[h.t0,0],[s,.05],[s+.12,-.05,1],[e,0]]),ev:cle(t,[[h.t0,0],[s-.05,-.08],[s+.12,.12,1],[e,.05],[e+.5,0]]),rot:cle(t,[[h.t0,0],[s-.05,.03*d],[e,-.05],[e+.6,0]])})}
      else if(h.k==='reform'){const s=h.ts,e=s+h.D;aj(P,{dy:cle(t,[[h.t0,0],[h.tr-.12,-12],[h.tr+.06,10,1],[s-.1,4],[s+.1,-5,1],[e,-3],[e+.4,0]]),et:cle(t,[[h.t0,0],[h.tr-.12,.10],[h.tr+.06,-.12,1],[s,-.02],[e+.3,0]]),ev:cle(t,[[h.t0,0],[h.tr-.12,.16],[h.tr+.06,-.16,1],[s+.1,.08],[e,.04],[e+.4,0]]),pen:cle(t,[[s-.35,0],[s-.05,-.05],[s+.1,.14,1],[e,.08],[e+.4,0]]),dx:cle(t,[[s-.35,0],[s-.05,-6],[s+.1,16,1],[e,9],[e+.4,0]])})}   // elle claque les pièces autour d'elle, le faisceau la repousse
      else if(h.k==='disp')aj(P,pousse(t,h.ti-.34,h.ti,{dy:7,et:-.09,ev:-.16,clos:.5},{dy:-12,et:.08,ev:.28,pen:-.10,dx:-10},.6));
      /* rage 1, le Gouffre : le manteau se distend autour de la gueule, claque, puis chaque cloche remonte et part d'un coup de tout le corps */
      else if(h.k==='gulf'){const a=h.t0,o=a+(h.ta-a)*.69,z=h.tb,v=(b,c,d,e,f)=>cle(t,[[a,0],[a+.22,b],[o,c],[z-.06,d],[z+.07,lp(d,e,.42)],[z+.17,e,1],[z+.36,f],[z+.66,0]]);aj(P,{gr:v(-.13,.60,.68,-.16,.05),et:v(-.07,.05,.07,-.13,.04),ev:v(-.18,.22,.30,-.22,.06),pen:v(.08,-.04,-.10,.09,-.03),dx:v(8,-4,-12,12,-4),clos:v(.5,0,0,.8,.3)});const q=S01(t,o,.3)*(1-S01(t,z-.05,.06));P.dx+=q*2*Math.sin(t*31);P.et+=q*.012*Math.sin(t*23)}
      else if(h.k==='spit'){const g=h.big?1.3:.9;aj(P,pousse(t,h.t0,h.tl,{dx:13,dy:7,pen:.12,et:-.05,ev:-.17},{dx:-27,dy:5,pen:-.17,et:.05,ev:.24,rot:-.04},.55),g);P.gr+=g*cle(t,[[h.t0,0],[h.tl-.06,.13],[h.tl+.07,-.09,1],[h.tl+.45,0]])}
      else if(h.k==='sbl'&&h.ronde)aj(P,pousse(t,h.tl-.26,h.tl+.04,{dx:10,dy:-4,pen:.09,et:.04,ev:-.09},{dx:-18,dy:5,pen:-.13,et:-.05,ev:.15,rot:-.03},.36),.9);
      else if(h.k==='wheel'){const z=h.t0+.56*(h.ta-h.t0);aj(P,pousse(t,h.t0-.05,z,{dx:18,dy:-8,pen:.17,et:.07,ev:-.22,clos:.4},{dx:-36,dy:9,pen:-.20,et:-.05,ev:.30,rot:-.06,o:.2},.8))}
      /* Glas : elle se soulève et s'abat sur sa cloche ; à la fin elle se ramasse dessus et tremble */
      else if(h.k==='sbl'&&h.knell)aj(P,pousse(t,h.t0-.40,h.tl-.02,{sl:-24,et:.11,ev:-.18,clos:.4},{sl:44,et:-.14,ev:.30,o:.15},.55));
      else if(h.k==='implode'){const q=S01(t,h.t0+.2,Math.max(.2,h.tb-h.t0-.3))*(1-S01(t,h.tb,.05));aj(P,{dy:14*q,ev:-.24*q,et:-.06*q});P.dx+=q*q*2.6*Math.sin(t*47)}
      else if(h.k==='bolt')aj(P,pousse(t,h.t0,h.ti-.15,{dx:8,pen:.09,et:.05,ev:-.1,clos:.4},{dx:16,pen:.16,et:-.07,ev:.14},.5));
    }
    const l=(v,m)=>m*Math.tanh(v/m);P.gr=Math.max(-.2,Math.min(.75,P.gr));P.dx=l(P.dx,52);P.dy=l(P.dy,30)+P.sl;P.pen=l(P.pen,.27);P.et=l(P.et,.16);P.ev=l(P.ev,.42);P.rot=l(P.rot,.13);return P};
  const med=m=>{NV.G2=null;BO[0]=BO[1]=0;if(!on())return;lis();const cu=gt-S.bossFlash,k=cu>=0&&cu<1.3?S01(cu,.5,.8):1,P=F(gt),R=F(gt-.13);
    BO[0]=(P.dx+.48*P.pen*m.r)*k;BO[1]=P.dy*k;m.y+=.34*m.r*P.gr*k;m.r*=1+P.gr*k;m.x+=P.dx*k;m.y+=P.dy*k;PO.x=m.x;PO.y=m.y;PO.r=m.r;m.rot=(m.rot||0)+P.rot*k;m.o=Math.max(.2,Math.min(1.1,m.o+P.o*k));if(P.clos>0)m.clos=Math.max(m.clos||0,Math.min(.8,P.clos)*k);
    NV.G2={pen:P.pen*k,et:P.et*k,ev:R.ev*k,/* retard des bras : ils filent à l'opposé du geste, puis rattrapent */tr:Math.max(-.7,Math.min(.7,(P.dx-R.dx)*.030+(P.pen-R.pen)*-1.2))*k,ou:R.ev*k*1.5,mo:(P.dy-R.dy)*.02*k}};
  /* coups de cloche : chaque cloche recule, plonge vers lui à l'instant du coup, revient */
  const coup=(t,h)=>on()?cle(t,[[h-.42,0],[h-.13,-.45],[h,1,2],[h+.07,.9],[h+.4,0]]):0;
  /* le bras de l'ancre sort du côté où elle se trouve : sa racine glisse sous la jupe quand l'ancre passe */
  const cote=x=>on()&&SF.M?-.62+.38*Math.tanh((x-SF.M.x)/110):null;
  /* la gueule suit le corps ; ouv → le bord n'apparaît plus en transparence */
  const PO={x:0,y:0,r:80},BO=[0,0],bou=(x,y)=>on()?[x+BO[0],y+BO[1]]:[x,y];
  /* la ronde : chaque cloche est au bout d'un bras ; celles de derrière passent derrière elle, le bras lance et reprend */
  let RO=null;const prep=(D,T,n,al,RD,wk)=>{RO=on()?{D,T,n,al,RD,wk,g:gt}:null};
  const ronde=(c,av)=>{if(!RO||RO.g!==gt)return;const{D,T,n,al,RD,wk}=RO,v=1+2*wk,M=SF.M||{x:D.MED.x,y:D.MED.y,r:80},RB=BEACON_FX.rain.back,L=[];if(al<=0)return;
    for(let i=0;i<n;i++){const h=D.rondePos(i,n,T,v);let b=h,vole=0,sonne=0;for(const th of RD)if(th.ri===i){const ret=th.done?th.okT:null;if(gt>=th.tl&&(ret==null||gt<ret+RB)){vole=1;const I=D.IMP,k=ret==null?D.eio(S01(gt,th.tl,th.ti-th.tl)):1-D.eio(S01(gt,ret,RB));b=[lp(h[0],I.x+20,k),lp(h[1],I.y-20,k)-Math.sin(PI*k)*(ret==null?50:70)]}else if(gt>th.tl-.45&&gt<th.tl)sonne=S01(gt,th.tl-.45,.45)}
      if((vole||sonne>0||h[2]>=0)!==av)continue;const dx=b[0]-h[0],dy=b[1]-h[1],d=Math.hypot(dx,dy),q=d>1?Math.min(1,92/d)*(d>92?1/(1+(d-92)/260):1):0,e=sm(cl(al*1.5)),rx=M.x+Math.sign(h[0]-M.x)*22,ry=M.y+20,x=h[0]+dx*q,y=h[1]-17+dy*q;L.push({i,h,vole,sonne,e,rx,ry,x:lp(rx,x,e),y:lp(ry+30,y,e)})}
    for(const o of L)if(!o.vole&&!(o.sonne>0)){D.gl(c,o.h[0],o.h[1],40,'200,250,255',.35*al);D.bronze(c,o.h[0],o.h[1],1.05+.15*o.h[2],Math.sin(T*6+o.i)*.25,al)}
    for(const o of L)if(o.e>.12){const g=o.x<M.x?-1:1,b=1.05+.15*o.h[2];NV.tent(c,[[o.rx,o.ry],[lp(o.rx,o.x,.55),Math.max(o.ry,o.y)+58],[o.x+g*46,o.y-34*b],[o.x-g*5,o.y-5*b]],15,1,0,.36)}};
  /* Glas : deux bras tiennent la cloche par les épaules, ils se tendent quand elle se soulève */
  const tient=(c,BX,BY,rock,f)=>{if(!on()||f<.55)return;const M=PO,k=sm(S01(f,.55,.45)),lv=M.y+.47*M.r;c.save();c.beginPath();c.rect(M.x-300,lv,600,400);c.clip();for(const g of[-1,1]){const x=BX+g*lp(80,20,k)+rock*5,y=lp(M.y+80,BY-46+g*rock*3,k),q=NV.courbe([[M.x+g*24,lv-12],[M.x+g*74,lv+26],[BX+g*78,y+26],[x-g*8,y+6]],24,3,7,gt*4);NV.tentacule(c,q,24,15,4,{v:g,pw:1.1})}c.restore()};
  const on=()=>X.on&&S.phase===3&&S.form===2,X={on:false,neuf(){VU=new Map();NV.G2=null},med,coup,cote,bou,prep,ronde,tient,F,actif:on};return X})();
const G_SF=MG;
