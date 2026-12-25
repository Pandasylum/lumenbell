/* ===== C2, les rages de la Voix (retours de Kevin, 25 déc., 10 h 35 et 10 h 36) =====
   Rage 1 : « je vois rien de renvoyé ». Son cri traverse la salle, entre dans la cloche que l'esprit lui tend au bout de son bâton, y change de couleur, puis la cloche sonne : un seul mur de son, haut comme elle, qui la jette contre sa verrière.
   Rage 2 : les trois reflets sont les contres du jeu, mais vivants : ils sortent de l'eau, courent, sautent et frappent, cape au vent, lumière qui coule sur eux. ===== */
{const Z=LB.grands,{TAU,cl,sm,eo,w,lp,HZ,sec,bois,charge}=Z,PI=Math.PI,H=1.8,DG=1.28,E={K:2,sol:434,L:44,ne:[.02,.3],part:[2.1,2.7],cour:.1,lune:'96,190,204',
 cles:[[0,22,-100,-1.3,0,.3,1,196],[.26,38,-98,-.16,.1,.7,2.4,206],[.62,28,-100,-.12,-.2,1.5,5.2,186],[.98,4,-116,-.78,-.3,.6,1.8,176],[1.12,3,-117,-.82,-.32,.5,1.4,175],[DG,44,-100,-.13,.3,2,6,232,1],[1.8,40,-99,-.18,.2,.9,2.4,232],[9,24,-104,-1.3,0,.3,1,216]]},
 VI=['#2a1650','#5b2fa8','#9a6cf0','#efe2ff'],OA=['#8e4714','#d98a26','#ffc850','#fffbe6'],BC=[742,232],VER=['#2b5866','#8cc4cc','#e6fffc'];
const or=u=>sm(w(u,.42,.92)),/* la cloche se forme autour de la vraie lanterne de l'esprit, qui pend et se balance ; à l'instant où elle sonne, la lanterne en touche le bord */anc=u=>{const b=ESP.bout(E,u),w_=u===CFK.u&&ESP.lan;if(w_&&u<DG-.06)return[ESP.lan[0]-34*Math.cos(b[2]),ESP.lan[1]-34*Math.sin(b[2]),b[2]];const q=sm(w(u,DG-.06,DG));return[lp(b[0]-6,b[0]+6,q),b[1]+lp(24,34,q),b[2]]},pt=(u,x,y)=>{const b=anc(u),C=Math.cos(b[2]),S_=Math.sin(b[2]);return[b[0]+E.K*(x*C-y*S_),b[1]+E.K*(x*S_+y*C),b[2]]};
const trs=(c,...a)=>{c.save();c.beginPath();c.rect(-200,-200,1400,652);c.clip();EL.traits(c,...a);c.restore()};
/* une lame de son : un croissant plein, trois tons, plus épais au milieu ; a : le sens où elle va */
const lame=(c,x,y,a,R,ep,T,al,pl)=>{if(al<=.01||R<4)return;const g=c.globalAlpha;c.save();c.translate(x,y);c.rotate(a);for(const[k,col,o]of[[1.7,T[0],.42],[1,T[1],.9],[.62,T[2],1],[.24,T[3],1]]){c.globalAlpha=g*al*o;c.fillStyle=col;c.beginPath();const n=16,A=1.02;for(let i=0;i<=n;i++){const t=lp(-A,A,i/n);c[i?'lineTo':'moveTo'](R*(Math.cos(t)-.55)*(pl||.7),R*Math.sin(t))}for(let i=n;i>=0;i--){const t=lp(-A,A,i/n),e=ep*k*Math.pow(Math.cos(t/A*PI/2),.8);c.lineTo(R*(Math.cos(t)-.55)*(pl||.7)-e,R*Math.sin(t))}c.fill()}c.restore();c.globalAlpha=g};
/* la cloche, au bout du bâton : la lanterne en est le battant ; sa gueule est tournée vers elle */
const LO=66,GU=43,PR=new Path2D('M-9 -10C-6 -17 2 -20 12 -21C30 -23 44 -27 55 -36C60 -40 63 -42 68 -44L68 44C63 42 60 40 55 36C44 27 30 23 12 21C2 20 -6 17 -9 10Z'),PF=new Path2D('M-9 2C2 8 30 9 68 14L68 44C63 42 60 40 55 36C44 27 30 23 12 21C2 20 -6 17 -9 10Z');
const cloche=(c,u)=>{const k=sm(w(u,.06,.26)),v=ESP.vie(E,u);if(k<=0||v<=0)return;const b=anc(u),o=or(u),av=w(u,.24,.6)*(1-w(u,.6,1.05)),so=u<DG?0:Math.exp(-(u-DG)*3),tr=(av*2.2+so*3)*Math.sin(u*120),gf=1+.07*av+.09*so*Math.cos((u-DG)*38);
 c.save();c.globalAlpha*=v*Math.min(1,k*1.5);c.translate(b[0],b[1]+tr);c.rotate(b[2]);c.scale(E.K*(.4+.6*k),E.K*k*gf);
 /* la gueule : le creux, avec ce qu'elle retient */c.save();c.beginPath();c.ellipse(LO+2,0,13,GU+1,0,0,TAU);c.fillStyle='#3a1a0c';c.fill();c.clip();const n=u<.2?0:w(u,.2,.5)*(u<DG?1:Math.exp(-(u-DG)*5));for(const[col,q]of[['150,90,246',n*(1-o)],['255,214,120',Math.max(n*o,.25)]]){const G=c.createRadialGradient(LO-2,0,1,LO,0,GU);G.addColorStop(0,'rgba('+(q>.5?'255,250,240':col)+','+q+')');G.addColorStop(.4,'rgba('+col+','+.9*q+')');G.addColorStop(1,'rgba('+col+','+.15*q+')');c.fillStyle=G;c.fillRect(LO-20,-60,44,120)}c.restore();
 ESP.or(c,PR,PF,[0,-34,10,34],0);/* deux filets, comme sur les cloches du lieu */c.lineWidth=1.5;for(const[x,h]of[[14,21],[19,21.6],[50,31]]){c.strokeStyle='#8e4714';c.globalAlpha*=.8;c.beginPath();c.moveTo(x,-h);c.quadraticCurveTo(x+7,0,x,h);c.stroke();c.globalAlpha/=.8}
 /* ce qu'elle a avalé court dans sa paroi : violet, puis or */if(n>0){c.save();c.clip(PR);for(let i=0;i<4;i++){const q=(u*2.4+i/4)%1,x=lp(66,-8,q);c.globalAlpha=v*n*Math.sin(PI*q)*.8;c.strokeStyle=o<.5?'#b48cff':'#fffbe6';c.lineWidth=4;c.beginPath();c.moveTo(x,-46);c.quadraticCurveTo(x+9,0,x,46);c.stroke()}c.restore()}
 c.strokeStyle='#ffe9a8';c.lineWidth=2.6;c.beginPath();c.ellipse(LO+2,0,13,GU+1,0,0,TAU);c.stroke();c.strokeStyle='#8e4714';c.lineWidth=.8;c.beginPath();c.ellipse(LO+2,0,11.4,GU-.8,0,0,TAU);c.stroke();
 for(const[r,col]of[[7,'#8e4714'],[5,'#ffc850'],[2.4,'#5a2a10']]){c.fillStyle=col;c.beginPath();c.ellipse(-13,0,r*.8,r,0,0,TAU);c.fill()}c.restore()};
const bouche=()=>{const v=voVu(0,'vis');if(v)return[v.x,v.y];const p=voicePos(0);return[p.x,p.y-84]};
/* le mur de son : où il est, sa taille */
const mur=u=>{if(u<DG)return null;const q=Math.pow(w(u,DG,H),1.25),d=Math.max(0,u-H),A=pt(DG,LO+6,0);return[lp(A[0],BC[0]-34,q)+d*560,lp(A[1],BC[1],q),lp(A[2],0,q),lp(92,186,q)+d*150,q,1-sm(w(d,0,.26))]};
CFK.vr1={E,C:[DG,H],H,zoom:[[DG,.02],[H,.07]],fin:3.4,sec:u=>Math.min(30,(u>.22&&u<.62?3.5:0)+sec(u,[DG],9)+sec(u,[H],26)),
 bras(u){const a=eo(w(u,0,.24)),b=sm(w(u,.62,1.05)),z=eo(w(u,DG-.1,DG+.02)),f=sm(w(u,2.1,2.8)),p=w(u,.24,.6)*(1-w(u,.62,.9));return{staffA:lp(-1.42+.85*a-1.35*b+1.75*z,-1.42,f)+.02*p*Math.sin(u*90),lean:lp(.12*a-.18*p-.14*b+.34*z,0,f)}},
 sol(c,u){CFK.vitre(c,u-H-.03);if(u>H)EL.jour(c,738,190,.55*Math.exp(-(u-H)*2.6),360,'255,226,160','200,120,50')},
 fond(c,u){const v=ESP.vie(E,u);if(v>0){Z.nuit(c,.3*v);EL.noir(c,u,[H],[.8])}ESP.corps(c,u,E);
  /* passé derrière elle, ce qui reste du son frappe la verrière */if(u>H){const M=mur(u);if(M[5]>0)lame(c,M[0],M[1],M[2],M[3],30,OA,.7*M[5],.6)}},
 corps(c,fn,u){const v=ESP.vie(E,u),d=u-H,cri=sm(w(u,-.05,.08))*(1-sm(w(u,.4,.62)));let x=-13*cri,ro=-.05*cri,y=0;if(d>=0){const e=Math.min(1,d/.05)*(1-sm(w(d,.35,1.2)));x+=40*e+Math.exp(-d*3.4)*7*Math.sin(d*105);ro+=.13*e;y=-10*e}
  EL.corps(c,g=>{g.save();g.translate(738+x,340+y);g.rotate(ro);g.translate(-738,-340);fn(g);g.restore()},{sombre:.12*v,nuit:'8,12,24',bord:[-5,-2,u<DG?'#c9a4ff':'#ffe2a0',Math.max(.35*v,u<DG?0:cl(sec(u,[H],1)))]})},
 dev(c,u){const L0=[S.orbX||255,S.orbY||300],F=bouche(),v=ESP.vie(E,u);EL.lien(c,L0,u,E);
  /* 1. son cri : il sort du miroir, traverse la salle et s'engouffre dans la cloche */const g=c.globalAlpha;EL.lumiere(c,F[0],F[1],.75*sm(w(u,-.05,.06))*(1-sm(w(u,.34,.6))),190,'168,112,255');
  cloche(c,u);
  for(let i=0;i<6;i++){const t0=-.12+.085*i,q=w(u,t0,t0+.34);if(q<=0||q>=1)continue;const B=pt(u,LO-2,0),k=q*q*(1.5-.5*q),x=lp(F[0]-28,B[0],k),y=lp(F[1]+10,B[1],k)+Math.sin(PI*q)*12*(i%2?1:-1),R=lp(34,96,sm(w(q,0,.45)))*lp(1,.5,sm(w(q,.6,1)));lame(c,x,y,Math.atan2(B[1]-F[1],B[0]-F[0]),R,17,VI,Math.min(1,q*8)*(1-sm(w(q,.94,1))),.7)}
  /* l'eau du sol se creuse sous lui */if(u<.7)for(let i=0;i<4;i++)EL.eau.gouttes(c,[600-46*i,452],u-.02-.05*i,9,170,i*3+201,-1.9,1.2,462);
  /* 2. la cloche l'a pris : elle tremble, le violet passe à l'or */{const B=pt(u,LO,0);EL.lumiere(c,B[0],B[1],.55*w(u,.2,.4)*(1-or(u))*(u<DG?1:0),170,'160,104,255');EL.lumiere(c,B[0],B[1],u<DG?.75*or(u):.9*Math.exp(-(u-DG)*4),u<DG?200:360,'255,204,110')}
  charge(c,pt(Math.min(u,DG),LO*.6,0),u,DG-.02);
  /* 3. elle sonne : un seul mur de son, haut comme elle, qui creuse l'eau et emporte le verre qui traîne */if(u>=DG){const M=mur(u),[x,y,a,R,q,al]=M;
   if(u<H){/* l'air plie derrière le front */const m=c.getTransform(),cv=c.canvas;c.save();c.beginPath();c.ellipse(x-R*.2,y,R*.42,R*.86,a,0,TAU);c.clip();c.setTransform(1,0,0,1,0,0);c.globalAlpha=.8;c.drawImage(cv,9*m.a,0);c.restore();
    for(let j=4;j>0;j--){const N=mur(u-j*.05);if(N)lame(c,N[0],N[1],N[2],N[3]*(1-.03*j),24-3*j,OA,.62-.12*j,.7)}lame(c,x,y,a,R,36,OA,1,.7);EL.lumiere(c,x,y,.4,R*1.7,'255,200,104');
    const G=c.createRadialGradient(x,446,4,x,446,150);G.addColorStop(0,'rgba(255,206,120,.5)');G.addColorStop(1,'rgba(255,180,80,0)');c.save();c.translate(0,446*.84);c.scale(1,.16);c.fillStyle=G;c.fillRect(x-150,296,300,300);c.restore()}
   for(let i=0;i<7;i++){const X=430+44*i,t=DG+(H-DG)*Math.pow(cl((X-pt(DG,LO,0)[0])/(BC[0]-34-pt(DG,LO,0)[0])),1/1.25);EL.eau.gouttes(c,[X,454],u-t,22,330,i*5+211,-1.1,1.1,464)}
   for(let i=0;i<8;i++){const X=450+30*i,t=DG+.12+.045*i;if(u<t||u>=H)continue;const k=w(u,t,H),P0=[X,452-(i%3)*3],P1=[BC[0]-40+30*HZ(i,221),120+230*HZ(i,222)];CFK.verre(c,i,lp(P0[0],P1[0],k),lp(P0[1],P1[1],sm(k)),u*14+i,8+6*HZ(i,223),Math.min(1,k*8),.6,Math.cos(u*16+i))}}
  /* 4. il la frappe de la tête à l'ourlet, à cette image : le miroir se fend, la robe s'ouvre, tout part vers la verrière */const d=u-H;if(d>=0&&d<1.6){EL.lumiere(c,BC[0],190,.8*Math.exp(-d*3.4),420,'255,214,130');trs(c,[BC[0]-20,200],d,24,820,231,-.25,1.9,['#ffc850','#fffbe6']);bois(c,F[0],F[1],d,34,560,241,-.35,2.6,440,VER);bois(c,BC[0],300,d,22,460,251,-.2,2,440,['#1d1030','#43256a','#c9a2ea']);
   for(let i=0;i<4;i++)CFK.pan(c,[1,3,5,6][i],d);for(let i=0;i<3;i++)EL.eau.gouttes(c,[700+40*i,452],d-.03*i,30,430,i*7+261,-1.2,2,464);
   for(let i=0;i<7;i++){const a=-.3+(i/6-.5)*2.6,s=230+230*HZ(i,271),x=F[0]+26+Math.cos(a)*s*d,y=F[1]+Math.sin(a)*s*d+460*d*d;if(y<446)CFK.verre(c,i,x,y,d*9+i,8+8*HZ(i,272),1-sm(w(d,1,1.5)),0,Math.cos(d*9+i))}}c.globalAlpha=g}};
/* ---- rage 2 : un reflet du Veilleur, redessiné à chaque image ---- */
const TA=[0,-.24,-.12],T0=[0,0,.07],CR={},MQ=document.createElement('canvas');let m2=null;
CFK.refl=()=>{const j=CFK.qui||0,u=CFK.u,R=CR[j]||(CR[j]={c:document.createElement('canvas'),t:-1});if(R.t===u&&R.k===CFK.k)return R.c;const nv=R.k!==CFK.k||u<R.t;R.t=u;R.k=CFK.k;const N=520,cv=R.c;if(cv.width!==N){cv.width=cv.height=N}if(!m2){MQ.width=MQ.height=N;m2=MQ.getContext('2d')}
 const x=cv.getContext('2d'),ta=H+TA[j],q=w(u,T0[j],ta),z=u-ta,ph=j*1.7;x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,N,N);x.setTransform(2,0,0,2,240,452);
 const o={id:'vr'+j,sy:1,glow:.6,lit:true,breath:false,L:62};let pose='idle',t=u;
 if(q<.27){const k=sm(q/.27);Object.assign(o,{hand:[lp(30,26,k),lp(-58,-84,k)],sa:lp(-.35,-1.35,k),anim:{lean:lp(.42,.1,k),cape:.3,capeUp:.5*(1-k),vent:2.4}})}
 else if(q<.69){pose='walk';t=u*1.75+ph;o.vit=150;delete o.L;o.anim={lean:.26+.04*Math.sin(u*22+ph),y:-3*Math.abs(Math.sin(u*13+ph)),cape:.9,capeUp:.35+.12*Math.sin(u*17+ph),vent:5.5}}
 else if(z<-.06){const k=sm(w(q,.69,.9));Object.assign(o,{hand:[lp(34,2,k),lp(-86,-120,k)],sa:lp(-1.2,-2.55,k),anim:{lean:lp(.2,-.26,k),cape:.8,capeUp:.7,vent:4.5}})}
 else{const k=eo(w(z,-.06,.05)),f=sm(w(z,.12,.6));Object.assign(o,{hand:[lp(lp(2,48,k),40,f),lp(lp(-120,-94,k),-84,f)],sa:lp(lp(-2.55,.42,k),.75,f),anim:{lean:lp(lp(-.26,.42,k),.24,f),cape:1.4*(1-f)+.3,capeUp:.5*(1-f),vent:6*(1-f)+1.5}})}
 LB.drawWatcher(x,0,0,pose,t,o);
 /* sa matière : de la lumière qui coule, comme un reflet sur l'eau, jamais immobile */m2.setTransform(1,0,0,1,0,0);m2.globalCompositeOperation='copy';m2.drawImage(cv,0,0);x.setTransform(1,0,0,1,0,0);const pl=(op,f)=>{x.globalCompositeOperation=op;x.fillStyle=f;x.fillRect(0,0,N,N)};pl('color','#ffb02e');pl('screen','#96531a');let G=x.createLinearGradient(0,60,0,460);G.addColorStop(0,'rgba(255,238,184,.4)');G.addColorStop(1,'rgba(224,112,28,.42)');pl('source-over',G);
 for(let i=0;i<5;i++){const y=((u*170+i*104+j*37)%520),h=13+9*Math.sin(u*9+i*2+j);x.globalCompositeOperation='source-over';x.fillStyle='rgba(255,248,214,'+(.34+.14*Math.sin(u*21+i*3))+')';x.beginPath();for(let s=0;s<=10;s++)x[s?'lineTo':'moveTo'](s*52,y+9*Math.sin(s*1.1+u*11+i));for(let s=10;s>=0;s--)x.lineTo(s*52,y+h+9*Math.sin(s*1.1+u*11+i+.5));x.fill()}
 x.globalCompositeOperation='destination-in';x.drawImage(MQ,0,0);
 /* le bas ondule comme l'eau dont il sort : des lignes décalées */m2.globalCompositeOperation='copy';m2.drawImage(cv,0,0);x.globalCompositeOperation='source-over';x.clearRect(0,300,N,220);for(let y=300;y<N;y+=5){const k=(y-300)/220;x.drawImage(MQ,0,y,N,5,2+6*k*k*Math.sin(y*.09-u*19+ph),y,N,5)}return cv};
CFK.vr2={C:[H-.24,H-.12,H],zoom:[[H-.24,.015],[H-.12,.015],[H,.06]],fin:3.4,sec:u=>Math.min(30,sec(u,[H-.24,H-.12],8)+sec(u,[H],20)),
 bras:u=>null,sol(c,u){CFK.vitre(c,9)},fond(c,u){},
 dev(c,u){drawCounter();
  /* ils laissent un pas dans l'eau, et une poussière de lumière dans leur course */for(let j=0;j<3;j++){const ta=H+TA[j],a=T0[j]+.27*(ta-T0[j]),b=T0[j]+.69*(ta-T0[j]);for(let i=0;i<5;i++){const t=lp(a,b,i/4.4),X=lp(HX+[84,150,18][j],j===1?830:620,Math.pow(i/4.4,1.6));EL.eau.gouttes(c,[X,452],u-t,9,190,i*3+j*17+301,-2,1.3,462)}}
  /* chaque coup arrache un pan, à l'image où le bâton passe */[[1,H-.24,1],[2,H-.12,3],[0,H,5],[0,H,7]].forEach(([j,t,i],n)=>{const d=u-t;if(d<0||d>1.6)return;const p=[[740,170],[826,300],[668,340]][j];CFK.pan(c,i,d);if(n<3){trs(c,p,d,j?14:26,620,n*7+311,j===1?PI:0,2.4,['#ffc850','#fffbe6']);bois(c,p[0],p[1],d,j?12:26,400,n*9+321,j===1?-2.6:-.6,2.2,440,VER)}})}};
}
