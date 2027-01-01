/* ---------- BRU : « la brume » (phase II). Le chef se tasse sur sa masse, tête basse, sans toucher à son bâton ; elle gonfle, ouvre ses bouches et souffle une brume qui fait le tour du Veilleur et remplit le vortex. ---------- */
const BRU=(()=>{const GY=474,A={TON:['#26342f','#5d7469','#9db0a2','#e2ead8']},w=(u,a,b)=>clp((u-a)/((b-a)||1),0,1),sm=x=>x*x*(3-2*x),pls=(u,a,b,c,d)=>u<=a||u>=d?0:u<b?sm((u-a)/(b-a)):u<c?1:1-sm((u-c)/(d-c));
const tous=()=>S.ph===2?S.th.filter(h=>h.k==='brume'):[],loc=(th,t)=>t-th.ti+th.dt,FILE=[2,5,0,8];   /* les égarés de la masse qui soufflent : ceux qui regardent le Veilleur */
const Q=th=>th.q||(th.q={key:'brume'+th.dt,b:th.dt,g1:th.g1,x0:VXb()+196,ton:A.TON,gros:th.gros||1}),VXb=()=>HXF;
const st=(th)=>{const z=x=>x==null?null:x-(th.ti-th.dt);return{b:th.dt,hs:z(th.hs),ch:z(th.vx),res:th.tot!=null?'tot':th.res==='ok'?'ok':th.res?'none':null,rt:th.tot!=null?z(totC3(th)):th.res==='ok'?z(th.okT):th.res?z(th.mT):null}};
const fin=th=>th.dt-dgv().act-.35;
A.actif=t=>tous().some(h=>{const u=loc(h,t);return u>h.bou-.75&&u<h.dt+.9});
const tasse=t=>tous().reduce((m,h)=>Math.max(m,pls(loc(h,t),h.bou-.7,h.bou-.05,fin(h)+.1,fin(h)+.75)),0),souffle=t=>tous().reduce((m,h)=>Math.max(m,pls(loc(h,t),h.bou-.05,h.bou+.2,fin(h),fin(h)+.3)),0);
/* la masse prend son air (elle enfle), puis le rend en tremblant */
A.gonfle=t=>{const a=tous().reduce((m,h)=>Math.max(m,pls(loc(h,t),h.bou-.7,h.bou-.08,h.bou-.02,h.bou+.35)),0),s=souffle(t);if(a<=0&&s<=0)return;const k=.065*a+s*(.022+.012*Math.sin(t*17));X.translate(712,GY);X.scale(1+k*1.1,1+k*.75);X.translate(-712,-GY)};
A.bouche=(i,t)=>{const k=souffle(t);return FILE.includes(i)?k*(.92+.08*Math.sin(t*23+i)):k*.5};
A.pose=(P,t,lp,IDLE)=>{const k=tasse(t);if(k<=0)return P;const s=souffle(t),I=IDLE,T=Object.assign({},I,{hip:[10,-112+3*Math.sin(t*19)*s],lean:.5,kN:[-54,-60],hF:[-6,-72],eF:[44,-62],eN:[-92,-62],hN:P.hN,sa:P.sa,pl:P.pl,hd:.62,jaw:.05,eyes:.45,cape:.1});return lp(P,T,k)};
A.peint=(t,dos,CR)=>{for(const th of tous()){const u=loc(th,t),q=Q(th),s=st(th);
  if(s.res==='ok'){const d=t-th.okT;if(d<FL.H+1.8){if(d<FL.H||!th.cb)th.cb=[CR.head[0]-4,CR.head[1]];D3.RVT.vise('brume',th.cb);D3.RVT.passe(X,'brume',d,FL.H,t,dos);if(!dos&&d>=FL.H)SO.frappe(X,th.cb,d-FL.H,th.gros?112:96,83,GY)}continue}
  if(!dos){/* de chaque bouche, la brume coule jusqu'au sol puis file vers lui */const B=[[],[],[]],f=fin(th)+.45;for(const [n,i]of FILE.entries()){const m=RAM.BOUCHE[i];if(!m)continue;for(let j=0;j<26;j++){const h=rndS(n*40+j+7),a=h(),b=h(),t0=th.bou+j*.052+a*.05;if(t0>f-.5)break;const D=.62+.1*a,v=(u-t0)/D;if(v<=0||v>=1)continue;const e=v*v*.45+v*.55,E=[q.x0-10,HYF-44-30*b],M=[Math.min(m[0]-30,lerp(m[0],E[0],.75)),m[1]+14+16*b],p=bz2(m,M,E,e);B[j%3].push([p[0],p[1],(7+17*Math.pow(e,.6)*(.7+.5*b))*Math.min(1,v*9)*(1-.6*w(v,.82,1)),n*30+j])}}
    X.save();X.globalAlpha*=.78;B.forEach((L,k)=>LB.matiere.masse(X,A.TON,L,[.34,.5,.62][k],.85));X.restore()}
  D3.CER.brume(X,u,q,s,dos);}};
A.der=()=>tous().filter(h=>h.res==='ok').pop();
return A})();
