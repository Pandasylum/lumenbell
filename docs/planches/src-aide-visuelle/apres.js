/* Planche « Aide visuelle sort par sort » : l'Après. Une seule pièce commune, écrite comme elle le serait dans shared/ (LB.cue) :
   une frise au-dessus du Veilleur. Les marques glissent de la droite vers le trait ; chaque marque dit le geste :
   losange plein = appuyer (bloquer, esquiver) ; losange + bande = tenir tant que la bande passe le trait ;
   bande + éclat = relâcher à l'éclat ; losange creux en pointillé = ne rien faire.
   La case claire à droite du trait = la fenêtre du geste (plus large en Facile). Toute la série est visible d'avance.
   AV.T : réglages. Un adaptateur par chapitre (AV_MARKS) lit les sorts en cours ; rien d'autre ne change dans le jeu. */
const AV=(()=>{
  /* v2 : la frise est une pièce taillée de la DA (monture de pierre sombre en biseau, assise, touche et liseré clair, comme les cases du HUD) ;
     les marques sont des éclats taillés à facettes (assise sombre, masse, touche claire), aucun halo, aucun dégradé. */
  const T={lead:1.35,L:190,h:12,pad:36,tail:.22,cap:9,capIn:11,fade:.18,y:208,skew:5,
    pale:'#fff3d6',paleLo:'#d9c08e',still:'#8f88a8',lis:'rgba(255,226,190,.55)'};
  let on=true,P=null;
  const cl=(v,a,b)=>v<a?a:v>b?b:v;
  const rgb=h=>{h=h.replace('#','');if(h.length===3)h=h.replace(/./g,'$&$&');const n=parseInt(h,16);return[n>>16&255,n>>8&255,n&255]};
  const mix=(a,b,k)=>'rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*k)).join(',')+')';
  const pal=()=>{if(P)return P;const cs=getComputedStyle(document.documentElement),g=(n,d)=>{const v=(cs.getPropertyValue(n)||'').trim();return /^#[0-9a-f]{3,6}$/i.test(v)?rgb(v):rgb(d)};
    const w=g('--ward','#ffc15a'),n=g('--night','#0b0d16'),m=g('--matter','#2a2740');
    return P={w:mix(w,n,0),wLo:mix(w,n,.45),wHi:mix(w,[255,255,255],.5),
      bed:mix(m,n,.72),bedHi:mix(m,n,.35),bedLo:mix(n,[0,0,0],.35),zone:mix(m,[255,255,255],.16),zoneIn:mix(w,m,.55)}};
  /* formes taillées */
  const para=(c,x,y,w,h,k)=>{c.beginPath();c.moveTo(x+k,y);c.lineTo(x+w+k,y);c.lineTo(x+w-k,y+h);c.lineTo(x-k,y+h);c.closePath()};
  const gem=(c,x,y,r,lo,mid,hi)=>{const q=r*.7;
    c.fillStyle=lo;c.beginPath();c.moveTo(x,y-r);c.lineTo(x+q,y);c.lineTo(x,y+r);c.lineTo(x-q,y);c.closePath();c.fill();             /* assise */
    c.fillStyle=mid;c.beginPath();c.moveTo(x,y-r);c.lineTo(x+q,y);c.lineTo(x,y+r*.3);c.lineTo(x-q,y);c.closePath();c.fill();          /* masse */
    c.fillStyle=hi;c.beginPath();c.moveTo(x,y-r);c.lineTo(x-q,y);c.lineTo(x-q*.2,y-r*.1);c.closePath();c.fill()};                      /* touche, côté lanterne */
  const burst=(c,x,y,r,lo,mid,hi)=>{const st=(R,f)=>{c.fillStyle=f;c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4-Math.PI/2,q=i%2?R*.34:R*(i%4?0.8:1);c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath();c.fill()};
    st(r+2,lo);st(r,mid);c.fillStyle=hi;c.beginPath();c.moveTo(x,y-r);c.lineTo(x-r*.24,y-r*.24);c.lineTo(x-r*.8,y);c.lineTo(x,y);c.closePath();c.fill()};
  /* marks : [{a, b, g, w}] a = secondes avant le début du geste, b = avant sa fin (a = b pour un appui), g = tap | hold | rel | still, w = fenêtre (s) */
  function track(c,cx,y,marks,act,held){
    const C=pal(),v=(T.L-T.pad)/T.lead,x0=cx-T.L/2,xl=x0+T.pad,xr=x0+T.L,h=T.h,my=y+h/2,k=T.skew;
    const M=marks.filter(m=>m.b>-T.tail&&m.a<T.lead).sort((p,q)=>p.a-q.a);if(!M.length)return;
    const pt=m=>m.g==='rel'?m.b:m.a;
    const nx=M.find(m=>pt(m)>=0&&m.g!=='still')||M[0],w=nx.w||act,zw=Math.min(w*v,T.L-T.pad);
    const inZ=M.some(m=>m.g!=='still'&&pt(m)>=0&&pt(m)<=(m.w||act));
    const first=Math.min(...M.map(m=>m.a)),last=Math.max(...M.map(m=>m.b));
    const al=cl((T.lead-first)/T.fade,0,1)*cl((last+T.tail)/T.fade,0,1);
    c.save();c.globalAlpha=al;
    /* la monture : pierre sombre en biseau, bouts en pointe, assise dessous, liseré dessus */
    c.fillStyle=C.bedLo;c.beginPath();c.moveTo(x0-10,my+1);c.lineTo(x0+k,y-2);c.lineTo(xr+k,y-2);c.lineTo(xr+10,my+1);c.lineTo(xr-k,y+h+3);c.lineTo(x0-k,y+h+3);c.closePath();c.fill();
    para(c,x0,y,T.L,h,k);c.fillStyle=C.bed;c.fill();
    c.save();para(c,x0,y,T.L,h,k);c.clip();
    c.fillStyle=C.bedHi;c.fillRect(x0-k,y,T.L+2*k,3);                                           /* touche haute */
    for(let i=0;i<7;i++){const tx=x0+12+i*27+(i%2)*6;c.fillStyle=i%3?'rgba(255,255,255,.05)':'rgba(0,0,0,.22)';c.fillRect(tx,y+3+(i%3)*2,9+(i%2)*5,1.5)}   /* touches de pinceau */
    /* la fenêtre du geste : dalle plus claire, s'allume quand une marque y entre */
    para(c,xl,y+1,zw,h-2,k*.8);c.fillStyle=inZ?C.zoneIn:C.zone;c.fill();
    c.restore();
    c.fillStyle=T.lis;para(c,x0,y,T.L,1.2,0);c.fill();                                           /* liseré clair, bord tourné vers la lanterne */
    /* les bandes de tenue : une lame mate, assise dessous, liseré dessus */
    for(const m of M){if(m.g!=='hold'&&m.g!=='rel')continue;
      const xa=Math.max(xl+m.a*v,x0+3),xb=Math.min(xl+m.b*v,xr-2);if(xb<=xa)continue;const live=m.a<=0&&m.b>=0&&held;
      c.fillStyle=live?T.paleLo:C.wLo;para(c,xa,my-3.5,xb-xa,7,2);c.fill();
      c.fillStyle=live?T.pale:C.w;para(c,xa+.8,my-3.5,xb-xa,4.5,1.3);c.fill();
      c.fillStyle=live?'#fff':C.wHi;para(c,xa+1.6,my-3.5,xb-xa,1.2,.4);c.fill()}
    /* le trait : une aiguille taillée, pointe en bas */
    c.fillStyle=C.bedLo;c.beginPath();c.moveTo(xl-4.5,y-8);c.lineTo(xl+4.5,y-8);c.lineTo(xl+4.5,y-3);c.lineTo(xl,y+h+6);c.lineTo(xl-4.5,y-3);c.closePath();c.fill();
    c.fillStyle=T.paleLo;c.beginPath();c.moveTo(xl-2.5,y-6.5);c.lineTo(xl+2.5,y-6.5);c.lineTo(xl+2.5,y-3);c.lineTo(xl,y+h+3);c.lineTo(xl-2.5,y-3);c.closePath();c.fill();
    c.fillStyle=T.pale;c.beginPath();c.moveTo(xl-2.5,y-6.5);c.lineTo(xl,y-6.5);c.lineTo(xl,y+h+3);c.lineTo(xl-2.5,y-3);c.closePath();c.fill();
    /* les marques */
    const edge=x=>cl((xr-x)/18,0,1);
    for(const m of M){const t=pt(m),x=xl+t*v;if(x>xr+4)continue;
      const f=t<0?cl(1+t/T.tail,0,1):edge(x),zin=t>=0&&t<=(m.w||act);if(f<=0||x<x0-2)continue;
      c.globalAlpha=al*f;const r=zin?T.capIn:T.cap;
      if(m.g==='still'){gem(c,x,my,T.cap+1.5,C.bedLo,C.bedLo,C.bedLo);gem(c,x,my,T.cap-1,C.bed,C.bed,C.bedHi);          /* creux : la pierre évidée, un filet froid */
        c.strokeStyle=T.still;c.lineWidth=1.3;c.beginPath();c.moveTo(x,my-T.cap);c.lineTo(x+T.cap*.7,my);c.lineTo(x,my+T.cap);c.lineTo(x-T.cap*.7,my);c.closePath();c.stroke();continue}
      if(m.g==='rel'){if(zin)burst(c,x,my,r+1,C.bedLo,T.pale,'#fff');else burst(c,x,my,r+1,C.bedLo,C.w,C.wHi)}
      else{gem(c,x,my,r+2.2,C.bedLo,C.bedLo,C.bedLo);if(zin)gem(c,x,my,r,T.paleLo,T.pale,'#fff');else gem(c,x,my,r,C.wLo,C.w,C.wHi)}}
    c.restore()}
  return{T,track,set(v){on=!!v},get on(){return on}}})();

/* ---------- adaptateurs : ce que chaque chapitre donne à la frise ---------- */
const AV_ALL=()=>({
c1(){
  const tap=(t,w)=>({a:t,b:t,g:'tap',w});
  const p1=()=>{if(G.mode!=='play')return;const b=G.boss,s=b.s,A=HD('block').act,m=[];
    const SW=['sw1w','sw1','swgap','sw2w','sw2','sw3g','sw3w','sw3'],i=SW.indexOf(s);
    if(i>=0){let t=-b.t,n=0;const max=DIFF.hard?3:2;for(let j=i;j<SW.length;j++){t+=T[SW[j]]||0;const hit=/^sw\d$/.test(SW[j])?+SW[j][2]:0;if(hit&&hit<=max)m.push(tap(t,A))}}
    else if(G.fy&&(['fy_roar','fy_t','fy_j','fy_gap','rk_t','rk_j'].includes(s)||b.fyb)){const F=G.fy,q=F.seq;
      const dur=(c,k)=>c==='j'?(k?T.fyg:0)+T.fyt+.3:c==='r'?1.05:(q[k-1]==='b'?.3:.45)+T.flo;
      let t,k=F.i;
      if(s==='fy_roar'){t=1-b.t;k=-1}
      else t=s==='fy_gap'?T.fyg-b.t+T.fyt+.3:s==='fy_t'?T.fyt-b.t+.3:s==='fy_j'?.3-b.t:s==='rk_t'?.5-b.t+.55:s==='rk_j'?.55-b.t:s==='fl_in'?(b.fli||T.fli)-b.t+T.flo:s==='fl_out'?T.flo-b.t:null;
      if(t!=null){if(k>=0)m.push(tap(t,q[k]==='j'||q[k]==='r'?A:T.flwin));for(let j=k+1;j<q.length;j++){t+=dur(q[j],j);m.push(tap(t,q[j]==='j'||q[j]==='r'?A:T.flwin))}}}
    else if(s==='fl_in'||s==='fl_out')m.push(tap(s==='fl_in'?(b.fli||T.fli)-b.t+T.flo:T.flo-b.t,T.flwin));
    else if(s==='windup'||s==='strike'){const sk=b.sk||T.strike;m.push(tap(s==='windup'?T.windup-b.t+sk:sk-b.t,A))}
    AV.track(ctx,PX,DECK-AV.T.y,m,A,false);LB.drawRecoveryBar(ctx,PX,DECK,G.pl)};
  const hits=(S_,x,y,ry,g)=>{if(S_.mode!=='play')return;const a=S_.atk,p=S_.pl,A=HD(g).act;
    if(a&&p.s!=='counter')AV.track(ctx,x,y,a.hits.filter(h=>!h.done).map(h=>tap(h.at-a.t,A)),A,false);
    LB.drawRecoveryBar(ctx,x,ry,p)};
  const o1=drawHints,o2=drawHints2,o3=drawHints3;
  drawHints=function(){if(AV.on)p1();else o1()};
  drawHints2=function(){if(AV.on)hits(Q,QH[0],QH[1]-95-70,QH[1]+44,'dodge');else o2()};
  drawHints3=function(){if(AV.on)hits(R,PX,DECK-AV.T.y,DECK,'block');else o3()}},
c2(){
  const o=drawHelp;
  drawHelp=function(){if(!AV.on){o();return}if(S.mode!=='play')return;const m=[],A=PT().act;
    for(const th of S.threats){if(th.done)continue;
      if(th.hold){if(th.ta!=null&&th.tb!=null)m.push({a:th.ta-gt,b:th.tb-gt,g:'hold'});continue}
      if(th.ti==null)continue;
      m.push({a:th.ti-gt,b:th.ti-gt,g:th.real===false?'still':'tap'})}
    AV.track(ctx,HX,GY-CUE_Y[S.phase]-6,m,A,S.pl.s==='act');
    if(!S.cine)LB.drawRecoveryBar(ctx,HX,GY,S.pl)}},
c3(){
  const o=drawScene;
  drawScene=function(c,now){o(c,now);if(!AV.on||S.mode!=='play')return;const k=c.canvas.width/W,m=[],A=dgv().act,t=now;
    for(const th of S.th){if(th.res)continue;const d=th.ti-t;
      if(th.g==='tap'||th.g==='block')m.push({a:d,b:d,g:'tap'});
      else if(th.g==='rose')m.push({a:d,b:d,g:'still'});
      else if(th.g==='pass')m.push({a:(th.hs!=null?th.hs:th.ti-(th.w||.6))-t,b:d,g:'hold'});
      else if(th.g==='rel')m.push({a:(th.hs!=null?th.hs:th.ti-A-REL.min-.3)-t,b:d,g:'rel'})}
    c.save();c.setTransform(k,0,0,k,0,0);AV.track(c,HXF,HYF-AV.T.y-14,m,A,!!S.held);LB.drawRecoveryBar(c,HXF,HYF,S.pl);c.restore()}}
});
AV_ALL()[PL_CH]();
/* Avant = l'aide d'aujourd'hui, cochée ; Après = la frise seule (les repères d'aujourd'hui sont éteints) */
LB.help.on=()=>!AV.on;LB.help.locked=()=>false;
