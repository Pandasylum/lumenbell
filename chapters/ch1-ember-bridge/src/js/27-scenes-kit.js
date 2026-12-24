/* ===== outils des scènes à caméra libre (planche docs/planches/c1-spectacle.html, validée le 24 décembre) : seconde vie, sortie de la Fonderie, raccord de l'intro ===== */
const SCN=(()=>{const {choc,sin,cos,lerp}=DEF,CAL={};
 LB.mem.set('c1-scene',{uses:[],free:()=>{for(const n in CAL){LB.mem.zero(CAL[n]);delete CAL[n]}}});
 /* calque de travail, vide, aux dimensions de l'image (ailes comprises) et dans le repère de c ; repère : null = pixels bruts */
 function calque(n,c,repere=true){LB.mem.use('c1-scene');const o=CAL[n]||(CAL[n]=document.createElement('canvas')),w=LB.ailes.rw(c.canvas),h=c.canvas.height;if(o.width!==w||o.height!==h){o.width=w;o.height=h}
  const x=o.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,w,h);if(repere)vers(x,c);return x}
 /* donne à un calque le repère de c */
 function vers(x,c){const T=c.getTransform();x.setTransform(T.a,T.b,T.c,T.d,T.e+(LB.ailes.rw(c.canvas)-c.canvas.width)/2,T.f)}
 const colle=(c,x,a)=>{c.save();LB.ailes.raw(c);if(a!=null)c.globalAlpha=a;c.drawImage(x.canvas,0,0);c.restore()};
 /* caméra : z, centre x, y ; S : secousses [instant, force, durée]. Mouvement réduit : plan fixe */
 function cam(c,k,S,t){const q=reduce?{z:1,x:480,y:270}:k,s=reduce||!LB.access.get('shake')?0:Math.max(0,...S.map(([a,f,d])=>f*choc(t,a,d,0)));c.translate(480+sin(t*83)*s*.55,270+cos(t*71)*s);c.scale(q.z,q.z);c.translate(-q.x,-q.y)}
 const borne=(z,x,y)=>({z,x:Math.max(480/z,Math.min(960-480/z,x)),y:Math.max(270/z,Math.min(540-270/z,y))});
 /* voile plein écran ; eclair : le même, adouci par le réglage des éclairs */
 const voile=(c,col,a)=>{if(a<=0)return;c.save();c.setTransform(dpr,0,0,dpr,0,0);c.globalAlpha=Math.min(1,a);c.fillStyle=col;c.fillRect(0,0,W,H);c.restore()},eclair=(c,col,a)=>voile(c,col,a*LB.access.voile());
 return{calque,vers,colle,cam,borne,voile,eclair,libere:()=>{for(const n in CAL)LB.mem.zero(CAL[n])}}})();
