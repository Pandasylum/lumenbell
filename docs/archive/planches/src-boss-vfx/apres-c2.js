/* Planche « VFX des boss, lot 8 » · Chapitre II · l'Après (dans l'IIFE du chapitre). Rien de cela n'est dans le jeu.
   Trois règles (modèle : transitions du C3) : ça naît de la matière à l'écran, un seul mouvement long glissé, rien de caché sous un éclair ni dans une coupe.
   Aucune valeur de combat : seulement les cinématiques d'entrée et de fin de phase. Temps de l'Après : table BV.T. */
const BV=(()=>{
  const T={
    nuit:{k:1.15,max:.62,rgb:'3,10,14'},                       /* voile de nuit derrière les personnages (C1 : VFX.nuit) */
    voixIn:{t0:2.2,hold:.6,loin:.34,pres:.66,cross:.6,teinte:.62}, /* approche dans la glace (hold s de plus), puis traversée */
    voixOut:{t0:3.45,chute:1.25,plat:.13,large:.24,coule:[4.75,1.3,52],fin:6.2}};
  let on=true,ecl=0,eclN=0;
  const sm=k=>k*k*(3-2*k),c01=v=>Math.max(0,Math.min(1,v));
  /* --- commun : la nuit se referme derrière les personnages à la place du voile blanc --- */
  function nuit(){
    const fk=gt-(S.flashT||-9),kk=S.mode==='ko'?gt-S.koT:9,a=Math.max(S.cine&&fk>=0&&fk<.45?.55*(1-fk/.45):0,kk>=0&&kk<.5?.5*(1-kk/.5):0,ecl);ecl=eclN;eclN=0;
    if(!on||a<=0)return;const N=T.nuit;
    ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='rgba('+N.rgb+','+Math.min(N.max,a*N.k)+')';ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);ctx.restore()}
  /* --- la Voix, entrée --- */
  const OG=[[0,-128],[34,-96],[54,-48],[56,28],[50,104],[0,98],[-50,104],[-56,28],[-54,-48],[-34,-96]];   /* contour du grand miroir (85-cine-voix.js) */
  /* temps de la maquette pour un temps réel : l'approche s'insère entre 2,2 et 2,4 s, la suite est décalée de hold */
  const tm=t=>{const V=T.voixIn;if(!on||t<V.t0)return t;const d=.2+V.hold;return t<V.t0+d?V.t0+(t-V.t0)*.2/d:t-V.hold};
  function glace(cx,cy,k){ctx.beginPath();OG.forEach((p,i)=>i?ctx.lineTo(cx+p[0]*k,cy+p[1]*k):ctx.moveTo(cx+p[0]*k,cy+p[1]*k));ctx.closePath()}
  function voixIn(t,vp,ox,oy){
    const V=T.voixIn,B=CINE_V.birth,m=tm(t),cx=684+ox,cy=186+oy;
    CV.lagSnap(m,vp);
    fadeAll(.8*(1-clamp((m-2.4)/1.2,0,1)));
    if(m<CINE_V.born.go+CINE_V.born.goD)CV.mirrorBirth(m,ox,oy);
    CV.birthFx(m,ox,oy);
    const ap=sm(c01((t-V.t0)/(.2+V.hold))),cr=c01((m-B.t)/V.cross);   /* approche 0..1, traversée 0..1 */
    if(t<V.t0)return;
    const P=CV.pose('in',m),sc=cr>0?lerp(V.pres,1,eout(cr)):lerp(V.loin,V.pres,ap);
    /* dans la glace, son visage est au centre du miroir ; elle en sort jusqu'à sa place */
    const fp=CV.facePos(P,vp),k2=cr>0?eout(cr):0,ax=lerp(cx,fp.x,k2),ay=lerp(cy-22,fp.y,k2);
    if(cr>0&&once('b')){burst(cx,cy,60,'#e2d2ff',8,1.3,.12);S.shake=8}
    ctx.save();
    if(cr<1){glace(cx,cy,1+cr*cr*7);ctx.clip()}   /* la glace la découpe ; le passage s'ouvre du centre vers les bords */
    S.vPose=P;ctx.save();ctx.translate(ax,ay);ctx.scale(sc,sc);ctx.translate(-fp.x,-fp.y);drawVoice(0,1,m<3.6&&cr>.5?1:0,0);ctx.restore();S.vPose=null;
    /* teinte de la glace sur elle tant qu'elle est derrière, deux reflets nets */
    const tn=V.teinte*(1-ap*.45)*(1-c01(cr*2.2));
    if(tn>0){ctx.fillStyle='rgba(37,102,108,'+tn+')';ctx.fillRect(cx-70,cy-140,140,260);
      ctx.fillStyle='rgba(214,250,238,'+tn*.5+')';ctx.beginPath();ctx.moveTo(cx-40,cy+70);ctx.lineTo(cx-20,cy+70);ctx.lineTo(cx+34,cy-96);ctx.lineTo(cx+22,cy-104);ctx.closePath();ctx.fill();
      ctx.beginPath();ctx.moveTo(cx+6,cy+92);ctx.lineTo(cx+14,cy+92);ctx.lineTo(cx+50,cy-30);ctx.lineTo(cx+46,cy-40);ctx.closePath();ctx.fill()}
    ctx.restore()}
  /* --- la Voix, chute : le visage-miroir a éclaté, la robe est vide ; elle retombe sur l'eau comme une étoffe, puis s'y enfonce --- */
  function voixOut(t,vp,PU){
    const V=T.voixOut;if(t>=V.fin)return;
    const f=c01((t-V.t0)/V.chute),e=f*f,s=eio(c01((t-V.coule[0])/V.coule[1]));
    ctx.save();ctx.beginPath();ctx.rect(-40,-200,W+80,GY+200);ctx.clip();
    ctx.translate(vp.x,GY+s*V.coule[2]);ctx.scale(1+V.large*e,1-(1-V.plat)*e);ctx.rotate(-.05*Math.sin(f*Math.PI));ctx.translate(-vp.x,-GY);
    S.vPose=PU;drawVoice(0,1,0,0);S.vPose=null;ctx.restore();
    /* l'étoffe touche l'eau : trois rides nettes */
    const q=(t-(V.t0+V.chute*.86))/1.5;
    if(q>0&&q<1){ctx.lineWidth=2;for(let i=0;i<3;i++){const r=60+q*150+i*24;ctx.strokeStyle='rgba(200,250,240,'+(.6*(1-q))+')';ctx.beginPath();ctx.ellipse(vp.x,GY+3,r,r*.1,0,0,Math.PI*2);ctx.stroke()}}}
  return{ch:'c2',T,tm,nuit,voixIn,voixOut,ecl:a=>{eclN=Math.max(eclN,a)},set:v=>{on=!!v},get on(){return on}}})();
