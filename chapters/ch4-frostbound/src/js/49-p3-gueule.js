/* ---------- la gueule de face (dans P3) : même tête que de profil (plaques de glace, grappe d'yeux, plume d'encre), vue par celui qu'elle va avaler ---------- */
const GU=(()=>{const {S01:S1,H:h2,lueur,cl,lp}=LUX,PI=Math.PI,T=K4.T,poly=K4.poly,brise=K4.brise;
/* demi-tête, à droite ; l'autre est son reflet, un ton plus bas : la lune vient de la droite */
const YX=[[34,-54,11],[62,-40,8],[84,-20,6.4],[24,-82,5.6],[52,-72,6.8],[80,-54,5],[104,-34,5.6],[116,-4,4.6],[97,4,4],[70,-88,4],[10,-64,4.4]];
/* o : j ouverture 0-1, regard 0-1, fond (au fond de la gorge), dev (dans la gueule, devant les anneaux de dents), nag, fin */
function gueule(c,x,y,s,TT,o){const j=o.j,mh=lp(9,96,j),mw=lp(96,106,j),g0=c.globalAlpha,R=o.regard==null?1:o.regard;c.save();c.translate(x,y);if(o.a)c.rotate(o.a);c.scale(s,s);
  const Yh=-mh-0,Yb=mh*.96;
  /* derrière : la plume du dos, les nageoires en griffes */
  if(o.fin!==0){c.save();c.translate(3,Yh-70);const b=Math.sin(TT*1.3)*5;poly(c,[[-13,14],[-9,-70],[2+b,-190],[13,-74],[15,14]],T('encre',.1));poly(c,[[1,14],[2+b,-190],[13,-74],[15,14]],T('encre',.42));for(let i=0;i<9;i++){const u=i/9,yy=8-u*170;brise(c,[[2+b*u,yy],[13*(1-u*.8)+2,yy+15]],T('encre',.7),1.3);brise(c,[[2+b*u,yy],[-11*(1-u*.8)+2,yy+15]],T('encre',.3),1.3)}brise(c,[[0,14],[2+b,-190]],T('os',.95),2.4);c.restore()}
  if(o.nag!==0)for(const d of [-1,1]){c.save();c.scale(d,1);c.translate(112,30);c.rotate(.12+Math.sin(TT*1.6+(d>0?.6:0))*.12);c.scale(1.9,1.9);c.drawImage(d>0?GB4.Q.n:GB4.Q.nf,-14,-34,130,120);c.restore()}
  const lev=(an,k)=>{const co=Math.cos(an),si=Math.sin(an);return[mw*k*Math.sign(co)*Math.pow(Math.abs(co),.82),(si<0?mh:mh*.94)*k*si+(si>0?0:0)]};
  const dem=(d)=>{c.save();c.scale(d,1);const v=d>0?.12:-.1,P=(q,t)=>poly(c,q,T('peau',cl(t+v)));
    const A=[0,Yh-78],B=[48,Yh-70],C=[102,Yh*.86-46],D_=[138,Yh*.3-26],E=[146,16],F=[132,Yb*.6+26],G=[88,Yb+36],I=[34,Yb+54],J=[0,Yb+58];
    const a=lev(-PI/2,1),b=lev(-1.12,1),e=lev(-.62,1),f=lev(-.12,1),g=lev(.42,1),h=lev(.95,1),i=lev(PI/2,1);
    P([A,B,b,a],.62);P([A,B,[20,Yh-30]],.8);P([B,C,e,b],.5);P([B,C,[70,Yh*.9-38]],.7);P([C,D_,f,e],.42);P([C,D_,[112,Yh*.5-20]],.56);P([D_,E,f],.3);P([E,F,g,f],.36);P([F,G,h,g],.26);P([G,I,h],.34);P([I,J,i,h],.22);P([I,J,[14,Yb+26]],.36);
    for(const q of [[A,[20,Yh-30],b],[B,[70,Yh*.9-38],e],[C,[112,Yh*.5-20],f],[E,g],[F,h],[I,h]])brise(c,q,T('peau',cl(.95+v),.5),1.2);
    [[[[96,24],[112,28],[123,21],[139,31]],3.4],[[[56,Yb-4],[65,Yb+13],[58,Yb+23],[67,Yb+42]],3.2]].forEach(([q,l],i)=>GB4.dechire(c,q,l,31+i,.36+v,{pied:1}));/* elles partent des lèvres */
    /* ouïes de profil perdu */for(let k=0;k<4;k++){const X0=143+k*7;K4.ligne(c,[[X0,-34+k*4],[X0+7,2],[X0,40-k*3]],T('encre',.02),5);K4.ligne(c,[[X0+3,-32+k*4],[X0+10,2],[X0+3,38-k*3]],T('os',cl(.7+v),.9),1.6)}
    brise(c,[A,B,C,D_,E],T('os',d>0?1:.6,.95),d>0?3:1.6);brise(c,[E,F,G,I],T('os',.6,d>0?.55:.25),1.6);c.restore()};
  dem(-1);dem(1);
  /* le vide */
  const M=new Path2D();for(let i=0;i<=48;i++){const p=lev(i/48*TAU,1.02);i?M.lineTo(p[0],p[1]):M.moveTo(p[0],p[1])}M.closePath();c.fillStyle=T('encre',0);c.fill(M);c.save();c.clip(M);
  {const g=c.createRadialGradient(0,0,4,0,0,mw);g.addColorStop(0,'#01030c');g.addColorStop(.55,'#071634');g.addColorStop(1,'#17406c');c.save();c.scale(1,mh/mw);c.fillStyle=g;c.fillRect(-mw*1.1,-mw*1.1,mw*2.2,mw*2.2);c.restore()}
  if(o.fond)o.fond(c);
  /* quatre anneaux de dents qui se contractent vers la gorge */
  const vit=(TT*.55)%1;for(let q=4;q>=1;q--){const u=q-vit,k=Math.pow(.76,u),n=20;if(k<.2)continue;const al=Math.min(1,(4-u)*1.5);c.globalAlpha=g0*Math.max(0,al);for(let i=0;i<n;i++){const an=(i+(q%2)*.5)/n*TAU+.03*Math.sin(TT*2+i),p=lev(an,k),z=lev(an,k*.62);GB4.dent(c,p[0],p[1],(z[0]-p[0])*(.62+.3*h2(i,q+11)),(z[1]-p[1])*(.62+.3*h2(i,q+11)),6.4*k,-.05-.13*u,.1+.1*h2(i,q+17))}
    /* le bourrelet de chair où elles sont plantées, par-dessus leur pied : encre, puis l'arête mouillée, comme de profil */{const B=(z,l,col)=>{c.strokeStyle=col;c.lineWidth=l*k;c.beginPath();for(let i=0;i<=60;i++){const an=i/60*TAU,p=lev(an,k*(z+.012*Math.sin(an*n)));i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}c.closePath();c.stroke()};B(1.07,17,T('encre',.03));B(1.055,10,T('encre',.2-.03*u));B(1.02,1.7,T('peau',.6-.09*u))}}
  c.globalAlpha=g0;if(o.dev)o.dev(c);if(o.lan!==0){const k=(o.lan==null?1:o.lan)*j;lueur(c,0,4,30,.55*k,'255,186,104');lueur(c,0,4,9,.95*k,'255,236,190')}
  c.restore();
  /* gencive et premier rang : les grandes dents, celles du profil */
  c.strokeStyle=T('encre',.03);c.lineWidth=9;c.stroke(M);for(let i=0;i<22;i++){const an=(i+.5)/22*TAU,haut=Math.sin(an)<0,p=lev(an,1.03),z=lev(an,.5),l=(haut?.98:.74)*(.78+.42*h2(i,3))*lp(.34,1,j);GB4.dent(c,p[0],p[1],(z[0]-p[0])*l*.72+ (haut?0:0),(z[1]-p[1])*l*.72+(j<.3?(haut?14:-12)*(1-j/.3):0),8.4,.06*(Math.cos(an)>0?1:0),.05+.07*h2(i,7))}
  c.strokeStyle=T('encre',.04);c.lineWidth=6;c.stroke(M);
  c.strokeStyle=T('os',.9,.5);c.lineWidth=1.4;c.stroke(M);
  /* les yeux : deux grappes qui pleurent l'encre */
  for(const d of [-1,1])YX.forEach(([ex,ey,es],i)=>{const X0=d*(ey<-10?ex*lp(.94,1,j):Math.max(ex*lp(.94,1,j),mw+(i===8?25:11))),/* ceux des joues restent hors des lèvres */Y0=ey<-10?Yh+(ey+22)*lp(.62,1,j)-lp(4,0,j):ey*1.2,k=typeof R==='function'?R(i*2+(d>0?1:0)):R;if(i<3){c.strokeStyle=T('encre',.02);c.lineWidth=es*.5;c.beginPath();c.moveTo(X0,Y0);c.quadraticCurveTo(X0+d*6,Y0+es*1.6,X0+d*3,Y0+es*(2.6+.5*Math.sin(TT+i)));c.stroke()}
    c.fillStyle=T('encre',0);c.beginPath();c.ellipse(X0,Y0,es*1.35,es*1.1,d*.3,0,TAU);c.fill();if(k<.03)return;lueur(c,X0,Y0,es*3.4,.34*k,'190,232,244');c.save();c.translate(X0,Y0);c.rotate(d*(.25+i*.1));c.fillStyle='#f2fbf6';c.beginPath();c.ellipse(0,0,es,es*.76*k,0,0,TAU);c.fill();c.fillStyle='#030817';c.beginPath();c.ellipse(0,0,es*.2,es*.7*k,0,0,TAU);c.fill();c.restore()});
  c.restore()}
/* vu du dedans : le palais et la mâchoire se referment sur ce qu'il avale. k : 0 grand ouvert, 1 fermé */
function dedans(c,k,TT){const N=11,rang=(haut,pr)=>{const s=pr?1:.74,y0=haut?lp(-150,268,k)+(pr?16:-14):lp(690,272,k)-(pr?16:-14),d=haut?1:-1,arc=x=>y0+d*-.00055*(x-480)*(x-480)*-1*lp(1,.25,k),P=[[-260,haut?-300:840]];for(let i=0;i<=24;i++){const x=-260+i*60;P.push([x,arc(x)+d*7*Math.sin(i*1.9)])}P.push([1220,haut?-300:840]);
    const n=pr?N:N+4;for(let i=0;i<n;i++){const u=(i+.5)/n,x=lp(-150,1110,u),l=(150+60*h2(i,pr?41:42))*s*(haut?1:.84),yy=arc(x)-d*14,w=(46+10*h2(i,43))*s,m=(480-x)*.05;c.beginPath();c.moveTo(x-w,yy);c.lineTo(x+w,yy);c.quadraticCurveTo(x+w*.5+m,yy+d*l*.5,x+m,yy+d*l);c.quadraticCurveTo(x-w*.5+m,yy+d*l*.5,x-w,yy);c.fillStyle=T('os',pr?.08:.02);c.fill();
      /* la tranche tournée vers la lune */const q=x<480?1:-1;c.beginPath();c.moveTo(x+q*w,yy);c.quadraticCurveTo(x+q*w*.5+m,yy+d*l*.5,x+m,yy+d*l);c.quadraticCurveTo(x+q*w*.1+m,yy+d*l*.5,x+q*w*.35,yy);c.fillStyle=T('os',pr?.95:.6);c.fill()}
    c.beginPath();P.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fillStyle=pr?'#040b20':'#081a38';c.fill();for(let i=1;i<24;i++){const x=-260+i*60;brise(c,[[x,arc(x)],[480+(x-480)*1.35,arc(x)-d*170]],T('peau',.32,.5),pr?5:3)}brise(c,P.slice(1,-1),T('os',.8,.75),pr?4:2.4)};
  rang(true,false);rang(false,false);rang(true,true);rang(false,true)}
return{gueule,dedans}})();
