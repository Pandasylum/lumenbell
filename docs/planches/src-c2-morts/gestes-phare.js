/* Gestes de combat du Phare : la Sans-Fond conduit sa tour. Tout part des menaces (instants, points d'impact, vol des anneaux : ceux du jeu).
   Foudre : elle fait monter la lumière dans ses anneaux jusqu'à la lampe, qui recule au tir. Pièces : un tentacule arrache l'anneau, le lance, le rattrape. Récifs : le poing enfonce le harpon dans le quai. */
const MG=(()=>{const{PI,TAU,cl,lp,G,TX,lueur,eclat}=NV,S01=(t,a,d)=>cl((t-a)/d),io=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,out=k=>1-(1-k)**3;
  const NOMS=['rL0','rR0','rL1','rR1','rL2','rR2'],NB=30,W=[0,1].map(()=>new Float32Array(NB*2)),ETAT=[null,null],AVANT=[null,null];
  let QUI=new WeakMap(),base=null;
  const sec=(w,f,k)=>w<=0||w>1.6?0:(w<.05?w/.05:Math.exp(-(w-.05)*k)*Math.cos((w-.05)*f));   // un choc : part d'un coup, revient en oscillant
  const jeu=h=>!(h.night||h.dive!=null||h.low);
  /* l'anneau en vol : la trajectoire du jeu (pierre, 42-p3-da.js), relue pour y tenir la main */
  const anneau=(h,o)=>{const t=gt,I=DA3().IMP,ok=h.done?h.okT:null;let x=o.x,y=o.y,r=0;
    if(t<h.tl)x+=Math.sin(t*60)*2.5;else if(ok==null){const k=Math.pow(S01(t,h.tl,h.ti-h.tl),2);x=lp(o.x,I.x,k);y=lp(o.y,I.y,k)-Math.sin(PI*k)*60;r=k*TAU*1.5}
    else{const k=io(S01(t,ok,.8));x=lp(I.x+60,o.x,k);y=lp(I.y-50,o.y,k);r=(1-k)*5}
    const R=30*o.sx,a=r*.31;return[x-(R-9)*Math.cos(a),y-(R-9)*Math.sin(a)]};
  /* quel bras prend quelle pièce : le bras libre, puis celui du bas, à tour de rôle */
  const fin=h=>(h.done&&h.okT!=null?h.okT:h.ti)+.86;
  const prises=()=>{ETAT[0]=ETAT[1]=null;for(const h of S.threats)if(h.k==='chunk'&&jeu(h)){if(!QUI.has(h)){let q=-1;for(const i of[0,1])if(q<0&&!(AVANT[i]&&AVANT[i].t0<=h.t0&&h.t0<AVANT[i].t0+1.95))q=i;if(q>=0)AVANT[q]=h;QUI.set(h,q)}
      const q=QUI.get(h);if(q>=0&&gt>h.t0-.06&&gt<fin(h)+.42&&!(ETAT[q]&&ETAT[q].t0>h.t0))ETAT[q]=h}};
  /* une courbe de longueur donnée entre l'épaule et la prise */
  const Q=[[0,0],[0,0],[0,0],[0,0]],arc=(R,T,dR,dT,L,n,o)=>{let a=0,b=260,p;const d=Math.hypot(T[0]-R[0],T[1]-R[1]);L=Math.max(L,d*1.03);
    for(let j=0;j<8;j++){const m=(a+b)/2;Q[0]=R;Q[1]=[R[0]+dR[0]*m,R[1]+dR[1]*m];Q[2]=[T[0]+dT[0]*m,T[1]+dT[1]*m];Q[3]=T;p=NV.courbe(Q,n,0,0,0,o);let l=0;for(let i=1;i<n;i++)l+=Math.hypot(p[i*2]-p[i*2-2],p[i*2+1]-p[i*2-1]);if(l<L)a=m;else b=m}return p};
  const RAC=[[TX-56,G-187],[TX-78,G-112]],DR=[[-.94,-.34],[-.97,.22]],LON=[118,122],TMP=NV.tampon?new Float32Array(NB*2):null,M=22;
  /* le bras i tient, lance, rattrape ; rend la courbe et la part qui passe devant l'anneau */
  const bras=(i,t,repos)=>{const h=ETAT[i];if(!h)return null;const o=base[NOMS[Math.max(0,RINGS.indexOf(h.ri))]],R=RAC[i],ok=h.done?h.okT:null,lib=h.tl+(h.ti-h.tl)*.62,F=fin(h);
    let g=anneau(h,o),tenu=1,k=1,suit=0;
    if(gt<h.tl){const a=S01(gt,h.t0-.05,.40);k=io(a);tenu=S01(gt,h.t0+.26,.14);const v=1-io(a);g=[g[0]-74*v*Math.sin(PI*Math.min(1,a*1.02))-6*v,g[1]-46*Math.sin(PI*a)*v]}
    else if(ok==null||gt<ok+.44){/* lâché : le bras file encore vers l'avant, puis se ramasse et attend le retour, ouvert */
      if(gt>lib||ok!=null){const u=gt-lib,m=.62*.62,x0=lp(o.x,DA3().IMP.x,m)-30*o.sx,y0=lp(o.y,DA3().IMP.y,m)-Math.sin(PI*m)*60,e=Math.exp(-u*5.5),att=[R[0]-104,Math.min(R[1]-34,o.y+10)],b=io(S01(u,.10,.42));
        g=[lp(x0-34*out(cl(u/.14)),att[0],b),lp(y0+26*out(cl(u/.14)),att[1],b)+Math.sin(u*9)*5*b];tenu=e*.4;suit=1;
        if(ok!=null){const z=io(S01(gt,ok+.20,.24)),q=anneau({...h,okT:ok-(ok+.44-gt)},o);g=[lp(g[0],q[0],z),lp(g[1],q[1],z)];tenu=Math.max(tenu,z)}}}
    if(gt>F-.02){k=1-io(S01(gt,F-.02,.42));tenu=1-S01(gt,F-.04,.12)}
    /* deux secousses pour l'arracher : le bras se tend */
    const tire=gt<h.tl?S01(gt,h.t0+.34,.3)*(1+.25*Math.sin((gt-h.t0)*21)):0,L=LON[i]+10-22*tire;
    const n=NB,p=arc(R,g,DR[i],suit&&tenu<.4?[.45,-.75]:[-.93,-.30],L+(suit?30:0),M,TMP),x=p[M*2-2],y=p[M*2-1],an=Math.atan2(y-p[M*2-5],x-p[M*2-6]),c=NV.pousse(x,y,an,lp(40,46,tenu),n-M+1,v=>lp(-1.2+2*v,3.0+3.2*v,tenu)+.25*Math.sin(t*8-v*3)),w=W[i];
    for(let j=0;j<n;j++){const q=j<M?p:c,z=j<M?j:j-M+1,X=q[z*2],Y=q[z*2+1];w[j*2]=X;w[j*2+1]=Y}
    if(k<1){if(repos)for(let j=0;j<n;j++){const u=j/(n-1),q=io(cl(k*1.25-.25*(gt<h.tl?u:1-u)));w[j*2]=lp(repos[j*2],w[j*2],q);w[j*2+1]=lp(repos[j*2+1],w[j*2+1],q)}
      else{/* le bras du bas sort du fût et y rentre */const f=Math.max(.02,k),s=w.slice();for(let j=0;j<n;j++){const v=j/(n-1)*f*(n-1),a=Math.min(n-2,v|0),r=v-a;w[j*2]=lp(s[a*2],s[a*2+2],r);w[j*2+1]=lp(s[a*2+1],s[a*2+3],r)}}}
    return{w,tenu:k>.9?tenu:0,k}};
  const DEV=[null,null];
  const peau=(c,i,w,k)=>NV.tentacule(c,w,NB,i?21*Math.min(1,.4+k):22,2.6,{v:1,pw:1.1,rond:1});
  const gauche=(c,t)=>{DEV[0]=DEV[1]=null;if(!on())return false;prises();const b=ETAT[1]&&bras(1,t,null);if(b&&b.k>.05){peau(c,1,b.w,b.k);if(b.tenu>.5)DEV[1]=b.w}
    if(!ETAT[0])return false;const a=bras(0,t,NV.reposG(t,new Float32Array(NB*2)));peau(c,0,a.w,1);if(a.tenu>.5)DEV[0]=a.w;return true};
  /* après l'anneau : le crochet du tentacule repasse devant lui */
  const D0=17,PD=new Float32Array((NB-D0)*2),devant=(c,h)=>{if(!on())return;const i=QUI.get(h);if(i==null||i<0||ETAT[i]!==h||!DEV[i])return;PD.set(DEV[i].subarray(D0*2));const e=u=>lp(i?21:22,2.6,Math.pow(u,1.1));NV.tentacule(c,PD,NB-D0,e(D0/(NB-1)),2.6,{v:1,pw:1.05})};
  /* rage 1, la Nuit : fenêtre lue sur les menaces ; il se tasse, plonge en se vissant, remonte comme un ressort et pousse le mur d'eau */
  const cle=(t,l)=>{if(t<=l[0][0])return l[0][1];for(let i=1;i<l.length;i++)if(t<=l[i][0]){const k=cl((t-l[i-1][0])/Math.max(.001,l[i][0]-l[i-1][0]));return l[i-1][1]+(l[i][1]-l[i-1][1])*(l[i][2]===1?out(k):io(k))}return l[l.length-1][1]};
  const nuit=()=>{let a=null,w=null;for(const h of S.threats){if(h.dive!=null)a=h.dive;if(h.k==='wall'&&h.night)w=h}return a!=null&&w?{a,z:w.ts}:null};
  const N_=(v)=>{const n=on()&&nuit();if(!n)return 0;const{a,z}=n;return cle(gt,[[a-.02,0],[a+.20,v[0]],[a+.62,v[1]],[z-.62,v[2]],[z-.14,v[3]],[z+.05,v[4],1],[z+.34,v[5]],[z+.8,0]])};
  const leve=()=>N_([-.75,.75,.9,.9,-.70,.22]);
  /* la gerbe : l'eau se referme sur lui en couronne, puis se soulève quand il remonte */
  /* deux lames, celles du mur d'eau du jeu, qui s'ouvrent de part et d'autre de la tour et s'affaissent ; gouttes en cloche */
  const couronne=(c,D,x,u,H,L)=>{const h=H*Math.sin(PI*Math.pow(u,.5)),a=S01(u,0,.10)*(1-S01(u,.62,.38));if(h<4||a<=0)return;
    for(const g of[1,-1]){c.save();c.translate(x,0);c.scale(g,1);D.vague(c,-L*(.10+.62*out(u)),h*(g>0?1:.86),a);c.restore()}
    c.save();c.globalAlpha*=a;c.fillStyle='#e6fff8';c.beginPath();for(let i=0;i<30;i++){const k=((i*.618)%1)*2-1,q=(i*.37)%1,v=u*(1.15+.3*q),px=x+k*L*(.35+1.15*v),py=G-H*(.7+.65*q)*Math.sin(PI*Math.min(1,v)),r=(1.2+2.3*q)*(1-.6*u);if(py<G+3){c.moveTo(px+r,py);c.ellipse(px,py,r*.8,r*1.25,k*.6,0,TAU)}}c.fill();c.restore()};
  const gerbeN=(c,D)=>{const n=on()&&nuit();if(!n)return;for(const[t0,H,L]of[[n.a+.34,150,150],[n.z-.52,120,135]]){const u=(gt-t0)/.85;if(u<=0||u>=1)continue;couronne(c,D,TX,u,H,L);
      for(const j of[0,.16,.32])D.ride(c,TX,u*1.1-j,170,1-u*.6)}};
  /* une lampe de la Nuit : c'est le leurre au bout d'un de ses bras, qui sort de l'eau et recule au tir */
  const sousEau=(c,f)=>{c.save();c.beginPath();c.rect(-400,-500,2000,500+G+7);c.clip();f();c.restore()};
  const leurre=(c,h,px,py,up,dn)=>{if(!on())return;const w=gt-(h.ti-.15),r=sec(w,16,5),H=G-py,p=NV.courbe([[px+64,G+26],[px+92+18*r,G-H*.55],[px+58+30*r,py-44-10*r],[px+5,py-5]],24,4,7,gt*7),n=24,an=Math.atan2(p[n*2-1]-p[n*2-5],p[n*2-2]-p[n*2-6]),b=NV.pousse(p[n*2-2],p[n*2-1],an,30,9,v=>-(3+3*v)+.3*Math.sin(gt*9)),q=new Float32Array((n+8)*2);q.set(p.subarray(0,n*2));q.set(b.subarray(2,18),n*2);
    sousEau(c,()=>NV.tentacule(c,q,n+8,19,3,{v:-1,pw:1.2}));const D=DA3();D.ride(c,px+64,((gt-h.ti+h.tell)*1.6)%1,44,.8*(1-dn))};
  const ras=(c,h)=>{if(!on())return;const k=io(S01(gt,h.t0-.1,.4))*(1-io(S01(gt,h.ts+h.D-.05,.4)));if(k<=.02)return;const X=TX-40,Y=G-12,w=gt-h.ts,r=sec(w,13,3.5);sousEau(c,()=>{c.save();c.translate(0,(1-k)*95);NV.tentacule(c,NV.courbe([[TX+72,G+26],[TX+74+8*r,G-86],[X+34+12*r,Y-74],[X+7,Y-3]],24,4,6,gt*5),24,21,6,{v:-1,pw:1.1});c.restore()})};
  /* la tour entière : pose[n], lampes, torsion, bras de fonte */
  const tour=(c,s,pose,LQ)=>{if(!base)base=DA3().POSE0();NV.gorge=NV.poingD=null;if(!on()||(gt-S.bossFlash>=0&&gt-S.bossFlash<1.4))return;let tord=0,serre=0,tete=0,choc=0,saut=0,av=0,bout=0;NV.gorge=NV.poingD=null;
    for(const h of S.threats){if(!jeu(h))continue;
      if(h.k==='bolt'&&gt>h.t0-.02&&gt<h.ti+1.4){const i=h.side,a=h.ti-.15,q=LQ[i],m=S01(gt,h.t0,a-h.t0),w=gt-a,r=sec(w,15,4.6),z=w<0?m*m:0;
        q.x+=10*z+26*r;q.y+=-5*z-9*r;q.r+=-.05*z+.17*r;const p=LQ[1-i];p.x+=5*sec(w-.06,13,4);p.r-=.09*sec(w-.06,12,3.6);
        serre+=w<0?1.05*io(m):.6*Math.exp(-w*7);tord+=w<0?-.55*io(m):.9*sec(w,11,4);tete+=w<0?-.4*z:sec(w-.03,12,3.6);choc+=sec(w-.02,20,5);
        if(w<0)NV.gorge={i,p:lp(1.02,-1,m)}}
      else if(h.k==='chunk'&&gt>h.t0&&gt<h.ti+1.8){const w=gt-h.tl,z=w<0?S01(gt,h.t0+.3,.35):0;serre+=w<0?.7*z:.5*Math.exp(-w*6);tord+=w<0?.5*z+.12*z*Math.sin(gt*21):-1.0*sec(w,9,3.6);tete+=w<0?.5*z:-.9*sec(w-.03,11,3.6);saut+=w<0?0:.7*sec(w,17,5);
        if(h.done&&h.okT!=null){const v=gt-h.okT-.76;choc+=.8*sec(v,20,6);tord+=.35*sec(v,10,4)}}
      else if(h.k==='spike'&&gt>h.t0-.34&&gt<h.t0+1.3){const w=gt-h.t0,l=w<0?io(S01(w,-.30,.24)):0,b=w>=0?out(cl(w/.09))*(1-io(S01(w,.45,.5))):0;av=Math.max(av,l);bout=Math.max(bout,b);if(w>=0){choc+=1.3*sec(w-.05,20,4.6);tete+=.6*sec(w-.06,12,3.6);saut+=sec(w-.05,16,5);serre+=.4*Math.exp(-w*4)}}
      else if(h.k==='beam'&&gt>h.ts-1&&gt<h.ts+h.D+1.2){const w=gt-h.ts,f=gt-h.ts-h.D,z=S01(w,-.7,.6),e=1-S01(f,0,.5),d=h.dir<0?1:-1;serre+=.8*z*e;tord+=d*(w<0?.5*z:lp(.5,-.8,S01(w,0,h.D))*e)+(f>0?-.5*d*sec(f,10,4):0);tete+=d*(w>0?.35*sec(w,9,3):0)-(f>0?.4*d*sec(f,11,4):0)}}
    {const n=nuit();if(n){tord+=N_([.9,-2.6,0,-2.2,1.3,-.5]);serre+=N_([.9,.5,.3,.8,1.0,.3]);tete+=N_([.6,-1.6,0,-1.4,1.8,-.7]);const y=N_([12,-34,0,26,-20,7]),r=N_([.10,-.34,0,.26,-.24,.08]);for(let i=0;i<2;i++){LQ[i].y+=y;LQ[i].r+=r*(i?-1:1)}choc+=sec(gt-n.z-.02,19,4.2);saut+=sec(gt-n.z-.04,15,4.6)}}
    /* même remise au repos que le coup reçu : le socle et le quai tiennent, tout le reste travaille */
    NV.tord+=tord;NV.serre=Math.min(1.5,NV.serre+serre);
    if(choc||serre)['rL0','rL1','rL2','rR0','rR1','rR2'].forEach((n,i)=>{const q=pose[n];if(q&&Math.abs(q.x-TX)<20){q.y-=3.6*Math.abs(choc)*(1-.08*i);q.r=(q.r||0)+(i%2?1:-1)*.026*choc}});
    if(pose.tete&&Math.abs(pose.tete.x-TX)<30){const q=pose.tete;q.r=(q.r||0)+.062*tete;q.x+=1.7*tete;q.y-=2.6*Math.abs(saut)}
    if(saut)for(let i=0;i<2;i++){LQ[i].y-=3.4*saut*(i?-1:1);LQ[i].r+=.045*saut*(i?1:-1)}
    /* le bras de fonte : l'épaule tient, le coude plie, la main lève le harpon droit puis l'enfonce */
    if(av||bout){const E=[TX-61,G-172],K=[TX-99,G-122],H=[TX-172,G-92],rot=(p,o,a)=>{const x=p[0]-o[0],y=p[1]-o[1],co=Math.cos(a),si=Math.sin(a);return[o[0]+x*co-y*si,o[1]+x*si+y*co]},a1=.20*av-.05*bout,a2=.52*av-.20*bout;
      const mv=(n,f,a)=>{const q=pose[n];if(!q)return;const p=f([q.x,q.y]);q.x=p[0];q.y=p[1];q.r=(q.r||0)+a};
      mv('brasLH',p=>rot(p,E,a1),a1);const k=rot(K,E,a1),dK=[k[0]-K[0],k[1]-K[1]],lb=p=>{const z=rot(p,K,a2);return[z[0]+dK[0],z[1]+dK[1]]};mv('brasLB',lb,a2);const m=lb(H),d=NV.poingD=[m[0]-H[0],m[1]-H[1]],ah=.10*av-.03*bout;mv('harpon',p=>{const z=rot(p,H,ah);return[z[0]+d[0],z[1]+d[1]]},ah)}
    };
  /* la lumière monte d'étage en étage avec la prise du tentacule */
  const monte=(c,LQ)=>{const g=on()&&NV.gorge;if(!g)return;const p=g.p;if(p>0){const y=lp(G-262,G-16,p),w=lp(52,112,p);lueur(c,TX,y,w*1.25,'150,244,255',.5)}else{const q=LQ[g.i],k=-p;lueur(c,lp(TX+(q.x-TX)*.35,q.x,k),lp(G-262,q.y,k),46,'170,248,255',.6)}};
  const renfle=(u,s)=>{const g=NV.gorge;if(!g)return 0;const d=(u-g.p)/(s||.055);return Math.abs(d)>3?0:.85*Math.exp(-d*d)},renfleL=(f,q)=>{const g=NV.gorge;if(!g||g.p>0||Math.abs(q.al-(LQQ[g.i]||{}).al)>1e-6)return 0;const d=(f+g.p)/.12;return .5*Math.exp(-d*d)};let LQQ=[];
  const on=()=>X.on&&S.phase===3&&S.form!==2,X={on:false,neuf(){QUI=new WeakMap();AVANT[0]=AVANT[1]=null;NV.gorge=null},tour(c,s,p,L){LQQ=L;tour(c,s,p,L)},gauche,devant,monte,leve,gerbeN,leurre,ras,renfle,renfleL,actif:on};return X})();
const G_PH=MG;   // dans la liaison du Phare, MG est déjà la hauteur du sol
