/* ---------- Partager, plan 3 : au-dessus des nuages, trois tours répondent l'une après l'autre, trois restent noires ; puis le Phare Noyé, sa cloche fêlée dans les rochers ---------- */
const F3={d:9,r:{1:1.1,3:2.9,6:4.7}},S3F=[[1,-118,250,1.35],[2,-330,470,1.7],[3,62,430,1.6],[5,-60,760,2],[6,268,330,1.45],[4,430,680,2]];
function fin3(c,t){const e=so(w(t,-1.5,F3.d+1)),jo=.35+.5*es(t,1,8);cam({x:lp(-120,96,e),z:lp(-330,-190,e),h:lp(120,138,e),vx:480,vy:lp(270,258,e)});ciel(c,{lx:600,z:1.16});
 {const y=CA.vy;c.save();c.globalCompositeOperation='screen';c.fillStyle=lg(c,0,y-260,0,y+60,[[0,'rgba(255,160,110,0)'],[.8,`rgba(255,176,120,${.62*jo})`],[1,'rgba(255,170,130,0)']]);c.fillRect(X0,y-260,LA,320);c.restore()}
 const L=[];for(const [n,x,z,k] of S3F){const r=F3.r[n];L.push([z,()=>beffroi(c,n,x,122-104*k,z,t,k,r?t-r:-1)])}oiseaux(c,t,-118,112,250,46,9,L);oiseaux(c,t+3,268,116,330,40,6,L);
 scene(c,t,L,{h:-14,lx:600,Zm:-60,ref:{x:0,z:-260}});c.save();c.globalCompositeOperation='soft-light';c.fillStyle=lg(c,0,CA.vy-60,0,540,[[0,'rgba(255,200,150,0)'],[.16,`rgba(255,200,150,${.6*jo})`],[1,`rgba(255,180,140,${.2*jo})`]]);c.fillRect(X0,CA.vy-60,LA,700);c.restore();vign(c,.42)}
/* le large : des rangs de houle ; la lune y laisse son chemin */
let T3=0;const mer3=(X,Z)=>7*Math.sin(X*.011+Z*.02+T3*.9)+5*Math.sin(X*.023-Z*.013-T3*1.3)+3*Math.sin(X*.05+Z*.05+T3*2);
/* le dos de chaque houle : des vaguelettes en écaille, le creux sombre dessous, la crête qui prend la lune ; sur son chemin elles brillent. Elles glissent et respirent avec la houle. */
const vagF=(c,Z,s,g,x0,x1)=>{const n=Math.round(Z),s0=F/Math.max(60,Z+600),D=Math.max(15/s0,Math.min(58,84/s0)),dr=T3*(5+3*HZ7(n,3));for(let r_=0;r_<(s0>1.1?3:s0>.7?2:1);r_++)for(let i=Math.floor((x0-dr)/D);i<=(x1-dr)/D;i++){const h=HZ7(i,n+r_*7),h2=HZ7(i+37,n+r_*7);if(h>.8+.2*cl(s0-.8))continue;const X=(i+h2)*D+dr,q=CA.p(X,g(X,Z),Z),vi=.5+.5*Math.sin(T3*(1.1+h)+h2*40),l=(.42+.7*h2)*D*s,e=Math.min(l*.16,(2+4.4*h)*s+.5)*(.6+.4*vi),y=q[1]+(2+13*h2+r_*13)*s,a=(X-520)/(120+Z*.12),lu=Math.exp(-a*a);
  c.fillStyle=`rgba(3,24,36,${.42*(.5+.5*h)})`;c.beginPath();c.moveTo(q[0]-l*.55,y+e*.5);c.quadraticCurveTo(q[0]-l*.05,y-e*.6,q[0]+l*.55,y+e*.4);c.quadraticCurveTo(q[0]+l*.1,y+e*1.5,q[0]-l*.55,y+e*.5);c.fill();
  c.fillStyle=lu>.3&&h<.5?`rgba(214,255,236,${(.2+.6*vi)*lu})`:`rgba(124,206,192,${.12+.26*vi*(.4+h2*.6)})`;c.beginPath();c.moveTo(q[0]-l*.5,y+e*.25);c.quadraticCurveTo(q[0]-l*.08,y-e*1.7,q[0]+l*.5,y);c.quadraticCurveTo(q[0],y-e*.5,q[0]-l*.5,y+e*.25);c.fill();}};
const M3=terreF({Z0:-330,Z1:7000,pas:34,r:1.07,g:mer3,o:u=>hexm('#06202e','#2f7a80',u),m:u=>hexm('#0d3a48','#5db0a6',u),c:u=>hexm('#2f8486','#a6e4cf',u),tache:(X,Z)=>{const a=(X-520-Z*.0)/(120+Z*.12);return .34*Math.exp(-a*a)*(.55+.45*Math.sin(X*.07+Z*.09+T3*2.2))},arete:'rgba(190,244,224,.1)',un:1,det:(...a)=>vagF(...a)});
/* la mer contre un rocher : une lisière d'écume cassée, qui va et vient ; p = [x, y, échelle] de son pied */
const ecuF=(c,p,t,X)=>{const [x,y,s]=p,n=Math.abs(Math.round(X));for(let i=0;i<13;i++){const h=HZ7(i,n),h2=HZ7(i+20,n),u=.5+.5*Math.sin(t*(.7+.4*h)+h2*30),a=(i/12*2-1)*118*s,l=(9+17*h)*s,e=(1.2+2.6*h2)*s*(.5+.5*u),Y=y-(13-5*u-5*h2*(1-Math.abs(i/6-1)))*s;c.fillStyle=`rgba(214,250,236,${.2+.42*u*h2})`;c.beginPath();c.moveTo(x+a-l,Y+e*.4);c.quadraticCurveTo(x+a-l*.2,Y-e*1.3,x+a+l,Y);c.quadraticCurveTo(x+a,Y+e*.7,x+a-l,Y+e*.4);c.fill()}};
/* un nuage seul dans un ciel d'image (C1, C2) : celui du Hub, en volume, dans les tons du lieu ; [x, y, l, h, forme, vitesse, clarté] */
const TNU={vert:['#0b2a3a','#164453','#27666f','#4a948f','#86c9b8','#cdf3e2'],aube:['#4a4478','#675b8c','#8d749c','#bb90a2','#e6b4a6','#ffe0c4']};
const nuaF=(c,t,ton,lune,N)=>{const G=B.nuF||(B.nuF={});for(const [x,y,l,h,f,v,a] of N){const id=ton+f+l,g=G[id]||(G[id]=toile(l*1.3,h*2.4,1.8,c=>{HB.bancN(c,l*.65,h*1.7,l,h,f,TNU[ton],.3,.5,[lune[0]-x+l*.65,lune[1]-y+h*1.7])}));c.globalAlpha=a;c.drawImage(g,x+v*t-l*.65,y-h*1.7,l*1.3,h*2.4);c.globalAlpha=1}};
/* ceux du Phare Noyé ; dx, dy : le glissement du ciel */const nuaP=(c,t,dx,dy)=>nuaF(c,t,'vert',[600+dx,90+dy],[[70+dx,130+dy,330,40,31,1.6,.94],[930+dx,96+dy,360,46,23,1.2,.94],[300+dx,226+dy,260,24,41,2.2,.86],[770+dx,214+dy,300,26,57,1.8,.86]]);
const F3B={d:9};
function fin3b(c,t){T3=t;const e=so(w(t,-1,F3B.d+1));cam({x:lp(-150,40,e),z:lp(-640,-560,e),h:lp(150,84,e),vx:480,vy:lp(330,350,e)});
 const e_=IMF.f2ci,z=1.42;if(e_){const x=lp(28,-34,e)*.4;c.fillStyle='#0a2036';c.fillRect(X0,0,LA,540);c.drawImage(e_,480-480*z+x-60,CA.vy-(404+20)*z+18,960*z,440*z);nuaP(c,t,x,CA.vy-340)}c.fillStyle='#8fd6c4';c.fillRect(X0,CA.vy-1,LA,60);
 const L=[];for(const q of M3)L.push([q[0],()=>q[1](c)]);
 const ro=(n,X,Z,k,g,h=-14)=>L.push([Z,()=>{const p=pieceF(c,n,X,h,Z,k,{g});if(p&&h>-40)ecuF(c,p,t,X)}]);
 ro('f2rb',-1500,2600,6,0);ro('f2ra',1900,2300,5,1);ro('f2rb',760,900,3,1);ro('f2rc',-560,620,2.6,0);
 L.push([1250,()=>pieceF(c,'f2ph',-300,-26,1250,1.95)]);
 /* l'épave, que la houle remue */L.push([520,()=>{const [x,y]=CA.p(330,-10,520);c.save();c.translate(x,y);c.rotate(.035*Math.sin(t*.8));c.translate(-x,-y);pieceF(c,'f2ep',330,-10+5*Math.sin(t*.9),520,1.25);c.restore()}]);
 /* devant : la cloche fêlée, prise dans les rochers ; elle ne sonne plus, son battant seul tremble */
 ro('f2ra',330,40,1.3,0,-10);ro('f2rb',96,30,.8,1,-10);L.push([-60,()=>{const [x,y,z]=CA.p(150,-6,-60);c.fillStyle='rgba(2,14,22,.5)';c.beginPath();c.ellipse(x-20*z,y+2*z,112*z,13*z,0,0,TAU);c.fill();pieceF(c,'f2cl',150,-14,-60,1.2)}]);ro('f2rc',40,-96,.5,1,-14);ro('f2rb',262,-104,.55,0,-14);ro('f2ra',-430,-200,1.1,1,-22);
 L.sort((a,b)=>b[0]-a[0]);for(const q of L)q[1]();
 {/* embruns et brume */const r=rn(31);for(let i=0;i<9;i++){const x=((r()*1500+t*(8+16*r()))%1500)-270,y=CA.vy+r()*70-20;LB.da.glow(c,x,y,120+90*r(),'170,230,214',.1)}}
 vign(c,.55)}
