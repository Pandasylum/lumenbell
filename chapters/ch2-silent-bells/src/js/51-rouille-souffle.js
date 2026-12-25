/* ================= Le contre du nuage de rouille =================
   Kevin, 25 déc. 2026 : la rouille n'est soufflée que du côté du Veilleur ; elle RESTE du côté de l'Ancien, c'est ce qui rend ses coups difficiles à lire (docs/decisions/2026-12-25-c2-reveils-films.md).
   Un seul élan de bâton pousse le nuage devant lui ; le mur s'arrête avant l'Ancien et se rassoit dans l'éclaircie du jeu (RUST_HALO, rustClear), inchangée ensuite.
   Départ, dégât, durée du contre : ceux du jeu. v : secondes depuis le coup de bâton (S.rust.clr). */
const SOUFFLE=(()=>{const{TAU,vif,H}=CK,T=SOUFFLE_T,cl=v=>v<0?0:v>1?1:v,ez=v=>{v=cl(v);return v*v*(3-2*v)};
  const TN=['#3a1a12','#6d3a26','#a0603c'],CHO=['#7a3a18','#c8702c','#f4b765'],FIN=T.part[0]+T.part[1],pose=v=>ez((v-T.revient[0])/T.revient[1]),reste=v=>1-ez((v-T.part[0])/T.part[1]);let CL=null;   /* CL : l'éclaircie du passage en cours */
  const v_=()=>{const R=S.rust;if(!R||R.clr==null)return null;const v=gt-R.clr;return v>FIN?null:v};
  const front=v=>T.x0+(T.x1-T.x0)*(1-Math.exp(-T.elan*v)),bosse=y=>84*Math.cos((y-290)/540*Math.PI)-26*Math.sin(y*.024+1)+14*Math.sin(y*.061);
  const nu=(c,i,x,y,s,r,al)=>{c.save();c.globalAlpha=al;c.translate(x,y);c.rotate(r);c.scale(i%2?s:-s,s);ANCIEN.put(c,'nu'+i%3,1);c.restore()};
  const clair=()=>{if(CL!=null)return CL;const v=v_();return v==null?1:pose(v)};
  /* deux passages le temps du raccord : le nuage plein, coupé net au front et caché par le mur ; puis l'éclaircie du jeu, à bords doux */
  const coupe=f=>()=>{const v=v_();if(v==null)return f();const c=ctx,F=front(v)+26,D=W+LB.ailes.X+60;c.save();c.beginPath();c.moveTo(D,-200);c.lineTo(F+bosse(-60),-200);for(let y=-60;y<=600;y+=30)c.lineTo(F+bosse(y),y);c.lineTo(D,700);c.closePath();c.clip();c.globalAlpha*=reste(v);CL=0;f();c.restore();const p=pose(v);if(p>.01){c.save();c.globalAlpha*=p;CL=1;f();c.restore()}CL=null};
  /* le mur : le nuage ramassé qui roule, sa poussière fondue, ses lambeaux couchés par le souffle */
  function mur(c,v,F,k){const g=ez(v/.22),n1=LB.lowMem?6:9,pas=594/n1;for(let r=0;r<3;r++)for(let i=0;i<n1;i++){const n=r*9+i,y=-30+i*pas+40*(H(n,3)-.5)+(r%2?33:0),z=(.62+.5*H(n,5))*[1.15,.95,.6][r]*(.45+.55*g);nu(c,n,F+bosse(y)+[95,40,-4][r]+46*(H(n,6)-.5)+12*Math.sin(v*5+n*1.7),y,z,(H(n,7)-.5)*1.1+.35*Math.sin(v*4+n),k*[.9,.8,.62][r])}
    for(let i=0;i<16;i++){const y=-20+i*38,R=(80+60*H(i,15))*(.5+.5*g),x=F+bosse(y)+30*(i%3)-20+14*Math.sin(v*6+i);c.globalAlpha=k*.42;c.drawImage(LB.grands.bouffee(TN,i%4),x-R,y-R,2*R,2*R)}
    const s=1-ez((v-.35)/.5);if(s>0)for(let i=0;i<16;i++){const y=20+430*H(i,31),q=(v*1.9+H(i,32))%1,x=F+bosse(y)-30-190*q,l=(60+70*H(i,33))*(1-q*.4),h=(9+13*H(i,34))*(1-q);if(x<HX+20)continue;c.globalAlpha=k*s*.5*(1-q)*Math.min(1,v*6);c.save();c.translate(x,y);c.scale(l/170,h/90);ANCIEN.put(c,'nu'+i%3,1);c.restore()}c.globalAlpha=1}
  function devant(){const v=v_();if(v==null||S.phase!==1||S.cine)return;const c=ctx,F=front(v);c.save();c.globalCompositeOperation='source-over';
    /* la clarté court derrière le mur */const L=.30*(1-ez(v/1.1));if(L>0){const g=c.createLinearGradient(HX,0,F+60,0);g.addColorStop(0,'rgba(255,206,122,0)');g.addColorStop(.55,`rgba(255,206,122,${L*.6})`);g.addColorStop(1,`rgba(255,232,176,${L})`);c.save();c.beginPath();c.moveTo(HX+30,HY-60);for(let y=-60;y<=600;y+=30)c.lineTo(F+bosse(y)+20,y);c.closePath();c.clip();c.fillStyle=g;c.fillRect(HX,-60,W-HX,660);c.restore()}
    const k=reste(v);if(k>.01)mur(c,v,F,k);
    /* le souffle : virgules d'or couchées, qui rattrapent le mur et s'y perdent */
    for(let i=0;i<9;i++){const q=(v-.035*i)/.62;if(q<=0||q>=1)continue;const y=GY-250+30*i+14*H(i,61),x=HX+70+(T.x1-HX)*vif(q)*(.8+.3*H(i,62)),l=(90+80*H(i,63))*Math.sin(Math.PI*Math.min(1,q*1.1)),h=(3.4+3*H(i,64))*(1-q);c.globalAlpha=.85*(1-q);c.fillStyle=i%3?'#ffd58a':'#fff3cf';c.beginPath();c.moveTo(x+l*.45,y-5);c.quadraticCurveTo(x-l*.1,y-h-7,x-l,y+9);c.quadraticCurveTo(x-l*.1,y+h-7,x+l*.45,y-5);c.fill()}
    c.restore()}
  /* le contre : la lanterne se charge, puis le coup résonne au fond du nuage ; ni étoile, ni colonne, ni voile */
  function contre(){const e=gt-S.cnt.t,A={x:S.orbX,y:S.orbY},c=ctx,B=T.coup*S.cnt.hitAt;c.save();c.globalCompositeOperation='source-over';if(e<B)LB.grands.charge(c,[A.x,A.y],e-.05,B*.76);
    const z=e-S.cnt.hitAt;if(z>0&&z<.9){const p=heartPos();/* le choc éclaire la rouille du dedans, sans montrer l'Ancien */for(let i=0;i<9;i++){const q=z/(.55+.3*H(i,91));if(q>=1)continue;const a=i/9*TAU,d=(20+90*H(i,92))*vif(q),r=(38+30*H(i,93))*(.5+.7*q);c.globalAlpha=.7*(1-q)*Math.min(1,q*9);c.drawImage(LB.grands.bouffee(CHO,i%4),p.x+Math.cos(a)*d*1.2-r,p.y+Math.sin(a)*d-r,2*r,2*r)}c.globalAlpha=1;CK.bris(p.x,p.y,z,{n:14,dir:-1.2,ev:2.8,v:230,r:4,pal:'rouille',pal2:'or',sd:81,lx:60,ly:60,sol:GY+8})}c.restore()}
  ANFX.rust=coupe(ANFX.rust);const voile=coupe(ANFX.haze);ANFX.haze=()=>{voile();devant()};
  return{tons:[TN,CHO],contre,clair}})();
