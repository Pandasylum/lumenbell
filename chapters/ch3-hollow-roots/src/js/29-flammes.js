/* ---------- FL : « les flammes » (phase I). L'égaré souffle sa bougie : ses flammes viennent tourner autour du Veilleur et remplissent le vortex ; la boule pleine lui est renvoyée dans la tête.
   Rage 2 et dernier assaut : toute la bande souffle, les flammes attendent au-dessus d'elle, puis fondent ensemble. Anneau commun (CER), boule renvoyée commune (RVT). ---------- */
const FL=(()=>{const A={H:.95},{sm,cl,mix}=EG,w=(u,a,b)=>cl((u-a)/((b-a)||1)),pls=(u,a,b,c,d)=>u<=a||u>=d?0:u<b?sm((u-a)/(b-a)):u<c?1:1-sm((u-c)/(d-c));
const C=()=>D3.CER,TAU=Math.PI*2,hs=n=>{const x=Math.sin(n*91.7+13.1)*43758.5;return x-Math.floor(x)};
const tous=()=>S.th.filter(h=>h.k==='flam');
const loc=(th,t)=>t-(th.ti-th.dt);
/* souffles : [égaré, début, fin] ; un seul souffle long pour le sort, un court chacun dans les rages */
const em=th=>th.emt||(th.emt=th.em?th.em.map(([i,a])=>[i,a,a+.5]):[[th.src,O(th).f0-P1.flammes.vol,O(th).fin-P1.flammes.vol+.1]]);
const O=th=>{if(th.o)return th.o;const m=th.em,b=th.dt,f0=th.from-.3,D=P1.flammes.vol,N=m?110:64;
  return th.o={part:th.learn?1:0,key:(th.learn?'lec':'flam')+b+'|'+N+'|'+(m?m.length:1),mat:'feu',N,seed:m?63:61,a:th.from-.05,b,f0,fe:.6,fin:b-dgv().act-.12,D,dir:1,rv:1,gros:m?1.4:1,M:0,W:1,nu:1,ar:'rgba(120,52,18,.42)',av:'rgba(232,121,31,.3)',fil:'rgba(255,206,116,.42)',
    src:(i,e)=>m?A.attend(th,i,(e?e.tb:f0)-D):A.meche(th,(e?e.tb:f0)-D,i)}};
const st=(th,t)=>{const z=x=>x==null?null:x-(th.ti-th.dt);return{b:th.dt,hs:th.hs-(th.ti-th.dt),ch:z(th.vx),res:th.tot!=null?'tot':th.res==='ok'?'ok':th.res?'none':null,rt:th.tot!=null?z(totC3(th)):th.res==='ok'?z(th.okT):th.res?z(th.mT):null}};
/* ---- la bougie : la main la monte devant la bouche, l'égaré gonfle, souffle, puis la redescend ---- */
const DX=58,DY=34,BZ=1.62;
const geste=(a,b,u)=>({po:Math.max(pls(u,a-1.3,a-.95,a-.9,a-.5),pls(u,b+.3,b+.72,b+.85,b+1.3)),vu:u>a-.95&&u<b+.82,up:pls(u,a-.95,a-.42,b+.3,b+.8),asp:pls(u,a-.5,a-.12,a-.06,a+.06),sou:pls(u,a-.05,a+.1,b-.06,b+.2)});
A.gestes=(t,ov)=>{for(const th of tous()){const u=loc(th,t)+(th.gel||0),rate=th.res&&th.res!=='ok';for(const [i,a,b]of em(th)){const g=geste(a,b,u);if(g.up<=0&&g.po<=0)continue;const D=EG.N9[i],p=ov[i]||(ov[i]={}),hx=-9*D.w-15-D.cou*.8,hy=-110-D.cou*.55,ac=Math.sin(g.up*Math.PI);
    p.mN=[g.up*(hx-DX-D.hN[0])+g.po*(1-g.up)*(-16-D.hN[0]),g.up*(hy+DY-D.hN[1])+g.po*(1-g.up)*(-62-D.hN[1])-8*ac];p.calme=1-g.up;
    const add=o=>{for(const k in o)p[k]=(p[k]||0)+o[k]};add({tw:-.55*g.asp+.5*g.sou,bow:-.16*g.asp+.12*g.sou,nod:-.22*g.asp+.06*g.sou,hx:8*g.asp-7*g.sou,gon:3*g.asp-.8*g.sou,crouch:-3*g.asp+5*g.sou,ouv:-.1,serre:.5*g.up,rac:.08*g.asp,pas:-9*g.up});p.mouth=Math.max(.12,g.sou*.5)}}};
/* le pas de celui qui lance : un seul s'avance, les autres restent en retrait */
A.pas=(t,ov)=>{for(const i of IDS){let k=0;for(const th of S.th){if(th.src!==i||th.em)continue;const a=th.ti-Math.min(th.lead||1.5,2.3);k=Math.max(k,pls(t,a-.1,a+.45,th.ti+.1,th.ti+.9))}if(k>0){const p=ov[i]||(ov[i]={});p.dx=(p.dx||0)-22*k;p.pas=(p.pas||0)-10*Math.sin(k*Math.PI);p.lev=(p.lev||0)+7*Math.sin(k*Math.PI)}}};
const ou=(i,o,nu)=>{const e=Object.assign({},nu?{}:EXT[i],o),H=EG.mainW(i,e,TN),s=SL[i].s*SZ[i]*EKH,q=EG.sq(i,e,TN);return{h:H,s,tete:[SL[i].x+EKX*s+(e.dx||0)+s*q.H[0],SL[i].y+s*q.H[1]]}};
A.tete=(i,ov)=>ou(i,ov&&ov[i]||{}).tete;
A.bougies=(t,ov)=>{const L=[];for(const th of tous()){const u=loc(th,t)+(th.gel||0);for(const [i,a,b]of em(th)){const g=geste(a,b,u);if(!g.vu)continue;L.push({y:SL[i].y-.4,fn:()=>{const P=ou(i,EXT[i]||{}),z=P.s*BZ,x=P.h[0]-5*P.s,y=P.h[1]-7*P.s,m=[x,y-21*z];
      const fl=u<a?1+.15*g.asp:u<b?mix(.95,.5,w(u,a,b))*(1+.2*Math.sin(t*31+i)):.5*(1-sm(w(u,b,b+.12))),pen=u<a?[7*g.asp,0]:[-13*g.sou,5*g.sou];
      EG.ctx(X,Math.ceil(ctxMain.canvas.width/W*1.25*2)/2);HZ=hzE(SL[i]);VI.bougie(X,x,y,t,fl,.4,i,pen,z);HZ=0;
      /* son souffle : un air pâle qui part de sa bouche et couche la flamme */
      if(g.sou>.05){const B=[P.tete[0]-15*P.s,P.tete[1]+9*P.s],F=m;X.save();X.globalAlpha*=.5*g.sou;for(let k=0;k<4;k++){const v=(t*3.1+k/4)%1,q=[mix(B[0],F[0]-26*P.s,v),mix(B[1],F[1],v)+(k-1.5)*3*v],r=(2.2+5*v)*P.s;X.globalAlpha=.34*g.sou*Math.sin(v*Math.PI);X.fillStyle='#d6ddc8';X.beginPath();X.ellipse(q[0],q[1],r*1.9,r*.6,Math.atan2(F[1]-B[1],F[0]-B[0]),0,TAU);X.fill()}X.restore()}
    }})}}return L};
/* où est sa mèche quand il souffle : la pose elle-même, jamais ce qui a été dessiné */
const meche=(th,i)=>{const M=th.mc||(th.mc={});if(M[i])return M[i];const D=EG.N9[i],P=ou(i,{mN:[-9*D.w-15-D.cou*.8-DX-D.hN[0],-110-D.cou*.55+DY-D.hN[1]],calme:0,tw:.5,bow:.12,hx:-7,crouch:5,pas:-9,dx:th.em?0:-22},1);return M[i]=[P.h[0]-5*P.s,P.h[1]-7*P.s-21*P.s*BZ]};
A.meche=(th,x,i)=>{const m=meche(th,th.src);return[m[0]-6,m[1]+(hs(i||0)-.5)*8]};
/* les flammes soufflées par toute la bande attendent au-dessus d'elle, en feux follets */
const hote=(th,i)=>{const E=th.em,J=th.rang||(th.rang=(()=>{const o=O(th),L=C().jeu(o).E.slice().sort((a,b)=>a.tb-b.tb),R=[];L.forEach((e,n)=>R[e.i]=Math.min(E.length-1,Math.floor(n/L.length*E.length)));return R})());return J[i]};
A.attend=(th,i,x)=>{const n=hote(th,i),[k,a]=th.em[n],m=meche(th,k),r=hs(i),r2=hs(i+50),r3=hs(i+90),t0=a+.06+.32*r,v=x-t0;if(v<0)return null;
  const e=1-Math.pow(1-cl(v/.9),2.4),an=r2*TAU+v*(1.5+r3)*(i%2?1:-1),R=(16+40*r3)*e,T=[m[0]-16,Math.min(218,m[1]-70)-46*r];
  return[mix(m[0],T[0]+Math.cos(an)*R,e)-22*Math.sin(e*Math.PI),mix(m[1],T[1]+Math.sin(an)*R*.55+5*Math.sin(v*2.3+i),e),t0]};
/* ---- une passe de dessin : derrière le Veilleur (dos), puis devant ---- */
A.em=em;
A.peint=(t,dos)=>{for(const th of tous()){const u=loc(th,t),o=O(th),s=st(th,t);if(th.spin)o.spin=th.spin;
    if(dos&&th.em){const E=C().jeu(o).E;for(const e of E){if(u>=e.tb-o.D)continue;const p=A.attend(th,e.i,u);if(!p)continue;const q=A.attend(th,e.i,u-.03)||p,vr=Math.atan2(p[1]-q[1]-.5,p[0]-q[0]),dt_=u-p[2],kd=sm(w(dt_,.25,.8)),dr=Math.PI/2+.28*Math.sin(t*2.6+e.i*1.7),an=vr+kd*(((dr-vr+Math.PI*3)%(Math.PI*2))-Math.PI),r=7.4*(1+.25*kd)*(.85+.45*hs(e.i+7)),g=X.globalAlpha,f=s.res&&s.res!=='ok'?1-w(u,s.rt,s.rt+.4):1;if(f<=0)continue;
        X.globalAlpha=g*f;LB.matiere.flammeche(X,p[0],p[1],an+Math.PI,r*2.5*w(u,e.tb-9,e.tb-8.9),r*5+e.i,t);X.globalAlpha=g}}
    if(s.res==='ok'){const d=t-th.okT,k=th.em?'feuG':'feu';if(d<A.H+1.8){if(d<A.H||!th.cb)th.cb=A.tete(th.em?LD:th.src);D3.RVT.vise(k,th.cb||PIMP);D3.RVT.passe(X,k,d,A.H,t,dos);if(!dos&&d>=A.H)SO.frappe(X,th.cb,d-A.H,th.em?130:92,77,SL[th.src].y)}continue}
    C().pour(s,()=>{const go=()=>C().anneau(X,u,o);dos?C().dos(go):go()})}};
A.der=()=>tous().filter(h=>h.res==='ok').pop();
A.heros=t=>{const l=A.der()||BRU.der()||D3.SVE.der();if(!l)return null;const d=t-l.okT,H=A.H,s=H-D3.RVT.TF,e=d-s+TIR.boule;if(d<0||d>H+.95||S.pressT>l.okT)return null;   /* un appui suivant reprend la main */const anim=e>0?LB.contre.corpsTir(e,TIR.boule,TIR.boule+D3.RVT.TF):undefined;
  return d<s-.03?{pose:'raise',o:{k:ez(w(d,0,.22)),anim}}:{pose:'counter',o:{k:Math.sin(w(d,s-.03,s+.11)*Math.PI/2)*(1-sm(w(d,H+.45,H+.95))),anim}}};
/* la boule le prend en pleine tête */
A.touche=(ov,t)=>{A.pas(t,ov);const l=A.der();if(!l)return;const v=t-l.okT-A.H;if(v<-.4||v>2.2)return;for(const i of l.em?[LD]:[l.src]){const o={};CTN.coup(o,v+KI,v);addO(ov,i,o)}};
A.nuit=(ser,t)=>{const h=ser.th.find(x=>x.em);if(!h||ser.fin)return 1;const u=loc(h,t);return .3+.7*h.em.reduce((m,[,a])=>m+sm(w(u,a+.1,a+.5)),0)/h.em.length};
return A})();
