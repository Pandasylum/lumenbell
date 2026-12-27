/* Cendre-Argent : le Lumen du vieil homme a rempli le Désenchaîné. Plus grand, plaques soulevées par la lumière, cœur allumé, barre devenue lame de Lumen,
   cape en langues d'argent, débris et maillons qui tournent autour de lui ; la silhouette de L'Argenté se dresse dans son dos et refait son geste. */
const CA=(()=>{const {chaine,T,cl,lp,ez,rn,poly,lisse,brise,TAU}=K5;
const Q=UNI5.cuve({fer:()=>DZ.ton(0,()=>forge()),ombre(){const w=250,h=230,S=LB.cacheLayer(w,h,c=>{const k=document.createElement('canvas'),m=c.getTransform();k.width=c.canvas.width;k.height=c.canvas.height;const x=k.getContext('2d',{willReadFrequently:true});x.setTransform(m);x.save();x.translate(118,222);AG.draw(x,0,0,.4,{lant:1,halo:0,neuf:1});x.restore();
    /* une seule lumière : chaque ton du dessin devient un ton d'argent */const I=x.getImageData(0,0,k.width,k.height),d=I.data;for(let i=0;i<d.length;i+=4)if(d[i+3]){const l=(d[i]*.3+d[i+1]*.59+d[i+2]*.11)/255,q=LB.vol.ramp(K5.R.argent,.4+.62*Math.pow(l,.8));d[i]=q[0];d[i+1]=q[1];d[i+2]=q[2]}x.putImageData(I,0,0);x.setTransform(1,0,0,1,0,0);
    x.globalCompositeOperation='destination-in';const g=x.createLinearGradient(0,k.height*.42,0,k.height*.8);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,k.width,k.height);c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(k,0,0);c.restore();k.width=0},{jet:true,k:3});S._b=[-118,-222,w,h];return S}});
const lueur=(c,x,y,r,a)=>{const g=c.createRadialGradient(x,y,2,x,y,r);g.addColorStop(0,'rgba(244,246,248,'+a+')');g.addColorStop(.4,'rgba(214,220,226,'+a*.4+')');g.addColorStop(1,'rgba(201,206,211,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};
/* débris en ronde : ellipse autour du buste ; av = moitié devant */
/* n-ième débris : de vrais morceaux de son armure (FER5), un sur cinq est un bout de sa chaîne */
const debri=(c,i,s)=>{if(i%5===0){const w=s*.42;chaine(c,[[-s*1.1,-s*.5],[-s*.2,s*.1],[s*.5,-s*.1],[s*1.2,s*.5]],Math.max(3.4,w),4,.5)}else FER5.pose(c,s*1.15,i*13+5,0)};
const orbite=(i,t)=>{const r=rn(77+i*31),R=196+r()*46,a=t*(.42+.05*((i*7)%3)/2)+i/18*TAU,z=Math.sin(a);return{z,s:(5+r()*10)*(1+.3*z),x:Math.cos(a)*R+4,y:-271+r()*70+z*40,w:(t*1.4+i)*.6}};
function ronde(c,t,av){if(av)return;for(let i=0;i<18;i++){const o=orbite(i,t);if(o.z>0)continue;/* débris derrière lui : rien ne traverse le corps ni les bras */c.save();c.translate(o.x,o.y);c.rotate(o.w);c.globalAlpha*=cl(-o.z*6);debri(c,i,o.s);c.restore()}}
/* la lumière ne les porte plus : l'un après l'autre ils tombent, rebondissent à peine et restent sur la dalle. d secondes depuis la fin de la lumière ; M(point) les met dans la salle, k son échelle, sol la dalle */
function tombent(c,t0,d,M,k,sol){for(let i=0;i<18;i++){const e=d-.035*((i*7)%18),o=orbite(i,t0+Math.min(d,.035*((i*7)%18)));if(o.z>0)continue;const p=M([o.x,o.y]),y1=sol+3*(i%5),T0=Math.sqrt(2*Math.max(4,y1-p[1])/980),u=Math.max(0,Math.min(e,T0)),v=e-T0,pl=cl(v/.16),b=v>0&&v<.24?Math.sin(v/.24*Math.PI)*7:0;if(v>0)K5.ombre(c,p[0]+2,y1+3,o.s*k*1.5,o.s*.4*k,.55*pl);c.save();c.globalAlpha*=cl(-o.z*6);c.translate(p[0]+22*Math.cos(i)*u,v>0?y1-b:p[1]+490*u*u);c.scale(k,k*lp(1,.55,pl));c.rotate(o.w+(i%2?3:-3)*(u+.12*cl(v/.24)));debri(c,i,o.s);c.restore()}}
/* ---------- lame : la barre a éclaté sous le Lumen. Ses tronçons de fer restent pris dans l'âme de la lame, ses frettes la serrent encore, la lumière forge les deux tranchants ----------
   Repère de la barre : la main est en y -62, la pointe vers le haut */
const CO={g:[[-8,-88],[-21,-104],[-24,-176],[-17,-183],[-25,-197],[-27,-292],[-19,-300],[-24,-314],[-16,-384],[2,-446]],d:[[2,-446],[13,-380],[20,-338],[13,-329],[22,-318],[25,-222],[17,-213],[23,-201],[21,-104],[8,-88]]},AME=[[-6.5,-90],[-7,-240],[-4.5,-366],[1,-404],[5,-364],[7,-240],[6.5,-90]];
const TR=[[-94,-128],[-137,-166],[-181,-228],[-238,-262],[-275,-316],[-328,-352]];
function forge(){return DZ.cale(110,500,55,470,c=>{const {ligne,piece,P,B}=K5,A=(v,a)=>T('argent',v,a),tout=[...CO.g,...CO.d.slice(1)],corps=()=>poly(c,tout,A(.3));corps();
  const S=new Path2D();tout.forEach((q,i)=>i?S.lineTo(...q):S.moveTo(...q));S.closePath();c.save();c.clip(S);
  /* deux biseaux, chacun taillé en facettes franches */
  poly(c,[...CO.g,[0,-404],[-6,-240],[-6,-88]],A(.62));poly(c,[[0,-404],...CO.d,[6,-88],[6,-240]],A(.4));
  for(const [v,q] of [[.86,[[-30,-104],[-15,-100],[-16,-180],[-30,-176]]],[.5,[[-15,-100],[-5,-92],[-6,-150],[-16,-178]]],[.74,[[-30,-198],[-16,-186],[-6,-252],[-30,-262]]],[.94,[[-30,-262],[-14,-256],[-17,-306],[-30,-300]]],[.56,[[-14,-256],[-5,-250],[-5,-330],[-17,-306]]],[.82,[[-26,-314],[-12,-318],[-2,-404],[-3,-440],[-18,-384]]],[.97,[[-18,-384],[-9,-372],[1,-404],[2,-446]]],
    [.56,[[30,-104],[14,-102],[15,-196],[30,-200]]],[.3,[[14,-102],[5,-92],[6,-170],[15,-196]]],[.62,[[30,-222],[15,-216],[13,-290],[30,-318]]],[.34,[[15,-216],[6,-206],[6,-300],[13,-290]]],[.52,[[22,-336],[10,-332],[4,-404],[2,-446],[14,-380]]]])poly(c,q,A(v));
  B(c,null,[-28,-440,28,350],34,A(1,.5),71,-1.52,46,1.5);B(c,null,[4,-430,24,340],26,A(.12,.35),73,-1.6,40,1.8);
  /* fêlures dans la lumière */for(const L of [[[-24,-140],[-14,-146],[-16,-158],[-6,-166]],[[-27,-270],[-16,-276],[-12,-292],[-5,-296]],[[24,-250],[15,-256],[16,-270],[6,-278]]]){brise(c,L,A(.18,.8),1.5);brise(c,L.map(q=>[q[0]+.9,q[1]+1]),A(1),.8)}c.restore();
  /* tranchants : arête vive d'un côté, sourde de l'autre */brise(c,CO.g,'#ffffff',2);brise(c,CO.d,A(.8),1.2);
  /* âme : creux blanc, puis les tronçons de fer, cassés en biseau */poly(c,AME.map(q=>[q[0]*1.35,q[1]]),A(.16));poly(c,AME,'#ffffff');
  TR.forEach(([a,b],i)=>{const w=6.6-i*.55,z=i%2?3:-3;poly(c,[[-w,a+z],[w,a-z],[w*.96,b+z+3],[w*.2,b-2],[-w*.96,b-z]],T('fer',.1));poly(c,[[-w,a+z],[-w*.3,a],[-w*.3,b],[-w*.96,b-z]],T('fer',.62));poly(c,[[w*.45,a],[w,a-z],[w*.96,b+z+3],[w*.5,b]],T('fer',.02));brise(c,[[-w*.1,a-5],[w*.4,(a+b)/2],[-w*.2,b+7]],A(.9,.75),.9)});
  /* frettes de la barre, forcées, qui mordent encore la lame */for(const [y,w,r] of [[-172,29,-.1],[-268,31,.08]]){c.save();c.translate(0,y);c.rotate(r);for(const s of [-1,1]){const q=[[s*3,-6],[s*w,-8],[s*(w+5),-1],[s*(w-1),7],[s*4,6]];poly(c,q,T('fer',.14));poly(c,[q[0],q[1],q[2],[s*w,-3],[s*3,-2]],T('fer',s<0?.86:.56));c.fillStyle=T('fer',.02);c.beginPath();c.arc(s*(w-8),1,2.2,0,TAU);c.fill();brise(c,[[s*3,7],[s*(w-1),8]],A(.95,.8),1)}c.restore()}
  /* garde : la platine du mur, tordue en deux ailes, une pierre encore prise dedans */
  for(const s of [-1,1]){const g=s<0?[[-5,-84],[-22,-94],[-40,-116],[-37,-92],[-24,-76],[-5,-72]]:[[5,-84],[20,-92],[34,-108],[36,-88],[22,-74],[5,-72]];poly(c,g,T('fer',.16));poly(c,[g[0],g[1],g[2],[s*30,-96],[s*18,-84],[s*5,-79]],T('fer',s<0?.84:.55));brise(c,[g[0],g[1],g[2]],T('fer',1),1.2);c.fillStyle=T('fer',.02);c.beginPath();c.arc(s*19,-82,2.6,0,TAU);c.fill()}
  piece(c,P('M-11 -92L-4 -101L8 -97L13 -84L6 -72L-9 -73Z'),[-11,-101,24,29],.62,{r:'pierre',w:3});brise(c,[[-3,-99],[1,-88],[-4,-80],[2,-73]],A(1),1.6);
  /* poignée : la barre nue ; pommeau : son bout arraché */DZ.hampe(c,-74,8,5);for(const y of [-38,-28,-18]){ligne(c,[[-9,y+3],[0,y],[9,y-3]],T('fer',.04),5.4);ligne(c,[[-9,y+2.4],[0,y-.6],[9,y-3.6]],T('fer',.66),2.6)}DZ.cassure(c)},3)}
function lame(c,t,p){const A=(v,a)=>T('argent',v,a);
  /* halo serré, dans la forme de la lame */c.save();c.lineCap='round';c.lineJoin='round';for(const [w,a] of [[74,.05],[54,.07],[36,.1]]){c.strokeStyle=A(.8,a*(.8+.5*p));c.lineWidth=w;c.beginPath();c.moveTo(0,-110);c.lineTo(0,-380);c.stroke()}c.restore();
  DZ.pose(c,Q.fer);
  /* le pouls : une onde part de la main, passe entre les tronçons de fer, sort par la pointe */
  const u=(t*.62)%1,y=-90-u*u*(3-2*u)*340;c.save();c.beginPath();AME.forEach((q,i)=>i?c.lineTo(q[0]*1.1,q[1]):c.moveTo(q[0]*1.1,q[1]));c.closePath();c.clip();const g=c.createLinearGradient(0,y+46,0,y-22);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.7,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(-12,y-24,24,72);c.restore();
  for(const s of [-1,1]){const E=s<0?CO.g:CO.d.slice().reverse(),at=Y=>{for(let i=1;i<E.length;i++)if(E[i][1]<=Y){const k=(Y-E[i-1][1])/(E[i][1]-E[i-1][1]||1);return lp(E[i-1][0],E[i][0],k)}return 2},L=[];for(let j=0;j<=8;j++){const Y=Math.max(-444,Math.min(-90,y+22-j*7));L.push([at(Y),Y])}brise(c,L,'rgba(255,255,255,'+(.9*Math.sin(Math.PI*u))+')',3.4)}
  /* éclats de lame : quittent le tranchant, tournent, reviennent s'y ficher */const r=rn(91);for(let i=0;i<11;i++){const s=i%2?1:-1,Y=-120-r()*270,z=2.6+r()*4.4,q=.5+.5*Math.sin(t*(.7+r()*.5)+i*1.9),d=25+q*(7+r()*13),a=t*(.3+r()*.4)*s+i;meche5(c,s*d,Y-q*9,-Math.PI/2+.5*Math.sin(a),z*3,i,t,'lumen')}
  /* filets de Lumen qui remontent de la poigne */for(let i=0;i<3;i++){const L=[];for(let j=0;j<=12;j++){const k=j/12;L.push([Math.sin(k*7-t*3.2+i*2.1)*(9+13*k)*(1-k*.35),-66-k*(150+i*38)])}K5.ligne(c,L,A(.95,.5),1.5-.3*i)}}
function draw(c,x,y,t){const p=.5+.5*Math.sin(t*2.1),sc=.97;
  DZ.draw(c,x,y,t,{k:1,e:7+2*p,lant:1,s:sc,ba:-1.76,e1:[146,-190],h:[122,-112],e2:[-150,-216],h2:[-212,-172],repli:.3,ecart:1,poignet:-.1,maillons:4,
    dos:c=>{lueur(c,0,-250,300,.34+.1*p);
      c.save();const S=Q.ombre;c.translate(168+Math.sin(t*.9)*4,-128+Math.sin(t*1.1)*3);c.scale(1.7,1.7);c.globalAlpha=.24;c.save();c.translate(8,3);c.drawImage(S,...S._b);c.restore();c.globalAlpha=.9+.1*p;c.drawImage(S,...S._b);c.restore();
      ronde(c,t,false);
      /* le corps de lumière, visible entre les plaques */c.fillStyle=T('argent',.86);lisse(c,[[-104,-300],[-40,-330],[40,-330],[112,-306],[118,-250],[84,-200],[70,-150],[-60,-150],[-86,-204],[-116,-250]],1);c.fill();lueur(c,-6,-236,170,.8)},
    lame:c=>lame(c,t,p)});
  c.save();c.translate(x,y);c.scale(sc,sc);lueur(c,-14,-220,120,.5+.2*p);
  /* la lame éclaire le sol et le bas des jambes */c.save();c.scale(1,.16);{const g=c.createRadialGradient(-110,20,10,-110,20,230);g.addColorStop(0,'rgba(222,228,233,'+(.34+.12*p)+')');g.addColorStop(1,'rgba(201,206,211,0)');c.fillStyle=g;c.fillRect(-350,-220,480,480)}c.restore();ronde(c,t,true);
  /* Lumen qui monte du sol */const r=rn(29);for(let i=0;i<26;i++){const a=(r()-.45)*300,h=r()*220,u=(t*(.2+r()*.2)+r())%1,z=1.2+r()*2.4;c.globalAlpha=Math.sin(Math.PI*u);const X=a+Math.sin(t*1.2+i)*7,Y=-h-u*120;r();meche5(c,X,Y,-Math.PI/2,z*3.4,i,t,'lumen')}c.restore()}
return{draw,lame,ronde,tombent,lueur,Q,fer:()=>Q.fer}})();
