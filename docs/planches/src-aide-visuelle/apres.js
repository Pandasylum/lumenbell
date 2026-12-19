/* Planche « Aide visuelle sort par sort » : l'Après. Une seule pièce commune, écrite comme elle le serait dans shared/ (LB.cue) :
   une frise au-dessus du Veilleur. Les marques glissent de la droite vers le trait ; chaque marque dit le geste :
   losange plein = appuyer (bloquer, esquiver) ; losange + bande = tenir tant que la bande passe le trait ;
   bande + éclat = relâcher à l'éclat ; losange creux en pointillé = ne rien faire.
   La case claire à droite du trait = la fenêtre du geste (plus large en Facile). Toute la série est visible d'avance.
   AV.T : réglages. Un adaptateur par chapitre (AV_MARKS) lit les sorts en cours ; rien d'autre ne change dans le jeu. */
const AV=(()=>{
  const T={lead:1.35,L:184,h:10,pad:34,tail:.22,cap:8,capIn:10,fade:.18,y:206,
    strip:'rgba(9,11,20,.8)',edge:'rgba(255,255,255,.16)',zone:'rgba(255,255,255,.11)',zoneIn:'rgba(255,244,214,.34)',line:'#f4ead8',
    pale:'#fff6dc',still:'#a9a0c2',dark:'rgba(9,11,20,.9)'};
  let on=true,ward=null;
  const cl=(v,a,b)=>v<a?a:v>b?b:v;
  const wardCol=()=>ward||(ward=(getComputedStyle(document.documentElement).getPropertyValue('--ward')||'').trim()||'#ffc15a');
  const loz=(c,x,y,r)=>{c.beginPath();c.moveTo(x,y-r);c.lineTo(x+r*.72,y);c.lineTo(x,y+r);c.lineTo(x-r*.72,y);c.closePath()};
  const star=(c,x,y,r)=>{c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4-Math.PI/2,q=i%2?r*.38:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath()};
  /* marks : [{a, b, g, w}] a = secondes avant le début du geste, b = avant sa fin (a = b pour un appui), g = tap | hold | rel | still, w = fenêtre (s) */
  function track(c,cx,y,marks,act,held){
    const v=(T.L-T.pad)/T.lead,x0=cx-T.L/2,xl=x0+T.pad,xr=x0+T.L,h=T.h,my=y+h/2;
    const M=marks.filter(m=>m.b>-T.tail&&m.a<T.lead).sort((p,q)=>p.a-q.a);if(!M.length)return;
    const pt=m=>m.g==='rel'?m.b:m.a;                                   /* l'instant du geste */
    const nx=M.find(m=>pt(m)>=0&&m.g!=='still')||M[0],w=nx.w||act,zw=Math.min(w*v,T.L-T.pad);
    const inZ=M.some(m=>m.g!=='still'&&pt(m)>=0&&pt(m)<=(m.w||act));
    const first=Math.min(...M.map(m=>m.a)),last=Math.max(...M.map(m=>m.b));
    const al=cl((T.lead-first)/T.fade,0,1)*cl((last+T.tail)/T.fade,0,1);  /* la frise arrive et repart en fondu */
    c.save();c.globalAlpha=al;
    c.fillStyle=T.strip;c.fillRect(x0,y,T.L,h);c.fillStyle=T.edge;c.fillRect(x0,y,T.L,1);
    c.fillStyle=inZ?T.zoneIn:T.zone;c.fillRect(xl,y+1,zw,h-2);
    c.fillStyle=T.line;c.fillRect(xl-1,y-4,2,h+8);c.globalAlpha=al*.55;c.fillRect(xl+zw-1,y-2,1,h+4);c.globalAlpha=al;
    const W_=wardCol();
    const edge=x=>cl((xr-x)/16,0,1);
    for(const m of M){if(m.g!=='hold'&&m.g!=='rel')continue;                 /* les bandes d'abord */
      const xa=Math.max(xl+m.a*v,x0+2),xb=Math.min(xl+m.b*v,xr);if(xb<=xa)continue;
      const live=m.a<=0&&m.b>=0;
      c.fillStyle=live&&held?T.pale:W_;c.globalAlpha=al*(live?1:.8);c.fillRect(xa,my-3,xb-xa,6);
      c.fillStyle='rgba(255,255,255,.35)';c.fillRect(xa,my-3,xb-xa,1);c.globalAlpha=al}
    for(const m of M){const t=pt(m),x=xl+t*v;if(x>xr+4)continue;
      const k=t<0?cl(1+t/T.tail,0,1):edge(x),zin=t>=0&&t<=(m.w||act);if(k<=0||x<x0-2)continue;
      c.globalAlpha=al*k;
      if(m.g==='still'){c.save();c.setLineDash([3,3]);c.lineWidth=1.6;c.strokeStyle=T.still;loz(c,x,my,T.cap);c.stroke();c.restore();continue}
      const r=zin?T.capIn:T.cap;
      if(m.g==='rel'){c.fillStyle=T.dark;star(c,x,my,r+3.5);c.fill();c.fillStyle=zin?T.pale:W_;star(c,x,my,r+1.5);c.fill()}
      else{c.fillStyle=T.dark;loz(c,x,my,r+2);c.fill();c.fillStyle=zin?T.pale:W_;loz(c,x,my,r);c.fill();
        c.fillStyle='rgba(255,255,255,.45)';c.beginPath();c.moveTo(x,my-r);c.lineTo(x+r*.72,my);c.lineTo(x,my-r*.25);c.closePath();c.fill()}}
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
