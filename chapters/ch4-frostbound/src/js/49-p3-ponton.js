/* ---------- le ponton garde la marque de ses chutes. NV.pont : 1 = le bout arraché (dernier contre, avant la lune), 2 = brisé en deux (sa mort) ; NV.pe : secondes depuis la cassure ---------- */
const PONT=(()=>{const {ez,cl,lp,H:h2}=LUX,RI=V4.RI,cote=[358,...RI.slice(1).map(sy)],q01=(t,a,b)=>ez((t-a)/(b-a));
/* une cassure suit les joints des dalles : de rang en rang, elle prend le joint décalé d'une demi-dalle, puis les briques du mur jusqu'en bas */
const joint=(i,x)=>{const ym=(cote[i]+cote[i+1])/2,off=(i%2)*40;let b=0,d=1e9;for(let u=-900+off;u<1500;u+=80){const e=Math.abs(fx(u,ym)-x);if(e<d){d=e;b=u}}return b};
const casse=(X,mur)=>{const L=[],u0=joint(3,X[0]);[0,1,2,3].forEach(i=>{const u=u0-(i%2?0:X[1]),a=cote[i],b=Math.min(456,cote[i+1]);L.push([fx(u,a),a],[lp(fx(u,a),fx(u,b),.5)+(i%2?3:-3),(a+b)/2],[fx(u,b),b])});const p=L[L.length-1];let y=456;for(const [dx,h] of mur){L.push([p[0]+dx,y]);y+=h;L.push([p[0]+dx,y])}return L};
const MUR=[[-3,15],[13,15],[-9,15],[6,16],[-16,40]];
const C=[null,casse([656,40],MUR),casse([540,-40],MUR)];
const gauche=n=>{const p=new Path2D();p.moveTo(-400,300);p.lineTo(C[n][0][0],300);for(const q of C[n])p.lineTo(q[0],q[1]);p.lineTo(-400,560);p.closePath();return p};
const droite=(n,m)=>{const p=new Path2D(),R=m?C[m].slice().reverse():[[900,560],[900,300]];p.moveTo(C[n][0][0],300);for(const q of C[n])p.lineTo(q[0],q[1]);if(m)for(const q of R)p.lineTo(q[0],q[1]);else for(const q of R)p.lineTo(q[0],q[1]);p.closePath();return p};
const G=[null,gauche(1),gauche(2)],D=[null,droite(1),droite(2,1)];
const entier=()=>isleShape();
/* les dalles enfoncées sous son poids : [rang, x] */
const dalles=(L,cote,bas)=>L.map(([i,x],k)=>{const a=cote[i]+.8,b=Math.min(bas,cote[i+1])-.9,ym=(a+b)/2,off=(i%2)*40;let u=0,d=1e9;for(let v=-900+off;v<1500;v+=80){const e=Math.abs(fx(v,ym)-x);if(e<d){d=e;u=v}}return{k,q:[[fx(u,a)+.8,a],[fx(u+80,a)-.8,a],[fx(u+80,b)-1,b],[fx(u,b)+1,b]]}});
const TROU=dalles([[1,398],[2,372],[2,452],[3,420]],cote,456);
const trous=(c,L)=>(L||TROU).forEach(({k,q})=>{const p=new Path2D();q.forEach((z,i)=>i?p.lineTo(z[0],z[1]):p.moveTo(z[0],z[1]));p.closePath();c.save();c.clip(p);c.fillStyle='#01040f';c.fillRect(-300,340,1500,240);/* l'épaisseur du dallage, côté du fond, puis la dalle affaissée */
  const e=(q[3][1]-q[0][1])*.26;K4.poly(c,[q[0],q[1],[q[1][0],q[1][1]+e],[q[0][0],q[0][1]+e]],K4.T('pierre',.3));if(k!==1){const h=q[3][1]-q[0][1],m=(q[0][0]+q[1][0])/2;K4.poly(c,[[q[0][0]+4,q[0][1]+h*.5],[m+8,q[0][1]+h*.8],[m-4,q[3][1]+4],[q[3][0]+2,q[3][1]+4]],K4.T('pierre',.13));K4.poly(c,[[q[0][0]+4,q[0][1]+h*.5],[m+8,q[0][1]+h*.8],[m+7,q[0][1]+h*.8+3],[q[0][0]+3,q[0][1]+h*.5+4]],K4.T('pierre',.46));K4.ligne(c,[[q[0][0]+4,q[0][1]+h*.5],[m+8,q[0][1]+h*.8]],K4.T('neige',.7,.7),1.1);K4.poly(c,[[m+14,q[0][1]+h*.86],[q[1][0]-4,q[0][1]+h*.5],[q[2][0],q[3][1]+4],[m+8,q[3][1]+4]],K4.T('pierre',.1));K4.ligne(c,[[m+14,q[0][1]+h*.86],[q[1][0]-4,q[0][1]+h*.5]],K4.T('neige',.7,.4),1.2)}c.restore();
  K4.ligne(c,[q[3],q[2]],K4.T('neige',.86,.75),1.5);K4.ligne(c,[q[0],q[3]],K4.T('neige',.7,.35),1);K4.ligne(c,[q[1],q[2]],K4.T('neige',.7,.35),1)});
/* les poutres rompues qui dépassent, puis l'arête de la cassure */
const poutres=(c,n)=>{const f=C[n][C[n].length-MUR.length*2-1][0];[[464,34,.1],[480,20,-.05],[498,27,.16]].forEach(([y,l,a],i)=>{c.save();c.translate(f-12,y);c.rotate(a);K4.poly(c,[[0,-4.5],[l+8,-4.5],[l+15,-2],[l+7,-.5],[l+19,1.5],[l+10,4.5],[0,4.5]],K4.T('bois',.18));K4.poly(c,[[0,-4.5],[l+8,-4.5],[l+15,-2],[0,-2]],K4.T('bois',.55));c.restore()})};
const arete=(c,n)=>{c.save();const bas=isleShape();bas.rect(-400,456,1400,120);c.clip(bas);const L=C[n],k=L.length-MUR.length*2;K4.brise(c,L.slice(0,k).map(q=>[q[0]-2.4,q[1]+1]),K4.T('pierre',.02),3.4);K4.brise(c,L.slice(0,k),K4.T('neige',.86,.75),1.6);K4.brise(c,L.slice(k),K4.T('pierre',.4),1.3);c.restore()};
/* l'épaisseur du dallage : le même contour, plus bas, se voit sous chaque arête tournée vers nous */
const tranche=(c,n,q)=>{for(const [d,z] of [[11,.04],[9.5,.2],[2.5,.34]]){c.save();c.translate(0,d);c.beginPath();c.rect(-400,300,1400,156-d);c.clip();c.clip(q);const b=isleShape();c.fillStyle=K4.T('pierre',z);c.fill(b);c.restore()}};
const pile=(m,z,h,y0,fn)=>()=>LB.cacheLayer(930,h,c=>{c.translate(-V4.X0,-y0);fn(c)},{k:z});
const LY={};LB.mem.set('p3-ponton',{uses:['p3'],free(){for(const k in LY){LB.mem.zero(LY[k]);delete LY[k]}}});const cuit=(k0,fn,k=k0+(CF4.crevee()?'t':''))=>(LB.mem.use('p3-ponton'),LY[k])||(LY[k]=pile(0,1.6,190,350,fn)());
const image=c=>{c.drawImage(V4.Q.ile,V4.X0,350,930,190);if(CF4.crevee())CF4.creve(c)};
const reste=n=>cuit('r'+n,c=>{poutres(c,n);tranche(c,n,G[n]);c.save();c.clip(G[n]);image(c);if(n===2)trous(c);c.restore();arete(c,n)}),bout=n=>cuit('b'+n,c=>{tranche(c,n,D[n]);c.save();c.clip(D[n]);image(c);c.restore();const bas=isleShape();bas.rect(-400,456,1400,120);c.clip(bas);const L=C[n],k=L.length-MUR.length*2;K4.brise(c,L.slice(0,k),K4.T('neige',.86,.55),1.4);K4.brise(c,L.slice(k),K4.T('pierre',.02),2.4)});
/* un bout qui s'enfonce dans la mer de feuillets : pivote sur sa cassure, les pages se referment autour */
const coule=(c,n,a,dy,dx,T)=>{const p=C[n][C[n].length-MUR.length*2-1],eau=x=>470+3*Math.sin(x*.045+T*.9)+2*Math.sin(x*.11);c.save();c.beginPath();c.moveTo(p[0]-60,300);c.lineTo(960,300);for(let x=960;x>=p[0]-60;x-=20)c.lineTo(x,eau(x));c.closePath();c.clip();c.translate(p[0]+dx,456+dy);c.rotate(a);c.translate(-p[0],-456);c.drawImage(bout(n),V4.X0,350,930,190);c.restore();
  const x0=p[0]+dx+4,w=(n===2?150:90);for(let i=0;i<(n===2?26:18);i++){const x=x0+w*(i+.5)/(n===2?26:18)*1.25+(h2(i,n+301)-.5)*10;leaf(c,x,eau(x)-1+4*h2(i,303),(h2(i,304)-.5)*1.3,.8+.7*h2(i,305),(i%3?PAPER:DPAPER)[i%4],false)}};
const etat=()=>NV.pont;
/* 1 : arraché net, il glisse ; 2 : il plie sous lui, puis sombre quand il n'est plus là pour le retenir */
function peint(c,T){const n=etat(),e=NV.pe;if(!n||e<0&&n===1){image(c);return}
  if(n===1){const k=q01(e,.02,1.3);coule(c,1,.3*k+.03*Math.sin(e*13)*Math.exp(-e*3),20*k,10*k,T);c.drawImage(reste(1),V4.X0,350,930,190);return}
  const k=.45*q01(e,.02,.5)+.55*q01(e,2.9,5.2);coule(c,1,.3+.1*k,20+16*k,10+18*k,T);coule(c,2,.17*k+.02*Math.sin(e*15)*Math.exp(-e*3),17*k,8*k,T);c.drawImage(reste(2),V4.X0,350,930,190)}
const forme=()=>{const n=etat();if(!n||NV.pe<0&&n===1)return entier();return LY['f'+n]||(LY['f'+n]=C[n]&&(()=>{const p=new Path2D(),L=C[n];const H=ISLE.filter(q=>q[0]<L[1][0]&&q[1]<456);H.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));for(const q of L)if(q[1]<=456&&q[1]>368)p.lineTo(q[0],q[1]);p.lineTo(-V4.E-10,470);p.closePath();return p})())};
return{dalles,trous,peint,forme,etat,bord:n=>C[n][C[n].length-MUR.length*2-1][0]}})();
