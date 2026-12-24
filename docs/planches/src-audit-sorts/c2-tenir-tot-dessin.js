/* C2, les vagues de la Voix et de l'Ancien se tiennent (planche audit-c2-tenir-tot, idée de Kevin, 23 déc. 2026). Même arrivée qu'aujourd'hui (ti) ; ensuite la vague ne se brise plus : elle passe par-dessus le dôme, ou à travers lui, et continue.
   dur : temps à tenir, vague ordinaire ; fond : la grande lame ; ecart : du dernier instant tenu au coup suivant ; attend : la leçon l'arrête au bord du dôme ; queue : part de la vague qui doit avoir quitté le dôme, en hauteurs ; tasse : ce que la lame de fond perd de hauteur en passant. */
const TV={dur:{easy:.42,normal:.6,hard:.6},fond:{easy:.7,normal:1,hard:1},ecart:.45,attend:.26,queue:.9,queueF:1.5,tasse:[.25,.5],vise:1.4,cles:['t0','tl','ti','ts','ta','tb','rc','p1','p2','ret']};
/* la série telle que la verrait le jeu : vagues tenues, coups suivants poussés s'ils tombent à moins de `ecart` de la fin du tenir */
const tenirsVagues=(T,K)=>{const L=T.filter(x=>x.k==='lame');const V=x=>x.k==='wail'||x.k==='wave'||x.k==='lame'&&L.indexOf(x)<2;T=T.slice().sort((a,b)=>(a.ti||a.t0)-(b.ti||b.t0));let d=0,fin=-99;
  for(const x of T){if(d&&x.k!=='rafter'&&x.k!=='lame')for(const k of TV.cles){if(typeof x[k]==='number')x[k]+=d}else if(d){x.ti+=d;if(x.tb)x.tb+=d}
    if(x.real===false||x.ti==null)continue;const e=Math.max(0,fin+TV.ecart-x.ti);if(e>0){d+=e;if(x.k==='rafter'||x.k==='lame'){x.ti+=e;if(x.tb)x.tb+=e;x.pousse=e}else for(const k of TV.cles)if(typeof x[k]==='number')x[k]+=e}
    if(V(x)){const g=x.k==='lame'?L.indexOf(x):0,u=(g?TV.fond:TV.dur)[K];Object.assign(x,{hold:true,vg:g,ta:x.ti,tb:x.ti+u,ts:x.tl||x.ti-.6,dir:x.ill?1:-1,pas:(g?TV.fond:TV.dur).normal});x.D=x.tb-x.ts;fin=x.tb}}
  return T};
/* le prochain coup est-il une vague ? c'est lui qui décide du geste */
NV.D.vise=()=>{const a=h=>h.hold?h.ta:h.ti,L=S.threats.filter(h=>!h.done&&h.real!==false&&h.ti!=null&&(h.hold?gt<=h.tb:h.ti>gt-.02)).sort((p,q)=>a(p)-a(q))[0];return!!L&&!!L.hold&&L.ta-gt<TV.vise};
NV.D.TV=TV;NV.D.tenirs=tenirsVagues;
{const D=NV.D,DX=()=>LX-686,DY=()=>GY-G;
  /* f(o) dessine dans le repère du jeu ; la vague est posée sur la courbe du dôme, ou telle quelle s'il n'y en a pas */
  const porte=(g,z,haut,ep,f)=>{ctx.save();ctx.translate(DX(),DY());const ok=D.porte(ctx,g-DX(),z-DX(),haut,u=>ep(u+DX()),o=>{const c=ctx;ctx=o;o.save();o.translate(-DX(),-DY());f();o.restore();ctx=c});ctx.restore();if(!ok)f()},
    hors=f=>{ctx.save();ctx.translate(DX(),DY());if(D.k()>.06)D.coupe(ctx);ctx.translate(-DX(),-DY());f();ctx.restore()},
    /* l'eau qui claque au bord du dôme quand elle monte dessus */
    bord=(th,t0,s)=>{const u=(gt-t0)/.5;if(u<0||u>1||D.k()<.2)return;const d=th.dir===1?-1:1,x=HX+d*(DM.R+4);ctx.save();ctx.fillStyle=th.k==='wail'?'#e9e1ff':'#dff6ee';ctx.beginPath();for(let i=0;i<16;i++){const a=PI*.5-d*(.1+.9*H1(i,3)),v=(90+150*H1(i,4))*s,X=x+Math.cos(a)*v*u,Y=GY-6-Math.sin(a)*v*u+260*u*u*s,r=(1.2+2.6*H1(i,5))*(1-u)*s;ctx.moveTo(X+r,Y);ctx.arc(X,Y,r,0,TAU)}ctx.fill();ctx.restore()};
  /* la vague de larmes : la même, à la vitesse du jeu jusqu'à lui, puis au pas du tenir */
  D.larmes=th=>{const Wl=SP.wail,sc=wailSrc(th),x0=sc.x0,d=-th.dir,m=Wl.reach+Wl.edge,xe=HX+d*m,k=(gt-th.tl)/(th.ti-th.tl),h1=128,v=(m+DM.R+TV.queue*h1)/th.pas,e=gt-th.ti,x=k<1?lerp(x0,xe,k):xe-d*v*e,fin=th.dir===1?1-eio(clamp((x-HX-DM.R-h1)/300,0,1)):1,hw=lerp(36,h1,eout(clamp((gt-th.tl)/.6,0,1)))*fin;if(hw<5||x<-h1*2||x>W+h1*2)return;
    for(let i=0;i<2;i++)wxRide(x0,(gt-th.tl)/.9-i*.16,70,.9,'200,170,255');hors(()=>WX.wail(th,x,hw,fin));const s=hw/100,p=33*s*d,g=x+p+(d>0?-150:-300)*s,z=x+p+(d>0?300:150)*s;porte(g,z,hw*1.75,u=>hw*prof((u-x-p)*d/hw),()=>tearWave(x,hw,th.ill,Math.min(1,fin*2),gt));bord(th,th.ti-.12,1)};
  /* la vague de rouille : elle ralentit en touchant le dôme, passe, et sort à gauche */
  D.rouille=th=>{const h1=86*(th.big?1.35:1),T=th.ti-th.tl,k=clamp((gt-th.tl)/T,0,1),x1=HX+40,v=(40+DM.R+TV.queue*h1)/th.pas,a=650,m0=(x1-a)*.7,m1=-v*T,k2=k*k,k3=k2*k,x=gt<th.ti?(2*k3-3*k2+1)*a+(k3-2*k2+k)*m0+(3*k2-2*k3)*x1+(k3-k2)*m1:x1-v*(gt-th.ti),h=lerp(14,h1,eout(k));if(x+h*2.8<0)return;
    porte(x-h*1.2,x+h*3.2,h*1.5,u=>h*prof((u-x)/h),()=>drawWave(x,h,1));bord(th,th.ti-.16,1.1);if(th.res==='hit'&&!th.wf){th.wf=1;S.shake=Math.max(S.shake,13);MUSIC.fx('rumble')}};
  /* lame de fond : i, 0 la première vague, 1 la grande ; w l'heure de la scène, h l'impact, front et gr ceux du jeu (0,88 de la hauteur à l'impact). 0 : comme aujourd'hui, 1 : elle passe, 2 : elle l'a touché */
  D.fond=(c,L,i,w,h,front,gr)=>{const th=L.th.find(q=>q.vg===i&&q.hold);if(!window.__AP||!th)return 0;const e=(w-h)*L.f,g0=e<0?gr:(i?330:180)*.88,q=clamp(e/th.pas,0,1),hf=g0*(1-TV.tasse[i]),v=(83+DM.R+TV.queueF*hf)/th.pas;gr=g0*(1-TV.tasse[i]*q*q*(3-2*q));const x=(e<0?front:HX+83-v*e)+gr*.5;if(x+gr*2.8>0){c.save();c.translate(0,-6);const f=ctx;ctx=c;porte(x-gr*1.2,x+gr*3.2,gr*1.5,u=>gr*prof((u-x)/gr),()=>drawWave(x,gr,1));bord(th,th.ti-.08,i?1.9:1.4);ctx=f;c.restore()}return th.res==='hit'?2:1};
  /* la planche que porte la grande lame retombe plus tard : le temps du tenir, puis `ecart` */
  D.retard=(L,u)=>{const p=L.th.find(q=>q.pousse&&q.k==='lame');return p&&u>6.8?6.8+(u-6.8)/(1+p.pousse/L.f):u}}
