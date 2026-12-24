/* ===== Coup de grâce de la Sans-Fond (C2, phase III) : les sept cloches noyées (planche seule ; rien dans le jeu avant validation) =====
   Mêmes instants que la foudre d'aujourd'hui (MZ.zaps, MZ.grace). Repère des maquettes : sol G = 424. */
const CFK=window.CFK={on:false};
{const Z=LB.grands,{TAU,cl,sm,eo,w,lp,HZ,braises,nuit}=Z,FX=LB.fx,ZP=[.5,.72,.94,1.16,1.38,1.6,1.8],GR=2.7,MER=404;
/* place, taille : elles montent en arc derrière elle */
const CL=[[292,262,2.5],[596,226,2.35],[212,158,2.2],[372,92,2.0],[560,92,2.0],[36,196,2.4],[700,84,2.1]];
const OR=['#a8641c','#ffc45a','#fff4c8'],EAU=['#256a74','#6fc0b8','#d3f2e6'];
const lisse=Z.lisse;
/* un croissant de son : il part de la cloche, s'ouvre, vole vers la bête */
const croissant=(c,x,y,an,r,l,al)=>{if(al<=0||r<4)return;const A=c.globalAlpha;c.save();c.translate(x,y);c.rotate(an);c.globalAlpha=A*al;[[1,OR[0]],[.74,OR[1]],[.34,OR[2]]].forEach(([z,col])=>{const P=[],n=18,o=1.12;for(let i=0;i<=n;i++){const a=lp(-o,o,i/n);P.push([Math.cos(a)*r,Math.sin(a)*r*1.12])}for(let i=n;i>=0;i--){const a=lp(-o,o,i/n),e=l*z*Math.pow(Math.cos(a/o*1.5708),.8);P.push([Math.cos(a)*(r-e),Math.sin(a)*(r-e)*1.12])}c.fillStyle=col;c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()});c.restore()};
const G_=CFK.glas={
 haut(i,t){const z=ZP[i],k=w(t,z-.46,z-.1),q=k<1?1-Math.pow(1-k,2.6):1,re=k>=1?.09*Math.exp(-(t-z+.1)*5)*Math.sin((t-z+.1)*15):0,b=Math.pow(w(t,3.25+i*.17,3.95+i*.17),2);return(q+re)*(1-b)},
 pos(i,t){const[x,y,s]=CL[i],h=this.haut(i,t);return[x+Math.sin(t*1.3+i)*3,lp(MER+46,y,h)+Math.sin(t*2.1+i*2)*3*h,s]},
 /* balancement : un coup à son tour, puis toutes reculent ensemble et sonnent d'une seule voix */
 bat(i,t,B){const s=CL[i][0]<B.x?-1:1,z=ZP[i],un=t<z-.12?.5*sm(w(t,z-.34,z-.14)):t<2.05?.5*Math.cos((t-z+.12)*9.5)*Math.exp(-(t-z+.12)*1.6):0,ar=.72*sm(w(t,2.02,2.5)),gr=t<GR-.12?ar*(t<2.5?1:Math.cos(Math.PI*Math.pow(w(t,2.5,GR-.1),2))):-.72*Math.cos((t-GR+.1)*8)*Math.exp(-(t-GR+.1)*1.1);return s*(t<2.02?un:un*(1-w(t,2.02,2.2))+gr)},
 lum(i,t){const z=ZP[i];return Math.max(sm(w(t,z-.3,z-.05))*(.55+.45*Math.exp(-Math.max(0,t-z)*3)),sm(w(t,2.1,2.65)))*(1-sm(w(t,3.1+i*.17,3.7+i*.17)))},
 /* la gerbe d'eau qui la porte */
 gerbe(c,i,t,p){const h=this.haut(i,t),z=ZP[i];if(h<=.02)return;const H=MER-(p[1]+22),av=t<3.2;if(H>4){const k=.55+.45*Math.exp(-Math.max(0,t-z)*1.2),W_=26*k;[[1,EAU[0]],[.72,EAU[1]],[.34,EAU[2]]].forEach(([g,col],q)=>{const A=[],B=[],n=9;for(let j=0;j<=n;j++){const v=j/n,b=W_*g*(1.7*Math.exp(-v*8)+.62-.18*v+.45*Math.pow(v,6))*(1+.16*Math.sin(v*13-t*17+i*2)),X=p[0]+Math.sin(v*4-t*6+i)*3*v;A.push([X-b,MER+4-H*v]);B.unshift([X+b,MER+4-H*v])}c.globalAlpha=q?.92:.85;lisse(c,A.concat(B),col)});c.globalAlpha=1}
  /* l'eau qui ruisselle de ses lèvres, et ce qu'elle projette en crevant la surface */
  c.fillStyle=EAU[2];c.beginPath();for(let j=0;j<16;j++){const q=((t*1.5+HZ(j,i))%1),x=p[0]+(HZ(j,i+2)-.5)*62*p[2]/2.4,y=p[1]+26+q*q*170;if(y>MER||h<.3)continue;c.moveTo(x+1.6,y);c.ellipse(x,y,1.5,4*(1-q*.5),0,0,TAU)}
  for(const t0 of[z-.42,3.72+i*.17]){const d=t-t0;if(d>0&&d<.95)for(let j=0;j<20;j++){const a=-1.57+(HZ(j,i+5)-.5)*1.7,v=150+230*HZ(j,i+6),x=CL[i][0]+Math.cos(a)*v*d*.8,y=MER-6+Math.sin(a)*v*d+430*d*d;if(y>MER)continue;c.moveTo(x+3,y);c.ellipse(x,y,1.5+2.2*HZ(j,i+7),3+3*HZ(j,i+8),a+1.57,0,TAU)}}c.fill()},
 cloche(c,i,t,B){const p=this.pos(i,t),h=this.haut(i,t);if(h<=.02)return;const l=this.lum(i,t),a=this.bat(i,t,B);
  if(l>0)NV.lueur(c,p[0],p[1]+8,74*p[2]*.62,'255,196,96',.62*l);NV.bronze(c,p[0],p[1],p[2],a,1,0,0);
  /* elle se rallume de l'intérieur : la bouche d'or, puis la robe qui prend la chaleur */if(l>0){c.save();c.translate(p[0],p[1]);c.rotate(a);c.scale(p[2],p[2]);const A=c.globalAlpha;c.globalAlpha=A*l;[[14.6,3.5,'#b4531f'],[13,2.9,'#ffb84a'],[9,1.9,'#fff4c8']].forEach(([x,y,col])=>{c.fillStyle=col;c.beginPath();c.ellipse(0,13.2,x,y,0,0,TAU);c.fill()});c.globalAlpha=A*l*.5;const g=c.createLinearGradient(0,14,0,-14);g.addColorStop(0,'rgba(255,190,84,.9)');g.addColorStop(1,'rgba(255,160,60,0)');c.fillStyle=g;c.beginPath();c.moveTo(-14,12);c.quadraticCurveTo(-10,2,-7,-13);c.lineTo(7,-13);c.quadraticCurveTo(10,2,14,12);c.fill();c.restore()}},
 fond(c,t,B){if(t>5.4)return;const N=sm(w(t,.1,.5))*(1-sm(w(t,3.6,4.8)));
  /* la mer s'allume par en dessous */const s=N*(.45+.55*sm(w(t,1.95,2.65))+.5*Math.exp(-Math.abs(t-GR)*5));if(s>0){c.save();c.beginPath();c.rect(-200,318,1400,MER-314);c.clip();const g=c.createRadialGradient(B.x,MER,10,B.x,MER,560);g.addColorStop(0,'rgba(255,222,140,'+Math.min(.9,.7*s)+')');g.addColorStop(.35,'rgba(240,170,80,'+.42*s+')');g.addColorStop(1,'rgba(40,120,120,0)');c.fillStyle=g;for(let k=0;k<12;k++){const y=318+k*7.2;c.save();c.globalAlpha*=sm(k/11);c.fillRect(-200,y,1400,k===11?20:7.2);c.restore()}c.fillStyle='rgba(255,240,190,'+.6*Math.min(1,s)+')';c.beginPath();for(let i=0;i<34;i++){const x=-60+1080*HZ(i,3)+Math.sin(t*1.7+i)*9,y=334+66*HZ(i,4),l=(9+26*HZ(i,5))*(y-300)/90;c.moveTo(x-l,y);c.quadraticCurveTo(x,y-1.8,x+l,y);c.quadraticCurveTo(x,y+1.8,x-l,y)}c.fill();c.restore()}
  CL.forEach((_,i)=>{if(t<ZP[i]-.46||t>4.9+i*.17)return;const p=this.pos(i,t);c.save();c.beginPath();c.rect(-200,-200,1400,MER+206);c.clip();this.gerbe(c,i,t,p);this.cloche(c,i,t,B);c.restore()});
  /* toutes ensemble : la mer se lève derrière la bête */const d=t-GR;if(d>-.02&&d<1.5)[[0,250,74],[-86,170,52],[92,186,54],[-190,96,40],[200,104,42]].forEach(([dx,H,W_],k)=>{const q=(d-.03*k)/1.25;if(q<=0||q>=1)return;const h=H*4*Math.pow(q,.8)*(1-Math.pow(q,.8)),X=B.x+dx;[[1,'#2f7f86'],[.8,'#8fd8cc'],[.5,'#fff0b8'],[.22,'#ffffff']].forEach(([g,col])=>{const A=[],C=[];for(let j=0;j<=10;j++){const v=j/10,b=W_*g*(1.3*Math.exp(-v*5)+.5*(1-v*.7))*(1+.2*Math.sin(v*15-t*20+k));A.push([X-b,MER+4-h*v*(.75+.25*g)]);C.unshift([X+b,MER+4-h*v*(.75+.25*g)])}lisse(c,A.concat(C),col)})})},
 /* les ondes, devant tout le monde */
 son(c,t,B){if(t>3.6)return;const vers=(i,q,n,F)=>{const p=this.pos(i,t),X=B.x,Y=B.y-14,D=Math.hypot(X-p[0],Y-p[1]),an=Math.atan2(Y-p[1],X-p[0]);for(let j=0;j<n;j++){const v=q-j*.2;if(v<=0||v>=1.12)continue;const r=(26+44*v)*F,e=Math.max(0,D-46)*Math.min(1,v)-r*.6;croissant(c,p[0]+Math.cos(an)*e,p[1]+Math.sin(an)*e,an,r,7.5*F*(1-j*.18),Math.min(1,v*5)*(1-w(v,.95,1.12)))}};
  ZP.forEach((z,i)=>{const q=(t-z+.17)/.17;if(q>0&&q<1.6)vers(i,q,3,1)});const q=(t-GR+.2)/.2;if(q>0&&q<1.8)for(let i=0;i<7;i++)vers(i,q,4,1.5)},
 coups(c,t,B,L,at,frappe,bris){if(t>4.8)return;/* sa lumière descend dans la mer */
  const a=cl(t*3)*(1-sm(w(t,2.7,3.1)));NV.lueur(c,L.x,L.y,54+20*w(t,1.4,2.6),'255,214,120',.6*a);{const k=w(t,.02,.36);if(k>0&&t<.6){const px=v=>lp(L.x,L.x+120,v)+30*Math.sin(Math.PI*v),py=v=>L.y-70*Math.sin(Math.PI*v)*(1-v*.3)+(MER-L.y)*v*v;FX.ruban(c,px,py,Math.max(0,k<1?k-.5:.5+(t-.36)*2.1),Math.min(.999,k),1.1,t,[[9,'#b4531f',1],[5.6,'#f09a38',.85],[2.6,'#fff8dc',.6]]);if(k<1)Z.tete(c,px(k),py(k),8)}}
  this.son(c,t,B);
  ZP.forEach((z,i)=>{const d=t-z,h=at(i);if(d>=0&&d<.3)frappe(h[0],h[1],d+.02,64+6*i,.24,4)});
  /* toutes les voix se rejoignent en elle */const q=t-GR;if(q>=0&&q<1){NV.lueur(c,B.x,B.y,lp(250,150,eo(q*2)),'255,220,140',.95*(1-sm(q/.7)));frappe(B.x,B.y-24,q+.03,270,.5,6);braises(c,B.x,B.y-10,q,70,380,3,-1.57,6,1.4,'#ffe7a0')}bris(q)}};
}
