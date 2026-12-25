/* Le décor garde les coups (chapitre III). CFK.deg : 0 intact, 1 après l'ultime du Chef, 2 après celui de la Souche, 3 après celui du Cerf.
   A = l'atelier du décor (DV) ; ce qui tombe se dessine en direct, le reste est peint dans les calques, un jeu par état. */
CFK.degats3=A=>{const {bois,touffe,poly,line,mix,B,rn,cl,lp,W,H,GY,TB,TX,YT,YC,HT,HC,WALL,dalles,pf,omb,coussin}=A,PI2=Math.PI*2;
/* n : état qui casse ; x, y : cassure ; w : largeur là ; L : longueur tombée ; a0, a1 : angle au départ et couché (0 = debout) ; wa : ton lointain */
const TRONC=[{n:1,k:588,x:586,y:206,w:13,L:228,a:.36,b:.95,t0:.12},{n:1,k:574,x:573,y:268,w:6.5,L:190,a:.46,b:.7,t0:.22,wa:1},{n:1,k:866,x:864,y:236,w:6.5,L:204,a:-.4,b:.8,t0:.3,wa:1},
 {n:3,k:338,x:336,y:182,w:12,L:244,a:-.3,b:1.0,t0:.16},{n:3,k:352,x:352,y:252,w:6,L:180,a:.3,b:.8,t0:.3,wa:1}];
/* pierres tombées de la tour et du muret : état, départ, arrivée, taille, retard */
const PIER=[];{const r=rn(57);[[1,8],[3,13]].forEach(([n,m])=>{for(let i=0;i<m;i++){const u=i/(m-1),mur=n===1&&i>3;PIER.push({n,x0:mur?610+u*60:TX+26+r()*38,y0:mur?424:YC-4+r()*36,x:mur?600+(i-4)*27+r()*9:n===1?530+i*15+r()*5:512+u*112+r()*8,y:n===1?449+r()*9:452+((i*7)%5)*5.5,s:(n===3&&i%4===1?12:7)+r()*4.5,a:r()*6,t:.05+r()*.3,g:r()})}})}
const age=n=>CFK.deg>n?99:CFK.deg===n?CFK.da:-1;
/* bord rompu en travers d'un tronc : dents de bois */
const dents=(x,y,w,s)=>{const r=rn(s),P=[];for(let i=0;i<=6;i++)P.push([x-w/2+w*i/6,y-(i%2?w*(.35+r()*1.3):-w*.12*r())]);return P};
const casse=(x,Q)=>CFK.deg&&TRONC.find(t=>t.k===x&&CFK.deg>=t.n);
/* le tronc debout : peint entier par le jeu, puis coupé à la cassure ; le bois à nu est clair, le bord brûlé à partir de l'état 2 */
const coupe=(c,x,w,b,l,T,o,arbre)=>{if(CFK.dur&&x===338)return null;/* en Difficile, l'arbre qui brûlera a poussé à sa place */const q=casse(x);if(!q)return arbre(c,x,w,b,l,T,o);const D=dents(q.x,q.y,q.w,x);c.save();c.beginPath();c.moveTo(q.x-160,H);c.lineTo(q.x-160,q.y+26);c.lineTo(q.x-q.w/2-1,q.y+7);D.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(q.x+q.w/2+1,q.y+7);c.lineTo(q.x+160,q.y+26);c.lineTo(q.x+160,H);c.closePath();c.clip();arbre(c,x,w,b,l,T,o);c.restore();
 const nu=mix(T[2],'#e2cc94',q.wa?.3:.55);c.save();c.beginPath();c.moveTo(q.x-q.w/2,q.y+q.w*.5);D.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(q.x+q.w/2,q.y+q.w*.9);c.lineTo(q.x+q.w*.1,q.y+q.w*.5);c.lineTo(q.x-q.w*.2,q.y+q.w*1.3);c.closePath();c.fillStyle=nu;c.fill();for(let i=1;i<6;i+=2)line(c,[D[i],[D[i][0]+q.w*.05,q.y+q.w*.5]],mix(T[1],'#0a161c',.2),1);c.restore();return null};
/* la cime : tient par quelques fibres, bascule, rebondit, reste couchée contre le tronc */
const cime=(c,q,d)=>{const C=A.C(),T=q.wa?C.wA:C.wB,u=cl((d-q.t0)/q.b,0,1),e=u*u*u,reb=u>=1?Math.sin((d-q.t0-q.b)*9)*.05*Math.exp(-(d-q.t0-q.b)*4):0,s=Math.sign(q.a),fin=s*Math.PI-q.a,ang=lp(0,fin,e)-s*reb;
 c.save();c.translate(q.x+s*q.w*.3,q.y+1);c.rotate(ang);c.translate(-s*q.w*.3,0);const L=q.L,w=q.w;
 [[.34,-1,3.6],[.5,1,4.2],[.68,-1,3],[.8,1,2.4]].forEach(([k,z,m],i)=>bois(c,[[0,-L*k,w*.4],[z*w*m*.5,-L*k-w*1.1,w*.26],[z*w*m,-L*k-w*3,w*.07]],6,T,{seed:q.k+i,rim:.35,vei:0,w:1}));
 touffe(c,w*.4,-L*.97,w*1.9,w*1.2,q.k,[T[1],T[0],T[2],C.r1[0]],5,q.wa?3:3.6,{c:.6});touffe(c,-w*1.4,-L*.84,w*1.3,w*.9,q.k+2,[T[1],T[0],T[2],C.r1[0]],4,3,{c:.6});
 const K=[];for(let i=0;i<=6;i++)K.push([Math.sin(i*.9+q.k)*w*.16,-L*i/6,w*(1-.62*i/6)]);bois(c,K,12,T,{seed:q.k+9,rim:.5,vei:q.wa?2:5,w:1.1});
 const D=dents(0,0,w,q.k+1),n=mix(T[2],'#e2cc94',q.wa?.3:.55);c.beginPath();c.moveTo(-w/2,-w*.7);D.forEach(p=>c.lineTo(p[0],-p[1]*.8));c.lineTo(w/2,-w*.4);c.lineTo(0,-w*.9);c.closePath();c.fillStyle=n;c.fill();c.restore()};
const cimes=c=>{for(const q of TRONC){const d=age(q.n);if(d>=0){c.save();c.beginPath();c.rect(-300,-60,W+600,GY+72);c.clip();cime(c,q,d);c.restore()}}};
/* une pierre : trois faces, dessus à la lune */
const pierre=(c,x,y,s,a,g,pose)=>{const C=A.C(),k=pose?1:0;if(k)poly(c,[[x-s,y+s*.3],[x+s*.9,y+s*.3],[x+s*.3,y+s*.8],[x-s*2,y+s*.8]],C.omb);c.save();c.translate(x,y);c.rotate(k?(g-.5)*.36:a);const h=s*(.62+g*.3),w=s*(1+g*.35);poly(c,[[-w,h*.4],[-w*.9,-h*.6],[w*.55,-h*.7],[w*.62,h*.42]],mix(C.st[1],C.st[0],g*.6));poly(c,[[w*.62,h*.42],[w*.55,-h*.7],[w,-h*.42],[w*.98,h*.24]],C.st[2]);poly(c,[[-w*.9,-h*.6],[-w*.42,-h*.98],[w*.86,-h*.96],[w,-h*.42],[w*.55,-h*.7]],mix(C.st[2],C.sol[0],.4));line(c,[[-w*.42,-h*.98],[w*.86,-h*.96]],A.RIM(.7),1);c.restore()};
const pierres=(c,arr)=>{for(const p of PIER){const d=age(p.n);if(d<0)continue;const T=.34+.3*p.g+(p.y-p.y0)*.0007,u=(d-p.t)/T;if(arr!==undefined&&(u>=1)!==arr)continue;if(u<0)continue;if(u>=1)pierre(c,p.x,p.y-(d<9?Math.abs(Math.sin((u-1)*7))*9*Math.exp(-(u-1)*4):0),p.s,0,p.g,true);else pierre(c,lp(p.x0,p.x,u),lp(p.y0,p.y,u*u)-34*u*(1-u),p.s,p.a+u*5,p.g,false)}};
/* couronne entamée : gradins de pierres absentes, épaisseur sombre dans la brèche, arêtes à la lune */
const tour=c=>{if(!CFK.deg)return;const C=A.C(),big=CFK.deg>2,X=TX+HC+24,Y=YC-20;
 const G=big?[[TX+14,Y],[TX+15,YC+3],[TX+27,YC+4],[TX+28,YC+13],[TX+37,YC+13],[TX+36,YT+3],[TX+45,YT+4],[TX+44,YT+21],[TX+50,YT+22],[TX+51,YT+42],[X,YT+41]]:[[TX+26,Y],[TX+27,YC+3],[TX+38,YC+4],[TX+39,YC+13],[TX+48,YC+13],[TX+49,YT+2],[TX+55,YT+3],[TX+54,YT+12],[X,YT+12]];
 const zone=(dx,dy)=>{c.beginPath();G.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0]+dx,p[1]+dy));c.lineTo(X,Y);c.closePath()};
 c.save();zone(0,0);c.clip();c.globalCompositeOperation='source-atop';c.fillStyle=mix(C.st[2],C.st[0],.38);c.fillRect(TX,Y,90,120);c.restore();
 c.save();c.globalCompositeOperation='destination-out';zone(5,-6);c.fill();c.restore();
 for(let i=2;i<G.length;i+=1){const a=G[i-1],b=G[i];if(Math.abs(a[1]-b[1])<3)line(c,[[a[0]+4,a[1]-5.6],[Math.min(b[0]+5,TX+HC-3),b[1]-5.6]],A.RIM(.75),1.4)}
 if(big){const S=C.stj,j=[[[TX-16,YT-1],[TX-16,YT+9],[TX-27,YT+10],[TX-27,YT+27]],[[TX+30,YT+48],[TX+30,YT+64],[TX+42,YT+65],[TX+42,YT+82],[TX+35,YT+83],[TX+35,YT+101]]];j.forEach(p=>{line(c,p,'#0b1c24',2.6);line(c,p.map(q=>[q[0]+1.4,q[1]+1]),A.RIM(.4),.8)});void S;
  c.save();c.globalCompositeOperation='destination-out';poly(c,[[TX-67,YC-14],[TX-47,YC-14],[TX-47,YC-1],[TX-67,YC-.5]],'#000');c.restore()}};
/* la lumière qui monte ne se pose que sur la pierre qui reste */
const reste=c=>{if(!CFK.deg)return;const big=CFK.deg>2,G=big?[[14,YC-20],[15,YC+3],[27,YC+4],[28,YC+13],[37,YC+13],[36,YT+3],[45,YT+4],[44,YT+21],[50,YT+22],[51,YT+42],[HC+24,YT+41]]:[[26,YC-20],[27,YC+3],[38,YC+4],[39,YC+13],[48,YC+13],[49,YT+2],[55,YT+3],[54,YT+12],[HC+24,YT+12]];const p=new Path2D();p.rect(-300,-300,1560,1140);G.concat([[HC+24,YC-20]]).forEach((q,i)=>p[i?'lineTo':'moveTo'](TX+q[0]+5,q[1]-6));p.closePath();c.clip(p,'evenodd')};
/* feuillage arraché au-dessus de lui */
const feuil=n=>{const t=CFK.deg;return v=>{const x=v[0];if(!t)return true;if(x>410&&x<850)return false;return!(t>2&&x>340&&x<410)}};
const murs=()=>!CFK.deg?WALL:[...WALL.slice(0,3),[507,592,33,24,0,1],...WALL.slice(4),[688,730,20,28,1,1]];
/* sol : dalles enfoncées, relevées ou fendues autour de lui ; après la Souche, brûlées, la braise dans les joints */
const M=[660,478],pres=(x,y)=>Math.hypot((x-M[0])/250,(y-M[1])/62);
const sol=c=>{if(!CFK.deg)return;const C=A.C(),t=CFK.deg,S=C.sol;c.save();c.beginPath();c.rect(-300,GY+4,W+600,H-GY);c.clip();
 dalles((q,x,y,i,k)=>{const d=pres(x,y),p=pf(y),z=(k*91.7)%1;if(d>1.25)return;
  if(t>1){const a=cl(1.3-d,0,.8)*(.8+.5*z);if(a>.04){c.globalAlpha=Math.min(.86,a);poly(c,q,'#120d0b');c.globalAlpha=1}}
  if(z<.42&&d<1){const h=(6+z*20)*(.6+p),g=z<.2?1:-1,D=q.map((a,j)=>[a[0]+(j===1||j===2?-1:1)*(3+p*4),a[1]+(j<2?1:-.6)*(1+p)]),U=D.map((a,j)=>[a[0],a[1]-((g>0)===(j===1||j===2)?h:-1)]),n=t>1?mix(S[3],'#1a1310',.4):mix(S[3],S[2],z),hi=t>1?mix(S[2],'#2a201a',.35):S[1];
   poly(c,q,mix(C.terre,'#071318',.72));poly(c,g>0?[U[1],U[2],D[2],D[1]]:[U[0],U[3],D[3],D[0]],mix(C.st[0],'#0a171d',.35));poly(c,[U[3],U[2],[D[2][0],D[2][1]+3+p*3],[D[3][0],D[3][1]+3+p*3]],mix(S[4],'#0a171d',.4));poly(c,U,n);poly(c,[U[0],U[1],lpt(U[1],U[2],.4),lpt(U[0],U[3],.24)],mix(n,hi,.5));line(c,[U[0],U[1]],A.RIM(t>1?.16:.6),1+p)}
  else if(z>.7&&d<.95){const m=.35+z*.3,P=[lpt(q[0],q[1],m),[x+(z-.8)*30,y-(q[2][1]-q[0][1])*.1],lpt(q[3],q[2],m+.08)];line(c,P,mix(C.terre,'#071318',.8),1.6+p*2.2);line(c,P.map(a=>[a[0]+1.4,a[1]+.6]),A.RIM(.3),.8)}
 });c.restore()};
const lpt=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
/* braises dans les joints, en direct : elles respirent et pâlissent, jamais de trait à travers une dalle */
const braise=(c,t)=>{const d=age(2);if(d<0)return;const f=d>90?.3:.5+.5*Math.exp(-d*.3);c.save();c.lineCap='round';c.globalCompositeOperation='lighter';dalles((q,x,y,i,k)=>{const z=(k*57.3)%1,e=pres(x,y);if(z>.34||e>.92)return;const p=pf(y),a=f*(1-e*.8)*(.65+.35*Math.sin(t*2.3+k*40));line(c,[[q[3][0]+4,q[3][1]+2],lpt(q[3],q[2],.35+z)],'rgba(255,112,34,'+Math.min(1,a*1.7)+')',1.6+p*2);if(z<.2)line(c,[lpt(q[1],q[2],.1),q[2]],'rgba(255,132,48,'+Math.min(1,a*1.6)+')',1.4+p*1.4)});c.restore()};
const noir=T=>CFK.deg<2?T:T.map((v,i)=>mix(v,'#0b0a0c',i===2?.3:.5));
return{reste,dalles,coupe,cimes,pierres,tour,feuil,murs,sol,braise,noir,brule:x=>x>560&&x<900}};
