/* ===== retours de Kevin (21 déc., 23 h 45) : sillon qui retourne le dallage, contres du marteau et de la boule sans arrêt entre les images clés, réception amortie du Veilleur ===== */
const RET=(()=>{
  const cl=k3cl,ez=k3ez,rnd=k3rnd;
  /* --- images clés coulées : la vitesse passe d'une clé à l'autre (tangentes monotones), rien ne dépasse, rien ne s'arrête au milieu d'un geste --- */
  function coule(t,K){const n=K.length;if(t<=K[0][0])return {...K[0][1]};if(t>=K[n-1][0])return {...K[n-1][1]};let i=1;while(t>K[i][0])i++;
    const h=K[i][0]-K[i-1][0],u=(t-K[i-1][0])/h,u2=u*u,u3=u2*u,A=K[i-1][1],B=K[i][1],Z=i>1?K[i-2][1]:null,C=i<n-1?K[i+1][1]:null,h0=i>1?K[i-1][0]-K[i-2][0]:1,h1=i<n-1?K[i+1][0]-K[i][0]:1;
    const pte=(a,b)=>a*b<=0?0:2*a*b/(a+b),val=(z,a,b,c)=>{const d=(b-a)/h,m0=z==null?0:pte((a-z)/h0,d),m1=c==null?0:pte(d,(c-b)/h1);return(2*u3-3*u2+1)*a+(u3-2*u2+u)*h*m0+(3*u2-2*u3)*b+(u3-u2)*h*m1};
    const o={};for(const k in A){const a=A[k],b=B[k];o[k]=Array.isArray(a)?a.map((v,j)=>val(Z&&Z[k][j],v,b[j],C&&C[k][j])):typeof a==='number'?val(Z&&Z[k],a,b,C&&C[k]):u<.5?a:b}return o}
  /* --- contre des marteaux : il ré-arme en pesant sur ses jambes, abat, le rayon prend la masse au vol ; elle l'emporte en arrière, il recule d'un pas, plie sous le poids, puis range --- */
  const MA={...K3_ARME,a:57,lean:.3,dx:12,drop:7,plie:.22,tete:-.08},MB={...K3_ARME,a:62,P:[2,-290],lean:.35,dx:18,drop:12,plie:.34,tete:-.12},
    MI=k3mix(K3_ARME,K3_FRAPPE,.55),MR={...K3_ARME,a:5,P:[4,-280],lean:.2,dx:40,drop:4,tete:.28,plie:.1,nx:12,nl:16,jaw:10},
    ME={...K3_ARME,a:52,P:[24,-290],lean:.4,dx:62,drop:12,tete:.3,plie:.35,nx:24,dN:-20,jaw:12},MP={...K3_ARME,a:40,P:[16,-274],lean:.22,dx:46,drop:26,tete:-.1,plie:.75,nx:24,dN:-26,jaw:5},
    MS={...K3_SAISIE,lean:.13,drop:8,plie:.25,dx:22,nx:16,nl:5};
  function cnMarteau(u,T){const o=coule(u,[[0,K3_ARME],[.26,MA],[T-.24,MB],[T-.09,k3mix(MB,MI,.4)],[T,MI],[T+.1,MR],[T+.32,ME],[T+.62,MP],[T+.96,MS],[T+1.3,K3_DOS]]);
    const s=u-T;if(s>0){const h=Math.exp(-s*4.2)*Math.sin(Math.min(1,s/.07)*1.5708);o.flash=s<.07?.45:0;o.fissure=Math.max(o.fissure||0,COLFX.choc(s,0,1.1,.35));o.a+=6*Math.exp(-s*3.4)*Math.sin(s*15);o.tete+=.12*h;o.lean+=.05*h}
    return o}
  /* --- contre de la boule : la chaîne se tend et le tire, il résiste, la boule lui revient en plein torse ; il se plie dessus, recule, la boule glisse, tombe, rebondit, il la raccroche --- */
  const BD={...K3_DOS,s:0},B0={...K3_BSOL},B1={...BD,lean:-.2,off:[-92,16],nn:[-10,8],tete:-.14,plie:.2,dx:-10,drop:4},B2={...BD,lean:-.05,off:[-104,-6],nn:[14,-14],tete:.02,plie:.45,dx:2,drop:12,jaw:6},
    B3={...BD,lean:.18,off:[-96,14],nn:[30,-34],tete:.2,plie:.35,dx:20,drop:8,jaw:13,nl:12,nx:8},B4={...BD,lean:.4,off:[-78,44],nn:[38,-46],tete:.36,plie:.4,dx:56,drop:10,jaw:15,nx:28},
    B5={...BD,lean:.12,off:[-34,78],nn:[-8,6],tete:-.12,plie:.8,dx:50,drop:26,jaw:9,nx:28},B6={...BD,lean:-.14,off:[-46,90],nn:[-6,10],tete:-.16,plie:.5,dx:28,drop:16,jaw:3,nx:18},B7={...BD,lean:-.02,off:[-30,60],plie:.18,dx:10,drop:5,nx:6,nl:6};
  function cnBoule(u,T){const c0=T-CN3.boule,o=coule(u,[[0,B0],[.24,B1],[c0+.06,B2],[T,B3],[T+.17,B4],[T+.5,B5],[T+.92,B6],[T+1.24,B7],[T+1.55,K3_DOS]]),s=u-T,L=o.lean;
    if(s<0){if(u<c0){const q=coule(u,[[0,{x:-150,y:-40}],[.2,{x:-186,y:-96}],[c0,{x:-216,y:-184}]]);o.tx=q.x;o.ty=q.y}else{const w=Math.pow(cl((u-c0)/(T-c0)),2.1);o.tx=k3l(-216,-40,w);o.ty=-184+9*w-26*Math.sin(w*Math.PI)}o.s=0}
    else{const cx=-36+L*46,g=s-.2,TF=.4,TB=.3;if(g<0){o.tx=cx;o.ty=-172+8*s}else if(g<TF){const v=g/TF;o.tx=k3l(-20,-92,v);o.ty=k3l(-170,-32,v*v)}else if(g<TF+TB){const v=(g-TF)/TB;o.tx=k3l(-92,-106,v);o.ty=-32-30*4*v*(1-v)}else{o.tx=-106;o.ty=-32}
      const m=ez((s-1.02)/.46);o.s=m;o.flash=s<.07?.45:0;o.fissure=Math.max(o.fissure||0,COLFX.choc(s,0,1.1,.5))}
    return o}
  /* --- sillon : une étrave de dalles court sous le pavage, les soulève l'une après l'autre et les rabat de chaque côté, terre et braise à nu ---
     chaque dalle part à l'instant où la tête passe, puis vit sa vie : bascule, rebond, repos ; à la fin elles se recouchent */
  const SL=new Map(),PAS=25;
  const lev=s=>s<=0?0:1-Math.exp(-s*11)*Math.cos(s*19);
  /* un pavé du sommet soulevé : la pierre commune, en volume, taillée une fois (douze tirages) ; son dessous, ouvert sur la braise, est rougi. Il sort du sol, sa base reste prise dedans, son ombre dessous */
  const PV=[],pave=(n,dev)=>{const i=n+(dev?12:0);return PV[i]||(PV[i]=LB.cacheLayer(76,72,g=>{const q=LB.da.rn(n*53+9),s=n%2?1:-1,o=FXN.PT.nuit;LB.pierre.morceau(g,q,38,62,n%3===2?LB.pierre.moellon(q,14,10):LB.pierre.plaque(q,17,11),6.5+2.5*q(),[(q()-.5)*.9,.34+.4*q(),s*(.42+.42*q())],s,o,0,dev?0:.45);
    g.globalCompositeOperation='source-atop';const G=g.createLinearGradient(0,26,0,63);G.addColorStop(0,'rgba(255,110,40,0)');G.addColorStop(.5,'rgba(226,84,30,'+(dev?.3:.12)+')');G.addColorStop(1,'rgba(255,150,60,'+(dev?.85:.5)+')');g.fillStyle=G;g.fillRect(0,0,76,72)},{k:2.5}))};
  function ombre(c,x,y,r,a){c.fillStyle='rgba(8,5,26,'+a+')';c.beginPath();c.ellipse(x+r*.12,y+1,r,r*.2,0,0,6.283);c.fill()}
  function dalle(c,x,y,w,h,k,sens,q,dev){if(k<.02)return;   /* k : redressement 0 à 1 ; dev : rangée de devant */
    const z=Math.max(.42,Math.min(1.15,w/30*.6+h/36*.45)),n=((Math.floor(q*97)%6)*2+(sens>0?1:0))%12;ombre(c,x,y+2,19*z,.5*Math.min(1,k*2));
    c.save();c.beginPath();c.rect(x-60,y-120,120,122+2*z);c.clip();c.translate(x,y+(1-Math.min(1.12,k))*30*z+3*z);c.rotate((1-k)*.22*sens);c.scale(z,z);c.drawImage(pave(n,dev),-38,-62,76,72);c.restore()}
  /* moellons retournés : la même pierre, en petit */
  function terre(c,x,y,w,h){if(w<2)return;const i=Math.abs(Math.round(x*7));ombre(c,x,y+1,w*.95,.42);LB.pierre.vole(c,i,x,y-h*.42,(i%7-3)*.09,Math.min(14,w*.8),FXN.PT.nuit)}
  function sillon(c,x0,x1,u,al){if(u<=0||al<=0)return;const t=R?R.time:0,cle=Math.round(x1);let m=SL.get(cle);
    if(!m||t-m.der>.4||t<m.der||u<m.av-.35){m={x0,x1,p:[],av:0,der:t};SL.set(cle,m);if(SL.size>6)SL.delete(SL.keys().next().value)}
    m.der=t;m.av=u;x0=m.x0;const L=Math.abs(x1-x0),sg=x1<x0?-1:1,N=Math.max(3,Math.round(L/PAS)),f=reduce?1:0,Y=DECK+9,v=cl(u),nb=Math.min(N,Math.floor(v*N+.001));
    for(let i=m.p.length;i<=nb;i++)m.p.push(t);
    const X=i=>x0+sg*(i+.35)*L/N,age=i=>i<m.p.length?(f?1:t-m.p[i]):-1,r=rnd(61),H=[];for(let i=0;i<=N;i++)H.push([r(),r(),r(),r()]);
    const co=ez(al),tete=k3l(x0,x1,v);
    /* rangée du fond : le dessus des dalles, relevé */
    for(let i=0;i<=nb&&i<N;i++){const s=age(i);if(s<0)continue;const h=H[i],pose=1-(.3+.3*h[1])*ez((s-.12)/.45);if(h[2]<.24){const k=lev(s)*co,z=6+7*h[0];terre(c,X(i),Y-4,z*1.7*k,z*k);continue}dalle(c,X(i)+(h[0]-.5)*15,Y-5+h[1]*3,PAS*(.55+h[1]*.75),10+h[2]*h[2]*36,lev(s)*co*pose,-sg,h[3],0)}
    for(let i=0;i<=nb&&i<N;i++){const s=age(i);if(s<0)continue;const g=H[(i+3)%N],k=lev(s)*co;terre(c,X(i)+(g[1]-.5)*20,Y-1,(9+9*g[0])*k,(4+7*g[2])*k)}
    /* tranchée : lèvres déchirées, terre noire, braise qui court au fond et refroidit derrière la tête */
    /* elle cherche son chemin d'un joint à l'autre, jamais droite */const yc=i=>{const g=H[Math.min(N,i)];const v=Math.floor(i/2);return Y+(H[Math.min(N,v*2)][3]-.5)*9+(i%2?(g[1]-.5)*8:0)};
    const bande=(k,col,dy,chaud)=>{const P=[],Q_=[];for(let i=0;i<=nb;i++){const z=i>=nb?tete:X(i)-sg*PAS*.35,e=Math.min(1,(i+.4)/1.6)*Math.min(1,(nb-i+.35)/1.4),g=H[Math.min(N,i)],y0=yc(i),w=(9+5*g[0])*(.3+1.15*g[2]*g[2]+.25*g[3])*k*e*co*(chaud?.5+.5*(1-ez((age(i)-.1)/.7)):1);P.push([z+(g[1]-.5)*7,y0+dy-w*.62-(i%2?1.5:0)*k]);Q_.push([z+(g[2]-.5)*7,y0+dy+w*.8+(i%2?0:2)*k])}if(P.length>1)k3poly(c,[...P,...Q_.reverse()],col)};
    {/* la tranchée : une vraie fente du dallage, sa paroi de pierre au fond */const P=[];for(let i=0;i<=nb;i++)P.push([i>=nb?tete:X(i)-sg*PAS*.35,yc(i)]);if(P.length>1)LB.fx.fente(c,P,(i)=>(8+4*H[Math.min(N,i)][0])*co*Math.min(1,(i+.5)/1.8)*Math.min(1,(nb-i+.4)/1.6),['#2a0c14','#251c3c','rgba(214,212,250,.34)'],61,.8)}bande(.6,'#c2431c',1,1);bande(.34,'#ff9a35',1.2,1);bande(.14,'#ffe08a',1.2,1);
    /* langues de feu qui s'échappent là où la terre vient de s'ouvrir */
    for(let i=Math.max(0,nb-6);i<=nb&&i<N;i++){const s=age(i);if(s<0||s>.5)continue;const k=Math.sin(Math.PI*cl(s/.5));FXN.flamme(c,X(i)+(H[i][1]-.5)*10,Y+3,6+4*H[i][2],(26+30*H[i][0])*k*co,-sg*12,t*16+i*1.7)}
    /* rangée de devant : le dessous des dalles, terre rougie par la braise */
    for(let i=0;i<=nb&&i<N;i++){const s=age(i)-.03;if(s<0)continue;const h=H[(i+5)%N],k=lev(s)*co;if(h[3]<.36){terre(c,X(i)+PAS*.3*sg,Y+14+h[2]*4,(8+8*h[0])*k,(5+5*h[1])*k);continue}dalle(c,X(i)+(h[1]-.5)*16+PAS*.4*sg,Y+12+h[2]*6,PAS*(.55+h[0]*.75),7+h[3]*15,k*(1-.35*ez((s-.1)/.45)),sg,h[2],1)}
    /* étrave : le sol gonfle devant la tête, mottes et poussière projetées */
    if(u<1.08&&!f){const b=.85+.15*Math.sin(t*40);[[-34,.45,1],[-14,.8,2],[8,1,3],[26,.55,4]].forEach(([dx,k,j])=>FXN.pierre(c,tete-sg*2+dx*sg*.8,Y-4-15*k*b,(8+9*k),.4*j+t*3*sg,'nuit',.7,j))}
    if(!f)for(let i=0;i<=nb&&i<N;i++){const s=age(i);if(s<0||s>.75)continue;for(let j=0;j<3;j++){const g=H[(i*3+j*2)%N],vx=(g[0]-.35)*150*sg+(j-1)*40,vy=-(150+190*g[1]),y=Y-6+vy*s+520*s*s;if(y>Y+8)continue;const z=(2.6+4.6*g[2])*(1-.3*s),a=g[3]*6+s*(8+6*g[0]),x=X(i)+vx*s;if(j===1)LB.matiere.flammeche(c,x,y,Math.atan2(vy+1040*s,vx),z*1.5,i,t);else LB.pierre.vole(c,i*3+j,x,y,a,z*1.1,FXN.PT.nuit)}
      if(i%2===0&&s<.7){const k=s/.7;FXN.vol(X(i)+(H[i][0]-.5)*18-sg*16*k,Y-6-34*Math.sqrt(k),(6+13*Math.sqrt(k))*(k<.3?k/.3:1-(k-.3)/.7*.85))}}
    FXN.volutes(c,'#4d4570','#756fa0',.78*co)}
  /* sous le Veilleur : la terre gonfle, les dalles se soulèvent, la braise passe entre elles juste avant le jet */
  function bosse(c,x,u,t){if(u<=0)return;u=cl(u);const k=ez(u),Y=DECK+8,tr=reduce?0:Math.sin(t*46)*1.6*u;
    /* le sol se fend en étoile autour du point qui gonfle, la braise au fond */
    ombre(c,x,Y+4,86*k,.4);const F=u>.7?['#ffd27a','#d4561c','rgba(255,222,160,.9)']:['#e8722a','#6a2030','rgba(255,196,150,.6)'];[[-1,.12,74],[1,.1,76],[-1,-.5,50],[1,-.42,48],[-1,.62,52],[1,.6,50]].forEach(([s,b,l],i)=>LB.fx.fente(c,[0,.22,.45,.7,1].map((v,j)=>[x+s*l*v*k,Y+4+b*20*v*k+(rnd(i*9+j)()-.5)*4*v]),(_,v)=>(i<2?7.5:4.6)*k*Math.pow(1-v,.8)+.3,F,i+3,.6));
    LB.matiere.lueur(c,x,Y+2,46*k,'255,150,60',.55*u);
    [[-52,.2],[-26,.7],[2,.45],[28,.9],[52,.3]].forEach(([d,q],i)=>dalle(c,x+d*(.7+.45*k),Y-3+tr*(i%2?1:-1),30,(12+22*q)*(1+.25*u),k*(.5+.5*u),d<0?-1:1,q,0));
    [[-40,.6],[-8,.2],[24,.8],[48,.4]].forEach(([d,q],i)=>dalle(c,x+d*(.75+.4*k),Y+14+tr*(i%2?-1:1),28,8+13*q,k*(.5+.5*u),d<0?-1:1,q,1));
    for(let i=0;i<5;i++)FXN.flamme(c,x+(i-2)*20*k,Y+4,6,(16+34*u*(i%2?.7:1))*k,(i-2)*4,t*15+i*1.8)}
  function ondeSol(c,bx,v,x1,u,fade,seed){sillon(c,bx,x1,u,fade);
    k3contact(c,[bx,DECK-12],v,120,seed,['#ff9a35','#ffe08a','#fff6d8']);k3pas(c,bx+30,v,1.7,seed+1)}
  /* --- entrée de la phase II : il tombe pieds en avant, la cape le freine, les genoux prennent le choc, il se redresse, la cape retombe après lui --- */
  const ENT={dep:.12,sol:1.8,plie:.15,leve:.72};
  function entree(h,opt,t){const u=cl((t-ENT.dep)/(ENT.sol-ENT.dep)),f=1-u,s=t-ENT.sol,air=s<0?1:0,ps=Math.sin(t*.9),r=Math.sin(t*2.9);
    h.x=QH[0]-60*f*f;h.y=QH[1]-620*(.5*f*f+.5*f);
    const cr=s<0?-.35*ez((u-.72)/.28)*0:s<ENT.plie?Math.sin(s/ENT.plie*1.5708):1-ez((s-ENT.plie)/ENT.leve),reb=s>ENT.plie?Math.sin(cl((s-ENT.plie-.42)/.42)*Math.PI)*.022:0,
      ten=s<0?ez((u-.7)/.3):0,vol=s<0?1:Math.exp(-s*3.4)*Math.cos(Math.min(1.5708,s*2.2));
    opt.anim={iy:1-.012*(1-ps*ps)+.004*r-.27*cr+reb+air*.02,ix:1+.07*cr,q:.02*ps+.17*cr-.09*air*(1-ten)+.05*ten,tete:.2*cr+.16*air,souffle:r*1.5*(1-cr),
      lr:air*(5+3*Math.sin(t*5))*(1-ten*.7),lv:air*(2+3*Math.sin(t*5+2))*(1-ten*.7),an:air*(.5-.35*ten),av:air*(.38-.3*ten),pr:-5*cr-3*air,pv:7*cr+4*air*(1-ten),mf:.45+.35*cr,
      cape:.05*vol,capeUp:.62*vol-.1*cr*(1-vol),vent:1.5+3.6*vol,lampe:s<0?.22*Math.sin(t*4.4):.42*Math.exp(-s*2.6)*Math.sin(s*9.5),flamme:1+.5*vol,by:-13*air*(1-ten)+7*cr,bras:-.05*air+.07*cr}}
  function poussEntree(t){const s=t-ENT.sol;if(s<0||s>1)return;FXN.poussiere(ctx,QH[0]+2,QH[1]+47,s*.95,31,9,.62,{c:'#5f4258',k:'#8a6474'});if(!reduce)FXN.eclats(ctx,QH[0],QH[1]+42,s,11,['#8a4c4a','#3c1e30','#ff9a35'],165,31,QH[1]+50,460)}
  return{cnMarteau,cnBoule,sillon,bosse,ondeSol,entree,poussEntree}})();
