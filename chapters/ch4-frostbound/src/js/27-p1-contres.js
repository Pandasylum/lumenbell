/* ---------- NS1 : phase I. Un contre par sort paré, le souffle des trois Frères, leurs éclats, la boule, la naissance du mur ---------- */
const NS1=(()=>{const N=FEU4,sin=Math.sin,cos=Math.cos;const B3=P=>u=>[G4.bz(P,0,u),G4.bz(P,1,u)];
/* le dernier sort paré décide du chemin du feu */
const der=b=>{let k=null;for(const q of b.c)if(q.th<=(b.tc||0)+.05&&(!k||q.th>k.th))k=q;return k?k.k:'gel'};
const CH={gel:(a,b)=>[a,[a[0]+8,VY+22],[b[0]-34,VY+34],b],lance:(a,b)=>[a,[lerp(a[0],b[0],.33),lerp(a[1],b[1],.33)-6],[lerp(a[0],b[0],.66),lerp(a[1],b[1],.66)-4],b],pages:(a,b)=>[a,[lerp(a[0],b[0],.3),a[1]-64],[lerp(a[0],b[0],.62),b[1]+58],b],boule:(a,b)=>[a,[a[0]+8,a[1]-104],[b[0]-6,b[1]-112],b],mur:(a,b)=>[a,[lerp(a[0],b[0],.4),a[1]+40],[lerp(a[0],b[0],.7),b[1]+20],b]};
const LARGE={gel:11,lance:8,pages:9,boule:12,mur:15};
function contre(c,b,T,L0,l,d,st,o){const k=der(b),P=(CH[k]||CH.gel)(L0,l),X=B3(P),w=LARGE[k]||15;
  if(!b.bar&&d>-.16&&d<.34){const u1=d<0?Math.pow(cl((d+.16)/.16),.85):1,u0=es((d+.07)/.24);N.flux(c,X,u=>w*(.35+.9*u),u0,u1,T,{dents:d<0?1:.4,vol:8,v:4})}
  if(d<0)return;const g=b.bar?1.3:1,sol=VY+7;
  /* la lanterne de glace cède, la flamme y prend, se gonfle, puis se pose : on lui rend sa lumière, on ne le casse pas */
  if(k==='gel'&&!b.bar)N.fonte(c,lerp(L0[0],l[0],.5),VY+12,d,Math.abs(l[0]-L0[0])*.42,1.1);
  N.bouffee(c,l[0],l[1]-14,d-.08,{n:8,d:40*g,r:12*g,monte:70,vie:1.05,seed:b.i+3,vent:-10,a:-1.2,ouv:1.9});
  N.debris(c,l[0],l[1],d,{n:Math.round(12*g),v:230*g,s:.36*g,dir:-.9,ouv:3,sol,vie:1.18,seed:90+b.i,ech:.4});
  const ga=1-Math.pow(1-cl(d/.13),3),re=1-es((d-.42)/.6),bat=1+.9*Math.exp(-d*7)*ga,h=54*g*ga*re*bat;
  if(h>3){N.flux(c,u=>[l[0]+sin(u*4-T*9)*5*u+(1-Math.exp(-d*5))*0,l[1]+12-h*u],u=>30*Math.pow(u+.05,.55)*Math.pow(1-u*.94,1.15)*g*(.5+.3*bat)*Math.min(1,h/46),0,1,T,{v:3.2,vol:5,n:9,dents:.75,monte:22});
    if(o.chest)N.accroche(c,[[o.chest[0]-14,o.chest[1]+20,20],[o.chest[0]-2,o.chest[1]+2,15]],T,es((d-.12)/.15)*(1-es((d-.5)/.35)),b.i+4)}
  N.braises(c,l[0],l[1]-10,d,{n:Math.round(14*g),R:84*g,dir:-Math.PI/2,ouv:2.8,seed:95+b.i,vie:1.1});
  if(o.chest){N.debris(c,o.chest[0]+10,o.chest[1]-16,d-.1,{n:7,v:130,s:.36,dir:-.7,ouv:1.8,sol,vie:1,seed:120+b.i,ech:.7});G4.paquets(c,o.chest[0]+8,o.chest[1]-14,d-.06,40,120+b.i)}}
/* ---- rage : trois haleines qui se tressent, s'écrasent sur le dôme et coulent autour ; le givre gagne la dalle */
function haleine(c,T,srcs){const R=S.f.r1,d=T-(R.h0-.6),cd=es((T-R.cond)/.9)*(1-es((T-(R.h1+.1))/.5));
  /* l'air se charge : les flocons sont aspirés vers les bouches */
  if(cd>0)srcs.forEach((m,k)=>{for(let i=0;i<7;i++){const q=(T*1.15+i*.143+k*.2)%1,a=2.4+i*.55+k,D=62*(1-q)*(1-q);c.fillStyle=i%3?'#d9eef0':'#8fc8da';c.globalAlpha=cd*sin(Math.PI*q)*(d<0?1:.5);const x=m[0]-8+cos(a+q*1.4)*D,y=m[1]-1+sin(a+q*1.4)*D*.7,z=3.4*(1-q*.6);c.beginPath();c.moveTo(x+cos(a)*z*2,y+sin(a)*z*1.4);c.lineTo(x-sin(a)*z*.5,y+cos(a)*z*.5);c.lineTo(x-cos(a)*z,y-sin(a)*z*.7);c.lineTo(x+sin(a)*z*.5,y-cos(a)*z*.5);c.fill()}c.globalAlpha=1});
  if(d<0||T>R.h1+1.6)return;const f=cl(d/.6),fr=f*f*(3-2*f),tl=es((T-R.h1)/.42),al=1-es((T-R.h1-.3)/.45),r0=(LB.DOME_FX.r+8)*colleC4(R,T),cx=VX+r0-13,cy=VY-56,f2=es((d-.48)/.3);
  /* givre qui prend au pied du dôme, et y reste après */
  const gi=es((d-.6)/1.3)*(1-es((T-R.h1-1)/.6));if(gi>0)for(let i=0;i<9;i++){const u=i/8,a=lerp(-.35,1.05,u),x=VX+cos(a)*(r0+4+8*(i%2)),y=VY+4+sin(a)*17;G4.gPt(c,i,x,y+3,(.36+.2*((i*5)%3)/2)*gi,gi)}
  if(al>0&&tl<.99){const pou=8*sin(T*31);
   srcs.forEach((m,k)=>{const P=[[m[0]-6,m[1]],[m[0]-74,m[1]+12+sin(T*5+k*2)*12],[cx+104,cy+(k-1)*22+sin(T*6+k*2.1)*13],[cx+4,cy+(k-1)*9]];N.flux(c,B3(P),u=>5+26*Math.pow(u,.8)-k*2,tl,Math.max(tl,fr),T+k*.37,{tons:N.FROID,al,v:3.4,vol:7,monte:-6,dents:fr<1?1.1:.4})});
   if(f2>0){/* la nappe se fend sur la garde et file au-dessus et au ras du sol */
     const V=Math.min(1,tl*1.02),haut=u=>{const a=-.4-u*2.15,r=r0+3+7*sin(u*3);return[VX+cos(a)*r-Math.max(0,u-.6)*150,VY+sin(a)*r+Math.max(0,u-.6)*-20]},bas=B3([[cx+2,cy+14],[cx+16,cy+82],[cx-70,cy+84],[cx-350,cy+58]]);
     N.flux(c,haut,u=>(17-9*u)*(1+.3*sin(u*15-T*17)),V,Math.max(V,f2),T*1.2,{tons:N.FROID,al:al*.9,v:4,n:17,vol:12,monte:0,dents:1.4,couches:3,roule:.5});
     N.flux(c,bas,u=>(14-5*u)*(1+.3*sin(u*13-T*15)),V,Math.max(V,f2),T*1.3+.4,{tons:N.FROID,al:al*.8,v:4,n:15,vol:9,monte:4,dents:1.4,couches:3,roule:.5});
     N.masse(c,cx,cy,(25+pou*.35)*(1-tl),T*2,{tons:N.FROID,fx:.25,fy:-.5,n:15,al,jn:3});N.debris(c,cx,cy,(T*1.7)%.55,{n:5,v:230,s:.24,dir:-.4,ouv:3.2,vie:.55,seed:7+Math.floor(T*1.7),ech:.8});
     for(let i=0;i<4;i++){const q=(T*1.6+i*.25)%1;N.volute(c,VX-r0*.7-q*190,VY+10-q*8+4*sin(i*3),(8+16*q),i*3,al*.7*sin(Math.PI*q),N.NEI)}}
   /* éclats de givre charriés dans le flot */
   for(let i=0;i<9;i++){const u=(T*1.9+i*.137)%1;if(u>fr||u<tl)continue;const m=srcs[i%3],e=u*u*(3-2*u);N.bloc(c,4+i%4,lerp(m[0]-10,cx+10,u),lerp(m[1]+4,cy,e)+sin(i*2.4+u*5)*20*sin(Math.PI*u),Math.PI+.3*sin(i+T*8),.34*al)}}}
/* éclat de rage : une vraie écharde, taillée, qui tourne sur son axe et se brise en morceaux */
function eclat(c,a,z,s,d,k,T){const an=Math.atan2(z[1]-a[1],z[0]-a[0]),X=u=>[lerp(a[0],z[0],u),lerp(a[1],z[1],u)-26*sin(Math.PI*u)];
  if(s<0&&s>-1.3){const g=es((s+1.3)/1.1);N.bloc(c,4+k,a[0],a[1],an+.25*(1-g)+Math.PI,1.25*g)}
  if(s>=0&&s<1){const u=s*s,p=X(u),q=X(Math.min(1,u+.02));N.flux(c,X,v=>3+10*v,Math.max(0,u-.5),u,T,{tons:N.FROID,al:.9,vol:5,dents:.3,v:3});N.bloc(c,4+k,p[0],p[1],Math.atan2(q[1]-p[1],q[0]-p[0])+Math.PI,1.3+.35*u)}
  if(d>=0&&d<1.3){N.bouffee(c,z[0],z[1],d,{n:9,d:58,r:13,tons:N.NEI,monte:4,vie:.55,seed:k+5,a:-.4,ouv:4});if(d<.5){LB.fx.gerbe(c,z[0],z[1],Math.max(.001,d/.5),26,112,'#bfe6ea',k+2);LB.fx.gerbe(c,z[0],z[1],Math.max(.001,d/.42),14,88,'#fbfff6',k+6)}N.debris(c,z[0],z[1],d,{n:15,v:330,s:.62,dir:-.75,ouv:2.4,sol:VY+7,vie:1.3,seed:30+k});N.bouffee(c,z[0],z[1],d,{n:5,d:34,r:10,tons:N.NEI,monte:-10,vie:.7,seed:k})}}
/* ---- boule de neige tassée : la lumière reste du côté de la lune, les mottes et les creux roulent avec elle */
const mottes=(()=>{const L=[];for(let i=0;i<14;i++)L.push([i*2.399,.12+.8*Math.sqrt(((i*.618)%1)),.7+.9*FEU4.HZ(i,3),i%5===0?0:1+i%2]);return L})();
function boule(c,x,y,r,rot,flat){if(r<1.5)return;c.fillStyle='rgba(8,26,66,.42)';c.beginPath();c.ellipse(x-r*.25,y+1,r*1.25,r*.24,0,0,TAU);c.fill();c.save();c.translate(x,y-r*flat);c.scale(1,flat);
  const n=17,bd=k=>{c.beginPath();for(let i=0;i<=n;i++){const q=i%n,a=rot+q/n*TAU,m=rot+(i-.5)/n*TAU,R=r*k*(.95+.1*FEU4.HZ(q,1)),M=r*k*(1.02+.13*FEU4.HZ(q,2));i?c.quadraticCurveTo(cos(m)*M,sin(m)*M,cos(a)*R,sin(a)*R):c.moveTo(cos(a)*R,sin(a)*R)}c.closePath()};
  bd(1);c.fillStyle='#3f7aa8';c.fill();c.save();c.clip();
  /* modelé : ventre dans l'ombre, flanc, dos de lune ; bords de coups de pinceau, pas de cercle */
  const pan=(ox,oy,R,col,s)=>{c.fillStyle=col;c.beginPath();for(let i=0;i<=11;i++){const q=i%11,a=q/11*TAU+s,m=(i-.5)/11*TAU+s,z=R*(.93+.12*FEU4.HZ(q,s*10|0));i?c.quadraticCurveTo(ox+cos(m)*R*1.1,oy+sin(m)*R*1.1,ox+cos(a)*z,oy+sin(a)*z):c.moveTo(ox+cos(a)*z,oy+sin(a)*z)}c.fill()};
  pan(r*.16,-r*.18,r*.94,'#76abc9',rot*.2);pan(r*.27,-r*.31,r*.76,'#b3d7df',rot*.25+1);pan(r*.38,-r*.44,r*.5,'#e9f6f1',rot*.3+2);
  /* creux et mottes, écrasés vers le bord : la sphère tourne */
  for(const [a0,d,z,t] of mottes){const a=a0+rot,X=cos(a)*d*r,Y=sin(a)*d*r,ec=Math.sqrt(Math.max(.08,1-d*d)),li=cos(a+.85)*d,w=r*.17*z;c.save();c.translate(X,Y);c.rotate(a);c.scale(ec,1);c.rotate(-a);
    if(t===1){/* creux : l'ombre au fond, la lèvre éclairée en face */c.rotate(a0);c.fillStyle=li>.1?'#86b7cf':li>-.35?'#4f8ab2':'#2b5f8c';c.beginPath();c.moveTo(-w*1.5,w*.1);c.quadraticCurveTo(-w*.7,-w*.62,w*.2,-w*.42);c.quadraticCurveTo(w*1.1,-w*.5,w*1.5,w*.12);c.quadraticCurveTo(w*.3,w*.5,-w*1.5,w*.1);c.fill();c.fillStyle=li>.1?'#fbfff6':li>-.35?'#a9d2dd':'#5b93b8';c.beginPath();c.moveTo(-w*1.4,w*.18);c.quadraticCurveTo(w*.2,w*.62,w*1.5,w*.16);c.quadraticCurveTo(w*.3,w*.95,-w*1.4,w*.18);c.fill()}
    else if(t){/* motte tassée : plaque claire, arête et dessous d'ombre */c.rotate(a0*1.7);c.fillStyle=li>.1?'#9cc9d7':li>-.35?'#5f98bb':'#336995';c.beginPath();c.moveTo(-w*1.2,w*.35);c.lineTo(-w*.8,-w*.5);c.lineTo(w*.5,-w*.75);c.lineTo(w*1.25,w*.1);c.lineTo(w*.5,w*.7);c.closePath();c.fill();c.fillStyle=li>.1?'#ffffff':li>-.35?'#a9d2dd':'#5f98bb';c.beginPath();c.moveTo(-w*1.1,w*.05);c.lineTo(-w*.75,-w*.55);c.lineTo(w*.5,-w*.78);c.lineTo(w*1.1,-w*.05);c.lineTo(w*.2,w*.22);c.closePath();c.fill()}
    else N.bloc(c,(a0*3|0)&3,0,0,a0+rot,r*.0125*z);c.restore()}
  c.restore();c.save();c.beginPath();c.rect(-r*.55,-r*1.3,r*2.2,r*1.55);c.clip();c.translate(r*.035,-r*.045);bd(1);c.restore();c.restore()}
/* ce qu'elle arrache et sème en roulant */
function sillage(c,x,y,r,v,T,q){if(v<=0)return;for(let i=0;i<7;i++){const u=(T*2.1+i*.143)%1,X=x+r*(.35+1.7*u),Y=y-r*(.25+1.1*u*(1-u)*2.2*(.5+FEU4.HZ(i,4)));N.volute(c,X,Y,r*(.2+.24*u),i*2,v*.85*(1-u)*Math.min(1,u*8),N.NEI)}
  N.debris(c,x+r*.3,y-r*.2,(T*1.6)%.62,{n:5,v:170,s:.012*r,dir:-.9,ouv:1.3,sol:y+3,vie:.62,seed:3+Math.floor(T*1.6)%40,ech:.2});N.debris(c,x+r*.3,y-r*.2,(T*1.6+.31*1.6)%.62,{n:4,v:150,s:.011*r,dir:-1.1,ouv:1.2,sol:y+3,vie:.62,seed:50+Math.floor(T*1.6+.5)%40,ech:.2})}
/* naissance du mur : la dalle se soulève en blocs, la glace la crève, de la neige fine coule des flancs */
function nait(c,x,y,d,k,g){if(d<0)return;N.debris(c,x,y+4,d,{n:9,v:290,s:.62,ouv:1.9,sol:y+10,vie:1.25,seed:g,ech:.35});N.debris(c,x,y+4,d-.3,{n:6,v:210,s:.4,ouv:2.2,sol:y+10,vie:1,seed:g+9,ech:.8});
  if(d<1.1)for(let i=0;i<6;i++){const u=cl((d-.05*i)/.9);if(u<=0||u>=1)continue;const s=i%2?1:-1;N.volute(c,x+s*(14+52*Math.sqrt(u)*(.6+FEU4.HZ(i,g))),y+8-9*u,(6+12*u)*k,i+g,.9*Math.pow(1-u,1.1),N.NEI)}
  G4.paquets(c,x,y-70*k,d-.45,64,g)}
return{contre,haleine,eclat,boule,sillage,nait}})();
