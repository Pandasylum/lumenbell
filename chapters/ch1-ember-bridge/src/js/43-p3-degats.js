/* ===== le Clocher garde la trace des grands contres (planche docs/planches/contres-finaux-suite.html, validée le 25 décembre 2026) =====
   R.deg : 0 intact · 1 après la première rage : les dalles enfoncées sous lui · 2 après l'ultime : créneaux arrachés, toit du beffroi à nu, bannière déchirée, rebord cassé.
   Le décor abîmé est cuit comme le décor neuf, un calque par état (BEL3.du, 44-p3-decor.js), préparé d'avance avec les plaies : rien de plus à dessiner en combat.
   Hors du combat (statue, outro : SOMMET, 78-cine-kit.js), l'état se donne avec DEGATS.avec(n, dessin). ===== */
const DEGATS=(()=>{const {HZ,lp,TAU}=LB.grands,ABIME=[{},{},{468:1,514:2,560:2,606:2,652:1,698:2,790:1,836:2,882:2,928:1}];
 let n=0,force=null;
 const etat=x=>ABIME[n][x]||0;
 /* cassure d'un créneau : ligne brisée, la même à chaque dessin */
 const casse=(x,h)=>{const P=[];for(let i=0;i<=6;i++)P.push([x-8+i*7.4,341-h*(.34+.42*HZ(i,x))-(i<3?4*(3-i)*(HZ(x,1)<.5?1:0):0)]);return P};
 const D={etat,get n(){return n},
  /* l'état du lieu à cette image */vu:()=>force!=null?force:R&&R.deg||0,
  avec(k,fn){const v=[n,force];n=force=k;try{return fn()}finally{[n,force]=v}},
 merlon(c,x){const e=etat(x);if(!e)return 0;c.save();if(e===2){c.beginPath();c.rect(x-9,337,48,5);c.clip();return 2}const P=casse(x,26);c.beginPath();c.moveTo(x-9,343);P.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(x+38,343);c.clip();return 1},
 fin(c,x){const e=etat(x);c.restore();if(e===1){const P=casse(x,26).filter(p=>p[0]>x-7&&p[0]<x+35);c.fillStyle='#8f8bc0';c.beginPath();P.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]));P.slice().reverse().forEach(p=>c.lineTo(p[0]+1,p[1]+4));c.fill();c.strokeStyle='rgba(240,230,252,.8)';c.lineWidth=1.2;c.beginPath();P.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]));c.stroke()}
  else{/* la souche : quelques pierres restées dans le mortier */for(let i=0;i<4;i++){const w=6+4*HZ(i,x),X=x-2+i*8.4,h=3+6*HZ(i,x+1);c.fillStyle=['#3a386c','#4c4a82','#2c2a56'][i%3];c.beginPath();c.moveTo(X,343);c.lineTo(X+.5,343-h);c.lineTo(X+w*.6,343-h-2*HZ(i,x+2));c.lineTo(X+w,343-h*.7);c.lineTo(X+w,343);c.fill();c.fillStyle='rgba(232,222,250,.55)';c.fillRect(X+.5,343-h-.6,w*.6,1.2)}}},
 /* une pierre taillée tombée : trois faces, la lune à droite */
 pierre(c,x,y,s,a,sd){c.save();c.translate(x,y);c.fillStyle='rgba(12,9,42,.45)';c.beginPath();c.ellipse(-3*s,1,11*s,2.6*s,0,0,TAU);c.fill();c.rotate(a);const w=9*s,h=7.5*s,k=2+2*HZ(sd,1);const P=(q,f)=>{c.fillStyle=f;c.beginPath();q.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]));c.fill()};P([[-w,0],[-w+k,-h],[w-k,-h-1],[w,0]],'#3d3b70');P([[w,0],[w-k,-h-1],[w+3*s,-h*.8],[w+4*s,-1]],'#8d88be');P([[-w+k,-h],[-w+k+4*s,-h-3.4*s],[w+1*s,-h-3.6*s],[w+3*s,-h*.8],[w-k,-h-1]],'#aaa5d2');c.restore()},
 sol(c,T){const cx=n>1?712:606,R=n>1?300:195,{dalles,poly,FY,NY}=T;c.save();c.beginPath();c.rect(300,FY+5,860,NY-FY-5);c.clip();let i=0;
  dalles((q,m,y,j)=>{i++;const d=Math.hypot((m-cx)/R,(y-408)/(R*.19))+.28*(HZ(i,2)-.5);if(d>1)return;const k=1-d,h=HZ(i,3),cen=[m,y],ro=(HZ(i,4)-.5)*(.05+.2*k),dy=(HZ(i,5)-.55)*(3+11*k),z=1-.14*k-.08*h;
   poly(c,[[q[0][0]-1.6,q[0][1]-1.6],[q[1][0]+1.6,q[1][1]-1.6],[q[2][0]+2,q[2][1]+1.8],[q[3][0]-2,q[3][1]+1.8]],'#100d26');if(h<.16+.22*k){/* dalle en miettes */for(let g=0;g<7;g++){const x=lp(q[0][0]+5,q[1][0]-5,HZ(i,20+g)),Y=lp(q[0][1]+3,q[2][1]-1,HZ(i,30+g)),s=3+5*HZ(i,40+g);poly(c,[[x-s,Y],[x-s*.3,Y-s*.5],[x+s*.8,Y-s*.4],[x+s,Y+s*.1],[x,Y+s*.3]],['#4c4a82','#6a669c','#34325f'][g%3])}return}
   const pt=p=>{const X=(p[0]-m)*z,Y=(p[1]-y)*z;return[m+X-Y*ro*2,y+Y+X*ro+dy]},Q=q.map(pt),l=Math.max(0,1-Math.abs(m-700)/330);
   poly(c,[Q[3],Q[2],[Q[2][0],Q[2][1]+3+3*k],[Q[3][0],Q[3][1]+3+3*k]],'#2a2753');poly(c,Q,['#6d68a2','#5a5790','#7c76ae','#4d4a80'][i%4]);if(l>.3)poly(c,Q,'rgba(236,214,242,'+.2*l+')');
   /* fendue en deux */if(h>.45){const a=pt([lp(q[0][0],q[1][0],.3+.4*HZ(i,6)),q[0][1]]),b=pt([m+8*(HZ(i,7)-.5),y+2]),e=pt([lp(q[3][0],q[2][0],.25+.5*HZ(i,8)),q[2][1]]);c.strokeStyle='#100d26';c.lineWidth=1.8;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(e[0],e[1]);c.stroke()}
   c.strokeStyle='rgba(246,236,255,'+(.3+.3*l)+')';c.lineWidth=1.1;c.beginPath();c.moveTo(Q[0][0]+1,Q[0][1]+.4);c.lineTo(Q[1][0]-1,Q[1][1]+.4);c.stroke()});
  c.restore();if(n<2)return;
  /* pierres du parapet tombées sur les dalles */[[548,371,.8,.1],[571,374,1,-.3],[624,372,.9,.5],[642,377,.7,0],[590,384,1.1,.2],[846,372,1,-.2],[872,376,.8,.4],[899,371,1,.1],[925,386,1.2,-.4],[528,380,.6,.6]].forEach(([x,y,s,a],i)=>D.pierre(c,x,y,s,a,i));
  /* le rebord : un morceau est parti dans le vide, avec ses glaçons */{const A=[[650,453],[657,447],[668,449],[676,441],[688,444],[699,436],[714,441],[727,438],[738,445],[752,442],[763,449],[776,446],[790,453]],H=(q,f)=>{c.fillStyle=f;c.beginPath();c.moveTo(648,q);A.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(792,q);c.fill()};H(472.6,'#100e26');
   /* la tranche des dalles, puis les pierres du mur, dans l'ombre */A.forEach((p,k)=>{const e=A[k+1];if(!e)return;poly(c,[p,e,[e[0]-1,e[1]+5],[p[0]+1,p[1]+6]],p[1]>e[1]?'#4a477e':'#34315f')});for(let k=0;k<11;k++){const x=656+k*12+4*HZ(k,1),y=458+(k%2)*6,W=8+5*HZ(k,2);if(k%4!==2)poly(c,[[x,y],[x+W,y-1],[x+W-1,y+5.4],[x+1,y+5.4]],k%3?'#231f49':'#2d2a58')}
   c.strokeStyle='rgba(244,234,254,.85)';c.lineWidth=1.4;c.lineJoin='round';c.beginPath();A.forEach((p,k)=>c[k?'lineTo':'moveTo'](p[0],p[1]));c.stroke()}},
 /* le beffroi : la neige du toit est partie, des lauzes manquent, un pilier est fendu */
 toit(c,poly){/* le bout du pan droit est arraché : on voit le ciel, les chevrons dépassent */c.save();c.globalCompositeOperation='destination-out';poly(c,[[500,46],[492,60],[508,70],[501,82],[519,88],[514,99],[533,103],[529,109],[600,126],[600,20]],'#000');c.restore();[[497,66,24,.52],[511,86,20,.6],[526,104,22,.5]].forEach(([x,y,l,a])=>{c.save();c.translate(x-8,y-3);c.rotate(a);poly(c,[[0,0],[l,1],[l+4,4],[l-3,5],[0,6]],'#4a3440');poly(c,[[0,0],[l,1],[l,2.4],[0,1.6]],'#b08a86');c.restore()});
  const lz=(s,u0,u1)=>{const p=(u,v)=>[398+s*lp(152,0,u)+s*v*(24-24*u),118-133*u-v*(4+13*u)];poly(c,[p(u0,0),p(u0,1),p(u1,1),p(u1,0)],'#0d0a1e');const a=p(u0,.0),b=p(u1,.0);c.strokeStyle='rgba(222,208,246,.5)';c.lineWidth=1.2;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()};
  /* arête prise par la lune */[[1,.75],[-1,.32]].forEach(([s,a])=>{c.strokeStyle='rgba(236,224,252,'+a+')';c.lineWidth=2;c.beginPath();c.moveTo(398+s*(s>0?104:176),s>0?54:114);c.lineTo(398,-32);c.stroke()});
  lz(1,.62,.7);lz(1,.8,.88);lz(-1,.3,.4);lz(-1,.68,.76);
  /* restes de neige accrochés */[[1,.46,.58],[1,.9,.99],[-1,.05,.22],[-1,.5,.62]].forEach(([s,a,b],i)=>{const H=[],B=[];for(let k=0;k<=5;k++){const u=lp(a,b,k/5),x=398+s*176*(1-u),y=114-146*u;H.push([x+s,y-5*Math.sin(Math.PI*k/5)*(.7+.5*HZ(k,i))]);B.unshift([x-s*2,y+2])}poly(c,H.concat(B),s>0?'#eceaff':'#a2a9da')});
  const fi=[[520,136],[526,158],[517,180],[529,206],[521,232],[531,258]];c.lineJoin='round';for(const[w,col,d]of[[3,'#0d0a1e',0],[1,'rgba(226,214,248,.5)',1.8]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();fi.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0]+d,p[1]));c.stroke()}},
 /* les créneaux partent avec le souffle, par-dessus le parapet */
 eboulis(c,d0){const L=ABIME[2],K=Object.keys(L);c.save();c.beginPath();c.rect(-200,-200,1500,542);c.clip();K.forEach((k,i)=>{const x=+k+14,d=d0+.02-.0004*(x-514);if(d<0||d>1.5)return;for(let j=0;j<(L[k]===2?7:3);j++){const vx=120+330*HZ(i*9+j,2),vy=-(120+300*HZ(i*9+j,3)),X=x+(j%3-1)*9+vx*d,Y=326-(j>>1)*7+vy*d+420*d*d,s=(.5+.7*HZ(i*9+j,4));D.pierre2(c,X,Y,s,d*(4+6*HZ(j,i))*(j%2?1:-1),j)}});c.restore()},
 pierre2(c,x,y,s,a,j){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);c.fillStyle='#34325f';c.beginPath();c.moveTo(-9,5);c.lineTo(-8,-5);c.lineTo(6,-7);c.lineTo(10,3);c.lineTo(2,7);c.fill();c.fillStyle='#8d88be';c.beginPath();c.moveTo(-8,-5);c.lineTo(6,-7);c.lineTo(3,-1);c.lineTo(-6,0);c.fill();c.restore()}};
 return D})();
