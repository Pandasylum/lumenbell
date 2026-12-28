/* ---------- LB.vol : peinture en volume, à côté de LB.da (planche docs/planches/hub-menus.html, décision docs/decisions/2026-12-21-hub-menus.md) ----------
   Tout se cuit une fois dans un calque, jamais à chaque image : solides de révolution en pierres ou ardoises (revol, arete), piton, récif, crête, lune, nuées.
   decoupe / visible / serre / pose : un calque ne dessine que ce qui se voit (vide et parties cachées par un calque de devant exclus), à image égale. */
LB.vol=(()=>{
const {TAU,cl,ez,lp,rn,mk,lg,poly,brush:B}=LB.da;
const rgb=h=>typeof h==='string'?[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)):h;
const mx=(a,b,k)=>{a=rgb(a);b=rgb(b);return[0,1,2].map(i=>Math.round(a[i]+(b[i]-a[i])*k))};
const css=(a,o)=>'rgba('+rgb(a).join(',')+','+(o==null?1:o)+')';
const ramp=(R,v)=>{v=cl(v)*(R.length-1);const i=Math.min(R.length-2,v|0);return mx(R[i],R[i+1],v-i)};
const teinte=(R,c,k)=>R.map(a=>mx(a,c,k));
/* solide de révolution vu en perspective : prof(y) rayon ; rangs de pierres (ou d'ardoises) posés sur l'ellipse que voit un œil à la hauteur eye, distance D */
function revol(c,o){const r=rn(o.seed||7),{prof,y0,y1,eye,D,R}=o,s=o.side||1,sag=(y,q)=>q*(y-eye)/D,pt=(th,y)=>{const q=prof(y);return[Math.sin(th)*q,y+Math.cos(th)*sag(y,q)]};
  const lum=o.lum||((th)=>{const n=Math.sin(th)*s;return .15+.13*Math.cos(th)+.8*Math.pow(Math.max(0,(n-.18)/.82),1.5)});
  const S=new Path2D(),N=8,H2=Math.PI/2;for(let i=0;i<=N;i++){const y=lp(y0,y1,i/N),p=pt(-H2,y);i?S.lineTo(...p):S.moveTo(...p)}for(let i=1;i<=N;i++)S.lineTo(...pt(-H2+Math.PI*i/N,y1));for(let i=1;i<=N;i++)S.lineTo(...pt(H2,lp(y1,y0,i/N)));for(let i=1;i<=N;i++)S.lineTo(...pt(H2-Math.PI*i/N,y0));S.closePath();
  c.fillStyle=css(ramp(R,.02));c.fill(S);const J=o.j==null?.45:o.j,no=o.bruit==null?.16:o.bruit;
  for(let y=y0;y>y1+.4;){const h=Math.min(o.hh*(.86+r()*.28),y-y1),ya=y-J*.5,yb=y-h+J*.5,ra=Math.max(1.5,prof(ya));let a=-H2-r()*o.sw/ra;
    while(a<H2){const w=o.sw*(.65+r()*.7)/ra,g=J*.5/ra,A=Math.max(-H2,a+g),Z=Math.min(H2,a+w-g);a+=w;if(Z-A<.03)continue;const m=(A+Z)/2,v=lum(m,y)+(r()-.5)*no;
      const p=[pt(A,ya),pt(A,yb),pt(m,yb),pt(Z,yb),pt(Z,ya),pt(m,ya)];if(o.ecaille){const q=pt(m,ya);p[5]=[q[0],q[1]+o.hh*.22]}
      /* taille : chaque pierre dessinée par le chapitre, sur la courbe */if(o.taille){o.taille(c,(u,k)=>pt(lp(A,Z,u),lp(ya,yb,k)),Math.max(3,(Z-A)*ra*Math.cos(m)),ya-yb,v,s,(m*50|0)+y*7);continue}
      poly(c,p,css(ramp(R,v)));
      if(v>.34||r()<.25){c.strokeStyle=css(ramp(R,v+.24),.75);c.lineWidth=J*1.1;c.beginPath();c.moveTo(...p[1]);c.lineTo(...p[2]);c.lineTo(...p[3]);c.stroke()}
      if(r()<.3){const u=.25+r()*.5,q=pt(lp(A,Z,u),lp(ya,yb,.3+r()*.4));c.strokeStyle=css(ramp(R,v+(r()<.5?.12:-.12)),.7);c.lineWidth=J*1.5;c.beginPath();c.moveTo(q[0]-1.5,q[1]);c.lineTo(q[0]+1.5,q[1]-.4);c.stroke()}}
    y-=h}
  return{S,pt,sag}}
/* anneau clair (arête vue) d'un solide : demi-ellipse avant */
function arete(c,rv,y,R,s,k,w){const {pt}=rv;for(let i=0;i<14;i++){const a=-Math.PI/2+Math.PI*i/14,b=a+Math.PI/14,n=Math.sin((a+b)/2)*s;c.strokeStyle=css(ramp(R,(.38+.62*Math.max(0,n))*k));c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(...pt(a,y));c.lineTo(...pt(b,y));c.stroke()}}
/* piton rocheux à facettes, sous une tour : éclats verticaux, plateau clair, flanc de lune et flanc d'ombre ; se perd en bas dans fond */
function piton(c,o){const r=rn(o.seed),{w,h,R}=o,s=o.side,A=[];for(let i=0;i<o.n;i++){const u=(i+.5)/o.n*2-1;A.push({x:u*w*(.86+r()*.2),z:Math.sqrt(Math.max(0,1-u*u))*.6+r()*.5,q:w*(.24+r()*.16)})}
  poly(c,[[-w*.95,o.y+6],[w*.95,o.y+6],[w*1.75,o.y+h],[-w*1.75,o.y+h]],css(ramp(R,.17)));
  A.sort((a,b)=>a.z-b.z);A.forEach((e,i)=>{const top=o.y+(e.z-.3)*h*.14+Math.abs(e.x)/w*h*.12+r()*h*.05,l=e.x-e.q,d=e.x+e.q,cr=e.x+(r()-.5)*e.q*.9,bx=e.x*1.55,bw=e.q*1.7,bot=o.y+h,mid=lp(top,bot,.45+r()*.15),
      L=[[l,top+3],[cr,top+h*.05],[lp(cr,bx,.5)+(r()-.5)*4,mid],[bx+(cr-e.x),bot],[bx-bw,bot],[lp(l,bx-bw,.45)-r()*3,mid]],D=[[cr,top+h*.05],[d,top+2],[lp(d,bx+bw,.45)+r()*3,mid],[bx+bw,bot],[bx+(cr-e.x),bot],[lp(cr,bx,.5),mid]];
    const vl=s<0?.5+r()*.14:.13+r()*.07,vd=s>0?.5+r()*.14:.13+r()*.07;poly(c,L,css(ramp(R,vl)));poly(c,D,css(ramp(R,vd)));
    /* facettes secondaires */
    const F=s>0?D:L,G=s>0?L:D;poly(c,[F[0],F[1],F[2]],css(ramp(R,(s>0?vd:vl)+.13)));poly(c,[G[2],G[3],G[5]],css(ramp(R,.06)));
    poly(c,[[l,top+3],[e.x-e.q*.4,top-h*.03],[d-e.q*.3,top-h*.025],[d,top+2],[cr,top+h*.05]],css(ramp(R,.62+r()*.12)));
    c.strokeStyle=css(ramp(R,.95),.8);c.lineWidth=.8;c.beginPath();if(s>0){c.moveTo(cr,top+h*.05);c.lineTo(d,top+2);c.lineTo(...D[2])}else{c.moveTo(cr,top+h*.05);c.lineTo(l,top+3);c.lineTo(...L[5])}c.stroke()});
  c.save();c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,0,o.y+h*.3,0,o.y+h,[[0,css(o.fond,0)],[1,css(o.fond,.96)]]);c.fillRect(-w*4,o.y,w*8,h+4);c.restore()}
/* récif à facettes : arêtes brisées, un pan clair côté source, un pan d'ombre, pied dans l'eau (fond) */
function recif(c,x,y,w,h,seed,s,R,fond){const r=rn(seed),P=[[x-w,y]],n=6+Math.round(w/26);for(let i=1;i<n;i++){const u=i/n,e=Math.pow(Math.sin(Math.PI*u),.75);P.push([x-w+2*w*u+(r()-.5)*w*.12,y-h*e*(i%2?.72+r()*.32:.38+r()*.26)])}P.push([x+w,y]);
  const S=new Path2D();P.forEach((p,i)=>i?S.lineTo(...p):S.moveTo(...p));S.lineTo(x+w*.9,y+h*.08);S.lineTo(x-w*.9,y+h*.08);S.closePath();c.fillStyle=css(ramp(R,.24));c.fill(S);c.save();c.clip(S);
  for(let i=1;i<P.length-1;i+=1){const p=P[i],a=P[i-1],b=P[i+1],pic=p[1]<a[1]&&p[1]<b[1];if(!pic)continue;const L=s>0?b:a,O=s>0?a:b,ft=[p[0]+(r()-.5)*w*.1-s*w*.04,y+4],m=[lp(p[0],ft[0],.5)+s*w*.035,lp(p[1],ft[1],.42)];
    poly(c,[p,L,[L[0]+s*w*.05,y+4],ft,m],css(ramp(R,.5+r()*.1)));poly(c,[p,[lp(p[0],L[0],.6),lp(p[1],L[1],.55)],[lp(p[0],L[0],.45),lp(p[1],y,.55)],m],css(ramp(R,.7+r()*.1)));
    poly(c,[p,O,[O[0]-s*w*.05,y+4],ft,m],css(ramp(R,.12+r()*.05)));poly(c,[[lp(p[0],O[0],.5),lp(p[1],O[1],.6)],[lp(p[0],O[0],.9),lp(p[1],y,.7)],[lp(p[0],O[0],.3),lp(p[1],y,.8)]],css(ramp(R,.24)))}
  B(c,null,[x-w,y-h,w*2,h],Math.round(w/5),css(ramp(R,.8),.16),seed*7,1.1,h*.3,2);c.fillStyle=lg(c,0,y-h*.4,0,y+h*.06,[[0,css(fond,0)],[1,css(fond,.85)]]);c.fillRect(x-w,y-h*.4,w*2,h);c.restore();
  c.strokeStyle=css(ramp(R,1),.62);c.lineWidth=1.2;c.lineJoin='round';for(let i=1;i<P.length-1;i++){const p=P[i],b=P[i+(s>0?1:-1)];if(b[1]>p[1]){c.beginPath();c.moveTo(...p);c.lineTo(...b);c.stroke()}}}
/* crête du C1 (la même ligne décalée laisse un versant clair côté source, puis un versant d'ombre), éclairée des deux côtés vers lx */
function crete(c,x0,x1,base,amp,seed,R,lx,bas){const r=rn(seed),S=new Path2D();let x=x0-amp*2,y=base;S.moveTo(x,bas);S.lineTo(x,y);while(x<x1+amp*2){const st=amp*(.45+r()*1.05),ny=base+(r()-.62)*amp*1.5;S.quadraticCurveTo(x+st*.5,(y+ny)/2+(r()-.6)*amp*.5,x+st,ny);x+=st;y=ny}S.lineTo(x,bas);S.closePath();
  c.save();c.clip(S);const w=x1-x0;for(const s of[1,-1]){c.save();c.beginPath();s>0?c.rect(x0,0,lx-x0,bas):c.rect(lx,0,x1-lx,bas);c.clip();
    c.fillStyle=lg(c,s>0?x0:x1,0,lx,0,[[0,css(ramp(R,.42))],[.55,css(ramp(R,.6))],[1,css(ramp(R,.86))]]);c.fillRect(x0,0,w,bas);
    c.save();c.translate(-s*amp*.34,amp*.13);c.fillStyle=css(ramp(R,.36));c.fill(S);c.restore();c.save();c.translate(-s*amp*.95,amp*.42);c.fillStyle=css(ramp(R,.2),.8);c.fill(S);c.restore();
    B(c,null,[x0,base-amp,w,amp*2.6],Math.round(w/amp*1.5),css(ramp(R,.85),.12),seed*3,s*.55,amp*.7,amp*.07);B(c,null,[x0,base-amp*.5,w,amp*3],Math.round(w/amp*1.5),css(ramp(R,0),.16),seed*5,s*.5,amp*.9,amp*.11);c.restore()}
  c.strokeStyle=css(ramp(R,1),.5);c.lineWidth=1.6;c.stroke(S);c.restore();return S}
/* un croissant : le disque moins le même disque glissé de e (part du rayon) à l'opposé de l'angle a ; il s'affine jusqu'à rien */
const croissant=(c,x,y,q,a,e,col)=>{const X=x-Math.cos(a)*q*e,Y=y-Math.sin(a)*q*e;c.fillStyle=col;c.beginPath();c.arc(x,y,q,a-Math.PI/2,a+Math.PI/2);c.arc(X,Y,q,a+Math.PI/2,a-Math.PI/2,true);c.closePath();c.fill()};
/* lune en relief : mers, cratères ombrés, touches, bord clair du côté u */
function lune(c,x,y,q,T,seed){const m=new Path2D();m.arc(x,y,q,0,TAU);c.save();c.fillStyle=lg(c,x+q*.5,y-q,x-q*.5,y+q,[[0,T[0]],[.5,T[1]],[1,T[2]]]);c.fill(m);c.clip(m);const r=rn(seed||9);
  for(const [a,b,w,h,ro] of [[-.38,-.28,.36,.26,.3],[-.08,-.5,.24,.13,-.1],[.34,-.16,.27,.2,.5],[-.5,.24,.22,.28,.1],[.04,.26,.32,.18,-.25],[.52,.36,.2,.24,.4],[-.2,.62,.26,.11,0]]){
    c.save();c.translate(x+a*q,y+b*q);c.rotate(ro);c.scale(w*q*1.15,h*q*1.15);const g=c.createRadialGradient(0,0,.35,0,0,1);g.addColorStop(0,css(T[3],.42));g.addColorStop(.6,css(T[3],.3));g.addColorStop(1,css(T[3],0));c.fillStyle=g;c.beginPath();c.arc(0,0,1,0,TAU);c.fill();c.restore()}
  for(let i=0;i<11;i++){const a=r()*TAU,d=Math.sqrt(r())*.86,cx=x+Math.cos(a)*d*q,cy=y+Math.sin(a)*d*q,z=q*(.02+r()*r()*.085),f=Math.sqrt(1-d*d*.8);c.save();c.translate(cx,cy);c.rotate(a);c.scale(f,1);
    c.fillStyle=css(T[3],.2);c.beginPath();c.arc(0,0,z,0,TAU);c.fill();c.rotate(-a);croissant(c,0,0,z*1.15,1.55,.2,css(T[0],.38));croissant(c,0,0,z*1.04,4.7,.2,css(T[3],.2));c.restore()}
  B(c,null,[x-q,y-q,q*2,q*2],Math.round(q*.55),css(T[0],.14),9,-.35,q*.34,q*.05);B(c,null,[x-q,y,q*2,q],Math.round(q*.35),css(T[3],.09),19,-.35,q*.36,q*.055);
  /* la sphère tourne vers l'ombre en bas à gauche */
  const g=c.createRadialGradient(x+q*.3,y-q*.35,q*.55,x+q*.2,y-q*.25,q*1.55);g.addColorStop(0,css(T[2],0));g.addColorStop(1,css(T[3],.72));c.fillStyle=g;c.fillRect(x-q,y-q,2*q,2*q);
  /* le bord que le jour prend : un croissant, plein en haut à droite, qui s'affine et meurt des deux côtés */croissant(c,x,y,q,-.75,.024,css(T[0],.9));c.restore();return m}
/* bande de nuages en volume (mer de nuages, banc de brume) : masses à lobes comme les cumulus du C1 (bord clair vers la source, corps, ventre fondu), un rang de crête et quelques masses basses.
   o = {w,h,z taille,R tons,seed,b ton de base,larg portée de la lumière,dos nombre de rangs bas,fond ton du bas} ; la crête vit entre 0 et 2.4 z, plein dessous */
function nuee(c,o){const r=rn(o.seed),{w,h,z,R}=o,b0=o.b||.3,on=x=>Math.sin(x/z*.21+o.seed)*.5+Math.sin(x/z*.083+o.seed*2.3)*.6,K=x=>{const k=1-Math.min(1,Math.abs(o.lx-x)/o.larg);return k*k*(3-2*k)};
  const masse=(x,y,rx,ry,k,vb)=>{const n=4+Math.round(r()*2),S=new Path2D();for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,e=Math.sqrt(1-u*u*.82),q=ry*(.5+.5*e)*(.72+r()*.4),a=x+u*rx*.82,b=y-ry*.35*e*(.5+r()*.7);S.moveTo(a+q*1.7,b);S.ellipse(a,b,q*(1.35+r()*.5),q,0,0,TAU)}
    S.moveTo(x+rx,y+ry*.45);S.ellipse(x,y+ry*.45,rx,ry*.8,0,0,TAU);const ux=(o.lx-x)/Math.hypot(o.lx-x,z*5),t=y-ry*1.4,bo=y+ry*1.3,cor=css(ramp(R,vb+.42*k)),bas=ramp(R,b0*.72+.22*k);
    c.save();c.clip(S);c.fillStyle=css(ramp(R,vb+.16+.56*k));c.fillRect(x-rx*2,t-ry,rx*4,ry*5);c.save();c.translate(-ux*ry*.13,ry*.1);c.fillStyle=css(ramp(R,vb+.08+.44*k));c.fill(S);c.restore();c.save();c.translate(-ux*ry*.3,ry*.24);c.fillStyle=cor;c.fill(S);c.restore();
    c.save();c.translate(-ux*ry*.62,ry*.6);c.fillStyle=css(ramp(R,vb*.82+.24*k),.75);c.fill(S);c.restore();
    B(c,null,[x-rx,y-ry,rx*2,ry*1.5],Math.round(5+rx/ry*2),css(ramp(R,vb+.2+.5*k),.2),1+(r()*9e3|0),ux*.3,ry*.9,ry*.09);
    c.fillStyle=lg(c,0,y-ry*.25,0,bo-ry*.2,[[0,css(bas,0)],[1,css(bas)]]);c.fillRect(x-rx*2,y-ry*.3,rx*4,ry*4);c.restore()};
  c.fillStyle=css(ramp(R,b0*.72));c.fillRect(0,z*2,w,h);const gm=c.createLinearGradient(o.lx-o.larg,0,o.lx+o.larg,0);for(let i=0;i<=8;i++){const k=K(o.lx+(i/4-1)*o.larg);gm.addColorStop(i/8,css(ramp(R,b0*.72+.22*k)))}c.fillStyle=gm;c.fillRect(0,z*2,w,h);
  const P=[];for(let x=-z*2;x<w+z*2;x+=z*(1.5+r()*1.7)){const q=z*(.62+r()*.5);P.push([x,z*1.75-on(x)*z*.36+(r()-.5)*z*.25,q*(2.1+r()*1.3),q])}P.sort((a,b)=>a[1]-b[1]);for(const [x,y,rx,q] of P)masse(x,y,rx,q,K(x),b0);
  for(let j=0;j<(o.dos||2);j++)for(let x=-z*2+r()*z*4;x<w+z*2;x+=z*(3.6+r()*4)){const q=z*(.42+r()*.3);masse(x,z*(3+j*1.25)+(r()-.5)*z*.5,q*(3.4+r()*1.8),q,K(x)*.62,b0*.86)}
  if(o.fond){c.save();c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,0,z*2,0,h,[[0,css(o.fond,0)],[1,css(o.fond,.7)]]);c.fillRect(0,0,w,h);c.restore()}}
/* découpe un calque en rectangles utiles séparés par du vide (coupes seulement dans le transparent : aucune couture) ; pose() ne dessine que ceux-là */
/* calque élargi (LB.ailes) : px de la marge gauche, que drawImage à 9 arguments ajoute de lui-même */
const marge=e=>e.__ax?e.__ax*e.width/(e.__aw+2*e.__ax):0;
function decoupe(e,cache){const q=8,w=Math.ceil(e.width/q),h=Math.ceil(e.height/q),m=mk(w,h),x=m.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='medium';x.drawImage(e,-marge(e),0,e.width,e.height,0,0,e.width/q,e.height/q);
  const d=x.getImageData(0,0,w,h).data,B0=new Uint8Array(w*h);for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(d[(j*w+i)*4+3])for(let v=Math.max(0,j-1);v<=Math.min(h-1,j+1);v++)for(let u=Math.max(0,i-1);u<=Math.min(w-1,i+1);u++)B0[v*w+u]=1;
  if(cache)for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(B0[j*w+i]&&cache(i*q,j*q,q))B0[j*w+i]=0;
  const out=[],vide=(l,a,b,hz)=>{for(let k=a;k<b;k++)if(B0[hz?l*w+k:k*w+l])return false;return true};
  (function coupe(x0,y0,x1,y1,n){while(y0<y1&&vide(y0,x0,x1,1))y0++;while(y1>y0&&vide(y1-1,x0,x1,1))y1--;while(x0<x1&&vide(x0,y0,y1,0))x0++;while(x1>x0&&vide(x1-1,y0,y1,0))x1--;if(x0>=x1||y0>=y1)return;
    if(n<5)for(const hz of [0,1]){const a=hz?y0:x0,b=hz?y1:x1;let run=0,best=0,at=0;for(let l=a;l<b;l++){if(vide(l,hz?x0:y0,hz?x1:y1,hz)){run++;if(run>best){best=run;at=l-(run>>1)}}else run=0}if(best>=4){if(hz){coupe(x0,y0,x1,at,n+1);coupe(x0,at,x1,y1,n+1)}else{coupe(x0,y0,at,y1,n+1);coupe(at,y0,x1,y1,n+1)}return}}
    out.push([x0*q,y0*q,Math.min(e.width,x1*q)-x0*q,Math.min(e.height,y1*q)-y0*q])})(0,0,w,h,0);return out}
const pose=(c,e,bx,x,y,w,h)=>{const A=marge(e),kx=w/(e.width-2*A),ky=h/e.height;x-=A*kx;for(const b of bx)c.drawImage(e,b[0]-A,b[1],b[2],b[3],x+b[0]*kx,y+b[1]*ky,b[2]*kx,b[3]*ky)};
/* cases de 8 px où un calque est tout à fait opaque */
function opaque(e){const q=8,w=e.width,h=e.height,k=mk(w,h),x=k.getContext('2d',{willReadFrequently:true});x.drawImage(e,-marge(e),0,w,h,0,0,w,h);const d=x.getImageData(0,0,w,h).data,n=Math.ceil(w/q),m=Math.ceil(h/q),o=new Uint8Array(n*m);k.width=0;
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){let ok=1;for(let y=j*q;ok&&y<Math.min(h,j*q+q);y++)for(let l=(y*w+i*q)*4+3,z=(y*w+Math.min(w,i*q+q))*4;l<z;l+=4)if(d[l]<255){ok=0;break}o[j*n+i]=ok}return{o,n,m,q}}
/* partie d'un calque que des calques de devant ne cachent pas : a = {e,x,y,w,h,m}, S = [gauche, droite] de l'écran ; F = [{e,x,y,w,h,m,n}] (m, n : marges de mouvement en x et en y, unités). Rend les rectangles à dessiner ; coupes seulement dans le vide ou le caché : même image */
const cl2=(v,S)=>Math.max(S[0],Math.min(S[1],v));
function visible(a,F,S){const M=F.map(f=>({...f,g:opaque(f.e),A:marge(f.e)})),kx=a.w/(a.e.width-2*marge(a.e)),ky=a.h/a.e.height,X=a.x-marge(a.e)*kx;
  return decoupe(a.e,(px,py,s)=>{const xa=X+px*kx-(a.m||0),xb=xa+s*kx+2*(a.m||0),x0=cl2(xa,S),x1=cl2(xb,S),y0=a.y+py*ky,y1=y0+s*ky;return M.some(f=>{const u=(f.e.width-2*f.A)/f.w,v=f.e.height/f.h,i0=Math.floor(((x0-f.m-f.x)*u+f.A)/f.g.q),i1=Math.floor(((x1+f.m-f.x)*u+f.A)/f.g.q),j0=Math.floor((y0-f.n-f.y)*v/f.g.q),j1=Math.floor((y1+f.n-f.y)*v/f.g.q);
    if(i0<0||j0<0||i1>=f.g.n||j1>=f.g.m)return false;for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)if(!f.g.o[j*f.g.n+i])return false;return true})})}
/* rend la mémoire de ce qui ne se voit jamais : le calque est recopié, réduit au cadre de ses rectangles utiles (pixels inchangés) */
function serre(a){const B0=a.bx;if(!B0.length)return a;const x0=Math.min(...B0.map(b=>b[0])),y0=Math.min(...B0.map(b=>b[1])),x1=Math.max(...B0.map(b=>b[0]+b[2])),y1=Math.max(...B0.map(b=>b[1]+b[3])),kx=a.w/a.e.width,ky=a.h/a.e.height,e=mk(x1-x0,y1-y0);e.getContext('2d').drawImage(a.e,-x0,-y0);a.e.width=0;
  a.e=e;a.x+=x0*kx;a.y+=y0*ky;a.w=(x1-x0)*kx;a.h=(y1-y0)*ky;a.bx=B0.map(b=>[b[0]-x0,b[1]-y0,b[2],b[3]]);return a}
return{visible,serre,decoupe,pose,TAU,cl,ez,lp,rn,mk,lg,poly,B,rgb,mx,css,ramp,teinte,revol,arete,piton,recif,crete,lune,nuee}})();
