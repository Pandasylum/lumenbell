/* ================= 4. Le contre du nuage de rouille =================
   Départ du contre, clarté gagnée et impact (1,25 s) : ceux du jeu. Un seul élan de bâton pousse tout le nuage devant lui ; il découvre l'Ancien, qui recule en se protégeant.
   Ensuite le nuage revient du fond et reprend la place qu'il occupe aujourd'hui dans le jeu. */
const VENT=(()=>{const COUP=.76,FR=930,HIT=1.25,RET=2.7,REV=1.5;let t0=null,Sx=null;
  const u_=()=>{if(!X2.on)return null;if(S!==Sx){Sx=S;t0=null}if(S.phase!==1||S.cine)return null;if(S.cnt&&S.cnt.spell==='rust')t0=S.cnt.t;if(t0==null)return null;const u=gt-t0;return u<0||u>RET+REV+.2?null:u};
  const front=u=>u<COUP?-1e4:210+FR*(u-COUP)*(1.02-.02*u),bosse=y=>84*Math.cos((y-290)/540*Math.PI)-26*Math.sin(y*.024+1)+14*Math.sin(y*.061);
  const rc=rustClear;rustClear=()=>{const u=u_();return u!=null&&u<RET?0:rc()};
  const rd=rustDens;rustDens=()=>{const u=u_();return u!=null&&u>=RET?rd()*ez2((u-RET)/REV):rd()};
  const bord=(c,F)=>{c.beginPath();c.moveTo(1400,-200);c.lineTo(F+bosse(-60),-200);for(let y=-60;y<=600;y+=30)c.lineTo(F+bosse(y),y);c.lineTo(1400,700);c.closePath()};
  const TN=['#3a1a12','#6d3a26','#a0603c'];
  /* le bourrelet : tout le nuage ramassé en un mur qui roule */
  const nu=(c,i,x,y,s,r,al)=>{c.save();c.globalAlpha=al;c.translate(x,y);c.rotate(r);c.scale(i%2?s:-s,s);ANCIEN.put(c,'nu'+i%3,1);c.restore()};
  const mur=(c,u,F,k)=>{const v=ez2((u-COUP)/.22);for(let r=0;r<3;r++)for(let i=0;i<9;i++){const n=r*9+i,y=-30+i*66+40*(hz2(n,3)-.5)+(r%2?33:0),z=(.62+.5*hz2(n,5))*[1.15,.95,.6][r]*(.45+.55*v),x=F+bosse(y)+[95,40,-4][r]+46*(hz2(n,6)-.5)+12*Math.sin(u*8+n*1.7);if(x-170*z>1000)continue;nu(c,n,x,y,z,(hz2(n,7)-.5)*1.1+.35*Math.sin(u*6+n),k*[.9,.8,.62][r])}
    /* fondu : une poussière douce passe devant les volutes et noie leur bord */
    for(let i=0;i<16;i++){const y=-20+i*38,R=(80+60*hz2(i,15))*(.5+.5*v),x=F+bosse(y)+30*(i%3)-20+14*Math.sin(u*7+i);if(x-R>1000)continue;c.globalAlpha=k*.42;c.drawImage(G2.bouffee(TN,i%4),x-R,y-R,2*R,2*R)}c.globalAlpha=1;
    /* lambeaux arrachés, étirés dans le sens du souffle */
    for(let i=0;i<16;i++){const y=20+430*hz2(i,31),q=((u-COUP)*1.9+hz2(i,32))%1,x=F+bosse(y)-30-190*q,l=(60+70*hz2(i,33))*(1-q*.4),h=(9+13*hz2(i,34))*(1-q);if(x<HX+20)continue;c.globalAlpha=k*.5*(1-q)*Math.min(1,(u-COUP)*6);c.save();c.translate(x,y);c.scale(l/170,h/90);ANCIEN.put(c,'nu'+i%3,1);c.restore()}c.globalAlpha=1};
  const dessine=f=>function(){const u=u_();if(u==null||u<COUP||u>=RET)return f.apply(this,arguments);const F=front(u);if(F>1120)return;ctx.save();bord(ctx,F+26);ctx.clip();f.apply(this,arguments);ctx.restore()};
  ANFX.rust=dessine(ANFX.rust);const hz_=dessine(ANFX.haze);
  ANFX.haze=function(){hz_.apply(this,arguments);const u=u_();if(u==null||u<COUP||u>COUP+1.5)return;const F=front(u);src(c=>{
    /* la clarté court derrière le nuage */const L=.30*(1-ez2((u-COUP)/1.1));if(L>0){const g=c.createLinearGradient(HX,0,Math.min(F,980)+60,0);g.addColorStop(0,'rgba(255,206,122,0)');g.addColorStop(.55,`rgba(255,206,122,${L*.6})`);g.addColorStop(1,`rgba(255,232,176,${L})`);c.save();c.beginPath();c.moveTo(HX+30,HY-60);for(let y=-60;y<=600;y+=30)c.lineTo(F+bosse(y)+20,y);c.closePath();c.clip();c.fillStyle=g;c.fillRect(HX,-60,W,H+120);c.restore()}
    if(F<1120)mur(c,u,F,1);
    /* le souffle : longues virgules d'or couchées, qui rattrapent le mur */
    for(let i=0;i<9;i++){const q=(u-COUP-.035*i)/.62;if(q<=0||q>=1)continue;const y=GY-250+30*i+14*hz2(i,61),x=HX+70+760*vf2(q)*(.7+.3*hz2(i,62)),l=(110+90*hz2(i,63))*Math.sin(Math.PI*Math.min(1,q*1.1)),h=(3.4+3*hz2(i,64))*(1-q);c.globalAlpha=.85*(1-q);c.fillStyle=i%3?'#ffd58a':'#fff3cf';c.beginPath();c.moveTo(x+l*.45,y-5);c.quadraticCurveTo(x-l*.1,y-h-7,x-l,y+9);c.quadraticCurveTo(x-l*.1,y+h-7,x+l*.45,y-5);c.fill()}c.globalAlpha=1;
    /* planches et écailles emportées au ras du pont */
    for(let i=0;i<5;i++){const v=u-COUP-.03-.11*i;if(v<0||v>1.1)continue;const x=HX+80+44*i+(600+260*hz2(i,71))*v,y=GY-6-(70+90*hz2(i,72))*Math.sin(Math.PI*Math.min(1,v/.9));if(x>1010)continue;c.save();c.translate(x,y);c.scale(1,.35+.65*Math.abs(Math.cos(v*9+i)));plancheCale(0,0,v*(7+6*hz2(i,73)),30+46*hz2(i,74),1);c.restore()}
    /* la rouille arrachée à sa carapace file derrière lui */
    const w=u-1.02;if(w>0&&w<1.1)for(let i=0;i<46;i++){const d=.35*hz2(i,81),q=(w-d)/.6;if(q<=0||q>=1)continue;const x=620+170*hz2(i,82)+260*q,y=GY-40-250*hz2(i,83)-30*Math.sin(q*3)+60*q*q,r=(2+4.5*hz2(i,84))*(1-q*.6);c.save();c.translate(x,y);c.rotate(q*11+i);c.fillStyle=['#8a4423','#c2703a','#5a2a18'][i%3];c.fillRect(-r,-r*.5,2*r,r);c.restore()}
    /* le torse prend le coup */const z=u-HIT;if(z>0&&z<.5){const p=heartPos();glowC(p.x,p.y,130,'255,200,112',.6*(1-z/.5))}})};
  /* le contre : ni étoile, ni colonne, ni voile */
  const k0=ANFX.counter;ANFX.counter=k=>{const u=u_();if(u==null||!S.cnt||S.cnt.spell!=='rust')return k0(k);src(c=>{if(u<COUP)S.parts.length=0;if(u<COUP)G2.charge(c,[S.orbX,S.orbY],u-.05,.58);if(u<COUP+.3){const q=ez2(u/.55)*(1-ez2((u-COUP)/.3));glowC(S.orbX,S.orbY,60+90*q,'255,206,120',.8*q)}})};
  const db=damageBoss;damageBoss=function(n){const f=X2.on&&S.cnt&&S.cnt.spell==='rust';db(n);if(f){S.flashHit=0;S.rings=[];S.parts.length=0}};
  const kc=kingCounterFx;kingCounterFx=function(c){const p=S.parts.length;kc(c);if(X2.on&&c.spell==='rust')S.parts.length=Math.min(S.parts.length,p)};
  /* un grand balayage du bâton, de derrière lui jusqu'au bout du bras */
  const A=[[0,-1.42],[.22,-2.0],[.55,-2.62],[COUP-.10,-2.72],[COUP+.05,-.10,1],[1.35,-.22],[1.9,-.5],[2.5,-1.42]],B=[[0,0],[.25,-.06],[.55,-.2],[COUP-.10,-.23],[COUP+.05,.26,1],[1.35,.2],[2.4,0]];
  const ra=riposteArm;riposteArm=function(){ra();const u=u_();if(u!=null&&S.cnt&&S.cnt.spell==='rust'){S.heroPose={staffA:cle2(u,A),lean:cle2(u,B)};S.heroAnim=null}};
  /* l'Ancien : le souffle le prend de face ; il se cache derrière son bras, ses pieds labourent le pont */
  const ac=AG.corps;AG.corps=st=>{const b=ac(st),u=u_();if(u==null||u>3.1)return b;const k=l=>cle2(u,l),X=1.06,P={ps:0,sp:0,hx:0,bb:0,tete:0,eL:0,eN:0,batt:0},f=1-ez2((u-2.3)/.7),tr=u>X&&u<1.75?1:0;
    const g=k([[X-.02,0],[X+.55,46,1],[2.2,46],[2.9,0]]);
    P.ps=f*k([[X-.05,0],[X+.12,.42,1],[1.8,.34],[2.3,.12]]);P.sp=f*(k([[X-.05,0],[X+.12,.26,1],[1.8,.20],[2.3,.05]])+tr*Math.sin(u*49)*.012);P.bb=f*k([[X-.05,0],[X+.14,20,1],[1.8,14],[2.3,4]]);P.hx=g+f*k([[X-.05,0],[X+.12,14,1],[2.2,0]]);
    P.tete=f*(k([[X-.05,0],[X+.10,.55,1],[X+.3,.34],[1.8,.40],[2.3,-.2],[2.6,0]])+tr*Math.sin(u*41)*.03);P.eL=f*k([[X,0],[X+.1,-.45,1],[1.9,-.25],[2.4,0]]);P.eN=f*k([[X,0],[X+.1,.5,1],[1.9,.3],[2.4,0]]);P.batt=u>X?Math.exp(-(u-X)*1.8)*Math.sin((u-X)*14)*.9:0;
    const pas=u>2.2?Math.sin(Math.PI*cl2((u-2.2)/.7)):0;st.legs=[{dx:g,dy:-9*pas,r:0},{dx:g*1.05,dy:0,r:-.05*f*(u>X?1:0)}];
    P.hN=[k([[X-.1,150],[X+.1,-40,1],[1.85,-34],[2.4,130]]),k([[X-.1,-130],[X+.1,-262,1],[1.85,-256],[2.4,-140]])];P.wN=k([[X-.14,0],[X+.06,1,1],[1.9,1],[2.4,0]]);
    P.hF=[k([[X-.1,-150],[X+.14,-120,1],[1.9,-128],[2.4,-150]]),k([[X-.1,-120],[X+.14,-64,1],[1.9,-70],[2.4,-120]])];P.wF=k([[X-.1,0],[X+.12,1,1],[1.9,.9],[2.5,0]]);P.main=u<2?.6:.4;return P};
  /* sillons laissés par ses pieds dans le pont */
  const ms=ANFX.murSol;ANFX.murSol=()=>{ms();const u=u_();if(u==null||u<1.06)return;const a=1-ez2((u-3)/.8);src(c=>{c.globalAlpha=.7*a;c.strokeStyle='#0a0f12';c.lineCap='round';for(const[x,y]of[[652,GY+3],[742,GY+13]]){const g=46*vf2(cl2((u-1.06)/.5));for(let j=0;j<3;j++){c.lineWidth=2.4-.5*j;c.beginPath();c.moveTo(x-22,y+j*4);c.lineTo(x-22+g,y+j*4+1);c.stroke()}}})};
  return{u:u_}})();
