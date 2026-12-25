/* ---------- TOU : l'aileron fait le tour de la lune (phase III, lune avalée, 3,35 à 4,95) ----------
   Un vrai trajet dans la mer de feuillets : X en travers, Z en profondeur. Taille, hauteur et ligne de mer en découlent ; il tourne au large du ponton et rapetisse peu à peu. */
const TOU=(()=>{const CAM=86.8,HOR=312,D0=3.35,D1=4.95,PASSE=[[350,2.36],[520,2.4],[700,2.24],[830,1.85],[890,1.4],[898,1],[882,.7],[854,.45],[818,.27],[760,.19],[690,.16]].map(p=>[p[0],Math.log(p[1])]),K=PASSE;
const cr=(a,b,c,d,u)=>.5*(2*b+(c-a)*u+(2*a-5*b+4*c-d)*u*u+(3*b-a-3*c+d)*u*u*u),L=[];for(let i=0;i<K.length-1;i++)for(let k=0;k<20;k++){const q=n=>K[Math.max(0,Math.min(K.length-1,n))],u=k/20;L.push([0,1].map(j=>cr(q(i-1)[j],q(i)[j],q(i+1)[j],q(i+2)[j],u)))}L.push(K[K.length-1]);
const A=[0];for(let i=1;i<L.length;i++)A.push(A[i-1]+Math.hypot((L[i][0]-L[i-1][0])/230,L[i][1]-L[i-1][1]));const TOT=A[A.length-1];
/* instant t : écran x, y (ligne de mer), taille s, cap a (0 : vers la droite, PI/2 : il s'éloigne) */
function ou(t){const u=Math.max(0,Math.min(1,(t-D0)/(D1-D0))),d=TOT*u;let i=1;while(i<A.length-1&&A[i]<d)i++;const v=(d-A[i-1])/(A[i]-A[i-1]||1),x=lerp(L[i-1][0],L[i][0],v),s=Math.exp(lerp(L[i-1][1],L[i][1],v)),m=k=>{const S=Math.exp(L[k][1]);return[(L[k][0]-480)/S,300/S]},P=m(i-1),Q=m(i);return{x,y:HOR+CAM*s,s,a:Math.atan2(Q[1]-P[1],Q[0]-P[0])}}
/* av : devant le ponton, ou derrière lui */
function peint(c,t,T,av,O5,eclaire){if(t<D0||t>D1+.6)return;const q=ou(t),dev=q.y>=444,sort=1-LUX.ez((t-D0)/.34);if(!av){/* il passe derrière la lune : elle le cache, elle et la mer où elle trempe */const R=W_.ms*128;c.save();c.beginPath();c.rect(-300,-300,1600,1200);c.moveTo(W_.mx+R,W_.my);c.arc(W_.mx,W_.my,R,0,Math.PI*2);c.clip('evenodd');c.beginPath();c.rect(-300,-300,1600,1200);c.rect(W_.mx-R,W_.my,2*R,336-W_.my);c.clip('evenodd')}
  const corps=(z,x,y,s)=>{z.save();z.translate(x-52*s,y+4);z.scale(s,s);W_.bl&&W_.bl.fin?BLW.fin(z,104,122,{eye:1}):vane(z,104,122,{eye:1});z.restore()};
  /* bosse de mer à l'échelle de la distance ; sillage : deux lignes de feuillets couchés qui s'écartent et retombent */
  const mer=(x,y,k,w,z,h)=>{c.save();c.translate(x,y);c.scale(z,z);O5.bosseMer(c,0,0,k,w,h);c.restore()};
  const trace=near=>{const g=c.globalAlpha;for(let j=15;j>0;j--){const n=Math.floor(t/.045)-j+1,e=n*.045;if(e<D0+.1||e>D1)continue;const p=ou(e);if((p.s>q.s)!==near||(p.y>=444)!==av)continue;const v=Math.min(1,(t-e)/.68),L=(16+46*v)*p.s;for(const m of [-1,1])for(let i=0;i<4;i++){const h=LB.grands.HZ(n*7+i+(m+1)*50,4),d=L*(.72+.4*h)*m;c.globalAlpha=g*(1-v)*.85;c.save();c.translate(p.x+d*Math.abs(Math.sin(p.a))+(h-.5)*40*p.s*Math.abs(Math.cos(p.a)),p.y+3*p.s+d*.24*Math.abs(Math.cos(p.a))+(LB.grands.HZ(n+i,9)-.5)*7*p.s);c.scale(p.s,p.s*.42);leaf(c,0,0,h*6.3,.45+.55*LB.grands.HZ(n*3+i,m+5),PAPER[(n+i)%4],false);c.restore()}}c.globalAlpha=g};
  trace(false);if(dev===av&&t<=D1){const {x,y,s}=q,co=Math.cos(q.a),kx=(co>0?-1:1)*Math.max(.24,Math.abs(co)),w=150*s;mer(x,y+3*s,.5,64*(.55+.45*Math.abs(co)),s,T);
    eclaire(c,z=>{z.save();z.beginPath();z.moveTo(x-w*1.6,y-190*s);z.lineTo(x+w*1.6,y-190*s);for(let i=0;i<=24;i++){const X=x+w*1.6*(1-i/12);z.lineTo(X,y-1.5*s+2.6*s*Math.sin(X*.06/s+T*7))}z.closePath();z.clip();
        /* son épaisseur, quand il se tourne : le flanc à l'ombre, puis la plume */const ep=Math.sin(q.a)*8*s;if(ep>.6)for(let i=4;i>0;i--){z.save();z.translate(x+ep*i/4*(co>0?-1:1),0);z.scale(kx,1);z.translate(-x,0);corps(z,x,y+4*s+118*s*sort,s);z.restore()}
        z.save();z.translate(x,0);z.scale(kx,1);z.translate(-x,0);corps(z,x,y+4*s+118*s*sort,s);z.restore();z.restore()},{om:lerp(.55,.9,Math.min(1,s/2)),re:1,w:1.2+.8*s,src:[W_.mx,W_.my],au:[x,y-90*s*.4],rc:'#f4faf0',col:'#030a20',z:[x-w*1.3,y-175*s,x+w*1.3,y+20*s]});
    /* la mer se referme devant lui : bourrelet, puis écume de feuillets de part et d'autre */
    mer(x,y+7*s,.34,58*(.6+.4*Math.abs(co)),s,T+2);if(s>.6)O5.gerbe(c,x-(co>0?1:-1)*26*s*Math.abs(co),y+5*s,((t-D0)*2.2)%1*.8,.17*s,200+((t-D0)*2.2|0),{n:60,h:110,d:.75})}
  trace(true);if(!av)c.restore()}
return{ou,peint}})();
