/* Gestes de combat de l'Ancien : le poids passe d'un pied à l'autre, le torse arme, frappe et encaisse. Tout part des menaces (instants, points d'impact et harpon en vol : ceux du jeu). */
const MG=(()=>{const c1=(x,a,b)=>Math.max(0,Math.min(1,(x-a)/(b-a))),sm=k=>k*k*(3-2*k),vif=k=>1-(1-k)**3,lourd=k=>k*k*k;
  /* clés : [temps, valeur, allure] ; allure : rien = douce, 1 = départ sec, 2 = de plus en plus vite */
  const cle=(t,l)=>{if(t<=l[0][0])return l[0][1];for(let i=1;i<l.length;i++)if(t<=l[i][0]){const k=(t-l[i-1][0])/(l[i][0]-l[i-1][0]),a=l[i][2];return l[i-1][1]+(l[i][1]-l[i-1][1])*(a===1?vif(k):a===2?lourd(k):sm(k))}return l[l.length-1][1]};
  const lp=(a,b,k)=>a+(b-a)*k,mix=(P,n,w,x,y,k)=>{if(k<=0)return;const o=P[n]||[x,y],a=P[w]||0,s=a+k*(1-a);P[n]=[lp(o[0],x,k/s),lp(o[1],y,k/s)];P[w]=s};
  /* le pied : tout le poids sur la jambe lointaine, appuyé sur le harpon planté ; puis il s'abat, genoux, épaules et cloche de tête compris */
  function pied(P,st,a,z){const t=gt,h=z-.17,re=z+1;if(t<a-.05||t>re)return;
    const K=v=>cle(t,[[a,0],[h-.10,v[0]],[h,v[0]*1.08],[z,v[1],2],[z+.09,v[2],1],[z+.34,v[3]],[re-.2,0]]);
    P.hx+=K([-15,3,5,2]);P.sp+=K([.13,-.10,-.15,.03]);P.ps+=K([.20,-.08,-.12,.03]);P.bb+=K([-9,9,17,-4]);P.tete+=K([-.16,.10,.30,-.08]);P.eN+=K([-.30,.05,.34,-.08]);P.eL+=K([.22,-.05,-.30,.06]);P.batt+=K([.2,-.2,-.6,.25]);
    const w=cle(t,[[a,0],[a+.14,1],[z+.5,1],[re,0]]);mix(P,'hF','wF',-178,-120,w);
    const l=cle(t,[[a,0],[h-.08,1],[h,1],[z,0,2]]),r=cle(t,[[z-.02,0],[z+.08,1,1],[z+.32,.35],[re,0]]);mix(P,'hN','wN',176,-168,l);mix(P,'hN','wN',142,-52,r*(1-l));P.main=l>.05||r>.05?.95:P.main;
    if(t<z){const u=cle(t,[[a,0],[h-.08,1],[h,1.05],[z,0,2]]);st.legs=[{dx:0,dy:0,r:0},{dx:-10*Math.sin(Math.PI*Math.min(1,u)),dy:60*u,r:-.30*u}]}}
  /* le harpon : il arme derrière lui, fait un pas, et tout le corps suit le fer ; la main ne le lâche qu'à bout de bras. Puis il hale la chaîne en deux coups de reins */
  function harpon(P,st,h){const t=gt,a=h.t0,w=h.ti-.38,fin=h.ret+.45;if(t<a-.02||t>fin)return;
    const K=(arme,jet,suite)=>cle(t,[[a,0],[w-.24,arme],[w-.12,arme*1.12],[w+.10,jet,1],[w+.30,jet*.86],[h.ti+.35,suite]]);
    P.sp+=K(.17,-.15,-.03);P.ps+=K(-.22,.52,.18);P.hx+=K(22,-24,-6);P.bb+=K(9,7,2);P.tete+=K(-.12,.10,0);P.eL+=K(-.34,.26,0);P.eN+=K(.26,-.30,0);P.batt+=K(-.3,.6,0);
    /* le pas : le pied de devant quitte le sol pendant qu'il arme, et tape au lâcher */
    if(t<h.ti+.5){const s=cle(t,[[a+.12,0],[w-.16,1],[w+.03,0,2]]),x=cle(t,[[a+.12,0],[w-.16,-6],[w+.03,-30],[h.ti,-30],[h.ti+.42,0]]),v=cle(t,[[h.ti,0],[h.ti+.2,1],[h.ti+.42,0]]);st.legs=[{dx:x,dy:26*s+9*v,r:-.16*s},{dx:0,dy:0,r:0}]}
    /* le bras proche se ramasse, poing fermé (jamais devant le cœur), puis part en arrière */
    mix(P,'hN','wN',140,-196,cle(t,[[a+.05,0],[w-.22,1],[w-.08,1],[w+.06,0]]));mix(P,'hN','wN',188,-150,cle(t,[[w-.06,0],[w+.12,1,1],[h.ti+.1,.8],[h.ti+.6,0]]));if(t<h.ti+.4)P.main=.9;
    /* main du harpon : derrière l'épaule, puis en avant ; elle passe au lâcher exactement là où le jeu fait partir le fer */
    if(t<w){const k=c1(t,a,w-.20),f=c1(t,w-.15,w),x=lp(lp(-175,-78,sm(k)),-150,f*f),y=lp(lp(-123,-268,sm(k))-18*Math.sin(Math.PI*k),-218,f*f)+(k>=1&&f<=0?Math.sin(t*46)*1.4:0);mix(P,'hF','wF',x,y,1);P.hang=cle(t,[[a,2.13],[a+(w-a)*.45,2.75],[w-.2,3.30],[w,3.121]])}
    else{const q=(st.thrown&&st.thrown.tip)||{x:-150,y:-218},d=Math.hypot(q.x+150,q.y+218),e=sm(Math.min(1,d/58));let x=lp(-150,-212,e),y=lp(-218,-206,e);
      if(t>w+.16&&t<h.rc-.2){const k=sm(c1(t,w+.2,h.ti+.3));x=lp(x,-172,k);y=lp(y,-196,k)}
      if(t>=h.rc-.2){/* deux tractions : il tend le bras, plante le talon, et arrache */
        const T=[[h.rc-.2,0],[h.rc-.04,-.25],[h.rc+.22,.80,1],[h.p1-.10,.95],[h.p1+.04,1.06,1],[h.p1+.17,.18],[h.p2-.14,.86,1],[h.p2+.05,1.12,1],[h.p2+.28,.55],[h.ret-.12,0]],u=cle(t,T),s=t<h.p2?Math.sin(t*52)*.6*c1(u,.5,.9):0,k=c1(t,h.p2+.15,h.ret-.08);
        x=lp(-172,-104,u)+s;y=lp(-196,-226,u)+s*.7;x=lp(x,-150,sm(k));y=lp(y,-218,sm(k));
        P.sp+=.21*u;P.ps+=.10-.10*u;P.hx+=24*u;P.bb+=10*Math.abs(u);P.tete+=-.16*u;P.eL+=-.20*u;P.batt+=.4*u;
        mix(P,'hN','wN',lp(120,182,c1(u,0,1)),lp(-90,-120,c1(u,0,1)),cle(t,[[h.rc-.15,0],[h.rc+.1,1],[h.p2+.2,1],[h.ret-.1,0]]));P.main=.95;
        if(t<h.ret){const b=cle(t,[[h.rc-.18,0],[h.rc-.05,1],[h.rc+.05,0,2],[h.p1+.10,0],[h.p1+.20,.7],[h.p1+.29,0,2],[h.p2+.35,0],[h.p2+.5,.6],[h.p2+.66,0]]),g=cle(t,[[h.rc-.18,0],[h.rc+.05,-20],[h.p2+.35,-20],[h.p2+.66,0]]);st.legs=[{dx:g,dy:16*b,r:-.18*b+.10*c1(-g,4,20)},{dx:0,dy:0,r:0}]}
        /* il revient : la main le cueille au vol et recule sous le choc */
        const c=cle(t,[[h.ret-.05,0],[h.ret+.05,1,1],[fin,0]]);P.sp+=.08*c;P.hx+=9*c;P.eL+=-.18*c;x+=20*c;y-=4*c}
      P.hang=t<h.ret?3.121:cle(t,[[h.ret,3.121],[fin,2.13]]);const o=cle(t,[[h.ret,1],[fin,0]]);mix(P,'hF','wF',x,y,o)}}
  /* le glas : il frappe sa propre cloche du poing ; tout le corps sonne */
  function glas(P,t0,tw,av){const t=gt,a=av==null?t0:av+.15;if(t<a||t>tw+1.1)return;const u=t-tw,L=cle(t,[[a,0],[tw-.16,1],[tw-.12,1.05],[tw,0,2]]),V=u>0?Math.exp(-u*3.2)*Math.sin(u*15):0;
    P.sp+=.12*L-.10*V;P.ps+=.16*L-.10*cle(u,[[-.02,0],[.05,1,1],[.5,0]]);P.hx+=12*L-9*V;P.bb+=-5*L+7*cle(u,[[-.02,0],[.05,1,1],[.4,0]]);P.eN+=-.45*L;P.eL+=.10*L+.22*V;P.batt+=-.4*L+1.1*V;P.tete+=.10*L-.24*cle(u,[[-.01,0],[.04,1,1],[.22,-.35],[.45,.15],[.7,0]]);
    mix(P,'hN','wN',206,-318,L);mix(P,'hN','wN',4,-282,cle(u,[[-.12,0],[0,1,2],[.05,1],[.16,.55],[.7,0]]));P.main=1}
  function corps(st){if(!M.on||S.cine||S.mode!=='play'||S.phase!==1)return null;const P={ps:0,sp:0,hx:0,bb:0,tete:0,eL:0,eN:0,batt:0};let ok=0;
    for(const h of S.threats){if(h.k==='wave'&&!h.anchor){pied(P,st,h.t0,h.tl);ok=1}else if(h.k==='hpOut'){harpon(P,st,h);ok=1}else if(h.k==='toll'){{const O=S.threats.filter(o=>o.k==='toll'&&o.gid===h.gid&&o.tw<h.tw).map(o=>o.tw);glas(P,h.t0,h.tw,O.length?Math.max(...O):null)};ok=1}}
    return ok?P:null}
  const M={get on(){return MA.on},set on(v){MA.on=v},corps,gestes:[]};return M})();
