/* ---------- la Voix Creuse : la ronde (planche docs/planches/c2-voix-rondes.html, décision docs/decisions/2026-12-23-voix-animations.md) ---------- */
/* La ronde qui finit ses deux rages (le Cri, les Échos). Instants du jeu inchangés : t0 les éclats partent, tl la ronde est fermée, ti elle se referme sur lui.
   Même orbite que le chapitre III (src-c3-cerf-gestes/lecture.js) : vue un peu d'en haut ; z = -1 au plus loin (petit, sombre, peint avant le Veilleur), 1 au plus près (grand, peint après). */
const RONDE=(()=>{const{TAU,sin,cos,c1,sm,vif,lp,H}=CK;
  const T={AP:.30,cx:16,R:[172,132,50],/* ouverte, serrée, au coup */file:[.34,.80],/* entrée du premier et du dernier éclat, en part de t0 à tl */tour:4.7,/* rad/s */vite:3.6,dard:.80,/* part de tl à ti où ils piquent */suite:.075,h:[42,104,70,132],dis:.45};
  const TON={de:[[1,'#3a1f78'],[.62,'#a183e0'],[.26,'#f4ecff']],nuit:[[1,'#160d33'],[.6,'#46377e'],[.22,'#8577ba']],or:[[1,'#b35a18'],[.6,'#ffb648'],[.24,'#fff3cc']]};
  const prof=z=>1+.42*z,orb=(a,R,h)=>{const z=sin(a);return[HX+T.cx+cos(a)*R*(1+.07*z),GY+2-h+z*R*T.AP,z,a]};
  const COUR=[{n:8,dir:-1,R:1,s:15,h:0},{n:8,dir:1,R:.74,s:11,h:16}];/* Difficile : une seconde ronde, plus serrée, en sens inverse */
  /* angle balayé depuis tl ; il accélère quand elle se referme */
  const tourne=(th,t)=>{const u=t-th.tl;return T.tour*u+T.vite*Math.max(0,u)**2};
  const rayon=(th,t)=>{const c=c1(t,th.tl,th.ti),d=c1(c,T.dard,1);return lp(lp(T.R[0],T.R[1],sm(c1(c,0,T.dard))),T.R[2],d*d)};
  /* l'éclat i de la couronne C à l'instant t. Deux files : l'une entre par la droite, l'autre passe au loin, derrière lui, et entre par la gauche. Aucune ne le traverse */
  function place(th,C,i,t,dh){const F=th.tl-th.t0,m=C.n/2,g=i<m?0:1,k=(i%m)/m,W=T.tour,a0=g?C.dir*Math.PI:0,te=th.tl-(1-k)*Math.PI/W*.98-.02*F,rang=C.dir*(Math.PI/m)*(m-(i%m));
    /* dans la ronde, les places sont égales : l'éclat entre quand son tour arrive */
    const a=a0+rang+C.dir*(tourne(th,t)-.001),ai=a0,h=(T.h[(i+g)%4]+C.h*(i%2?1:-1)+(dh||0)),ent=th.tl-Math.abs(rang)/W;
    if(t>=ent){const o=orb(a,rayon(th,t)*C.R+(dh?Math.abs(dh)*.35:0),h*lp(1,.86,c1(t,th.tl,th.ti))+4*sin(t*3+i*1.9));o[4]=1;return o}
    const dep=th.t0+(ent-th.t0)*.22*k,u=c1(t,dep,ent),e=orb(ai,rayon(th,ent)*C.R+(dh?Math.abs(dh)*.35:0),h+4*sin(ent*3+i*1.9)),o=voicePos(1+g),A=[o.x+cos(i*2.4)*22,o.y-62+sin(i*2.4)*30],M=g?[HX+30-150*C.R,GY-h-96-(i%m)*14]:[HX+T.cx+T.R[0]*C.R+78,GY-h-C.dir*-26],q=u*(.55+.45*u),w=1-q;
    return[w*w*A[0]+2*w*q*M[0]+q*q*e[0],w*w*A[1]+2*w*q*M[1]+q*q*e[1],g?-.9*(1-sm(c1(q,.8,1)))-.001:0,ai,c1(t,dep,dep+.07),g]}
  /* le sillage : une bande effilée couchée sur le trajet, coupée là où il change de côté du Veilleur ; la teinte fonce peu à peu en passant derrière */
  const mel=(a,b,k)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),x=h(a),y=h(b);return'rgb('+x.map((v,i)=>Math.round(lp(v,y[i],k))).join()+')'};
  const DEG=[0,1,2,3,4].map(n=>TON.de.map((q,i)=>[lp(q[0],TON.nuit[i][0],n/4),mel(q[1],TON.nuit[i][1],n/4)])),ombre=z=>1-sm(c1(z,-.45,.30));
  function sillage(P,l,W,dos,ton,al){const N=12,L=[];for(let j=0;j<=N;j++)L.push(P(l*(1-j/N)));const S_=[];
    for(let j=0;j<=N;j++){const p=L[j],a=L[Math.max(0,j-1)],b=L[Math.min(N,j+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,z=W*prof(p[2])*Math.pow(j/N,1.25)*(j===N?.55:1);S_.push([p[0],p[1],-(b[1]-a[1])/d*z,(b[0]-a[0])/d*z,p[2]])}
    /* au passage de côté, le point exact est ajouté : les deux moitiés se touchent */
    const Q=[S_[0]];for(let j=1;j<=N;j++){const a=S_[j-1],b=S_[j];if((a[4]<0)!==(b[4]<0)){const k=a[4]/(a[4]-b[4]),m=a.map((v,i)=>lp(v,b[i],k));m[4]=0;Q.push(m)}Q.push(b)}
    ctx.save();ctx.globalAlpha*=al;for(let c=0;c<3;c++){let n0=-1,i0=0;const trace=(i,k,n)=>{const T_=ton||DEG[n],w=T_[c][0];ctx.fillStyle=T_[c][1];ctx.beginPath();for(let q=i;q<=k;q++)ctx.lineTo(Q[q][0]+Q[q][2]*w,Q[q][1]+Q[q][3]*w);for(let q=k;q>=i;q--)ctx.lineTo(Q[q][0]-Q[q][2]*w,Q[q][1]-Q[q][3]*w);ctx.closePath();ctx.fill()};
      for(let j=1;j<=Q.length;j++){const z=j<Q.length?(Q[j-1][4]+Q[j][4])/2:9,n=j<Q.length&&(z<0)===dos?Math.round(ombre(z)*4):-1;if(n!==n0){if(n0>=0)trace(i0,Math.min(Q.length-1,j-1),n0);n0=n;i0=j-1}}}ctx.restore()}
  /* l'éclat au loin : le même verre, dans l'ombre */
  const teint=(id,col,n)=>VO.cuit(id,44,68,x=>{for(let i=0;i<n;i++)x.drawImage(VS.esquille(),0,0,44,68);x.globalCompositeOperation='source-atop';x.fillStyle=col;x.fillRect(0,0,44,68)}),nuit=()=>teint('esqNuit','rgba(30,24,74,.52)',2),or=()=>teint('esqOr','rgba(255,176,60,.62)',1);
  function eclat(P,s,tw,im){const p=P(0),b=P(.02),dx=p[0]-b[0],dy=p[1]-b[1],v=Math.hypot(dx,dy)/.02,f=cos(tw),k=s/22*prof(p[2]),o=ombre(p[2]),A=ctx.globalAlpha;ctx.save();ctx.translate(p[0],p[1]);ctx.rotate(Math.atan2(dy,dx)+Math.PI/2);ctx.scale(k*(Math.abs(f)*.5+.5),k*lp(.62,1.08,c1(v,120,620)));
    if(im)ctx.drawImage(im,-22,-36,44,68);else{if(o<1)ctx.drawImage(VS.esquille(),-22,-36,44,68);if(o>0){ctx.globalAlpha=A*o;ctx.drawImage(nuit(),-22,-36,44,68)}}ctx.restore()}
  function couche(th,dos,loin){if(gt<th.t0||th.done)return;const c=c1(gt,th.tl,th.ti),L=th.dbl?COUR:COUR.slice(0,1);
    if(dos&&!loin){const g=c1(gt,th.t0+(th.tl-th.t0)*.5,th.tl);/* l'eau s'assombrit sous la ronde, une lueur violette le découpe */
      const R=rayon(th,gt)+34;ctx.save();ctx.globalAlpha*=.30*g;ctx.fillStyle='#0a0620';ctx.beginPath();ctx.ellipse(HX+T.cx,GY+8,R,R*T.AP,0,0,TAU);ctx.fill();ctx.restore();glowC(HX+T.cx,GY-74,120-30*c,'168,130,255',.22*g+.42*c)}
    for(const C of L)for(let i=loin?C.n/2:0;i<C.n;i++){const P=v=>place(th,C,i,gt-v),p=P(0),al=p[4]==null?1:p[4];if(al<=0)continue;
      const ici=(p[2]<0)===dos,s=C.s;
      /* reflet sur l'eau, sous chacun */
      if(dos&&!loin&&p[5]==null){const y=GY+7+p[2]*rayon(th,gt)*C.R*T.AP;ctx.save();ctx.globalAlpha*=p[2]<0?.22:.42;ctx.fillStyle='#b99cff';ctx.beginPath();ctx.ellipse(p[0],y,s*1.3*prof(p[2]),s*.2,0,0,TAU);ctx.fill();ctx.restore()}
      sillage(P,.17+.05*c,s*.44,dos,null,al);
      if(ici)eclat(P,s,gt*5+i*1.7);
      /* trois débris le suivent sur le même chemin, un peu au-dessus ou au-dessous */
      for(let j=1;j<4;j++){const dh=(H(i,j+20)-.5)*70,q=place(th,C,i,gt-T.suite*j-.02*H(i,j),dh);if((q[2]<0)!==dos||q[4]<=0)continue;VS.lame(q[0],q[1],(3.4+3*H(i,j+30))*prof(q[2]),gt*4+i+j,gt*7+j*2+i,dos?.55:1,VS.lameVi())}}}
  /* parée : tout ressort vers le large, viré à l'ambre, du même côté de lui qu'à l'instant du coup */
  function rompt(th,dos){if(!th.done||th.res!=='ok')return;const q=(gt-th.okT)/T.dis;if(q<0||q>=1)return;const L=th.dbl?COUR:COUR.slice(0,1),e=vif(q);
    if(dos)glowC(HX+T.cx,GY-74,80+90*e,'255,200,110',.6*(1-q));
    for(const C of L)for(let i=0;i<C.n;i++){const p0=place(th,C,i,th.okT),z0=p0[2],v=v=>{const w=Math.max(0,Math.min(1,q-v/T.dis)),ew=vif(w),a=p0[3]+C.dir*.75*ew,R=rayon(th,th.okT)*C.R+(150+90*H(i,3))*ew,h=T.h[(i+(i<C.n/2?0:1))%4]*.86+(46+50*H(i,4))*Math.sin(Math.PI*.62*w)-70*w*w,o=orb(a,R,Math.max(4,h));o[2]=Math.abs(z0)<.05?o[2]:Math.sign(z0)*Math.abs(o[2]);return o},p=v(0);
      sillage(v,.10,C.s*.42*(1-q*.6),dos,TON.or,(1-q)*(dos?.6:1));if((p[2]<0)!==dos)continue;ctx.save();ctx.globalAlpha*=1-q*q;eclat(v,C.s*(1-q*.35),q*16+i,or());ctx.restore()}}
  const L=()=>S.threats.filter(h=>h.k==='cwave');
  /* loin : la file qui vient du reflet de droite passe derrière la Voix */
  const passe=(dos,loin)=>{if(S.phase!==2||S.cine)return;ctx.save();ctx.beginPath();loin?ctx.rect(590,-60,600,700):ctx.rect(-400,-60,990,700);ctx.clip();ctx.globalCompositeOperation='source-over';for(const th of L()){couche(th,dos,loin);if(!loin)rompt(th,dos)}ctx.restore()};
  const devant=th=>{if(gt>=th.tl&&!th.sf0){th.sf0=1;MUSIC.fx('echoArrive')}if(th.done&&th.res==='ok'&&!th.sf){th.sf=1;MUSIC.fx('glints')}couche(th,false);rompt(th,false)};
  /* elle mène la ronde : sa main tourne avec les éclats, puis les deux mains se ferment d'un coup */
  function corps(P){const th=L().find(h=>gt>h.t0-.35&&gt<h.ti+.7);if(!th)return false;const cle=CK.cle,D=th.ti-th.tl,u=gt-th.tl,f=cle(gt,[[th.t0-.35,0],[th.t0+.12,1],[th.ti-.30,1],[th.ti-.12,0]]),s=cle(u,[[D-.34,0],[D-.16,.5],[D-.02,1,1],[D+.25,.8],[D+.7,0]]),a=-tourne(th,gt),m=(i,x,y,w,an)=>{if(w<=0)return;const Z=P.cib[i],n=Z[2]+w*(1-Z[2]),k=w/n;Z[0]+=(x-Z[0])*k;Z[1]+=(y-Z[1])*k;Z[2]=n;if(an!=null){Z[3]=an;Z[4]=w}};
    m(0,-116+20*cos(a),-66+13*sin(a),f);m(1,94+10*cos(a+2),-58+9*sin(a+2),f*.9);m(0,-62,-34,s,.1);m(1,-14,-22,s,-.3);
    P.buste+=.035*cos(a)*f-.10*s;P.tete+=.06*sin(a)*f+.14*s;P.x+=5*cos(a)*f-12*s;P.y+=6*s;P.serre+=-.5*f+1.6*s;P.vent=Math.max(P.vent,.5*f+1.1*s);P.choc=Math.max(P.choc,.6*s);P.mains=false;return true}
  return{passe,devant,corps}})();
