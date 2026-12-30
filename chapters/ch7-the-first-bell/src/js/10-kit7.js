/* ---------- le kit du sommet : matières, corps, décor et sorts que le Premier et l'Umbryn partagent ----------
   Fabriqué par tools/c7_kit.py d'après les planches validées (docs/planches/src-c7-p2, docs/planches/src-c7-p3), ne pas retoucher ici. */
const C7K_=(O_,SANS_)=>{
const {toile_,calque_,vu_,guide_,FERME_,LARGE_,VOILE_}=O_;
const H_=(()=>{
const K4=(()=>{const D=LB.da,
 V=LB.vol,
 {TAU,cl,ez,lp,rn,lg,poly,brush:B}=D,
 {ramp,css,mx}=V;
const E=170;
const R=C7C.R_2();
const T=(r,v,a)=>css(ramp(R[r],v),a==null?1:a);
const lisse=(c,P,ferme)=>{const n=P.length;c.beginPath();if(ferme){c.moveTo((P[n-1][0]+P[0][0])/2,(P[n-1][1]+P[0][1])/2);for(let i=0;i<n;i++){const q=P[(i+1)%n];c.quadraticCurveTo(P[i][0],P[i][1],(P[i][0]+q[0])/2,(P[i][1]+q[1])/2)}c.closePath()}
  else{c.moveTo(P[0][0],P[0][1]);for(let i=1;i<n-1;i++)c.quadraticCurveTo(P[i][0],P[i][1],(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2);c.lineTo(P[n-1][0],P[n-1][1])}};
const ligne=(c,P,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';lisse(c,P);c.stroke()};
const brise=(c,P,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()};
const forme=pts=>{const p=new Path2D();pts.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));p.closePath();return p};
const rangs=C7C.rangs(B,T,poly,rn);
const neige=C7C.neige(T,lisse,rn);
function glacons(c,x0,x1,y,len,seed,pas){const r=rn(seed);for(let x=x0+r()*6;x<x1;x+=(pas||7)*(.5+r()*1.2)){const l=len*(.25+r()*r()*1.1),w=1.4+l*.07;poly(c,[[x-w,y],[x+w,y],[x+.3,y+l]],T('glace',.5));poly(c,[[x,y],[x+w,y],[x+.3,y+l]],T('glace',.86));if(l>len*.6){c.fillStyle=T('glace',1,.9);c.fillRect(x+w*.3,y,.8,l*.45)}}}
const cristal=C7C.cristal(T,poly);
const tour=C7C.tour(R,T,V,css,glacons,neige,ramp);
const lueur=D.glow;
const voile=(c,y0,y1,col,a0,a1,x0,x1)=>{c.fillStyle=lg(c,0,y0,0,y1,[[0,css(col,a0)],[1,css(col,a1)]]);c.fillRect(x0==null?-E:x0,Math.min(y0,y1),(x1==null?1300:x1-x0),Math.abs(y1-y0))};
return{E,R,T,D,V,TAU,cl,ez,lp,rn,lg,poly,B,css,ramp,mx,lisse,ligne,brise,forme,rangs,neige,cristal,tour,lueur,voile}})();
const K6=(()=>{const {TAU,cl,ez,lp,rn,lg,poly,brush:B}=LB.da,
 {ramp,css}=LB.vol,
 {lisse,ligne,brise}=K4;
const R=C7C.R();
const T=(r,v,a)=>css(ramp(R[r],v),a==null?1:a),
 P=d=>typeof d==='string'?new Path2D(d):d,
 kM=m=>Math.min(LB.dpr,m||2);
const boite=d=>{const n=(d.match(/-?\d*\.?\d+/g)||[]).map(Number);let a=1e9,b=1e9,e=-1e9,f=-1e9;for(let i=0;i+1<n.length;i+=2){a=Math.min(a,n[i]);e=Math.max(e,n[i]);b=Math.min(b,n[i+1]);f=Math.max(f,n[i+1])}return[a,b,e-a,f-b]};
const piece=C7C.piece(B,P,T,boite);
const cale=(w,h,ox,oy,f,k)=>{const n=R.nuit,L=calque_(w,h,c=>{const m=R.nuit;R.nuit=n;c.translate(ox,oy);f(c);R.nuit=m},{k:kM(k),garde:1});L._b=[-ox,-oy,w,h];return L};
const pose=(c,L,x,y,a,sx,sy)=>{if(x==null){c.drawImage(vu_(L),...L._b);return}c.save();c.translate(x,y);if(a)c.rotate(a);if(sx)c.scale(sx,sy||sx);c.drawImage(vu_(L),...L._b);c.restore()};
const bz=(r,k)=>{if(r.length>4){const f=Math.max(0,Math.min(.99999,k))*(r.length-1),i=Math.floor(f),u=f-i;return[r[i][0]+(r[i+1][0]-r[i][0])*u,r[i][1]+(r[i+1][1]-r[i][1])*u]}const q=1-k,a=q*q*q,b=3*q*q*k,d=3*q*k*k,e=k*k*k;return[a*r[0][0]+b*r[1][0]+d*r[2][0]+e*r[3][0],a*r[0][1]+b*r[1][1]+d*r[2][1]+e*r[3][1]]};
const mel=(a,b,u)=>a.map((p,i)=>[lp(p[0],b[i][0],u),lp(p[1],b[i][1],u)]),
 rang=(L,u)=>{const n=L.length-1,i=Math.min(n-1,u*n|0);return mel(L[i],L[i+1],u*n-i)};
const etoffe=C7C.etoffe(T,bz,lg,lp,mel,rang,rn);
const orPlis=C7C.orPlis(T,bz,cl,lp,mel,poly,rang);
let LA_;
const laiton=()=>LA_||(LA_=LB.laiton(T)),
 galon=(c,L,w,v,r)=>laiton().filet(c,L,w,v,r),
 rivet=(c,x,y,r,v,m)=>laiton().rivet(c,x,y,r,v,m||'acier'),
 clous=(c,L,r,v)=>laiton().clous(c,L,v,r);
const sangle=(c,x,y0,y1,l,k,v,far)=>{const m=(y0+y1)/2,d=(a,b)=>`M${x+a} ${y0}Q${x+a+k} ${m} ${x+a} ${y1}L${x+b} ${y1}Q${x+b+k} ${m} ${x+b} ${y0}Z`;c.fillStyle=T('ombre',0,.7);c.fill(new Path2D(d(-1.2,l+2.4)));piece(c,d(0,l),v,{r:'corne',w:1.4,n:3,t:.5,far,ar:.45});for(const z of [1.4,l-1.4])for(let i=0;i<6;i++){const u=(i+.3)/6,a=y=>[x+z+k*2*y*(1-y),lp(y0,y1,y)];ligne(c,[a(u),a(u+.08)],T('corne',v+.3,.5),.7)}};
const plaq=(c,D,v,far,pan,o)=>{const p=new Path2D(D);c.save();c.translate(1.2,2.4);c.fillStyle=T('ombre',0,.6);c.fill(p);c.restore();c.save();c.translate(.4,1.1);c.fillStyle=T('acier',v+.18);c.fill(p);c.restore();piece(c,D,v,{w:2.6,n:6,t:.7,an:.15,far,ar:.7,...o,sur(){if(pan)poly(c,pan,T('acier',v-.22,.42));if(o&&o.sur)o.sur()}})};
const fen=(c,L,w,r)=>{r=r||'acier';ligne(c,L,T(r,.01),w||2.2);ligne(c,L.map(q=>[q[0]-.5,q[1]+(w||2.2)*.8]),T(r,.86,.7),1)};
const lueur=(c,x,y,r,a,rgb)=>{rgb=rgb||'154,92,255';LB.da.glow(c,x,y,r,rgb,a)};
const {chaineT,ruban,racine,tent,effile}=LB.chair.bras({T,lp,cl,TAU,poly});
const OE={},
 oeC=(c,n,q,x,y,f)=>{let L=OE[n+q];if(!L||!L.width)L=OE[n+q]=cale(26*q,26*q,13*q,13*q,g=>{g.scale(.3*q,.3*q);f(g)});c.save();c.translate(x,y);c.scale(1/q,1/q);pose(c,L);c.restore()};
const oeil=C7C.oeil(T,TAU,ligne,oeC);
const cligne=(t,P,d)=>{const u=((t+d)%P)/.2;return u<1?1-Math.sin(Math.PI*u):1};
const tic=(t,P,d,l)=>{const u=((t-d)%P+P)%P/l;return u<1?Math.sin(Math.PI*u)**2:0};
const eclat=C7C.eclat(T,cl,lp);
const fis=(c,L,w,k)=>k===0?brise(c,L,T('ombre',0),w||2.4):BL.fente(c,L,(w||2.4)*.95);
function chaine(c,L,s,n,v){const K=LB.chaine(T);return K.fil(c,K.pts(L,40),s*1.15,v||.45)}
const lanterne=C7C.lanterne(P,T,ligne,lueur,poly);
const seg=C7C.seg(T,TAU);
const griffe=(c,x,y,a,l,w,k,m,v)=>{c.save();c.translate(x,y);c.rotate(a);const d=(q,z)=>{c.beginPath();c.moveTo(-w*.6,-w*q);c.quadraticCurveTo(l*.5,-w*q*.9,l,k*l*.34);c.quadraticCurveTo(l*.4,w*q*.7+k*l*.06,-w*.6,w*q);c.fill()};c.fillStyle=T(m,v-.3);d(1);const up=Math.cos(a+.6)>=0?-1:1;c.translate(0,up*w*.18);c.fillStyle=T(m,v+.22);d(.5);c.restore()};
const main=C7C.main_2(T,TAU,griffe,piece,pose,seg);
const poing=C7C.poing_2(T,TAU,griffe,piece,seg);
const coude=(S,H,a,b,pli)=>{const dx=H[0]-S[0],dy=H[1]-S[1],d=Math.max(.01,Math.min(a+b-.5,Math.hypot(dx,dy))),q=Math.acos(cl((a*a+d*d-b*b)/(2*a*d)*.5+.5)*2-1),g=Math.atan2(dy,dx)+pli*q;return[S[0]+Math.cos(g)*a,S[1]+Math.sin(g)*a]};
const osP=(A,Z,wa,wm,wz)=>{const l=Math.hypot(Z[0]-A[0],Z[1]-A[1])||1,u=[(Z[0]-A[0])/l,(Z[1]-A[1])/l],n=[-u[1],u[0]],at=(k,w)=>[A[0]+u[0]*l*k+n[0]*w,A[1]+u[1]*l*k+n[1]*w],f=q=>q[0].toFixed(1)+' '+q[1].toFixed(1);return{at,d:`M${f(at(0,wa))}Q${f(at(.4,wm*1.12))} ${f(at(1,wz))}L${f(at(1,-wz))}Q${f(at(.4,-wm*1.12))} ${f(at(0,-wa))}Z`}};
return{R,T,P,piece,cale,pose,bz,mel,rang,etoffe,orPlis,galon,rivet,clous,sangle,plaq,fen,lueur,chaineT,ruban,racine,tent,effile,oeil,cligne,tic,fis,eclat,chaine,lanterne,seg,griffe,main,poing,coude,osP,TAU,cl,ez,lp,rn,lg,poly,B,lisse,ligne,brise}})();
const BL=(()=>{const {T,cale,pose,poly,ligne,lueur,ruban,chaineT,cl,lp,rn,TAU}=K6;
const lisseP=(c,P)=>{const n=P.length;c.beginPath();for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];i?c.quadraticCurveTo(...a,...m):(()=>{const z=P[n-1];c.moveTo((z[0]+a[0])/2,(z[1]+a[1])/2);c.quadraticCurveTo(...a,...m)})()}c.closePath()};
const cote=C7C.cote(T,poly);
const {coeur}=LB.chair.coeur({cale,ruban,chaineT,rn,lisseP,T,lp,ligne});
const fente=C7C.fente(T,cl,lp,poly,rn);
const arbre=C7C.arbre(fente,rn);
const {coupe}=LB.chair.coupe({rn,TAU,poly,T});
const ouverte=C7C.ouverte(coeur,lueur,pose);
return{arbre,fente,coupe,ouverte,cote,lisseP}})();
{const {T,poly,rn,lp}=K6;
BL.fente=C7C.fente_2(T,lp,poly,rn);
/* le bord de deux plaques : on voit le fond luire entre elles, plus fort au milieu ; en haut et en bas, elles se touchent. k : force */
BL.sillon=C7C.sillon(T,poly);
BL.arbre=(c,x,y,a,l,w,o)=>{o=o||{};const q=rn(Math.round(Math.abs(x*17+y*31+l*7))+(o.s||1)),go=(x,y,a,l,w,g)=>{const n=Math.max(3,Math.round(l/9)),P=[[x,y]];let A=a;for(let i=0;i<n;i++){A=a+(q()-.5)*1.1;const d=l/n*(.5+q());x+=Math.cos(A)*d;y+=Math.sin(A)*d;P.push([x,y])}if(g){const i=n>4?2:1,s=q()<.5?-1:1;go(...P[i],a+s*(.5+.5*q()),l*(.25+.2*q()),w*.55,0)}BL.fente(c,P,w,1)};go(x,y,a,l*.86,w,o.g==null?2:o.g)}}
;
{const {T,poly,ligne,piece,galon,rn,lp}=K6,
/* bande le long d'un tracé, qui s'amincit aux deux bouts ; k largeur, d décalage */
fus=(c,L,w,k,d,col)=>{const n=L.length-1,A=[],Z=[];L.forEach((p,i)=>{const a=L[Math.max(0,i-1)],b=L[Math.min(n,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,z=w*k*Math.sin(Math.PI*(.1+.82*i/n));A.push([p[0]-(b[1]-a[1])/l*z+d,p[1]+(b[0]-a[0])/l*z]);Z.unshift([p[0]+(b[1]-a[1])/l*z+d,p[1]-(b[0]-a[0])/l*z])});poly(c,A.concat(Z),col)},
/* les coupures du Doyen, au même endroit que VH.marques : [tracé, largeur] */
PL=[[[[-3,-58],[-5,-53],[-6,-49],[-9,-45]],1.35],[[[-8,-45],[-5.6,-43.2],[-3,-40]],1],[[[-14.6,-26.6],[-12,-24.9],[-10.9,-22.4],[-8.6,-21],[-7,-17.4]],1.05]];
BL.memoire={
 /* bl 0 : refermées sur la nuit, la chair encore rouge autour ; 1 et plus : rouvertes, elle luit au fond */
 visage(c,t,st,bl){const v=st>1?-.12:0,bat=.5+.5*Math.sin(t*2.4);
  c.fillStyle='rgba(44,16,54,.3)';c.beginPath();c.ellipse(-9,-29,7.4,2.6,-.1,0,Math.PI*2);c.fill();
  for(const [L,w] of PL){const W=w*(bl?1.25:1);fus(c,L,W,2.2,.2,'rgba(92,26,48,.34)');fus(c,L,W,1.5,.6,T('peau',.9+v,.75));fus(c,L,W,1.2,0,'#3a1322');fus(c,L,W,.82,-.1,'#7d2c40');fus(c,L,W,.5,.25,T('ombre',.06));if(bl)fus(c,L,W,.36,.3,T('lum',.42+.16*bat))}},
 /* entre le poing et l'avant-bras de fer : deux tours de lin salis, et le bout qui pend. k : 0 armure close, 1 ouverte (il s'est défait) */
 bandage(c,E,H,a,t,k){c.save();c.translate(H[0],H[1]);c.rotate(a);const s=1.15+.25*k;for(const [x,g,v] of [[4.6,9.4,.44],[.4,10.2,.52]]){piece(c,`M${x-3} ${-g*s}Q${x+1.6} 0 ${x-1} ${g*s}L${x+4} ${g*s*.94}Q${x+6.6} 0 ${x+2.6} ${-g*s*.95}Z`,v-.12*k,{r:'lin',w:1.3,n:3,t:.4,e:.8});ligne(c,[[x,-g*s*.7],[x+3.4,0],[x+1.4,g*s*.7]],T('lin',v-.26,.8),.9)}c.restore();
  const b=[-Math.sin(a),Math.cos(a)],d=b[1]/Math.sqrt(b[1]*b[1]+.05)/* le bout pend toujours du bas du poignet, sans sauter quand le bras se retourne */;ET.lambeau(c,H[0]+Math.cos(a)*3+b[0]*d*8*s,H[1]+Math.sin(a)*3+b[1]*d*8*s,25+13*k,6.4,.1+.1*Math.sin(t*1.7),t,{r:'lin',v:.5-.14*k,s:11,feu:k?1:0})},
 /* la lame du bas, côté dos, a cédé : tranche visible, et la bure prise dessous */
 lame(c,v){ET.lambeau(c,14,27,46,19,-.2,0,{s:9,v:.46});ET.lambeau(c,3,32,27,11,.08,0,{s:4,v:.38});
  const B=[[2,24],[-1,30],[4,34],[0,39],[3,46]],w=25,y=30;piece(c,`M${-w} ${y-14}Q-12 ${y-8} 2 24L-1 30L4 34L0 39L3 46L0 ${y+18}L${-w*.6} ${y+9}L${-w-1} ${y+1}Z`,v-.16,{t:.6,w:2.6});galon(c,[[-w+1,y-4],[-12,y+1],[-1,y+3.4]],1.5,.42);
  for(let i=0;i<B.length-1;i++){const A=B[i],Z=B[i+1];poly(c,[A,Z,[Z[0]+3,Z[1]+1.4],[A[0]+3,A[1]+1.4]],T('acier',i%2?.16:.4));ligne(c,[A,Z],T('acier',.82,.8),.9)}},
 /* cape : ce qui manque au bord du dehors, langue x, à la hauteur u */
 mord(x,u,W){const d=(a,m,b,k)=>u<=a||u>=b?0:W*k*(u<m?Math.pow((u-a)/(m-a),1.6):Math.pow((b-u)/(b-m),.7));return x===40?Math.max(d(.3,.5,.74,1.5),d(.12,.24,.33,.5)):x===24?d(.46,.62,.8,1.15):0}};
}
;
const ET=(()=>{const {T,piece,cale,pose,bz,etoffe,orPlis,osP,cl,lp,rn,lg,poly,ligne}=K6;
const un=(A,Z)=>{const l=Math.hypot(Z[0]-A[0],Z[1]-A[1])||1;return[(Z[0]-A[0])/l,(Z[1]-A[1])/l]},
 ad=(A,n,k,g)=>[A[0]+n[0]*k,A[1]+n[1]*k+(g||0)],
 trace=(c,P)=>{c.beginPath();P.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q))};
const arrache=(P,s,a)=>{const q=rn(s),R=[P[0]];for(let i=1;i<P.length;i++){const A=P[i-1],Z=P[i],l=Math.hypot(Z[0]-A[0],Z[1]-A[1]),n=Math.max(1,Math.round(l/4.500)),d=un(A,Z);for(let j=1;j<=n;j++){const u=j/n,k=j<n?(q()-.5)*(a||2.400):0;R.push([lp(A[0],Z[0],u)-d[1]*k,lp(A[1],Z[1],u)+d[0]*k])}}return R};
const fils=(c,P,s,r,v,pas)=>{const q=rn(s);for(let i=1;i<P.length-1;i+=pas||2){const l=2+5*q(),x=P[i][0],y=P[i][1];ligne(c,[[x,y],[x+(q()-.5)*2,y+l*.6],[x+(q()-.5)*3.500,y+l]],T(r,v,.85),.7)}};
const dechirer=C7C.dechirer(T,cale,fils,ligne,pose,trace,un);
const lambeau=C7C.lambeau(T,fils,lp,poly,rn,trace,un);
const bande=(c,A,Z,wa,wz,v)=>{const o=osP(A,Z,wa,(wa+wz)*.5,wz),l=Math.hypot(Z[0]-A[0],Z[1]-A[1]),n=Math.max(3,Math.round(l/5.500));piece(c,o.d,v,{r:'lin',w:1.700,n:4,t:.3,e:1});for(let i=1;i<n;i++){const u=i/n,w=lp(wa,wz,u);ligne(c,[o.at(u-.05,w*.96),o.at(u+.03,0),o.at(u+.1,-w*.96)],T('lin',v-.36,.75),1);ligne(c,[o.at(u-.03,w*.8),o.at(u+.05,0),o.at(u+.12,-w*.8)],T('lin',v+.3,.6),.7)}};
const manche=C7C.manche(T,ad,arrache,bande,etoffe,fils,ligne,lp,orPlis,osP,piece,poly,trace,un);
const LIGN=C7C.LIGN();
const ombreS=c=>{c.fillStyle='rgba(6,4,12,.5)';c.beginPath();c.ellipse(12,1,70,5.500,0,0,TAU);c.fill()},
 TAU=Math.PI*2;
const EMBL={w:2.4,s:.8,u:.5,relief:.22,pas:.8,ton:l=>T('laiton',cl(.6+l*(l<0?.8:.3))),creux:'rgba(20,8,34,.85)'};
const rapiece=C7C.rapiece(T,lp,poly,un);
const panE=C7C.panE(EMBL,K6,T,arrache,bz,cale,etoffe,fils,lp,orPlis,poly,pose,trace);
const corde=(c,P,def)=>{ligne(c,P.map(p=>[p[0],p[1]+1]),T('lin',.1),5);ligne(c,P,T('lin',.55),3);const L=[];for(let i=1;i<P.length;i++)for(let j=0;j<7;j++)L.push([lp(P[i-1][0],P[i][0],j/7),lp(P[i-1][1],P[i][1],j/7)]);for(const [x,y] of L)ligne(c,[[x-1.200,y-1.400],[x+1.200,y+1.600]],T('lin',.15,.8),.9)};
const cles=C7C.cles(T,TAU);
const jambes=C7C.jambes(LIGN,T,bande,cale,etoffe,ligne,ombreS,piece,pose);
const TROUS=C7C.TROUS();
const robe=C7C.robe(LIGN,T,TROUS,arrache,cale,cles,corde,dechirer,etoffe,jambes,lg,ligne,ombreS,panE,piece,pose,rapiece);
const mantelet=C7C.mantelet(T,TAU,arrache,cale,dechirer,etoffe,lg,piece,pose);
const volant=C7C.volant(T,arrache,cale,dechirer,etoffe,lg);
const bout=(c,r,l,w,o)=>{c.save();c.translate(0,-l/2);lambeau(c,0,0,l,w,0,0,{r,s:5,feu:0,...o});c.restore()};
return{bout,arrache,fils,dechirer,lambeau,bande,manche,robe,mantelet,volant}})();
const VH=(()=>{const {fis,T,P,piece,cale,pose,bz,etoffe,galon,rivet,clous,sangle,plaq,fen,lueur,tent,oeil,cligne,tic,chaine,lanterne,main,poing,TAU,cl,ez,lp,rn,lg,poly,ligne,brise,ruban,effile,chaineT}=K6;
const Q={};
const VIS='M-20 -39Q-22 -52 -11 -60Q4 -68 17 -58Q26 -48 22 -32Q19 -18 9 -8Q-1 -1 -11 -4Q-18 -7 -17.500 -13Q-20 -15.5 -17 -19Q-19 -18.5 -24 -18Q-27.5 -21 -24.5 -28Q-21 -33 -20 -39Z';
const meche=C7C.meche_3(T,bz,ligne,poly);
const veines=(c,L,w)=>{/* sous la peau : la chair violacée autour, puis la veine, qui part du cou et meurt en pointe */L.forEach((q,i)=>effile(c,q,w*(i%2?2.6:3.4),T('ombre',.3,.28)));L.forEach((q,i)=>{const z=w*(i%2?1.15:1.6);effile(c,q,z,T('ombre',.12,.92),.18);effile(c,q.map(p=>[p[0]-z*.14,p[1]-z*.1]),z*.5,T('ombre',.5,.85),.25)})};
const tete=C7C.tete_3(P,T,TAU,VIS,brise,cale,ligne,meche,piece,poly,rn,tent,veines);
const couronne=C7C.couronne_3(T,TAU,cale,galon,piece);
const BB=[[2,-9,1.35,46,4.4,.3,.3],[-3,-7,1.500,58,4.8,.42,1.2],[-8,-5,1.62,66,5,.56,2.3],[-13,-6,1.75,56,4.4,.7,3.1],[-16,-9,1.95,40,3.4,.86,4]];
const RB=[[11,-17,13,1,3.6,.08],[8,-14,13,13,4.6,.2],[6,-19,4,5,4.2,.34],[4,-12,9,27,5.2,.14],[0,-16,2,11,4.8,.42],[-2,-10,-1,35,5.6,.24],[-5,-15,-10,8,4.4,.6],[-8,-9,-5,21,5.4,.38],[-11,-13,-17,17,5,.56],[-14,-9,-12,29,4.6,.3],[-16,-14,-24,9,4.2,.72],[-17,-9,-20,21,4.4,.5]];
const TB=[[4,-13,1.02,62,4.8,-.9,.4],[-1.5,-10.5,1.25,84,5.4,.8,1.5],[-8.6,-8.8,1.52,96,5.8,-.7,2.6],[-12,-11,1.85,81,5,.9,3.4],[-15.6,-11.5,1.95,54,3.8,-1.200,4.6]];
const barbe=C7C.barbe(BB,RB,T,TB,chaineT,cl,effile,ez,lp,meche,ruban,tent);
const visage=C7C.visage_2(Q,T,TAU,barbe,cligne,fis,ligne,lueur,oeil,poly,pose);
const manche=(c,S,E,H,v,t,far,dech,seed)=>ET.manche(c,S,E,H,v,t,{far,dech,seed:seed||(far?12:21)});
const genou=C7C.genou(TAU,cale,etoffe,piece);
const DENTS=[[0,-246],[-4,-239],[-2.500,-231],[6,-223],[4,-215],[-7,-207],[-5,-200],[-6.500,-193],[5,-185],[3.500,-177],[5,-171],[-3,-164],[0,-154]];
const CG='M0 -246L-14 -250Q-50 -250 -58 -232Q-58 -200 -42 -178Q-34 -162 -32 -150Q-16 -144 0 -146Z',
 CD='M0 -246L16 -250Q52 -252 60 -232Q60 -198 44 -178Q36 -162 34 -150Q16 -144 0 -146Z';
const moitie=C7C.moitie(CD,CG,DENTS,T,brise,cale,clous,fen,ligne,piece);
const bassin=C7C.bassin(T,TAU,cale,etoffe,lg,piece,poly,rn);
const jambe=C7C.jambe(T,cale,fen,galon,ligne,piece,rivet);
const dosR=()=>cale(130,150,60,162,c=>etoffe(c,[[[-32,-152],[-36,-118],[-32,-86],[-38,-52]],[[-8,-152],[-10,-114],[-4,-80],[-6,-40]],[[14,-152],[17,-114],[14,-80],[20,-46]],[[34,-152],[42,-118],[40,-86],[50,-58]]],8,{seed:23,v:u=>.14-.05*u,pt:16,f:.25,ar:.8}),2.2);
const MOR=[[15,-37],[10,-24],[3,-15],[14,-9],[11,1],[22,5],[25,17],[50,22],[56,-50],[17,-54]];
const mordue=C7C.mordue(BL,MOR,T,brise,lp,poly);
const epaule=C7C.epaule_2(BL,T,cale,galon,ligne,mordue,piece,poly,rivet);
const colH=C7C.colH(cale,fen,galon,piece);
const gorg=()=>cale(110,50,55,270,c=>{piece(c,'M-42 -250Q-10 -240 40 -254L34 -238Q0 -222 -36 -236Z',.46,{w:2.4});galon(c,[[-37,-237],[0,-225],[34,-239]],1.800,.5)},2.2);
const osA=C7C.osA(T,cale,ligne,piece,plaq,rivet);
const osB=C7C.osB(T,cale,ligne,piece,plaq,rivet,sangle);
const os=(c,L,A,Z,w)=>{const l=Math.hypot(Z[0]-A[0],Z[1]-A[1]);pose(c,L,A[0],A[1],Math.atan2(Z[1]-A[1],Z[0]-A[0]),l/62,w||1)};
const suit=(S,E,r)=>{const a=Math.atan2(E[1]-S[1],E[0]-S[0])-r,d=Math.atan2(Math.sin(a),Math.cos(a));return Math.max(-.85,Math.min(.85,d*.62))};
const LANG=[[-10,-244,120,-6,30,.2,0],[24,-246,168,-46,32,.26,1.2],[40,-244,186,-104,28,.34,2.1],[44,-240,190,-168,22,.3,3.3],[10,-244,96,8,34,.16,5]];
const cape=C7C.cape_2(LANG,T,brise,bz,ligne,lp);
const pierres=C7C.pierres_2(K6,T,cl,ez,lp,rn);
const TP=[[-6,-226,3.500,104,8,1.100,0],[-16,-207,3.050,121,9.5,-1.200,1.300],[-6,-188,2.700,112,8.5,1.600,2.200],[2,-170,2.250,94,7.5,-1.500,3.100],[8,-216,-.35,100,8,-1.100,4],[8,-184,.35,92,7.500,1.400,5.200]];
const eteinte=(c,x,y,t,s)=>{c.strokeStyle=T('corne',.12);c.lineWidth=2.600;c.beginPath();c.moveTo(x-1,y-5);c.lineTo(x,y+3);c.stroke();lanterne(c,x,y,s||.8,0,{t,a:.07*Math.sin(t*1.250-.8)})};
const repos=(k,bl,t)=>({h2:[lp(-128+14*bl,-172+22*bl,k)+Math.sin(t*.7)*4,lp(-226+58*bl,-190+44*bl,k)+Math.sin(t*.95-.6)*6],h:[lp(66,92,k)+Math.sin(t*.6)*2,lp(-146,-106,k)+Math.sin(t*.95)*3]}),
 voute=o=>+o.bl>1?1.450:+o.bl||0;
const pliM=(S,H,a,b,p)=>{const dx=H[0]-S[0],dy=H[1]-S[1],d=Math.max(.01,Math.hypot(dx,dy)),m=Math.min(d,a+b-.5),u=(a*a+m*m-b*b)/(2*m),h=Math.sqrt(Math.max(0,a*a-u*u))*p;return[S[0]+dx/d*u-dy/d*h,S[1]+dy/d*u+dx/d*h]};
const roi=C7C.roi(BL,DENTS,Q,T,TAU,TP,anneau,brise,cape,chaine,cl,cligne,eteinte,ez,lp,lueur,main,oeil,os,pierres,pliM,poing,pose,repos,rn,suit,tent,tic,visage,voute);
function anneau(c,x,y,q,a){c.save();c.translate(x,y);c.rotate(a||0);c.scale(1,.62);for(const [w,v,d] of [[q*.62,.03,0],[q*.44,.4,0],[q*.14,.9,-q*.12]]){c.strokeStyle=T('fer',v);c.lineWidth=w;c.beginPath();c.arc(0,d,q,0,TAU);c.stroke()}for(let i=0;i<5;i++){const z=.5+i*.36;c.strokeStyle=T('fer',i===2||i===3?.12:.02);c.lineWidth=1.500;c.beginPath();c.moveTo(Math.cos(z)*q*.86,Math.sin(z)*q*.86);c.lineTo(Math.cos(z+.06)*q*1.14,Math.sin(z+.06)*q*1.14);c.stroke()}c.restore()}
const init=C7C.init_4(BL,ET,Q,T,bassin,brise,cale,colH,couronne,dosR,epaule,genou,gorg,jambe,ligne,lp,moitie,osA,osB,poly,pose,tete);
return{Q,init,roi,visage,barbe,cape,os,anneau,pierres,meche,manche}})();
const B6=C7C.B6(K4,K6);
const D6=(()=>{const {T,TAU,cl,lp,rn,lg,poly,B,ligne,brise,piece,lueur,eclat,chaine,cale,pose,main}=K6,
 W=960,
 H=540,
 GY=452,
 AI=170,
 F={};
const {banniere,ombre6,bois6,fer6,clou6,vantaux6,cleMuette6,crochet6,anneauMur6,anneauSol6,poids6,rais6,bo6:BO6}=LB.vol.matieres6(K6);
const plein=(f,k)=>calque_(W+2*AI,H,c=>{c.translate(AI,0);f(c)},{jet:true,k:Math.min(LB.dpr,k||1.500)}),
 met=(c,L,dx,dy)=>c.drawImage(vu_(L),-AI+(dx||0),dy||0,W+2*AI,H);
const ciel=(c,S,o)=>{o=o||{};c.fillStyle=lg(c,0,0,0,o.h||420,S);c.fillRect(-AI,0,1300,H);B(c,null,[-AI,0,1300,o.h||420],46,'rgba(255,220,255,.05)',o.s||3,-.12,240,22);B(c,null,[-AI,0,1300,o.h||420],46,'rgba(8,4,30,.13)',(o.s||3)+4,-.1,260,26);if(o.et)LB.da.stars(c,0,o.et,o.h*.7,o.s||5,.8)};
const sol=C7C.sol_2(AI,B,H,T,W,brise,poly,rn);
;
const {mur,chem}=B6;
const herbe=C7C.herbe(T,TAU,cl,rn);
const moellon6=C7C.moellon6(T,TAU,brise,chem,cl,lg,ligne,lp,poly,rn);
const rocher=C7C.rocher(cl,moellon6,rn);
const poussiere=(c,t,n,o)=>{o=o||{};const r=rn(o.s||71);for(let i=0;i<n;i++){const x0=r()*1300,v=8+r()*18,X=-AI+((x0+t*v*(o.vx||.5))%1300+1300)%1300,Y=(((r()*H-t*v*(o.vy||.5))%H)+H)%H,z=.8+r()*2,a=t*(.6+r())+i;c.fillStyle=i%4?T('etole',.8,.4*(o.a||1)):T('lum',.6,.7*(o.a||1));c.save();c.translate(X+Math.sin(t*.7+i)*10,Y);c.rotate(a);c.fillRect(-z,-z*.5,z*2,z);c.restore()}};
const ROND={};
LB.mem.onLost(()=>{for(const k in ROND)delete ROND[k]});
const brume=(c,y,h,a,off,rgb,s)=>LB.da.mist(c,y,h,rgb||'150,120,190',a,off,s||3);
const lavis=(c,x,y,r,k,rgb,a)=>{c.save();c.globalCompositeOperation='overlay';c.translate(x,y);c.scale(1,k);const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(.55,`rgba(${rgb},${a*.45})`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore()};
const sceau=C7C.sceau(T,TAU,ligne,lp,rn);
const bornes=(c,L,v)=>{for(let i=0;i<L.length-1;i++)B6.lourde(c,[L[i][0],L[i][1]-34],[L[i+1][0],L[i+1][1]-34],30,11,.2);for(const [x,y] of L)B6.pilier(c,x,y,15,52,v)};
const PX=655,
 PW=150,
 PH=26;
const OG=(m,h)=>{const L=[];L.push([PX-PW-m,404]);L.push([PX-PW-m,190-h*.2]);for(let i=1;i<10;i++){const u=i/10;L.push([PX-(PW+m)*Math.pow(1-u,.62),190-h*.2-(164+h)*Math.pow(u,.8)])}L.push([PX,PH-h]);for(let i=9;i>0;i--){const u=i/10;L.push([PX+(PW+m)*Math.pow(1-u,.62),190-h*.2-(164+h)*Math.pow(u,.8)])}L.push([PX+PW+m,190-h*.2]);L.push([PX+PW+m,404]);return L};
const maison=C7C.maison_2(T,brise,poly);
const LP=[262,96];
const porteFond=C7C.porteFond(AI,B6,H,LP,T,ciel,lavis,lg,lp,poly);
const HO=330,
 EC=y=>(y-HO)/(GY-HO);
const PE=.21,
 FO=900,
 RG=[[1152,300,215,7,.36],[822,330,240,12,.62],[482,340,232,5,.36]],
 fuite=(Z,h)=>{const e=FO/Z;return[PX-e*(GY-HO)/PE,HO+(GY-HO)*e-h*e,e]},
 FM=i=>i%2?[[.24,.76],[.76,.76],[.24,.3]]:[[.24,.76],[.76,.76],[.76,.3]],
 FA=RG.flatMap(([Z,w,h],i)=>FM(i).map(([a,b],j)=>{const q=fuite(Z+w*a,h*b);return[q[0],q[1],w/130*1.150*q[2],i*3+j]}));
const fenP=(c,k,a)=>{const i=k/3|0,[Z,w,h]=RG[i],[u,b]=FM(i)[k%3],s=w/130*1.150,X=Z+w*u,Y=h*b,q=(x0,y0,x1,y1,f)=>poly(c,[[x0,y0],[x1,y0],[x1,y1],[x0,y1]].map(([x,y])=>fuite(X+x*s,Y+y*s)),f);q(-11,17,11,-15,T('corne',.1));q(-8,14,8,-12,a>0?`rgba(255,206,134,${.18+.82*a})`:'#17132a');if(a>0){const o=FA[k];LB.da.glow(c,o[0],o[1],46*o[2],'255,180,100',.36*a)}q(-1,14,1,-12,T('corne',.3));q(-8,2,8,0,T('corne',.3))};
function village(c,arr){FE.length=CH.length=0;/* l'ombre des murs sur les dalles */{const A=fuite(1470,0),D=fuite(560,0);poly(c,[[A[0],A[1]-2],[A[0]+16,A[1]+5],[D[0]+120,D[1]+26],[D[0],D[1]]],'rgba(6,4,16,.5)')}
  RG.forEach(([Z,w,h,s,p],i)=>{const m=70,Wt=w+2*m,e=w/130,Ht=Math.ceil(h*1.660+34*e),k=2.200;/* la maison peinte de face, puis couchée dans la fuite, colonne par colonne */const L=toile_();L.width=Wt*k;L.height=Ht*k;const g=L.getContext('2d');g.scale(k,k);const f=B6.maison(g,m,Ht-2,w,h,s,.42-.02*i,{p,f:FM(i),g:-.6,arr});
    /* pas de porte, linteau */const X=m+w*p;poly(g,[[X-20*e,Ht-2],[X+20*e,Ht-2],[X+20*e,Ht-2-5*e],[X-20*e,Ht-2-5*e]],T('pierre',.62));for(let j=0;j<3;j++)brise(g,[[X-7*e+j*7*e,Ht-6*e],[X-7*e+j*7*e,Ht-46*e]],T('corne',.08),1.200*e);g.fillStyle=T('laiton',.7);g.beginPath();g.arc(X+8*e,Ht-24*e,1.800*e,0,TAU);g.fill();
    const x0=Math.max(-AI,fuite(Z-m,0)[0]),x1=fuite(Z+w+m,0)[0],pas=.5;for(let x=x0;x<x1;x+=pas){const q=(PX-x)*PE/(GY-HO),q2=(PX-x-pas)*PE/(GY-HO),t0=FO/q-Z+m,t1=FO/q2-Z+m;if(t0<0||t1>Wt)continue;c.drawImage(vu_(L),t0*k,0,Math.max(.5,(t1-t0)*k),L.height,x,HO+(GY-HO)*q-(Ht-2)*q,pas+.35,Ht*q)}
    const ch=fuite(Z+f.ch[0]-m,Ht-2-f.ch[1]);CH.push([ch[0],ch[1]])});
  /* l'air de la nuit entre la rue et nous : plus clair au loin */c.save();c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,60,0,300,0,[[0,'rgba(120,84,160,0)'],[1,'rgba(120,84,160,.2)']]);c.beginPath();c.rect(60,150,238,256);c.restore();
  FA.forEach((q,k)=>{const on=(k*7+3)%9<6;if(on)FE.push(q);fenP(c,k,on?1:0)});herbe(c,284,408,5,31);herbe(c,212,424,6,33)}
const LA=[121,246];
const FE=[],
 CH=[];
const raisP=()=>F.rais||(F.rais=rais6(PX));
const porteMur=C7C.porteMur(B6,OG,PW,PX,T,chem,lp,mur,piece,poly,vantaux6);
const muet=C7C.muet(K6,T);
const friseV=c=>cleMuette6(c,PX);
function porteSol(c,arr){sol(c,404,(x,y)=>.27+.36*Math.pow(Math.max(0,1-Math.abs(x-PX)/(150+(y-404)*2.200)),1.200)*(1-(y-404)/210)+.2*Math.pow(Math.max(0,1-Math.abs(x-60)/440),1.500),15);sceau(c,PX-20,468,236,1);
  village(c,arr);
  /* trois degrés */for(let i=0;i<3;i++){const w=172+i*22,y=398+i*10;piece(c,`M${PX-w} ${y}L${PX+w} ${y}L${PX+w+8} ${y+10}L${PX-w-8} ${y+10}Z`,.56-.05*i,{r:'pierre',w:3});poly(c,[[PX-w,y],[PX+w,y],[PX+w,y+1.600],[PX-w,y+1.600]],T('etole',.98,.8))}
  /* stalles des trois Doyens, sous leurs gâbles */for(const [x,v] of [[944,.4],[1010,.36],[1076,.32]])stalle(c,x,v);
  /* gardiens de pierre de part et d'autre, réverbères */B6.statue(c,462,424,1.220,.5);B6.statue(c,850,424,1.220,.36,{mir:0});B6.reverbere(c,60,466,1.900,.8,1);B6.reverbere(c,906,428,1.360,.7,1);
  /* contrepoids de la porte */B6.lourde(c,[414,-10],[414,196],0,7,.5);poids6(c);
  herbe(c,398,420,9,3);herbe(c,880,432,9,5);const r=rn(6);for(let i=0;i<16;i++){const x=-150+r()*1260,y=432+r()*70,z=2+r()*5;if(x>420&&x<880&&y<450)continue;eclat(c,[[x-z,y],[x-z*.4,y-z],[x+z*.6,y-z*.8],[x+z,y]],[x,y-z*.5],.34,{r:'pierre',ref:0,ar:.8})}
  lavis(c,PX,430,330,.34,'190,130,255',.75);lavis(c,150,450,360,.3,'255,190,205',.4);
  /* premier plan */c.fillStyle=lg(c,0,470,0,540,[[0,'rgba(6,4,18,0)'],[1,'rgba(6,4,18,.6)']]);c.fillRect(-AI,470,1300,70);for(const [L,v] of [[[[-190,534],[-40,529],[120,535]],.24],[[[930,535],[1080,529],[1200,534]],.22]]){/* entières, posées sur les dalles, avec leur ombre */for(const [x,y] of L)ombre6(c,x+3,y+1,34,8,.8);bornes(c,L,v)}}
const PEN=(x,y,s)=>LB.signe.P.map(([a,b])=>[x+a*1.16*s,y+(b*1.16+1.6)*s]);
const stalle=C7C.stalle(B6,BO6,PEN,T,cl,lg,ligne,piece,poly,rn);
const forme=C7C.forme(K6,T,TAU,VH,anneauMur6,brise,chaine,cl,lg,ligne,lp,main,piece,poly);
const crochet=c=>crochet6(c,870,308,.36);
const poudre=C7C.poudre(K6,T,TAU,lg,ligne,lp,poly,rn);
const vols=(c,t,x,y,n,s)=>{for(let i=0;i<n;i++){const a=t*(.16+.02*i)+i*1.700,X=x+Math.cos(a)*(90+i*16)*s,Y=y+Math.sin(a)*24*s+i*7,b=Math.sin(t*7+i*2)*4*s,z=6*s*(1+.2*Math.sin(a));c.strokeStyle='rgba(18,12,40,.9)';c.lineWidth=2*s;c.lineCap='round';c.beginPath();c.moveTo(X-z,Y-b);c.quadraticCurveTo(X-z*.3,Y-b*.6-1,X,Y);c.quadraticCurveTo(X+z*.3,Y-b*.6-1,X+z,Y-b);c.stroke()}};
const pulse=t=>.55+.45*Math.pow(.5+.5*Math.sin(t*1.300),1.500);
function porte(c,t,o){o=o||{};const p=o.pu==null?pulse(t):o.pu;const ind=o.ind!==0;if(o.fond)o.fond(c);else{met(c,F.p0);brume(c,372,46,.16,t*9,'210,160,200',3)}met(c,F.p1);if(o.surMur)o.surMur(c);
  /* la lumière derrière : fente du milieu, joints des planches, bas de porte */c.save();c.globalCompositeOperation='screen';lueur(c,PX,250,250,.34*p);lueur(c,PX,404,190,.55*p);c.restore();
  const fe=(x,y0,y1,w,a)=>{c.fillStyle=T('lum',.45,.5*a);c.fillRect(x-w,y0,w*2,y1-y0);c.fillStyle=T('lum',.82,a);c.fillRect(x-w*.36,y0,w*.72,y1-y0)};fe(PX,34,243,3.400,p);fe(PX,306,398,3.400,p);for(const [x,a,b] of [[603,130,196],[628,232,250],[706,130,250],[731,228,256],[603,300,320],[706,345,396],[628,346,398]])fe(x,a,b,1.300,p*.75);
  c.fillStyle=T('lum',.7,p);c.fillRect(PX-PW,395,PW*2,3);if(ind)met(c,F.pI);
  /* rais couchés sur le sol */met(c,ind&&!o.avant?F.p2:F.p2a);c.save();c.globalCompositeOperation='screen';c.globalAlpha*=Math.min(1,p*1.15);c.drawImage(vu_(raisP()),355,404,600,136);c.restore();
  if(ind){met(c,F.pK);if(!o.avant&&!o.vide)met(c,F.pJ)}banniere(c,462,118,38,104,t,.54,0);banniere(c,852,118,38,104,t,.4,1.400);
  /* fumées du village */if(!o.sansF)CH.forEach(([x,y],s)=>{for(let i=0;i<9;i++){const u=((t*.07+i/9+s*.3)%1);LB.da.glow(c,x+Math.sin(u*5+s+t*.3)*8*u+u*26,y-u*90,5+u*20,'225,185,220',.34*Math.sin(Math.PI*u))}});
  /* oiseaux de nuit, au loin */vols(c,t,300,150,5,1);
  brume(c,430,30,.13,-t*12,'170,130,220',9)}
const LU=[676,206];
const TOUR_R={lieu:'rempart',hy:334,a:.5,jour:1,pt:0,k:.9,air:Z=>['#8a5f9e',.55*cl((Z-60)/900)],murs:{g:[[-900,500],[-26,-8]],d:[[2300,380],[1700,900],[1180,1050],[640,520],[250,190],[50,22]]}};
const rempFond=C7C.rempFond(AI,B6,H,LU,TOUR_R,W,ciel,lavis,lg);
const nuA=c=>{for(const q of [[-40,120,360,54,11],[430,92,330,46,13],[980,150,360,58,17]])LB.da.banc(c,...q,'#3d2c68','#e2aecb','#2a2050',LU)},
 nuB=c=>{for(const q of [[130,300,420,54,23],[640,330,380,44,25],[1010,290,320,52,29]])LB.da.banc(c,...q,'#6a4a8a','#f0bccb','#4b3877',LU)};
const CR=[[-150,0],[-58,0],[34,0],[126,0],[392,1],[484,1],[576,1],[760,1],[852,1],[944,0],[1036,0]];
const creneau=C7C.creneau(T,TAU,brise,chem,cl,lg,ligne,lp,mur,poly,rn);
const rempSol=C7C.rempSol(AI,B6,CR,LU,T,anneauSol6,chem,herbe,lavis,lg,mur,poly,sceau,sol);
const rempMeubles=C7C.rempMeubles(B6,T,TAU,bois6,clou6,fer6,lg,ligne,ombre6,poly,rn);
const potence=c=>{for(const x of [-34,34]){piece(c,`M${x-5} 0L${x-4} -124L${x+4} -124L${x+5} 0Z`,.32,{r:'corne',w:3});piece(c,`M${x} -92L${x-Math.sign(x)*24} -120L${x-Math.sign(x)*17} -122L${x} -102Z`,.28,{r:'corne',w:2})}piece(c,'M-50 -124L50 -124L46 -134L-46 -134Z',.42,{r:'corne',w:3});piece(c,'M-46 -136L0 -160L46 -136L40 -133L0 -152L-40 -133Z',.34,{r:'corne',w:2})},
 clocheA=C7C.clocheA(K6,T,TAU,brise,cl,lg,ligne,lp,poly,rn);
const vol=(t,i,m)=>[Math.sin(t*.7+i*1.900)*8*m,-(46+((i*37)%70))*m+Math.sin(t*1.25+i*2.300)*14*m,(.08+.2*Math.sin(t*.8+i*1.7))*m*(i%2?1:-1)];
const friseR=c=>{poly(c,[[384,378],[532,378],[532,406],[384,406]],T('pierre',.23));poly(c,[[384,378],[532,378],[532,379.500],[384,379.500]],T('ombre',.03));poly(c,[[384,404.500],[532,404.500],[532,406],[384,406]],T('pierre',.66));[402,440,477,515].forEach((x,i)=>muet(c,x,394.500,.54,0,.4+.05*i,i===2))};
const loin6=(c,g)=>c.loin6?c.loin6(g):g();
const battant6=(c,x,y)=>{ligne(c,[[x*.6,y-14],[x,y]],T('fer',.12),3.4);c.fillStyle=T('fer',.12);c.beginPath();c.ellipse(x,y,4.4,5,0,0,TAU);c.fill();c.fillStyle=T('fer',.4);c.beginPath();c.ellipse(x-1,y-.6,2.7,3.3,.2,0,TAU);c.fill();c.fillStyle=T('fer',.75,.8);c.beginPath();c.ellipse(x-1.8,y-1.6,1,1.2,0,0,TAU);c.fill()};
const rempart=C7C.rempart(B6,CR,F,K6,LU,T,battant6,brume,eclat,ligne,loin6,lp,lueur,met,poly,pose,pulse,rn,vol,vols);
const BX=610,
 BY=196;
const brFond=C7C.brFond(AI,BX,BY,H,T,TAU,brise,ciel,cl,lg,lp,poly,rn);
const chicot=(c,L)=>{c.save();c.globalCompositeOperation='destination-out';poly(c,L,'#000');c.restore()};
const teteTour=C7C.teteTour(B6,T,TAU,brise,chicot,eclat);
const panRemp=C7C.panRemp(B6,T,brise,chicot);
const escal=c=>{for(let i=0;i<6;i++)B6.bloc(c,-52+i*17,-34+i*17,10,26-i*3,8-i*13,8,15,.4,i+9,0);chicot(c,[[-60,40],[-60,20],[-40,30],[-20,16],[0,28],[20,12],[40,24],[70,6],[70,40]])};
const ruines=C7C.ruines(AI,B6,T,TAU,brise,chem,cl,eclat,lavis,lp,mur,piece,poly);
function brSol(c){sol(c,404,(x,y)=>.25+.52*Math.pow(Math.max(0,1-Math.abs(x-BX)/(280+(y-404)*2)),1.200)*(1-(y-404)/230),35);
  /* le sol se rompt au bord du vide : morsures et dalles soulevées */const r=rn(19),M=[[330,403]];for(let i=1;i<20;i++)M.push([330+i*30,404+((i*7)%5)*4+(i%2?7:0)*Math.sin(Math.PI*i/20)]);M.push([930,403]);chicot(c,[[330,398],...M,[930,398]]);brise(c,M,T('etole',.95,.95),2.200);poly(c,M.concat(M.slice().reverse().map(q=>[q[0],q[1]+7])),T('pierre',.12));
  for(const L of FS){brise(c,L,T('ombre',.01),9);brise(c,L.map(q=>[q[0]-3,q[1]+3]),T('pierre',.9,.75),1.600)}
  for(const [x,y,w,a,v] of [[394,424,54,-.14,.5],[846,426,60,.12,.46],[210,434,50,-.08,.4]]){c.save();c.translate(x,y);c.rotate(a);poly(c,[[-w,4],[w*.9,4],[w,15],[-w*.9,17]],T('pierre',.08));poly(c,[[-w,2],[-w*.7,-9],[w*.8,-10],[w,1],[w,5],[-w,7]],T('pierre',v));poly(c,[[-w,2],[-w*.7,-9],[w*.8,-10],[w*.8,-9],[-w*.68,-8],[-w,3.4]],T('etole',.8,.4));c.restore()}
  for(let i=0;i<30;i++){const x=-150+r()*1260;if(x>350&&x<880&&i%4)continue;rocher(c,x,414+r()*22,7+r()*22,7+r()*20,i+3,.4+.2*r())}
  /* chaînes scellées, tirées vers la brèche */
  lavis(c,BX,420,380,.36,'186,120,255',.85);c.fillStyle=lg(c,0,470,0,540,[[0,'rgba(6,4,18,0)'],[1,'rgba(6,4,18,.6)']]);c.fillRect(-AI,470,1300,70);
  for(const q of [[-90,556,150,104,7,.24],[1080,556,140,120,9,.24]])rocher(c,...q);B6.lourde(c,[-180,500],[40,552],16,11,.24);B6.lourde(c,[936,556],[1150,496],16,11,.24)}
const FS=[[[610,412],[596,424],[630,446],[604,480],[640,540]],[[596,424],[540,436],[500,470],[440,486]],[[630,446],[700,456],[760,490],[850,500]]];
let NU=null;
function nuit(c,n,x,y,S){if(n<=0)return;NU=NU||LB.da&&toile_();const w=650,h=330,k=.5,B=60;/* B : débord en haut et en bas, pour une caméra qui tremble */if(NU.width!==w){NU.width=w;NU.height=h}const q=NU.getContext('2d');q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='copy';q.fillStyle=`rgba(4,2,12,${.93*n})`;q.fillRect(0,0,w,h);q.setTransform(k,0,0,k,AI*k,B*k);q.globalCompositeOperation='destination-out';const tr=(X,Y,R,a)=>{const g=q.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(.45,`rgba(0,0,0,${a*.72})`);g.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g;q.fillRect(X-R,Y-R,2*R,2*R)};if(x!=null)tr(x,y,250,1);for(const [X,Y,R,a] of S||[])tr(X,Y,R,a);c.drawImage(vu_(NU),-AI,-B,W+2*AI,H+2*B)}
const voileL=(c,f,a)=>{f(c);c.globalCompositeOperation='source-atop';c.fillStyle=`rgba(92,54,156,${a})`;c.fillRect(-400,-400,800,800);c.globalCompositeOperation='source-over'};
const init=C7C.init_2(F,brFond,brSol,cale,clocheA,creneau,crochet,escal,forme,friseR,friseV,nuA,nuB,panRemp,plein,porteFond,porteMur,porteSol,potence,poudre,rempFond,rempMeubles,rempSol,ruines,teteTour,voileL);
const vign=(c,a)=>{c.save();c.translate(480,270);c.scale(1.360,1);c.translate(-480,-270);const g=c.createRadialGradient(480,260,210,480,270,560);g.addColorStop(0,'rgba(4,2,10,0)');g.addColorStop(1,`rgba(4,2,10,${a})`);c.fillStyle=g;c.fillRect(0,0,W,H);c.restore()};
return{vol,ombre6,bois6,fer6,clou6,anneauSol6,CH,LA,EC,vign,vols,init,porte,rempart,nuit,poussiere,brume,ciel,sol,mur,maison,banniere,lueur,plein,met,chem,LU,F,W,H}})();
const CH6=(()=>{const {T,TAU,cl,lp,bz}=K6,
 PI=Math.PI,
 R=(c,p,w,col)=>{c.lineWidth=w;c.strokeStyle=col;c.stroke(p)};
const {maille,fil,tour,pts,fer,champ,tresse}=LB.chaine(T);
const bras=C7C.bras_2(R,T,TAU,cl,lp,tour,tresse);
const poignet=(G,n,coudeB)=>{const l=n==='loin',S=l?G.S2:G.S1,H=l?G.H2:G.H1,E=coudeB(S,H,46*G.al,48*G.al,l?0:1),d=Math.hypot(H[0]-E[0],H[1]-E[1])||1,A=G.B(...E),Z=G.B(lp(H[0],E[0],10/d),lp(H[1],E[1],10/d));return[Z[0],Z[1],Math.atan2(Z[1]-A[1],Z[0]-A[0])]};
const anneau=C7C.anneau_2(PI,R,T,TAU,fer);
K6.chaine=(c,L,s,n,v)=>{const d=Math.hypot(L[3][0]-L[0][0],L[3][1]-L[0][1]);if(s===8&&d<100&&(n===8||n===9)){tour(c,L,7,v*.95);/* le maillon qui porte l'anneau ; couché, l'anneau tient au dernier maillon */if(L[2][0]>L[0][0]+35){const b=bz(L,.4);maille(c,b[0]-1,b[1]+7,1.57,6.5,.46,1)}return}fil(c,pts(L,40),s*.92,v,s===7.4&&Math.abs(L[3][1]-L[2][1])<8?{sol:L[3][1]+3}:{})};
const {fer:ferL,ferP,face,cuit}=LB.chaine(T);
return{ferL,ferP,cuit,face,champ,maille,fil,tour,bras,anneau,poignet,pts}})();
const K7=(()=>{const {R,T,cl,lp,TAU}=K6;
Object.assign(R,C7C.objet_3());
const TE=C7C.TE();
const HA={I:'255,150,70',II:'70,220,210',III:'180,220,90',IV:'150,210,245',V:'205,208,216',VI:'170,110,255',VII:'232,240,255'};
const avec=(n,f)=>{const a=R.lum;R.lum=TE[n];f();R.lum=a};
const pouls=(t,vif)=>vif===0?.62:.42+.58*Math.pow(.5+.5*Math.sin(t*2.7),1.700);
const lanterne=(c,x,y,s,k,n,o)=>{o=o||{};if(k>0&&o.halo!==0)LB.da.glow(c,x-Math.sin(o.a||0)*31*s,y+31*s,(o.r||70)*s,HA[n],.6*k);avec(n,()=>K6.lanterne(c,x,y,s,k,{...o,halo:0}))};
const embleme=(c,x,y,s,v,r)=>LB.signe.forge(c,x,y,1.16*s,(k,a)=>T(r||'or7',k,a),{v:v||.62});
const TISSU={l:LB.signe.de(1.16).l,w:2,pas:1.2,ton:l=>T('or7',cl(.44+l*.8)),creux:'rgba(48,34,34,.7)'};
const hexa=(r,v)=>{const R=K6.R[r],k=cl(v)*(R.length-1),i=Math.min(R.length-2,k|0),a=R[i],b=R[i+1];return'#'+[1,3,5].map(n=>Math.round(lp(parseInt(a.slice(n,n+2),16),parseInt(b.slice(n,n+2),16),k-i)).toString(16).padStart(2,'0')).join('')},
 trois=h=>[1,3,5].map(n=>parseInt(h.slice(n,n+2),16)).join();
const taille=C7C.taille(hexa,trois);
const bruit=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)},
 LA=LB.laiton(T,'or7'),
 rivet=(c,x,y,q,R,v)=>LA.rivet(c,x,y,q*1.1,v,R);
const relief=(c,x,y,s,o)=>LB.signe.forge(c,x,y,1.16*s,(k,a)=>T(o&&o.r||'or7',k,a),{v:o&&o.v});
const medaille=C7C.medaille(LA,T,TAU,bruit,relief);
return{LA,taille,rivet,relief,medaille,TE,HA,avec,pouls,lanterne,embleme,TISSU}})();
const MN=C7C.MN(K6);
const BR7=(()=>{const {T,lp,cl,bz,TAU,poly}=K6;
const LX=-.62,
 LY=-.5,
 LZ=.6,
 PR_=1.1,
 LO=.94,
 HAUT=33,
 BAS=31;
const tend=(S,H,k)=>{const m=(HAUT+BAS)*k*.985,d=Math.hypot(H[0]-S[0],H[1]-S[1]);return d<=m?H:[S[0]+(H[0]-S[0])*m/d,S[1]+(H[1]-S[1])*m/d]};
const coude=(S,H,k,pli=-1)=>{const a=HAUT*k,b=BAS*k,d=Math.max(Math.abs(a-b)+.5,Math.min(a+b-.01,Math.hypot(H[0]-S[0],H[1]-S[1]))),g=Math.atan2(H[1]-S[1],H[0]-S[0])+pli*Math.acos(cl((a*a+d*d-b*b)/(2*a*d)*.5+.5)*2-1);return[S[0]+Math.cos(g)*a,S[1]+Math.sin(g)*a]};
const axe=(A,Z)=>{const l=Math.hypot(Z[0]-A[0],Z[1]-A[1])||1,u=[(Z[0]-A[0])/l,(Z[1]-A[1])/l],n=[-u[1],u[0]];return{l,u,n,p:(k,s)=>[A[0]+u[0]*l*k+n[0]*s,A[1]+u[1]*l*k+n[1]*s]}};
const jour=(n,s)=>{const z=Math.sqrt(Math.max(0,1-s*s));return Math.max(0,(n[0]*s*LX+n[1]*s*LY)+z*LZ)};
const fuseau=C7C.fuseau(T,jour,lp,poly);
function bague(c,X,u,w,h,r,v,b){const N=8,A=[],Z=[],g=c.createLinearGradient(...X.p(u,-w),...X.p(u,w)),q=(s,d)=>{const p=X.p(u,s*w),e=b*(1-s*s)+d;return[p[0]+X.u[0]*e,p[1]+X.u[1]*e]};
  /* ses huit pans d'un seul tracé : des paliers francs, pas un dégradé */for(let i=0;i<=N;i++){const s=-1+2*i/N;A.push(q(s,0));Z.push(q(s,h));if(i<N){const t=T(r,v-.24+.7*jour(X.n,s+1/N+.015));g.addColorStop(i/N,t);g.addColorStop((i+1)/N,t)}}poly(c,A.concat(Z.reverse()),g)}
const lame=(c,X,u,w,b)=>{bague(c,X,u,w,1.5,'acier7',.02,b);const X2={...X,p:(k,s)=>{const p=X.p(k,s);return[p[0]+X.u[0]*1.5,p[1]+X.u[1]*1.5]}};bague(c,X2,u,w,1.1,'acier7',.62,b)};
function haut(c,S,E,k,v){const X=axe(S,E);fuseau(c,X,0,1.04,u=>k*(10.8-1.6*u+.9*Math.sin(u*Math.PI)),'nuit',v-.1,{b:2});
  fuseau(c,X,.3,.86,u=>k*(11.4-1.4*u),'acier7',v,{b:2.6*k});lame(c,X,.46,k*10.8,2.6*k);lame(c,X,.66,k*10.5,2.6*k)}
const cubitiere=C7C.cubitiere(LX,LY,T,poly);
function canon(c,E,H,k,v,bout){const X=axe(E,H),w=u=>k*(9.7-2.9*u+.9*Math.sin(Math.min(1,u*1.5)*Math.PI));fuseau(c,X,.06,.94,w,'acier7',v,{b:2.2*k});if(!bout)lame(c,X,.34,w(.34),2.2*k);lame(c,X,.58,w(.58),2.2*k);bague(c,X,.86,w(.86)*1.09,1,'acier7',.02,2.2*k);bague(c,X,.88,w(.88)*1.1,3.4*k,'or7',v-.02,2.2*k)}
const nu=C7C.nu(K6,T,TAU,axe,cubitiere,fuseau,poly);
const YD=[7.2,2.5,-2.6,-7.4],
 LD=[1,1.13,1.06,.86],
 PAUME=[[-4,5.8],[5,8.6],[14,10],[18.6,7],[19.6,0],[17.6,-7.6],[13,-9.8],[4,-8],[-4,-5.8]];
const os3=C7C.os3_2(LD,YD);
const tourne=r=>{const C=Math.cos(r),S=Math.sin(r);return p=>[p[0],p[1]*C-p[2]*S,p[1]*S+p[2]*C]};
const coque=P=>{const L=P.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]),x=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),m=Q=>{const R=[];for(const p of Q){while(R.length>1&&x(R[R.length-2],R[R.length-1],p)<=0)R.pop();R.push(p)}R.pop();return R};return m(L).concat(m(L.slice().reverse()))};
const defR=s=>s>0?.15:-2.75;
const main=C7C.main(K6,MN,PAUME,T,TAU,coque,defR,lp,os3,tourne);
const INC=1.05,
 LG=16.5,
 ec_=a=>Math.atan2(Math.sin(a),Math.cos(a));
const recul=(E,W,k)=>{const l=Math.hypot(E[0]-W[0],E[1]-W[1])||1,m=Math.max(l,(k===PR_?.9:.62)*BAS*k);return[W[0]+(E[0]-W[0])/l*m,W[1]+(E[1]-W[1])/l*m]};
function tenue(S,h,ax,k){const r=tenue_(S,h,ax,k);r.El=recul(r.El,r.W,k);return r}
function tenue_(S,h,ax,k){const PLI_=k===PR_?.98:.74,a=HAUT*k,b=BAS*k,essai=C7C.essai(INC,LG,S,a,ax,b,ec_,h,k);
  let q=essai(0),f0=0;if(Math.abs(q.casse)<=PLI_)return q;for(let f=.1;f<=Math.PI;f+=.1){const r=essai(f);if(Math.abs(r.casse)<=PLI_){let lo=f0,hi=f;q=r;for(let n=0;n<6;n++){const m=(lo+hi)/2,z=essai(m);if(Math.abs(z.casse)<=PLI_){hi=m;q=z}else lo=m}return q}f0=f;if(Math.abs(r.casse)<Math.abs(q.casse))q=r}return q}
const deuxOs=(S,h,a,k)=>{const A=HAUT*k,B=BAS*k,W=[h[0]+Math.cos(a)*LG*k,h[1]+Math.sin(a)*LG*k],d0=Math.hypot(W[0]-S[0],W[1]-S[1])||1,d=Math.min(A+B-.05,Math.max(Math.abs(A-B)+.5,d0)),u=[(W[0]-S[0])/d0,(W[1]-S[1])/d0],m=(A*A+d*d-B*B)/(2*d),r0=Math.sqrt(Math.max(0,A*A-m*m)),ey=r=>u[1]*m-u[0]*r,/* bras armé vers l'arrière : le coude ne monte pas à hauteur d'épaule, il tourne vers nous */z=.3*A,p_=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},/* tirée en arrière à hauteur d'épaule, c'est le coude qui passe dessous */sg=1-2*p_(u[0]*5)*(1-p_((u[1]-.12)/.34)),r=sg*(ey(r0)>=z||u[0]<=.05||sg<1?r0:Math.max(.78*r0,Math.min(r0,(u[1]*m-z)/u[0])));return{El:[S[0]+u[0]*m+u[1]*r,S[1]+ey(r)],W,a}};
function libre(S,h,k){let r=deuxOs(S,h,Math.atan2(S[1]-h[1],S[0]-h[0]),k);for(let n=0;n<12;n++)r=deuxOs(S,h,r.a+.6*ec_(Math.atan2(r.El[1]-h[1],r.El[0]-h[0])-r.a),k);r.El=recul(r.El,r.W,k);return r}
const place=C7C.place();
function glisse(S,h,ax,k,m){const q=tenue(S,h,ax,k);if(m>=1)return q;const l=libre(S,h,k),r=deuxOs(S,h,l.a+m*ec_(ax+q.inc-l.a),k);return{El:recul([lp(r.El[0],q.El[0],m),lp(r.El[1],q.El[1],m)],r.W,k),W:r.W,inc:r.a-ax,casse:q.casse}}
const PG=[15,0,-6.2];
const poing=C7C.poing(LX,LY,PG,T,cl,lp,os3,poly);
const manchette=(c,E,W,k,v)=>{const X=axe(E,W);c.save();c.beginPath();[X.p(.8,-20),X.p(1.5,-20),X.p(1.5,20),X.p(.8,20)].forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.clip();canon(c,E,W,k,v,1);c.restore()};
const nom=C7C.nom(defR,os3,tourne);
const der=[];
const vu={};
const bas=(c,S,E,H,k,v,s,o)=>{vu[s]=[c.getTransform(),S,E,H,k,s,o];if(s<0)der.splice(0,9,c.getTransform(),E,H,k,v,s,o);main(c,E,H,k,v+.14,s,o);canon(c,E,H,k,v);cubitiere(c,S,E,H,k,v)};
const suit=(S,E,r)=>{const a=Math.atan2(E[1]-S[1],E[0]-S[0])-r;return Math.max(-.6,Math.min(.6,Math.atan2(Math.sin(a),Math.cos(a))*.36))};
const cape=C7C.cape(T,TAU,bz,cl,poly);
const PLI=[[3,50,7,.0],[35,38,7.5,.9],[27,49,9,1.7],[-2,57,8.6,2.6],[13,58,10.5,3.3]];
const pan=C7C.pan(PLI,T,cl,jour,lp,poly);
const serre=(L,bx,k)=>L.map((p,j)=>j<2?p:[bx+(p[0]-bx)*lp(1,k,j/3),p[1]]);
return{os3,nom,vu,der,pan,PR:PR_,LO,tend,coude,haut,bas,suit,cape,serre,main,poing,tenue,place,libre,glisse,manchette,canon,cubitiere,nu}})();
const PR=(()=>{const {T,P,piece,cale,pose,bz,etoffe,galon,cligne,coude,osP,TAU,cl,lp,rn,poly,ligne,brise}=K6,
 {lanterne,pouls,embleme,TISSU}=K7;
const Q={},
 m2=(a,b,u)=>[lp(a[0],b[0],u),lp(a[1],b[1],u)];
const VIS='M-19 -41Q-21 -53 -11 -60Q4 -67 17 -58Q25 -48 22 -32Q19 -17 11 -8Q0 0 -12 -3Q-19 -5 -19 -12Q-20.5 -15 -19.500 -18Q-20 -19.5 -23.500 -19.500Q-26 -21.5 -23.800 -27Q-20.5 -34 -19 -41Z';
const CHEV='M-18 -46Q-21 -58 -9 -66Q8 -73 22 -64Q33 -54 30 -38Q29 -25 22 -14Q18 -20 15 -26Q13 -30 14 -38Q8 -39 7 -46Q-2 -53 -18 -46Z';
const BARB='M12 -30Q15 -13 5 -2Q-5 8 -16 7Q-23 4 -22 -5Q-21.5 -11 -18 -14.500Q-12 -16 -7 -12Q-1 -13 2 -20Q4 -27 7 -31Z';
const tete=j=>cale(100,110,52,88,c=>{const po=j?'brun':'poil',a=j?-.12:0;
  piece(c,'M-11 -12L14 -20L20 10L-15 10Z',.34,{r:'peau7',w:2});
  for(const [x0,y0,x1,y1] of [[4,-14,-5,6],[10,-16,5,8]])ligne(c,[[x0,y0],[lp(x0,x1,.5)-1,lp(y0,y1,.5)],[x1,y1]],T('peau7',.12,.7),1.400);
  piece(c,VIS,.62,{r:'peau7',w:3.600,n:5,sur(){
    c.fillStyle=T('peau7',.24,.55);c.fill(P('M7 -48Q18 -46 20 -30Q15 -14 3 -5L-4 -10Q5 -18 4 -30Q3 -40 7 -48Z'));
    if(!j){c.fillStyle=T('peau7',.3,.5);c.fill(P('M-8 -26Q2 -28 8 -20Q7 -13 1 -7Q2 -19 -8 -26Z'))}
    c.fillStyle=T('peau7',.12,.8);c.fill(P('M-19 -40Q-10 -42.500 -1 -38.500Q0 -32 -7 -30Q-15 -29.500 -18.500 -33.500Z'));
    c.fillStyle=T('peau7',1,.75);c.fill(P('M-17 -53Q-8 -61 5 -60Q-6 -55 -14 -46Z'));c.fillStyle=T('peau7',.94,.75);c.fill(P('M-15 -27.500Q-8 -28.500 -3 -25Q-9 -20.500 -14 -22.500Z'));
    if(!j)for(const [d,q] of [['M-16 -49.500Q-8 -52 1 -48.500',.45],['M-15 -46.500Q-8 -48.500 2 -45',.4],['M4 -36Q8 -36.500 11 -39M4 -33.500Q8 -33 12 -34',.55],['M-13.500 -22Q-9 -20 -8 -14',.6],['M-12 -28Q-7 -27 -3 -29.500',.55]]){c.strokeStyle=T('peau7',.06,q);c.lineWidth=1.100;c.lineCap='round';c.stroke(P(d))}}});
  /* nez droit */poly(c,[[-19,-40],[-14,-35],[-14.500,-23],[-18,-19.500],[-23.500,-19],[-25.500,-22.500]],T('peau7',.6));poly(c,[[-19,-40],[-16.800,-36],[-19.500,-25],[-25.500,-22.500],[-23.600,-28]],T('peau7',.97));brise(c,[[-23.800,-19.200],[-19,-19.600],[-15,-22]],T('peau7',.04,.85),1.300);
  /* oreille */c.fillStyle=T('peau7',.5);c.beginPath();c.ellipse(11,-33,4.200,7,-.2,0,TAU);c.fill();c.strokeStyle=T('peau7',.88);c.lineWidth=1.300;c.beginPath();c.ellipse(11,-33,3.800,6.600,-.2,2.400,5.400);c.stroke();c.fillStyle=T('peau7',.14);c.beginPath();c.ellipse(11.300,-32.600,1.700,3.700,-.2,0,TAU);c.fill();
  /* barbe courte, taillée */piece(c,BARB,.6+a,{r:po,w:2.600,n:4,t:0});{const r=rn(17);for(let i=0;i<22;i++){const u=r(),x=lp(8,-18,u),y=lp(-20,-3,Math.pow(u,.7))+(r()-.5)*9,l=5+r()*4;ligne(c,[[x,y],[x-1.500,y+l*.5],[x-3-u*1.500,y+l]],T(po,(i%3?.92:.24)+a,.75),1)}}
  ligne(c,[[-19,-13.200],[-13,-12.600],[-8,-10]],T('peau7',.05),1.300);{const L=[[-18.500,-18],[-13,-18],[-8,-15],[-5,-8]];ligne(c,L,T(po,.3+a),4.400);ligne(c,L.map(q=>[q[0]-.5,q[1]-.8]),T(po,.84+a),2.600);ligne(c,[[-19,-17.500],[-21,-15],[-21.500,-10]],T(po,.8+a),2.200)}
  /* cheveux ras, rejetés en arrière */piece(c,CHEV,.62+a,{r:po,w:3.400,n:5,t:0});for(const [L,v] of [[[[-14,-50],[-2,-61],[14,-60],[26,-46]],.95],[[[-16,-53],[-4,-66],[12,-66],[26,-54]],1],[[[-4,-53],[8,-56],[18,-48],[24,-34]],.3],[[[4,-50],[14,-50],[20,-40],[22,-22]],.88],[[[10,-46],[16,-42],[18,-32],[20,-20]],.26],[[[16,-60],[25,-54],[28,-42],[26,-28]],.4]]){const N=[];for(let i=0;i<=8;i++)N.push(bz(L,i/8));ligne(c,N,T(po,v+a,.85),1.500)}
  /* sourcil */poly(c,[[-21,-41],[-13,-44.500],[-1,-41.500],[-2.500,-38.500],[-12,-41],[-19.500,-38]],T(po,.5+a));brise(c,[[-21,-41],[-13,-44.500],[-1,-41.500]],T(po,1+a),1.200)},3);
const visage=C7C.visage(Q,T,TAU,cligne,ligne,pose);
const buste=C7C.buste(P,T,TISSU,cale,cl,etoffe,galon,ligne,piece);
const ceinture=()=>cale(80,34,40,14,c=>{piece(c,'M-24 -5Q0 2 26 -6L26 3Q0 11 -24 4Z',.3,{r:'corne',w:2});piece(c,'M-11 -4L4 -4L4 7L-11 7Z',.56,{r:'or7',w:1.600});c.fillStyle=T('corne',.1);c.fillRect(-7,-.5,7,4);},2.800);
const epaule=C7C.epaule(cale,embleme,galon,piece);
const botte=C7C.botte(T,cale,galon,ligne,piece,poly);
const chev=F=>[F[0]+14*Math.sin(F[2]),F[1]-14*Math.cos(F[2])];
const genou=(h,a)=>{const x=a[0]-h[0],y=a[1]-h[1],d=Math.min(97.5,Math.hypot(x,y)),u=(52*52-46*46+d*d)/(2*d),k=Math.sqrt(Math.max(0,52*52-u*u)),l=Math.hypot(x,y)||1;return[h[0]+x/l*u-y/l*k,h[1]+y/l*u+x/l*k]};
const BALL=-13,
 piedB=(f,q)=>cale(76,76,40,40,c=>{const v=f?.24:.42;c.save();c.translate(BALL,0);c.rotate(q);piece(c,'M3 -10Q-7 -10 -12 -6Q-15 -3 -14 0L3 0Z',v+.04,{r:'acier7',w:2.2,n:4});poly(c,[[-14,-.4],[3,-.4],[3,2.4],[-13,2.4]],T('acier7',.02));ligne(c,[[-12,-5.4],[-7,-8.6],[0,-9.2]],T('acier7',v+.4,.7),1);c.restore();
 piece(c,'M-8 -17Q0 -21 9 -17L11 -6Q12 -2 11 0L-14 0Q-17 -5 -14 -9.5Q-9 -11 -8 -17Z',v,{r:'acier7',w:2.6,n:4});poly(c,[[-14,-.4],[1,-.4],[2,1],[11.4,1],[11.4,3.4],[3,3.4],[1,2.4],[-14,2.4]],T('acier7',.02));ligne(c,[[10.6,-6],[11.4,-1]],T('acier7',v+.34,.8),1.1);for(const [x,y] of [[-9,-13.4],[-12,-9.4]])ligne(c,[[x,y],[x+6,y+3],[x+7,y+9]],T('acier7',.05,.8),1.2)},2.8);
const appui=(F,g)=>{const th=F[2]||0;if(g==null||th>=0)return[F[0],F[1],th,0];const C=Math.cos(th),S=Math.sin(th),l=28.3,b=15.34,T_=[F[0]-l*C,F[1]-l*S],k=1-Math.max(0,Math.min(1,(g-T_[1]-1)/7));return[F[0]+k*((l-b)*(1-C)-0),F[1]+k*(g-T_[1]-(l-b)*S),th,-th*k]};
const cale_=(h,F,g)=>{if(g==null||(F[2]||0)>0||g-F[1]+28.3*Math.sin(F[2]||0)>6)return F;const at=th=>{const T_=[F[0]-28.3*Math.cos(F[2]||0),F[1]-28.3*Math.sin(F[2]||0)];return[T_[0]+28.3*Math.cos(th),T_[1]+28.3*Math.sin(th),th]};let th=Math.max(-.98,F[2]||0);for(let i=0;i<14;i++){const A=chev(appui(at(th),g)),K=genou(h,A),l=Math.atan2(A[0]-K[0],A[1]-K[1]),v=Math.min(F[2]||0,-Math.max(0,l-.72));th+=(Math.max(-.98,v)-th)*.45}return at(th)};
const tibia=f=>cale(50,70,25,54,c=>{const v=f?.24:.42;c.fillStyle=T('acier7',v-.16);c.beginPath();c.arc(0,0,6.6,0,6.3);c.fill();piece(c,'M-9 -33Q0 -37 10 -33Q14.500 -20 7.600 -1Q0 4 -7.600 -1Q-10 -17 -9 -33Z',v,{r:'acier7',w:2.6,n:5});ligne(c,[[-3.6,-24],[-4,-12],[-3,-2]],T('acier7',v+.4,.6),1.3);piece(c,'M-11 -38Q0 -45 12 -38Q12 -28 1 -24Q-10 -28 -11 -38Z',v+.12,{r:'acier7',w:2});galon(c,[[-9.500,-21],[0,-18.500],[11.500,-21]],1.5,f?.3:.5,'or7');galon(c,[[-7.800,-3],[0,-.5],[8,-3]],1.300,f?.24:.4,'or7')},2.8);
function os(c,A,Z,wa,wm,wz,r,v,far){const q=osP(A,Z,wa,wm,wz);piece(c,q.d,v,{r,w:2.200,t:.4,far});return q}
const canon=C7C.canon(T,TAU,ligne,os);
function cuisse(c,A,Z,v,far){const q=osP(A,Z,14,14,10.500);piece(c,q.d,v-.08,{r:'acier7',w:2.600,t:.5,far});for(const [u,w] of [[.2,13.500],[.42,13],[.64,12]]){ligne(c,[q.at(u-.03,w),q.at(u+.05,0),q.at(u-.03,-w)],T('acier7',.03,.8),1.600);ligne(c,[q.at(u,w),q.at(u+.08,0),q.at(u,-w)],T('acier7',v+.34,.55),1)}}
const plis=(c,L,n,o)=>etoffe(c,L,n,{f:.8,ar:1.700,...o});
Object.assign(K6.R,{fer7:['#0c0d1f','#1c1f3b','#343956','#565c78','#868ba0','#bfc2cb','#efeee9']});
function filP(c,P,s,v,far){v=v==null?.27:v;const D=[0];for(let i=1;i<P.length;i++)D.push(D[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1])/(P[i][2]||1));const L=D[D.length-1],pas=s*1.5,at=d=>{let i=1;while(i<P.length-1&&D[i]<d)i++;const a=P[i-1],b=P[i],u=Math.max(0,Math.min(1,(d-D[i-1])/((D[i]-D[i-1])||1)));return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,(a[2]||1)+((b[2]||1)-(a[2]||1))*u]},n=Math.floor(L/pas+.5);
  /* le fer validé le 26 déc. 2026 (CH6, chapters/ch6-the-breach/src/js/11-chaine.js) : vieux fer forgé piqué de rouille, un maillon de face, un de champ, sans cerne */
  const M=[],V=Math.min(.62,v*1.75),pr=!far&&s>=8;for(let i=0;i<n;i++){const d=(i+.5)*pas,p=at(Math.min(L,d)),a=at(Math.max(0,d-pas*.5)),b=at(Math.min(L,d+pas*.5));M.push([p[0],p[1],Math.atan2(b[1]-a[1],b[0]-a[0]),p[2]])}
  const un=(m,f)=>{c.save();c.translate(m[0],m[1]);c.rotate(m[2]);c.scale(m[3],m[3]);f(m[2]);c.restore()},fer=pr?CH6.cuit(s):CH6.ferL,w=s*.34;
  M.forEach((m,i)=>{if(i%2)un(m,a=>fer(c,CH6.champ(s,-.84,.84),w*1.12,V*.84,a,1))});M.forEach((m,i)=>{if(!(i%2))un(m,a=>fer(c,CH6.face(s),w,V,a,1))});
  /* il ressort par-dessus son voisin : ils passent l'un dans l'autre */M.forEach((m,i)=>{if(i%2&&i<n-1)un(m,a=>fer(c,CH6.champ(s,.2,.62),w*1.12,V*.84,a,0))})}
const filB=(c,L,s,n,v)=>{const P=[];for(let i=0;i<=24;i++)P.push(K6.bz(L,i/24));filP(c,P,s,v>.5?.32:.27)};
const DB={b:[0,-112],pl:[-34,0],pp:[27,0]},
 AS={b:[30,-62],pl:[-40,0],pp:[-8,0]};
function premier(c,x,y,t,o){o=o||{};const S=o.assis||0,av=o.av||0,lv=o.lev||0,tir=o.tir||0,E1=o.s||1.180,g=Math.sin(t*1.250),b=g*1.300,tr=o.tr||0,jx=tr*Math.sin(t*43)*1.500,jy=tr*Math.cos(t*37)*1.200,W=o.vent==null?.45:o.vent;c.save();c.translate(x,y);c.scale(E1,E1);
  const Bs=o.B||m2(DB.b,AS.b,S),bx=Bs[0]+(o.bx||0)+Math.sin(t*.6)*1.200*(1-S)-16*av,by=Bs[1]+.5*b*(1-S)+(o.by||0)+5*tir,A=lp(-.1,-.03,S)-.62*av+.05*lv+(o.a||0)-.075*tir+.010*g,ca=Math.cos(A),sa=Math.sin(A);
  const ec=o.ec||0,V=(X,Y)=>{if(!ec||Y>=0)return[bx+X*ca-Y*sa,by+X*sa+Y*ca];const h=-Y,q=A+ec*US.G(h)/h,z=A+ec*US.g(h);return[bx+h*Math.sin(q)+X*Math.cos(z),by-h*Math.cos(q)+X*Math.sin(z)]},repB=(f,Y)=>{const h=-(Y||0),p=V(0,-h);c.save();c.translate(p[0],p[1]);c.rotate(A+ec*US.g(h));c.translate((o.tw||0)*.28*US.g(h),h);f();c.restore()};
  const fl=m2(DB.pl,AS.pl,S),fp=m2(DB.pp,AS.pp,S),an=o.anneau||[150,-10],hs=b*.6;const PL_=o.pl||[...fl,0],PP_=o.pp||[...fp,0];fl[0]=PL_[0];fl[1]=PL_[1];fp[0]=PP_[0];fp[1]=PP_[1];
  c.fillStyle=o.sansO?'rgba(0,0,0,0)':'rgba(8,9,24,.45)';c.beginPath();c.ellipse(lp(14,14,S),1.500+(o.sol||0)/E1,lp(76,72,S)*(1-.004*(o.sol||0)),6,0,0,TAU);c.fill();
  /* jambes : genoux au-dessus des bottes */const hl=[bx-8,by+6],hp=[bx+11,by+6],/* le genou suit la botte quand elle pivote */gen=(f,dx,a)=>[f[0]+dx*Math.cos(a||0)+55*Math.sin(a||0),f[1]+dx*Math.sin(a||0)-55*Math.cos(a||0)],PL2=appui(cale_(hl,PL_,o.gl),o.gl),PP2=appui(cale_(hp,PP_,o.gp),o.gp),kl=o.jb?genou(hl,chev(PL2)):gen(fl,3-2*S,PL_[2]),kp=o.jb?genou(hp,chev(PP2)):gen(fp,2-2*S,PP_[2]);const jambe=(f,F,K)=>{if(!o.jb)return pose(c,f?Q.bl:Q.bp,F[0],F[1],F[2],1.18);F=f?PL2:PP2;const h=chev(F),a=Math.atan2(K[0]-h[0],h[1]-K[1]),n=Math.round((F[3]||0)*12),Z=f?Q.pdl:Q.pdp;pose(c,Z[n]||(Z[n]=piedB(f,n/12)),F[0],F[1],F[2],1.18);pose(c,f?Q.tbl:Q.tbp,h[0],h[1],a,1.18)};
  /* cape */const v0=V(-22,-66),v1=V(28,-68),q=(u,k)=>Math.sin(t*(1.100+W*.7)-u*2.600)*(2+7*W)*(k||1),so=lp(-1,-4,S),dr=lp(0,-44,S),w2=W*(1-.6*S);
  /* suspendu (pend 0 à 1) : l'étoffe tombe droit sous les épaules ; lag(u) : retard sur le corps, de l'épaule (0) à l'ourlet (1) ; gon : l'air qui l'ouvre (+) ou la plaque (-) */
  const pk=o.pend||0,gn=o.gon||0,lag=o.lag||(()=>0),on=(u,i)=>Math.sin(t*1.500-u*3.400+i*.9)*(.6+2.600*u)*u,tb=(L,i,a,b,h)=>pk<=0&&!gn?L:L.map((p,j)=>{const u=j/3,X=lp(L[0][0],bx+lp(a,b,Math.pow(u,.8)),Math.min(1,u*1.600))+gn*(b+14)*.75*u*u,Y=lp(L[0][1],h,u)-Math.max(0,gn)*u*u*(10+Math.max(0,b)*.45);return j?[lp(p[0],X+lag(u)*(.6+.4*u)+on(u,i),pk),lp(p[1],Y+on(u,i+2)*.5,pk)]:p});
  const bord=tb([v1,[v1[0]+26,v1[1]+20],[bx+58+dr+44*w2+q(.6),by+10-10*w2+q(1.200,.5)],[bx+104+dr*1.600+64*w2+q(1.400,1.500),so-26*w2+q(1.900,.7)-Math.max(0,q(1.400))*.5]],5,60,82,3);
  if(o.cape){c.save();c.scale(1/E1,1/E1);c.translate(-x,-y);o.cape(c);c.restore()}else{
  /* l'intérieur, bleu de l'ordre, derrière les jambes */plis(c,[tb([v0,[v0[0]-4,v0[1]+36],[bx-26,by+10],[bx-lp(22,2,S)+q(.2,.4),so-4]],0,-25,-21,-16),tb([V(0,-60),[bx+4,by-20],[bx+6,by+30],[bx+16,so-2]],1,4,10,-9),tb([V(20,-60),[bx+30,by-26],[bx+44+dr*.5,by+30],[bx+58+dr+q(.8,.6),so-3]],2,24,28,-6)],6,{r:'nuit',seed:29,v:u=>.3-.08*u,pt:4,f:.5});
  const LC=[tb([V(8,-68),[bx+20,by-40],[bx+18+q(.1,.4),by+24],[bx+30+dr*.4+q(.5,.6),so]],3,8,14,2),tb([V(18,-70),[bx+36,by-42],[bx+38+dr*.6+16*w2+q(.3,.7),by+20],[bx+62+dr+24*w2+q(.9),so-8*w2+q(1.300,.3)]],4,36,50,6),bord];plis(c,LC,6,{r:o.cr||'ivoire',seed:o.cr?31:23,v:u=>.64-.24*u,pt:9,ar:2.200});if(o.us>1)US.cape(c,LC,t);
  /* le bord proche se retourne : doublure bleue */{const G=[],H_=[];for(let i=0;i<=16;i++){const u=i/16,p=bz(bord,u),w=1+13*Math.pow(Math.sin(Math.PI*Math.min(1,u*.97+.03)),.7)*(.5+.7*u);G.push([p[0]-w,p[1]+2+3*u]);H_.push(p)}poly(c,[...H_,...G.slice().reverse()],T('nuit',.26));poly(c,[...H_,...G.map((p,i)=>[lp(p[0],H_[i][0],.45),lp(p[1],H_[i][1],.45)]).reverse()],T('nuit',.46));ligne(c,H_,T('nuit',.88,.9),1.500);ligne(c,G,T('or7',.6,.8),1.200)}
  }/* bras lointain : derrière le buste */let FL=null;const tw=o.tw||0,rl=o.rl||0,Sl=V(-20-tw,-56-rl),Hl=o.h2||m2(m2([-66+Math.sin(t*.8)*1.500,-128+b],[-70,-184+b],lv),[-58,-84+b*.5],S*(1-lv)),AM=o.arme?o.arme.bras([Sl[0],Sl[1]+hs]):null,El=AM?AM.El:o.mn?[Hl[0]+19,Hl[1]+30]:(FL=o.ouverte?null:BR7.libre([Sl[0],Sl[1]+hs],Hl,BR7.LO))?FL.El:coude([Sl[0],Sl[1]+hs],Hl,33,33,-1),al2=Math.atan2(Hl[1]-El[1],Hl[0]-El[0]),lt=(o.lant==null?1:o.lant)*pouls(t,1);
  const DV=AM&&o.arme.dm>.5;/* à deux mains, la hampe passe devant lui */if(AM&&!DV)o.arme.peint(c);cuisse(c,hl,[kl[0],kl[1]-1],.26,1);jambe(1,PL_,kl);
  const Sq=[Sl[0],Sl[1]+hs];BR7.haut(c,Sq,El,BR7.LO,.3);if(AM){BR7.canon(c,El,AM.W,BR7.LO,.36);BR7.cubitiere(c,Sq,El,AM.W,BR7.LO,.36)}pose(c,Q.el,Sl[0]-1,Sl[1]-2+hs,A+ec*.8-.22+BR7.suit(Sq,El,1.9),.9);
  /* pan arrière du tabard, sous la tassette */plis(c,[[V(4,2),[bx+10,by+20],[lp(hp[0],kp[0],.7)+4,lp(by,kp[1],.6)],o.court?[lp(bx+12,kp[0]+8,.45)+q(.5,.3),by+44]:[kp[0]+7+q(.5,.3),lp(-44,-30,S)]],[V(27,0),[bx+31,by+18],o.court?[bx+33,by+32]:[kp[0]+20,lp(by,kp[1],.8)],o.court?[bx+33+q(1,.5),by+47]:[kp[0]+26+8*w2+q(1,.5),lp(-40,-26,S)]]],4,{r:'nuit',seed:47,v:u=>.44-.12*u,pt:5});
  cuisse(c,hp,[kp[0],kp[1]-1],.44);jambe(0,PP_,kp);
  /* pan avant : long, brodé, il pend entre les jambes */{const m=(kl[0]+kp[0])/2,bas=lp(-24,-20,S),L=[[V(-17,2),[bx-19-10*S,by+16-6*S],[lp(bx-16,kl[0]+14,.35+.4*S),lp(by,bas,.55)-4*S],[lp(m-14,kl[0]+12,S)+q(.4,.35),bas]],[V(12,3),[bx+13-8*S,by+18-6*S],[lp(bx+12,m+16,.35+.4*S),lp(by,bas,.55)-2*S],[lp(m+16,kp[0]-2,S)+q(.9,.35),bas+3]]];if(o.jb&&S>0){/* assis : le pan passe sur les cuisses, plie aux genoux et pend */const G=[[V(-17,2),[(hl[0]+kl[0])/2,Math.min(hl[1],kl[1])-13],[kl[0]-7,kl[1]-13],[kl[0]-5,kl[1]+30]],[V(12,3),[(hp[0]+kp[0])/2+2,Math.min(hp[1],kp[1])-9],[kp[0]-1,kp[1]-9],[kp[0]+5,kp[1]+33]]];for(const e of [0,1])for(let j=1;j<4;j++)L[e][j]=[lp(L[e][j][0],G[e][j][0],S),lp(L[e][j][1],G[e][j][1],S)]}/* le pan est une vraie étoffe, assis comme debout : posé sur les cuisses, il glisse des genoux et retombe (manteau.js) */if(o.pan){L[0]=o.pan[0];L[1]=o.pan[1]}const SP=plis(c,L,4,{r:'ivoire',seed:41,v:u=>.8-.18*u,pt:0,f:.6});
    for(const e of L){const N=[];for(let i=0;i<=8;i++)N.push(bz(e,i/8));galon(c,N,1.600,.5,'or7')}const Z=[bz(L[0],.93),bz(L[1],.93)];galon(c,[Z[0],[(Z[0][0]+Z[1][0])/2,(Z[0][1]+Z[1][1])/2+2],Z[1]],2.200,.55,'or7');const z0=bz(L[0],1),z1=bz(L[1],1);for(let i=0;i<=7;i++)ligne(c,[[lp(z0[0],z1[0],i/7),lp(z0[1],z1[1],i/7)-1],[lp(z0[0],z1[0],i/7)+q(1.200,.2),lp(z0[1],z1[1],i/7)+7]],T('or7',.62),1.200);
    /* l'emblème, pris entre les deux lisières, à sa hauteur dans l'étoffe */LB.tisse(c,TISSU,(a,b)=>{const v=.7+b*.95/74,u=cl(.5+a*.95/31),A=bz(L[0],v),Z=bz(L[1],v);let i=0;while(i<SP.V.length-1&&u>SP.U[i+1])i++;const [d,r]=LB.tisse.pli((u-SP.U[i])/(SP.U[i+1]-SP.U[i]));return[lp(A[0],Z[0],u),lp(A[1],Z[1],u)+r*.3,SP.V[i]-.71+d]},TISSU)}
  repB(()=>{c.scale(1+.005*g,1+.008*g);if(!ec)pose(c,Q.buste);});if(ec){for(let j=0;j<37;j++){const Y=4-1.28*j;repB(()=>{c.beginPath();c.rect(-60,j<36?Y-2.6:-140,120,j?j<36?4:Y+140.8:40);c.clip();pose(c,Q.buste)},Math.min(0,Y-.9))}}repB(()=>{
    /* tassettes */const TS=(h,k,X,Y,g)=>{const r=Math.max(-.25,Math.min(.95,(Math.atan2(h[0]-k[0],k[1]-h[1])-A)*.55));c.save();c.translate(X,Y);c.rotate(r);c.translate(-X,-Y);g();c.restore()};TS(hp,kp,19,-2,()=>{piece(c,'M8 0L29 -4Q34 10 31 22L17 25Z',.5,{r:'acier7',w:2.400});galon(c,[[17,25],[24,24],[31,22]],1.500,.5,'or7')});TS(hl,kl,-18,1,()=>{piece(c,'M-24 0L-13 2L-15 22L-29 18Z',.56,{r:'acier7',w:2.400});galon(c,[[-29,18],[-22,21],[-15,22]],1.500,.6,'or7')});c.rotate(ec*.24);pose(c,Q.cein)});US.tabard(c,V,ec,o.tw||0,plis,galon);repB(()=>{
    /* col de la cape, haut derrière la nuque */piece(c,'M10 -66L33 -60Q43 -76 41 -95Q29 -92 17 -86Z',.36,{r:'nuit',w:2.600});piece(c,'M24 -62L37 -57Q46 -76 42 -96Q36 -84 30 -78Z',.62,{r:o.cr||'ivoire',w:2.200})},-64);
  if(AM){const z=V(26,13-34*(1-Math.max(0,Math.min(1,(-by-68)/18))));lanterne(c,z[0]-5,z[1],.86,.25+.75*lt,'VII',{t,a:o.arme.bal,r:84});{c.save();c.translate(z[0]-5,z[1]-2);piece(c,'M-3.4 -15L3.6 -15.4L3.8 .6Q0 3.2 -3.6 .6Z',.42,{r:'corne',w:1.6});piece(c,'M-4.8 -10L4.8 -10L4.8 -4.4L-4.8 -4.4Z',.56,{r:'or7',w:1.2});c.fillStyle=T('corne',.12);c.fillRect(-2.4,-8.4,4.8,2.4);c.restore()}}/* tête */const N=V(1,-71+hs*.6),ra=(o.ra||0)+.02*Math.sin(t*.7)-(A+ec)*.75-.06*lv-.03*tr;c.save();c.translate(...N);c.rotate(ra);c.scale(.8,.8);visage(c,t,{clos:o.clos,rx:o.rx,ry:o.ry||0,j:o.j,oe:o.oe});c.restore();
  /* mantelet */repB(()=>{piece(c,'M-25 -65Q-14 -56 0 -56Q16 -58 27 -68L33 -56Q16 -43 -2 -43Q-20 -45 -29 -54Z',.84,{r:o.cr||'ivoire',w:2.600,n:5});galon(c,[[-29,-54],[-16,-46],[-2,-43.500],[16,-46],[32,-56]],1.600,.55,'or7');for(const [X,Y,v] of [[-17,-54,.74],[17,-55,.62]]){c.fillStyle=T('or7',.06);c.beginPath();c.arc(X+.6,Y+.8,6,0,TAU);c.fill();c.fillStyle=T('or7',v);c.beginPath();c.arc(X,Y,4.800,0,TAU);c.fill();c.fillStyle=T('nuit',.4);c.beginPath();c.arc(X-.3,Y-.3,2.300,0,TAU);c.fill();c.fillStyle='#fff';c.fillRect(X-1.400,Y-1.600,1.100,1.100)}},-56);
  /* lanterne : le blanc d'origine */
  if(o.mn){MN.leve(c,Hl[0],Hl[1],-.5,.8,1,{v:.64,part:1});canon(c,El,MN.poignet('leve',Hl[0],Hl[1],-.5,.8,1),.36,1)}if(!o.sansL&&!AM)lanterne(c,Hl[0]-(o.mn?0:9),Hl[1]+(o.mn?3:5),1.180,.25+.75*lt,'VII',{t,a:Math.sin(t*1.200)*.06+(o.bal||0),r:92});
  /* mn : mains des portraits (mains.js) */if(o.mn){MN.leve(c,Hl[0],Hl[1],-.5,.8,1,{v:.64,part:2})}else if(o.ouverte){MN.repos(c,Hl[0]-Math.cos(al2)*9,Hl[1]-Math.sin(al2)*9,al2,.86,-1,{v:.64});canon(c,El,m2(El,Hl,.93),.36,1)}else if(AM){if(DV)o.arme.peint(c);o.arme.main(c,AM)}else{BR7.canon(c,El,FL.W,BR7.LO,.36);BR7.cubitiere(c,Sq,El,FL.W,BR7.LO,.36);c.save();c.translate(Hl[0],Hl[1]);c.rotate(FL.a);BR7.poing(c,BR7.LO*.84,false,.6,0,()=>{},FL.a);c.restore();BR7.manchette(c,El,FL.W,BR7.LO,.36)}
  if(!o.sansL&&lt>.1){c.save();c.globalCompositeOperation='screen';LB.da.glow(c,lp(Hl[0],N[0],.5),lp(Hl[1]+30,N[1]-16,.5),56,'225,236,255',.3*lt);c.restore()}
  /* bras proche, chaîne sur l'épaule */const Sp=V(24+tw,-56+hs+rl),ch=V(3,-34),Hp=o.h||[lp(ch[0],2,S)+jx,lp(ch[1],-74+b*.4,S)+jy],B2=o.arme&&o.arme.dm>.01?o.arme.bras2(Sp,Hp):null,Fp=!B2&&!o.mn?BR7.libre(Sp,Hp,BR7.PR):null,Ep=B2?B2.El:Fp?Fp.El:[Sp[0]+9,Sp[1]+31],pt=V(29+tw,-74+hs+rl),ap=Math.atan2(Hp[1]-Ep[1],Hp[0]-Ep[0]);
  /* où sa chaîne tient : un anneau rivé au dos de l'épaulière */const AN_=()=>V(35+tw,-70+hs+rl);const dos=[pt,[pt[0]+20,pt[1]+2],[lp(pt[0],an[0],.62),Math.min(-8,lp(pt[1],an[1],.52)+lp(8,64,S)+2.500*g-26*tir+1.6*tir*Math.sin(t*47))],an],dev=[[Hp[0]+1,Hp[1]-2],[lp(Hp[0],pt[0],.2),lp(Hp[1],pt[1],.62)],[pt[0]-15,pt[1]],pt];
  if(o.dos){c.save();c.scale(1/E1,1/E1);c.translate(-x,-y);{const a=AN_();o.dos(c,[x+a[0]*E1,y+a[1]*E1])}c.restore()}else if(!o.sansC)filB(c,dos,8.400,Math.round(Math.hypot(pt[0]-an[0],pt[1]-an[1])/12+2*S),.46);
  /* tir : la bête tire, son ombre remonte sur les maillons ; le blanc la repousse */if(!o.sansC&&!o.dos&&tir>.03){const L=[];for(let i=0;i<=16;i++){const k=1-.42*tir*i/16,p=bz(dos,k);L.push([p[0]+Math.sin(i*1.5-t*5)*3.4*(1-i/16),p[1]+Math.cos(i*1.5-t*5)*4*(1-i/16)])}for(let i=0;i<16;i++)ligne(c,[L[i],L[i+1]],'rgba(9,6,22,.9)',6.500*(1-i/16)+.6)}
  BR7.haut(c,Sp,Ep,BR7.PR,.46);pose(c,Q.ep,...V(27+tw,-61+hs+rl),A+ec*.9+.14+BR7.suit(Sp,Ep,1.75),1.100);
  if(o.fil){/* elle monte de son poing jusqu'à l'anneau de l'épaulière, d'où l'autre bout descend dans son dos : par-dessus l'épaule quand la main est devant, droit quand elle est derrière */const fd=B2?Math.min(1,o.arme.dm*1.3):0,Fr=[Ep[0],Ep[1]-4],Fh=[lp(Hp[0],Fr[0],fd),lp(Hp[1],Fr[1],fd)],kf=Math.max(0,Math.min(1,(V(20,-40)[0]-Fh[0])/20)),e3=AN_(),sm_=kf*kf*(3-2*kf),h1=V(20+tw,-83+hs+rl),h0=V(9+tw,-70+hs+rl),dr=k=>[Fh[0]+(e3[0]-Fh[0])*k+3*Math.sin(Math.PI*k),Fh[1]+(e3[1]-Fh[1])*k],d1=dr(.5),d2=dr(.8),D=[[Fh[0]+1,Fh[1]+4],m2(dr(.2),[Fh[0]+2,Fh[1]-14],sm_),m2(d1,h0,sm_),m2(d2,h1,sm_),e3],P=[[Fh[0]+1,Fh[1]+6]];for(let i=0;i<D.length-1;i++){const g=k=>D[Math.max(0,Math.min(D.length-1,k))],a=g(i-1),b=g(i),q=g(i+1),z=g(i+2);for(let j=0;j<4;j++){const u=j/4,f=d=>.5*(2*b[d]+(q[d]-a[d])*u+(2*a[d]-5*b[d]+4*q[d]-z[d])*u*u+(3*b[d]-a[d]-3*q[d]+z[d])*u*u*u);P.push([f(0),f(1)])}}P.push(e3);/* son ombre sur la tôle */c.save();c.lineCap=c.lineJoin='round';for(const [l,al] of [[7.5,.16],[4.5,.24]]){c.strokeStyle=`rgba(7,8,26,${al})`;c.lineWidth=l;c.beginPath();P.slice(9).forEach((p,i)=>i?c.lineTo(p[0]+1.2,p[1]+2.6):c.moveTo(p[0]+1.2,p[1]+2.6));c.stroke()}c.restore();/* la pièce commune, au ton de l'armure : les maillons du dos passent dessous, ceux de la main dessus, tous deux pris dans l'anneau */const anneau=()=>{c.save();c.translate(x+e3[0]*E1,y+e3[1]*E1);c.scale(E1,E1);c.rotate(A+ec*.9+.3);LB.chaine.de(T('acier7',.3),T('acier7',.88)).attache(c,0,1.2,5.2,.5,1);c.restore()};c.save();c.scale(1/E1,1/E1);c.translate(-x,-y);o.fil(c,P.map(p=>[x+p[0]*E1,y+p[1]*E1]),anneau);c.restore()}else if(!o.sansC){filB(c,dev,8.400,5,.54);const L=lp(38,26,S),sw=Math.sin(t*1.300)*3;if(!o.sansQ)filB(c,[[Hp[0],Hp[1]+6],[Hp[0]-1,Hp[1]+6+L*.4],[Hp[0]+sw*.7,Hp[1]+6+L*.7],[Hp[0]+sw,Hp[1]+6+L]],8,4,.54);
    /* à chaque battement, un peu de blanc quitte la lanterne et descend dans la chaîne : c'est ce qui tient le sceau */
    if(o.flux!==0){const u=((t*2.700+1.571)/TAU%1+1)%1,F=o.flux==null?1:o.flux;c.save();c.globalCompositeOperation='screen';for(const [L,a,z] of [[dev,0,.24],[dos,.24,1]])for(let i=0;i<9;i++){const k=(u*1.150-i*.016-a)/(z-a);if(k<0||k>1)continue;const p=bz(L,k);LB.da.glow(c,p[0],p[1],15-i,'236,242,255',(.85-i*.09)*F)}c.restore()}}
  if(o.mn){/* la main sur le coeur : le Serment */const w=V(12,-26);MN.repos(c,w[0],w[1]+b*.3,Math.PI+.3,.8,1,{v:.66,pl:-.25});canon(c,Ep,[w[0]+2,w[1]+1+b*.3],.52)}else if(B2){if(o.us>0){BR7.nu(c,Sp,Ep,B2.W,BR7.PR,.5,t);B2.nu=1}else{BR7.canon(c,Ep,B2.W,BR7.PR,.5);BR7.cubitiere(c,Sp,Ep,B2.W,BR7.PR,.5)}o.arme.main2(c,B2)}else{const us=o.us>0;if(us)BR7.nu(c,Sp,Ep,Fp.W,BR7.PR,.5,t);else{BR7.canon(c,Ep,Fp.W,BR7.PR,.5);BR7.cubitiere(c,Sp,Ep,Fp.W,BR7.PR,.5)}c.save();c.translate(Hp[0],Hp[1]);c.rotate(Fp.a);BR7.poing(c,BR7.PR*.86,true,.68,0,()=>{},Fp.a,us);c.restore();if(!us)BR7.manchette(c,Ep,Fp.W,BR7.PR,.5)}
  c.restore();const M=p=>[x+p[0]*E1,y+p[1]*E1];return{lan:[x+(Hl[0]-9)*E1,y+(Hl[1]+40)*E1],lt,att:[M(Hl),M([Sl[0]-2,Sl[1]-12]),M([N[0]+8*Math.cos(ra)+44*Math.sin(ra),N[1]-52*Math.cos(ra)]),M([Sp[0]+3,Sp[1]-22]),M(Hp),M(Ep),M(El)]}}
function init(){Q.t=tete(0);Q.tj=tete(1);Q.buste=buste();Q.cein=ceinture();Q.ep=epaule(0);Q.el=epaule(1);Q.bp=botte(0);Q.bl=botte(1);Q.pdp={};Q.pdl={};Q.tbp=tibia(0);Q.tbl=tibia(1)}
return{filP,chev,genou,Q,init,premier,visage,os,canon,tete}})();
const S7=(()=>{if(SANS_.includes('S7'))return{};const {T,TAU,cl,lp,rn,lg,poly,piece,galon}=K6,
 {TISSU}=K7,
 W=960,
 H=540,
 AI=170,
 F={};
const plein=(f,k)=>calque_(W+2*AI,H,c=>{c.translate(AI,0);f(c)},{jet:true,k:Math.min(LB.dpr,k||1.600)}),
 met=(c,L,dx,dy)=>c.drawImage(vu_(L),-AI+(dx||0),dy||0,W+2*AI,H);
const LU=[785,214],
 CX=785;
const NAC=['#26305f','#4c5890','#8791bd','#c0c1d6','#e9e0de','#fff8ec'];
const HN=40,
 nue=C7C.nue(HN,LU,NAC,calque_);
const CO=[[-40,376,.62,'VI',1],[262,358,.5,'I',1],[348,342,.4,'II',0],[568,338,.42,'III',1],[892,344,.44,'V',0],[455,340,.4,'IV',0]];
const arc=(x,w,yb,yn,ys)=>new Path2D(`M${x-w} ${yb}L${x-w} ${yn}Q${x-w} ${lp(yn,ys,.62)} ${x} ${ys}Q${x+w} ${lp(yn,ys,.62)} ${x+w} ${yn}L${x+w} ${yb}Z`);
const PROF=y=>{const u=y/214;return u<.1?38+u*120:u<.62?lp(50,74,(u-.1)/.52)+6*Math.sin((u-.1)/.52*Math.PI)*-.6:74+44*Math.pow((u-.62)/.38,1.700)};
const sonne=C7C.sonne(F,PROF,T,TAU,lg,vu_);
function toile(c,t,o){const w=66,h=107;c.save();c.beginPath();c.rect(-w,-h,2*w,2*h);c.clip();c.drawImage(vu_(F.toile),-w,-h,2*w,2*h);c.translate(17,146);PR.premier(c,0,0,t,{s:.94,cr:'nuit',j:1,sansC:1,vent:.15,h:[-14,-108],lev:.35,a:.06,mn:1,...o});c.restore();c.save();c.beginPath();c.rect(-w,-h,2*w,2*h);c.clip();c.drawImage(vu_(F.vernis),-w,-h,2*w,2*h);c.restore()}
const CADRES={};
const cadre=C7C.cadre_2(CADRES,T,cl,toile_,vu_);
const oriflamme=(c,x,y,w,h,t,ph,v)=>{const vt=SL.vent||[0,0],ra=VIF.rafale(t/.8-ph*.5);t+=vt[1]*7;const X=(u,s)=>x+s*w/2*(1-.18*vt[0]*u)+Math.sin(t*1.250+ph-u*3.400)*(12+10*vt[0]+5*ra)*u*u+u*u*(16-62*vt[0]+20*ra),Y=u=>y+h*u,BAS=1+24/h,N=26,
    onde=u=>Math.cos(t*1.250+ph-u*3.400)*Math.min(1,u),pd=u=>.12*Math.sin(t*1.250+ph-u*3.400)*Math.min(1,u),
    bord=(f,a,b)=>{const P=[];for(let i=0;i<=N;i++){const u=a+(b-a)*i/N;P.push([X(u,f(u)),Y(u)])}return P},
    pan=(f,g,col)=>poly(c,bord(f,0,BAS).concat(bord(g,0,BAS).reverse()),col),
    ton=(r,k)=>lg(c,0,y,0,Y(BAS),Array.from({length:9},(_,i)=>[i/8,T(r,k+onde(BAS*i/8)*.16)])),
    DE=[[1,10],[.5,5],[0,16],[-.5,5],[-1,22]],PL_=[[-.62,-.2,.13],[.2,.52,.1]];
  c.save();c.beginPath();const S=bord(()=>1,0,1+DE[0][1]/h).concat(DE.slice(1,4).map(([s,d])=>[X(1+d/h,s),Y(1+d/h)]),bord(()=>-1,0,1+DE[4][1]/h).reverse());S.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.clip();
  pan(()=>-1.1,()=>1.1,ton('ivoire',v));pan(()=>-1.1,()=>-.5,ton('ivoire',v-.16));
  /* deux plis souples, qui vont jusqu'aux pointes */for(const [a,b,o] of PL_)pan(u=>a+pd(u),u=>b+pd(u)-.1*u,`rgba(40,40,84,${o})`);
  pan(()=>.86,()=>1.1,ton('nuit',.46));pan(()=>-1.1,()=>-.86,ton('nuit',.34));c.restore();
  /* l'emblème tissé dedans : il suit la même onde que l'étoffe */
  {const k=w/22;LB.tisse(c,TISSU,(a,b)=>{const u=.42+b*k/h,s=a*k*2/w,d=pd(u);let l=onde(u)*.3;for(const [p,q,o] of PL_)if(s>p+d&&s<q+d-.1*u)l-=o*1.3;return[X(u,s),Y(u),l]},{...TISSU,w:1.3*k})}galon(c,[[x-w*.66,y],[x+w*.66,y]],4,.5,'fer')};
const fond=C7C.fond_2(AI,CO,CX,D6,F,HN,K7,TAU,met,vu_);
function avant(c,t){const r=rn(51);for(let i=0;i<44;i++){const x=-AI+((r()*1300+t*(5+r()*9))%1300),y=((r()*H-t*(2+r()*5))%H+H)%H,z=.7+r()*1.700,s=.5+.5*Math.sin(t*(1+r())+i),q=Math.max(0,1-Math.abs(x-CX)/520);c.fillStyle=`rgba(255,248,232,${(.12+.6*q)*s})`;c.fillRect(x+Math.sin(t*.6+i)*9,y,z,z)}
  D6.brume(c,500,34,.1,t*9,'210,215,240',5)}
function init(){}
return{nue,HN,CO,init,fond,avant,sonne,cadre,toile,plein,met,oriflamme,F,LU,arc,CO}})();
const UM_DH=-48;
const NB=K6.R.nuit;
const UM=(()=>{if(SANS_.includes('UM'))return{};const {T,piece,cale,pose,seg,griffe,coude,chaine,lueur,cligne,tic,TAU,cl,ez,lp,rn,poly,ligne,etoffe}=K6;
const ruban=(c,P,w,o)=>K6.ruban(c,P,w,{...o,coussins:1}),
 tent=(c,x,y,a,l,w,o)=>ruban(c,K6.chaineT(x,y,a,l,o),w,o);
const Q={},
 X0=785,
 Y0=468;
K6.R.nuit=['#030207','#0a0814','#171428','#2d2947','#565279','#a3a2cb','#f6f6ff'];
K6.R.toile=['#25232e','#4b4854','#77747f','#a6a4aa','#d3d1d2','#f1f0ee','#ffffff'];
const LUM=['255,140,60','79,224,204','185,207,90','159,210,240','201,206,211','187,139,255'];
const lis=(A,i,u)=>{const g=k=>A[Math.max(0,Math.min(A.length-1,k))],a=g(i-1),b=g(i),d=g(i+1),e=g(i+2);return .5*(2*b+(d-a)*u+(2*a-5*b+4*d-e)*u*u+(3*b-a-3*d+e)*u*u*u)};
const cont=C7C.cont(lis);
const tr=L=>'M'+L.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L')+'Z';
const ferme=P=>{const n=P.length,L=[];for(let i=0;i<n;i++)for(let k=0;k<7;k++){const u=k/7,g=j=>P[(i+j+n)%n],f=q=>.5*(2*g(0)[q]+(g(1)[q]-g(-1)[q])*u+(2*g(-1)[q]-5*g(0)[q]+4*g(1)[q]-g(2)[q])*u*u+(3*g(0)[q]-g(-1)[q]-3*g(1)[q]+g(2)[q])*u*u*u);L.push([f(0),f(1)])}return L};
const fus=C7C.fus(T,lp);
const ride=(c,x,y,a,l,k,v)=>{const u=Math.cos(a)*l,w=Math.sin(a)*l,P=[[x-u,y-w],[x-w/l*k,y+u/l*k],[x+u,y+w]];ligne(c,P,T('nuit',.03,.62),1.3);ligne(c,P.map(p=>[p[0]+.9,p[1]+1.3]),T('nuit',v+.3,.4),.7)};
const pores=(c,r,n,x,y,w,h)=>{for(let i=0;i<n;i++){const X=x+r()*w,Y=y+r()*h,z=.5+r()*.8;c.fillStyle=T('nuit',.02,.7);c.beginPath();c.arc(X,Y,z,0,TAU);c.fill();c.fillStyle=T('nuit',.66,.32);c.fillRect(X-.3,Y+z,.9,.5)}};
const perle=(c,x,y,z,s)=>{c.fillStyle=T('nuit',.04);c.beginPath();c.ellipse(x+.7,y+1,z*1.25,z,0,0,TAU);c.fill();c.fillStyle=T('nuit',.38);c.beginPath();c.ellipse(x,y,z,z*.82,0,0,TAU);c.fill();c.fillStyle=T('nuit',.78,.8);c.beginPath();c.ellipse(x+s*z*.35,y-z*.25,z*.34,z*.26,0,0,TAU);c.fill()};
const veine=(c,r,x,y,a,n,l)=>{const L=[[x,y]];for(let k=0;k<n;k++){a+=(r()-.5)*.95;x+=Math.cos(a)*l;y+=Math.sin(a)*l;L.push([x,y]);if(k===1||k===3){const b=a+(r()<.5?-.8:.8);ligne(c,[[x,y],[x+Math.cos(b)*l*.7,y+Math.sin(b)*l*.7],[x+Math.cos(b+.3)*l*1.3,y+Math.sin(b+.3)*l*1.3]],'rgba(150,128,222,.26)',.7)}}ligne(c,L,'rgba(14,9,32,.5)',2.3);ligne(c,L,'rgba(156,134,228,.25)',.9)};
const entaille=(c,x,y,z,v)=>{const P=[[x,y],[x+z*.6,y+z*.5],[x+z,y+z*1.5]];ligne(c,P,T('nuit',.02,.85),1.6);ligne(c,P.map(p=>[p[0]+1.1,p[1]]),T('nuit',v+.36,.6),.7)};
const avale=C7C.avale(T,TAU,fus,lp,poly);
const corne=C7C.corne(T,cont,entaille,ligne,piece,poly,tr);
const jour=(c,a,d,v)=>{/* jour.mat : la pièce est cuite sans son fil de lumière */if(jour.mat)return;const w=c.canvas.width,h=c.canvas.height,m=toile_(),k=c.getTransform().a;m.width=w;m.height=h;const x=m.getContext('2d');x.drawImage(vu_(c.canvas),0,0);x.globalCompositeOperation='source-in';x.fillStyle='#dfe3f2';x.fillRect(0,0,w,h);x.globalCompositeOperation='destination-out';v?x.drawImage(vu_(c.canvas),0,-v*(d||2)*k):x.drawImage(vu_(c.canvas),-(d||2)*k,(d||2)*.25*k);c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=a;c.drawImage(vu_(m),0,0);c.restore()};
const TORS=[[[2,60],[-2,-20],[2,-110],[2,-205],[-4,-286],[-10,-318]],[128,78,62,104,116,86]];
const torse=C7C.torse(TORS,avale,cale,cont,corne,entaille,fus,jour,perle,piece,pores,ride,rn,tr,veine);
const bras=C7C.bras_3(T,cale,cont,corne,entaille,fus,jour,ligne,piece,pores,ride,rn,tr,veine);
const TETE=ferme([[-20,72],[-46,44],[-57,2],[-50,-44],[-22,-82],[24,-97],[76,-84],[112,-48],[118,-14],[84,4],[56,30],[30,62],[4,80]]);
const tete=C7C.tete_2(T,TAU,TETE,avale,cale,entaille,fus,jour,perle,piece,pores,ride,rn,tr,veine);
const cour=C7C.cour(cale,corne,jour,piece);
const mainU=C7C.mainU(T,TAU,coude,ferme,griffe,ligne,lp,piece,seg,tr);
const os=(c,L,A,Z,l)=>pose(c,L,A[0],A[1],Math.atan2(Z[1]-A[1],Z[0]-A[0]),Math.hypot(Z[0]-A[0],Z[1]-A[1])/l,1);
const HO=52,
 oP=u=>Math.pow(Math.max(0,Math.sin(Math.PI*u)),.78),
 oX=(s,u,w,e)=>2-4*u+s*(w*oP(u)*(s<0?1.04:.94)+e*(.1+.9*oP(u))+.7*Math.sin(u*11+s*2)*oP(u)),
 oY=(u,e)=>-HO-e+u*2*(HO+e);
const oBord=(s,w,e,n)=>{const L=[];for(let i=0;i<=n;i++)L.push([oX(s,i/n,w,e),oY(i/n,e*.4)]);return L};
const globeO=()=>cale(104,104,52,52,c=>LB.oeil.globe(c,0,0,40,{tons:['#a99bc9','#6d5b98','#33265a','#0d081c'],r:25,veines:17,fourche:1,veine:'rgba(58,16,78,.62)'}),4),
 irisO=()=>cale(64,64,32,32,c=>{LB.oeil.iris(c,0,0,25,T,{trou:.6,n:74});LB.oeil.eclipse(c,0,0,14.5,T)},4.5);
const crocs=C7C.crocs(T),
 croc=(c,x,y,s,l,q,v)=>crocs(c,[[x,y,s,l,q,0]],v);
const trouO=(w,N)=>{const trou=new Path2D();oBord(-1,w,0,N).forEach((p,i)=>i?trou.lineTo(...p):trou.moveTo(...p));oBord(1,w,0,N).reverse().forEach(p=>trou.lineTo(...p));trou.closePath();return trou};
const paupieres=C7C.paupieres(HO,T,croc,ligne,lp,oBord,oP,oX,oY,poly,trouO);
const PO_={k:null,e:null},
 posePaup=(c,ou)=>{const q=Math.round(ou*50)/50,z=Math.min(LB.dpr||1,2)*1.7,k=q+'/'+z+'/'+LB.mem.gen,e=PO_.e||(PO_.e=toile_());if(PO_.k!==k||!e.width){e.width=Math.ceil(116*z);e.height=Math.ceil(144*z);const g=e.getContext('2d');g.setTransform(z,0,0,z,58*z,72*z);paupieres(g,q);PO_.k=k}c.drawImage(vu_(e),-58,-72,116,144)};
const eclipse=C7C.eclipse(Q,TAU,pose,posePaup,trouO);
const petit=C7C.petit(Q,T,TAU,ligne,pose);
const YT=[[-92,-250,1.25,.5],[-70,-288,1,.2],[-66,-222,.8,.6],[56,-302,1,-.2],[92,-264,1.3,-.5],[52,-236,.8,-.5],[-62,-118,.8,1],[60,-104,.85,-1],[22,-330,.95,-.1]],
 YH=[[52,-46,1,.35],[80,-34,.75,.45],[44,-14,.8,.3],[16,-64,.8,.1]];
const ouv=(s,i)=>cl((s.roi-.5)*5-.22*i)*(1-.96*s.son)*cligne(s.t,4.3+i*.37,i*1.3);
const ventre=C7C.ventre(LUM,T,TAU,crocs,ligne,lp,lueur,poly,rn);
function contact(c,s){const k=ez(cl(s.corps*1.5-.4)),{O}=LIB(s),[px,py,rx,ry]=PUITS;if(k<.02)return;const tache=(x,y,a,b,al)=>{c.save();c.translate(x,y);c.scale(1,b/a);const g=c.createRadialGradient(0,0,a*.2,0,0,a);g.addColorStop(0,`rgba(3,2,10,${al*k})`);g.addColorStop(.55,`rgba(3,2,10,${al*.55*k})`);g.addColorStop(1,'rgba(3,2,10,0)');c.fillStyle=g;c.fillRect(-a,-a,2*a,2*a);c.restore()};
  tache(O[0]+20,O[1]-388,190,74,.62);tache(px-20,py+4,rx*1.3,ry*2.1,.42);tache(px-rx*.8,py+16,120,26,.4);tache(px+rx*.86,py+14,110,24,.36);
  c.save();c.beginPath();c.ellipse(px,py,rx,ry,0,0,TAU);c.clip();const g=c.createLinearGradient(0,py-ry,0,py+ry);g.addColorStop(0,'rgba(3,2,8,.55)');g.addColorStop(1,'rgba(3,2,8,.95)');c.globalAlpha*=k;c.fillStyle=g;c.fillRect(px-rx,py-ry,2*rx,2*ry);c.restore()}
const etat=C7C.etat(cl,ez,tic);
const LIB=(s)=>{const {t,son,faim,corps,roi,cri}=s,b=Math.sin(t*1.05),b2=Math.sin(t*1.05-.7),dy=(1-corps)*550+b*5.5+(s.oy||0)+son*20-roi*30-(s.mont||0)*120,vb=(son+cri*.7)*Math.sin(t*31)*1.6,px=son*24-faim*10*(1-roi);
  const O=[X0+px*.5+vb-roi*14+(s.ox||0),Y0+dy],tx=O[0]+lp(-150,-104,roi)+son*66-faim*26*(1-roi)+Math.sin(t*.55)*9+(s.tx||0),ty=O[1]+lp(-266,-318,roi)+son*26+faim*14*(1-2*roi)+b2*7+(s.ty||0);return{b,b2,dy,O,T:[tx,ty],ta:(s.ta||0)+.07*Math.sin(t*.55-.5)-.06*faim+.34*son+.05*roi}};
const paume=s=>{const r=s.roi,b2=Math.sin(s.t*1.05-.7),P=s.prise?[546,26]:[404+44*(1-s.mar)+34*s.son+46*r,(140+UM_DH)-60*(1-s.mar)-30*s.son+b2*3-64*r];return[P,s.prise?[580,36]:[P[0]+lp(34,24,r),P[1]+lp(-22,34,r)]]};
const doigts=s=>s._tips||doigts_(s).map((d,i)=>[d[0]+(s.mx||0)+(s.ouv||0)*(i-2)*17,d[1]+(s.my||0)-(s.dj?s.dj[i]||0:0)-(s.ouv||0)*(14+7*Math.abs(i-2))]),
 doigts_=C7C.doigts(UM_DH,lp,paume,tic);
const premier=C7C.premier(K6,T,TAU,cl,cont,coude,doigts,etoffe,ligne,lp,lueur,piece,tr);
const fils=C7C.fils(T,TAU,cl,doigts,ez,ligne,lp,lueur);
const PUITS=[X0,462,214,32];
function clipP(c){c.beginPath();c.rect(-400,-300,1800,PUITS[1]+300);c.ellipse(PUITS[0],PUITS[1],PUITS[2],PUITS[3],0,0,Math.PI);c.clip()}
const rot=C7C.rot(T,cale,ferme,ligne,piece,pores,ride,rn,tr);
const GA={};
function gaine(c,E,a,b,wa,we,wb,l,v,po){let d=b-a;while(d>Math.PI)d-=TAU;while(d<-Math.PI)d+=TAU;const q=Math.round(d/.09),dq=q*.09,k=[q,wa,we,wb,l,v,po].join();if(!GA[k]){const R=l+we+34;GA[k]=cale(R*2,R*2,R,R,x=>{const u=[Math.cos(dq),Math.sin(dq)],sg=dq>=0?-1:1,m=dq/2,no=[-Math.sin(m)*sg,Math.cos(m)*sg],f=Math.min(1,Math.abs(dq)/1.4),pt=(t,h)=>{const e=t<0?[1,0]:u,z=Math.max(0,1-Math.abs(t))*f*5,n=t<0?[-Math.sin(m*(1+t)),Math.cos(m*(1+t))]:[-Math.sin(m+m*t),Math.cos(m+m*t)];const W=t<0?lp(we,wa,-t):lp(we,wb,t);return[e[0]*l*t+n[0]*W*h+no[0]*z,e[1]*l*t+n[1]*W*h+no[1]*z]};
 if(po&&f>.3)corne(x,no[0]*we*.55,no[1]*we*.55,Math.atan2(no[1],no[0])-.35*sg,we*(.75+.55*f),we*.42,.18*sg,v+.05);
 piece(x,tr(cont([pt(-1,0),pt(-.45,0),pt(0,0),pt(.45,0),pt(1,0)],[wa*.92,lp(wa,we,.6),we,lp(wb,we,.6),wb*.92])),v,{r:'nuit',t:.22,w:we*.24,n:6,e:1.6,sur(){/* les muscles passent d'un os à l'autre */for(const [h,w_,t0,t1,z] of [[-.62*-sg,.3,-1,.75,.12],[.05,.26,-.8,1,.04],[.55*-sg,.2,-.6,.9,-.03]]){const L=[t0,(t0+t1)/2,t1].map(t=>pt(t,h));fus(x,L[0],L[1],we*w_,v+z);fus(x,L[1],L[2],we*w_*.95,v+z)}
  for(let i=-2;i<=2;i++){const A=pt(i*.2,-sg*-.98),Z=pt(i*.13,-sg*-.25);ligne(x,[A,[(A[0]+Z[0])/2+i*.8,(A[1]+Z[1])/2],Z],T('nuit',.02,.8),1.7);ligne(x,[[A[0]+1.4,A[1]+.6],[Z[0]+1.2,Z[1]+.6]],T('nuit',v+.3,.4),.8)}
  for(let i=0;i<3;i++){const A=pt(-.7+i*.55,-.8),Z=pt(-.5+i*.55,.75);ligne(x,[A,[(A[0]+Z[0])/2+4,(A[1]+Z[1])/2],Z],T('nuit',.05,.4),1.1)}pores(x,rn(17+q*q),16,-l*.7,-we*.8,l*1.4,we*1.6)}});jour(x,.5,1.8);/* les deux bouts se fondent dans l'os : pas de bord */x.globalCompositeOperation='destination-out';for(const [e,W] of [[[-1,0],wa],[u,wb]]){const r=l*.62+W,X=e[0]*(l+W*.9),Y=e[1]*(l+W*.9),g=x.createRadialGradient(X,Y,r*.52,X,Y,r*1.02);g.addColorStop(0,'#000');g.addColorStop(.5,'rgba(0,0,0,.6)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(-R,-R,R*2,R*2)}x.globalCompositeOperation='source-over'},2.2)}pose(c,GA[k],E[0],E[1],a)}
const rotule=(c,S,E,W)=>gaine(c,E,Math.atan2(E[1]-S[1],E[0]-S[0]),Math.atan2(W[1]-E[1],W[0]-E[0]),15,21,17,34,S[0]>X0?.24:.33,1);
const epau=C7C.epau(cale,ferme,fus,piece,pores,ride,rn,tr);
const portee=(S,W,l)=>{const d=Math.hypot(W[0]-S[0],W[1]-S[1]),k=Math.min(1,l*.992/d);return[lp(W[0],S[0],k),lp(W[1],S[1],k)]};
function bras2(c,S,W,a,b,pl,L1,L2,l1,l2){S=portee(S,W,a+b);const E=coude(S,W,a,b,pl);os(c,L1,S,E,l1);os(c,L2,E,W,l2);rotule(c,S,E,W,pl);return E}
function draw(c,s){const {t,son,faim}=s,L=LIB(s),{O,b,b2}=L,H=L.T,vib=son*Math.sin(t*37)*2;c.save();clipP(c);
  /* ce qui reste au fond : de longs bras mous derrière le dos */for(let i=0;i<6;i++){const q=[-142,-96,-50,60,112,148][i],h=[230,330,250,300,350,220][i]*s.corps;if(h>8)tent(c,X0+q,Y0+22,-1.571+q*.0042+.06*Math.sin(t*.6+i),h,15,{t,n:24,amp:.5,vit:.9,ph:i*1.7,k:3.4,curl:(q<0?-1:1)*(1.5+.4*Math.sin(t*.5+i)),pw:2.4,r:'nuit',v:.2,suc:q<0?-1:1,eff:.8})}
  /* bras droit du haut : pris dans la chaîne des cloches */s.tronc=Q.dt;s.clip=clipP;s.brasD=()=>{const S=[O[0]+92,O[1]-226],W=[lp(X0+190,968-14*faim+vib,s.corps)+(s.nx||0),lp(640,128+b*3+10*son,s.corps)+(s.ny||0)],hq=0;let hx=W[0]+16-26*(s.fl||0),hy=W[1]-26+56*(s.fl||0);if(s.ch>0){const g=s.ch,z=ez(cl(g*1.4));W[0]=lp(W[0],1052,z);W[1]=lp(W[1],268-(s.mont||0)*60,z)+18*Math.exp(-g*2)*Math.sin(g*16);hx=W[0]+lp(16,-6,z);hy=W[1]+lp(-26,30,z)}if(s.ch>0){const g=s.ch,q=18*Math.sin(g*5)*Math.exp(-g*.8);chaine(c,[[W[0]+4,W[1]],[W[0]+20+q,W[1]+30],[W[0]+10+q*1.5,W[1]+62],[W[0]+8+q*2,W[1]+92]],9,7,.5);if(g<1.6)for(let i=0;i<9;i++){const r=rn(i+61),x=1040+(r()-.6)*520*g,y=60-(60+r()*220)*g+520*g*g;c.save();c.translate(x,y);c.rotate(r()*6+g*(r()-.5)*18);c.strokeStyle=T('fer',.05);c.lineWidth=5.500;c.beginPath();c.ellipse(0,0,9,5.500,0,0,TAU);c.stroke();c.strokeStyle=T('fer',.6);c.lineWidth=2.600;c.stroke();c.restore()}}else if(s.corps>.35){const C=[1110,-60],lx=lp(W[0],C[0],.5),lm=(1-son)*(10+5*Math.sin(t*1.1));chaine(c,[[W[0]+4,W[1]],[lp(W[0],C[0],.33),lp(W[1],C[1],.33)+lm],[lp(W[0],C[0],.66),lp(W[1],C[1],.66)+lm],C],9,17,.5)}
    const ti=[[-60,-46],[-28,-80],[8,-90],[44,-78],[70,-42]].map(([x,y],i)=>s.ch>0?[x,lp(y,-y*.95,ez(cl(s.ch*1.4)))]:[x,lp(y,-y*.95,s.fl||0)]).map(([x,y],i)=>[hx+x*(1-.2*son)+3*Math.sin(t*1.4+i),hy+y*(1-.28*son)+4*Math.sin(t*1.1-i*.8)]);{const a=s.brasDevant?[150,150]:[120,112];if(s.brasDevant){const Z=portee(S,W,a[0]+a[1]),E=coude(Z,W,a[0],a[1],1);/* son ombre sur le dos et la tête */c.save();c.translate(O[0],O[1]);if(Q.dt)c.clip(Q.dt);c.translate(-O[0],-O[1]);c.lineJoin=c.lineCap='round';for(const [w,al] of [[64,.22],[46,.3],[30,.34]]){c.strokeStyle=`rgba(2,1,8,${al})`;c.lineWidth=w;c.beginPath();c.moveTo(Z[0]+14,Z[1]+26);c.lineTo(E[0]+16,E[1]+30);c.lineTo(W[0]+14,W[1]+34);c.stroke()}c.restore();}const E_=bras2(c,S,W,a[0],a[1],1,s.brasDevant?Q.hautG:Q.hautD,s.brasDevant?Q.avG:Q.avD,150,150);if(s.brasDevant){{const Z=portee(S,W,a[0]+a[1]),an=Math.atan2(E_[1]-Z[1],E_[0]-Z[0]);/* l'épaule : le muscle monte du flanc, passe la jointure et serre le haut du bras */gaine(c,Z,-.95,an,50,35,22,66,.3,1)}/* la lune accroche la tranche */const L=(A,B,e)=>{const l=Math.hypot(B[0]-A[0],B[1]-A[1])||1;let nx=(B[1]-A[1])/l,ny=-(B[0]-A[0])/l;if(ny>0||(Math.abs(ny)<.2&&nx<0)){nx=-nx;ny=-ny}ligne(c,[.14,.34,.58,.84].map((v,i)=>[lp(A[0],B[0],v)+nx*(e-1.5*i),lp(A[1],B[1],v)+ny*(e-1.5*i)]),T('nuit',.8,.75),2.2)};L(portee(S,W,a[0]+a[1]),E_,19);L(E_,W,16)}}s._d=ti;if(s.mainH)s.mainH(c,s,W,[hx,hy],ti);else mainU(c,W,[hx,hy],ti,{v:s.brasDevant?.34:.24,k:s.brasDevant?1.15:.98,plis:[-1,-1,1,1,1]});
    c.save();c.translate(W[0],W[1]);c.rotate(-1);const p=.35+.65*son;lueur(c,0,0,46,.7*p,'255,255,255');piece(c,'M-8 -17Q0 -20 8 -17L8 17Q0 20 -8 17Z',.5,{r:'fer',w:2,n:4});ligne(c,[[-3,-16],[-1,-6],[-4,3],[-1,15]],`rgba(255,255,255,${.55+.45*p})`,2.2);c.restore()};if(!s.brasDevant)s.brasD();
  /* bras marionnettiste */const D=doigts(s),[PM,WM]=paume(s);if(s.mar>0){const S=[O[0]-106,O[1]-266],R=[O[0]-150,O[1]-90],W=[lp(R[0],WM[0]+(s.mx||0)+(s.wx||0),s.mar),lp(R[1],WM[1]+(s.my||0)+(s.wy||0),s.mar)],P=[lp(R[0]-20,PM[0]+(s.mx||0),s.mar),lp(R[1]+30,PM[1]+(s.my||0),s.mar)];s._m=[W,P];s.gaine=(...a)=>gaine(c,...a);if(s.mainM)s.mainM(c,s,S,(W,a,b)=>bras2(c,S,W,a,b,1,Q.hautG,Q.avG,150,150));else{bras2(c,S,W,166,176,1,Q.hautG,Q.avG,150,150);mainU(c,W,P,D.map(d=>[lp(P[0],d[0],.35+.65*s.mar),lp(P[1]+30,d[1],s.mar)]),{v:.36,k:1.28,L:s.prise?34:50,min:1.5*Math.min(1,(1-s.mar)*4),plis:[1,1,1,-1,-1]})}}
  /* cou : trois vertèbres saillantes, la tête avance */{const A=[O[0]-2,O[1]-282],Z=[H[0]+34,H[1]+18],M=[lp(A[0],Z[0],.35)+6,Math.min(A[1],Z[1])-6];piece(c,tr(cont([[A[0]+14,A[1]+26],M,Z],[54,50,40])),.26,{r:'nuit',t:.2,w:7,n:6,e:2,sur(){fus(c,[A[0]+20,A[1]+6],[Z[0],Z[1]-14],12,.34);fus(c,[A[0]-14,A[1]+34],[Z[0]-4,Z[1]+16],10,.26)}})}
  c.save();c.translate(O[0],O[1]);c.rotate(.012*b-.02*faim+.05*son+(s.oa||0));c.save();c.scale(1+.028*b2,1+.012*b2);pose(c,Q.torse,0,0,0,1,1);c.restore();ventre(c,t,(.42+.1*b2+.5*faim+.3*s.roi*(1-faim)+.2*(s.gueule||0))*(1-.9*son)*cl(s.corps*3-2),0,s.gueule||0);{const y=Y0-O[1],g=c.createLinearGradient(0,y-96,0,y+30);g.addColorStop(0,'rgba(3,2,8,0)');g.addColorStop(1,'rgba(3,2,8,.92)');Q.dt=Q.dt||new Path2D(tr(cont(...TORS)));c.fillStyle=g;c.fill(Q.dt)}YT.forEach((q,i)=>petit(c,...q,ouv(s,i),t,i));/* ses plaies : sur le torse, sous la tête et la barbe */if(s.surTorse)s.surTorse(c);c.restore();
  c.restore();
  return{H,L}}
function tetes(c,s){const L=LIB(s),{t,son,faim}=s,H=L.T;c.save();clipP(c);c.translate(H[0],H[1]);c.rotate(L.ta);pose(c,Q.cour,0,0,.02*Math.sin(t*.8));
  for(let i=0;i<9;i++){const x=-34+i*9.5,l=[96,150,118,186,140,176,120,150,92][i]*(1+.05*Math.sin(t+i));if(i%2)tent(c,x,34+Math.sin(i)*8,1.62-.03*i+.05*Math.sin(t*.7+i)-L.ta*.7-(s.lag||0)*(.6+.09*i),l,11,{t,n:20,amp:.6+.3*son,vit:1.2+2*son,ph:i*1.3,curl:(i<4?1:-1)*(1.1+.5*Math.sin(t*.6+i*2)),pw:2.6,r:'nuit',v:.27,suc:i<4?1:-1})}
  for(let i=0;i<9;i+=2){const x=-32+i*9,l=[100,0,128,0,148,0,124,0,102][i];tent(c,x,34+[0,0,14,0,20,0,8,0,-12][i],1.66-.04*i+.06*Math.sin(t*.8+i)-L.ta*.7-(s.lag||0)*(.6+.09*i),l,10,{t,n:20,amp:.6+.3*son,vit:1.4+2*son,ph:i*1.1+.6,curl:(i<4?1:-1)*(1.2+.5*Math.sin(t*.7+i)),pw:2.4,r:'nuit',v:.38,suc:i<4?1:-1})}
  /* la mâchoire passe devant : les racines sortent de sous la chair */pose(c,Q.tete);
  YH.forEach((q,i)=>petit(c,...q,ouv(s,i+2),t,i+9));const ou=s.oe*(s.roi>.3?1:cligne(t,6.7,2))*(1-.94*son)*(.74+.26*Math.max(faim,s.roi));if(ou>.05){c.save();c.clip(Q.pt=Q.pt||new Path2D(tr(TETE)));lueur(c,-10,-14,96,.3*ou,'150,112,240');c.restore()}eclipse(c,-10,-16,ou*(s.oeil||1),s.vx==null?-.7+.5*Math.sin(t*.5):s.vx,s.vy==null?.55+.3*Math.sin(t*.37):s.vy,1+.22*faim,{t});if(s.surTete)s.surTete(c);c.restore()}
function agrippe(c,s){const L=LIB(s),{O}=L,t=s.t,h=(1-s.pat)*110,ta=s.son*6,A=[[[O[0]-84,O[1]-176],[560-ta,398],[544-ta,424],[[-62,32],[-42,44],[-12,51],[20,47],[44,34]],1,Q.basG,Q.avbG,.34,[-1,-1,-1,1,1]],[[O[0]+90,O[1]-172],[1006+ta,398],[1020+ta,422],[[-42,34],[-18,47],[14,51],[44,44],[64,32]],-1,Q.basD,Q.avbD,.26,[-1,-1,1,1,1]]];
  for(const [S,W,P,ti,pl,b1,b2,v,ps] of A){const g=[W[0],W[1]+h],p=[P[0],P[1]+h];c.save();clipP(c);{const E=bras2(c,S,g,146,150,pl,b1,b2,150,150);S.splice(0,2,...portee(S,g,296));const a=Math.atan2(E[1]-S[1],E[0]-S[0]);pose(c,pl>0?Q.epG:Q.epD,S[0]-(pl>0?-6:6),S[1],pl>0?a-Math.PI:a)}c.restore();for(const [w,y,q,al] of [[80,468,11,.2],[64,467,8,.32],[46,465,5,.5]]){c.fillStyle=`rgba(3,2,8,${al*s.pat})`;c.beginPath();c.ellipse(P[0]+3,y,w,q,0,0,TAU);c.fill()}c.save();if(s.pat<.98)clipP(c);{const [x,y]=g;piece(c,tr(ferme([[x-15,y+4],[x-12,y-10],[x,y-16],[x+12,y-10],[x+15,y+4],[x,y+14]])),v,{r:'nuit',w:3,n:5,t:.2,e:1.5})}(s.mainB||mainU)(c,g,p,ti.map(([x,y],i)=>[P[0]+x+1.5*Math.sin(t*1.1+i),P[1]+y+h-((pl>0?s.la:s.lb)?.[i]||0)*(34+5*Math.sin(t*2.3+i))-6*tic(t+(pl<0?2:0),6,i*.12,.5)*s.pat]),{v,k:1,plis:ps,L:36});c.restore();if(s.pat>.9){const z=pl>0?-1:1,w=[lp(g[0],p[0],.2),g[1]+2],bl=Math.sin(t*1.05+pl)*3;c.save();c.translate(...w);piece(c,'M-19 -7Q0 -3 19 -7L19 7Q0 11 -19 7Z',.42,{r:'fer',w:2,n:4});c.restore();chaine(c,[[w[0]+z*14,w[1]+4],[w[0]+z*22+bl,w[1]+20],[w[0]+z*18+bl,w[1]+44],[w[0]+z*40,467]],6,8,.42)}}
  if(s.corps>.75){const k=ez(cl((s.corps-.75)*4)),[px,py,rx,ry]=PUITS;for(const [w,ph,su,C] of [[15,0,1,[[-128,2],[-150,-20],[-186,-10],[-224,30],[-276,42],[-322,26],[-338,2]]],[14,2,-1,[[134,4],[152,-16],[184,-6],[212,32],[262,46],[304,34],[322,8]]],[11,4,1,[[-76,14],[-92,2],[-112,12],[-128,40],[-160,56],[-190,50],[-198,32]]]]){
    const N=30,m=C.length-1,L=[];for(let i=0;i<=N;i++){const u=i/N*k,q=Math.min(m-1,Math.floor(u*m)),f=u*m-q,o=u*u*u;L.push([px+lis(C.map(p=>p[0]),q,f)+o*7*Math.sin(t*.8+ph-u*3),py+lis(C.map(p=>p[1]),q,f)+o*9*Math.sin(t*1.1+ph-u*4)])}
    const P=L.map((p,i)=>{const a=L[Math.max(0,i-1)],b=L[Math.min(N,i+1)];return[p[0],p[1],Math.atan2(b[1]-a[1],b[0]-a[0])]});
    /* ombre au sol, seulement là où il touche la pierre */c.save();{const z=new Path2D();z.rect(-400,py-ry,1900,300);z.ellipse(px,py,rx,ry,0,0,TAU);c.clip(z,'evenodd')}c.strokeStyle='rgba(3,2,8,.42)';c.lineCap='round';c.lineWidth=w*1.5;c.beginPath();P.slice(9,27).forEach((p,i)=>i?c.lineTo(p[0]+2,p[1]+10):c.moveTo(p[0]+2,p[1]+10));c.stroke();c.restore();
    ruban(c,P,w,{t,r:'nuit',v:.3,suc:su,eff:.62});
    /* la racine se perd dans le noir du puits */const [bx,by]=P[0],g=c.createRadialGradient(bx,by,w*.9,bx,by,w*3);g.addColorStop(0,'rgba(3,2,8,1)');g.addColorStop(1,'rgba(3,2,8,0)');c.save();c.beginPath();c.ellipse(px,py,rx,ry,0,0,TAU);c.clip();c.fillStyle=g;c.fillRect(bx-50,by-50,100,100);c.restore()}}}
const fente=C7C.fente_3(LIB,TAU,cligne);
const init=C7C.init_3(Q,bras,cour,epau,globeO,irisO,rot,tete,torse);
return{petit,jour,fus,croc,avale,contact,fente,init,etat,draw,tetes,agrippe,premier,fils,doigts,paume,PUITS,LIB,corne,cont,tr,ferme,tent,X0}})();
const LI=(()=>{if(SANS_.includes('LI'))return{};const {T,piece,lueur,TAU,cl,ez,lp,rn,lg,poly,B,ligne}=K6,
 AI=170,
 Q={},
 BC=[UM.X0,70];
K6.R.blanc=['#0c0d15','#1c1e2a','#343745','#565a69','#838793','#b9bcc3','#f5f5f3'];
const fleche=(c,x,y,h,v,al)=>{const w=h*.11;c.fillStyle=T('blanc',v);poly(c,[[x-w,y],[x-w*.62,y-h*.7],[x-w*.95,y-h*.73],[x-w*.95,y-h*.78],[x-w*.7,y-h*.79],[x,y-h*1.08],[x+w*.7,y-h*.79],[x+w*.95,y-h*.78],[x+w*.95,y-h*.73],[x+w*.62,y-h*.7],[x+w,y]],T('blanc',v));poly(c,[[x-w,y],[x-w*.62,y-h*.7],[x-w*.95,y-h*.73],[x-w*.95,y-h*.78],[x-w*.7,y-h*.79],[x,y-h*1.08],[x-w*.2,y-h*.7],[x-w*.4,y]],T('blanc',v+.12));};
const fond=C7C.fond(AI,B,K6,T,TAU,UM,calque_,fleche,lg,ligne,poly,rn);
const cadre=C7C.cadre_3(AI,K4,K6,T,calque_,cl,ligne,piece,poly);
const cl0=C7C.cl0(K6,T,ligne,piece,rn);
const cloche=C7C.cloche_2(K6,Q,T,TAU,cl,ez,ligne,lueur);
function onde(c,cy){for(let i=0;i<4;i++){const u=(cy-2-i*.95)/1.7;if(u<=0||u>=1)continue;const r=60+u*1000;LB.matiere.eclaire(c,BC[0],BC[1]+60,260,.5*Math.exp(-u*7),0,[.9,.93,1]);LB.fx.onde(c,BC[0],BC[1],r,r*.62,u,15,['#aab4d8','#ffffff'],i*1.7)}}
function brume(c,t){for(let i=0;i<7;i++){const x=((i*217+t*(7+i))%1500)-270,y=392+(i%3)*14,g=c.createRadialGradient(0,0,0,0,0,150);g.addColorStop(0,'rgba(205,208,218,.16)');g.addColorStop(1,'rgba(205,208,218,0)');c.save();c.translate(x,y);c.scale(1.5,.2);c.fillStyle=g;c.fillRect(-150,-150,300,300);c.restore()}}
function grains(c,t,s){const r=rn(41);for(let i=0;i<46;i++){const x0=-150+r()*1250,y0=20+r()*400,u=(t*(.05+r()*.06)+r())%1,f=s.son?0:Math.min(1,u*u*(.55+.45*Math.max(s.faim,s.roi)))*s.corps,x=lp(x0+Math.sin(t*.5+i)*12,UM.X0-10,f),y=lp(y0,230,f);c.fillStyle=`rgba(255,255,255,${.6*Math.sin(Math.PI*u)})`;const z=r()<.8?1.4:2.4;c.fillRect(x,y,z,z)}}
const nuit=C7C.nuit(AI,TAU,cl,ez,rn);
/* une pierre qui flotte tourne avec sa lumière : taillée une fois, puis reposée */const CAIL7={},caillou=(c,x,y,z,a,v,i)=>{const e=z*1.4+1,k=i+'/'+z.toFixed(2);c.save();c.translate(x,y);c.rotate(a);c.drawImage(CAIL7[k]||(CAIL7[k]=calque_(2*e,2*e,g=>{g.translate(e,e);caillou0(g,0,0,z,0,v,i)},{k:1.5*LB.dpr})),-e,-e,2*e,2*e);c.restore()},caillou0=(c,x,y,z,a,v,i)=>{const r=rn(i*13+5),n=5+i%3,L=[];for(let k=0;k<n;k++){const b=k*TAU/n,q=z*(.72+r()*.5);L.push([Math.cos(b)*q,Math.sin(b)*q*.8])}c.save();c.translate(x,y);c.rotate(a);K6.eclat(c,L,[z*.1,-z*.12],v,{r:'blanc',ref:0,ct:.8});c.restore()};
const pierres=C7C.pierres(UM,caillou,cl,ez,rn);
function souffle(c,t,s){for(let i=0;i<10;i++){const u=(t*.16+i*.1)%1,x=UM.X0+Math.sin(i*2.4)*170+Math.sin(t*.7+i)*14,y=478-u*190,R=46+60*u,a=.13*Math.sin(Math.PI*u)*(.4+.6*s.corps);const g=c.createRadialGradient(x,y,2,x,y,R);g.addColorStop(0,`rgba(214,218,236,${a})`);g.addColorStop(1,'rgba(214,218,236,0)');c.fillStyle=g;c.fillRect(x-R,y-R,2*R,2*R)}}
return{BC,init(){Q.f=fond();Q.c=cadre();Q.cl=cl0()},fond(c){c.drawImage(vu_(Q.f),-AI,-140,960+2*AI,680)},cadre(c){c.drawImage(vu_(Q.c),-AI,-140,960+2*AI,680)},cloche,onde,brume,grains,nuit,pierres,souffle}})();
const SL=(()=>{if(SANS_.includes('SL'))return{};const {T,TAU,cl,lp,rn,lg,poly,chaine,lueur}=K6,
 AI=170,
 VX=785,
 HY=330,
 DC=1100,
 R0=820,
 EP=78,
 HS=300,
 Q={};
let VOY=0;
const SCEAU=.932,
 glisse=s=>VOY*(1-s/SCEAU);
const pj=(X,h,Z)=>{const s=DC/(DC-Z);return[VX+(X-VX)*s+glisse(s),HY+(132-h)*s,s]},
 pa=(a,r,h)=>pj(VX+Math.cos(a)*r,h,Math.sin(a)*r);
const DEG=Math.PI/180,
 AX=[-123.75,-101.25,-78.75,-56.25,-33.75,-18.5,18.5,37.5,60,82.5,105,127.5],
 AC=i=>(AX[i+6]-90)*DEG,
 PB=i=>AC(i+1)-AC(i),
 MUR=0;
const met=(c,L)=>c.drawImage(vu_(L),-AI,-140,960+2*AI,680);
let FERME=0;
const TROU=[785,453,39,11],
 EL=(a,k,d)=>{const [px,py,rx,ry]=UM.PUITS;const y=py+Math.sin(a)*ry*k;return[px+Math.cos(a)*rx*k+glisse((y-HY)/132),y+(d||0)]};
const collier=C7C.collier(T,TAU,TROU,lg);
const fond_trou=C7C.fond_trou(TAU,TROU,doigts);
function doigts(c,t,tir,lum,A){const [x,y,rx,ry]=TROU;A.forEach((a,i)=>{const X=x+Math.cos(a)*(rx-5),Y=y+Math.sin(a)*(ry-2)+3,l=(13+((i*7)%4)*4+(24+((i*5)%3)*9)*tir)*(1-.5*lum*(1-tir))*(.85+.15*Math.sin(t*1.1+i*2));
  K6.ruban(c,K6.chaineT(X,Y,-1.57+.75*Math.cos(a)+.2*Math.sin(t*.9+i),l,{t,n:10,amp:.5,vit:1.5,ph:i*1.7,curl:.9*(Math.cos(a)<0?-1:1)}),4.4+2.4*tir,{r:'nuit',v:.05,pointe:.1,bord:0,om:0})})}
const devantTrou=C7C.devantTrou(TAU,TROU,collier,doigts,lg);
function filets(c,t,lum,coup,loin){const f=(1-.8*lum)*(1+.8*(coup||0));for(let i=0;i<13;i++){const a=i*TAU/13+.3;if(loin&&Math.sin(a)>-.1)continue;const k=[.955,.51,.97][i%3],[X,Y]=EL(a,k,2),l=(13+((i*7)%5)*6)*f*(.6+.4*Math.sin(t*.9+i*2));if(l>2)K6.ruban(c,K6.chaineT(X,Y,-1.57+.35*Math.sin(t*.7+i),l,{t,n:9,amp:.6,vit:1.3,ph:i*1.3,curl:.7*(i%2?1:-1)}),2.6,{r:'nuit',v:.05,pointe:.1,bord:0,om:0})}}
const tour=t=>(((t*2.7+1.571)/TAU-.72)%1+1)%1;
const NAM=AC(MUR)+PB(MUR)/2,
 NO=[Math.cos(NAM),Math.sin(NAM)],
 NT=[-Math.sin(NAM),Math.cos(NAM)],
 ND=52,
 nw=(x,d)=>[VX+NO[0]*(R0+EP+d)+NT[0]*x,NO[1]*(R0+EP+d)+NT[1]*x],
 npt=(x,h,d)=>{const p=nw(x,d);return pj(p[0],h,p[1])};
const P7X=-19,
 P7H=374,
 P7Z=.58;
let OM=null;
const MB=[-150,150,-200,180];
function surMur(c,f){const m=c.getTransform(),z=Math.hypot(m.a,m.b),k=Math.min(4,Math.max(1,z*P7Z*.62)),W=Math.ceil((MB[1]-MB[0])*k),H=Math.ceil((MB[3]-MB[2])*k);OM=OM||toile_();if(OM.width!==W||OM.height!==H){OM.width=W;OM.height=H}
  const x=OM.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);x.setTransform(k,0,0,k,-MB[0]*k,-MB[2]*k);x.save();f(x);x.restore();
  const n=50,b=(MB[1]-MB[0])/n;for(let i=0;i<n;i++){const u0=MB[0]+i*b,u1=u0+b,um=(u0+u1)/2,a=npt(P7X+u0*P7Z,0,ND-5),e=npt(P7X+u1*P7Z,0,ND-5),t=npt(P7X+um*P7Z,P7H-MB[2]*P7Z,ND-5),d=npt(P7X+um*P7Z,P7H-MB[3]*P7Z,ND-5),re=i<n-1?.5/z:0,sw=b*k;c.drawImage(vu_(OM),i*sw,0,Math.min(W-i*sw,sw*(1+re/(e[0]-a[0]))),H,a[0],t[1],e[0]-a[0]+re,d[1]-t[1])}}
const EC=[VX+NO[0]*(R0+34),NO[1]*(R0+34)];
const TF=[-.8,.6],
 TS=[.6,.8],
 TK=1.3,
 tp=(a,b,h)=>pj(EC[0]+(TF[0]*a+TS[0]*b)*TK,h,EC[1]+(TF[1]*a+TS[1]*b)*TK);
function plans(c){c.drawImage(vu_(SL.C),-AI,-140,1300,680)}
const EC_=()=>DC/(DC-EC[1]);
function accoudoir(c){const q=(a,b,h)=>tp(a,b,h),L=[q(-30,56,28),q(-30,56,126),q(-32,59,126),q(-32,59,134),q(-32,41,134),q(36,41,134),q(36,59,126),q(30,56,126),q(30,44,126),q(30,44,28),q(30,56,28)],b=q(33,50,139);c.save();c.beginPath();/* face, bout avant, tablette */for(const P of [[q(-30,56,28),q(-30,56,126),q(30,56,126),q(30,56,28)],[q(30,56,28),q(30,56,126),q(30,44,126),q(30,44,28)],[q(-32,59,126),q(-32,59,134),q(-32,41,134),q(36,41,134),q(36,41,126),q(36,59,126)]]){let s=0;P.forEach((p,i)=>{const n=P[(i+1)%P.length];s+=p[0]*n[1]-n[0]*p[1]});if(s<0)P.reverse();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath()}c.moveTo(b[0]+8.4*b[2],b[1]);c.arc(b[0],b[1],8.4*b[2],0,TAU);c.clip();if(SL.C)c.drawImage(vu_(SL.C),-AI+glisse(EC_()),-140,1300,680);c.restore()}
const BC=[VX,-6];
const cloche=C7C.cloche_4(S7,VX,chaine,lueur,vu_);
const rogne=e=>{const W=e.width,H=e.height,k=W/480,D=e.getContext('2d').getImageData(0,0,W,H).data;let a=W,b=0,h=H,l=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(D[(y*W+x)*4+3]){if(x<a)a=x;if(x>b)b=x;if(y<h)h=y;l=y}const n=toile_();n.width=b-a+1;n.height=l-h+1;n.getContext('2d').drawImage(vu_(e),-a,-h);n.z=[a/k,h/k,n.width/k,n.height/k];LB.mem.zero(e);return n};
const RAIS=[[452,330,46,112,.2,0],[492,424,20,56,.16,1.3],[404,238,16,48,.12,2.1]],
 lame=C7C.lame_2(calque_,poly);
function rais(c,t,s){c.save();c.globalCompositeOperation='screen';RAIS.forEach((q,i)=>{c.globalAlpha=(.82+.18*Math.sin(t*.45+q[5]))*(1-.4*VIF.voile(t))*(1-.45*(s.roi||0));{const e=Q.r[i],z=e.z;c.drawImage(vu_(e),110+z[0],-150+z[1],z[2],z[3])}});c.restore();
  const r=rn(19);for(let i=0;i<40;i++){const u=((r()+t*(.012+r()*.02))%1),z=r()*2-1,x=lp(452,330,u)+z*lp(40,100,u)+8*Math.sin(t*.5+i),y=-20+u*480;c.fillStyle=`rgba(255,250,236,${(.2+.6*r())*Math.sin(Math.PI*u)*(.5+.5*Math.sin(t*(.8+r())+i))})`;const q=.8+r()*1.6;c.fillRect(x,y,q,q)}}
function voiles(c,t){for(const [i,h,ph,v] of [[-5,150,0,.5],[-4,126,1.7,.54],[-3,112,3.1,.58]]){const z=pa(AC(i),R0-60,HS+190),s=z[2];S7.oriflamme(c,z[0],z[1],34*s*1.15,h*s*1.5,t*.8+ph,ph,v)}}
function gorge(c,t,s){const [px,py,rx,ry]=UM.PUITS;c.save();c.beginPath();c.ellipse(px,py,rx,ry,0,0,TAU);c.clip();const g=c.createRadialGradient(px,py+26,8,px,py+26,rx);g.addColorStop(0,`rgba(132,104,220,${.3+.12*Math.sin(t*1.2)})`);g.addColorStop(1,'rgba(132,104,220,0)');c.fillStyle=g;c.fillRect(px-rx,py-ry,2*rx,2*ry);c.restore()}
const LO=[['VI',1,2.66],['I',1,2.93],['II',0,3.3],['III',1,2.4],['IV',0,5.95],['V',0,.42]];
const eclat=n=>{const h=K7.HA[n].split(',').map(Number);return[[0,.3],[0,.62],[0,1],[.42,1],[.8,1]].map(([b,k])=>'#'+h.map(v=>Math.round((v*k)*(1-b)+255*b).toString(16).padStart(2,'0')).join(''))};
const MUET=['#0a0c1c','#161a30','#262b46','#3f4666','#6a7190'],
 loge=(n,on)=>S7.F['loge'+n]||(S7.F['loge'+n]=calque_(52,52,c=>{c.fillStyle='rgba(6,6,20,.6)';c.beginPath();c.arc(26,29,21,0,TAU);c.fill();LB.joyau.serti(c,26,26,12.4,{e:7,k:1.6,T:v=>T('or7',v),v:.46,n:14,droit:1,g:0,sd:5,tons:on?eclat(n):MUET})},{k:1.6}));
function logements(c,t,rep){for(const [n,on,a] of LO){const z=pa(a,609,0),x=z[0],y=z[1],s=z[2],p=on?.5+.2*Math.sin(t*1.3+a*3)+.5*rep(x):0;if(x<-200||x>1160)continue;if(on)LB.da.glow(c,x,y,(26+30*rep(x))*s,K7.HA[n],.5*p);c.save();c.translate(x,y);c.scale(s,s*.24);c.drawImage(vu_(loge(n,on)),-26,-26,52,52);c.restore()}}
function lune(c,t,s){/* halo derrière lui : il se découpe */lueur(c,S7.LU[0],S7.LU[1],300,.13+.02*Math.sin(t*.6),'214,220,250')}
function portrait7(c,t,o){if(o.toile===0)return;surMur(c,g=>{S7.toile(g,t*.8,o.po);g.drawImage(vu_(S7.F.cadre),-100,-160,200,300)})}
const traine=C7C.traine_2(HY,PR,TAU,TROU,VX,chaine,cl,lp);
const W0=[EC[0]-40,EC[1]+14],
 W1=[VX-412.300+49.7835,-90.500],
 pose=(X,h,Z)=>{const p=pj(X,h,Z);return{x:p[0],y:p[1],s:1.18*p[2]/.924}},
 sur=()=>pose(W0[0],28,W0[1]);
return{accoudoir,pointes(c,t){if(FERME)filets(c,t,.4*Math.sin(Math.PI*cl((tour(t)-.2)/.8)),0,1)},EC,BC,pj,AC,TROU,W0,W1,pose,sur,traine,surMur,portrait7,init(I){FERME=FERME_;K6.R.nuit=NB;SL.C=I.salle;SL.C0=I.ciel;Object.assign(S7.F,{cloche:I.b,tours:I.t});Q.g=I.g;Q.d=I.d;Q.r=Q.r||RAIS.map(q=>rogne(lame(q)));VIF.init()},*initP(I){yield*VIF.initP(()=>{SL.C0=I.ciel});SL.init(I)},rends(){for(const n of ['C','C0'])SL[n]=null;for(const n of ['cloche','tours'])S7.F[n]=null;Q.g=Q.d=null;for(const e of Q.r||[])LB.mem.zero(e);Q.r=null;VIF.rends()},fond(c,t,s,o){c.save();c.beginPath();c.rect(-AI,-140,1300,680);c.clip();c.drawImage(vu_(SL.C0),0,0,SL.C0.width,SL.C0.height*546/680,-AI+glisse(0),-140,1300,546);c.save();c.translate(glisse(0),0);VIF.ciel(c,t,{v:SL.vent?SL.vent[0]:0,rep:cl((Math.abs(o&&o.ba||0)-.03)/.09)});lune(c,t,s);c.restore();plans(c);VIF.salle(c,t,glisse);voiles(c,t);if(FERME)filets(c,t,.4*Math.sin(Math.PI*cl((tour(t)-.2)/.8)),o&&o.coup);c.restore()},decor(c,t,o){o=o||{};const s={t};SL.fond(c,t,s,o);SL.cloche(c,t,0,0,o.ba,o.bt);SL.rais(c,t,s);SL.tir=o.tir||0;const u=tour(t);fond_trou(c,t,SL.tir,(o.sc==null?1:o.sc)*Math.sin(Math.PI*cl((u-.05)/.4)))},tir:0,avant(c,t,pres){if(FERME)devantTrou(c,t,SL.tir);if(!pres)SL.cadre(c);S7.avant(c,t);const g=c.createRadialGradient(560,250,300,560,250,760);g.addColorStop(0,'rgba(8,7,22,0)');g.addColorStop(1,'rgba(8,7,22,.55)');c.fillStyle=g;c.fillRect(-AI,-140,1300,680)},cam(c,z,X,Y){const hw=600/z,hh=270/z;X=hw>=650?480:Math.max(-170+hw,Math.min(1130-hw,X));Y=Math.max(-140+hh,Math.min(540-hh,Y));SL.cx=X;c.translate(480,270);c.scale(z,z);c.translate(-X,-Y)},Q,met,voiles,gorge,logements,cloche,rais,cadre(c){c.save();const z=SL.zoom||1,q=1+(z-1)*1.7;c.translate(SL.cx,270);c.scale(q,q);c.translate(-SL.cx-(SL.cx-480)*.3,-270);c.drawImage(vu_(Q.g),-AI,-140,145,645);c.drawImage(vu_(Q.d),-AI+1260,-140,40,670);c.restore()},cx:480}})();
const PO_L={v:null};
const OM=(()=>{const cl=v=>v<0?0:v>1?1:v,
 sm=v=>{v=cl(v);return v*v*(3-2*v)},
 lp=(a,b,k)=>a+(b-a)*k,
 w=(u,a,b)=>cl((u-a)/(b-a)),
 TAU=Math.PI*2,
 HZ=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)},
 TO={};
const rendsC=()=>{for(const n in TO){LB.mem.zero(TO[n].e);delete TO[n]}};
function calque(n,B,d,f){const W=Math.ceil((B[2]-B[0])*d),H=Math.ceil((B[3]-B[1])*d);let q=TO[n];if(!q){q=TO[n]={e:toile_()};q.g=q.e.getContext('2d',n.startsWith('e7-')?{willReadFrequently:true}:undefined)}if(q.e.width<W||q.e.height<H){q.e.width=Math.max(q.e.width,W);q.e.height=Math.max(q.e.height,H)}
  const g=q.g;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.filter='none';g.clearRect(0,0,q.e.width,q.e.height);g.setTransform(d,0,0,d,-B[0]*d,-B[1]*d);q.B=B;q.d=d;q.W=W;q.H=H;if(f){g.save();f(g);g.restore()}return q}
const pose=(c,q,dx,dy)=>c.drawImage(vu_(q.e),0,0,q.W,q.H,q.B[0]+(dx||0),q.B[1]+(dy||0),q.W/q.d,q.H/q.d);
const plein=(q,op,col)=>{const g=q.g;g.globalCompositeOperation=op;g.fillStyle=col;g.fillRect(q.B[0]-1,q.B[1]-1,q.W/q.d+2,q.H/q.d+2);g.globalCompositeOperation='source-over'};
const garde=(q,m,op)=>{q.g.globalCompositeOperation=op||'destination-in';pose(q.g,m);q.g.globalCompositeOperation='source-over'};
const fin=(c,s,B,px)=>{const m=c.getTransform();return Math.min(2,Math.hypot(m.a,m.b)*s,Math.sqrt((px||9e5)/((B[2]-B[0])*(B[3]-B[1]))))};
function lisere(n,M,dx,dy,col){const q=calque(n,M.B,M.d,g=>{pose(g,M);g.globalCompositeOperation='destination-out';pose(g,M,dx,dy);g.globalCompositeOperation='source-atop';g.fillStyle=col;g.fillRect(M.B[0],M.B[1],M.W/M.d,M.H/M.d)});return q}
const vrai=C7C.vrai(calque,pose);
const fond=(q,y0,y1,a)=>{const G=q.g.createLinearGradient(0,y0,0,y1);G.addColorStop(0,'rgba(0,0,0,0)');G.addColorStop(1,`rgba(0,0,0,${1-(a||0)})`);q.g.globalCompositeOperation='destination-out';q.g.fillStyle=G;q.g.fillRect(q.B[0]-1,y0,q.W/q.d+2,q.B[3]-y0+1);q.g.globalCompositeOperation='source-over'};
const meche=C7C.meche();
function brume(c,x,y,t,l,h,n,col,a,sd){for(let i=0;i<n;i++){const v=.16+.14*HZ(i,sd+1),q=(t*v+HZ(i,sd))%1,X=x+(HZ(i,sd+2)-.5)*l,L=[],s=HZ(i,sd+3)<.5?-1:1,z=h*(.5+.5*HZ(i,sd+4));for(let j=0;j<=9;j++){const u=j/9;L.push([X+s*(9*Math.sin(u*3.4+i+t*.6)*u+10*q)+(X-x)*.2*u,y-z*q*.7-z*.8*u*(1-.3*q)])}meche(c,L,(1.2+2.4*HZ(i,sd+5))*(1-.5*q),col,a*Math.sin(Math.PI*q))}}
const piste=C7C.piste(cl);
const GR={};
const morceaux=C7C.morceaux(GR,HZ,lp);
let CO={cle:0,m:[]};
const coupe=(O,p,cle)=>{if(!cle||CO.cle!==cle)CO={cle,m:[]};let q=CO.m[p.k];if(!q){const X=p.P.map(v=>v[0]),Y=p.P.map(v=>v[1]),x=Math.min(...X)-1,y=Math.min(...Y)-1,d=O.d*.8,W=Math.ceil((Math.max(...X)+1-x)*d),H=Math.ceil((Math.max(...Y)+1-y)*d),e=toile_();e.width=W;e.height=H;const g=e.getContext('2d');g.setTransform(d,0,0,d,-x*d,-y*d);chemin(g,p.P);g.clip();pose(g,O);q=CO.m[p.k]={e,W,H,d,B:[x,y]}}return q};
const chemin=(g,P)=>{g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()};
function casse(c,O,u,h,o){o=o||{};const S=morceaux(O.B,o.nx||8,o.ny||8,o.sd||3),V=o.vite||620,an=o.sens==null?-.25:o.sens,part=p=>.02+Math.hypot(p.c[0]-h[0],p.c[1]-h[1])/V+.1*HZ(p.k,8),D=o.dur||1.15;
  if(S.some(p=>u<part(p)+.5)){const R=calque('casse',O.B,O.d,g=>{pose(g,O);g.globalCompositeOperation='destination-out';for(const p of S)if(u>=part(p)){chemin(g,p.P);g.fill();g.lineWidth=.8;g.stroke()}
    /* le jour du coup entre par la cassure : le bord de ce qui reste prend la lumière, puis s'éteint */g.globalCompositeOperation='source-atop';g.lineJoin='round';for(const p of S){const v=u-part(p);if(v>=0&&v<.5)for(const [l,a] of [[9,.16],[4.5,.34],[1.8,.9]]){g.globalAlpha=a*(1-v/.5);g.strokeStyle=o.chaud||'#ffcf7a';g.lineWidth=l;chemin(g,p.P);g.stroke()}}});
  pose(c,R)}
  for(const p of S){const v=u-part(p);if(v<0||v>D)continue;const q=v/D,z=HZ(p.k,9),a=an+(HZ(p.k,10)-.5)*1.7+Math.atan2(p.c[1]-h[1],p.c[0]-h[0])*.25,s=(90+230*z)*(1-Math.exp(-v*2.6))/1.6,X=Math.cos(a)*s,sol=(o.sol==null?1e9:o.sol)-p.c[1]-6,gc=430*(.55+.45*HZ(p.k,11)),Y=Math.min(sol,Math.sin(a)*s+gc*v*v),vl=Math.min(v,Math.sqrt(Math.max(0,sol-Math.sin(a)*s)/gc));/* il tombe de tout son poids, se pose, puis s'efface */
    c.save();c.globalAlpha*=1-sm(w(q,.62,1));c.translate(p.c[0]+X,p.c[1]+Y);c.rotate((HZ(p.k,12)-.5)*4.4*vl);const k=1-.3*sm(w(q,.5,1));c.scale(k,k);c.translate(-p.c[0],-p.c[1]);const M=coupe(O,p,o.cle);pose(c,M);if(v<.35){c.globalAlpha*=1-v/.35;c.globalCompositeOperation='lighter';c.globalAlpha*=.35;pose(c,M)}c.restore();
    /* il se défait en mèches */if(p.k%2===0&&q>.4){const L=[],x=p.c[0]+X,y=p.c[1]+Y;for(let j=0;j<=8;j++){const m=j/8;L.push([x-X*.22*m+9*Math.sin(m*3+p.k+v*2)*m,y-(26+50*z)*q*m-Y*.12*m])}meche(c,L,(7+9*z)*(1-q),o.col||'#1a2750',.75*sm(w(q,.4,.55))*(1-q))}}
  return u>part({c:[O.B[2],O.B[3]],k:1})+D}
return{rendsC,cl,sm,lp,w,TAU,HZ,calque,pose,plein,garde,fin,lisere,vrai,fond,meche,brume,piste,casse}})();
const EB=(()=>{const {cl,sm,lp,w,calque,pose,plein,garde,fin,lisere,fond,meche,piste,TAU,HZ}=OM,
 S=Math.sin,
 C=Math.cos,
 E1=1.5,
 B=[-300,-400,240,16],
 LL=122,
 EB0=B,
 boite=(P,h,h2,arme)=>{const X=[h[0],h2[0],P.pl-40],Y=[h[1],h2[1],-190+P.by];if(arme){const g=P.gl||0;for(const k of [170+Math.max(0,g),-150-Math.max(0,-g)]){X.push(h2[0]+C(P.la)*k);Y.push(h2[1]+S(P.la)*k)}}const q=v=>Math.floor(v/20)*20;return[Math.max(EB0[0],q(Math.min(...X)-50)),Math.max(EB0[1],q(Math.min(...Y)-50)),EB0[2],EB0[3]]};
const R0={x:-58,y:-128,hx:-8,hy:-150,a:0,ra:0,bx:0,by:0,v:.4,pl:-34,pp:27,dx:0,la:-4.6};
const GE=piste([[-1.35,{}],[-.5,{x:-62,y:-228,hx:16,hy:-140,a:.12,ra:.05,bx:9,by:5,v:.55,la:-.5}],[-.26,{x:-58,y:-234,a:.17,ra:.03,la:-.36}],[-.15,{x:-82,y:-206,hx:-8,a:.02,ra:.04,bx:-10,by:6,v:.8,pl:-58,dx:-14,la:-1.7},'vif'],[0,{x:-122,y:-112,hx:-52,hy:-128,a:-.34,ra:.1,bx:-36,by:17,v:1.1,pl:-88,dx:-55,la:-4.1},'vif'],[.42,{x:-123,y:-110,by:20,v:.7}],[1.4,{...R0}]],R0);
const lev_=g=>g>-.2&&g<0?-15*S(Math.PI*w(g,-.2,0)):g>.5&&g<1.3?-9*S(Math.PI*w(g,.5,1.3)):0;
const zones=A=>{const [M2,E2,H,S1,M1]=A.att,m=(a,b,u)=>[lp(a[0],b[0],u),lp(a[1],b[1],u)];const V=[0,-100];return[[M2,0,.14,24],[m(M1,S1,.4),.24,.44,28],[M1,.18,.36,24],[m(M2,E2,.45),.08,.26,28],[m(M1,S1,.85),.25,.5,34],[S1,.4,.64,36],[E2,.2,.42,34],[m(S1,E2,.5),.55,.78,34],[[V[0]+4,V[1]+6],.62,.9,46],[[6,-52],.72,.96,46],[[24,-30],.76,1,50],[[-18,-22],.78,1,40],[[60,-40],.8,1,46]]};
function esprit(c,x,y,t,o){const al=o&&o.al!=null?o.al:1;if(al<=.01)return{};c.save();c.globalAlpha*=al;const r=dessine(c,x,y,t,o);c.restore();return r}
function dessine(c,x,y,t,o){o=o||{};const s=E1*(o.s||1),mir=o.mir||1,g=o.g==null?-9:o.g,lev=o.lev==null?1:o.lev,ni=o.noir||0,arr=o.arr||0,lame=o.lame==null?1:o.lame,reste=o.reste||0,et=o.eteint||0;if(lev<=0||et>=1)return{};
  const P={...GE(g),...(o.P||{})},L1=o.P?P.l1||0:lev_(g),L2=o.P?P.l2||0:lev_(g)*.6,ca=S(t*.7)*1.5;if(o.add)for(const n in o.add)P[n]=(P[n]||0)+o.add[n];const lq=P.lq||0,lr=P.lr||0;/* o.add : des écarts de pose, pour le faire marcher ; lq, lr : ses bottes levées */x+=P.dx*s*mir;/* il avance d'un pas en frappant, puis revient : les deux pieds quittent le sol *//* il se lève : ployé sur ses appuis, il redresse les reins, le dos, puis la tête, et l'épée monte avec lui */if(lev<1){/* ramassé derrière son épée plantée ; il pousse dessus, les reins montent, puis le dos, la tête en dernier */const q=1-sm(w(lev,.36,.86)),q1=1-sm(w(lev,.44,.94)),q2=1-sm(w(lev,.6,1)),e=S(Math.PI*w(lev,.28,.46));P.by+=64*q+7*e;P.bx+=12*q;P.a-=.36*q1+.05*e;P.ra-=.34*q2;P.x-=8*q;P.y+=14*q;P.hy+=44*q;P.pl-=16*q;P.pp+=16*q;P.v+=.7*S(Math.PI*w(lev,.36,1))}let h2=[P.x+ca,P.y+S(t*1.1)],h=[P.hx,P.hy],ra=P.ra,a=P.a;
  if(o.vers){const f=sm(o.tend==null?1:o.tend),v=[(o.vers[0]-x)/s*mir,(o.vers[1]-y)/s];h2=[lp(h2[0],v[0],f),lp(h2[1],v[1],f)]}
  /* sous l'ombre il ploie ; éteint, il s'affaisse doucement, la tête baissée */const pl=.5*ni*(1-arr);a+=-.1*pl-.12*et;ra+=-.16*pl-.22*et;const tr=ni*(1-arr)*.5;
  const d=fin(c,s,EB0,8e5),B=boite(P,h,h2,lame>0);const TL=US.taille(a,a+(P.av==null?0:P.av-P.a));let A,HB=null;const gl=LB.da.glow;LB.da.glow=()=>{};/* aucune lueur dans la toile de travail : elle se pose après */const F=calque('b-vrai',B,d,q=>{if(lame>0){HB=US.ARM.esprit(P,h,h2,t);h=HB.h}A=PR.premier(q,0,0,t,{s:1,h,h2,arme:HB&&HB.arme,tw:P.tw||0,a:TL[0],ec:TL[1],ra,bx:P.bx,by:P.by+4*pl+7*et,tr,vent:P.v+.8*S(Math.PI*arr),pl:[P.pl,L1-lq,P.r1||0],pp:[P.pp,L2-lr,P.r2||0],sansQ:o.sansQ,sansC:o.chaine===0||et>.4?1:0,anneau:o.puits?[(o.puits[0]-x)/s*mir,(o.puits[1]-y)/s]:[118,-4],flux:0,lant:1,sansL:o.vers||o.nu||lame>0?1:0,cape:o.sansCape?()=>{}:null,ouverte:o.vers&&lame<=0?1:0,clos:.8*et,sansO:1})});LB.da.glow=gl;
  /* le blanc : tout est lumière, l'ombre des plis reste, bleutée et légère */
  const O=calque('b-blanc',B,d,q=>pose(q,F));plein(O,'saturation','#808080');plein(O,'multiply','#a4b5e8');plein(O,'screen','#485791');{const q=O.g.createLinearGradient(0,-190,0,0);q.addColorStop(0,'rgba(255,255,255,.2)');q.addColorStop(.55,'rgba(226,235,255,.08)');q.addColorStop(1,'rgba(150,172,236,.3)');plein(O,'source-over',q)}/* le cœur luit au travers de l'étoffe */{const G=O.g.createRadialGradient(-6,-112,3,-6,-112,46);G.addColorStop(0,'rgba(255,255,255,.95)');G.addColorStop(.3,'rgba(255,255,255,.5)');G.addColorStop(1,'rgba(255,255,255,0)');plein(O,'source-over',G)}garde(O,F);pose(O.g,lisere('b-bord',F,1.8,1.4,'#ffffff'));O.g.globalAlpha=.7;pose(O.g,lisere('b-bord',F,-1.2,.4,'#eaf1ff'));O.g.globalAlpha=1;
  /* l'ombre de l'Umbryn : une vraie nappe qui avance sur l'étoffe, son bord en langues */const Z=zones(A),nn=lp(ni,Math.min(ni,reste),sm(w(arr,.05,.62)));
  const RG=o.puits?[(o.puits[0]-x)/s*mir,(o.puits[1]-y)/s]:[118,-4];
  /* une veine : elle part d'un point déjà pris, serpente, s'effile et se ramifie ; v 0 à 1 sa pousse */const veine=(q,p,an,l,e,v,sd,n)=>{if(v<=0)return;const N=12,L=[p];let a=an,X=p[0],Y=p[1];for(let j=1;j<=N;j++){a+=(HZ(j,sd)-.5)*.75+(an-a)*.25;X+=C(a)*l/N;Y+=S(a)*l/N;L.push([X,Y,a])}const m=v*N;q.strokeStyle='#000';q.lineCap='round';for(let j=0;j<Math.ceil(m);j++){const f=Math.min(1,m-j),A_=L[j],Z_=L[j+1];q.lineWidth=Math.max(.7,e*(1-(j+.5)/N*.8)*Math.min(1,(m-j)/3+.25));q.beginPath();q.moveTo(A_[0],A_[1]);q.lineTo(lp(A_[0],Z_[0],f),lp(A_[1],Z_[1],f));q.stroke()}if(n>0)for(const [k,z] of [[4,1],[7,-1],[9,1]])if(m>k)veine(q,L[k],L[k][2]+z*(.6+.5*HZ(k,sd+1)),l*(.5-.03*k),e*.6,cl((m-k)/(N-k)*1.2),sd+k*3,n-1)};
  const tache=(q,k)=>{const [M2,E2,,S1,M1]=A.att;q.fillStyle=q.strokeStyle='#000';q.lineCap=q.lineJoin='round';const mi=(a,b,u,d)=>[lp(a[0],b[0],u),lp(a[1],b[1],u)+(d||0)];
    /* le long d'un membre : l'encre gagne, des veines la devancent */const coule=C7C.coule(C,HZ,cl,lp,q,veine);
    /* 1. la chaîne, puis le bras qui la tient */coule([RG,mi(RG,S1,.5,14),S1],w(nn,0,.12),4.2,3);coule([S1,mi(S1,M1,.5,16),M1],sm(w(nn,.08,.24)),7,11);
    /* 2. des veines traversent la poitrine, prennent l'autre bras, puis la lame : la moitié, toute à la fin */const v2=w(nn,.14,.46);for(let j=0;j<4;j++)veine(q,[S1[0]-4,S1[1]+4+j*9],Math.atan2(E2[1]-S1[1],E2[0]-S1[0])-(j-1)*.26,78+10*j,6.5-j*.6,cl(v2*1.4-j*.12),21+j*7,2);coule([E2,mi(E2,M2,.5,14),[M2[0]-4,M2[1]]],sm(w(nn,.28,.46)),13,31);if(lame>0){const la=P.la,L_=u=>[M2[0]+C(la)*u,M2[1]+S(la)*u];coule([L_(-30),L_(20),L_(LL*.55)],Math.max(sm(w(nn,.38,.54)),cl((o.arme||0)*2)),15,41);coule([L_(LL*.5),L_(LL+(o.arme?74:34))],Math.max(sm(w(nn,.78,.98)),sm(cl((o.arme||0)*2-1))),o.arme?34:15,47)}
    /* 3. les épaules, puis le corps : un front fondu, que des veines devancent */const v=w(nn,.5,.98);if(v>0){const y0=lp(-196,48,Math.pow(v,.85)),f=x=>y0-Math.abs(x-S1[0])*.4*(1-v)+(8*S(x*.06+t*.3)+5*S(x*.15-t*.4+2))*Math.min(1,v*5);/* le bras et l'épée ont leur propre encre : le front ne prend que le corps */const xl=E2[0]-13;q.save();q.beginPath();q.moveTo(xl,-206);q.lineTo(xl,-128);q.lineTo(B[0],-104);q.lineTo(B[0],B[3]+40);q.lineTo(B[2],B[3]+40);q.lineTo(B[2],-206);q.clip();q.beginPath();q.moveTo(B[0],B[1]);for(let x=B[0];x<=B[2];x+=5)q.lineTo(x,f(x));q.lineTo(B[2],B[1]);q.fill();for(const [l,al] of [[8,.5],[18,.32],[32,.2]]){q.globalAlpha=al;q.lineWidth=l;q.stroke()}q.globalAlpha=1;q.restore();for(let j=0;j<13;j++){const x=lp(-52,128,(j+.6*HZ(j,2))/13);veine(q,[x,f(x)-6],Math.PI/2+(x-20)*.004+(HZ(j,3)-.5)*.5,46+46*HZ(j,5),4.5+3.5*HZ(j,6),Math.min(1,v*7),60+j*5,2)}}
    /* à la fin, tout le corps */const tt=sm(w(nn,.82,1));if(tt>0){q.fillStyle=`rgba(0,0,0,${tt})`;q.fillRect(B[0],B[1],B[2]-B[0],B[3]-B[1])}
    /* le visage reste blanc : les cheveux, le profil, la barbe, suivis de près */const H=A.att[2];q.save();q.translate(H[0]+a*19,H[1]);q.rotate(ra+a*.12);q.translate(-6,2);q.globalCompositeOperation='destination-out';q.beginPath();q.moveTo(-2,-9);q.bezierCurveTo(-12,-8,-19,-2,-20,6);q.quadraticCurveTo(-21,16,-27,25);q.quadraticCurveTo(-23,30,-24,38);q.quadraticCurveTo(-20,48,-12,54);q.quadraticCurveTo(-5,53,-1,45);q.quadraticCurveTo(7,41,11,33);q.lineTo(20,29);q.bezierCurveTo(30,20,30,2,16,-8);q.quadraticCurveTo(7,-14,-2,-13);{/* la barbe se perd dans l'ombre : aucun bord net */const G=q.createLinearGradient(0,lp(40,14,sm(w(nn,.55,.9))),0,lp(60,52,sm(w(nn,.55,.9))));G.addColorStop(0,'#000');G.addColorStop(.5,'rgba(0,0,0,.62)');G.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=G;q.fill()}q.globalCompositeOperation='source-over';/* 4. le cou, puis des veines jusqu'à la joue */{const v=w(nn,.76,1);for(let j=0;j<6;j++)veine(q,[-16+j*7.5,53-Math.abs(j-1.5)*4],-Math.PI/2+(j-2.5)*.2,j>3?34:13+8*HZ(j,81),j>3?3:2.4,cl(v*1.5-j*.08),90+j*5,2)}q.restore();q.globalCompositeOperation='source-over'};
  let D=null;if(ni>0){/* le corps, en noir : relief à peine violet, comme l'Umbryn */D=calque('b-noir',B,d,q=>pose(q,F));plein(D,'color','#403a66');plein(D,'multiply','#3b365c');plein(D,'source-over','rgba(6,4,16,.2)');/* il tourne : la lune, derrière lui à droite, prend ses plis et ses tôles ; l'autre flanc et le bas se perdent */{const L=D.g.createLinearGradient(-90,0,130,-60);L.addColorStop(0,'rgba(4,2,14,.62)');L.addColorStop(.34,'rgba(4,2,14,.12)');L.addColorStop(.6,'rgba(4,2,14,0)');plein(D,'source-over',L);const H=D.g.createLinearGradient(20,0,130,-40);H.addColorStop(0,'rgba(128,126,146,0)');H.addColorStop(1,'rgba(128,126,146,.42)');plein(D,'color-dodge',H);const V=D.g.createLinearGradient(0,-110,0,10);V.addColorStop(0,'rgba(4,2,14,0)');V.addColorStop(1,'rgba(4,2,14,.45)');plein(D,'source-over',V)}garde(D,F);D.g.globalAlpha=.35;pose(D.g,lisere('b-bord',F,1.4,1,'#8f7fe0'));D.g.globalAlpha=.75;pose(D.g,lisere('b-bord',F,-1.7,1.3,'#b9b6f4'));D.g.globalAlpha=1;const M=calque('b-masque',B,d,q=>tache(q,1));garde(D,M);
    if(nn>0){/* plus l'ombre le gagne, plus son visage s'y enfonce : la nuque et la mâchoire passent à l'ombre, le front et le profil gardent leur blanc */const k=sm(w(nn,.3,.85));if(k>0){const H=A.att[2],q=O.g,X=H[0]-2,Y=H[1]+4,G=q.createRadialGradient(X-12,Y-2,5,X-2,Y+4,52);G.addColorStop(0,'rgba(34,26,84,0)');G.addColorStop(.3,`rgba(34,26,84,${.16*k})`);G.addColorStop(.62,`rgba(26,18,68,${.44*k})`);G.addColorStop(1,`rgba(12,7,36,${.9*k})`);q.save();q.globalCompositeOperation='source-atop';q.fillStyle=G;q.fillRect(H[0]-60,H[1]-50,120,130);q.restore()}pose(O.g,D);O.g.globalAlpha=1}}
  const vis=(1-et)*sm(w(lev,0,.3)),pulse=.5+.5*S(t*1.6);
  /* s'éteint : la lumière se retire vers le coeur, de l'ourlet à la tête */if(et>0){const y1=lp(150,-150,sm(et)),q=O.g.createLinearGradient(0,y1-120,0,y1+16);q.addColorStop(0,'rgba(0,0,0,1)');q.addColorStop(1,'rgba(0,0,0,0)');O.g.globalCompositeOperation='destination-in';O.g.fillStyle=q;O.g.fillRect(B[0],B[1],B[2]-B[0],B[3]-B[1]);O.g.globalCompositeOperation='source-over'}else fond(O,-26,14,.86);
  if(lev<1){const y1=lp(-210,30,sm(lev)),q=O.g.createLinearGradient(0,y1-60,0,y1+30);q.addColorStop(0,'#000');q.addColorStop(1,'rgba(0,0,0,0)');/* il se lève du sol vers la tête */const q2=O.g.createLinearGradient(0,lp(20,-330,sm(w(lev,0,.32))),0,lp(110,-230,sm(w(lev,0,.32))));q2.addColorStop(0,'rgba(0,0,0,0)');q2.addColorStop(1,'#000');O.g.globalCompositeOperation='destination-in';O.g.fillStyle=q2;O.g.fillRect(B[0],B[1],B[2]-B[0],B[3]-B[1]);O.g.globalCompositeOperation='source-over'}
  const T_=p=>[x+p[0]*s*mir,y+p[1]*s],lum=vis*(1-.75*nn);
  c.save();c.globalCompositeOperation='screen';c.save();c.translate(x,y);c.scale(1,.15);LB.da.glow(c,0,0,250,'226,234,255',.62*lum);c.restore();LB.da.glow(c,x,y-105*s,300,'214,226,255',(.3+.06*pulse)*lum);c.restore();
  /* ses bottes pressent la dalle */if(vis>.05&&!o.image)for(const [p,l] of [[P.pl,lq-L1],[P.pp,lr-L2]]){c.save();c.globalAlpha*=.6*vis*Math.max(0,1-l/30);c.fillStyle='rgba(8,9,30,.8)';c.beginPath();c.ellipse(x+(p-5)*s*mir,y+1,24*s,3.6*s,0,0,TAU);c.fill();c.restore()}
  c.save();c.translate(x,y);c.scale(s*mir,s);c.globalAlpha*=.95*(et>0?1-sm(w(et,.75,1)):1);pose(c,O);
  /* son halo : le corps lui-même, posé flou autour de lui */c.save();c.globalCompositeOperation='screen';c.globalAlpha*=.2*(1-nn);const h_=calque('b-halo',B,d/5,q=>pose(q,O));for(const [u,v] of [[-3,0],[3,0],[0,-3],[0,3]])pose(c,h_,u,v);c.restore();
  c.restore();
  /* arrachée : l'ombre sort de lui en rubans, tirée vers la prise (o.prise, à l'écran), puis lâche son corps */if(D&&arr>0&&arr<1){const G=o.prise||[x-190*mir,y-330*s/1.5];for(const [ep,col] of [[1.5,'#4a3a9a'],[1,'#0a0620']])for(let i=0;i<34;i++){const z=Z[i%Z.length][0],p=(()=>{const q=T_([z[0]+(HZ(i,4)-.5)*26,z[1]+(HZ(i,5)-.5)*26]),h=T_(A.att[2]);/* rien ne part de son visage */if(q[1]<h[1]+78*s)q[1]=h[1]+(78+20*HZ(i,3))*s;return q})(),d0=.22*HZ(i,6),a=sm(w(arr,d0,d0+.42)),b=sm(w(arr,d0+.34,d0+.78));if(a-b<.02)continue;const L=[],f=(HZ(i,7)-.5)*110;for(let j=0;j<=14;j++){const u=lp(b,a,j/14),e=S(Math.PI*u);L.push([lp(p[0],G[0],u)+f*.3*e+7*S(u*7+i+t*6)*e,lp(p[1],G[1],u)-Math.abs(f)*.5*e+7*C(u*6+i+t*5)*e])}meche(c,L,(8+9*HZ(i,8))*ep*(1-.5*arr),col,.95)}}
  /* des fils d'ombre montent de ce qui est pris */if(nn>.02)for(let i=0;i<16;i++){const z=Z[i%Z.length],v=sm(w(nn,z[1],z[2]));if(v<=0)continue;const p=T_(z[0]),hd=T_(A.att[2]),dx=p[0]-hd[0];/* jamais devant son visage */if(Math.abs(dx)<62*s)p[0]=hd[0]+(dx<0?-1:1)*(62+16*HZ(i,3))*s*(i%2?1:.95);const q=(t*(.35+.3*HZ(i,6))+HZ(i,7))%1,L=[];for(let j=0;j<=10;j++){const u=j/10;L.push([p[0]+(HZ(i,8)-.5)*40+14*S(u*4+i+t*1.4)*u,p[1]+(HZ(i,9)-.5)*24-(20+58*u)*(.3+q)])}meche(c,L,5.5*(1-q),'#0b0720',.8*v*S(Math.PI*q))}
  /* lumière qui part quand il se lève ou s'éteint */const k=et>0?et:lev<1?lev:0;if(k>0&&k<1)for(let i=0;i<46;i++){const q=cl(k*1.7-HZ(i,1)*.7);if(q<=0||q>=1)continue;const X=x+(HZ(i,2)-.5)*150*(1-.3*q),Y=et>0?y-lp(30,330,HZ(i,1))-70*q:y-340*HZ(i,3)*q,l=9+16*HZ(i,4);meche(c,[0,1,2,3,4,5].map(j=>[X+2.5*S(j*.5+i+q*4),Y-l*j*.4]),2.4*(1-q)+.6,'#ffffff',.85*S(Math.PI*q))}
  const L=lame>0?[A.att[0][0]+C(P.la)*(66+HB.gl),A.att[0][1]+S(P.la)*(66+HB.gl)]:A.lan;if(!o.vers&&lum>.02){const p=T_(L);c.save();c.globalCompositeOperation='screen';LB.da.glow(c,p[0],p[1],120,'255,255,255',.55*lum*(.8+.2*pulse));c.restore()}
  const Q=A.att.map(T_);return{main:Q[0],epaule2:Q[1],tete:Q[2],epaule:Q[3],main2:Q[4],lan:T_(L),pointe:T_([A.att[0][0]+C(P.la)*(LL+24),A.att[0][1]+S(P.la)*(LL+24)]),coeur:T_([0,-105]),s}}
return{esprit,R0}})();
const VIF=(()=>{if(SANS_.includes('VIF'))return{};const {cl,rn,lg,TAU}=K6,
 AI=170,
 PER=1400,
 LX=S7.LU[0],
 LY=S7.LU[1],
 RL=132,
 ss=x=>x*x*(3-2*x),
 mod=(a,n)=>((a%n)+n)%n;
const RG=[[26,5,.34,250,284,3.2,392,620,-340,1.2],[38,8,.28,220,322,6,436,620,-250,1.8],[54,13,.2,190,362,10,446,560,-300,2.4]];
const BA=[[-60,150,330,40,11,7],[150,84,260,30,13,5],[720,120,330,42,17,7],[640,226,260,30,19,9],[230,250,300,30,23,9]];
let K=1.3,
 L=null;
const rafale=t=>Math.pow(.5+.5*Math.sin(t*.41+1.3*Math.sin(t*.13)),4);
const toile=(w,h,k,f)=>{const e=toile_();e.width=Math.round(w*k);e.height=Math.round(h*k);const g=e.getContext('2d');g.scale(k,k);f(g);return e};
function rang(R,k){const [z,sd,b,h,y,,bas]=R,H=bas-y+S7.HN+6,s=S7.nue(z,sd,b,h,k?1e9:1,1e6),q=s.width/1500;
  const queue=toile(100,H,K,g=>{g.drawImage(vu_(s),PER*q,0,100*q,H*q,0,0,100,H);g.globalCompositeOperation='destination-in';g.fillStyle=lg(g,0,0,100,0,[[0,'#000'],[1,'rgba(0,0,0,0)']]);g.fillRect(0,0,100,H)});
  return toile(PER,H,K,g=>{g.drawImage(vu_(s),0,0,PER*q,H*q,0,0,PER,H);g.drawImage(vu_(queue),0,0,100,H);LB.mem.zero(queue);LB.mem.zero(s)})}
/* un nuage ou un banc par étape, vraiment peint (LB.prep) ; init : d'un trait */
function* initP(av){if(L)return;const R_=[],B_=[],va=e=>{LB.prep.peint(e,true);return e};for(const R of RG){const S=va(rang(R,0));yield;const C=va(rang(R,1));yield;R_.push({S,C,T:toile(1308,R[6]-R[4]+S7.HN+6,K,()=>{}),h:R[6]-R[4]+S7.HN+6})}
  /* chaque banc est cuit deux fois : la lune à sa droite, la lune à sa gauche */for(const [x,y,w,h,s] of BA){B_.push([1,-1].map(g=>toile(w*1.5,h*2.4,1.5,c=>{LB.vol.nues(c,w*.25,h*.8,w,h*1.3,s,'150,160,204','44,57,112',.9,1);/* le côté de la lune s'éclaire */c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,g>0?w*.25:w*1.25,0,g>0?w*1.25:w*.25,0,[[0,'rgba(251,233,214,0)'],[1,'rgba(251,233,214,.42)']]);c.fillRect(0,0,w*1.5,h*2.4)})).map(va));yield}
  if(av)av();L={R:R_,B:B_,
  /* la lune même du ciel cuit, découpée à son bord */lune:toile(2*RL+4,2*RL+4,1.6,c=>{c.beginPath();c.arc(RL+2,RL+2,RL,0,TAU);c.clip();c.translate(RL+2-LX,RL+2-LY);c.drawImage(vu_(SL.C0),-AI,-140,1300,680)}),
  ombre:toile(200,60,1,c=>{for(const [x,y,r,a] of [[70,32,58,.5],[118,28,66,.55],[96,36,48,.4]]){c.save();c.translate(x,y);c.scale(1,.42);const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,`rgba(9,10,38,${a})`);g.addColorStop(.5,`rgba(9,10,38,${a*.6})`);g.addColorStop(1,'rgba(9,10,38,0)');c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore()}})};}
function init(){for(const _ of initP());}
const bx=(q,t)=>{const m=q[2]*.8,W=1300+2*m;return mod(q[0]+AI+m+t*q[5],W)-AI-m};
const voile=t=>{let v=0;for(const q of BA){if(Math.abs(q[1]-LY)>RL+20)continue;v+=ss(cl(1-Math.abs(bx(q,t)-LX)/(q[2]*.5+RL)))*q[2]/330}return Math.min(1,v)};
const ETO=(()=>{const r=rn(83),E=[];for(let i=0;i<46;i++)E.push([-AI+r()*1300,-130+r()*330,.8+r()*1.1,.7+r()*1.9,r()*TAU]);return E})();
const etoiles=C7C.etoiles(ETO,LX,LY,rn);
function bancs(c,t){let pres=0;BA.forEach((q,i)=>{const x=bx(q,t),w=q[2],h=q[3],y=q[1]+Math.sin(t*.11+i*2)*3,m=ss(cl((x-LX)/240+.5));if(x+w*.75<-AI||x-w*.75>1130)return;if(Math.abs(x-LX)<w*.75+RL&&Math.abs(y-LY)<RL+2*h)pres=1;for(const [e,a] of [[L.B[i][0],m<.99?1:0],[L.B[i][1],m]])if(a>.01){c.globalAlpha=a;c.drawImage(vu_(e),x-w*.75,y-h*1.8,w*1.5,h*2.4)}c.globalAlpha=1});
  /* un banc qui passe devant la lune s'éclaire par transparence */if(pres){c.globalAlpha=.62;c.drawImage(vu_(L.lune),LX-RL-2,LY-RL-2,2*RL+4,2*RL+4);c.globalAlpha=1}}
function mer(i,t,v){const R=RG[i],o=L.R[i],g=o.T.getContext('2d'),x=-mod(R[8]*-1-AI-t*R[5]-26*v*(i+1),PER);if(o.x!=null&&Math.abs(x-o.x)<2){o.dx=x-o.x;return}o.x=x;o.dx=0;const deux=e=>{for(const X of [x,x+PER])if(X<1304&&X>-PER-4)g.drawImage(vu_(e),X+4,0,PER,o.h)};
  g.setTransform(K,0,0,K,0,0);g.globalCompositeOperation='copy';g.fillStyle='rgba(0,0,0,0)';g.fillRect(0,0,1308,o.h);g.globalCompositeOperation='source-over';deux(o.C);
  const P=R[7],m=g.createLinearGradient(LX+AI+4-P,0,LX+AI+4+P,0);for(let j=0;j<=8;j++)m.addColorStop(j/8,`rgba(0,0,0,${ss(1-Math.abs(j/4-1))})`);g.globalCompositeOperation='destination-in';g.fillStyle=m;g.fillRect(0,0,1308,o.h);
  g.globalCompositeOperation='destination-over';deux(o.S);g.globalCompositeOperation='source-over';
  /* chaque tour teinte la brume à son pied */g.globalCompositeOperation='source-atop';for(const [X,rgb,a] of [[-150,'255,170,110',.4],[60,'90,215,205',.3],[270,'190,225,120',.26],[580,'150,205,245',.3],[820,'255,205,190',.3],[1020,'180,130,255',.4]]){const y=R[3]*.25+S7.HN,b=a*(.85+.15*Math.sin(t*1.3+X)),q=g.createRadialGradient(X+AI+4,y,4,X+AI+4,y,170);q.addColorStop(0,`rgba(${rgb},${b})`);q.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=q;g.fillRect(X+AI-170,0,340,o.h)}g.globalCompositeOperation='source-over'}
const pose=(c,i,t)=>{const o=L.R[i];const y=RG[i][4]-S7.HN+RG[i][9]*Math.sin(t*.5-i*1.1),h=Math.min(o.h,406-y);c.drawImage(vu_(o.T),0,0,1308*K,h*K,-AI-4+o.dx,y,1308,h)};
function ciel(c,t,o){VIF.t=t;for(let i=0;i<3;i++)mer(i,t,o.v);etoiles(c,t);bancs(c,t);pose(c,0,t);{c.drawImage(vu_(S7.F.tours),-AI,236,1300,160)}
  for(const [x,y,s,n,k] of S7.CO)if(k){const Y=y+12*s-109*s,p=Math.min(1,.55+.45*Math.pow(.5+.5*Math.sin(t*1.1+x),2)+.5*o.rep);LB.da.glow(c,x,Y,(44*s+14)*(.85+.3*p+.7*o.rep),K7.HA[n],p);c.globalAlpha=.85*p;c.fillStyle='#fff';c.fillRect(x-1.2,Y-3*s,2.4,7*s);c.globalAlpha=1}
  pose(c,1,t);D6.vols(c,t,250,214,6,.8);D6.vols(c,t*.8+9,600,176,4,.55);pose(c,2,t)}
const bas=c=>{for(const i of [1,2])pose(c,i,VIF.t)};
function salle(c,t,gl){c.save();c.beginPath();c.rect(-AI,404,1300,136);c.clip();for(const [y,k,v,d,a] of [[432,1.7,15,0,.5],[486,2.9,25,900,.6]]){const w=200*k,W=1300+w+260;c.globalAlpha=a;c.drawImage(vu_(L.ombre),mod(t*v+d,W)-AI-w+gl((y-330)/132),y-30*k*.6,w,60*k*.6)}c.restore();
  const n=Math.floor(t/7),u=t-n*7,r=rn(n*13+5),X=352+r()*180+gl(.6);if(u<2.6)for(let i=0;i<9;i++){const d=r()*.5,x=X+(r()-.5)*16,z=.8+r()*1.9,v=u-d,S=426+r()*16,y=92+330*v*v;if(v<0)continue;const sol=y>S,a=sol?cl(1-(v-Math.sqrt((S-92)/330))/.7):.85;if(a<=0)continue;const q=sol?v-Math.sqrt((S-92)/330):0;c.fillStyle=`rgba(188,194,220,${a})`;c.fillRect(x+q*(r()-.5)*26,sol?S-Math.max(0,20*q-70*q*q):y,z,z*(sol?.8:1.6))}}
const rends=()=>{if(!L)return;for(const o of L.R)for(const n of ['S','C','T'])LB.mem.zero(o[n]);for(const p of L.B)p.forEach(LB.mem.zero);LB.mem.zero(L.lune);LB.mem.zero(L.ombre);L=null};
return{init,initP,rends,ciel,bas,salle,voile,rafale,t:0}})();
const FIN=(()=>{if(SANS_.includes('FIN'))return{};const {T,piece,cale,ligne,rn,TAU}=K6,
 {cont,tr,ferme,fus,jour}=UM,
 Q={};
const phal=C7C.phal(T,TAU,cale,cont,fus,jour,ligne,piece,rn,tr);
const ongle=C7C.ongle(T,cale,ferme,jour,ligne,piece,tr);
const doigts=Q=>{[[108,34],[92,29],[74,25]].forEach(([l,w],i)=>{Q['g'+i]=phal(l,w,.34+.02*i,1);Q['d'+i]=phal(l,w,.3+.02*i,-1)});Q.og=ongle(92,19,1);Q.od=ongle(92,19,-1);return Q};
const ride=(c,x,y,a,l,k,v)=>{const u=Math.cos(a)*l,w=Math.sin(a)*l,P=[[x-u,y-w],[x-w/l*k,y+u/l*k],[x+u,y+w]];ligne(c,P,T('nuit',.03,.62),1.3);ligne(c,P.map(p=>[p[0]+.9,p[1]+1.3]),T('nuit',v+.3,.4),.7)};
const pores=(c,r,n,x,y,w,h)=>{for(let i=0;i<n;i++){const X=x+r()*w,Y=y+r()*h,z=.5+r()*.8;c.fillStyle=T('nuit',.02,.7);c.beginPath();c.arc(X,Y,z,0,TAU);c.fill();c.fillStyle=T('nuit',.66,.32);c.fillRect(X-.3,Y+z,.9,.5)}};
const perle=(c,x,y,z,s)=>{c.fillStyle=T('nuit',.04);c.beginPath();c.ellipse(x+.7,y+1,z*1.25,z,0,0,TAU);c.fill();c.fillStyle=T('nuit',.38);c.beginPath();c.ellipse(x,y,z,z*.82,0,0,TAU);c.fill();c.fillStyle=T('nuit',.78,.8);c.beginPath();c.ellipse(x+s*z*.35,y-z*.25,z*.34,z*.26,0,0,TAU);c.fill()};
const AI=170;
const DB=(()=>{const {T,TAU,cl,lp,rn,poly,ligne,brise}=K6,
 M=(v,a)=>T('marbre',cl(v),a),
 O=S7.LU,
 Q={};
const rot=(ax,ay,az)=>{const [a,b,d,e,f,g]=[Math.cos(ax),Math.sin(ax),Math.cos(ay),Math.sin(ay),Math.cos(az),Math.sin(az)];return[[f*d,f*e*b-g*a,f*e*a+g*b],[g*d,g*e*b+f*a,g*e*a-f*b],[-e,d*b,d*a]]},
 ap=(R,p)=>[R[0][0]*p[0]+R[0][1]*p[1]+R[0][2]*p[2],R[1][0]*p[0]+R[1][1]*p[1]+R[1][2]*p[2],R[2][0]*p[0]+R[2][1]*p[1]+R[2][2]*p[2]],
 vers=(x,y)=>{const a=O[0]-x,b=O[1]-y,l=Math.hypot(a,b,190);return[a/l,b/l,190/l]},
 ton=(n,L)=>{const d=Math.max(0,n[0]*L[0]+n[1]*L[1]+n[2]*L[2]);return .11+.42*d+.42*d*d*d+.1*Math.max(0,-n[1])};
const casse=(P,sd)=>{const r=rn(sd),L=[];P.forEach((A,i)=>{const Z=P[(i+1)%P.length],n=Math.max(1,Math.round(Math.hypot(Z[0]-A[0],Z[1]-A[1])/17));for(let k=0;k<n;k++)L.push([lp(A[0],Z[0],k/n)+(k?(r()-.5)*11:0),lp(A[1],Z[1],k/n)+(k?(r()-.5)*11:0)])});return L};
const toile=(P,f)=>{const m=70,L=calque_(2*m,2*m,c=>{c.translate(m,m);c.save();c.clip(new Path2D('M'+P.map(q=>q.join(' ')).join('L')+'Z'));f(c);c.restore()},{jet:true,k:Math.min(LB.dpr,2)});return{L,m}};
function bloc(P,D,sd,face){const S=P.reduce((a,p)=>[a[0]+p[0]/P.length,a[1]+p[1]/P.length],[0,0]),N=casse(P,sd).map(p=>[p[0]-S[0],p[1]-S[1]]);let ar=0;N.forEach((p,i)=>{const q=N[(i+1)%N.length];ar+=p[0]*q[1]-q[0]*p[1]});if(ar<0)N.reverse();const r=rn(sd+9);
  /* le dos : blocage, pierres noyées dans le mortier */const dos=c=>{c.fillStyle=M(.3);c.fillRect(-80,-80,160,160);for(let i=0;i<60;i++){const x=(r()-.5)*150,y=(r()-.5)*150,z=6+r()*9,L=[];for(let k=0;k<6;k++){const b=k*TAU/6;L.push([x+Math.cos(b)*z*(.7+.5*r()),y+Math.sin(b)*z*(.5+.4*r())])}poly(c,L,M(.34+.3*r()));brise(c,[L[3],L[4],L[5],L[0]],M(.85,.7),1);brise(c,[L[0],L[1],L[2],L[3]],M(.08,.8),1.2)}};
  return{N,D,av:toile(N,face?c=>face(c):c=>{c.fillStyle=M(.4);c.fillRect(-80,-80,160,160);c.translate(-S[0],-S[1]);c.drawImage(vu_(SL.C),-AI,-140,1300,680)}),ar:toile(N,dos),r:N.map(()=>r())}}
function fut(ray,l,sd){const r=rn(sd),n=16;return{fut:1,n,ray,l,h0:Array.from({length:n},()=>-l/2-r()*r()*22),h1:Array.from({length:n},()=>l/2+r()*r()*22)}}
const dessine=C7C.dessine(M,TAU,ap,brise,cl,ligne,lp,poly,rot,ton,vers,vu_);
return{dessine,Q,rends(){for(const k in Q){for(const f of ['av','ar'])if(Q[k][f])LB.mem.zero(Q[k][f].L);delete Q[k]}},init(){if(Q.a)return;
  Q.a=bloc([[150,-34],[196,-66],[250,-48],[272,-6],[256,40],[240,4],[214,-10],[186,2],[160,40],[140,10]],34,31);
  Q.m=bloc([[592,52],[640,40],[694,60],[712,112],[668,152],[640,138],[604,150],[582,104]],38,32);
  Q.c=bloc([[470,136],[500,126],[538,140],[540,184],[518,206],[486,204],[464,178]],44,33);Q.f=fut(23,96,35)}}})();
return{NU:['#030207','#0a0814','#171428','#2d2947','#565279','#a3a2cb','#f6f6ff'],CO:{Q,doigts,ciel(c,t,o,k){c.fillStyle='#070a22';c.fillRect(-AI,-300,1300,162);c.drawImage(vu_(SL.C0),-AI,-140,1300,680);c.fillStyle=`rgba(7,8,26,${k})`;c.fillRect(-AI,-300,1300,840)}},DB,avec(f){DB.init();const g=K6.R.nuit;K6.R.nuit=this.NU;try{f()}finally{K6.R.nuit=g}},UM:{fus,ride,pores,perle},init(){doigts(Q)}}})();
const CL7=(()=>{if(SANS_.includes('CL7'))return{};const {T,TAU,cl,lp,rn,lg,poly,ligne,brise,piece,cale,chaine,lueur}=K6,PI=Math.PI,Sn=Math.sin,Cs=Math.cos,sm=v=>{v=cl(v);return v*v*(3-2*v)},w=(x,a,b)=>cl((x-a)/(b-a)),F={};
const PROF=y=>{const u=y/214;return u<.1?38+u*120:u<.62?lp(50,74,(u-.1)/.52)+6*Math.sin((u-.1)/.52*Math.PI)*-.6:74+44*Math.pow((u-.62)/.38,1.700)};
const GLY=['M-4 8L0 -8L4 8M-3 3H3','M-3 8V-8L4 -2L-2 1','M-4 -7L4 7M4 -7L-1 1','M-3 8V-7H3L0 -1','M0 -8L5 0L0 8L-5 0Z','M-4 7L-1 -8L2 2L5 -7','M-4 -6H4M0 -6V8M-4 3L4 1'].map(d=>new Path2D(d));
const RU=(c,x,y,h,s,col,w)=>{const k=h/17;c.save();c.translate(x,y);c.scale(k,k);c.strokeStyle=col;c.lineWidth=w/k;c.lineCap='round';c.lineJoin='round';c.stroke(GLY[(s*5+(s*s>>2))%7]);c.restore()};
const RO=y=>lp(.32,.23,y/214),RL_=121,RI=101,EL=RO(214),BY=214;/* aplatissement des cercles à la hauteur y ; lèvre, dehors et dedans */
/* le profil avec ses moulures : elles accrochent la lumière toutes seules */
const MOU=[[16,3.2,2.8],[30,2.2,2],[146,2.6,2.2],[170,4.2,3.4],[180,2.2,2],[207,4,4.6]],R1=y=>y<0?38*Math.sqrt(Math.max(0,1-(y/10)*(y/10))):PROF(Math.min(214,y))+MOU.reduce((m,[a,h,l])=>m+h*Math.exp(-((y-a)/l)*((y-a)/l)),0);
const P=(a,y,e)=>{const r=R1(y)+(e||0);return[Sn(a)*r,y-RO(y)*r*Cs(a)]};
const bruit=(x,y)=>{const h=(i,j)=>{const v=Sn(i*127.1+j*311.7)*43758.5453;return v-Math.floor(v)},i=Math.floor(x),j=Math.floor(y),u=sm(x-i),v=sm(y-j);return lp(lp(h(i,j),h(i+1,j),u),lp(h(i,j+1),h(i+1,j+1),u),v)};
/* des tons posés, fondus sur un petit bord : la touche d'un pinceau, pas un dégradé */
const pose_=(v,q)=>{const k=v/q,i=Math.floor(k);return(i+sm((k-i-.3)/.4))*q};
const ramp=(L,v)=>{v=cl(v)*(L.length-1);const i=Math.min(L.length-2,Math.floor(v)),k=v-i,h=(s,n)=>parseInt(s.substr(1+2*n,2),16);return`rgb(${[0,1,2].map(n=>Math.round(lp(h(L[i],n),h(L[i+1],n),k))).join()})`};
const BRONZE=['#0b0a1a','#1a1628','#30262f','#4f3b33','#7b5b3d','#b08a56','#ead2a4'],OEIL=['#000000','#1d1440','#4a3796','#8f7ae0','#d3c8ff','#ffffff'],LUNE=['#000000','#141830','#454e7c','#949ec4','#dfe1f0','#ffffff'],FEU=['#000000','#2a1408','#6b3a16','#b8702c','#f0b060'];
/* la robe : f(angle, hauteur, normale) rend une valeur, L la met en couleur */
const robe=C7C.robe_2(Cs,P,PI,R1,RO,Sn,poly,ramp);
const dot=(n,x,y,z)=>Math.max(0,n[0]*x+n[1]*y+n[2]*z);
/* gravé dans la panse : le signe suit la courbe, son creux est sombre, son bord bas prend le jour */
const rang=C7C.rang(Cs,P,RO,RU,Sn,T,brise,rn);
const cadre=f=>{const z=1.2,L=cale(290*z,300*z,145*z,34*z,c=>{c.scale(z,z);f(c)},2.4);L._b=[-145,-34,290,300];return L};
const ovale=(c,rx,ry,y,a,b,r)=>c.ellipse(0,y,rx,ry,0,a==null?0:a,b==null?TAU:b,!!r);
const init=C7C.init(BRONZE,BY,Cs,EL,F,FEU,K7,LUNE,OEIL,P,PI,R1,RI,RL_,RO,Sn,T,TAU,brise,bruit,cadre,cale,dot,lg,lp,ovale,poly,pose_,ramp,rang,rn,robe,w);
/* le battant : tige forgée, boule, bout ; b de -1 à 1, il touche la lèvre à chaque bout. L'œil l'éclaire par-dessous */
const battant=(c,b,o)=>LB.battant(c,T,b,BY,RI,RI*EL,1,o);
/* la cloche entière, sommet en 0, 0. L : { o : la lumière de l'œil, f : celle de la lanterne } */
const dessin=C7C.dessin_2(BY,EL,F,RI,battant,init,ovale,vu_);
/* ---------- elle flotte ---------- t : le temps qui ne s'arrête pas ; q : celui du sort ; sec : ses chocs [instant, force] */
const PIV=96,choc=(q,sec)=>{let a=0,y=0,x=0;for(const [h,k] of sec||[]){const d=q-h;if(d<=0||d>8)continue;const A=Math.min(1.2,k/8),e=sm(d/.09);a+=.13*A*e*Math.exp(-d*.55)*Sn(d*2.5);y-=15*A*Math.exp(-d*.9)*Sn(d*2.9);x+=2.4*A*Math.exp(-d*6)*Sn(d*52)}const mou=(v,m)=>m*Math.tanh(v/m);return[mou(a,.15),mou(y,15),x]};
const angle=(t,q,sec)=>.036*Sn(t*.62+.4)+.014*Sn(t*1.03+2)+choc(q,sec)[0];
/* l'œil : [x, y, grandeur]. partie3.js le déplace : build.py branche ici P3.oeilA */
const O={oeil:()=>[...CO.E,1]};
/* sa place : au-dessus de la salle, à gauche de l'œil, entière. Quand l'œil est clos (le choix), elle revient au-dessus du puits */
function place(t,q,s){const r=1-sm(w(s.ou,0,.5)),k=lp(.58,.8,r),[ex,ey,f]=O.oeil(),h=choc(q,s.sec),x=lp(584,800,r)+6*Sn(t*.43+1)+h[2];let y=lp(92,120,r)+7*Sn(t*.74)+2.5*Sn(t*1.31+1)+h[1];
 /* le visage vient à nous : il la pousse vers le haut, elle ne couvre jamais l'œil */const R=141*f*(1-r),d=Math.max(0,Math.abs(ex-x)-RL_*k);if(d<R){const m=y+7-(ey-Math.sqrt(R*R-d*d));y-=5*Math.log(1+Math.exp(Math.min(60,m/5)))}
 return{x,y,k,ex,ey,r}}
function scene(c,t,s){init();const q=s.c,p=place(t,q,s),a=angle(t,q,s.sec),ou=cl(s.ou),b=(a-.5*angle(t-.5,q-.5,s.sec))*4.6,k=p.k,L={ang:a,b,p,o:ou*(.86+.1*Sn(t*1.4)),f:.42+.06*Sn(t*2.4)};
 if(p.y<-110)return;const cx=p.x,cy=p.y-118*k,dx=cx-p.ex,dy=cy-p.ey,l=Math.hypot(dx,dy)||1;
 /* son ombre part à l'opposé de l'œil, sur la chair derrière elle ; entre les deux, de l'air */
 c.save();c.globalAlpha*=.5+.3*ou;c.translate(cx+dx/l*34,p.y+dy/l*30);c.rotate(a);c.scale(k*1.1,k*1.1);c.translate(0,-BY);c.drawImage(vu_(F.ombre),...F.ombre._b);c.restore();
 for(const [x,y,r,al] of [[16,10,150,.2],[-46,-40,110,.13],[60,54,92,.2]])voile(c,cx+x*k*1.4+8*Sn(t*.21+y),cy+y*k*1.4,r,.62,'124,112,196',al*(.35+.65*ou));
 bouts(c,t,q,s,p,a,-1);SL.cloche(c,t,s.son,q,null,null,L);bouts(c,t,q,s,p,a,1);
 /* une écharpe de brume passe devant, lentement */for(let i=0;i<3;i++){const u=((t*.035+i/3)%1+1)%1;voile(c,cx+lp(-190,190,u),p.y-lp(14,120,[.1,.62,.95][i])*k*1.2,84,.3,'150,142,206',.17*Sn(PI*u)*(.4+.6*ou))}
 /* poussière prise dans la lumière, qui monte vers sa bouche */if(ou>.05){const r=rn(63);for(let i=0;i<16;i++){const u=((t*(.05+.05*r())+r())%1+1)%1,x=lp(p.ex-60,cx,u)+(r()-.5)*110,y=lp(p.ey-150,p.y+8,u)+(r()-.5)*36,z=1+1.3*r();c.fillStyle=`rgba(226,218,255,${.6*ou*Sn(PI*u)})`;c.fillRect(x,y,z,z)}}}
const voile=(c,x,y,r,h,rgb,a)=>{if(a<.01)return;c.save();c.translate(x,y);c.scale(1,h);const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(.5,`rgba(${rgb},${a*.45})`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore()};
/* ses chaînes sont rompues : deux bouts courts pendent de ses anses, mous, en retard sur elle. Celui de droite passe derrière */
function bouts(c,t,q,s,p,a,g){const v=angle(t-.35,q-.35,s.sec),u=angle(t-.8,q-.8,s.sec);c.save();c.translate(p.x,p.y);c.scale(p.k,p.k);c.translate(0,PIV-BY);c.rotate(a);c.translate(0,-PIV);const G=-g,H=G<0?92:64;/* repère de la cloche, redressé par l'écart d'angle : ils tombent droit */const D=(a-v)*120,Z=(a-u)*230;chaine(c,[[G*19,-18],[G*56,-36],[G*76+D,14],[G*(76+4*Sn(t*.9+g))+Z,H]],7.4,G<0?14:11,.42);c.restore()}
/* la même entrée qu'avant. libre : posée par scene ; sinon pendue sous le dôme, à sa place, éclairée par la lune (parties 1 et 2) */
const cloche=C7C.cloche_3(BY,Cs,PI,PIV,Sn,chaine,dessin);
return Object.assign(O,{init,scene,cloche,dessin,place,F})})();
const US={};
const B_=(()=>{
const {T,ez,bz,poly,ligne}=K6;
const {cl,sm,lp,w,HZ,piste,TAU}=OM;
const ESP=LB.esprit;
const K=LB.contre;
const PI=Math.PI;
const Sn=Math.sin;
const Cs=Math.cos;
const GY=452;
const HX=120;
const PX=450;
const E1=1.18;
const BX=668;
const BY=GY-12;
const RD=LB.DOME_FX.r;
const GARDE=[HX+114,GY-80];
const BL=['#33407a','#7f92cb','#c3d0f3','#f0f5ff','#ffffff'];
const OB=['#07051a','#1a1240','#3a2a78','#7a64c8','#e4dcff'];
const AM=['#8e4714','#d98a26','#ffc850','#ffe9a8','#fffbe6'];
let lueur=(c,x,y,r,rgb,a)=>{if(a<=.01)return;c.save();c.globalCompositeOperation='screen';LB.da.glow(c,x,y,r,rgb,a);c.restore()};
const mil=(a,b,u)=>[lp(a[0],b[0],u),lp(a[1],b[1],u)];
const NOMG={tap:'Bloquer',saut:'Sauter',tenir:'Tenir',rel:'Relâcher',percer:'Percer',mart:'Marteler'};
let meche=OM.meche;
function bande(c,f,a,b,e,col,al,n){if(b-a<=.004||al===0)return;if(e>=9&&(col[0]===BL[1]&&col[2]===BL[3]||col[0]===AM[1]||col[0]==='#8fa6d8'))return LB.matiere.lame(c,v=>f(lp(a,b,v)),e,al==null?1:al,0,col[0]===AM[1]?'or':['#1a224e','#334080','#7f92cb','#c3d0f3','#eef4ff','#ffffff']);/* la lumière d'une lame : la pièce commune */n=n||18;const P=[],N=[];for(let i=0;i<=n;i++)P.push(f(lp(a,b,i/n)));for(let i=0;i<=n;i++){const p=P[Math.max(0,i-1)],q=P[Math.min(n,i+1)],h=Math.hypot(q[0]-p[0],q[1]-p[1])||1;N.push([-(q[1]-p[1])/h,(q[0]-p[0])/h])}
  const A=c.globalAlpha;c.globalAlpha=A*(al==null?1:al);for(const [k,j] of [[1,0],[.66,1],[.3,2]]){c.fillStyle=col[j];c.beginPath();const z=i=>e*.5*k*Math.pow(Sn(PI*Math.min(1,i/n*.98+.01)),.7)*(P[i][2]==null?1:P[i][2]);for(let i=0;i<=n;i++)c.lineTo(P[i][0]+N[i][0]*z(i),P[i][1]+N[i][1]*z(i));for(let i=n;i>=0;i--)c.lineTo(P[i][0]-N[i][0]*z(i),P[i][1]-N[i][1]*z(i));c.fill()}c.globalAlpha=A}
function eclat(c,x,y,a,l,al,tw){if(al<=0||l<=1)return;c.save();c.translate(x,y);c.rotate(a);c.scale(l/50,l/50);c.globalAlpha*=al==null?1:al;const q=.75+.25*Cs(tw||0),h=9*q;poly(c,[[-24,0],[-6,-h],[30,0],[-6,h]],BL[1]);poly(c,[[-24,0],[-6,-h],[30,0]],BL[3]);poly(c,[[-6,-h],[30,0],[-4,-h*.2]],BL[4]);poly(c,[[-24,0],[-6,h],[-4,h*.2]],BL[0]);poly(c,[[-24,0],[-4,h*.2],[30,0],[-4,-h*.2]],BL[2]);c.restore()}
function fil(c,P,s,v,so){const D=[0];for(let i=1;i<P.length;i++)D.push(D[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const L=D[D.length-1],n=Math.round(L/(s*1.42)),at=d=>{let i=1;while(i<P.length-1&&D[i]<d)i++;const u=cl((d-D[i-1])/((D[i]-D[i-1])||1));return[lp(P[i-1][0],P[i][0],u),lp(P[i-1][1],P[i][1],u)]};if(n<1)return;
  if(so!=null){c.save();c.strokeStyle='rgba(4,5,18,.5)';c.lineWidth=s*.8;c.lineCap='round';c.beginPath();let on=0;for(const p of P){if(p[1]>so-46){on?c.lineTo(p[0]+2,Math.max(so+3,p[1]+3)):c.moveTo(p[0]+2,Math.max(so+3,p[1]+3));on=1}else on=0}c.stroke();c.restore()}
  PR.filP(c,P,s,v>.42?.29:.24)}
const surP=(P,u)=>{const m=cl(u)*(P.length-1),i=Math.min(P.length-2,Math.floor(m));return mil(P[i],P[i+1],m-i)};
function court(c,P,u,k,col){if(u<=0||u>1.35)return;const a=cl(u-.42),b=cl(u),e=9*k*(u>1?1-(u-1)/.35:1);if(b-a>.03)EF.flot(c,v=>surP(P,v),v=>e*(.25+.75*cl((v-a)/(b-a))),a,b,u*2,tonDe(col),{nf:6,vit:420});if(u<1){const p=surP(P,u);lueur(c,p[0],p[1],60*k,col===BL?'226,234,255':'255,206,120',.9)}}
const tonDe=col=>!col?'or':col.some(x=>OB.includes(x))?'encre7':col.some(x=>BL.includes(x))?'lum7':'or';
const traits=(c,p,u,n,v,sd,an,ou,col)=>EF.eclats(c,p,u,n,v,sd,an,ou,tonDe(col));
const choc=(c,p,u,k,an,sd,col)=>{if(!col&&k>=.8)return EF.coup(c,p,u,k,null,sd||3);EF.choc(c,p,u,k,tonDe(col),sd||3);traits(c,p,u,Math.round(6+5*k),300+170*k,sd||3,an==null?-1.2:an,2.6,col)};
const BLC=[BL[1],BL[2],BL[4]];
const OBC=[OB[2],OB[3],OB[4]];
function poudre(c,x,u,n,sd,k){if(u>0&&u<1)EF.poussiere(c,x,GY+7,u*1.1,(46+5*n)*k,(20+2.4*n)*k,sd,{dur:1.1,v:.58,a:.85,g:n*2})}
function pierres(c,x,y,d,n,sd,k,vx){if(d<0)return;for(let i=0;i<n;i++){const h=HZ(i,sd),z=(4+8*h*h)*k,g=1200,v=(HZ(i,sd+1)-.5)*340*k+(vx||0),vy=-(120+300*HZ(i,sd+2))*Math.sqrt(k),sol=GY+3+15*HZ(i,sd+3)-z*.4,X0=x+(HZ(i,sd+4)-.5)*46*k,t1=(-vy+Math.sqrt(vy*vy+2*g*Math.max(1,sol-y)))/g,D=Math.min(d,t1),q=cl((d-t1)/.22),X=X0+v*D+v*.09*sm(q),Y=d<t1?y+vy*d+g/2*d*d:sol-z*1.2*Sn(PI*q),r=(D*(4+5*h)+q*.8)*(v<0?-1:1)+i;
  c.fillStyle='rgba(4,5,18,.4)';c.beginPath();c.ellipse(X+2,sol+z*.5,z*(1.1-.5*cl((sol-Y)/120)),z*.26,0,0,TAU);c.fill();EF.caillou(c,(i*3+sd)%6,X,Y,d<t1?r:lp(r,Math.round(r/PI)*PI+(h-.5)*.5,sm(q)),z/19,sm(q))}}
const sol=C7C.sol(Cs,PI,SL,Sn,T,TAU,ligne,mil,poly);
const B0={x:-56,y:-136,hx:0,hy:-146,a:-.04,ec:0,ra:0,bx:0,by:5,v:.45,lant:1,bal:0,tr:0,tir:0,clos:0,rx:0,ry:0,flux:1,rl:0,rp:0,yl:0,yp:0,px:0,/* sa hallebarde (armes.js) : an son angle, talon vers le bas à pi/2 ; ap 1 : le talon repose sur la dalle ; gl : où sa main la tient ; dm 1 : l'autre main la prend aussi, à p2 de la première ; tw : ses épaules tournent ; pl : de combien le talon est planté plus à droite qu'en garde (ne change que l'arme levée). En garde, les deux mains sur le manche */an:1.6,ap:1,gl:-12,dm:1,p2:21,tw:-10,pl:0};
const AV0=PX-34*E1;
const AR0=PX+27*E1;
const RET={ret:{by:-.06,bx:-.05,tw:-.03,ra:.05}};
const HACHE=(h,d,o)=>[[h-d*.84,{dm:1,p2:24,x:-58,y:-130,gl:0,an:1.55,by:13,bx:-5,a:-.12,tw:-9,ra:-.04,v:.5}],[h-d*.52,{ap:0,x:-49,y:-172,an:1.78,by:3,bx:5,a:.04,tw:-12,ra:0,v:.6}],[h-Math.min(.26,d*.3),{x:-39,y:-209,an:2.34,p2:21,by:-6,bx:13,a:.18,tw:-14,ra:.04,...o.haut}],
 [h,{x:-74,y:-128,an:.12,p2:30,by:17,bx:-17,a:-.3,tw:-10,ra:.14,v:1.2,...o.coup},'vif'],[h+.11,{x:-72,y:-113,an:-.2,by:26,a:-.39,ra:.2,...o.bas}],[h+.27,{y:-119,an:-.05,by:21,a:-.33}]];
const botte=(L,t)=>{let x=L[0];for(let i=1;i<L.length;i++){const [a,b,X,h]=L[i];if(t>=b){x=X;continue}if(t<=a)break;const q=(t-a)/(b-a),s=X<x?1:-.6,z=Sn(PI*q);return[lp(x,X,sm(q)),-(h||9)*z,s*(-.3*z*(1-q)+.14*z*q)]}return[x,0,0]};
function corps(F,t){if(F.lu)return F.lu(t);if(F.hal)return EA.points(F.grand,t);let p=F.P(t),A=botte(F.av,t),Z=botte(F.ar,t),X=(A[0]+Z[0])/2+3.5*E1+p.px;let sx=0,sa=0;/* le choc le secoue, puis il se raidit */for(const [h,k] of F.chocs||[]){const d=t-h;if(d>=0&&d<.7){const e=Math.exp(-d*6)*k;sx+=Sn(d*46)*2.2*e;sa+=Sn(d*31)*.035*e}}
  const vo=F.vo?F.vo(t):0,bx=p.bx+sx-3*vo,a=p.a+sa-.07*vo,V=(x,y)=>[X+(bx+x*Cs(a)-y*Sn(a))*E1,GY+(-112+p.by+x*Sn(a)+y*Cs(a))*E1];p=BR7.place(p,bx,a);return{p,A,Z,X,bx,a,vo,tete:V(-4,-100),cou:V(0,-72),torse:V(-14,-40),dos:V(29,-74),main:[X+p.hx*E1,GY+p.hy*E1],lan:[X+(p.x-9)*E1,GY+(p.y+40)*E1],mlan:[X+p.x*E1,GY+p.y*E1]}}
function premier(c,F,t,a){if(F.grand)return EA.peint(c,t,a,F.grand);const q=corps(F,t),p=q.p;return PR.premier(c,q.X,GY,a,C7C.objet_6(Cs,E1,F,SL,Sn,a,c,p,q,t))}
const GARDEE=.35;
function rater(F,b,n,touche,tot,chute){if(n===2||n===4){F.brise=b.t=tot;b.tot=1;/* il se brise là où le sort pèse : une boule, au sommet */F.ca=b.rel?-PI/2:b.ca;b.coups=b.coups.filter(h=>h<tot);F.mal=tot+chute}else{b.rate=n;F.mal=touche;b.coups=[];if(n===3){F.brise=F.tard=touche+.2;F.ca=b.ca3||b.ca;b.de=F.tard-.13;b.t=F.tard}}}
const H0={hx:40,hy:-62,sa:-1.394,q:0,iy:1,cape:0,capeUp:0,vent:1,pr:0,pv:0,lr:0,lv:0,tete:0,dx:0,glow:.3};
const SAUT=[.27,.36,78];
function veilleur(c,F,t,a){let ps='idle',o={},dx=0,dome=null,garde=null,haut=0,mart=null;const opt=(k,q)=>{ps=k;o=q};const N=K.corpsGarde;
  for(const b of F.beats){if(b.rate)continue;if(b.k==='tap'&&t>b.t-.13&&t<b.t+.5){const u=t-(b.t-.13);opt('block',{k:1,anim:N(Math.min(u,.2),t-b.t>=0&&!b.vide?t-b.t:-1)});if(t<b.t+.42)garde=[u,t<b.t+.2?1e3:(.13+.2),b.vide?-1:t-b.t]}
    if(b.k==='saut'){const S=LB.saut(t-b.t+SAUT[0],SAUT[0]+SAUT[1],SAUT[2]);if(S){opt('idle',{breath:false,saut:S});haut=S.y}}
    if(b.k==='percer'){const d=t-b.t;if(d>-.42&&d<.75)opt('cast',{anim:K.corpsTir(d+.42,.42,.62)})}
    if(b.k==='mart'&&b.duel){if(t>b.t-.3&&t<b.t1+.3){const q={o:{},dx:0};LB.marteler.pose(q,t,b,b.duel(t),w(t,b.t-.3,b.t-.1)*(1-w(t,b.t1,b.t1+.3)));opt('hold',q.o);dx+=q.dx}}else if(b.k==='mart'&&t>b.t-MA_.AV&&t<b.t1+.4){/* le geste commun, tel quel */const e=MA_.etat(b,t);opt('hold',{k:1,...e.v.o,rot:(-.035+.075*LB.marteler.bat(b.tc,t))*e.k});dx=e.v.dx;mart=b}
    if(b.k==='tenir'&&t>b.de&&t<b.t+.22){dome=sm(w(t,b.de,b.de+.16))*(1-sm(w(t,b.t,b.t+.2)));if(t<b.t+.05)opt('hold',{anim:K.corpsDome(t-b.de,b.coups?b.coups.reduce((m,h)=>t>=h?t-h:m,-1):-1,.5*w(t,b.t-.5,b.t))})}}
  const H=F.H&&F.H.find(h=>t>=h.t&&t<h.t+h.d);let l=null;/* l'image passe : sa cape et rien d'autre */for(const h of F.passe||[]){const d=t-h;if(ps==='idle'&&d>-.05&&d<.95){const f=Sn(PI*w(d,-.05,.95));opt('idle',{breath:true,anim:{iy:1-.03*f,cape:.35*f,capeUp:.3*f,vent:1+2*f}})}}if(H){const p=H.f(t-H.t);dx=p.dx;opt('idle',{breath:false,hand:[p.hx,p.hy],sa:p.sa,L:79,glow:p.glow,anim:{q:p.q,iy:p.iy,cape:p.cape,capeUp:p.capeUp,vent:p.vent,pr:p.pr,pv:p.pv,lr:p.lr,lv:p.lv,tete:p.tete}})}
  for(const h of F.mals||(F.mal?[F.mal]:[])){const d=t-h;if(d>=0&&d<.95){dome=null;garde=null;const e=Math.exp(-d*3.2);dx=-44*(1-Math.exp(-d*9))*(1-sm(w(d,.5,.95)));ps='hurt';o={k:sm(1-w(d,.1,.95)),rot:-.2*e}}}
  if(F.tard&&t>F.tard-.13&&t<F.tard)dome=sm(w(t,F.tard-.13,F.tard-.02));else if(F.brise!=null&&t>=F.brise&&t<F.brise+.3)dome=null;
  if(F.chute&&t>F.chute){ps='down';o={}}
  c.save();c.translate(dx,0);c.fillStyle=`rgba(5,4,12,${.44-.24*haut/SAUT[2]})`;c.beginPath();c.ellipse(HX,GY+1,42-12*haut/SAUT[2],5,0,0,TAU);c.fill();const r=LB.drawWatcher(c,HX,GY,ps,a,{id:'p',lanternCol:LB.WATCHER_T.lantern.idle,...o});c.restore();if(r&&r.lx!=null)l=[r.lx+dx,r.ly];
  return{l,dome,garde,mart,dx}}
function defenses(c,F,t,a,v){if(v.mart)MA_.bouclier(c,v.mart,t,v.dx);if(v.garde)K.garde(c,HX,GY,v.garde[0],v.garde[1],{ch:v.garde[2]>=0?v.garde[2]:-1,tm:a,L:v.l});for(const b of F.beats)if(b.k==='tap'&&!b.rate&&!b.vide)K.arret(c,GARDE[0],b.y||GARDE[1],t-b.t,{sol:GY+3,seed:3+Math.round(b.t*10)%7});
  if(v.dome>0)K.dome(c,HX,GY,{a:v.dome,t:a,ca:(F.beats.find(b=>b.k==='tenir'&&t>b.de&&t<b.t+.3)||{}).ca||-.5,ch:F.beats.reduce((m,b)=>(b.coups||[]).reduce((m,h)=>t>=h&&t-h<.6?t-h:m,m),-1)});if(F.brise!=null)K.brise(c,HX,GY,RD,(t-F.brise)/LB.DOME_CRUSH,{bleu:1,ca:F.ca})}
const GU_={v:null};
guide_(()=>GU_.v);
const rang=(t,a,b)=>t>=a&&t<b;
const ACHEVE=1.4;
function acheve(c,F,t,h){if(rang(t,h-.2,h+.14)){const A=corps(F,Math.min(t,h)).lame,v=w(t,h-.2,h);bande(c,u=>mil(A,[HX+10,GY-66],u),Math.max(0,v-.8),v,30*(1-w(t,h,h+.14)),BL.slice(1),1,16)}
  if(t>=h&&t<h+2)choc(c,[HX+12,GY-66],t-h,ACHEVE,PI,321,BLC);poudre(c,HX-20,w(t,h+.7,h+1.5),10,323,.9)}
const M6=(()=>{if(SANS_.includes('M6'))return{};const M=LB.matiere,
 n=tn=>M.R[tn]?tn:EF.de(tn||'encre7'),
 fluide=(c,P,t,v,vit,nf,tn)=>M.flot(c,P.map(([x,y,a,b,e,f])=>{const m=(e+f)/2;return[x+a*m,y+b*m,a,b,Math.abs(f-e)/2]}),t,n(tn),v,vit,nf);
const FEU6=['#1c0a3e','#4a18a0','#8036ee','#b478ff','#e6c8ff','#fffbff'],
 VIF6=['#6a24dc','#8f48fa','#b980ff','#dcb8ff','#f6eaff','#ffffff'],
 BLC6=['#a868ff','#c898ff','#e4ccff','#f8f0ff','#ffffff','#ffffff'],
 ENC6=['#040209','#0a0616','#150c2a','#251645','#3d2670','#5c3f9c'];
const {H:HZ6}=M,
 cl=v=>v<0?0:v>1?1:v,
 ez=u=>{u=cl(u);return u*u*(3-2*u)},
 lp=(a,b,u)=>a+(b-a)*u,
 PI=Math.PI;
const jetFeu=(()=>{const H2=HZ6,ORL='255,196,104',gam=tn=>tn==='or'?'or':FEU6,lueur=(c,x,y,r,a,h)=>LB.da.glow(c,x,y,r,h||'140,70,255',a),masse=(c,B,tn,v)=>M.masse(c,gam(tn),B,v),grainsM=(c,tn,G,v,a)=>M.grains(c,gam(tn),G,v,a),bandeC=(c,P,t,v,f,nf,tn)=>M.flot(c,P.map(p=>[p[0],p[1],p[2],p[3],p[5]]),t,gam(tn),v,f,nf),langue=(c,x,y,a,l,s,t)=>M.langue(c,x,y,a,l,s,t,FEU6,1);
const repere=(A,F)=>{const d=Math.hypot(F[0]-A[0],F[1]-A[1])||1,x=(F[0]-A[0])/d,y=(F[1]-A[1])/d;return{d,at:(s,h)=>[A[0]+x*s-y*h,A[1]+y*s+x*h],an:Math.atan2(y,x),x,y}};
/* f(s) demi-largeur de 0 (source) à 1 (front) ; de : décalage du fil */
const filJ=(R,f,de)=>{const n=18,P=[];for(let i=0;i<=n;i++){const s=i/n,w=f(s),p=R.at(s*R.d,de?de(s):0);P.push([p[0],p[1],-R.y,R.x,-w,w])}return P};
/* une flamme couchée dans le sens (a) où elle s'en va */
const flammeJ=langue;
/* ce qui rejaillit au front : des paquets qui partent sur les côtés et reculent, des langues, des grains. tn ton, w largeur du jet, n paquets */
const rejailJ=C7C.rejailJ(H2,PI,cl,flammeJ,grainsM,masse);
/* le choc de l'arrivée : la matière s'ouvre en gerbe tout autour du point touché, d de 0 à .45 s. an : d'où elle vient */
const choc6=C7C.choc6(H2,TAU,ez,flammeJ,grainsM,masse);
const jetFeu=(c,t,A,F,w,o)=>{o=o||{};const or=!!o.or,tn=or?'or':'lum',HL=or?ORL:undefined,R=repere(A,F),d=R.d;if(d<4||w<1)return;/* à peine sorti, il n'est pas plus large que long */if(o.libre)w=Math.min(w,8+d*.42);const av=o.libre?0:1,cr=Math.min(1,d/70),W=w*(av?.86:1),
   larg=s=>(o.plein?(.72+.28*s)*lp(1,Math.pow(s,.7),Math.min(1,(o.queue||0)*5)):.26+.74*Math.pow(s,.75))*(1+.09*Math.sin(s*d*.05-t*25))*(av?1:1-.75*Math.pow(s,7)),ond=k=>s=>w*k*Math.sin(s*d*.028-t*17)*s;
  c.save();c.globalCompositeOperation='screen';for(const [q,z,k] of [[F,2.4,.3],[A,1.6,.4]])lueur(c,q[0],q[1],w*z,k,HL);c.restore();
  /* derrière : ce que le front renvoie */if(av)rejailJ(c,t,R,w*1.05*cr,tn,or?.42:.24,{or});
  bandeC(c,filJ(R,s=>W*1.12*larg(s),ond(.05)),t,or?.3:.16,620,6,tn);
  bandeC(c,filJ(R,s=>W*.8*larg(s),ond(.09)),t,or?.5:.4,820,10,tn);
  /* les langues que le vent du jet couche sur ses flancs */for(let i=0;i<18;i++){const u=(t*(1.7+.6*H2(i,941))+H2(i,942))%1,s=i%2?1:-1,p=R.at(u*d,s*W*larg(u)*(.35+.6*H2(i,943))),l=Math.min(w*1.7,18+w*(.9+.9*H2(i,944)))*Math.sin(PI*Math.min(1,u*1.1+.08));flammeJ(c,p[0],p[1],R.an+PI-s*.32,l,i+3,t,or)}
  bandeC(c,filJ(R,s=>W*.46*larg(s),ond(.13)),t,or?.76:.62,980,12,tn);bandeC(c,filJ(R,s=>W*.22*larg(s),ond(.15)),t,.96,1150,5,tn);
  const G=[];for(let i=0;i<30;i++){const u=(H2(i,951)+t*(2.4+H2(i,952)))%1,p=R.at(u*d,(H2(i,953)-.5)*2.5*W*larg(u));G.push([p[0],p[1],1.2+2.3*H2(i,954),i+t*9])}grainsM(c,tn,G,.9,.9);
  /* devant : le front bouillonne là où il bute */if(av){const B=[];for(let i=0;i<9;i++){const h=(i-4)/4,p=R.at(d-w*(.1+.2*Math.abs(h))+3*Math.sin(t*31+i*2),h*w*.62);B[i]=[p[0],p[1],w*(.34+.12*Math.sin(t*23+i*1.7))*cr]}masse(c,B,tn,.56);masse(c,B.slice(3,6).map(b=>[b[0],b[1],b[2]*.6]),tn,.9)}};

return jetFeu})();
const nerf6=(L,z)=>{const n=L.length-1,i=Math.min(n-1,Math.floor(z*n)),f=z*n-i;return[lp(L[i][0],L[i+1][0],f),lp(L[i][1],L[i+1][1],f)]},
 cote6=(L,z,d)=>{const a=nerf6(L,Math.max(0,z-.02)),b=nerf6(L,Math.min(1,z+.02)),n=Math.hypot(b[0]-a[0],b[1]-a[1])||1,p=nerf6(L,z);return[p[0]-(b[1]-a[1])/n*d,p[1]+(b[0]-a[0])/n*d]};
const rayon=(c,s,L,e,al,o)=>{if(al<=.02)return;const n=L.length-1,F=L[n],A=L[0],HZ=HZ6;if(Math.hypot(F[0]-A[0],F[1]-A[1])<12)return;c.save();c.globalAlpha*=al;
 /* des voiles sombres roulent sur ses bords */{const B=[];for(let i=0;i<22;i++){const u=(s*(1.3+.4*HZ(i,41))+HZ(i,42))%1,p=cote6(L,u,(i%2?1:-1)*e(u)*1.5*(.72+.42*HZ(i,43)));B.push([p[0],p[1],e(u)*1.5*(.34+.3*HZ(i,44))*Math.sin(PI*Math.min(1,u*.92+.08))])}M.nuage(c,ENC6,B,.3,.85)}
 /* il éclaire l'air et la dalle sous lui */c.save();c.globalCompositeOperation='screen';for(const u of [.25,.6,.95]){const p=nerf6(L,u);LB.da.glow(c,p[0],p[1],e(u)*3.2+30,'140,70,255',.5)}{const l=Math.abs(F[0]-A[0]);c.translate(lp(A[0],F[0],.55),GY+8);c.scale(1,.16);LB.da.glow(c,0,0,Math.max(150,l*.62),'176,110,255',.8+.12*Math.sin(s*23))}c.restore();
 const an=u=>{const p=nerf6(L,Math.max(0,u-.03)),q=nerf6(L,Math.min(1,u+.03));return Math.atan2(q[1]-p[1],q[0]-p[0])};
 for(let i=0;i<16;i++){const v=(s*(1.5+.8*HZ(i,71))+HZ(i,72))%1,u=.04+.94*v,d=i%2?1:-1,p=cote6(L,u,d*e(u)*.95*(.55+.45*HZ(i,74)));M.langue(c,p[0],p[1],an(u)+d*.3*(.4+.6*HZ(i,75)),(e(u)*2.1+14)*(.55+.9*HZ(i,73))*Math.sin(PI*Math.min(1,.2+v*.75)),i+31,s,FEU6,1)}
 if(o&&o.courbe){/* il épouse une courbe : les mêmes coulées, posées sur son chemin */const N=26,P=k=>{const Q=[];for(let i=0;i<=N;i++){const z=i/N,p=nerf6(L,z),a=an(z),w=e(z)*1.2*k*(1+.09*Math.sin(z*16-s*25));Q.push([p[0],p[1],-Math.sin(a),Math.cos(a),w])}return Q};for(const [k,v,f,nf] of [[1.05,.3,620,6],[.78,.45,820,10],[.46,.66,980,12],[.22,.96,1150,5]])M.flot(c,P(k),s,FEU6,v,f,nf)}else jetFeu(c,s,A,F,e(1)*1.2,o||{});
 for(let i=0;i<12;i++){const h=HZ(i,91)*2-1,a=an(1),b=s*(2.2+HZ(i,92))+HZ(i,93),v=b-Math.floor(b),r=e(1)*(.9-1.2*v),q=cote6(L,1,h*e(1)*.75);M.langue(c,q[0]-Math.cos(a)*r,q[1]-Math.sin(a)*r,a+h*.6,e(1)*(1+1.1*HZ(i,94))*Math.sin(PI*(.12+.8*v)),i+20,s,i%3?VIF6:BLC6,1)}
 {/* plus il est long, plus il porte de bouffées */const G=Math.max(3,Math.round(Math.hypot(F[0]-A[0],F[1]-A[1])/58)),B=[];for(let j=0;j<G;j++){/* jamais deux pareilles, jamais au même écart */const h0=(j+.95*HZ(j,81))/G,g=.45+1.15*HZ(j,82)*HZ(j,83)+.25*HZ(j,84),m=2+Math.floor(5*HZ(j,85)),et=(.05+.2*HZ(j,86))/G;for(let i=0;i<m;i++){const u=(s*(2.7+.0*j)+h0+et*i)%1,q=cote6(L,u,e(u)*(.6*(HZ(j*7+i,62)-.5)));B.push([q[0],q[1],e(u)*(.13+.2*HZ(j*7+i,63))*g*Math.min(1,u*6+.4)])}}M.nuage(c,BLC6,B,1,.8)}
 const P=[[],[]];for(let i=0;i<34;i++){const v=(s*(1.1+.8*HZ(i,61))+HZ(i,62))%1,u=Math.min(1,.12+.5*HZ(i,63)+.5*v),d=(HZ(i,64)<.5?-1:1)*e(u)*(.7+1.3*v*HZ(i,65)),q=cote6(L,u,d);P[i%2].push([q[0],q[1]-16*v,(1.4+2.6*HZ(i,66))*(1-v*.8),i+s*8])}M.grains(c,FEU6,P[0],.95,.95);M.grains(c,FEU6,P[1],.62,.9);c.restore()};
const jet=(c,t,A,B,l,tn,o)=>rayon(c,t,Array.from({length:9},(_,i)=>[lp(A[0],B[0],i/8),lp(A[1],B[1],i/8)]),z=>lp(Math.min(13,l*.4),l,Math.pow(z,.72)),1,o);
return{ton:n,rayon,bande:fluide,jet,choc:(c,p,u,k,tn,sd)=>tn==='or'||!M.R[tn]?EF.choc(c,p,u,k,tn,sd||1):M.boom(c,p[0],p[1],u,82*k,{ton:tn,nuit:tn,dur:.6,lu:.8,seed:(sd||1)%50,sansF:k<.8}),masse:(c,B,tn,v)=>M.masse(c,n(tn),B,v),grains:(c,tn,G,v,a)=>M.grains(c,n(tn),G,v,a),jets:(c,p,u,k,v,sd,an,ou,tn)=>EF.eclats(c,p,u,k,v,sd,an,ou,tn),reste:(c,A,B,d,l,tn,sd)=>{if(d>0&&d<1.1)for(let i=0;i<4;i++)M.bouffee(c,n(tn),A[0]+(B[0]-A[0])*(i+.5)/4,A[1]+(B[1]-A[1])*(i+.5)/4+l*.4,d,l*1.7,l*.9,sd+i,{dur:.75+.1*i,v:.3,a:.7,g:8})}}})();
const EF=(()=>{if(SANS_.includes('EF'))return{};const M=LB.matiere,
 N6=[0,1,2,3,4,5],
 R=C7C.R_3(),
 ton=n=>R[n];
const marbre=(a,b)=>N6.map(i=>'#'+T('marbre',a+b*i).match(/[\d.]+/g).slice(0,3).map(v=>Math.round(v).toString(16).padStart(2,'0')).join('')),
 pierre=()=>R.pierre7||(R.dalle7=marbre(.04,.115),M.sol.n=R.pierre7=marbre(.08,.17));
const de=n=>(pierre(),ton(n));
const choc=C7C.choc(GY,HX,M,R,de);
const coup=(c,p,u,k,an,sd)=>{pierre();if(k<1.5)return K.coup(c,u,p,k,sd,an,GY+6,R.acier);/* le très grand coup d'un contre : la même explosion, ses éclats gardent leur taille */if(u<0||u>1.4)return;M.boom(c,p[0],p[1],u,116*k,{ton:'or',bord:'feu',nuit:R.pierre7,dur:.7,seed:3+(sd|0)%7});M.eclats(c,p[0],p[1],u,26,620,sd,{n:R.acier,sol:GY+6,s:1.1,vie:1.3})};
const caillou=(c,i,x,y,a,s,couche)=>{c.save();c.translate(x,y);c.scale(1,1-.34*couche);M.eclat(c,de('dalle7'),i,0,0,a,s);c.restore()};
const eclats=C7C.eclats(Cs,GY,HZ,M,Sn,de);
const GAMME6=n=>{const r=de(n);return typeof r==='string'?M.R[r]:r};
const bandeC=(c,P,t,v,f,nf,tn,large)=>LB.passe.voiles(c,P,t,GAMME6(tn),v,f,nf,large);
const flot=C7C.flot(HZ,M,PI,Sn,bandeC,cl,de,lp);
const boule=(c,tn,x,y,r,t,k,h)=>{const n=de(tn==='lum7'?'blanc7':tn);lueur(c,x,y,r*3,h,.5);M.boule(c,n,x,y,r,t,7);M.bouleDessus(c,n,x,y,r,t,7,k)};
const traine=(c,P,e,tn,t)=>{if(e>1.5&&Math.hypot(P[0][0]-P[P.length-1][0],P[0][1]-P[P.length-1][1])>8)flot(c,v=>surP(P,v),v=>e*(.12+.88*v),0,1,t,tn,{nf:10,nl:tn==='or'?4:0,vit:640,clair:tn==='encre7'?.42:.6})};
return{boule,traine,bras:(c,tn,x,y,r,R,t,a)=>M.bras(c,de(tn),x,y,r,R,t,a),grains:(c,tn,G,v,a)=>M.grains(c,de(tn),G,v,a),de,caillou,choc,coup,eclats,flot,nuage:(c,tn,B,v,a)=>M.nuage(c,de(tn),B,v,a),poussiere:(c,x,y,d,l,h,sd,o)=>{pierre();M.poussiere(c,x,y,d,l,h,sd,o)},bouffee:(c,tn,x,y,d,l,h,sd,o)=>M.bouffee(c,de(tn),x,y,d,l,h,sd,o)}})();
const MA=(()=>{if(SANS_.includes('MA'))return{};const {T,cl,lp,poly,ligne}=K6,
 U=1.18/.924,
 TAU=Math.PI*2,
 HZ=(i,s)=>{const v=Math.sin(i*127.1+s*311.7)*43758.5453;return v-Math.floor(v)},
 sm=x=>{x=cl(x);return x*x*(3-2*x)},
 w=(t,a,b)=>cl((t-a)/(b-a));
const ecran=p=>SL.pj(p[0]*U,p[1]*U,p[2]*U);
const EST=SL.EC.map(v=>v/U),
 sol=(x,z)=>{const d=Math.hypot(x-EST[0],z-EST[1])*U;return(d<112?28:d<150?14:0)/U};
const TOE=-28,
 TAL=12,
 tour=th=>{const p=th<0?TOE:TAL;return[p-p*Math.cos(th),-p*Math.sin(th)]};
const courbe=(K,t)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0])return lp(K[i-1][1],K[i][1],sm((t-K[i-1][0])/(K[i][0]-K[i-1][0])));return K[K.length-1][1]};
function pied(L,t){const R=pied_(L,t);if(L.sus){const s=L.sus(t);R.x+=s[0];R.h+=s[1];R.th-=.55*cl(s[1]/22)}return R}
function pied_(L,t){let q=L[0],th=0,x=q[0],z=q[1],h=sol(x,z);const N=L.length;for(let i=1;i<N;i++){const [a,b,X,Z,lev]=L[i],d=b-a,x0=i>1?L[i-1][2]:L[0][0],z0=i>1?L[i-1][3]:L[0][1],fort=(L.roule||1)*Math.min(1,Math.hypot(X-x0,Z-z0)/45);
  if(t<a-.36)break;const ha=sol(x0,z0),hb=sol(X,Z);if(t<a){th=-.5*fort*sm(w(t,a-.36,a));x=x0;z=z0;h=ha;break}
  if(t<b){const u=(t-a)/d,e=sm(Math.pow(u,1.05));x=lp(x0,X,e);z=lp(z0,Z,e);h=lp(ha,hb,ha>hb?sm(w(u,.42,1)):sm(w(u,0,.5)))+(lev||6)*Math.sin(Math.PI*u);th=fort*courbe([[0,-.5],[.34,-.3],[.68,.06],[1,.24]],u);break}
  x=X;z=Z;h=hb;if(t<b+.17)th=.24*fort*(1-sm(w(t,b,b+.17)))}
 return{x,z,h,th}}
function bake(F){const HZ_=60,A=new Map(),M=new Map(),Y=new Map(),L=[],memo=(C,i,f)=>{i=Math.max(0,i);let v=C.get(i);if(!v)C.set(i,v=f(i));return v},
 brut=i=>memo(A,i,i=>{const t=i/HZ_,a=pied(F.L[0],t),z=pied(F.L[1],t);return[a,z,(a.x+z.x)/2,(a.z+z.z)/2]}),
 moy=(r,f)=>{let s=0,g=0;for(let j=-r;j<=r;j++){const v=1+Math.cos(Math.PI*j/(r+1));s+=v*f(j);g+=v}return s/g},
 /* le corps ne s'arrête jamais tout à fait entre deux pas : son poids le porte */milieu=i=>memo(M,i,i=>{const x=moy(17,j=>brut(i+j)[2]),z=moy(17,j=>brut(i+j)[3]);let H=-1e9;for(const [f,dh] of [[brut(i)[0],-8],[brut(i)[1],11]]){const o=tour(f.th),dx=f.x+o[0]-(x+dh+3),y=f.h+14-o[1];H=Math.max(H,-(y+Math.sqrt(Math.max(400,95*95-dx*dx))))}return{x,z,hb:H-9}}),
 place=i=>memo(Y,i,i=>({x:milieu(i).x,z:milieu(i).z,by:moy(7,j=>milieu(i+j).hb)})),
 lu=t=>{const f=Math.max(0,t)*HZ_,i=Math.floor(f),k=f-i,a=place(i),z=place(i+1);return{x:lp(a.x,z.x,k),z:lp(a.z,z.z,k),by:lp(a.by,z.by,k)}},
 vide=t=>{for(const C of [A,M,Y])for(const i of C.keys())if(i>=t*HZ_-30||i<t*HZ_-600)C.delete(i)};
 return{lire(t){const g=lu(t);for(const d of L){const k=t<d.t?sm(w(t,d.t-.4,d.t)):1-sm(w(t,d.t,d.t+.35));if(k>0)for(const n of ['x','z','by'])g[n]+=d[n]*k}return g},
  refait(t,f){const a=this.lire(t);while(L.length&&L[0].t<t-1.5)L.shift();f();vide(t);const b=this.lire(t);L.push({t,x:a.x-b.x,z:a.z-b.z,by:a.by-b.by})}}}
const lire=(b,t)=>b.lire(t);
const taille=(a,av)=>{const h=.34*av;return[h,1.08*(a-h)]};
US.taille=taille;
US.VE=42;
US.g=h=>sm(h/US.VE);
US.G=h=>{const u=Math.min(1,h/US.VE);return US.VE*(u*u*u-u*u*u*u/2)+Math.max(0,h-US.VE)};
const pose=C7C.pose(U,US,ecran,lire,lp,pied,sol,taille,tour);
const NB=21,
 NN=22,
 DT=1/120;
const col=v=>{const a=lp(-2.75,1.05,v);/* tour des épaules, vu de dessus */const x=8+24*Math.cos(a*.5-.05)*(1-.55*Math.abs(a/2.75)**3),z=lp(-23,19,Math.pow(v,.9));return[lp(lp(-15,x,sm(v*2.2)),15,sm((v-.72)/.28)),-66-4*Math.sin(Math.PI*v),z+3*v*v]};
const DI=12,
 DJ=5,
 fendu=(F,t)=>F.us?F.us(t)>1:false;
const CUT=10,
 DENT=n=>{const u=n/3;return .15+1.25*HZ(n,83)*(n%2?1:.35)+1.5*Math.max(0,1-Math.abs(u-13.4)/1.5)+1.7*Math.max(0,1-Math.abs(u-6.2)/1.1)+1.1*Math.max(0,1-Math.abs(u-17.6)/.8)},
 dent=u=>{const n=Math.floor(u*3),k=u*3-n;return lp(DENT(n),DENT(n+1),k)},
 coupee=(F,t)=>!!(F.court||F.cut&&F.cut(t));
const longueur=v=>lp(172,244,Math.pow(Math.sin(Math.PI*cl(v*.86+.07)),1.4));
const TIEDE=new Map();
function tisse(F){const pts=NB*NN,X=new Float64Array(pts*3),P=new Float64Array(pts*3),id=(i,j)=>(i*NN+j)*3,ancre=(t)=>{const p=pose(F,t);p.C=[];for(let i=0;i<NB;i++){const c=col(i/(NB-1));p.C.push(p.V(c[0],c[1],c[2]))}return p};
 const L=[];for(let i=0;i<NB;i++)L.push(longueur(i/(NB-1))/(NN-1));const LG=new Map(),larg=(i,j)=>{const k=i*64+j+(F.court?4096:0);let v=LG.get(k);if(v==null)LG.set(k,v=larg_(i,j));return v},larg_=(i,j)=>{const a=col(i/(NB-1)),b=col((i+1)/(NB-1)),d=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);return lp(d*1.05,F.court?34:23,Math.pow(j/(NN-1),.85))};
 let p=ancre(0);for(let i=0;i<NB;i++)for(let j=0;j<NN;j++){const k=id(i,j),c=p.C[i];/* assis, il l'a étalé : du siège sur les marches, vers nous et derrière lui */const v=i/(NB-1),d=j*L[i];X[k]=P[k]=c[0]+Math.min(d*.34,34);X[k+1]=P[k+1]=c[1]-Math.max(0,d-30)*.55;X[k+2]=P[k+2]=c[2]+Math.min(d*.3,16)*v}
 /* la chaîne */const NC=46,cx=new Float64Array(NC*3),cp=new Float64Array(NC*3),bout=[SL.TROU[0]/U,2,(1100-1100*132/(SL.TROU[1]-330))/U],ep=q=>q.V(43+(q.q.tw||0),-62+(q.q.rl||0),14);{const e=ep(p);for(let i=0;i<NC;i++)for(let d=0;d<3;d++)cx[i*3+d]=cp[i*3+d]=lp(e[d],bout[d],i/(NC-1))}
 /* la chaîne monte les marches de l'estrade en pente douce : sur une arête vive, un maillon saute d'une marche à l'autre */const pente=(x,z)=>{const d=Math.hypot(x-EST[0],z-EST[1])*U;return(14*(1-sm((d-108)/26))+14*(1-sm((d-146)/26)))/U};
 /* le tabard : deux lisières de longueur fixe. Chacune part de la ceinture, tend jusqu'à son genou si le genou pousse, puis pend. p1, v1 : l'angle du haut ; p2, v2 : celui du bas ; zéro, droit vers le sol, plus vers l'avant */const NP=25,LT=78,tb=[0,1].map(()=>({p1:0,v1:0,p2:0,v2:0}));let neuf=1,vx0=0,ax_=0,gx0=null;
 const tabard=p=>{const gx=p.g.x;{const v=gx0==null?0:(gx-gx0)/DT;ax_+=((v-vx0)/DT-ax_)*.08;vx0=v;gx0=gx}
  const S=tb.map((B,e)=>{const A=e?p.V(12,3,0):p.V(-17,2,0),a0=[A[0]-gx,-A[1]],/* l'étoffe sort de la ceinture dans l'axe du ventre, puis tourne sur la cuisse */a=[a0[0]-5*Math.sin(p.a),a0[1]+5*Math.cos(p.a)],h=[p.bx+(e?11:-8),p.by+6],an=PR.chev(e?p.pp:p.pl),k=PR.genou(h,an),l=Math.hypot(k[0]-h[0],k[1]-h[1])||1,nx=-(k[1]-h[1])/l,ny=(k[0]-h[0])/l,R=e?lp(-5,9,cl(-ny*1.25)):lp(8,10,cl(-ny)),K=[k[0]+nx*R,k[1]+ny*R];
   const d=Math.min(LT-8,Math.max(30,Math.hypot(K[0]-a[0],K[1]-a[1]))),q1=Math.atan2(a[0]-K[0],K[1]-a[1]),/* le devant du tibia */q2=Math.atan2(k[0]-an[0],an[1]-k[1])-(e?.12:.04);
   /* un pendule lourd, retenu par la jambe : elle le pousse, elle ne le tire jamais */const pend=(f,v,w2,am,mi,sx)=>{let V=v+(-w2*Math.sin(f)+sx*Math.cos(f)-am*v)*DT,F_=f+V*DT;if(F_<mi){const g=(mi-F_)*.14;F_+=g;V=Math.max(V,Math.min(4,g/DT*.35))}return[F_,V]};
   if(neuf){B.p1=q1;B.p2=Math.max(0,q2)}[B.p1,B.v1]=pend(B.p1,B.v1,24,6.5,q1,-Math.max(-2.5,Math.min(2.5,ax_/90))*-1);[B.p2,B.v2]=pend(B.p2,B.v2,34,6,Math.max(-.5,Math.min(q2,B.p1)),-B.v1*.9);B.p1=Math.min(B.p1,Math.max(q1,1.1));
   return{a:a0,d,B}});neuf=0;
  const trace=()=>S.map(({a,d,B})=>{const P=[a.slice()],ds=LT/(NP-1);let x=a[0],y=a[1];for(let i=1;i<NP;i++){const s=(i-.5)*ds,f=lp(p.a,lp(B.p1,B.p2,sm((s-d+11)/22)),sm(s/13));x-=Math.sin(f)*ds;y+=Math.cos(f)*ds;P.push([x,y])}return P});
  /* les deux bords tiennent à la même étoffe : sa largeur ne change jamais d'un coup, assis il la pose à plat sur ses deux cuisses */{const [A,Z]=S,q=1-sm(p.S*3),tire=(v,a,b)=>Math.max(-.03,Math.min(.03,(v<a?a-v:v>b?b-v:0)*.12))*q,l=29*Math.cos(A.B.p1),d=A.d,e=tire(A.B.p1-Z.B.p1,(23-l)/d,(36-l)/d);A.B.p1+=e*.4;Z.B.p1-=e*.6;const r=Math.max(18,LT-d),m=(P=>{const n=NP-1,f=A.B.p2;return(P[1][n][0]-P[0][n][0])*Math.cos(f)+(P[1][n][1]-P[0][n][1])*Math.sin(f)})(trace()),k=Math.max(-.03,Math.min(.03,(m<25?25-m:m>37?37-m:0)/r*.12))*q;A.B.p2+=k*.5;Z.B.p2-=k*.5}
  const P=trace();
  return Float32Array.from(P.flatMap(L=>L.flat()))};
 const PRE=F.pre||4,FR=30,out=[],G=760,N0=Math.round(PRE/DT),K0=F.mou?null:JSON.stringify([F.pre,F.debout,F.court,F.lourd,coupee(F,0),fendu(F,0),SL.TROU,ep(p),p]),W0=[X,P,cx,cp];/* l'étoffe se pose avant le premier instant : pour une même pose de départ ce repos est toujours le même, calculé une fois (tiede : n pas à la fois), puis repris */
 let s=0;const pas=()=>{const t=s*DT-PRE;p=ancre(Math.max(0,t));const pan=tabard(p);const NJ=F.court?CUT+1:NN,casse=coupee(F,Math.max(0,t)),ouvert=fendu(F,Math.max(0,t)),siege=p.S>.02,ouvre=sm(w(t,F.debout-.4,F.debout+2.4)),hx=p.V(0,0,0),dais=28/U,air=F.lourd?.984:.9972,vm=F.lourd?1.9+1.9*Math.max(...[0,.15,.3,.45].map(d=>F.L[0].sus?cl(F.L[0].sus(Math.max(0,t-d))[1]/14):0)):4,vh=F.lourd?.4:4;/* au combat, ses gestes sont vifs : l'étoffe reste lourde, elle ne s'envole pas et ne se met pas en boule */
  for(let k=0;k<pts*3;k+=3){if(k/3%NN>=NJ)continue;for(let d=0;d<3;d++){const v=Math.max(-vm,Math.min(d===1?vh:vm,(X[k+d]-P[k+d])*air));P[k+d]=X[k+d];X[k+d]+=v}X[k+1]-=G*DT*DT;/* l'air de la salle */X[k]+=Math.sin(t*1.1+k*.013)*2.2*DT*DT*(k/3%NN)}
  for(let it=0;it<9;it++){for(let i=0;i<NB;i++){let k=id(i,0);X[k]=p.C[i][0];X[k+1]=p.C[i][1];X[k+2]=p.C[i][2];for(let j=1;j<NJ;j++){if(casse&&j===CUT+1)continue;const a=id(i,j-1),b=id(i,j),x=X[b]-X[a],y=X[b+1]-X[a+1],z=X[b+2]-X[a+2],d=Math.hypot(x,y,z)||1,e=(d-L[i])/d*(j===1?1:.5),f=j===1?0:e;X[b]-=x*e;X[b+1]-=y*e;X[b+2]-=z*e;X[a]+=x*f;X[a+1]+=y*f;X[a+2]+=z*f}}
   for(let i=0;i<NB-1;i++)for(let j=1;j<NJ;j++){if(ouvert&&j>DJ+1&&i>=DI&&i<DI+3)continue;const a=id(i,j),b=id(i+1,j),x=X[b]-X[a],y=X[b+1]-X[a+1],z=X[b+2]-X[a+2],d=Math.hypot(x,y,z)||1,l=larg(i,j),e=d>l?(d-l)/d*.4:d<l*.82?(d-l*.82)/d*.22:0;X[a]+=x*e;X[a+1]+=y*e;X[a+2]+=z*e;X[b]-=x*e;X[b+1]-=y*e;X[b+2]-=z*e}
   for(let k=0;k<pts*3;k+=3){if(k/3%NN>=NJ)continue;/* le corps, le siège, le sol */const y=X[k+1],top=hx[1]+58,bas=ouvre*cl((hx[1]+30-y)/130),x0=hx[0]+lp(6,36,bas),dx=(X[k]-x0)/lp(21,56,bas),dz=(X[k+2]-hx[2])/lp(17,30,bas),r=dx*dx+dz*dz;if(y<top&&r<1){const e=1/Math.sqrt(r||1e-4);const ex=(X[k]-x0)*(Math.min(e,3)-1),ez=(X[k+2]-hx[2])*(Math.min(e,3)-1);X[k]+=ex;X[k+2]+=ez;P[k]+=ex*.9;P[k+2]+=ez*.9}
    if(F.debout>0){/* le trône reste là : l'étoffe en glisse, elle ne le traverse pas */const a=EST[0]-30,b=EST[0]+46,c=EST[1]-34,e=EST[1]+22,H=dais+44;if(X[k]>a&&X[k]<b&&X[k+2]>c&&X[k+2]<e&&y<H&&y>dais){/* il sort par la face la plus proche */const u=H-y,v=e-X[k+2],w_=X[k]-a;if(u<=v&&u<=w_){X[k+1]=H;P[k+1]=H;P[k]+=(X[k]-P[k])*.2;P[k+2]+=(X[k+2]-P[k+2])*.2}else if(v<=w_){X[k+2]=e;P[k+2]=e}else{X[k]=a;P[k]=a}}}
    {/* lourd, tenu aux épaules : le dos du manteau reste dans son dos */const v=(k/3/NN|0)/(NB-1),q=k/3%NN;if(q>1){const m=hx[0]+lp(-32,8+40*bas,sm(v/.4)),d=m-X[k];if(d>0){X[k]+=d*.3;P[k]+=d*.29}}}
    {const q=k/3%NN,g=q>NN*.5?1-cl((X[k+1]-sol(X[k],X[k+2])-2)/30):0;if(g>0){const v=(k/3/NN|0)/(NB-1),z=hx[2]+lp(-58,40,v)*(q/NN),d=(z-X[k+2])*.012*g;X[k+2]+=d;P[k+2]+=d}}
    const h=sol(X[k],X[k+2])+.6+.9*((k/3/NN|0)%2);if(X[k+1]<h){X[k+1]=h;if(it===6){P[k]=lp(P[k],X[k],.16);P[k+2]=lp(P[k+2],X[k+2],.16);P[k+1]=h}}}}
  /* chaîne : elle glisse dans le collier, la bête en garde le mou */const e=ep(p);{/* elle passe sur le bord du collier, du côté où il est */const r=(SL.TROU[2]-4)/U;bout[0]=SL.TROU[0]/U+Math.max(-r,Math.min(r,(e[0]-SL.TROU[0]/U)*.5))}const D=(Math.hypot(e[0]-bout[0],e[1]-bout[1],e[2]-bout[2])*1.02+(F.mou?F.mou(t):3))/(NC-1);for(let i=0;i<NC*3;i+=3){for(let d=0;d<3;d++){/* du fer : il ne rebondit pas, il ne file jamais plus vite que la main qui le tire */const v=Math.max(-2.2,Math.min(2.2,(cx[i+d]-cp[i+d])*(t<0?.9:.975)));cp[i+d]=cx[i+d];cx[i+d]+=v}cx[i+1]-=G*1.3*DT*DT}
  for(let it=0;it<26;it++){for(let d=0;d<3;d++){cx[d]=e[d];cx[(NC-1)*3+d]=bout[d]}for(let q=1;q<NC;q++){const i=it%2?NC-q:q,a=i*3-3,b=i*3,x=cx[b]-cx[a],y=cx[b+1]-cx[a+1],z=cx[b+2]-cx[a+2],d=Math.hypot(x,y,z)||1,f=(d-D)/d,wa=i===1?0:i===NC-1?1:.5;cx[a]+=x*f*wa;cx[a+1]+=y*f*wa;cx[a+2]+=z*f*wa;cx[b]-=x*f*(1-wa);cx[b+1]-=y*f*(1-wa);cx[b+2]-=z*f*(1-wa)}
   for(let i=3;i<NC*3-3;i+=3){const h=pente(cx[i],cx[i+2])+1.6;if(cx[i+1]<h){cx[i+1]=h;if(it===25){cp[i]=lp(cp[i],cx[i],.7);cp[i+2]=lp(cp[i+2],cx[i+2],.7);cp[i+1]=h}}}/* elle ne se plie pas en paquet : un maillon garde ses distances avec le second */for(let i=1;i<NC-2;i++){const a=i*3-3,b=i*3+3,x=cx[b]-cx[a],y=cx[b+1]-cx[a+1],z=cx[b+2]-cx[a+2],d=Math.hypot(x,y,z)||1,f=d<D*1.75?(d-D*1.75)/d*.3:0;if(i>1){cx[a]+=x*f;cx[a+1]+=y*f;cx[a+2]+=z*f}if(i<NC-3){cx[b]-=x*f;cx[b+1]-=y*f;cx[b+2]-=z*f}}}
  if(t>=-1e-6&&Math.round(t/DT)%(120/FR)===0)out.push([Float32Array.from(X),Float32Array.from(cx),pan]);if(++s===N0&&K0){TIEDE.size>5&&TIEDE.delete(TIEDE.keys().next().value);TIEDE.set(K0,{a:W0.map(a=>a.slice()),tb:tb.map(o=>({...o})),v:[neuf,vx0,ax_,gx0]})}};
 {const d=K0&&TIEDE.get(K0);if(d){W0.forEach((a,i)=>a.set(d.a[i]));tb.forEach((o,i)=>Object.assign(o,d.tb[i]));[neuf,vx0,ax_,gx0]=d.v;s=N0}}
 return{FR,out,NC,vieux:0,tiede(n){while(n-->0&&s<N0)pas();return s>=N0},va(t){const fin=Math.floor(Math.max(0,t)*FR)+1;while(out.length<=fin+1)pas();while(this.vieux<fin-3*FR)out[this.vieux++]=null}}}
const image=(b,t,q)=>{b.va(t);const f=Math.max(0,Math.min(b.out.length-1.001,t*b.FR)),i=Math.floor(f),k=f-i,A=b.out[i][q],Z=b.out[i+1][q],n=A.length/3,R=[];for(let j=0;j<n;j++)R.push(ecran([lp(A[j*3],Z[j*3],k),lp(A[j*3+1],Z[j*3+1],k),lp(A[j*3+2],Z[j*3+2],k)]));return R};
const monde=(b,t)=>{b.va(t);const i=Math.max(0,Math.min(b.out.length-1,Math.round(t*b.FR)));return b.out[i][0]};
const haut=(M,i,j)=>{const q=(i*NN+j)*3;return M[q+1]-sol(M[q],M[q+2])};
const traine=C7C.traine(NB,NN,T,cl,haut,ligne,lp);
function pose_(E,M){for(let n=0;n<4;n++){const R=E.map(p=>p.slice());for(let i=0;i<NB;i++)for(let j=NN>>1;j<NN;j++){const k=sm(1-(haut(M,i,j)-8)/26);if(k<=0)continue;let y=0,g=0;for(const [a,b] of [[i-1,j],[i+1,j],[i,j-1],[i,j+1],[i-2,j],[i+2,j]])if(a>=0&&a<NB&&b>=0&&b<NN){y+=R[a*NN+b][1];g++}E[i*NN+j][1]=lp(R[i*NN+j][1],Math.max(R[i*NN+j][1],y/g),k*.8)}}return E}
const reste=C7C.reste(DI,DJ,HZ,T,ligne,lp,sm);
const dechire=C7C.dechire(CUT,HZ,NB,T,dent,ligne,lp);
function peint(c,F,t){if(!coupee(F,t))return pans(c,F,t,0,NN-1);if(!F.court)pans(c,F,t,CUT+1,NN-1);pans(c,F,t,0,CUT)}
function pans(c,F,t,J0,J1){const court=J1===CUT,fd=!F.court&&!J0&&fendu(F,t),M=monde(F.t,t),E=court?image(F.t,t,0):pose_(image(F.t,t,0),M),e=(i,j)=>E[i*NN+j],sc=e(8,0)[2],ench=[],envers=[];
 for(let i=0;i<NB-1;i++){/* chaque lé, coupé là où il se retourne : pendu on voit la doublure, couché on voit l'étoffe */const S=[];for(let j=J0;j<J1;j++){const A=e(i,j),B_=e(i+1,j),C=e(i,j+1),D=e(i+1,j+1);S[j]=((B_[0]-A[0])*(C[1]-A[1])-(B_[1]-A[1])*(C[0]-A[0])+(B_[0]-D[0])*(D[1]-C[1])-(B_[1]-D[1])*(D[0]-C[0]));/* couché, on n'en voit que le dessus */if(S[j]>0&&Math.max(haut(M,i,j),haut(M,i,j+1),haut(M,i+1,j),haut(M,i+1,j+1))<12)S[j]=-S[j]}
  const run=[];let a=J0;for(let j=J0+1;j<=J1;j++)if(j===J1||(S[j]>0)!==(S[a]>0)){let s=0;for(let k=a;k<j;k++)s+=S[k];if(s>0){/* couché au sol, on n'en voit que le dessus */let H=0;for(let k=a;k<=j;k++){const q=(i*NN+k)*3;H=Math.max(H,M[q+1]-sol(M[q],M[q+2]))}if(H<5)s=-s}run.push([a,j,s]);a=j}/* un repli minuscule suit son voisin */for(let k=run.length-1;k>=0;k--)if(run.length>1&&(run[k][1]-run[k][0]<3||Math.abs(run[k][2])<24*sc)){const v=k?k-1:1,r=run[k],n=run[v];run[v]=[Math.min(r[0],n[0]),Math.max(r[1],n[1]),Math.abs(r[2])>Math.abs(n[2])?r[2]:n[2]];run.splice(k,1)}
  for(const [a,b,s] of run)ench.push({i,a,b,dos:s>0});envers.push(run.length?run[run.length-1][2]>0:false)}
 /* l'ourlet : galon d'or dans l'étoffe, un liseré bleu au bord ; peint avec son lé, pour que les lés plus proches le couvrent */
 /* la doublure porte le même galon, vu de dos : du talon au pan du fond, l'ourlet ne s'interrompt jamais et pose sur la pierre */const ourletD=i=>{const q=(j,k)=>{const A=e(j,NN-1),B_=e(j,NN-2);return[lp(A[0],B_[0],k),lp(A[1],B_[1],k)]};if(haut(M,i,NN-1)<6){ligne(c,[q(i,0),q(i+1,0)].map(p=>[p[0]+.6*sc,p[1]+2.2*sc]),'rgba(8,7,26,.55)',3.4*sc)}poly(c,[q(i,0),q(i+1,0),q(i+1,.42),q(i,.42)],T('or7',i%2?.5:.38));ligne(c,[q(i,.08),q(i+1,.08)],T('or7',.72),1.1*sc)};
 const ourlet=i=>{if(envers[i]||haut(M,i,NN-1)<5||haut(M,i+1,NN-1)<5)return;const q=(i,k)=>{const A=e(i,NN-1),B_=e(i,NN-2);return[lp(A[0],B_[0],k),lp(A[1],B_[1],k)]};poly(c,[q(i,.5),q(i+1,.5),q(i+1,.85),q(i,.85)],T('or7',i%2?.72:.44));ligne(c,[q(i,0),q(i+1,0)],T('nuit',.4),1.6*sc)};
 let bord=null;for(const pass of [1,0]){if(!pass&&!court)bord=traine(c,E,M,sc);for(const {i,a,b,dos} of ench){if((dos?1:0)!==pass||J0&&fendu(F,t)&&i>=DI&&i<DI+3)continue;const D=[],G=[];for(let j=a;j<=b;j++){D.push(e(i,j));G.push(e(i+1,j))}
  const n=b-a,m=[(D[0][0]+G[0][0])/2,(D[0][1]+G[0][1])/2],z=[(D[n][0]+G[n][0])/2,(D[n][1]+G[n][1])/2],g=c.createLinearGradient(m[0],m[1],z[0]+.01,z[1]+.01),s=dos?-1:1;
  for(let k=0;k<=n;k+=Math.max(1,Math.min(2,n-k||1))){const J=Math.min(a+k,NN-2),u=k/n,p=(i*NN+J)*3,q=((i+1)*NN+J)*3,d=(i*NN+J+1)*3,ux=M[q]-M[p],uy=M[q+1]-M[p+1],uz=M[q+2]-M[p+2],vx=M[d]-M[p],vy=M[d+1]-M[p+1],vz=M[d+2]-M[p+2];let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;
   const pl=(i%2?.09:-.07)*Math.min(1,J/NN*2.5),li=Math.max(0,s*(-.42*nx+.84*nz)+.5*Math.abs(ny)),v=.1*J/NN;g.addColorStop(cl(u),dos?T('nuit',cl(.2+.26*li+pl)):T('ivoire',cl((court?.47:.3)+(court?.42:.52)*li+pl-v)))}
  c.fillStyle=g;c.strokeStyle=g;c.lineWidth=.8*sc;c.lineJoin='round';const plein=(D,G)=>{c.beginPath();D.forEach((p,j)=>j?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));for(let j=n;j>=0;j--)c.lineTo(G[j][0],G[j][1]);c.closePath();c.fill();c.stroke()};if(fd&&i===DI+1&&b>DJ){const q=DJ+2-a;if(q>1){const h=G.slice(0,q),l=D.slice(0,q);D.length=G.length=0;D.push(...l);G.push(...h);c.beginPath();l.concat(h.reverse()).forEach((p,k)=>k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()}continue}if(fd&&(i===DI||i===DI+2)&&b>DJ){reste(c,i,a,D,G,sc,plein);continue}if(court&&b===CUT){dechire(c,e,i,a,sc,dos);continue}plein(D,G);
  const LI=dos?[]:D.slice(a?0:2).filter((p,k)=>{const q=(i*NN+a+(a?0:2)+k)*3;return M[q+1]-sol(M[q],M[q+2])>3});if(LI.length>1)ligne(c,LI,T('ivoire',i%2?.96:.2,i%2?.5:.42),(i%2?1:1.3)*sc);if(!court&&b===NN-1)dos?ourletD(i):ourlet(i)}}
 /* le galon du bord descend jusqu'à l'ourlet et s'y fond */const P=[];for(let j=J0;j<=J1;j++){if(court&&j>CUT-dent(NB-1))break;P.push(e(NB-1,j));if(j>NN*.6&&haut(M,NB-1,j)<5)break}{const z=P[P.length-1],y=bord&&z&&bord(z[0]);if(y!=null&&y>z[1])P.push([lp(z[0],P[P.length-2][0],-.3),y-1.2*sc])}ligne(c,P,T('or7',.3),2.6*sc);ligne(c,P.map(p=>[p[0]-.5*sc,p[1]]),T('or7',.78),1.3*sc)}
const ombre=C7C.ombre(CUT,NB,NN,TAU,U,cl,coupee,ecran,image,monde,pied,pose,sm,sol,w);
const pan=(F,t)=>{const b=F.t;b.va(t);const f=Math.max(0,Math.min(b.out.length-1.001,t*b.FR)),i=Math.floor(f),k=f-i,A=b.out[i][2],Z=b.out[i+1][2],n=A.length/4;return[0,1].map(e=>Array.from({length:n},(_,j)=>[0,1].map(d=>{const o=(e*n+j)*2+d;return lp(A[o],Z[o],k)})))};
const file=(F,t)=>image(F.t,t,1);
function balance(F){const A=[];let a=0,v=0,m1=null,m2=null,i=0;const pas=()=>{const p=pose(F,i/120),x=p.g.x+p.q.x;if(m2!=null){const acc=(x-2*m1+m2)*14400;v+=(-26*Math.sin(a)-cl(Math.abs(acc)/500)*Math.sign(acc)*2.9-1.8*v)/120;a+=v/120}m2=m1;m1=x;A.push(a);i++};return t=>{const k=Math.max(0,Math.round(t*120));while(A.length<=k)pas();return A[k]}}
const paresse=F=>{const N=['b','t','bal'];for(const k of N)Object.defineProperty(F,k,{configurable:true,get(){for(const n of N)delete F[n];monter(F);return F[k]}});return F};
function monter(F){F.b=bake(F);F.t=tisse(F);F.bal=balance(F);return F}
return{U,coupee,ecran,sol,allant:(F,t)=>Math.abs(lire(F.b,t+.06).x-lire(F.b,Math.max(0,t-.06)).x)/.12,pose,monter,paresse,peint,ombre,pan,file,EST,sm,w,courbe}})();
const ARM=(()=>{if(SANS_.includes('ARM'))return{};const {T,piece,cale,pose,ligne,poly,cl,lp}=K6,
 {sm,w,ecran,sol,EST,courbe}=MA,
 PI2=PI/2;
const Q=[];
const signe=(c,x,y,s,v,a)=>{c.save();c.translate(x,y);c.rotate(a==null?PI2:a);K7.embleme(c,0,0,s,v);c.restore()};
const cuir=(c,a,b,r)=>{piece(c,`M${a} ${-r}Q${(a+b)/2} ${-r*1.18} ${b} ${-r}L${b} ${r}Q${(a+b)/2} ${r*1.18} ${a} ${r}Z`,.3,{r:'brun',w:1.6,n:4,t:.4});for(let x=a+3;x<b-1;x+=4.4){ligne(c,[[x-1.4,-r],[x+.4,0],[x+1.6,r]],T('or7',.2),1.7);ligne(c,[[x-1.6,-r],[x,-.4]],T('or7',.74),.9)}};
const hampe=(c,a,b,r)=>{piece(c,`M${a} ${-r}L${b} ${-r}L${b} ${r}L${a} ${r}Z`,.4,{r:'brun',w:1.5,n:4,t:.5});ligne(c,[[a+1,-r*.45],[b-1,-r*.45]],T('brun',.78,.55),1);for(let x=a+9;x<b-6;x+=17){ligne(c,[[x,-r*.1],[x+8,r*.15]],T('brun',.1,.6),.8)}};
const virole=(c,x,l,r,v)=>{piece(c,`M${x} ${-r}L${x+l} ${-r}L${x+l} ${r}L${x} ${r}Z`,v||.56,{r:'or7',w:1.4,n:4,t:.2});ligne(c,[[x+l/2,-r],[x+l/2,r]],T('or7',.12,.8),.9)};
const verre=(c,x,y,r)=>{c.fillStyle=T('or7',.08);c.beginPath();c.arc(x+.5,y+.7,r+1.9,0,TAU);c.fill();c.fillStyle=T('or7',.66);c.beginPath();c.arc(x,y,r+1.3,0,TAU);c.fill();c.fillStyle=T('nuit',.44);c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x-r*.3,y-r*.35,r*.34,0,TAU);c.fill()};
const halle=C7C.halle(PI2,T,cuir,hampe,ligne,piece,poly,signe,verre,virole);
function init(){Q[2]=cale(250,66,118,28,halle,2.8)}
const D=[{L:128,f:12,th:.08,pc:1},{L:121,f:0,th:.05,pc:-1},{L:124,f:5,th:.06,pc:-1}],
 PRISE=[5.35,6.05],
 TIRE=[10.35,11];
const F0x=E=>E.x0-63;
let ici=2;
const cannes={};
function canne(E,i){const k0=i+'';if(cannes[k0])return cannes[k0];const d=D[i],P0=[F0x(E),EST[1]-30],K=[[0,0,P0[0],P0[1]]],F=E.F;for(let k=2;k<=E.T.n+1;k+=2){const f=k>E.T.n,a=f?E.arrive-.15:E.quand(k)-.06,b=a+.74,p=MA.pose(F,f?E.arrive+2.2:b+.62);K.push([a,b,p.g.x+p.q.x-(i===2?0:5),p.g.z-13])}return cannes[k0]=K}
function touche(K,t){let x=K[0][2],z=K[0][3],h=sol(x,z),leve=0;for(let i=1;i<K.length;i++){const [a,b,X,Z]=K[i];if(t<=a)break;const x0=K[i-1][2],z0=K[i-1][3];if(t<b){const u=(t-a)/(b-a),e=sm(u);x=lp(x0,X,e);z=lp(z0,Z,e);leve=Sn(PI*u);h=lp(sol(x0,z0),sol(X,Z),sm(w(u,.3,1)))+11*leve;break}x=X;z=Z;h=sol(X,Z)}return{x,z,h,leve}}
const AN=E=>[[E.T.debout+.55,PI2+.1],[E.T.debout+.95,PI2-.04],[E.T.debout+1.95,4.76],[E.T.pas,4.68],[E.HA+.4,4.66],[E.HA+1.3,4.56],[E.RE-.5,4.56],[E.RE+.3,4.68],[E.AC-.04,4.68],[E.AC+.16,4.98],[E.AC+.62,4.6],[E.AC+.95,4.7],[E.TI-.1,4.6],[E.TI+.5,4.66],[E.arrive+.5,4.66],[E.arrive+1.9,4.4],[E.len,4.42]];
function etat(E,F,p,t,ent,i){const d=D[i],loc=P=>{const e=ecran(P);return[(e[0]-p.O[0])/p.s,(e[1]-p.O[1])/p.s]},q=p.q,Hq=[q.x+(p.S>.5?p.bx*.4:0),q.y];
 if(!ent&&!F.an){/* au combat : la pose donne l'angle ; talon posé, il ne glisse pas : c'est l'arme qui penche autour de lui quand il bouge */const an_=F.plante&&q.ap>0?lp(q.an,Math.acos(Math.max(-.7,Math.min(.7,(F.plante(q)-p.g.x-q.x)/(d.L-q.gl)))),sm(q.ap)):q.an,u=[Cs(an_),Sn(an_)],y=lp(q.y,-(d.L-q.gl)*u[1]-8*sm(MA.allant(F,t)/50),q.ap),g=[q.x-q.gl*u[0],y-q.gl*u[1]],z=q.gl+q.p2;return{h:[q.x,y],g,an:an_,ou:0,k:1,pc:-1,h2:[g[0]+z*u[0],g[1]+z*u[1]],dm:q.dm,talon:[g[0]+d.L*u[0],g[1]+d.L*u[1]],fer:[g[0]-66*u[0],g[1]-66*u[1]],tip:[g[0]-112*u[0],g[1]-112*u[1]],lame:[g[0]-68*u[0]-28*u[1],g[1]-68*u[1]+28*u[0]]}}
 if(!ent){const A=F.an?F.an(t,i):4.4;return{h:Hq,g:Hq,an:A,ou:0,k:1,pc:i===2?-1:1}}
 const K=canne(E,i),LE=d.L-d.f*(1-sm(w(t,...TIRE))),c=touche(i?K:K.slice(0,1),t),tip=loc([c.x,c.h,c.z]);
 /* appuyée, puis redressée sous son poids */const th=d.th*courbe([[6.3,1],[E.T.leve+.6,1.3],[8.2,1.2],[9.7,.5],[E.T.debout+.5,.2]],t),r=sm(w(t,E.T.debout-.2,E.T.debout+1.1));
 let dx=Hq[0]-tip[0],dy=Hq[1]-tip[1];const n=Math.hypot(dx,dy)||1;let a=lp(th,Math.atan2(dx,-dy),i?r:0);const G=[tip[0]+Sn(a)*LE,tip[1]-Cs(a)*LE];
 let h=G,an=PI2+a;if(!i){const l=sm(w(t,E.T.debout+.5,E.T.debout+1.35));h=[lp(G[0],Hq[0],l),lp(G[1],Hq[1],l)];const A=courbe(AN(E),t),al=al_(E,t);an=lp(PI2+a,A,sm(w(t,E.T.debout+.5,E.T.debout+.95)))+al}
 /* la main quitte le genou, s'ouvre, se referme doigt après doigt */const m=sm(w(t,...PRISE)),g0=1-sm(w(t,4.6,PRISE[0]+.1)),H=[lp(Hq[0]+22*g0,h[0],m)-7*Sn(PI*m),lp(Hq[1]+7*g0,h[1],m)-9*Sn(PI*m)],f=k=>cl(1-w(t,PRISE[1]-.02+k*.07,PRISE[1]+.2+k*.07));
 return{h:H,g:h,an,ou:[f(4),f(0),f(1),f(2),f(3)],k:m,pc:d.pc,bas:t<PRISE[0]+.22?lp(.75,.12,sm(w(t,PRISE[0]-.15,PRISE[0]+.2))):null,fente:d.f?loc([F0x(E),sol(F0x(E),EST[1]-30),EST[1]-30]):null,plante:d.f&&t<TIRE[1]-.02,tip:c,sol:loc([c.x,sol(c.x,c.z),c.z])}}
const al_=(E,t)=>{const g=E.allure(t-.2);return sm(w(t,E.T.pas,E.T.pas+.8))*(.022*g.tw+.03*g.ploie)};
const bras=C7C.bras_4(BR7,Cs,K6,PI,PI2,Sn,cl,lp,sm);
const fente=(c,e,i)=>{if(e.fente){const [x,y]=e.fente,r=i?6:9;poly(c,[[x-r-3,y+.4],[x-r*.4,y-2.6],[x+r*.5,y-2],[x+r+4,y+.8],[x+r*.4,y+2.6],[x-r*.5,y+2.2]],T('marbre',.06));ligne(c,[[x-r-3,y+.8],[x-r*.5,y+2.6],[x+r*.4,y+3],[x+r+4,y+1.2]],T('marbre',.72),1);ligne(c,[[x+r+3,y+.8],[x+r+9,y-1.4],[x+r+13,y-.6]],T('marbre',.08),1.1);ligne(c,[[x-r-2,y+.4],[x-r-8,y+2]],T('marbre',.08),1.1)}};
const peint=C7C.peint(PI2,Q,TAU,cl,pose,sol);
const poing7=C7C.poing7(BR7,Q,pose);
const main=C7C.main_3(BR7,Cs,PI,Sn,cl,lp,poing7,sm);
function balance(F){const A=[];let a=0,v=0,m1=null,m2=null,i=0;const pas=()=>{const p=MA.pose(F,i/120),x=p.g.x+p.bx;if(m2!=null){const acc=Math.max(-500,Math.min(500,(x-2*m1+m2)*14400));v+=(-34*Sn(a)-acc*.011-2.2*v)/120;a+=v/120}m2=m1;m1=x;A.push(a);i++};return t=>{const k=Math.max(0,Math.round(t*120));while(A.length<=k)pas();return A[k]}}
const bras2=C7C.bras2(BR7,PI,PI2,Sn,bras,cl,lp,sm),
 main2=(c,b)=>{poing7(c,b.e,b,true)};
const esprit=C7C.esprit(Cs,PI,Q,Sn,bras,cl,lp,main,main2,pose,sm,w);
return{init,esprit,etat,bras2,main2,bras,fente,peint,main,balance,D,get ici(){return ici}}})();
const IMP_=(()=>{if(SANS_.includes('IMP_'))return{};const brise=K6.brise||ligne;
const TON={b:['#5f74c8','#a9bcff','#ffffff'],o:['#2a1660','#7a4ce0','#d9c6ff']},
 RG_={b:'206,220,255',o:'150,104,255'},
 DUREE=5.2;
const TN={b:'pierre7',o:'encre7'};
function plaques(c,x,y,d,k,sd,ton,dev){if(d<0||d>DUREE+1.1)return;const e=d<.07?d/.07*1.25:d<.2?lp(1.25,1,(d-.07)/.13):1,f=e*(1-sm(w(d,DUREE,DUREE+1))),R=70*k,ry=.2,n=9,chaud=Math.exp(-d*.55)*f,A=[];if(f<=0)return;
 for(let i=0;i<=n;i++)A.push(i/n*TAU+(i%n?(HZ(i,sd)-.5)*.42:0));const P=(a,r,h)=>[x+Cs(a)*R*r,y+Sn(a)*R*r*ry-(h||0)];
 if(!dev){/* le creux, et la lumière restée dedans */const L=[];for(let i=0;i<18;i++){const a=i/18*TAU,r=.62+.22*HZ(i,sd+1);L.push(P(a,r*f))}poly(c,L,'rgba(5,5,18,.92)');lueur(c,x,y,R*1.25,RG_[ton],.55*chaud);
  c.save();c.beginPath();L.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.clip();c.globalAlpha=Math.min(1,chaud*1.2);for(let i=0;i<n;i++){const a=A[i];bande(c,v=>P(a+.12*Sn(v*5+i),v*.95),0,1,6.5*k,TON[ton],1,7)}c.restore()}
 const Q=[];for(let i=0;i<n;i++){const a0=A[i]+.05,a1=A[i+1]-.05,m=(a0+a1)/2;if((Sn(m)>.12)!==!!dev)continue;Q.push([Sn(m),i,a0,a1,m])}Q.sort((a,b)=>a[0]-b[0]);
 for(const [,i,a0,a1,m] of Q){const h=(9+15*HZ(i,sd+2))*k*f,r0=.3+.12*HZ(i,sd+3),r1=.86+.34*HZ(i,sd+4),g=.07*f,I0=P(a0,r0+g,0),I1=P(a1,r0+g,0),O1=P(a1,r1*(.94+.1*HZ(i,sd+5))+g,h*.8),O0=P(a0,r1+g,h),M=P(m,r1*1.07+g,h),ep=7*k*Math.min(1,f*2),v=.3+.07*HZ(i,sd+6)+(Cs(m)>0?.1:0);
  c.fillStyle=`rgba(4,5,16,${.5*Math.min(1,f)})`;c.beginPath();c.ellipse((O0[0]+O1[0])/2,(O0[1]+O1[1])/2+h+2,Math.abs(O1[0]-O0[0])*.55+5*k,4*k,0,0,TAU);c.fill();
  /* la tranche, claire du côté de la lune, puis le dessus */poly(c,[O0,M,O1,[O1[0],O1[1]+ep],[M[0],M[1]+ep],[O0[0],O0[1]+ep]],T('marbre',.12));{/* le dessus : la vraie dalle, prise dans l'image du sol avec ses joints et ses filets d'or, couchée sur le morceau qui bascule */const F_=[I0,I1,O1,M,O0];poly(c,F_,T('marbre',v));if(SL.C){const [A_,B_,C_]=[P(a0,r0,0),P(a1,r0,0),P(m,r1*1.07,0)],u=B_[0]-A_[0],p=B_[1]-A_[1],s_=C_[0]-A_[0],z=C_[1]-A_[1],D=u*z-s_*p;if(Math.abs(D)>40){const U=I1[0]-I0[0],W=I1[1]-I0[1],S=M[0]-I0[0],Z=M[1]-I0[1],a=(U*z-S*p)/D,b=(W*z-Z*p)/D,g_=(S*u-U*s_)/D,h_=(Z*u-W*s_)/D;c.save();c.beginPath();F_.forEach((q,j)=>j?c.lineTo(...q):c.moveTo(...q));c.closePath();c.clip();c.save();c.transform(a,b,g_,h_,I0[0]-a*A_[0]-g_*A_[1],I0[1]-b*A_[0]-h_*A_[1]);const K_=SL.C.width/1300,x0=x-R*1.6,y0=y-R*.5;c.drawImage(vu_(SL.C),(x0+170)*K_,(y0+140)*K_,R*3.2*K_,R*K_,x0,y0,R*3.2,R);c.restore();/* elle s'incline : la lune la prend de l'autre côté */c.fillStyle=Cs(m)>0?`rgba(196,206,240,${.2*f})`:`rgba(6,8,30,${.26*f})`;c.fill();c.restore()}}}brise(c,[O0,M,O1],T('marbre',.78),1.3);if(chaud>.05){c.globalAlpha=.8*chaud;brise(c,[O0,I0,I1,O1],TON[ton][1],1.5);c.globalAlpha=1}}}
const couronne=C7C.couronne_2(Cs,EF,HZ,Sn,TAU,TN,sm,w);
function gerbe(c,x,y,d,k,sd,ton){if(d>0&&d<1.7)EF.bouffee(c,TN[ton],x,y+6,d,92*k,96*k,sd,{dur:1.6,v:ton==='o'?.42:.6,a:.8,g:30})}
const brulure=C7C.brulure(EF,GY,HZ,RG_,Sn,lp,sm,w);
const V=(q,F)=>typeof q.x==='function'?q.x(F):q.x;
function dos(c,F,t){for(const [i,q] of (F.imp||[]).entries()){const d=t-q.t;if(d<0)continue;const x=V(q,F),y=q.y||GY+5,s=q.sorte;if(d<.4){/* l'éclair du choc éclaire la salle, jamais les visages */c.fillStyle=`rgba(${RG_[q.ton]},${VOILE_*(q.ec==null?1:q.ec)*q.k*Math.exp(-d*13)})`;c.fillRect(...LARGE_);lueur(c,q.fx||x,q.fy||y-30,330*(q.r||q.k),RG_[q.ton],.75*Math.exp(-d*9))}
  if(s==='dalle'){plaques(c,x,y,d,q.k,31+i*17,q.ton,false);couronne(c,x,y,d,q.k,41+i*13,q.ton,false)}if(s==='brulure')brulure(c,x,q.x1,d,q.k,q.ton);if(s==='garde'){plaques(c,HX+6,GY+4,d,q.k*.62,31+i*17,q.ton,false);couronne(c,HX+40,GY+5,d,q.k*.7,43+i*13,q.ton,false)}}}
const dev=C7C.dev(GY,HX,V,couronne,gerbe,pierres,plaques);
const cam=(F,t,Z)=>{let k=0,X=0,Y=0;for(const q of LB.access.get('shake')&&F.imp||[]){const d=t-q.t;if(d>=0&&d<1.2){const z=.05*q.k*Math.min(1,d*30)*Math.exp(-d*6);if(z>k){k=z;X=V(q,F);Y=GY-60}}}return k>.0005?[Z[0]*(1+k),lp(Z[1],X,k/(1+k)),lp(Z[2],Y,k/(1+k))]:Z};
const vent=(F,t)=>{let k=0;for(const q of F.imp||[]){const d=t-q.t;if(d>0&&d<3)k=Math.max(k,.55*q.k*sm(d/.12)*Math.exp(-d*1.7))}return k};
const secousse=F=>(F.imp||[]).map(q=>[q.t,9*q.k]);
const SONS=C7C.SONS();
const sons=F=>{const L=[];for(const q of [...(F.imp||[]),...(F.bruits||[])])for(const [n,v,r,d] of SONS[q.son||q.sorte]||[])L.push([q.t+(d||0),n,v*(q.v||Math.min(1.1,.55+.45*(q.k||1))),r||1]);return L.sort((a,b)=>a[0]-b[0])};
return{dos,dev,cam,vent,secousse,sons,SONS}})();
const NS={
 /* la chaîne : il renvoie la pierre d'où elle vient. Bâton armé derrière lui, il passe sous la hanche et cueille le bloc au ras des dalles */
 chaine:{K:1.9,sol:GY-6,L:78,cour:.5,ne:[0,.26],part:[1.5,2.05],frappe:[.66],
  cles:[[0,22,-104,-1.4,0,.3,1,60],[.2,2,-112,-2.15,-.13,.8,2,50],[.42,-8,-116,-2.75,-.22,1.2,3,47],[.66,22,-88,-5.38,.22,2,-2,84,1],[.86,44,-110,-6.95,.02,1.6,2,98],[1.12,42,-112,-7.15,-.05,1.1,2,100],[1.5,22,-104,-7.68,0,.4,1,96],[9,22,-104,-7.68,0,.3,1,96]],
  pas:{ar:[36,[.16,.36,4,8],[.44,.62,58,9]],av:[96,[.05,.24,80,6],[.42,.63,150,13]],plie:[[0,1],[.42,9],[.66,13],[.88,5],[1.5,2]],deux:[[.08,0],[.3,1],[1.05,1],[1.3,0]]}},
 /* les éclats : la boule crève devant lui, il les frappe au vol, l'un d'en haut, l'autre d'un revers qui remonte */
 eclats:{K:1.9,sol:GY-6,L:78,cour:.5,ne:[0,.24],part:[1.5,2.05],frappe:[.56,.86],
  cles:[[0,22,-104,-1.4,0,.3,1,50],[.32,-6,-122,-2.5,-.18,1.1,3,42],[.56,44,-108,-.15,.2,1.8,-2,58,1],[.71,12,-80,1.9,.14,1.2,2,62],[.86,48,-92,0,.26,1.8,-2,68,1],[1.1,32,-120,-1.6,-.04,1.3,2,76],[1.5,22,-104,-1.4,0,.4,1,74],[9,22,-104,-1.4,0,.3,1,74]],
  pas:{ar:[26,[.08,.28,6,8],[.62,.79,44,9]],av:[86,[.36,.54,126,12],[.67,.84,150,7]],plie:[[0,1],[.32,4],[.56,11],[.71,14],[.86,8],[1.12,2]]}},
 /* le rayon : il a fendu la dalle jusqu'à nous ; l'esprit plante son bâton dans la faille, à deux mains, et la lumière la remonte jusque sous ses pieds */
 rayon:{K:1.9,sol:GY-6,L:78,cour:.5,ne:[0,.24],part:[1.45,2],frappe:[.56],
  cles:[[0,22,-104,-1.4,0,.3,1,96],[.2,20,-120,-1.48,-.06,.8,2,92],[.42,26,-152,-1.5,-.16,1.4,3,96],[.56,44,-64,-1.36,.28,2.2,-3,130,1],[.98,42,-62,-1.34,.25,.9,1,132],[1.24,28,-98,-1.4,.03,.6,1,128],[1.5,22,-104,-1.4,0,.3,1,124],[9,22,-104,-1.4,0,.3,1,124]],
  pas:{ar:[72,[.08,.28,60,7],[.42,.56,102,7]],av:[132,[.34,.53,200,16]],plie:[[0,1],[.24,7],[.42,0],[.56,15],[.98,13],[1.26,3]],deux:[[.1,0],[.3,1],[1,1],[1.2,0]]}},
 /* la cloche : la boule monte au-dessus de lui, il la frappe comme une cloche, par-dessus la tête, et l'accompagne de tout son poids */
 cloche:{K:1.9,sol:GY-6,L:78,cour:.5,ne:[0,.22],part:[1.35,1.9],frappe:[.5],
  cles:[[0,22,-104,-1.4,0,.3,1,50],[.22,-6,-108,-2.5,-.24,1,3,34],[.35,2,-126,-2.62,-.2,1.3,3,38],[.5,40,-122,-.65,.18,2,-3,52,1],[.68,34,-80,.6,.36,1.5,2,68],[.98,32,-86,.35,.24,.8,1,72],[1.35,22,-104,-1.4,0,.4,1,66],[9,22,-104,-1.4,0,.3,1,66]],
  pas:{ar:[26,[.05,.22,-6,7],[.52,.7,36,11]],av:[86,[.12,.26,70,5],[.36,.6,132,15]],plie:[[0,1],[.22,12],[.5,0],[.68,14],[.98,9],[1.35,2]]}}};
NS.pare={...NS.eclats,part:[2.9,3.45],frappe:[.56,.86,2.155,2.34],
 cles:[...NS.eclats.cles.slice(0,6),[1.5,24,-104,-1.4,-.02,.5,1,72],[1.86,8,-100,-.9,-.1,.8,2,64],[2.06,-6,-98,-.35,-.22,1.4,3,60],[2.23,50,-103,-.2,.27,2.2,-3,94],[2.34,62,-101,-.03,.35,2,-2,122,1],[2.6,58,-101,-.05,.3,1,1,123],[2.9,24,-104,-1.4,0,.4,1,102],[9,22,-104,-1.4,0,.3,1,102]],
 pas:{ar:[...NS.eclats.pas.ar,[1.72,1.92,26,8],[2.14,2.27,78,6]],av:[...NS.eclats.pas.av,[1.56,1.76,104,8],[2.08,2.24,178,14],[2.66,2.86,160,6]],plie:[...NS.eclats.pas.plie,[1.7,3],[2.06,10],[2.26,13],[2.6,11],[2.9,2]],deux:[[1.8,0],[2,1],[2.6,1],[2.85,0]]}};
let NP=null;
const espritDe=(n,X)=>{const E=NS[n];if(X.rp==null)return E;if(!NP||NP.rp!==X.rp)NP={...E,rp:X.rp,part:[X.rp,X.rp+.4]};return NP};
function espritC(c,E,g,T_){if(g>=E.part[1]){GU_.v=null;return}GU_.v={E,C:E.frappe,u:g};const pt=ESP.pts(E,[16,0],[-46,0]);for(const [a,b] of T_||[])if(a<E.part[0])ESP.sillage(c,g,E,a,b,pt,.2);ESP.corps(c,g,E)}
const lienC=(c,E,g,X)=>{GU_.v=null;if(X.l&&g<E.part[1]+.2)ESP.lien(c,X.l,g,E)};
const touche=(c,p,d,sd,k,an)=>{if(d<0||d>.6)return;ESP.eclat(c,p,d,.8*(k||1),an||0,sd);traits(c,p,d,Math.round(12*(k||1)),380,sd,an||0,2)};
const PI_={a:.66,h:.9,sol:1.46,fin:1.7};
const pierreV=(X,g)=>{const T_=corps(X.F,X.tc+PI_.h).torse,B=[T_[0]-34,T_[1]+16];if(g<PI_.h){const v=w(g,PI_.a,PI_.h);return[lp(BR.x,B[0],v),lp(BR.y,B[1],v)-26*Sn(PI*v),BR.a+3.4*v,BR.s]}if(g<PI_.sol){const v=w(g,PI_.h,PI_.sol);return[lp(B[0],BR.x+16,v),lp(B[1],BR.y,v*v)-46*Sn(PI*v)*(1-.4*v),BR.a+lp(3.4,.3,v),BR.s]}const q=w(g,PI_.sol,PI_.fin);return[lp(BR.x+16,BR.x,q),BR.y-8*Sn(PI*q),BR.a+.3*(1-sm(q)),BR.s]};
const EV=[[290,222],[300,298]];
const ecVol=(X,i,g)=>{const a=.26,f=NS.eclats.frappe[i],h=EC.h[i];if(g<a||g>=h)return null;const S0=EV[i];if(g<f){const v=w(g,a,a+.2),k=1-(1-v)*(1-v);return{x:lp(CLB[0],S0[0],k),y:lp(CLB[1],S0[1],k)-34*Sn(PI*k)*(i?-.6:1)-2*Sn(g*24+i),a:lp(-7,0,k)+.1*Sn(g*20+i*2),l:lp(20,74,k)}}const B=ecBut(X,i,h),v=w(g,f,h),z=v*v*.4+v*.6,an=Math.atan2(B[1]-S0[1],B[0]-S0[0]);return{x:lp(S0[0],B[0],z),y:lp(S0[1],B[1],z),a:an,l:80,A:S0,B,z}};
const clVol=(X,g)=>{const f=NS.cloche.frappe[0],h=clocheS.contre.h,S0=[246,146],P=corps(X.F,X.tc+h).tete;if(g<f){const v=sm(w(g,0,f)),n=1-v,M=[CLB[0]-46,S0[1]-30];return[n*n*CLB[0]+2*n*v*M[0]+v*v*S0[0],n*n*CLB[1]+2*n*v*M[1]+v*v*S0[1],1]}const v=w(g,f,h),z=v*v*.4+v*.6;return[lp(S0[0],P[0],z),lp(S0[1],P[1],z)-12*Sn(PI*z),1]};
const RP=[222,GY+2];
function remonte(c,g,x1,dev){const f=NS.rayon.frappe[0],h=rayonS.contre.h,a=w(g,f,h),al=1-sm(w(g,h+.05,h+.45));if(a<=0||al<=0)return;if(dev){c.save();c.globalAlpha*=al;EF.flot(c,v=>[lp(RP[0],x1,v),RP[1]+2.5*Sn(v*11)],v=>13*Math.pow(Sn(PI*cl(v/Math.max(.05,a)*.94+.05)),.5),Math.max(0,a-.75),a,g,'or',{nl:12,nf:16,vit:900,clair:.7});c.restore();if(a<1)lueur(c,lp(RP[0],x1,a),RP[1]-10,90,'255,206,120',.9);return}
 const d=g-h;if(d<=0||d>.62)return;const q=eo_(w(d,0,.12)),z=1-sm(w(d,.12,.5));c.save();/* on le voit au travers */c.globalAlpha*=.62*z;for(const [dx,l,H] of [[-34,15,210],[30,17,250],[-2,30,350]])EF.flot(c,v=>[x1+dx*(1+.9*v)+5*Sn(v*9-d*16),GY+6-H*q*v],v=>l*(1-.72*v)*(1-.4*w(d,.1,.6)),0,1,g,'or',{nl:7,nf:12,vit:900,clair:.68});c.restore();lueur(c,x1,GY-70,260,'255,206,120',.8*z)}
const eo_=v=>1-Math.pow(1-v,3);
const REV=(t,o)=>[t,{...B0,...o}];
function brisure(c,P,d,k,sd){if(d<0||d>1.1)return;choc(c,P,d,Math.max(.62,.8*k),0,sd);for(let j=0;j<9;j++){const a=-.5+(HZ(j,sd)-.5)*3.4,v=(130+200*HZ(j,sd+1))*k,x=P[0]+Cs(a)*v*d,y=Math.min(GY+4,P[1]+Sn(a)*v*d*.8-70*d+620*d*d);eclat(c,x,y,j+d*10,(11+12*HZ(j,sd+2))*Math.sqrt(k),1-sm(w(d,.7,1.1)),d*13+j)}}
const CH={T:1.2,part:.94,retour:1.36,prise:1.54,arr:1.74,tap:2.78,fin:4.2,/* les tours qu'elle fait */tours:2};
const chF=X=>!X||!X.rate?CH.fin:X.uB!=null?X.uB:CH.tap;
const chM=X=>X&&X.uM!=null?X.uM:chF(X);
const chI=[HX+34,GY-74];
const TO_=[RD+56,31,GY-66];
const chA=u=>.1+(CH.tours*TAU+.1)*Math.pow(w(u,CH.tap,CH.fin),.94);
const chO=(a,k)=>[HX+TO_[0]*(k||1)*Cs(a),TO_[2]+(Sn(a)>0?62:TO_[1])*(k||1)*Sn(a)];
const BLU={x:167,y:378,w:72,h:41,c:[203,399]};
const BLT=[[0,3],[9,0],[24,2],[41,0],[58,3],[66,0],[72,4],[68,13],[71,21],[66,29],[70,41],[55,38],[44,41],[27,39],[15,41],[4,37],[6,27],[1,19],[5,11]];
const trou=C7C.trou(BLT,BLU,HZ,SL,T,VIF,ligne,poly,vu_);
const MOR=(()=>{const L=[],q=.66,y=h=>20.5-h*q,b=x=>[[x-4*q,y(6)],[x-2*q,y(18)],[x-6*q,y(32)],[x-2.4*q,y(50)],[x+2.4*q,y(50)],[x+6*q,y(32)],[x+2*q,y(18)],[x+4*q,y(6)]];
 for(const [k,x] of [-24,-12,0,12,24].entries()){if(k===4)L.push({p:[[x-4*q,y(6)],[x-2*q,y(18)],[x-3.6*q,y(25)],[x-1,y(22)],[x+1.4,y(27)],[x+3*q,y(20)],[x+2*q,y(18)],[x+4*q,y(6)]],v:.3});else L.push({p:b(x),v:.3+.08*(k%2),l:[[x-2*q,y(18)],[x-6*q,y(32)],[x-2.4*q,y(50)]]});L.push({p:[[x-7*q,y(0)],[x-7*q,y(7)],[x+7*q,y(7)],[x+7*q,y(0)]],v:.28+.08*(k%2)})}
 L.push({p:[[-35,y(0)],[-31,y(2.4)],[-33.5,y(5)],[31,y(5)],[33,y(3)],[29.5,y(0)],[14,y(-1.5)],[3,y(0)],[-12,y(-2.4)],[-24,y(0)]],v:.42,l:[[-33,y(5)],[31,y(5)]]});
 L.push({p:[[-35,y(50)],[-33,y(54)],[-36,y(58)],[23,y(58)],[19.5,y(55)],[21,y(50)]],v:.36,l:[[-34,y(51)],[20.6,y(51)]],lv:.14});L.push({p:[[-36,y(58)],[-34,y(62)],[25,y(62)],[23,y(58)]],v:.72,l:[[-34,y(62)],[25,y(62)]]});
 /* ses deux cassures, pierre vive */L.push({p:[[-36,y(58)],[-34,y(62)],[-31.6,y(60)],[-32.6,y(55)],[-31,y(50)],[-35,y(50)],[-33,y(54)]],v:.86},{p:[[23,y(58)],[25,y(62)],[21.4,y(61)],[19.4,y(57)],[18.6,y(50)],[21,y(50)],[19.5,y(55)]],v:.2});return L})();
function morceau(c,x,y,a,s){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);const ux=Sn(a),uy=Cs(a);/* son épaisseur, tournée vers le bas de l'image */for(let i=10;i>0;i--)for(const e of MOR)poly(c,e.p.map(p=>[p[0]+ux*i*.55,p[1]+uy*i*.55]),T('marbre',i>7?.16:.24));for(const e of MOR){poly(c,e.p,T('marbre',e.v));if(e.l)ligne(c,e.l,T('marbre',e.lv||.92,.85),.8)}c.restore()}
const BR={x:236,y:GY-41,a:-.07,s:1.45};
const prend=F=>F.deja?[BR.x,BR.y]:BLU.c;
function pose_(c){c.fillStyle='rgba(4,5,18,.5)';c.beginPath();c.ellipse(BR.x+3,BR.y+33,56,6,0,0,TAU);c.fill();morceau(c,BR.x,BR.y,BR.a,BR.s);for(const [x,y,z] of [[-62,33,6],[-50,38,3.4],[58,36,5],[70,33,3]]){const X=BR.x+x,Y=BR.y+y;poly(c,[[X-z,Y],[X-z*.3,Y-z],[X+z*.8,Y-z*.5],[X+z,Y+z*.3],[X,Y+z*.5]],T('marbre',.26));poly(c,[[X-z,Y],[X-z*.3,Y-z],[X+z*.8,Y-z*.5],[X,Y-z*.1]],T('marbre',.6))}}
const KC=[[1.74,203,399],[1.93,338,418],[2.1,560,398],[2.27,728,262],[2.42,694,88],[2.56,520,8],[2.68,372,104],[CH.tap,300,372]];
const roc=C7C.roc(BR,CH,KC,chA,chO,cl,sm,w);
const rocA=u=>.16*Sn(chA(u)*2)*w(u,CH.tap,CH.tap+.2)-(4*PI-.5)*sm(w(u,CH.arr,CH.tap+.06))-.5*w(u,CH.arr,1.9);
const rocS=(u,F)=>u>CH.tap?lp(1.95,1.5*(1+(Sn(chA(u))>0?.46:.2)*Sn(chA(u))),sm(w(u,CH.tap,CH.tap+.25))):lp(F.deja?BR.s:1,1.95,sm(w(u,CH.arr,2.2)));
const solP=(M,X,u,g)=>{const x0=M[0]-34,P=[],n=34,sy=GY+3;for(let i=0;i<=n;i++){const v=i/n;let x,y;if(v<.24){const p=bz([M,[M[0]-14,M[1]+(sy-M[1])*.55],[x0-12,sy-5],[lp(x0,X,.16)-10,sy]],v/.24);x=p[0];y=p[1]}else{const k=(v-.24)/.76;x=lp(lp(x0,X,.16)-10,X,k);const e=g!=null?1-w(g,0,.3):1-sm(w(u,1.36,1.6));y=sy-Math.max(0,Sn(k*13-u*24))*12*e*(.35+.65*k)+4*Sn(k*7+1)*(1-e*.5)}P.push([x,y])}return P};
function chPts(F,t,u,g,X){const EF=chF(X);if(u<CH.part)return null;const C0_=prend(F),q=corps(F,t),M=[q.main[0],q.main[1]+4],x0=M[0]-34,sy=GY+3,n=34;
 if(u<CH.arr){const out=u<CH.retour,X=out?lp(x0,-150,Math.pow(w(u,CH.part,1.3),.85)):lp(-150,C0_[0],sm(w(u,CH.retour,CH.prise))),P=solP(M,X,u,null),h=sm(w(u,CH.retour+.06,CH.prise)),te=sm(w(u,CH.prise,CH.arr));return P.map((p,i)=>{const v=i/n,y=lp(p[1],C0_[1]+4,h*Math.pow(v,5)),d=mil(M,C0_,v);return[lp(p[0],d[0],te),lp(y,d[1]+2*Sn(u*95+v*9)*Sn(PI*v),te)]})}
 const vol=u=>{const P=[];for(let i=0;i<=n;i++){const v=i/n,C=roc(Math.max(CH.arr,u-.17*(1-v)),F);P.push([lp(M[0],C[0],v),lp(M[1],C[1],v)])}return P};if(u<=CH.tap)return vol(u);/* elle s'enroule sur le dôme derrière la pierre, un tour au-dessus de l'autre */const rond=u=>{const P=[],A=chA(u),e=chO(.1,.78),m=70;for(let i=0;i<=m;i++){const v=i/m;if(v<.3){const k=v/.3;P.push([lp(M[0],e[0],k),lp(M[1],e[1],k)+Sn(PI*k)*(7+4*Sn(u*21)),1])}else{const k=(v-.3)/.7,a=.1+(A-.1)*k,z=lp(.78,1,Math.pow(k,6)),p=chO(a,z);P.push([p[0],p[1]+9-a*1.9,Sn(a)>0||k>.96&&Sn(A)>0?1:0])}}return P};if(u<=EF)return rond(u);
 /* lâchée après le coup, elle retombe devant nous */const d=u-chM(X),k=sm(w(d,0,.34)),A=EF<=CH.tap?vol(CH.tap):rond(EF),B0_=solP(M,HX-6,u,g==null?.3:g),b=g!=null?1-sm(w(g,1.05,1.7)):1-sm(w(d,.7,1.3));if(b<=.02)return null;const B=A.map((_,i)=>{const v=i/(A.length-1)*(B0_.length-1),j=Math.min(B0_.length-2,Math.floor(v));return mil(B0_[j],B0_[j+1],v-j)}),P=A.map((p,i)=>[lp(p[0],lp(M[0]-34,B[i][0],b),k),lp(p[1],B[i][1],k*k)]);
 if(X&&X.rate){/* plus de dôme : la chaîne se resserre et suit la pierre jusqu'à lui */const o=chute_(u,X),z=A[A.length-1],e=w(u,EF,X.uM),se=EF>CH.tap?.45*e*(1-k):0;P.forEach((p,i)=>{const v=Math.pow(i/(P.length-1),2)*(1-k);p[0]=lp(p[0]+(o[0]-z[0])*v,HX+20,p[2]===undefined&&i>P.length*.3?se:0);p[1]+=(o[1]-z[1])*v})}
 return P}
const chute_=(u,X)=>{const a=roc(chF(X),X.F),v=w(u,chF(X),X.uM),k=v*v*.5+v*.5;return[lp(a[0],chI[0],k),lp(a[1],chI[1],k)]};
const TB=.86;
const tombe=(d,O)=>{const k=w(d,0,.5),q=w(d,.5,TB),A=rocA(O[2]||CH.tap),S0=O[2]?rocS(O[2],{}):1.95,A1=Math.round(A/TAU+.35)*TAU+BR.a;return[lp(O[0],BR.x,k),d<.5?lp(O[1],BR.y,k*k)-70*Sn(PI*k)*(1-k*.4):BR.y-9*Sn(PI*q),lp(A,A1,sm(k))-.6*Sn(PI*k)+.09*Sn(PI*q),lp(S0,BR.s,sm(k))]};
function rondeau(c,P,u,X,dev){let L=[];const jette=()=>{if(L.length>1)fil(c,L,9.4,.52,GY);L=[]};for(const p of P){if(!!p[2]===dev)L.push(p);else{if(L.length)L.push(p);jette()}}jette();const a=chA(u),o=roc(u,X.F),s=rocS(u,X.F);if((Sn(a)>0||u<CH.tap+.1)!==dev)return;
 {const T=[];for(let j=0;j<=10;j++){const q=Math.max(CH.tap,u-.15+.15*j/10);T.push(roc(q,X.F))}bande(c,v=>surP(T,v),0,1,50*s*.6,['#4b588f','#6f7fb6','#aebbe2'],.3,12)}
 {/* son ombre glisse sur la dalle, devant la vitre quand il passe devant */const d=Math.max(0,Sn(a));c.fillStyle=`rgba(4,5,18,${.38+.2*d})`;c.beginPath();c.ellipse(o[0]+3,GY+4+(Sn(a)>0?46:20)*Sn(a),46*s*.84,6+4*d,0,0,TAU);c.fill()}morceau(c,o[0],o[1],rocA(u),s);
 if(dev)for(const h of [CH.tap,CH.tap+.62,CH.tap+1.24]){const e=u-h;if(e>0&&e<.35){pierres(c,o[0],o[1],e,4,811+Math.round(h*10),.6);poudre(c,HX+RD*.6,e/.35,6,813,.7)}}}
const chaineS={nom:'La chaîne',coups:P=>[{t:CH.tap,sorte:'garde',x:HX+RD,k:1.15}],bruits:[[CH.part,'chaine',.8],[CH.arr,'arrache',1],[CH.tap+.5,'chaine',.8],[CH.tap+1.1,'chaine',.9],[CH.fin+.5,'arrache',.6]],dur:CH.fin,apres:.24,pause:'moyen',fin:.55,gestes:()=>[{k:'saut',t:CH.T},{k:'tenir',de:CH.tap-.24,t:CH.fin,ca:-.42,coups:[CH.tap,CH.tap+.62,CH.tap+1.24].filter(t=>t<CH.fin-.1)}],sec:[[CH.arr,8],[CH.tap,12],[CH.tap+.62,4],[CH.tap+1.24,4]],vent:u=>u>2.1?.45*sm(w(u,2.1,2.4))*Math.exp(-Math.max(0,u-CH.fin)*2):0,
 /* la hallebarde plantée le tient. Il lance de la hanche, tire de tout son dos, puis tourne avec la pierre et tombe avec elle */clesH:C7C.clesH(CH,REV),
 av:[[.7,.92,AV0-32,11],[1.56,1.76,AV0-14,8],[2.52,2.74,AV0-48,13],[4.8,5.1,AV0,7]],ar:[[.06,.34,AR0+26,8],[1.8,2.04,AR0+44,8],[2.44,2.66,AR0+16,9],[4.9,5.2,AR0,7]],
 sansQ:u=>u>.36&&u<CH.fin+.7,
 dos(c,u,X){const g=X.g;if(u>.3&&u<CH.part+.03&&g==null){/* le mou qu'il ramasse avant de lancer */const q=corps(X.F,X.t),k=sm(w(u,.3,.6)),M=[q.main[0],q.main[1]+4],P=[];for(let i=0;i<=16;i++){const v=i/16;P.push([M[0]+Sn(v*PI)*34*k+v*20*k-lp(0,70,sm(w(u,.72,CH.part)))*v,Math.min(GY+3,M[1]+v*lp(34,150,k)-Sn(v*PI)*10)])}fil(c,P,9.4,.5,GY)}
  const P=chPts(X.F,X.t,u,g,X);X.pch=P;if(P&&u>CH.tap&&u<=chF(X))rondeau(c,P,u,X,false);if(P&&u<CH.arr){fil(c,P,9.4,.52,GY);if(u<CH.retour){/* elle racle : étincelles et poussière sous sa tête */const x=P[P.length-1][0];for(let i=0;i<6;i++){const d=u-CH.part-.05-i*.055;if(d>0&&d<.3){const p=[lp(PX-90,-150,cl(w(CH.part+.05+i*.055,CH.part,1.3))),GY+2];traits(c,p,d*1.4,10,260,41+i,-.6,1.7,['#ffcf8a','#fffbe6'],700)}}poudre(c,x+60,w(u,CH.part,1.9),12,47,1)}}
  if(u>CH.arr){const d=u-CH.arr;const C=prend(X.F);pierres(c,C[0],C[1]+10,d,X.F.deja?5:12,221,X.F.deja?.6:1,190);poudre(c,C[0],w(d,0,1),10,223,1)}},
 dev(c,u,X){const g=X.g,P=X.pch;if(u<CH.arr)return;if(u>CH.tap&&u<=chF(X)){if(P)rondeau(c,P,u,X,true);return}const EF=chF(X),d=u-chM(X);if(u<=CH.tap){/* la traînée de la pierre dans l'air */const L=[];for(let j=0;j<=12;j++)L.push(roc(Math.max(CH.arr,u-.16+.16*j/12),X.F));if(u>1.95)bande(c,v=>surP(L,v),0,1,54*rocS(u,X.F)*.62,['#4b588f','#6f7fb6','#aebbe2'],.34,16);for(let j=0;j<10;j++){/* des miettes s'en détachent */const t0=1.8+j*.09,q=u-t0;if(q>0&&q<.5){const o=roc(t0,X.F),e=roc(t0+.02,X.F),z=3+4*HZ(j,5);const x=o[0]+(e[0]-o[0])*14*q+20*(HZ(j,6)-.5),y=o[1]+(e[1]-o[1])*14*q+500*q*q;poly(c,[[x-z,y],[x,y-z],[x+z,y+z*.3],[x,y+z*.8]],T('marbre',.4+.3*HZ(j,7)))}}}
  if(P&&!(u>2.24&&u<CH.tap-.01))fil(c,P,9.4,.52,GY);else if(P){const M=P[0],B=P[Math.min(6,P.length-1)],l=Math.hypot(B[0]-M[0],B[1]-M[1])||1,e=[(B[0]-M[0])/l,(B[1]-M[1])/l],v=Math.min(1,l/40);if(v>.3)fil(c,[[M[0]+e[0]*8,M[1]-4+e[1]*8],[M[0]+e[0]*24,M[1]-2+e[1]*24],[M[0]+e[0]*60*v,M[1]+e[1]*60*v]],9.4,.52,GY)}
  if(d<0){const o=u>EF?chute_(u,X):roc(u,X.F),s_=rocS(u,X.F),a=rocA(u);if(o[1]>300){c.fillStyle=`rgba(4,5,18,${.4*w(o[1],300,400)})`;c.beginPath();c.ellipse(o[0],GY+6,44*s_,6,0,0,TAU);c.fill()}morceau(c,o[0],o[1],a,s_);/* deux tours de chaîne le tiennent */for(const k of [-9,9]){const L=[];for(let i=0;i<=8;i++){const v=i/8,y=lp(-20,20,v),x=k+5*Sn(PI*v);L.push([o[0]+(x*Cs(a)-y*Sn(a))*s_,o[1]+(x*Sn(a)+y*Cs(a))*s_])}PR.filP(c,L,6.6,.25)}if(u>1.76&&u<2.12)poudre(c,o[0]-30,w(u,1.76,2.3),9,229,1)}
  else{/* il rebondit sur notre garde, entier, et retombe au pied de la brèche */const O=X.rate?[...chI,X.uM]:[...roc(EF,X.F),EF];pierres(c,O[0],O[1],d,16,231,1,60);if(d<TB){const B=tombe(d,O);morceau(c,...B)}poudre(c,O[0],w(d,0,1),12,233,1.1);poudre(c,BR.x,w(d,.42,1.4),14,235,1.1);if(d<.5)lueur(c,O[0],O[1],110,'226,234,255',.6*Math.exp(-d*9))}},
 reste(c,u,F,X){/* la balustrade n'est plus là, et ne revient pas ; le bloc, lui, reste au sol */if(u>=CH.arr||F.deja)trou(c);if((F.deja&&u<CH.arr||u>=chM(X)+TB)&&!(X&&X.g>PI_.a&&X.g<PI_.fin))pose_(c)},
 marque(c,u,X){if(u>2.24&&u<CH.tap-.01){const P=chPts(X.F,X.t,u,null);if(P)fil(c,P,9.4,.52,GY)}/* la rayure qu'elle laisse dans la dalle */const k=cl(w(u,CH.part,1.3)),a=1-sm(w(u,4.4,5.6));if(k>0&&a>0){const f=v=>[lp(PX-100,-150,v),GY+5+1.6*Sn(v*11)];c.save();c.globalAlpha*=a;bande(c,f,0,k,3.4,['#0b0e22','#0b0e22',T('marbre',.6)],.8,24);c.restore()}},
 contre:C7C.contre(AR0,AV0,BR,EF,GY,H0,NS,PI_,REV,TAU,choc,espritC,lienC,morceau,pierreV,pierres,piste,poudre,sm,touche,w),
 rate:{touche:.14,tot:3.46,chute:.14,dev(c,g){choc(c,[HX+10,GY-80],g,1,-2.2,13,BLC)}}};
const EC={T:[1.2,1.85],vol:.3,ne:.62,appel:2.37,T2:3.37,pas:.36,pleine:4.4,rel:4.65,/* le contre : quand chaque éclat le touche */h:[.74,1.04]};
const ecSol=i=>[HX+[186,250,318][i],GY-17+[6,-6,12][i],[2.0,1.74,1.5][i]];
let FA=null;
let FB=null;
function ancien(c,x,y,s,sens,o,a,al){if(al<=.02||s<=.05)return;if(!FA)[FA,FB]=[0,1].map(()=>{const e=toile_();e.width=520;e.height=440;return e});const g=FA.getContext('2d'),b=FB.getContext('2d');for(const q of [g,b]){q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.clearRect(0,0,520,440)}b.setTransform(2,0,0,2,260-2*HX,400-2*GY);LB.drawWatcher(b,HX,GY,'idle',a,{id:'a',femme:0,lanternCol:'#e8f0ff',breath:false,...o});b.setTransform(1,0,0,1,0,0);
 /* ses creux deviennent bleus, ses clairs restent blancs : on lit encore le manteau, le capuchon, le bâton */g.drawImage(vu_(FB),0,0);g.globalCompositeOperation='screen';const l=g.createLinearGradient(0,40,0,410);l.addColorStop(0,'rgb(132,158,236)');l.addColorStop(.55,'rgb(84,108,200)');l.addColorStop(1,'rgb(52,70,158)');g.fillStyle=l;g.fillRect(0,0,520,440);g.globalCompositeOperation='source-over';g.fillStyle='rgba(188,206,255,.34)';g.fillRect(0,0,520,440);/* il se défait vers le bas */const f=b.createLinearGradient(0,330,0,408);f.addColorStop(0,'rgba(0,0,0,0)');f.addColorStop(1,'rgba(0,0,0,.85)');b.globalCompositeOperation='destination-out';b.fillStyle=f;b.fillRect(0,320,520,120);g.globalCompositeOperation='destination-in';g.drawImage(vu_(FB),0,0);
 c.save();c.translate(x,y);c.scale(sens*s,s);c.globalAlpha*=al;c.drawImage(vu_(FA),-130,-200,260,220);c.restore()}
const CHARGE={hand:[52,-60],sa:.1,L:79,glow:1,anim:{q:.24,iy:.88,cape:.8,capeUp:.1,vent:3.4,pr:-14,pv:16,lr:0,lv:0}};
const TOUR={hand:[34,-64],sa:-1.36,L:79,glow:1,anim:{q:.2,iy:.9,cape:.8,capeUp:.1,vent:3.4,pr:-10,pv:12,lr:0,lv:0}};
const DEBOUT={hand:[40,-62],sa:-1.394,L:79,glow:1,anim:{q:0,iy:1,cape:.1,vent:1.5}};
const ecPos=C7C.ecPos(EC,GARDE,PI,Sn,TAU,corps,ecSol,lp,sm,w);
const ronde=(i,u,X)=>{const p=ronde_(i,u);if(!X||!X.rate)return p;/* plus de dôme : ils se referment sur lui */const a=X.uB!=null?X.uB:X.uM-.24,k=sm(w(u,a,X.uM));if(k<=0)return p;if(p.q>.55){const z=ronde_(i,a);return{...z,al:z.al*(1-w(u,a,a+.16)),b:Math.max(z.b,w(u,a,a+.16))}}return{...p,x:lp(p.x,HX+(p.sens<0?26:-26),k),y:lp(p.y,GY+4,k),s:lp(p.s,1.1,k),al:p.al*(1-sm(w(u,X.uM-.02,X.uM+.3))),rx:p.rx==null?null:lp(p.rx,40,k),b:Math.max(p.b||0,sm(w(u,X.uM-.05,X.uM+.2)))}};
const ronde_=(i,u)=>{const S0=ecSol(i),e=EC.T2+i*EC.pas,t1=e-.32,b=w(u,EC.pleine-.66+i*.16,EC.pleine-.3+i*.16),q=b*b*(3-2*b),rx=RD+62;if(u<t1)return{x:S0[0],y:S0[1]+19,s:1.16,sens:-1,o:DEBOUT,al:sm(w(u,EC.appel+i*.1,EC.appel+.4+i*.1)),nait:w(u,EC.appel+i*.1,EC.appel+.45+i*.1),front:1};if(u<e){const v=w(u,t1,e),k=v*v*.6+v*.4;return{x:lp(S0[0],HX+rx,k),y:lp(S0[1]+19,GY+6,k),s:1.16,sens:-1,o:TOUR,al:1,front:1}}const an=(u-e)*(6.6+2.4*q)+.02,z=Sn(an);return{an,q,x:lp(HX+Cs(an)*rx,CLB[0],q)+Cs(an)*30*q*(1-q),y:lp(GY+2+z*rx*.2,CLB[1]+20,q),s:lp(1.12+.14*z,.12,q),sens:z>0?-1:1,o:TOUR,al:(1-w(b,.85,1))*(z>0?.95:.7),front:z>0,rx:lp(rx,24,q),cy:lp(GY-34,CLB[1],q),b}};
const bouE=u=>CLR*Math.pow(EC.T.reduce((m,_,i)=>m+sm(w(u,EC.pleine-.5+i*.16,EC.pleine-.28+i*.16)),0)/EC.T.length,.6);
function lesTrois(c,u,dev,a,X){for(let i=0;i<EC.T.length;i++){const p=ronde(i,u,X);if(p.al<=0)continue;if(p.an!=null){/* leur lumière s'étire derrière eux */const n=Math.min(2.9,p.an);for(const [dy,e] of [[-22,17],[-66,24]]){const f=z=>[lp(HX,CLB[0],p.q)+Cs(z)*p.rx,p.cy+(dy+34)*(1-p.q)+Sn(z)*p.rx*.2-20*(p.an-z)*(1-p.q)];/* une traîne d'un seul trait, coupée là où elle passe derrière le dôme */let z0=p.an-n;while(z0<p.an-.02){const m=Math.floor(z0/PI+1e-6),z1=Math.min(p.an,(m+1)*PI);if((m%2===0)===dev&&z1-z0>.05)son(c,f,z0,z1,e*(1-.6*p.q),(dev?.95:.5)*(1-p.b),i*2+(e>20?1:0),u,24);z0=z1+1e-4}}}
  if(p.front===(dev?true:false)||(p.an==null&&dev)){if(p.nait!=null&&p.nait<1)for(let j=0;j<4;j++)meche(c,[0,1,2,3,4].map(k=>[p.x+(j-1.5)*13+5*Sn(k+j+u*9),GY+2-k*26*p.nait]),7,BL[2],.7*Sn(PI*p.nait));ancien(c,p.x,p.y+(p.nait!=null?14*(1-p.nait):0),p.s,p.sens,p.o,a+i*1.3,.92*p.al);lueur(c,p.x,p.y-60*p.s,90*p.s,'190,208,255',.35*p.al)}}}
const eclatsS={nom:'Les éclats',coups:P=>EC.T.map((t,i)=>({t,sorte:'garde',x:GARDE[0],k:.7+.2*i,son:'eclat'})),dur:EC.rel,pause:'lourd',fin:.45,gestes:()=>[...EC.T.map(t=>({k:'tap',t})),{k:'tenir',de:EC.T2-.24,t:EC.rel,rel:1,ca:-.35,ca3:-1.5,coups:[EC.T2,EC.T2+.35,EC.T2+.7]}],sec:EC.T.map(t=>[t-EC.vol,4]),vent:u=>u>EC.appel?.35*sm(w(u,EC.appel,EC.appel+.3))*(1-sm(w(u,EC.pleine-.5,EC.pleine))):0,
 /* trois coups de taille, chacun de tout le corps ; puis il relève l'arme et les appelle */clesH:C7C.clesH_3(EC,HACHE,REV),
 av:[[.72,.94,AV0-22,9],[1.4,1.6,AV0-34,8],[2.09,2.33,AV0-14,8],[2.91,3.13,AV0-48,11],[4.9,5.17,AV0,7]],ar:[[2.15,2.37,AR0+12,6],[5.05,5.35,AR0,6]],
 dos(c,u,X){for(let i=0;i<EC.T.length;i++){const h=EC.T[i];if(rang(u,h-.44,h+.1)){/* le fil de la lame laisse sa lumière dans l'air */const P=[];for(let j=0;j<=14;j++)P.push(corps(X.F,X.t0+Math.max(h-.44,u-.16+.16*j/14)).lame);bande(c,v=>surP(P,v),0,1,40*Sn(PI*w(u,h-.42,h+.1)),BL.slice(1),.9,18)}}
  const q=corps(X.F,X.t);if(q.fer&&u>EC.appel-.2&&u<EC.rel)lueur(c,q.fer[0],q.fer[1],90,'226,234,255',.7*sm(w(u,EC.appel-.2,EC.appel+.1))*(1-sm(w(u,EC.rel-.3,EC.rel))));if(X.g==null&&u>EC.appel)lesTrois(c,u,false,X.t,X)},
 dev(c,u,X){const g=X.g;for(let i=0;i<EC.T.length;i++){const h=EC.T[i],p=ecPos(X.F,X.t0,i,u);if(p&&(p.sol==null||u<EC.appel+.5+i*.1)){const al=p.sol>0?1-sm(w(u,EC.appel+.2+i*.1,EC.appel+.5+i*.1)):1,pu=p.sol>0?.35+.25*Sn(u*7+i)+sm(w(u,EC.appel-.3,EC.appel+.1)):0;
    if(p.vol!=null){/* il le porte devant lui, lancé de tout son poids */const k=sm(p.vol*1.6);ancien(c,p.x+70*k,GY+6-40*(1-k),lp(.55,1.2,k),-1,CHARGE,X.t+i,.95*sm(p.vol*3.4));bande(c,v=>{const k=v*v*.7+v*.3;return[lp(p.L[0],p.B[0],k)+20,lp(p.L[1],p.B[1],k)-14*Sn(PI*v)]},Math.max(0,p.vol-.6),p.vol,24,BL.slice(1),.7,14)}
    if(p.sol>0){c.fillStyle=`rgba(4,5,18,${.45*al})`;c.beginPath();c.ellipse(p.x+2,GY+5,17,3.4,0,0,TAU);c.fill()}lueur(c,p.x,p.y,56,'226,234,255',(.55+pu*.5)*al);eclat(c,p.x,p.y,p.a,p.l,al,u*2+i)}
   const d=u-h;if(d>=0&&d<.6){/* arrêté net, l'homme se défait en rubans */ancien(c,GARDE[0]+90+14*d,GY+6,1.2+.2*d,-1,CHARGE,X.t+i,.8*Math.pow(1-d/.6,2));for(let j=0;j<8;j++){const a=-1.2+HZ(j,61+i)*2.2,v=60+150*HZ(j,62+i),f=z=>[GARDE[0]+70+Cs(a+z*.7)*(v*d*1.6+34*z),GARDE[1]+30-90*(HZ(j,63)-.5)+Sn(a+z*.7)*(v*d*1.6+34*z)-40*d];bande(c,f,0,1,12*(1-d/.6),BL.slice(1),.8*(1-d/.6),7)}}}
  if(g!=null){/* la boule crève, ses deux éclats se dressent, l'esprit les frappe */if(g<.3)boule(c,CLB[0]+2.2*Sn(g*70),CLB[1]+1.8*Cs(g*83),CLR*(1+.25*w(g,.1,.26))*(1-w(g,.26,.3)),u,1);for(let i=0;i<EC.T.length;i++){const p=ecVol(X,i,g);if(!p)continue;if(p.A)EF.flot(c,v=>mil(p.A,p.B,v),v=>13*w(v,Math.max(0,p.z-.8),p.z),Math.max(0,p.z-.8),p.z,g,'or',{nf:8,nl:3,vit:700});lueur(c,p.x,p.y,p.A?60:46,'255,206,120',.55);eclat(c,p.x,p.y,p.a,p.l,1,u*2+i)}return}
  if(u<EC.appel||X.seul)return;lesTrois(c,u,true,X.t,X);if(!X.tient)return;const tr=u>=EC.pleine?1:0,fu=X.court?w(u,EC.rel,EC.rel+.42):0;/* au milieu d'un combo, relâchée, elle se dénoue et s'envole */if(fu>0)for(let j=0;j<9;j++){const a=j*TAU/9+fu*2,R=CLR*(.6+3.4*fu);son(c,z=>[CLB[0]+Cs(a+z)*(R+20*z),CLB[1]-60*fu*fu+Sn(a+z)*(R+20*z)*.8],0,.8,9,.9*Sn(PI*fu),j,u,8)}if(!fu)nourrit(c,bouE(u),u,w(u,EC.pleine-.5,EC.pleine));boule(c,CLB[0]+tr*2.2*Sn(u*70)*(1-fu),CLB[1]+tr*1.8*Cs(u*83)*(1-fu),bouE(u)*(1-sm(fu*1.6)),u,tr*w(u,EC.pleine,EC.pleine+.2))},
 contre:{dur:2.8,h:EC.h[0],h0:.7,/* la boule crève : l'esprit frappe ses deux éclats, coup droit, puis revers */arrets:[[.56,.04],[.86,.04],[EC.h[1],.1]],bruits:[[.4,'elan',.8],[.56,'eclat',.6],[.72,'elan',.8],[.86,'eclat',.7],[EC.h[1],'garde',.8]],
  H:piste([[0,{hx:26,hy:-104,sa:-1.5,q:-.04,glow:1}],[.5,{...H0}]],H0),
  /* il se couvre avec la hampe, tenue large ; le premier la lui rabat dessus, le second la lui arrache d'une main et lui renverse le buste */clesH:C7C.clesH_6(REV),
  av:[[.8,.96,AV0+16,6],[1.1,1.32,AV0+44,9],[2.2,2.48,AV0,8]],ar:[[.76,.92,AR0+26,8],[1.04,1.22,AR0+62,11],[1.95,2.25,AR0,8]],chocs:[[EC.h[0],.9],[EC.h[1],1.2]],
  dos(c,g,X){espritC(c,espritDe(X.CT||'eclats',X),g,[[.42,.62],[.76,.98]])},
  dev(c,g,X){lienC(c,espritDe(X.CT||'eclats',X),g,X);traits(c,CLB,g-.27,14,380,71,0,2.6);lueur(c,CLB[0],CLB[1],130,'255,226,170',g>.27?Math.exp(-(g-.27)*8):0);NS.eclats.frappe.forEach((f,i)=>touche(c,EV[i],g-f,75+i,.9,i?-.5:.2));EC.h.forEach((h,i)=>{const d=g-h;if(d>=0){const P=ecBut(X,i,h);brisure(c,P,d,.78+.1*i,81+i*7);/* l'éclat se brise sur l'acier : ses morceaux retombent */if(d<.9)for(let j=0;j<6;j++){const a=2.4+(HZ(j,83+i)-.5)*2.6,v=90+130*HZ(j,84+i),x=P[0]+Cs(a)*v*d,y=Math.min(GY+2,P[1]+Sn(a)*v*d*.7-60*d+560*d*d);eclat(c,x,y,j+d*9,15+8*HZ(j,86),1-sm(w(d,.55,.9)),d*12+j)}}})}},
 rate:{touche:.36,tot:4.1,chute:.2,dev(c,g,X){lache(c,g,X,bouE);choc(c,[HX+2,GY-88],g,1.3,-PI/2,141,BLC)}}};
const ecBut=(X,i,h)=>{if(X.but)return X.but[i];const q=corps(X.F,X.tc+h);/* le premier au buste, le second à l'épaule, sous le visage */return i?[lp(q.torse[0],q.tete[0],.55)-6,lp(q.torse[1],q.tete[1],.55)]:[q.torse[0]-12,q.torse[1]]};
function lache(c,g,X,ray,N){if(X.uB==null||g>=0||g<-.2)return;const r=ray(X.uB),k=w(g,-.2,0),y=lp(CLB[1],GY-92,k*k);EF.traine(c,[0,.25,.5,.75,1].map(v=>[lp(CLB[0],HX+2,k*v),lp(CLB[1],y,v)]),r*.5*k,N?'encre7':'lum7',g+3);boule(c,lp(CLB[0],HX+2,k),y,r,3+g,0,N)}
const RY={T:1.42,fin:2.62,part:1.1,coup:3.44,saut:3.92};
const FL=LB.flot(HX,GY,RD,[.32,.36,.42]);
const ryS=q=>[q.ceint[0],q.ceint[1],1.5,26,1.4];
const courant=(S,l,a,k)=>{if(k>=1)return FL.chemin(S,l,64,a,1);const q=Math.min(FL.fin,a*(S[2]||1.5)),p=FL.chemin(S,S[4]?l*S[4]:l,64,q,0);/* l'ombre part du sol : elle se lève jusqu'à sa poitrine, sinon on croirait à un saut */if(S[3])p[1]-=S[3]*sm(w(q,.12,.5));return k<=0?p:mil(p,FL.chemin(S,l,64,a,1),k)};
const nappeM=C7C.nappeM(EF,FL,GY,RY,cl,courant,lp,sm,w);
function nappe(c,S,u,u1,k,dev){const tete=u-RY.part,queue=Math.max(0,u-u1);if(tete<=0||queue>=FL.fin)return;const f=(l,o)=>v=>{const p=courant(S,l,v,k);return[p[0]+2.5*Sn(v*22-u*30+l*9)*(o||0),p[1]+3*Sn(v*17-u*26+l*7)*(o||0)]},n=28;
 /* une trentaine de filets, aucun ne part ni ne finit avec les autres : le courant n'a pas de bout, il se défait. Les larges font son corps, les fins courent dedans */const z=queue,b=Math.min(FL.fin,tete);
 for(let j=0;j<26;j++){const gros=j<9,l=(gros?(j+.5)/9:HZ(j,31))*.56;if((l<.3)!==dev)continue;const r1=HZ(j,3),r2=HZ(j,4),b_=Math.min(FL.fin*(1-.16*r2),tete-(gros?.03:0)-.2*r1*r1*sm(tete*4)),z_=queue>0?Math.max(0,queue-(gros?.02:0)-.24*r2*sm(queue*4)):0,L=b_-z_;if(L<.03)continue;son(c,f(l,1),z_,b_,gros?19-3*Math.abs(j-3.5)*.6:5+5*HZ(j,5),(gros?.3:.62)*(dev?1:.65),j,u,gros?26:22,[z_>0?Math.min(.5,.2/L):Math.min(.2,.02/L),Math.min(.6,.26/L)])}
 /* des éclats de lumière filent dedans, plus vite que lui */if(dev)for(let j=0;j<7;j++){const v=((u*1.5+HZ(j,7)*FL.fin)%FL.fin),a=Math.max(z,v-.16);if(v<b&&v-a>.02)bande(c,f(.04+.24*HZ(j,8),1),a,v,8,['#ffffff','#ffffff','#ffffff'],.85,8)}}
const lameX=u=>lp(PX-120,-190,w(u,RY.coup,RY.coup+.7));
const FY=GY+5;
const tLame=x=>RY.coup+.7*w(PX-120-x,0,PX+70);
const jeuF=(i,k)=>(HZ(i,k)-.5);
function devant(c,i,a,b,d,h){const yb=j=>FY+11+17*HZ(j,515),xj=j=>7*jeuF(j,516),k=sm(d/.07)*lp(1,.34+.2*h,sm(w(d,.1,.42)))+.05*Math.exp(-d*5)*Sn(d*42),L=17*(.55+.9*h)*k,X=v=>785+(v-785)/ech(FY),XA=X(b),XB=X(a),y0=FY+3,g2=3*HZ(i,517),H0_=[mx(XA,yb(i+1))+xj(i+1)+g2,yb(i+1)],H1=[mx(XB,yb(i))+xj(i)-g2,yb(i)],A0=[mx(XA,y0)+xj(i+3),y0],B0_=[mx(XB,y0)+xj(i+2),y0],t_=(h-.45)*.8*L,A1=[A0[0]+2,A0[1]-L-t_],B1=[B0_[0]+2,B0_[1]-L+t_],mh=.3+.4*HZ(i,518),M1=[lp(A1[0],B1[0],mh),lp(A1[1],B1[1],mh)+4*jeuF(i,519)],P=[A1,M1,B1,H1,H0_];
 /* son ombre dans la faille */poly(c,[A1,B1,[B0_[0],FY+4],[A0[0],FY+4]],'rgba(5,6,22,.55)');
 const C=SL.C;if(C){const q=C.width/1300,det=(H1[0]-H0_[0])*(A0[1]-H0_[1])-(A0[0]-H0_[0])*(H1[1]-H0_[1]),px=H1[0]-H0_[0],py=H1[1]-H0_[1],qx=A0[0]-H0_[0],qy=A0[1]-H0_[1],Ux=px,Uy=py,Vx=A1[0]-H0_[0],Vy=A1[1]-H0_[1],m=(Ux*qy-Vx*py)/det,n=(Vx*px-Ux*qx)/det,o=(Uy*qy-Vy*py)/det,r=(Vy*px-Uy*qx)/det;c.save();c.beginPath();P.forEach((p,j)=>j?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.clip();c.save();c.transform(m,o,n,r,H0_[0]-m*H0_[0]-n*H0_[1],H0_[1]-o*H0_[0]-r*H0_[1]);const x0=Math.max(-169,A0[0]-60),y=FY-8;c.drawImage(vu_(C),(x0+170)*q,(y+140)*q,(B0_[0]-A0[0]+130)*q,46*q,x0,y,B0_[0]-A0[0]+130,46);c.restore();
  const G_=c.createLinearGradient(0,Math.min(A1[1],B1[1]),0,Math.max(H0_[1],H1[1])),l=h>.5?'196,208,246':'8,10,34';G_.addColorStop(0,`rgba(${l},${.32*Math.min(1,k*1.6)})`);G_.addColorStop(.8,`rgba(${l},0)`);c.fillStyle=G_;c.fillRect(-190,FY-40,1340,90);c.restore()}
 ligne(c,[A1,M1,B1],T('marbre',.86,.85),1.4);/* la cassure des côtés meurt vers le sol */ligne(c,[B1,mil(B1,H1,.62)],T('marbre',.08,.7),1.3)}
function faille(c,u,dev){if(u<=RY.coup)return;const x=lameX(u),X=v=>785+(v-785)/ech(FY),n=30,pas=(PX-108+190)/n,mort=1-sm(w(u,RY.saut+.5,RY.saut+1.9)),bord=(i,s)=>{const x0=PX-108-i*pas,d=u-tLame(x0),o=d<=0?0:sm(d/.08)*lp(1,.42,sm(w(d,.15,.7)));return[x0+9*jeuF(i,501+s),FY+s*(1+5.5*o*(.25+1.5*HZ(i,503+s))),o,d]};
 const m=Math.min(n,Math.floor((PX-108-x)/pas)),H=[],B=[];for(let i=0;i<=m;i++){H.push(bord(i,-1));B.push(bord(i,1))}H.push([x,FY,0,0]);
 const dalle=(i,s)=>{/* une dalle du bord : son côté libre se soulève, l'autre reste au sol */const a=PX-108-i*pas*2.5,b=a-pas*2.5+1,d=u-tLame((a+b)/2);if(d<=0||a<-190)return;const h=HZ(i,511+s);if(s>0){devant(c,i,a,b,d,h);return}const k=sm(d/.07)*lp(1,.36+.14*h,sm(w(d,.1,.42)))+.05*Math.exp(-d*5)*Sn(d*42),L=(s<0?30:17)*(.65+.7*h)*k,y0=s<0?FY-17:FY+4,y1=s<0?FY-3:FY+24,XA=X(b),XB=X(a),Q=[[mx(XA,y0),y0],[mx(XB,y0),y0],[mx(XB,y1),y1],[mx(XA,y1),y1]],inc=(h-.4)*.7*L,P=s<0?[Q[0],Q[1],[Q[2][0]+2,Q[2][1]-L+inc],[Q[3][0]+2,Q[3][1]-L-inc]]:[[Q[0][0],Q[0][1]-L-inc],[Q[1][0],Q[1][1]-L+inc],Q[2],Q[3]];
  if(s<0){/* sa tranche cassée, tournée vers nous, éclairée par la faille */const g=c.createLinearGradient(0,P[3][1],0,FY);g.addColorStop(0,T('marbre',.5));g.addColorStop(.35,T('marbre',.3));g.addColorStop(1,mort>.02?`rgba(${lp(20,150,mort)|0},${lp(24,174,mort)|0},${lp(52,246,mort)|0},1)`:T('marbre',.1));poly(c,[P[3],mil(P[3],P[2],.4+.2*h).map((v,q)=>q?v+3*h:v),P[2],[Q[2][0],FY],[Q[3][0],FY]],g)}
  colle(c,Q,P);poly(c,P,s<0?'rgba(6,8,30,.3)':`rgba(214,224,255,${.2*k})`);ligne(c,s<0?[P[3],P[2]]:[P[0],P[1]],T('marbre',.86,.9),1.4);if(s>0)ligne(c,[P[1],P[2]],T('marbre',.08,.7),1.2)};
 if(!dev){if(m>0){/* le vide, sa lèvre du fond, et la lumière au fond */const f=[...H,...B.slice().reverse()];poly(c,f,'#05071a');c.save();c.beginPath();f.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.clip();const g=c.createLinearGradient(0,FY-8,0,FY+8);g.addColorStop(0,T('marbre',.34));g.addColorStop(.4,`rgba(110,136,226,${.85*mort})`);g.addColorStop(1,`rgba(236,242,255,${mort})`);c.fillStyle=g;c.fillRect(-190,FY-10,1300,20);c.restore();ligne(c,B.map(p=>[p[0],p[1]]),T('marbre',.72,.8),1.2)}
  for(let i=0;i<14;i++)dalle(i,-1);return}
 /* le rideau de lumière : il jaillit sous la lame et retombe derrière elle */const pr=w(u,RY.coup,RY.coup+.7),vie=1-sm(w(u,RY.coup+.62,RY.coup+.78)),haut=lp(128,58,sm(w(pr,.05,.62)));
 for(let i=0;i<34;i++){const x0=PX-112-i*(PX+70)/33+8*jeuF(i,521),d=u-tLame(x0);if(d<=0||d>.62)continue;const q=HZ(i,522),h=(d<.05?sm(d/.05):Math.exp(-(d-.05)*3.4))*lp(128,58,sm(w(PX-112-x0,20,360)))*(.55+.55*q),pn=10+26*q+90*d;son(c,v=>[x0+pn*v*v+3*Sn(v*6+u*22+i),FY-h*v],0,1,(11+9*HZ(i,523))*(1-d*.9),.95*(1-w(d,.3,.62)),i,u,12,[.05,.75])}
 if(vie>0){/* la lame elle-même, au bout de la déchirure : elle se courbe vers nous comme une étrave */lueur(c,x+18,FY-haut*.35,haut*1.25,'150,176,255',.6*vie);for(let j=0;j<5;j++){const h=haut*(1-.13*j)*sm(w(u,RY.coup,RY.coup+.06));son(c,v=>[x+j*9+4*Sn(v*5+u*30+j)-20*Sn(PI*v*.55)+(34+8*j)*v*v,FY+2-h*v],0,1,(j?19:25),vie*(j?.95:1.25),50+j,u,18,[.04,.55])}bande(c,v=>[x-20*Sn(PI*v*.55)+34*v*v,FY+3-haut*v],0,1,8,['#dfe8ff','#ffffff','#ffffff'],vie,16)}
 for(let i=0;i<14;i++)dalle(i,1)}
const rayonS={nom:'Le rayon',coups:P=>[{t:RY.T,sorte:'brulure',x:PX-110,x1:HX+RD-30,k:1,son:'rayon',fx:HX+RD,fy:GY-70},{t:RY.coup,sorte:'dalle',x:Math.min(P(RY.coup).fer[0],PX-100),k:1.25,son:'hallebarde'}],dur:RY.saut,apres:SAUT[1],pause:'lourd',fin:.62,gestes:()=>[{k:'tenir',de:RY.T-.22,t:RY.fin,ca:-.45,ca3:-.66,coups:[RY.T,RY.T+.4,RY.T+.8]},{k:'saut',t:RY.saut}],sec:[[RY.part,5],[RY.coup,11]],vent:u=>.4*sm(w(u,RY.part,RY.part+.2))*(1-sm(w(u,RY.fin-.2,RY.fin+.3)))+(u>RY.coup?.5*Math.exp(-(u-RY.coup)*2):0),
 /* appuyé sur l'arme, il ouvre la lanterne de l'autre main ; la lumière le pousse en arrière. Puis il arme derrière l'épaule et fend la dalle */clesH:C7C.clesH_4(HACHE,REV,RY),av:[[.74,.98,AV0-26,8],[3.02,3.22,AV0-8,9],[3.26,3.44,AV0-56,12],[4.55,4.82,AV0,7]],ar:[[3,3.2,AR0+12,6],[4.7,4.96,AR0,6]],
 marque(c,u,X){/* la lanterne prend toute la lumière de la salle */const n=sm(w(u,.7,RY.part))*(1-sm(w(u,RY.fin-.1,RY.fin+.5)));if(n>0){c.fillStyle=`rgba(4,5,20,${.42*n})`;c.fillRect(...LARGE_);const S=ryS(corps(X.F,X.t)),k=sm(w(u,RY.part-.03,RY.part+.06))*(1-sm(w(u,RY.fin-.2,RY.fin+.2)));if(k>0){lueur(c,S[0],S[1],330,'176,198,255',.62*k);LB.matiere.gerbes(c,S[0],S[1],[-3.05,-2.6,-2.2,-1.75,-1.3,-.8,-.4,.1],u*2,420,.42*k,'claire',.1);}}faille(c,u,false)},
 dos(c,u,X){const q=corps(X.F,X.t),S=ryS(q);if(rang(u,.62,RY.part)){/* la lumière du lieu revient à la lanterne */const k=w(u,.62,RY.part);for(let i=0;i<15;i++){const a=-PI+(HZ(i,3)*1.3-.15)*PI,r=lp(150,16,cl(k*1.35-.35*HZ(i,4))),l=34*(1-k*.5);bande(c,v=>[S[0]+Cs(a+.5*v*k)*(r+l*v),Math.min(GY+2,S[1]+Sn(a+.5*v*k)*(r+l*v)*.8)],0,1,6,BL.slice(1),Sn(PI*k)*.9,7)}}
  if(rang(u,3.2,3.62)){const P=[],a=Math.max(3.2,u-.17);let L=0;/* la trace du fer : une courbe, sans facette ni bout cassé */for(let j=0;j<=30;j++){const q=corps(X.F,X.t0+lp(a,u,j/30)).lame,z=P[P.length-1],d=z?Math.hypot(q[0]-z[0],q[1]-z[1]):9;if(d>=3){P.push(q);if(z)L+=d}}if(L>30)bande(c,v=>surP(P,v),0,1,Math.min(46*Sn(PI*w(u,3.2,3.62)),L*.22),BL.slice(1),.95,48)}if(q.fer&&u>RY.fin&&u<RY.coup+.1)lueur(c,q.fer[0],q.fer[1],84,'226,234,255',.8*sm(w(u,RY.fin,RY.fin+.3)));
  if(u>RY.part&&u<RY.fin+1.3){lueur(c,S[0],S[1],150,'226,234,255',.75*(1-w(u,RY.fin-.1,RY.fin+.4)));nappe(c,S,u,RY.fin-.58,X.k,false)}},
 dev(c,u,X){const e=u-RY.coup;if(e>0){/* le fer mord la dalle, la lame part */const o=corps(X.F,X.t0+RY.coup).fer,O=[Math.min(o[0],PX-100),GY];if(e<1.4)ESP.eclat(c,[O[0],GY-4],e,1,-PI/2,241,BLC);pierres(c,O[0],GY-6,e,12,243,1,-130);poudre(c,O[0],w(e,0,.9),12,245,1.1);faille(c,u,true);for(let i=0;i<5;i++){const t0=RY.coup+.08+i*.12;pierres(c,lameX(t0)+20,GY,u-t0,3,247+i,.6,60)}}
  if(X.g!=null&&X.g>.18)return;const q=corps(X.F,X.t),S=ryS(q);if(u>RY.part&&u<RY.fin+1.3){nappe(c,S,u,RY.fin-.58,X.k,true);if(!X.rate||X.uB!=null)for(let i=0;i<3;i++){if(X.uB!=null&&RY.T+i*.4>=X.uB)break;/* il pèse sur le dôme : des traits rejaillissent là où il touche */const d=u-RY.T-i*.4;traits(c,[HX+Cs(-.45)*RD,GY+Sn(-.45)*RD],d,14,230,101+i,-1,1.8,[BL[2],BL[4]],300)}}},
 contre:C7C.contre_2(AR0,AV0,ESP,GY,H0,NS,PI,REV,RP,choc,corps,espritC,lienC,lp,pierres,piste,poudre,remonte,w),
 rate:{touche:.14,tot:2.02,chute:.14,dev(c,g){choc(c,[HX+10,GY-54],g,.9,-2.6,115,BLC)}}};
const CL_={coup:.95,saut:1.8,toc:2.8,T:3.42,/* d'une onde à l'autre, quand elles rentrent */pas:.08,pleine:4.7,rel:5};
const clF=()=>CL_.T+.52+9*CL_.pas;
const CLB=[HX+8,GY-232];
const CLR=30;
const branle=u=>{const d=u-CL_.toc,f=u>CL_.coup?.014*Math.exp(-(u-CL_.coup)*2)*Sn((u-CL_.coup)*30):0;return f+(d<-.75?0:d<-.25?-.07*sm(w(d,-.75,-.25)):d<0?lp(-.07,.12,sm(w(d,-.25,0))):.12*Cs(d*3.2)*Math.exp(-d*.6))};
const levre=u=>{const a=branle(u);return[785-284*Sn(a),-174+284*Cs(a)]};
const RG=[411,424,440,460,484,512,546];
const HR=[1,1.02,.74,.4,.2,.08];
const LD=58;
const ech=y=>(y-330)/132;
const mx=(X,y)=>785+(X-785)*ech(y);
const onde=(u,x0)=>{const X0=785+(x0-785)/ech(GY),D=X0-(785+(HX-785)/ech(GY));return{X0,D,R:u<CL_.coup?0:(D+26)*Math.pow((u-CL_.coup)/(CL_.saut-CL_.coup),.92)}};
const houle=(d,R,D)=>{const e=(R-d)/150;if(e<=0||d<0)return 0;const f=e<.34?sm(e/.34):e<1.55?1-sm((e-.34)/1.21):0,b=e>1.55&&e<2.1?.07*Sn(PI*(e-1.55)/.55):0;return(f+b)*lp(168,76,Math.pow(cl(d/D),.8))*(1-.6*w(d,D,D*1.6))*(1-sm(w(R/D,1.12,1.95)))};
const colle=C7C.colle(SL,T,poly,vu_);
function dalles(c,u,x0,dev){const {X0,R,D}=onde(u,x0);if(R<=0||u>CL_.rel+.6)return;const repos=1-sm(w(u,CL_.rel-.6,CL_.rel+.6));
 for(let r=0;r<RG.length-1;r++){if((RG[r]>=440)!==dev)continue;const y0=RG[r],y1=RG[r+1],s0=ech(y0),s1=ech(y1),dr=Math.abs(r-2)*9,n=Math.floor((X0-14)/LD);
  for(let q=-14;q<=n;q++){const h1=HZ(q*7+r,411),h2=HZ(q*5+r*3,412),X=q*LD+(r%2)*29+r*7,X_=X+LD-1;if(X_>X0-14||mx(X_,y1)<-190)continue;const dg=X0-X+dr,dd_=X0-X_+dr;if(R<dd_)continue;const Hg=houle(dg,R,D)*HR[r],Hd=houle(dd_,R,D)*HR[r],m=(Hg+Hd)/2,v=1+(h1-.5)*.3,t_=(h2-.5)*.22*m,rs=(1.2+3*h2)*w(R-dd_,0,60)*repos*(1-.5*w(dg,D,D*1.8));if(m+rs<.8)continue;
   const G=Hg*v+rs,K_=Hd*v+rs*.5,Q=[[mx(X,y0),y0],[mx(X_,y0),y0],[mx(X_,y1),y1],[mx(X,y1),y1]],P=[[Q[0][0],y0-(G+t_)*s0],[Q[1][0],y0-(K_+t_)*s0],[Q[2][0],y1-(K_-t_)*s1],[Q[3][0],y1-(G-t_)*s1]].map(p=>[p[0]-m*.1,p[1]]),l=Math.min(1,m/26);
   /* les tranches : le côté, puis la face tournée vers nous ; pierre sombre, en assises, éclairée d'en dessous par le son */const face=C7C.face_2(T,c,h1,h2,l,ligne,lp,mil,poly);
   face(Q[1],Q[2],P[1],P[2],.15,0);face(Q[3],Q[2],P[3],P[2],.26,1);colle(c,Q,P);
   /* sa pente prend la lumière ou la perd */const pe=(P[0][1]-P[1][1])/LD;c.save();c.globalAlpha*=l;poly(c,P,pe>0?`rgba(214,224,255,${Math.min(.3,.36*pe)})`:`rgba(6,8,30,${Math.min(.42,-.5*pe)})`);c.restore();ligne(c,[P[3],P[2]],T('marbre',.84,.9),1.5);ligne(c,[P[0],P[3]],T('marbre',.66,.6),.9);
   if(m>14&&h1>.55){/* la lumière du son sort des joints */const z=m*s1*(.5+.5*h2),x=P[3][0];meche(c,[0,1,2,3,4].map(j=>[x+2*Sn(j+q),lp(Q[3][1],Q[3][1]-z,j/4)]),5*s1*l,BL[2],.55*l)}}}}
function suie(c,u,x0){const {R,D,X0}=onde(u,x0);for(let i=0;i<9;i++){const d=D*(.04+.17*i),t0=CL_.coup+(CL_.saut-CL_.coup)*Math.pow(d/(D+26),1/.92);poudre(c,mx(X0-d,GY),w(u,t0+.02,t0+1.05),6,151+i*3,.85,'#8d97c4');pierres(c,mx(X0-d,GY),GY-24,u-t0-.06,3,171+i,.8,-70)}}
function son(c,f,a0,a1,e,al,sd,u,n,fi){/* fi : ses bouts s'effilent sur cette part de sa longueur */if(al<=.01)return;n=n||34;const P=[];for(let i=0;i<=n;i++)P.push(f(lp(a0,a1,i/n)));const G=P.map((p,i)=>{const a=lp(a0,a1,i/n),q=P[Math.max(0,i-1)],z=P[Math.min(n,i+1)],h=Math.hypot(z[0]-q[0],z[1]-q[1])||1,k=(e*(.22+.5*Math.pow(.5+.5*Sn(a*3+sd*2.1+u*4.6),1.4)+.38*Math.pow(.5+.5*Sn(a*7+sd*5.3-u*9),2))+e*.1*Sn(a*31+u*60+sd))*(fi?sm(cl(i/n/fi[0]))*sm(cl((1-i/n)/fi[1])):1);return[-(z[1]-q[1])/h*k,(z[0]-q[0])/h*k]});
 c.save();c.globalCompositeOperation='screen';for(const [k,o,col] of [[3.2,.1,'112,140,236'],[2.1,.2,'138,164,248'],[1.25,.36,'176,198,255'],[.62,.42,'232,240,255']]){c.fillStyle=`rgba(${col},${o*al})`;c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0]+G[i][0]*k,p[1]+G[i][1]*k):c.moveTo(p[0]+G[i][0]*k,p[1]+G[i][1]*k));for(let i=n;i>=0;i--)c.lineTo(P[i][0]-G[i][0]*k,P[i][1]-G[i][1]*k);c.closePath();c.fill()}c.restore()}
const PF=[[0,40,-216],[.1,72,-206],[.22,92,-186],[.42,110,-146],[.64,130,-98],[.82,153,-56],[.93,173,-26],[1,196,-6]];
const galbe=v=>{let i=1;while(i<PF.length-1&&PF[i][0]<v)i++;const a=PF[i-1],b=PF[i],k=cl((v-a[0])/(b[0]-a[0]));return[lp(a[1],b[1],k),lp(a[2],b[2],k)]};
const NA=10;
const anne=C7C.anne(CLB,CLR,CL_,Cs,GY,HX,HZ,NA,PI,Sn,cl,galbe,levre,lp,sm,w);
const serre=(q,u,X)=>{if(!X||!X.rate)return q;const k=sm(w(u,X.uB!=null?X.uB:X.uM-.2,X.uM));if(k<=0)return q;return{...q,x:lp(q.x,HX+4,k),y:lp(q.y,GY-8-110*(1-q.v),k),rx:lp(q.rx,16+20*q.v,k),mort:sm(w(u,X.uM-.02,X.uM+.28))}};
const surA=(q,a)=>[q.x+Cs(a)*q.rx,q.y+Sn(a)*q.rx*q.pl+Cs(a)*q.rx*q.tilt];
function lumiereCloche(c,u,dev,al,X){const L_=[],A0=dev?0:PI;for(let i=0;i<NA;i++){const q=serre(anne(i,u),u,X);if(q.mort){if(q.mort>=1)return;if(!i)al*=1-q.mort}if(!q.on)break;L_.push(q)}
 const n=L_.length-1;if(n<1)return;const vif=al*sm(w(L_[0].a,0,.18))*(1-sm(w(L_[0].b,.55,1)));if(vif<=.01)return;
 /* un point de la robe : z du bas (0) au cerveau (1), a son angle */
 const S=(z,a)=>{const m=cl(z)*n,i=Math.min(n-1,m|0),k=m-i,A=surA(L_[i],a),B=surA(L_[i+1],a);return[lp(A[0],B[0],k),lp(A[1],B[1],k),lp(L_[i].rx,L_[i+1].rx,k)]},R0=L_[0].rx,ex=R0/196,G0=c.globalAlpha;
 const tour=(z0,z1,m)=>{const P=[];for(let j=0;j<=24;j++)P.push(S(z0,A0+PI*j/24));for(let j=1;j<=m;j++)P.push(S(lp(z0,z1,j/m),A0+PI));for(let j=1;j<=24;j++)P.push(S(z1,A0+PI-PI*j/24));for(let j=1;j<m;j++)P.push(S(lp(z1,z0,j/m),A0));return P};
 c.save();c.globalAlpha=G0*vif;
 /* en travers : bleu profond sur les flancs, un large reflet du côté de la grande cloche, presque rien de face */const x0=L_[0].x,lisse=(L,o)=>{const g=c.createLinearGradient(x0-R0,0,x0+R0,0);for(const[v,k,q]of L)g.addColorStop(v,`rgba(${lp(52,236,q)|0},${lp(70,243,q)|0},${lp(146,255,q)|0},${k*o})`);return g},
 /* une moulure : une bande du galbe, pleine, le dessous dans l'ombre */moule=(z0,z1,o)=>{const m=lp(z0,z1,.42);poly(c,tour(z0,z1,2),lisse([[0,.6,.6],[.06,.95,.85],[.2,.85,.55],[.5,.7,.5],[.7,.85,.75],[.86,1,1],[.95,.95,.85],[1,.6,.5]],o));poly(c,tour(z0,m,1),lisse([[0,.6,.15],[.5,.5,.2],[.86,.45,.6],[1,.6,.25]],o*.7))};
 c.save();c.beginPath();tour(0,1,16).forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle=lisse(dev?[[0,.6,.6],[.04,.9,.75],[.13,.72,.3],[.3,.36,.12],[.48,.18,.15],[.62,.24,.35],[.74,.5,.7],[.84,.82,1],[.91,.75,.6],[.97,.88,.3],[1,.6,.5]]:[[0,.8,.05],[.5,.5,0],[1,.8,.1]],dev?.9:.62);c.fill();c.clip();
 /* la matière : des voiles de lumière qui coulent du cerveau à la lèvre, serrés sur les flancs */
 const V=[[],[],[],[]],N=dev?72:24;for(let i=0;i<N;i++){const k=i%24,f=(HZ(k,701)+u*(.42+.22*HZ(k,702))-(i/24|0)*.035+1)%1,z=1-f,q=HZ(k,703)*2-1,e=Math.sign(q)*(1-Math.pow(1-Math.abs(q),2.1)),a=A0+PI*(.5+.5*e*(dev?1:-1)),p=S(z,a),b=Math.abs(Cs(a)),l=cl(.42+.4*Cs(a)+.3*(HZ(k,704)-.5)-(dev?0:.3)),r=(6+9*HZ(k,705))*lp(.45,1,p[2]/196)*(.35+.75*b)*Math.min(1,f*7,(1-f)*9+.35)*ex*[1,.8,.55][i/24|0];V[Math.min(3,l*4|0)].push([p[0],p[1],r])}
 V.forEach((B,k)=>B.length&&EF.nuage(c,'lum7',B,[.22,.44,.68,.95][k],dev?.5:.3));
 /* de larges plis doux suivent le galbe */if(dev)for(let j=0;j<5;j++){const a=A0+PI*(.05+.9*(j+.5*HZ(j,711))/4.4)+.05*Sn(u*2.2+j*2);son(c,z=>S(z,a),.06,.97,(10+9*HZ(j,712))*ex,vif*(dev?.3:.14)*(.45+.6*Math.abs(Cs(a))),31+j,u*.5,18,[.3,.3])}
 c.restore();
 /* l'épaule, puis la lèvre : deux moulures pleines, le dessous sombre, le reflet au même endroit que sur la robe */
 if(n>4)moule(.71,.75,dev?.5:.2);moule(0,.12,dev?.95:.5);
 /* le cerveau : fermé, bombé */if(dev&&n===NA-1){const q=L_[n],h=q.rx*.36,P=[];for(let j=0;j<=14;j++)P.push(surA(q,PI*j/14));for(let j=0;j<=14;j++){const a=PI+PI*j/14;P.push([q.x+Cs(a)*q.rx,q.y+Cs(a)*q.rx*q.tilt+Sn(a)*h])}const g=c.createRadialGradient(q.x+q.rx*.5,q.y-h*.3,1,q.x+q.rx*.1,q.y+h*.2,q.rx*1.1);g.addColorStop(0,'rgba(226,236,255,.6)');g.addColorStop(.5,'rgba(140,166,234,.4)');g.addColorStop(1,'rgba(110,134,214,.36)');poly(c,P,g)}
 /* elle éclaire : la lumière déborde d'elle */if(dev){const p=S(.45,PI*.5);lueur(c,p[0]+R0*.3,p[1],R0*1.25,'176,200,255',.3*vif)}
 /* des grains pris dans la coulée */if(dev){const P=[];for(let i=0;i<22;i++){const f=(HZ(i,731)+u*(.6+.4*HZ(i,732)))%1,p=S(1-f,PI*HZ(i,733));P.push([p[0],p[1],(1+1.8*HZ(i,734))*Sn(PI*f)*ex,i+u*5])}EF.grains(c,'lum7',P,.95,.9)}
 c.restore();
 /* la lèvre pose sa lumière sur les dalles */if(dev){const q=L_[0];if(q.a>.8){const k=(q.a-.8)*5*(1-q.b);c.save();c.translate(q.x,GY+16);c.scale(1,.24);lueur(c,0,0,q.rx*1.25,'150,176,250',.55*k);c.restore()}}}
const onde3=C7C.onde3(CL_,Cs,EF,HZ,PI,Sn,levre);
let OG=null;
function ombreG(c,X,k){if(k<=.01||!SL.C)return;if(!OG){OG=toile_();OG.width=650;OG.height=340}const g=OG.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,650,340);g.setTransform(.5,0,0,.5,85,70);const x=corps(X.F,X.t).X;g.save();g.translate(x-70,GY+30);g.scale(1.95,1.95);g.translate(-x,-GY);X.F.grand.nuC=1;premier(g,X.F,X.t,X.t);X.F.grand.nuC=0;g.restore();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#05061a';g.fillRect(0,0,650,340);/* sur la pierre elle est noire ; sur les nuages, elle n'est qu'un voile */if(!OG.s){const e=OG.s=toile_();e.width=650;e.height=340;const q=e.getContext('2d');q.drawImage(vu_(SL.C),0,0,650,340);q.fillStyle='rgba(0,0,0,.62)';q.fillRect(0,0,650,340)}g.globalCompositeOperation='destination-in';g.drawImage(vu_(OG.s),0,0);/* elle meurt au ras du sol */g.globalCompositeOperation='destination-out';const l=g.createLinearGradient(0,258,0,290);l.addColorStop(0,'rgba(0,0,0,0)');l.addColorStop(1,'rgba(0,0,0,1)');g.fillStyle=l;g.fillRect(0,258,650,90);c.save();c.globalAlpha*=k;for(const [a,b] of [[0,0],[3,1.5],[-3,2]]){c.globalAlpha=k*.3;c.drawImage(vu_(OG),-170+a,-140+b,1300,680)}c.restore()}
function chute(c,u,t0,k,sd){[92,320,610,930].forEach((x,i)=>{for(let j=0;j<4;j++){const d=u-t0-.05*j-.08*HZ(i*4+j,sd);if(d<=0||d>1.3)continue;const X=x+(HZ(i*4+j,sd+1)-.5)*62,y=172+230*d*d+30*d,l=26+70*d;meche(c,[[X,y-l],[X+2*Sn(j+d*3),y-l*.5],[X-2,y]],(3+3*HZ(j,sd+2))*k,'#a7afd2',.6*(1-d/1.3))}pierres(c,x+(HZ(i,sd+4)-.5)*50,176,u-t0-.05*i,2,sd+5+i,.55*k,0)})}
const bouR=u=>CLR*Math.pow(w(u,CL_.T+.42,clF()),.6);
function boule(c,x,y,r,t,k,N){if(r<2)return;const o=N===OB;EF.boule(c,o?'encre7':'lum7',x,y,r,t,k||0,o?'146,104,255':'226,234,255')}
const nourrit=(c,r,t,q,N)=>{if(r>1&&q>0&&q<1)EF.bras(c,N===OB?'encre7':'lum7',CLB[0],CLB[1],r,30+44*Sn(PI*Math.pow(q,.8)),t,Math.min(1,q*6)*(1-sm(w(q,.8,1))))};
const clocheS={nom:'La cloche de lumière',coups:P=>[{t:CL_.coup,sorte:'dalle',x:P(CL_.coup).lan[0],k:1.25,son:'hallebarde'},{t:CL_.toc,sorte:'air',x:785,y:120,k:.9,son:'cloche'}],dur:CL_.rel,pause:'lourd',fin:.45,gestes:()=>[{k:'saut',t:CL_.saut},{k:'tenir',de:CL_.T-.24,t:CL_.rel,rel:1,ca:-PI/2,coups:[CL_.T]}],ba:branle,/* la vue se serre et se baisse pendant le silence, le coup la rejette */cam:u=>{const k=sm(w(u,1.95,2.72))*(1-sm(w(u,CL_.toc+.02,CL_.toc+.62)))+.12*(u>CL_.toc?Math.exp(-(u-CL_.toc)*5):0);return[1+.24*k,lp(480,452,k),lp(270,300,k)]},/* le souffle : drapeaux et nuages */vent:u=>{const f=(t0,k)=>{const d=u-t0;return d>0?k*sm(d/.16)*Math.exp(-d*1.5):0};return f(CL_.coup,.4)+f(CL_.toc,1)},sec:[[CL_.coup,12],[CL_.coup+.4,6],[CL_.saut,5],[CL_.toc,13]],
 /* le talon sonne la dalle de tout son poids ; puis il se relève, dresse l'arme vers la cloche au bout du bras, et l'abat vers nous */
 clesH:C7C.clesH_2(CL_,REV),
 av:[[.7,.93,AV0-34,12],[1.82,2.08,AV0-12,8],[2.58,2.79,AV0-52,12],[5.25,5.52,AV0,7]],ar:[[1.88,2.14,AR0+14,7],[5.4,5.7,AR0,6]],
 marque(c,u,X){/* avant le coup, la salle retient son souffle : tout s'éteint, sauf le fer. Puis la cloche sonne */const d=u-CL_.toc,n=d<0?sm(w(u,1.95,2.6)):lp(.1,.5,sm(w(d,.12,.6)))*(1-sm(w(u,CL_.rel,CL_.rel+.6)));if(n>0){c.fillStyle=`rgba(4,5,20,${.66*n})`;c.fillRect(...LARGE_)}if(d>-.01&&d<2.2){const m=levre(u),k=Math.exp(-Math.max(0,d)*2.1);lueur(c,m[0],m[1]-6,190,'236,242,255',k);lueur(c,m[0],m[1]+20,620,'150,176,250',.75*k)}ombreG(c,X,d<0?0:sm(d/.05)*(1-sm(w(d,.5,1.25))));chute(c,u,CL_.coup+.05,.8,301);chute(c,u,CL_.toc+.04,1.2,331);onde3(c,u,false)
  if(u>CL_.coup)dalles(c,u,corps(X.F,X.t0+CL_.coup).lan[0],false)},
 dos(c,u,X){const q=corps(X.F,X.t),x0=u>CL_.coup?corps(X.F,X.t0+CL_.coup).lan[0]:0;
  if(u>CL_.coup){const d=u-CL_.coup;EF.choc(c,[x0,GY-6],d,1.3,'lum7',121);traits(c,[x0,GY-4],d,20,420,123,-PI/2,2.8,[BL[2],BL[4]]);pierres(c,x0-6,GY-8,d,11,127,1.15,-90);poudre(c,x0,w(u,CL_.coup,CL_.coup+.9),14,125,1.2);if(d<.34)bande(c,v=>mil(q.lan,q.fer,v),Math.max(0,d/.2-.5),Math.min(1,d/.2),13*(1-w(d,.2,.34)),BL.slice(1),.9,10)}
  /* le fer appelle la cloche : sa réponse descend le long de l'arme */if(rang(u,2.12,CL_.toc)){const M=levre(u);for(let i=0;i<4;i++){const e=w(u,2.12+i*.1,2.46+i*.07);if(e<=0||e>=1)continue;const p=mil(M,q.tip,sm(e)),r=lp(118,9,Math.pow(e,.7));bande(c,v=>{const a=v*TAU;return[p[0]+Cs(a)*r,p[1]-44*Sn(PI*e)+Sn(a)*r*.2]},0,1,7*(1-.4*e),BL.slice(1),.85*Sn(PI*e),30)}}
  if(q.fer&&u<CL_.rel+.1){const k=sm(w(u,2.1,2.5))*(1-sm(w(u,CL_.rel-.2,CL_.rel+.1)));lueur(c,q.fer[0],q.fer[1],84+10*Sn(u*24),'226,234,255',Math.max(k,.7*sm(w(u,CL_.coup+.1,CL_.coup+.25))*(1-sm(w(u,1.4,1.7)))))}
  if(rang(u,2.61,3.07)){/* la taille : le fil de la lame reste dans l'air */const P=[],t1=Math.min(u,2.85);for(let j=0;j<=14;j++)P.push(corps(X.F,X.t0+lp(Math.max(2.61,u-.24),t1,j/14)).lame);bande(c,v=>surP(P,v),0,1,44*(1-w(u,2.81,3.07)),BL.slice(1),.95,20)}
  if(X.g==null)lumiereCloche(c,Math.min(u,CL_.rel),false,1,X)},
 dev(c,u,X){if(u>CL_.coup){const x0=corps(X.F,X.t0+CL_.coup).lan[0];dalles(c,u,x0,true);suie(c,u,x0)}onde3(c,u,true);const rs=X.rate===1&&u>=CL_.saut;if(u>CL_.saut-.12)poudre(c,HX,w(u,CL_.saut-.12,CL_.saut+.7),9,129,.8);if(rs&&u<CL_.saut+1.4){choc(c,[HX+6,GY-22],u-CL_.saut,1,-PI/2,131,BLC);pierres(c,HX+4,GY-10,u-CL_.saut,9,133,1)}
  if(X.g!=null)return;lumiereCloche(c,u,true,1,X);if(!X.tient)return;const tr=u>=CL_.pleine?1:0;nourrit(c,bouR(u),u,w(u,CL_.T+.42,clF()));boule(c,CLB[0]+tr*2.2*Sn(u*70),CLB[1]+tr*1.8*Cs(u*83),bouR(u),u,tr*w(u,CL_.pleine,CL_.pleine+.2))},
 contre:{dur:3.2,h:.72,h0:.56,/* la boule monte au-dessus de lui, l'esprit la frappe comme une cloche ; elle sonne sur son casque, et la grande cloche lui répond */arrets:[[.5,.05]],bruits:[[.36,'elan',1],[.5,'garde',.7],[.74,'cloche',.55]],
  ba:g=>g>.72?.075*Sn((g-.72)*3.4)*Math.exp(-(g-.72)*1.1):0,
  H:piste([[0,{hx:26,hy:-104,sa:-1.5,q:-.04,glow:1}],[.5,{...H0}]],H0),
  /* la boule le frappe à la tête : une main lâche, l'autre rattrape la hampe ; un genou à terre, il s'y appuie, puis se relève dessus */
  clesH:C7C.clesH_5(REV),
  av:[[.92,1.14,AV0+44,9],[2.65,2.95,AV0,8]],ar:[[.68,.9,AR0+54,10],[1.32,1.56,AR0+72,6],[2.45,2.77,AR0,9]],chocs:[[.72,1.3]],
  dos(c,g){espritC(c,NS.cloche,g,[[.38,.66]])},
  dev(c,g,X){lienC(c,NS.cloche,g,X);const h=.72,f=NS.cloche.frappe[0];if(g<h){const p=clVol(X,g),L=[];for(let j=0;j<=8;j++)L.push(clVol(X,Math.max(0,g-.14+.14*j/8)));EF.traine(c,L,CLR*.62*sm(w(g,.05,.2)),g>f?'or':'lum7',g);boule(c,p[0],p[1],CLR*p[2],3+g,1)}else brisure(c,corps(X.F,X.tc+h).tete,g-h,.92,143);
   touche(c,clVol(X,f),g-f,145,1.2,.2);poudre(c,AR0+20,w(g,1.56,2.26),8,137,.7)}},
 rate:{touche:.3,tot:4.2,chute:.2,dev(c,g,X){lache(c,g,X,bouR);choc(c,[HX+2,GY-88],g,1.5,-PI/2,141,BLC);poudre(c,HX,w(g,0,1),14,143,1.2)}}};
function volB(P,g){if(g<.26){const q=g/.26,a=PI*1.0*q*q;return[CLB[0]-Sn(a)*46,CLB[1]+(1-Cs(a))*9-6*Sn(a),1-.14*Sn(a)]}const v=w(g,.26,.56),z=.35*v+.65*v*v,A=[CLB[0],CLB[1]+18],M=[lp(A[0],P[0],.42),Math.min(A[1],P[1])-52],n=1-z;return[n*n*A[0]+2*n*z*M[0]+z*z*P[0],n*n*A[1]+2*n*z*M[1]+z*z*P[1],1]}
const DP=[PX+96,286];
const PA={tap:2,/* le bâton touche le dôme, puis lui */bris:2.155,h:2.34};
const SORTS={chaine:chaineS,eclats:eclatsS,rayon:rayonS,cloche:clocheS};
const FAC={chaine:[CH,{fin:3.55,tours:1},[3.3,3.95]],eclats:[EC,{pas:.24,pleine:4.15,rel:4.4},[3.6,3.85]],rayon:[RY,{fin:2.22},[1.9,2.3,2.75]],cloche:[CL_,{pas:.05,pleine:4.42,rel:4.72},[3.55,3.83]]};
const regle=C7C.regle(FAC,SORTS);
const ptE=(G,t,x,y)=>{const q=corpsE(G,t),p=q.p,a=p.a;return[q.X+(p.bx+x*Cs(a)-y*Sn(a))*ES,BY+(-112+p.by+x*Sn(a)+y*Cs(a))*ES]};
const vPlein=O=>(O.pl||O.r)-.3;
const rayV=(O,t)=>CLR*1.12*Math.pow(w(t,O.t+.55,vPlein(O)),.6);
const crevO=(c,p,d,k)=>{if(d<0||d>1.2)return;lueur(c,p[0],p[1],(150+230*w(d,0,.12))*k,'146,104,255',.85*Math.exp(-d*5));EF.choc(c,p,d,1.35*k,'encre7',14);traits(c,p,d,12,430*k,613,-.5,2.8,OBC)};
const CPN=30;
const CPM=9;
const CPD=.95;
const avalee=O=>O.uB!=null&&O.uB>(O.pl||O.r);
const capeFin=O=>O.brise!=null&&!avalee(O)?O.brise+1.05:1e9;
const sansCape=(O,t)=>t>=O.t-CPD&&t<capeFin(O);
const BUTE=.33;
const MA_=(()=>{if(SANS_.includes('MA_'))return{};const M=LB.marteler,
 PAS=1/60,
 AV=.6;
const etat=C7C.etat_2(AV,BUTE,M,PAS,lp,w);
return{AV,etat,bouclier(c,B,t,dx){const u=t-B.t+BUTE+.2,f=sm(w(t,B.t1+.12,B.t1+.36));if(u<0||f>=1||B.perd!=null&&t>B.perd+LB.DOME_CRUSH)return;c.save();c.globalAlpha*=1-f;M.bouclier(c,HX+dx,GY,t,{u,rep:t<B.t||t>=B.t1?null:etat(B,t).rep,casse:B.perd!=null&&t>=B.perd?t-B.perd:null});c.restore()}}})();
const duel=(M,v)=>bz([[HX+146,GY-94],[HX+186,GY-190],[M[0]-160,GARDE[1]-270],M],v);
function ouvertO(c,t,p,op,tp,fe){const k=sm(w(t,op,op+.22))*(1-sm(w(t,fe,fe+.14)));if(k<=.01)return;const q=.86+.14*Sn((t-op)*15),h=t>=tp+.07?1.35:1;lueur(c,p[0],p[1],(74+66*k)*h,'255,196,104',.95*k*q);lueur(c,p[0],p[1],36*q*h,'255,240,200',k);
 LB.fx.etoile(c,p[0],p[1],(13+21*k)*q*h,8,t*1.4,'#ffd98c',.42);LB.fx.etoile(c,p[0],p[1],(8+14*k)*q*h,8,t*1.4+.39,'#fffaf0',.5)}
const LANT=[HX+66,GY-96];
const ES=1.5;
const AVE=BX-34*ES;
const ARE=BX+27*ES;
const PUITS=[785,453];
const E0={...EB.R0,l1:0,l2:0,r1:0,r2:0,/* au repos, le talon sur la dalle, la pointe au ciel */la:-1.64,ap:1,gl:0,dm:0,p2:34,tw:0};
function corpsE(G,t){const p=BR7.place(G.P(t),G.P(t).bx,G.P(t).a),A=botte(G.av,t),Z=botte(G.ar,t),X=(A[0]+Z[0])/2+3.5*ES;return{p,X,P:{...p,dx:(X-BX)/ES,pl:(A[0]-X)/ES,pp:(Z[0]-X)/ES,l1:A[1]/ES,l2:Z[1]/ES,r1:A[2],r2:Z[2]},main:[X+p.x*ES,BY+p.y*ES],main2:[X+p.hx*ES,BY+p.hy*ES]}}
const blanc=C7C.blanc(BX,BY,EB,PUITS,corpsE);
const EP={/* la hache tombe d'en haut, revient d'estoc, puis la pointe se plante : l'ombre part dans la dalle */
 haut:h=>[[h-1.25,{}],[h-1,{dm:1,p2:24,tw:-8,by:12,bx:-4,a:-.1}],[h-.68,{x:-48,y:-176,ap:0,la:-1.36,a:.05,bx:5,by:3,tw:-12,v:.55}],[h-.3,{x:-33,y:-207,p2:21,a:.19,ra:.05,bx:13,by:-4,tw:-14,la:-.74}],[h-.12,{x:-74,y:-170,gl:16,a:0,bx:-14,by:7,v:.8,la:-1.95},'vif'],[h,{x:-104,y:-100,gl:34,p2:44,a:-.34,ra:.12,bx:-32,by:18,v:1.1,la:-3.3},'vif'],/* elle tombe plus bas que le coup et l'entraîne */[h+.11,{x:-101,y:-88,la:-3.5,by:28,a:-.42,ra:.2}],[h+.27,{x:-98,y:-97,la:-3.34,by:22,a:-.36}]],
 estoc:h=>[[h-.42,{x:-42,y:-120,gl:18,p2:36,a:.05,ra:-.04,bx:4,by:14,la:-3.04,v:.6}],[h-.2,{x:-34,y:-118,a:.08,bx:7}],[h,{x:-108,y:-102,gl:34,p2:44,a:-.36,ra:.14,bx:-34,by:24,la:-3.24,v:1.1},'vif'],[h+.12,{x:-100,y:-104,la:-3.18}]],
 plante:h=>[[h-.72,{x:-56,y:-172,gl:34,p2:20,dm:1,tw:-10,ap:0,a:.06,ra:.04,bx:2,by:0,la:-4.4,v:.6}],[h-.24,{x:-56,y:-196,a:.1,la:-4.66}],[h,{x:-78,y:-126,a:-.2,ra:-.06,bx:-14,by:24,la:-4.712,v:1.1},'in'],[h+.11,{by:33,a:-.29,y:-120}],[h+.3,{by:26,a:-.22,y:-125}]]};
const PG=h=>[[h-.5,{x:-22,y:-150,hx:-14,hy:-150,a:.14,ra:.02,bx:10,by:8,v:.6}],[h-.26,{x:-14,y:-152,a:.18,bx:13}],[h,{x:-104,y:-146,hx:6,hy:-140,a:-.3,ra:.1,bx:-24,by:15,v:1.1},'vif'],[h+.14,{x:-98,y:-144}]];
const FO=h=>[[h-.62,{hx:38,hy:-128,a:.13,bx:10,by:8,x:-54,y:-140,ra:-.05,v:.7}],[h-.36,{hx:54,hy:-92,a:.1,by:18}],[h-.17,{hx:-52,hy:-86,a:-.32,bx:-18,by:24,x:-60,y:-126,ra:.14,v:1.1},'vif'],[h+.14,{hx:-60,hy:-76,a:-.34,by:27}],[h+.42,{hx:-30,hy:-112,a:-.08,by:12,x:-62,y:-132}]];
function chaineE(c,G,t,h){const u=t-h,b=u<-.2?0:u<.3?Math.pow(w(u,-.2,.13),.85):1-sm(w(u,.3,.8));if(b<=.02)return;/* rentrée, elle s'efface en quelques images au lieu de disparaître d'un coup */const reste=1-sm(w(u,.4,.8));c.save();c.globalAlpha*=reste;const q=corpsE(G,t),M=q.main2,x0=M[0]-60,X=lp(x0,-160,b),P=[],n=44,sy=GY+1;for(let i=0;i<=n;i++){const v=i/n;if(v<.2){const p=bz([M,[M[0]-16,M[1]+(sy-M[1])*.6],[x0+6,sy-8],[lp(x0,X,.14)-8,sy]],v/.2);P.push([p[0],p[1]])}else{const k=(v-.2)/.8,x=lp(lp(x0,X,.14)-8,X,k);P.push([x,sy-Math.max(0,Sn(k*15-u*24))*13*(.35+.65*k)*(1-sm(w(u,.3,.7)))])}}
 fil(c,P,13,.52,{pres:1,sol:GY+9});/* l'ombre court sur les maillons */bande(c,v=>{const p=surP(P,v);return[p[0],p[1]-5+4*Sn(v*30-t*20)]},0,1,9,OB.slice(1),.75,40);const x=P[n][0];if(u<.2)for(let i=0;i<5;i++){const d=u+.15-i*.055;if(d>0&&d<.3)traits(c,[lp(PX-60,-160,cl(w(-.15+i*.055,-.2,.13))),GY+2],d*1.4,8,250,241+i,-.6,1.5,[OB[3],OB[4]],700)}c.restore()}
const nappeO=(c,t,t0,t1,k,dev)=>{const S=[PX-74,GY-8,1.2,20,1.8],u=t-t0+RY.part+FL.D[0];if(u>RY.part&&t<t1+1.2){nappeM(c,S,u,t1-t0+RY.part+FL.D[0]-.18,k,dev)}};
function lambeaux(c,p,d,n,sd,r){if(d<0)return;const cape=r==='ivoire',m=cape?6:4;
 if(!cape)for(let i=0;i<3;i++){const v=[(HZ(i,sd)-.3)*260,-(150+160*HZ(i,sd+1))],T1=.62+.2*HZ(i,sd+2),e=Math.min(d,T1),so=GY+5+10*HZ(i,sd+3),k=e/T1,x=p[0]+v[0]*e,y=p[1]+v[1]*e+(so-p[1]-v[1]*T1)*k*k;EF.caillou(c,i,x,y,d<T1?d*9+i:.2*i,.42,d<T1?0:1)}
 const Q=[];for(let i=0;i<m;i++)Q.push([HZ(i,sd+3),i]);Q.sort((a,b)=>a[0]-b[0]);
 for(const [z,i] of Q){const l=(cape?50:27)*(.75+.5*HZ(i,sd+4)),g=l*(cape?.62:.55),T1=(cape?1.15:.8)+.5*HZ(i,sd+2),/* la cape part derrière lui, jamais devant son visage */vx=cape?70+34*i+30*HZ(i,sd):(HZ(i,sd)-.38)*210,vy=-(cape?70+110*HZ(i,sd+1):120+170*HZ(i,sd+1)),so=GY+5+13*z,D=Math.min(d,T1),q=D/T1,/* il part vite, puis plane en travers */x=p[0]+(cape?16:0)+vx*T1*(1-Math.pow(1-q,2))*.75+18*Sn(D*5+i*2)*q*(1-q)*2,y0=p[1]+(cape?16+9*i:0),y=y0+vy*D*(1-.45*q)+(so-y0-vy*T1*.55)*Math.pow(q,2.2),a=lp((HZ(i,sd+5)-.5)*2+Sn(D*4.2+i)*.7,(HZ(i,sd+6)-.5)*.3,sm(q)),
   P=(v,e)=>{/* au bout du vol, le bout le plus bas se pose d'abord */const po=sm(w(d,T1-.2+.16*v,T1+.12+.24*v)),u=v-.5,on=Sn(v*5.2-D*9+i*2)*(1-.5*q),bo=.86+.14*Sn(v*9+i+e*2),/* en l'air */X=u*l,Y=e*g*.5*bo*(.72+.28*Sn(D*3.4+i))+on*l*.15,ax=Cs(a)*X-Sn(a)*Y,ay=Sn(a)*X+Cs(a)*Y,/* couché : la largeur suit la dalle, le milieu garde une bosse */sx=u*l*1.04+e*3*Sn(v*4+i),sy=e*g*.17*bo-(3.5+3*HZ(i,sd+7))*Sn(PI*v)*(1-.55*e*e)-1.6*Sn(v*11+i*3)*(e<0?1:.4);return[x+lp(ax,sx,po),y+lp(ay,sy,po)]},
   L=e=>[0,.17,.33,.5,.67,.83,1].map(v=>P(v,e)),h=cl((so-y)/150),et=cape&&i%3!==1?'ivoire':'nuit',v0=et==='ivoire'?.72:.36;
  c.save();c.globalAlpha*=.42*(1-.75*h);c.fillStyle='#04050f';c.beginPath();c.ellipse(x+3,so+3,l*(.52+.12*h),g*.15+1.5,0,0,TAU);c.fill();c.restore();
  /* la doublure dépasse d'un doigt au bord proche : c'est son épaisseur */if(et==='ivoire')K6.etoffe(c,[L(.8),L(1.16)],1,{r:'nuit',seed:sd+i*7,v:()=>.32,f:.2,ar:1});
  K6.etoffe(c,[L(-1),L(-.34),L(.34),L(1)],cape?4:3,{r:et,seed:sd+i*5,v:u=>v0-.16*u+.06*Sn(u*7+i),f:.6,ar:1.2});
  /* un bord garde son galon ; l'autre bout est déchiré, ses fils pendent */if(cape&&i%2===0)K6.galon(c,L(-.97),1.5,.52,'or7');
  for(const b of [0,1])for(let j=0;j<5;j++){const e=-.85+.42*j,o=P(b,e),z_=(b?1:-1)*(4+6*HZ(i*7+j,sd+8+b)),k=1-q;meche(c,[0,1,2,3].map(t=>[o[0]+z_*t/3,o[1]+t*(.5+1.6*k)+Sn(t+j+D*8)*(.4+1.4*k)]),2.6,T(et,(j%2?.82:.6)*(et==='ivoire'?1:.7)),1)}}}
const NE={
 /* 1. la crosse passe dans l'ombre du poignet ; il recule de deux pas et la retourne comme une manche */
 r1:{K:2.12,sol:GY-6,L:78,cour:.5,ne:[0,.4],part:[2.5,3.1],choc:.98,tire:[1.42,2.1],
  cles:[[0,22,-104,-1.4,0,.3,1,150],[.42,10,-108,-1.9,-.12,.7,1.8,196],[.98,58,-100,-.42,.26,1.7,-2,318,1],[1.36,56,-100,-.4,.24,.6,1,320],[1.74,22,-106,-1.05,-.2,1.2,3,268],[2.1,-6,-112,-2.1,-.3,1.4,4,226],[2.5,6,-108,-1.8,-.1,.5,1.6,220],[9,22,-104,-1.4,0,.3,1,218]],
  pas:{ar:[126,[.22,.44,214,8],[.72,.92,276,9],[1.44,1.64,212,8],[1.86,2.04,172,6]],av:[186,[.06,.28,236,8],[.5,.78,360,12],[1.62,1.86,264,9],[2.06,2.24,246,5]],plie:[[0,1],[.4,3],[.98,8],[1.36,7],[1.7,9],[2.1,8],[2.6,2]]}},
 /* 2. il pique la chaîne, l'enroule d'un tour autour du bâton, et arrache l'ombre du dos */
 r2:{K:2.12,sol:GY-6,L:78,cour:.5,ne:[0,.4],part:[3,3.6],choc:.9,tire:[1.86,2.5],
  cles:[[0,22,-104,-1.4,0,.3,1,150],[.42,14,-116,-1.8,-.1,.7,1.8,190],[.9,58,-80,.12,.28,1.7,-2,300,1],[1.12,54,-88,-.3,.2,.8,1,300],[1.34,46,-104,-1.9,.02,.9,2,296],[1.54,46,-100,-3.7,.04,.9,2,296],[1.76,54,-90,-6.1,.2,.8,1,298],[2.14,16,-100,-6.7,-.18,1.4,3,238],[2.5,-8,-104,-7.9,-.32,1.6,4,190],[2.9,6,-106,-7.9,-.12,.5,1.6,184],[9,22,-104,-7.68,0,.3,1,182]],
  pas:{ar:[126,[.2,.42,206,8],[.66,.84,254,8],[1.9,2.1,176,9],[2.28,2.46,134,6]],av:[186,[.06,.26,232,8],[.48,.74,344,12],[2.04,2.28,236,9],[2.46,2.64,210,5]],plie:[[0,1],[.4,3],[.9,10],[1.3,4],[1.76,7],[2.2,10],[2.5,9],[3,2]]}},
 /* 3. il court, bâton armé derrière lui, et abat la lanterne en pleine poitrine au moment où l'autre charge ; il pousse, puis chasse l'ombre du corps */
 ult:{K:2.68,sol:GY-6,L:78,cour:.5,ne:[0,.42],part:[3.5,4.3],choc:1.3,tire:[1.42,2.7],
  cles:[[0,22,-104,-1.4,0,.3,1,150],[.36,4,-100,-2.2,-.16,.7,1.8,150],[.62,-2,-104,-2.5,-.14,1.2,3,196],[1.02,0,-112,-2.55,-.2,1.8,4,206],[1.17,24,-118,-1.5,.06,2,5,218],[1.3,50,-97,-.1,.28,2,5,226,1],[1.5,48,-97,-.13,.23,.8,2,223],[2.1,54,-95,-.04,.32,.8,2,234],[2.4,44,-102,-.8,.1,1.4,3,230],[2.8,24,-104,-1.45,0,.7,1.6,222],[3.4,22,-104,-1.4,0,.3,1,220],[9,22,-104,-1.4,0,.3,1,220]],
  pas:{ar:[120,[.4,.6,162,10],[.84,1.02,176,9],[2.3,2.52,192,7]],av:[190,[.24,.42,214,6],[.58,.82,244,11],[1.04,1.27,294,12],[2.46,2.7,262,7]],plie:[[0,1],[.36,8],[.8,3],[1.3,8],[1.5,10],[2.1,9],[2.8,4],[3.4,1]]}}};
const prise=(E,u)=>{const p=ESP.poingA(E,Math.max(E.choc,u));return p[1]||p[0]};
const LOIN_=1e6;
const prevu=O=>O.pl||O.r;
const TR={cri:.5,lev:[1.15,3.05],h0:4.35};
const LEVE={x:-44,y:-182,ap:0,dm:1,la:-1.1,a:.13,ra:.05,bx:9,by:5,tw:-11,v:.55};
const LEVEP={x:-14,y:-152,hx:-14,hy:-150,a:.18,bx:13,by:8,ra:.02,v:.55};
function imageP(t,d){const K=[[0,{...E0,...LEVEP}],[t-d,{}],[t-d*.45,{x:-6,y:-156,a:.22,bx:16}],[t+.02,{x:-104,y:-146,hx:6,hy:-140,a:-.3,ra:.1,bx:-24,by:15,v:1.1},'vif'],[t+.6,{a:-.38,bx:-34}]];return{...image(t,d),P:piste(K,{...E0,...LEVEP}),nu:1,lame:()=>0}}
function image(t,d,poing){if(poing)return imageP(t,d);const K=[[0,{...E0,...LEVE}],[t-d,{}],[t-d*.45,{x:-34,y:-190,a:.2,la:-.9}],[t-.15,{x:-76,y:-164,gl:16,a:0,bx:-12,by:7,v:.8,la:-1.95}],[t+.02,{x:-104,y:-100,gl:34,p2:44,a:-.34,ra:.12,bx:-32,by:18,v:1.1,la:-3.2},'vif'],[t+.6,{a:-.4,bx:-38}]];
 return{t,d,P:piste(K,{...E0,...LEVE}),av:[AVE,[t-.3,t,AVE-112,12],[t+.01,t+.5,AVE-330,2]],ar:[ARE,[t-.12,t+.5,ARE-250,3]],noir:()=>0,image:1,al:u=>.6*sm(w(u,t-d,t-d*.6))*(1-sm(w(u,t+.06,t+.42)))}}
const feuO=(c,G,t,al,dev)=>{if(al<=.02)return;const q=corpsE(G,t),u=[Cs(q.p.la),Sn(q.p.la)],P=k=>[q.main[0]+u[0]*k,q.main[1]+u[1]*k],D=(66+(q.p.gl||0))*ES;if(!dev){for(const [k,r,o] of [[D,118,.6],[D*.55,80,.34]]){const p=P(k);lueur(c,p[0],p[1],r,'146,104,255',o*al*(.88+.12*Sn(t*9+k)))}return}
 for(let i=0;i<12;i++){const f=(t*(1.1+.5*HZ(i,521))+HZ(i,522))%1,p=P(D*(.6+.62*HZ(i,523))),l=(26+30*HZ(i,524))*(1-.4*f);meche(c,[0,1,2,3,4,5].map(j=>[p[0]+(HZ(i,525)-.5)*22+j*2.4+5*Sn(j*.9+i+t*8),p[1]-16*f-l*j/5]),7*(1-f),i%3?OB[0]:OB[3],.85*al*Sn(PI*f))}};
const ombreA=C7C.ombreA(Cs,GY,Sn,cl,corpsE,lp);
const HOLDS={N:1.15,F:.9};
const HREL=1.55;
const HCAPES={N:1.75,F:1.5,D:1.65};
const VOL=.56;
function deroule(k,F_,D){const h=TR.h0,L=[],HOLD=HOLDS[F_?'F':'N'],HCAPE=HCAPES[F_?'F':D?'D':'N'];let t=h;const a=(n,d,o)=>{t+=d;L.push([n,t,o||{}])};
 if(k==='fei'){a('feinte',.9,{d:1.7});a('haut',2.1);return L}
 if(k==='r1'){a('haut',0);if(!F_)a('feinte',1.85,{d:1});a('ombre',F_?1.7:1.6,{d:HOLD});a('chaine',HOLD+1.05);return L}
 if(k==='r2'){a('chaine',0);a('ombre',1.65,{d:HREL,rel:1});a('poing',HREL+1.75);a('feinte',1.75,{d:.9});a('ombre',1.6,{d:HOLD});return L}
 a('poing',0);a('ombre',1.6,{d:HOLD});if(!F_)a('feinte',HOLD+1.75,{d:.9});a('chaine',F_?HOLD+1.05:1.35);a('ombre',2.05,{d:HCAPE,rel:1,cape:1});return L}
const EA=(()=>{if(SANS_.includes('EA'))return{};const {sm,w,U}=MA,
 X0=SL.W0[0]/U,
 Z0=SL.W0[1]/U;
const T_={leve:6.7,debout:10.3,pas:12.3,cad:1.14,dur:.8,n:13,/* il s'arrête devant le sceau, le regarde, repart */halte:4,arret:2.3,/* la chaîne le retient : il s'arrête, puis tire */accroc:9,tire:1.9};
const but=[0,0];
{const Z=SL.W1[1]/U;but[0]=SL.W1[0]/U;but[1]=Z}
const CH=[];
{const G=[[X0,Z0],[1036/U,-650/U],[862/U,-520/U],[690/U,-385/U],[545/U,-232/U],but],N=G.length-1,g=i=>G[Math.max(0,Math.min(N,i))];for(let i=0;i<=200;i++){const p=i/200*N,k=Math.min(N-1,Math.floor(p)),u=p-k,m=d=>{const a=g(k-1)[d],b=g(k)[d],c=g(k+1)[d],e=g(k+2)[d];return .5*(2*b+(c-a)*u+(2*a-5*b+4*c-e)*u*u+(3*b-a-3*c+e)*u*u*u)};CH.push([m(0),m(1)])}}
const AR=[0];
for(let i=1;i<CH.length;i++)AR.push(AR[i-1]+Math.hypot(CH[i][0]-CH[i-1][0],CH[i][1]-CH[i-1][1]));
const LG=AR[200],
 au=s=>{let i=1;while(i<200&&AR[i]<s)i++;const k=cl((s-AR[i-1])/(AR[i]-AR[i-1]));return[lp(CH[i-1][0],CH[i][0],k),lp(CH[i-1][1],CH[i][1],k)]};
const loin=[[X0-24,Z0-9]],
 pres=[[X0-10,Z0+9]];
loin.push([5.3,5.85,X0-16,Z0-9,3]);
pres.push([5.75,6.35,X0+10,Z0+9,3]);
loin.roule=pres.roule=.72;
const D0=T_.pas,
 quand=k=>D0+(k-1)*T_.cad+(k>T_.halte?T_.arret:0)+(k>T_.accroc?T_.tire:0),
 HA=quand(T_.halte)+T_.dur,
 RE=quand(T_.halte+1),
 AC=quand(T_.accroc)+T_.dur-.12,
 TI=quand(T_.accroc+1);
for(let k=1;k<=T_.n;k++){const f=k%2,t=quand(k);let p=au(LG*k/(T_.n-.35)),x=p[0],z=p[1]+(f?-9:9);if(k===T_.n){x=but[0]-34;z=but[1]-6}if(k===T_.n-1){x=but[0]+27;z=but[1]+4}/* le pied proche, du côté de la chaîne, traîne un peu */(f?loin:pres).push([t,t+T_.dur+(f?-.04:.06),x,z,f?7:3.5])}
const arrive=quand(T_.n)+T_.dur,
 len=arrive+9.6;
const Q0={bx:0,by:0,a:0,ec:0,ra:0,x:-66,y:-130,hx:0,hy:-146,siege:0,sx:0,sy:-106,clos:0,rx:0,ry:0,lant:1,v:.4};
const Pq=piste(C7C.liste(AC,HA,RE,TI,T_,arrive,len,quand),Q0);
const allure=C7C.allure(PI,T_,cl,quand,sm,w);
const mou=t=>lp(lp(46,34,sm(w(t,T_.pas+1,HA))),0,sm(w(t,AC-1.6,AC)))+14*sm(w(t,AC+.5,TI-.3))*(1-sm(w(t,TI-.3,TI+.2)))+3*sm(w(t,arrive,arrive+1.5));
const F0_=C7C.F0(MA,Pq,T_,allure,arrive,len,loin,mou,pres,sm,w);
let F0=F0_();
const neuf=()=>{F0=F0_()};
const GR=7.7*U;
let dosL=null;
function peint(c,t,a,G){const ent=!G,F=G||F0,p=MA.pose(F,t),q=p.q,C=MA.file(F,t),B0=C[C.length-1],T0=SL.TROU,z=(B0[0]-T0[0])/T0[2],AI_=ARM.ici,AE=AI_<0?null:ARM.etat(EA,F,p,t,ent,AI_);if(AE&&AE.fente){c.save();c.translate(p.O[0],p.O[1]);c.scale(p.s,p.s);ARM.fente(c,AE,AI_);c.restore()}if(!F.nuC)MA.ombre(c,F,t);/* nuC : lui seul, sans chaîne ni ombre au sol, pour son ombre sur le mur */
 const R=PR.premier(c,p.O[0],p.O[1],a,{s:p.s,jb:1,sansO:1,B:[p.bx-Sn(a*.6)*1.2*(1-p.S),p.by-.65*Sn(a*1.25)*(1-p.S)],assis:p.S>.5?sm(w(p.by,-104,-70)):0,a:p.a-lp(-.1,-.03,p.S>.5?sm(w(p.by,-104,-70)):0),ec:q.ec,ra:q.ra+(ent?.75*(p.a+q.ec+.05):0),pan:MA.pan(F,t),tw:q.tw,rl:q.rl,court:MA.coupee(F,t),gl:p.gl,gp:p.gp,pl:p.pl,pp:[p.pp[0],p.pp[1]+(q.yp||0),p.pp[2]+(q.rp||0)],us:G&&G.us?G.us(t):0,h:p.S>.5?[p.bx+q.hx,q.hy]:mainP(p,q),h2:AE?AE.h:[q.x+(p.S>.5?p.bx*.4:0),q.y],clos:q.clos,rx:q.rx,ry:q.ry,lant:q.lant,flux:0,bal:F.bal(t),arme:AI_<0?null:{dm:AE.dm||0,bras2:(S,H)=>ARM.bras2(S,AE,H),main2:ARM.main2,bras:S=>ARM.bras(S,AE,AI_),peint:c=>ARM.peint(c,AE,AI_),main:(c,b)=>ARM.main(c,AE,b),bal:(F.balL||(F.balL=ARM.balance(F)))(t)},cape:c=>{c.save();if(ent&&t<T_.pas+1.9){/* au trône, l'étoffe reste entre les accoudoirs */const k=Math.pow(w(t,T_.pas+.5,T_.pas+1.9),2),q=(a,h)=>MA.ecran([MA.EST[0]+a,h,MA.EST[1]+27]),b=q(lp(34,130,k),0)[0],b2=q(lp(-34,130,sm(w(t,T_.pas+1.45,T_.pas+1.9))),0)[0],y=q(0,34)[1];c.beginPath();c.rect(-300,-300,b+300,y+300);c.rect(-300,y-.5,b2+300,900);c.clip()}MA.peint(c,F,t);c.restore()},dos:(c,an)=>{if(F.nuC)return;C.unshift([an[0],an[1],C[0][2]]);dosL=C;/* elle plonge dans le collier, derrière son bord avant */c.save();c.beginPath();c.ellipse(T0[0],T0[1],T0[2]+1,T0[3]+1,0,0,TAU);c.clip();PR.filP(c,[[...B0],[B0[0]-10*z,B0[1]+5,B0[2]],[T0[0]+T0[2]*z*.5,T0[1]+14,B0[2]],[T0[0]+T0[2]*z*.45,T0[1]+32,B0[2]]],GR,.2);c.restore();/* une seule chaîne : le collier, la pierre, son dos ; toujours devant le manteau et les jambes, derrière le bras */PR.filP(c,C,GR,.27)},/* puis, par-dessus l'épaulière, jusqu'à son poing */fil:(c,D,anneau)=>{const s=p.s/U;/* les premiers maillons du dos pendent à l'anneau, devant l'épaulière */if(!F.nuC){const L=[C[0]];let l=0;for(let i=1;i<C.length&&l<4;i++){const d=Math.hypot(C[i][0]-C[i-1][0],C[i][1]-C[i-1][1])/(C[i][2]||1)/(GR*1.5),k=Math.min(1,(4-l)/d);L.push([lp(C[i-1][0],C[i][0],k),lp(C[i-1][1],C[i][1],k),C[i][2]]);l+=d}PR.filP(c,L,GR,.27)}anneau();PR.filP(c,D.map(q=>[q[0],q[1],s]).reverse(),GR,.27)}});if(ent&&t<T_.pas+2)SL.accoudoir(c);if(ent&&t<arrive)SL.pointes(c,a);return R}
const chaine=c=>{if(dosL)PR.filP(c,dosL,GR,.27)};
function garde(P,pas,len){const x=but[0]+27,z=but[1]+4;return MA.monter({L:[[[but[0]-34,but[1]-6]],[[x,z],...pas.map(([a,b,d,l])=>[a,b,x+d,z,l])]],len,debout:-3,arrive:-1,q:t=>({...Q0,...P(t)})})}
function combat(F,len){const pas=(L,X,z,x0)=>{const D=()=>[[X+(L[0]-x0)/K_E,z+(L[0]-x0>0?2:0)],...L.slice(1).map(([a,b,p,h])=>[a,b,X+(p-x0)/K_E,z+(p-x0>0?2:0),(h||9)/K_E])];return D},K_E=1.18;
 let g=()=>[pas(F.av,but[0]-34,but[1]-6,AV0)(),pas(F.ar,but[0]+27,but[1]+4,AR0)()];if(F.sus){const g_=g;g=()=>g_().map((L,i)=>(L.sus=t=>F.sus(t,i),L))}const G={L:g(),relit(t){G.b.refait(t,()=>{G.L=g()})},len:1e9,debout:-3,arrive:-1,lourd:1,court:1,us:F.us,plante:p=>but[0]-63.5+(p.pl||0),q:t=>{const p={...Q0,...F.P(t)},vo=F.vo?F.vo(t):0;/* le dos ployé, après sa deuxième blessure */if(vo){p.bx-=3*vo;p.by+=3*vo;p.a-=.03*vo;p.ec-=.24*vo;p.ra-=.06*vo}/* penché en avant, il garde la tête droite et nous regarde : jamais le menton levé */{const k=sm(w(-p.a,.02,.2));if(p.ra>-.12)p.ra=lp(p.ra,-.12,k)}for(const [h,k] of F.chocs||[]){const d=t-h;if(d>=0&&d<.7){const e=Math.exp(-d*6)*k;p.bx+=Sn(d*46)*2.2*e;p.a+=Sn(d*31)*.035*e}}return p}};return MA.monter(G)}
const mainP=(p,q)=>{const s=p.V(24+(q.tw||0),-56+(q.rl||0)),X=s[0]-p.g.x,Y=-s[1],mou=(v,m)=>v<=m-8?v:v>=m+8?m:m-Math.pow(m+8-v,2)/32,y=mou(q.hy,Y+40),b=sm(w(y,Y-26,Y+2));return[mou(p.bx+q.hx-3,X+lp(12,-27,b)),y]};
const points=C7C.points(ARM,BR7,MA,cl,mainP);
const ou=t=>{const p=MA.pose(F0,t);return p.O[0]};
return{chaine,dosL:()=>dosL,neuf,T:T_,x0:X0,allure,ou,AC,TI,HA,RE,quand,get F(){return F0},arrive,len,peint,garde,combat,points}})();
const dire=(c,txt,al,y,z,haut)=>{if(al<=0)return;c.save();c.globalAlpha=al;c.font=`500 ${z||25}px ${haut?'"Alegreya SC"':'"Alegreya Sans"'},serif`;c.textAlign='center';c.fillStyle='rgba(5,6,18,.55)';const l=c.measureText(txt).width/2+26;if(!haut){c.beginPath();c.roundRect(480-l,y-27,2*l,40,6);c.fill()}else{c.fillText(txt,481,y+2)}c.fillStyle='#f4eede';c.fillText(txt,480,y);c.restore()};
const T0_=.8;
const un1=f=>{const T0=EC.T;EC.T=[T0[0],1e6,1e6];f();EC.T=T0};
const TD_=7.66;
const VT={T0:3.3,T1:5.1,fin:10.3};
const VP={/* l'ombre du puits tient la traîne ; quand son bras le relève d'un coup, le bas de la cape cède et reste au sol (Kevin, 26 déc. 2026) */cut:TD_,av:[[9.2,9.5,AV0+34,5]],chocs:[[VT.T1,.6],[6.3,.5],[7.5,.7]],cles:(({T1})=>[[0,{a:-.24,bx:-2,by:40,x:-66,gl:34,an:1.5,ap:1,hx:-4,hy:-106,rp:-1.5,yp:-20,ra:-.3,lant:.45,clos:.6}],[1.4,{ra:-.12,clos:.1,a:-.2}],[2.8,{a:-.22,ra:-.2}],[T1-.2,{a:-.2,ra:-.24,tir:.3}],/* le bras à la chaîne se lève sans lui */[T1+.22,{hx:58,hy:-128,a:-.1,bx:3,by:38,ra:.16,tir:1,tr:.8,v:.9},'vif'],[5.9,{hx:46,hy:-108,a:-.02,ra:-.3,ry:1.2,tr:1.2}],[6.3,{hx:49,hy:-112}],/* puis l'autre ; il cherche à les retenir */[6.5,{ap:0,x:-72,y:-136,gl:20,an:1.3,a:.04,ra:.05,lant:.7},'vif'],[7,{x:-66,y:-116,an:1.46,ra:-.2}],[7.4,{hx:38,hy:-104,x:-62,y:-104,an:1.5,a:-.18,by:40,ra:-.4,clos:.8}],/* la hallebarde se dresse au bout d'un bras qui n'est plus à lui */[7.75,{hx:62,hy:-142,x:-70,y:-158,an:1.86,a:.14,bx:10,by:35,ra:.42,clos:1,v:1.1,tr:1.6},'vif'],[8.8,{hx:60,hy:-138,y:-154,an:1.8,ra:.36,a:.1}],[10,{ra:.3}]])(VT)};
const US_=(()=>{if(SANS_.includes('US_'))return{};const NU=FIN.NU,
 umb=f=>{const g=K6.R.nuit;K6.R.nuit=NU;try{return f()}finally{K6.R.nuit=g}};
const etat=(t,o)=>({mainM:marionnette,mainH:levee,mainB:posee,...UM.etat(6.5,'surgit'),t,mar:1,fil:1,vol:1,gen:0,faim:0,cri:0,...o});
const halo=(c,s)=>{const O=UM.LIB(s).O;c.save();c.globalCompositeOperation='screen';for(const [x,y,r,a] of [[-10,-190,250,.34],[-60,-300,170,.26],[70,-110,190,.24]])LB.da.glow(c,O[0]+x,O[1]+y,r*(1+.03*Sn(s.t*.8+x)),'122,142,214',a);c.restore()},
 cerne=(c,s)=>{const B=[190,-60,1130,500],q=OM.calque('u-corps',B,.7,g=>{const s2={...s,surTorse:0,surTete:0};relu=1;try{UM.draw(g,s2);UM.tetes(g,s2)}finally{relu=0}});c.save();c.globalCompositeOperation='screen';c.globalAlpha*=.34;OM.pose(c,OM.lisere('u-bord2',q,6,4,'#5f78c8'));c.globalAlpha*=2.1;OM.pose(c,OM.lisere('u-bord',q,1.8,1.3,'#a9c0f4'));c.restore()};
function lieu(c,F,t,a,s,o){o=o||{};T7=t;SL.decor(c,a,{sc:0,ba:F.ba?F.ba(t):undefined});if(o.cloche)o.cloche(c);umb(()=>{LI.brume(c,a);LI.souffle(c,a,s);LI.pierres(c,a,s,0);halo(c,s);UM.contact(c,s);s.brasDevant=1;const elle=c=>{UM.draw(c,s);UM.agrippe(c,s);UM.tetes(c,s);cerne(c,s);s.brasD(c)};/* s.voile : elle recule dans la brume derrière ce qu'elle tient (partie 2) */if(s.voile>.01&&US_.voile)US_.voile(c,s.voile,elle);else elle(c);LI.pierres(c,a,s,1)})}
const TOUR=[[7.5,2.6,.35,3,5],[15,6,-.35,2,5],[15,4.5,-.12,2,4.8],[10,3.6,.12,3,5.2],[7.5,2.6,-.4,3,5]];
const brin=(c,L,e,g)=>{const n=L.length-1;/* de la chair étirée : large au doigt, fine au milieu, avec un côté éclairé par la lune et un côté d'ombre */const lar=v=>e*(.62+.55*Math.pow(Math.abs(v-.5)*2,2.2)),bord=(k0,k1)=>{const A=[],Z=[];L.forEach((p,j)=>{const a=L[Math.max(0,j-1)],b=L[Math.min(n,j+1)],h=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=-(b[1]-a[1])/h,y=(b[0]-a[0])/h,q=lar(j/n);A.push([p[0]+x*q*k0,p[1]+y*q*k0]);Z.push([p[0]+x*q*k1,p[1]+y*q*k1])});return A.concat(Z.reverse())};poly(c,bord(-1,1),T('nuit',.02));poly(c,bord(-.72,.72),T('nuit',.26-.06*(g||0)));poly(c,bord(.1,.66),T('nuit',.5-.12*(g||0)));poly(c,bord(.44,.66),T('nuit',.86-.2*(g||0)))};
const parNoeud=(f,nd)=>nd&&nd[2]>0?v=>{const p=f(v),h=v<.42?mil(f(0),nd,Math.pow(v/.42,.9)):v<.5?[nd[0],nd[1]]:mil(nd,f(1),(v-.5)/.5);return mil(p,h,nd[2])}:f;
const effil=(c,L,t,i)=>{for(let k=0;k<7;k++){const j=5+k%5,p=L[j],s=k%2?1:-1,l=9+9*HZ(k,i+741),P=[];for(let n=0;n<=5;n++){const v=n/5;P.push([p[0]+s*l*Math.pow(v,.7)+1.6*Sn(t*3+k+v*4)*v,p[1]+(k%3-1)*7*v+l*.55*v*v])}ligne(c,P,T('nuit',.05),1.9);ligne(c,P,T('nuit',.62),.8)}};
const doigtier=(c,p,k)=>{k=k||1;const X=p[0],arc=(y,rx,ry,a0,a1,w,col)=>{c.strokeStyle=col;c.lineWidth=w*k;c.lineCap='round';c.beginPath();c.ellipse(X,y,rx*k,ry*k,-.12,a0,a1);c.stroke()};
  /* la chair gonfle entre les tours ; chaque tour a son ombre, son corps rond, son arête à la lune */arc(p[1]+2.6*k,10,3.8,.1,PI-.1,7,'rgba(4,2,12,.4)');for(let i=0;i<3;i++){const y=p[1]-9*k+i*4.9*k,r=10.8-i*1.1;arc(y+1.5*k,r,3.7,.05,PI-.05,4.6,'rgba(4,2,12,.6)');arc(y,r,3.7,0,PI,4.2,T('nuit',.03));arc(y-.2*k,r,3.7,.06,PI-.06,2.8,T('nuit',.3));arc(y-.8*k,r-.2,3.6,.7,2.7,1.2,T('nuit',.56));arc(y-1.1*k,r-.4,3.5,1.5,2.4,.6,T('nuit',.95))}
  /* le nœud d'où part le fil */c.fillStyle=T('nuit',.03);c.beginPath();c.ellipse(X,p[1]+3.6*k,4.6*k,3.8*k,0,0,TAU);c.fill();c.fillStyle=T('nuit',.34);c.beginPath();c.ellipse(X-.4*k,p[1]+3.1*k,3.5*k,2.8*k,0,0,TAU);c.fill();c.fillStyle=T('nuit',.82);c.beginPath();c.ellipse(X-1.3*k,p[1]+2.1*k,1.4*k,.8*k,-.5,0,TAU);c.fill()};
const LB_=[104,34,62,136,48],
 frange=(c,L,t,sd)=>{const n=L.length-1,p=L[n],a=Math.atan2(p[1]-L[n-2][1],p[0]-L[n-2][0]);for(let k=0;k<6;k++){const l=5+17*Math.pow(HZ(k,sd*7+721),2),b=a+(HZ(k,sd*7+722)-.5)*1.5,q=PI/2,m=[p[0]+Cs(b)*l*.6,p[1]+Sn(b)*l*.6];ligne(c,[p,m,[m[0]+Cs(lp(b,q,.5))*l*.5+.8*Sn(t*2.2+k),m[1]+Sn(lp(b,q,.5))*l*.5]],T('nuit',k%2?.05:.5),k%2?1.5:.8)}};
function fils(c,s,A,o){o=o||{};umb(()=>{const D=UM.doigts(s);D.forEach((d,i)=>{if(o.cote!=null&&(i===1?0:1)!==o.cote)return;/* négatif : la possession, le premier fil de ce doigt descend (-1 : pas encore là) */const vient=o.pousse&&o.pousse[i]<0;if(vient&&o.pousse[i]<=-1)return;doigtier(c,d);const z=A[i],n=o.coupe?o.coupe[i]||0:0,te=o.tend?o.tend[i]||0:0,mou=(1-te)*(9+5*Sn(s.t*1.3+i))+(te>.5?1.6*Sn(s.t*60+i):0),M=[(d[0]+z[0])/2+mou*(i-2)*.5,(d[1]+z[1])/2+mou*.5],f=parNoeud(v=>{const u=1-v,q=(o.vib||0)*7*Sn(v*PI*2)*Sn(s.t*88+i*2)+(o.vib||0)*5*Sn(v*PI)*Sn(s.t*61+i);return[u*u*d[0]+2*u*v*M[0]+v*v*z[0]+q,u*u*d[1]+2*u*v*M[1]+v*v*z[1]]},o.nd),R=TOUR[i];
  const po=vient?1+o.pousse[i]:o.pousse?o.pousse[i]:1;if(po<1&&po>0){const L=[],m=10*(1-po);for(let k=0;k<=14;k++){const r=f(po*k/14);L.push([r[0]+m*Sn(k*1.1+s.t*30),r[1]])}brin(c,L,2.9,i<2?1:0)}
  if(n<1&&po>=1){const L=[];for(let j=0;j<=16;j++)L.push(f(j/16));/* son ombre sur le corps, là où il le frôle */if(i>1){const P=L.slice(i===2?13:7).map(p=>[p[0]+5,p[1]+4]);ligne(c,P,'rgba(8,6,24,.26)',5)}if(n>0){/* il ne tient plus que par le cœur */brin(c,L.slice(0,7),2.9,i<2?1:0);brin(c,L.slice(9),2.9,i<2?1:0);ligne(c,L.slice(5,11),T('nuit',.04),3);ligne(c,L.slice(5,11),T('nuit',.6),1.1);effil(c,L,s.t,i)}else brin(c,L,2.9,i<2?1:0);if(o.cede&&o.cede[0]===i&&o.cede[1]>0){const q=o.cede[1],m=L[8];ligne(c,L.map((p,j)=>[p[0]-1+1.6*q*Sn(s.t*170+j*2.6)*Sn(PI*j/16),p[1]]),`rgba(255,236,196,${.75*q})`,1.1);lueur(c,m[0],m[1],26*q,'255,214,150',.7*q);for(let j=0;j<7;j++){const e=q*1.25-.13*j;if(e<=0)continue;const p=L[5+j%6],b=(j%2?0:PI)+(HZ(j,731)-.5),l=(7+9*HZ(j,732))*Math.min(1,e*3);ligne(c,[p,[p[0]+Cs(b)*l*.6,p[1]-3+Sn(b)*l*.4],[p[0]+Cs(b)*l,p[1]+l*.5*e]],T('nuit',.55),1)}}
   /* les tours : ils mordent l'étoffe, la moitié de derrière ne se voit pas */const q=o.rot?o.rot[i]||0:0;c.save();c.translate(z[0],z[1]);c.rotate(R[2]+q);for(let k=0;k<R[3];k++){const y=(k-(R[3]-1)/2)*R[4];for(const [dy,w_,v] of [[2,3,-1],[0,3.7,.02],[-.2,2.3,.3],[-1,.9,.84]]){c.strokeStyle=v<0?'rgba(8,6,24,.3)':T('nuit',v);c.lineWidth=w_;c.lineCap='round';c.beginPath();c.ellipse(0,y+dy,R[0],R[1],0,v>.5?.5:.02,v>.5?2.1:PI-.02);c.stroke()}}c.restore();{/* le nœud, où le fil quitte la boucle */c.fillStyle=T('nuit',.05);c.beginPath();c.ellipse(z[0],z[1],4,3.2,R[2],0,TAU);c.fill();c.fillStyle=T('nuit',.5);c.beginPath();c.ellipse(z[0]-1,z[1]-1.2,2.8,2,R[2],0,TAU);c.fill()}
   for(let j=0;j<2;j++){const v=1-(s.t*.42+i*.23+j*.5)%1,p=f(v);lueur(c,p[0],p[1],8,'255,255,255',.55*Sn(PI*v))}}
  else if(!vient){/* cassé : le haut fouette puis pend du doigt, le bas claque et retombe, encore noué sur lui */c.save();c.globalAlpha*=1-(o.pousse&&po<1?sm(po*1.6):0);const e=o.d?o.d(i):9,x=e<0?0:Math.exp(-e*2.4),l=LB_[i],pend=(p,l,sd,up)=>{const L=[[p[0],p[1]]];let a=PI/2+(up||0)*x;const fo=17*Math.sqrt(60/l);for(let j=1;j<=12;j++){const v=j/12,b=a+(2.3*Math.min(1,66/l)*x*Sn(e*fo-v*4.6+sd)+.13*Sn(s.t*1.6+v*2.4+sd)+.5*(HZ(sd,703)-.5)*v)*(.35+v);L.push([L[j-1][0]+Cs(b)*l/12,L[j-1][1]+Sn(b)*l/12])}return L};const H=pend(d,l*(1+.35*x),i);brin(c,H,2.5,i<2?1:0);{const p=H[12];frange(c,H,s.t,i);if(e>=0&&e<.4)lueur(c,p[0],p[1],20,'255,206,120',1-e/.4)}/* libre (o.libre : depuis combien de temps), il s'en défait : les bouts glissent et tombent l'un après l'autre */const li=Math.max(0,(o.libre==null?-9:o.libre)-1-.14*i),al=1-w(li,.35,.75);if(al>0){const B=pend(i===2?[z[0]+21,z[1]+13]:z,[46,20,16,34,60][i],i+5,-2.2);c.save();c.globalAlpha*=al;c.translate(-10*li,340*li*li);brin(c,B,2.1,0);frange(c,B,s.t,i+5);c.restore()}c.restore()}})})}
let PA=null,
 PD=null,
 AV=null,
 QS=null,
 loinV=0;
const sombreV=L=>{const [x,y,w_,h]=L._b;return K6.cale(w_,h,-x,-y,c=>{K6.pose(c,L);c.globalCompositeOperation='source-atop';c.fillStyle='rgba(0,0,0,.22)';c.fillRect(x,y,w_,h)},L.width/w_)};
const pauM=C7C.pauM(Cs,K6,Sn,T,TAU,UM,ligne);
const avb=C7C.avb(K6,T,UM,ligne);
let QP=null,
 QN=null,
 PP=null,
 relu=0;
const petites=()=>{const {jour}=UM,D=LB.dpr,pt=(L,k)=>{const [x,y,w_,h]=L._b;return K6.cale(w_,h,-x,-y,c=>{c.imageSmoothingQuality='high';K6.pose(c,L)},k)};jour.mat=1;try{const Q=FIN.CO.doigts({});QP={};QN={};for(const n in Q){QP[n]=pt(Q[n],.58*D);LB.mem.zero(Q[n]);QN[n]=sombreV(QP[n])}const P=pauM(.32,0);PP=pt(P,.58*D);LB.mem.zero(P)}finally{jour.mat=0}};
const doigtV=(c,x,y,a,cb,g,z,L)=>{const Q=[FIN.CO.Q,QS,QP,QN][loinV];let A0=a;const P=[];for(let i=0;i<3;i++){const A=a+cb*(i*.95+(i?.15:0));P.push([x,y,A,i]);x+=Cs(A)*L[i]*z;y+=Sn(A)*L[i]*z;A0=A}const s=cb<0?-1:1;K6.pose(c,s>0?Q.og:Q.od,x,y,a+cb*3.1,z*.92);/* le dernier os s'arrête à la racine de l'ongle : elle se voit */const dk=Math.min(1,(L[2]+10)/84);for(let i=2;i>=0;i--)K6.pose(c,Q[(g>0?'g':'d')+i],P[i][0],P[i][1],P[i][2],i===2?z*dk:z,z);return[x,y]};
function main(c,o){umb(()=>{const z=o.z||1,g=o.g||1,cb=o.cb==null?.3:o.cb,ev=o.ev==null?1:o.ev,a=o.a,ux=Cs(a),uy=Sn(a),at=(x,y)=>[o.x+(x*ux-y*uy)*z,o.y+(x*uy+y*ux)*z],m=o.mir||1;
 if(o.av){const d=[o.x-o.av[0],o.y-o.av[1]],l=Math.hypot(...d),b=Math.atan2(d[1],d[0]),q=Math.max(1,(l+20)/500);c.save();c.translate(o.av[0],o.av[1]);c.rotate(b);c.scale((l+22*z)/500,z*(o.ep||1)*(m));c.drawImage(vu_(AV),-30,-85,560,170);c.restore()}
 const B=[[-50,-.2],[-17,-.07],[17,.06],[48,.2]],L=[82,64,50],T_=[.92,1.06,1.02,.84],pts=[];
 /* le pouce, derrière le dos de la main ou devant la paume */const pouce=()=>{const b=at(26,m*60);pts[4]=doigtV(c,b[0],b[1],a+m*lp(.35,1.15,o.po==null?.6:o.po),o.cbp==null?-m*Math.abs(cb)*.7:o.cbp,g,z*.98,[72,56,8])};
 if(!o.face)pouce();
 const doigts=()=>B.forEach(([y,e],i)=>{const b=at(112-Math.abs(i-1.4)*5,y),q=o.cd?o.cd[i]:1;pts[i]=doigtV(c,b[0],b[1],a+e*ev+.02*Sn((o.t||0)*1.2+i),cb*q*(1+.04*i),g,z*.8*T_[i],L)});
 if(o.face){K6.pose(c,PA,o.x,o.y,a,z);doigts();pouce()}else{doigts();K6.pose(c,PD,o.x,o.y,a,z)}o.pts=pts;o.pau=at(66,0)});return o}
const FL_=[82,64,50],
 courbure=(L,z,d,s)=>{const f=b=>{let x=0,y=0;for(let i=0;i<L.length;i++){const A=s*b*(i*.95+(i?.15:0));x+=Cs(A)*L[i]*z;y+=Sn(A)*L[i]*z}return[x,y]};let a=.03,b=1.32;for(let n=0;n<16;n++){const m=(a+b)/2,p=f(m);Math.hypot(p[0],p[1])>d?a=m:b=m}const p=f((a+b)/2);return[s*(a+b)/2,Math.atan2(p[1],p[0]),Math.hypot(p[0],p[1])]};
const doigtA=(c,B,Z,z,L,s)=>{const d=Math.hypot(Z[0]-B[0],Z[1]-B[1]),[cb,q,l]=courbure(L,z,d,s),A=Math.atan2(Z[1]-B[1],Z[0]-B[0])-q;return{/* ses jointures : ce qui le blesse suit l'os */get os(){const P=[B.slice()];let [x,y]=B;L.forEach((l_,i)=>{const b=A+cb*(i*.95+(i?.15:0));x+=Cs(b)*l_*z;y+=Sn(b)*l_*z;P.push([x,y])});return P},tip:[B[0]+Cs(A+q)*l,B[1]+Sn(A+q)*l],fn:c_=>doigtV(c_||c,B[0],B[1],A,cb,1,z,L)}};
const TIP=[[-150,82],[-114,95],[-76,101],[-40,99],[2,96]];
const marionnette=(c,s,S,bras)=>{const t=s.t,z=.58,X=(s.mx||0),Y=(s.my||0),o=s.ouv||0,W0=[496+X+(s.wx||0)+3*Sn(t*.9),40+Y+(s.wy||0)+4*Sn(t*1.05-.7)],/* le bras ne quitte jamais l'épaule : si elle part trop loin, elle emporte la main */lo=Math.hypot(S[0]-W0[0],S[1]-W0[1]),tr=Math.max(0,1-348/lo),D_=[(S[0]-W0[0])*tr,(S[1]-W0[1])*tr],W=[W0[0]+D_[0],W0[1]+D_[1]],a=PI-.16+(s.wa||0)+.03*Sn(t*.8),ux=Cs(a),uy=Sn(a),pl=.56,at=(x,y)=>[W[0]+(x*ux-y*uy*pl)*z,W[1]+(x*uy+y*ux*pl)*z],E=bras(W,172,182);
 /* l'avant-bras, un seul muscle du coude au poignet */if(E){const d=[W[0]-E[0],W[1]-E[1]],l=Math.hypot(...d);c.save();c.translate(E[0],E[1]);c.rotate(Math.atan2(d[1],d[0]));c.scale((l+16)/500,.5);c.drawImage(vu_(AV),-30,-85,560,170);c.restore();/* le coude : une rotule enveloppe le bout, le bras en sort */if(s.gaine){const S_=S;s.gaine(E,Math.atan2(E[1]-S_[1],E[0]-S_[0]),Math.atan2(d[1],d[0]),15,27,28,46,.33,1)}}
 const T_=TIP.map(([x,y],i)=>[496+X+D_[0]+(s.wx||0)*.5+x+o*(i-2)*18+3*Sn(t*1.15+i*1.9),42+Y+D_[1]+(s.wy||0)*.35+y-(s.dj?s.dj[i]||0:0)-o*(16+7*Math.abs(i-2))+4.5*Sn(t*1.4-i*1.1)]),R=[],F=[],Q_=[];
 /* du plus loin au plus près : l'auriculaire, l'annulaire, le majeur, l'index, puis le dos de la main, puis le pouce */const y0=[48,17,-17,-50],f=[.82,.98,1.02,.96];for(let i=0;i<4;i++){const q=doigtA(c,at(110-Math.abs(i-1.6)*5,y0[i]),T_[i],z*.98*f[i],FL_,-1);R.push(q.tip);F.push(q.fn);Q_.push(q)}const p=doigtA(c,at(34,-60),T_[4],z*.92,[78,64,16],1);R.push(p.tip);const F_=Q_;
 const peint=c=>{F.forEach((g,i)=>{loinV=i<2?3:2;g(c)});loinV=2;c.save();c.translate(W[0],W[1]);c.rotate(a);c.scale(z,z*pl*-1);K6.pose(c,PP,0,0,0,1);c.restore();p.fn(c);loinV=0};ourle(c,'F',W,z,[...F_,p],peint);s._tips=R;s._av=[E||S,W];s._ph=[...F_,p].map(q=>q.os);s._pau=at(60,0)};
const ourle=(c,n,W,z,D,f)=>{n='main'+n;let R=relu&&toiles7[n]&&toiles7[n]._r;if(!R){let x0=W[0]-112*z,y0=W[1]-112*z,x1=W[0]+112*z,y1=W[1]+112*z;for(const q of D)for(const [x,y] of q.os){x0=Math.min(x0,x-62*z);y0=Math.min(y0,y-62*z);x1=Math.max(x1,x+62*z);y1=Math.max(y1,y+62*z)}
  const m=LB.plein.m(c),k=Math.hypot(m.a,m.b)||1,X=(Math.floor(x0*k+m.e)-m.e)/k,Y=(Math.floor(y0*k+m.f)-m.f)/k,w_=Math.ceil((x1-X)*k),h=Math.ceil((y1-Y)*k),t=toiles7[n],g=toile7(n,Math.max(t?t.width:0,Math.ceil(w_/64)*64),Math.max(t?t.height:0,Math.ceil(h/64)*64));
  g.setTransform(k,0,0,k,-X*k,-Y*k);f(g);R=g.canvas._r=[0,0,w_,h,X,Y,w_/k,h/k]}
 const T=toiles7[n];if(relu){c.save();c.translate(-1.2,-.7);c.globalAlpha*=.62;c.drawImage(vu_(T),...R);c.restore();c.drawImage(vu_(T),...R);return}
 const o=toiles7.ourlet,b=toile7('ourlet',Math.max(o?o.width:0,T.width),Math.max(o?o.height:0,T.height));b.drawImage(vu_(T),0,0,R[2],R[3],0,0,R[2],R[3]);b.globalCompositeOperation='source-in';b.fillStyle='rgba(142,166,230,.62)';b.fillRect(0,0,R[2],R[3]);
 c.save();c.translate(-1.2,-.7);c.drawImage(vu_(b.canvas),...R);c.restore();c.drawImage(vu_(T),...R)};
const levee=(c,s,W,P,T_)=>{const z=.42,a=Math.atan2(P[1]-W[1],P[0]-W[0]),ux=Cs(a),uy=Sn(a),at=(x,y)=>[W[0]+(x*ux-y*uy)*z,W[1]+(x*uy+y*ux)*z],/* le cap d'un doigt suit ce qu'il cherche, sans jamais quitter son éventail ; k : à quel point il est tendu */vise=(B,T,e,l,k)=>{let d=Math.atan2(T[1]-B[1],T[0]-B[0])-a-e;d=Math.atan2(Sn(d),Cs(d));const b=a+e+Math.max(-.22,Math.min(.22,d*.5));return[B[0]+Cs(b)*l*k,B[1]+Sn(b)*l*k]},
 y0=[-50,-17,17,48],f=[.88,1.02,.98,.8],ev=[-.4,-.13,.13,.42],D=[0,1,2,3].map(i=>{const B=at(112-Math.abs(i-1.4)*5,y0[i]),q=z*.92*f[i];return doigtA(c,B,vise(B,T_[i+1],ev[i],196*q*1.02,[.965,.985,.98,.955][i]),q,FL_,i<2?1:-1)}),B=at(34,-52),p=doigtA(c,B,vise(B,T_[0],-.95,142*z*.9,.975),z*.9,[72,56,14],1);
 const peint=c=>{loinV=2;for(const i of [3,0,1,2])D[i].fn(c);K6.pose(c,PP,W[0],W[1],a,z);p.fn(c);loinV=0};ourle(c,'H',W,z,[p,...D],peint);s._d=[p,...D].map(q=>q.tip)};
const posee=(c,W,P,T_)=>{const z=.3,a=Math.atan2(P[1]-W[1],P[0]-W[0]),ux=Cs(a),uy=Sn(a),at=(x,y)=>[W[0]+(x*ux-y*uy)*z,W[1]+(x*uy+y*ux)*z],g=P[0]<UM.X0,y0=[46,16,-16,-44],D=[0,1,2,3].map(i=>{const Z=T_[g?i:i+1],B=at(104-Math.abs(i-1.5)*6,y0[i]);return doigtA(c,B,Z,z*[.9,1.04,1.02,.88][i],FL_,Z[0]<B[0]?-1:1)}),Zp=T_[g?4:0],Bp=at(36,g?-50:50),p=doigtA(c,Bp,Zp,z*.95,[72,60,30],Zp[0]<Bp[0]?-1:1);
 const peint=c=>{loinV=2;for(const i of [0,3,1,2])D[i].fn(c);K6.pose(c,PP,W[0],W[1],a,z);p.fn(c);loinV=0};ourle(c,g?'G':'D',W,z,[p,...D],peint)};
function volee(c,A,B,u,h,o){o=o||{};const n=o.n||7,d=o.d||.26,v=w(u,h-d,h);if(u<h-d-.5||u>(o.fin||h+.5)+.5)return;const arme=w(u,h-d-.45,h-d),al=1-sm(w(u,o.fin||h+.4,(o.fin||h+.4)+.4)),se=o.seed||1;umb(()=>{for(let i=0;i<n;i++){const q=(i-(n-1)/2)/((n-1)/2||1),S=o.D?o.D[i%o.D.length]:[A[0]+(HZ(i,se)-.5)*26,A[1]+q*(o.ea||30)],Zg=[B[0]+(HZ(i,se+1)-.5)*(o.lb||16),B[1]+q*(o.eb||34)],/* bloqués, ils retombent se planter dans la dalle */pq=o.sol||o.vers?w(u,h+.03,h+.22):0,Zs=o.vers?o.vers(i):o.sol?[o.sol+(i-(n-1)/2)*(o.ecart||15),GY+6+7*Sn(i*2.3)]:Zg,Z=[lp(Zg[0],Zs[0],pq),lp(Zg[1],Zs[1],pq*pq)],k=v<=0?0:Math.pow(v,1.5),
  /* bandés, ils se courbent en arrière comme des cordes d'arc ; partis, ils sont droits */P=[],N=16;if(v<=0){for(let j=0;j<=N;j++){const g=j/N,an=PI*.9*g*arme;P.push([S[0]+30*arme*Sn(an)+22*g*arme,S[1]-(16+22*q)*g*arme-14*arme*(1-Cs(an))])}}else for(let j=0;j<=N;j++){const g=j/N*k,on=(1-k)*24*Sn(g*9+i*2+u*20)+(v>=1?2.4*Sn(g*24-u*70)*Math.exp(-(u-h)*7):0);P.push([lp(S[0],Z[0],g),lp(S[1],Z[1],g)+on*Sn(PI*g)-30*Sn(PI*g)*(1-k)])}
  const e=(o.e||6)*(.7+.6*HZ(i,se+2));c.save();c.globalAlpha*=al;for(const [kk,col] of [[1,T('nuit',.03)],[.66,T('nuit',.3)],[.2,T('nuit',.8)]])bande(c,x=>{const p=surP(P,x);return[p[0]-(kk<.3?1:0),p[1]-(kk<.3?e*.22:0),1.05-.55*x]},0,1,e*2*kk,[col,col,col],1,20);c.restore()}})}
const duelV=(B,t)=>{const M=LB.marteler,V=M.arme({}),L=B.tc.filter(h=>t>=h);L.forEach((h,i)=>M.bras(V,i,i/B.but,h-(i?L[i-1]:B.t)));M.bras(V,L.length,L.length/B.but,Math.max(0,t-(L.length?L[L.length-1]:B.t)));V.L=L;/* il ne cède que peu à peu : le terrain gagné au début revient presque entier au sort */V.k*=lp(.42,1,Math.pow(w(t,B.t,B.t1),1.3));return V},
 APPUIS={F:4,N:6,D:8},
 mart=(T,d,o)=>{const n=(o&&o.n||APPUIS)[d]||6,D=o&&o.d||1.5;return{k:'mart',t:T,tc:Array.from({length:n},(_,i)=>T+.12+D*i/(n-1)),t1:T+.12+D+.16,but:n}},
 cede=(F,b)=>{b.tc=b.tc.slice(0,2);b.t1=b.tc[1]+LB.marteler.BRAS.brise;b.tot=1;F.casse=b.t1;F.mal=b.t1+.12},
 BOU=[HX+118,GY-80],
 martDe=(F,t)=>F.beats.find(b=>b.k==='mart'&&Math.abs(b.t-t)<.02);
let SIL=null;
const toiles7={},
 toile7=(n,W,H)=>{const e=toiles7[n]||(toiles7[n]=toile_());if(e.width!==W||e.height!==H){e.width=W;e.height=H}const g=e.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,W,H);return g},
 silhouette=(c,f)=>{const g=toile7('s',LB.plein.w(c),c.canvas.height);g.setTransform(LB.plein.m(c));g.save();f(g);g.restore();SIL=g.canvas},
 surLui=(c,k,f)=>{const S=SIL;SIL=null;if(!S||k<=.01)return f(c);/* la toile entière, ailes du téléphone comprises (LB.plein) */const W=LB.plein.w(c),H=c.canvas.height,m=LB.plein.m(c),g=toile7('f',W,H),b=toile7('b',W,H),z=m.a;
  g.setTransform(m);g.save();f(g);g.restore();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='destination-out';g.globalAlpha=.72*k;g.drawImage(vu_(S),0,0);
  /* le bord tourné vers la source prend sa lumière */b.drawImage(vu_(S),0,0);b.globalCompositeOperation='destination-out';b.drawImage(vu_(S),-2.6*z,1*z);b.globalCompositeOperation='source-in';b.fillStyle='#e2c8ff';b.fillRect(0,0,W,H);
  c.save();LB.plein.raw(c);const a=c.globalAlpha;c.drawImage(vu_(g.canvas),0,0);c.globalAlpha=a*.9*k;c.drawImage(vu_(b.canvas),0,0);c.restore()};
function colonne(c,t,B,S,l,o){o=o||{};const n0=B.t-(o.vol||.24);if(t<n0||t>B.t1+1.7)return;const V=B.duel(t),d=t-B.t1,/* o.pres : il bute contre le bouclier, un appui ne le recule que d'un cran */k_=o.pres?o.pres(t,B):V.k,B0_=o.bou||BOU;let F;
 if(t<B.t)F=mil(S,B0_,Math.pow(w(t,n0,B.t),1.4));else if(d<0)F=mil(B0_,S,k_);else if(!B.tot)F=mil(mil(B0_,S,k_),S,Math.pow(w(d,0,.13),1.4));else {/* il traverse le Veilleur, puis la dalle l'arrête derrière lui : même pente jusqu'au bout */const V_=[HX,GY-56],m=(V_[1]-S[1])/(V_[0]-S[0]),x1=Math.max(-230,V_[0]+44/Math.min(-.01,m)),q=w(d,0,.2);F=[lp(BOU[0],x1,q),lp(BOU[1],V_[1]+(x1-V_[0])*m,q)]}
 const f=(1+.2*(V.sp!=null?Sn(PI*V.sp):0))*(B.tot?1-w(d,.62,.8):1-w(d,.02,.16));if(f>.04&&Math.abs(F[0]-S[0])>8){const L_=Math.abs(F[0]-S[0]),sx=F[0]<S[0]?-1:1;/* le sol se soulève dessous */for(let i=0;i<7;i++){const x=S[0]+sx*(34+i*44);if((x-S[0])*sx>L_-14)break;const q=(t*2.1+i*.37)%1,z=(5+11*Sn(PI*q))*f;dalle(c,[[x-20,GY-3],[x+20,GY-3],[x+24,GY+16],[x-24,GY+16]],0,-z,.14*Sn(q*TAU+i)*f);if(q<.12)poudre(c,x,.1+q,3,701+i,.4)}{const a=c.globalAlpha;c.globalAlpha=a*Math.min(1,f*2);/* il éclaire celui qui le porte */c.save();c.globalCompositeOperation='screen';{const g=B.tot?1-w(d,.4,.6):1;LB.da.glow(c,S[0]+16,S[1]-34,120,'150,90,255',.42*g);LB.da.glow(c,S[0],S[1],46,'222,196,255',.8*g)}c.restore();/* passé, il ne maigrit pas : sa source se tarit et sa queue le suit à travers nous */surLui(c,B.tot&&d>=0?1-w(d,.62,.8):0,h=>M6.jet(h,t,B.tot&&d>.42?mil(S,F,.92*Math.pow(w(d,.42,.8),1.3)):S,F,l*.52*(B.tot?1:.5+.5*f),o.tn,{libre:t<B.t||(B.tot&&d>=0)}));c.globalAlpha=a}}
 /* vaincu ou passé, il se défait en fumée d'encre le long de sa course */const dr=B.tot?d-.6:d;if(dr>=0)M6.reste(c,S,B.tot?[HX-60,GY-66]:mil(B0_,S,.12),dr,l*.8,o.tn||'ombre7',61);
 if(V.fr<.3&&t>=B.t&&d<0)M6.choc(c,[F[0]+4,F[1]],V.fr,.55,o.tn||'encre7',3);for(const h of B.tc){const e=t-h;if(e>=0&&e<.34&&d<0)M6.choc(c,F,e,.5,'or',(h*31)|0)}if(!B.tot&&d>=0)crevO(c,S,d,.7)}
const garde=(c,t,B)=>{const u=t-B.t+.2;if(u<0)return;const d=t-B.t1;if(!B.tot){if(d<.25){const a=c.globalAlpha;c.globalAlpha=a*(1-w(d,.05,.25));LB.marteler.bouclier(c,HX,GY,t,{u});c.globalAlpha=a}}else if(d<0){const V=B.duel(t);LB.marteler.bouclier(c,HX,GY,t,{u,rep:V.rep})}else if(d<1)LB.marteler.bouclier(c,HX,GY,t,{casse:d})};
let N_=0,
 T7=0;
const ba0=bande,
 me0=meche,
 dOmbre=q=>typeof q==='string'&&OB.includes(q);
bande=(c,f,a,b,e,col,al,n)=>{if(N_&&col[0]==='#dfe8ff'){/* le front de la faille : une haute flamme d'ombre, son cœur clair */const A=f(a),Z=f(b),h=A[1]-Z[1];if(h>6&&al>.05){const g=c.globalAlpha;c.globalAlpha=g*Math.min(1,al*1.2);for(const [dx,k,i] of [[22,.8,5],[0,1.25,3],[-15,.62,9]])LB.matiere.foyer(c,A[0]+dx,A[1]+4,h*k*.36,h*k,T7,i,-h*.12,'ombre7',1);c.globalAlpha=g}return}if(e<9||!dOmbre(col[0])||b-a<=.004||al===0)return ba0(c,f,a,b,e,col,al,n);const g=c.globalAlpha;c.globalAlpha=g*(al==null?1:Math.min(1,al*1.1));M6.bande(c,LB.matiere.trajet(v=>f(lp(a,b,v)),v=>{const z=f(lp(a,b,v))[2];return e*.56*Math.pow(Sn(PI*Math.min(1,v*.98+.01)),.7)*(z==null?1:z)},0,1,Math.min(18,n||16)).map(p=>[p[0],p[1],p[2],p[3],-p[4],p[4]]),T7,.5,620,e>20?7:3,'ombre7');c.globalAlpha=g};
const langue7=(c,A,Z,al,sd)=>{const l=Math.hypot(Z[0]-A[0],Z[1]-A[1]);if(l<7)return false;const g=c.globalAlpha;c.globalAlpha=g*Math.min(1,al==null?1:al);LB.matiere.langue(c,A[0],A[1],Math.atan2(Z[1]-A[1],Z[0]-A[0]),l*1.12,sd,T7,'ombre7',1);c.globalAlpha=g;return true};
meche=(c,P,e,col,al)=>{const Z=P[P.length-1];if(!dOmbre(col)||e<5||!langue7(c,P[0],Z,al,Math.round(Math.abs(e*7+P.length))%40))me0(c,P,e,col,al)};
const gerbe7=(c,A,Z,e,al,sd)=>{const h=A[1]-Z[1];if(h<Math.abs(Z[0]-A[0]))return langue7(c,A,Z,al,sd);if(h<5)return true;const g=c.globalAlpha;c.globalAlpha=g*Math.min(1,al==null?1:al);LB.matiere.foyer(c,A[0],A[1]+3,Math.max(e*1.5,h*.34),h*1.45,T7,sd,Z[0]-A[0],'ombre7',1);c.globalAlpha=g;return true};
const L0=[BL.slice(),BLC.slice()],
 lu0=lueur,
 so0=son,
 bo0=boule,
 an0=ancien;
lueur=(c,x,y,r,rgb,a)=>lu0(c,x,y,r,N_&&!/^255/.test(rgb)?'128,88,236':rgb,a);
son=(c,f,a0,a1,e,al,sd,u,n,fi)=>N_?e<40&&Math.hypot(f(a1)[0]-f(a0)[0],f(a1)[1]-f(a0)[1])<190&&gerbe7(c,f(a0),f(a1),e,al,sd%40)||bande(c,v=>f(lp(a0,a1,v)).slice(0,2),0,1,e*1.7,OB.slice(sd%3?0:1),al,Math.min(30,n||24)):so0(c,f,a0,a1,e,al,sd,u,n,fi);
boule=(c,x,y,r,t,k,N)=>bo0(c,x,y,r,t,k,N_?OB:N);
ancien=(c,x,y,s,sens,o,a,al)=>N_?pendu(c,x,y,s,sens,o,a,al):an0(c,x,y,s,sens,o,a,al);
const noir=f=>{if(N_)return f();N_=1;OB.forEach((v,i)=>BL[i]=v);OBC.forEach((v,i)=>BLC[i]=v);try{return f()}finally{N_=0;L0[0].forEach((v,i)=>BL[i]=v);L0[1].forEach((v,i)=>BLC[i]=v)}};
let PA_=null,
 PB_=null;
function pendu(c,x,y,s,sens,o,a,al){if(al<=.02||s<=.05)return;if(!PA_)[PA_,PB_]=[0,1].map(()=>{const e=toile_();e.width=520;e.height=440;return e});const g=PA_.getContext('2d'),b=PB_.getContext('2d');for(const q of [g,b]){q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.clearRect(0,0,520,440)}
 b.setTransform(2,0,0,2,260-2*HX,400-2*GY);LB.drawWatcher(b,HX,GY,'idle',a,{id:'pd',femme:0,lanternCol:'#6b5aa8',breath:false,...o,glow:.15,anim:{...(o&&o.anim),tete:.5,iy:.96,q:.1}});b.setTransform(1,0,0,1,0,0);g.drawImage(vu_(PB_),0,0);g.globalCompositeOperation='multiply';g.fillStyle='rgb(74,62,122)';g.fillRect(0,0,520,440);g.globalCompositeOperation='screen';const l=g.createLinearGradient(0,40,0,410);l.addColorStop(0,'rgb(30,21,66)');l.addColorStop(1,'rgb(12,8,30)');g.fillStyle=l;g.fillRect(0,0,520,440);g.globalCompositeOperation='destination-in';g.drawImage(vu_(PB_),0,0);
 c.save();c.translate(x,y-10*s);c.rotate(.1*Sn(a*2.1+x*.02));c.scale(sens*s,s);c.globalAlpha*=al;/* ses fils montent se perdre dans le noir de la voûte */if(s>.5)umb(()=>{for(const [hx,hy,k] of [[-4,-116,-.02],[40,-66,.05],[-24,-62,-.06]]){const P=[0,1,2,3,4,5].map(j=>[hx+k*j*70+2*Sn(a*2+j),hy-j*74]);ligne(c,P,T('nuit',.04),3.2);ligne(c,P,T('nuit',.6),1.1)}});c.drawImage(vu_(PA_),-130,-200,260,220);c.restore()}
let R_=0,
 RP=null;
const fil0=fil;
fil=(c,P,s,v,so)=>{if(!R_||P.length<4)return fil0(c,P,s,v,so);const E_=RP&&RP.pch,n0=E_?Math.max(0,E_.indexOf(P[0])):0,N=E_?E_.length:P.length,TR=[[.07,.17],[.4,.5],[.68,.76]];let L=[],et=null;const jette=()=>{if(L.length<2)return;if(!et)return fil0(c,L,s,v,so);umb(()=>{for(let j=-1;j<2;j++){const Q=L.map((p,i)=>{const u=i/(L.length-1);return[p[0]+j*2.2*Sn(PI*u)+Sn(u*9+j*2)*1.4,p[1]+j*3.4*Cs(u*8+j)]});ligne(c,Q,T('nuit',.03),4.4);ligne(c,Q,T('nuit',.36),2.4);ligne(c,Q.map(p=>[p[0]-.7,p[1]-.8]),T('nuit',.78),.9)}/* noués au dernier maillon */for(const p of [L[0],L[L.length-1]]){c.fillStyle=T('nuit',.12);c.beginPath();c.ellipse(p[0],p[1],6.5,5,0,0,TAU);c.fill();c.strokeStyle=T('nuit',.62);c.lineWidth=1.2;c.beginPath();c.arc(p[0]-1,p[1]-1,4,2.6,5.2);c.stroke()}})};
 P.forEach((p,i)=>{const u=(n0+i)/(N-1),e=TR.some(([a,b])=>u>=a&&u<=b);if(et===null)et=e;L.push(p);if(e!==et){jette();L=[p];et=e}});jette()};
const cousu=(X,f)=>{R_=1;RP=X;try{return f()}finally{R_=0;RP=null}};
const CN=13;
function cocon(c,u,O,dev,D){if(u<O.t-.75||u>O.r+1.4)return;const f0=O.nu?O.uM-.2:O.uB,uM=O.uM||f0+.2,fe=f0!=null?sm(w(u,f0,uM)):0,mo=f0!=null?1-sm(w(u,uM+.05,uM+.45)):1;if(mo<=0)return;umb(()=>{for(let i=0;i<CN;i++){const q=i/(CN-1),ta=O.t-.3+.4*HZ(i,801),v=w(u,ta-.42,ta),g=O.t+.62+(O.r-.96-O.t)*i/CN,b=O.nu?0:w(f0!=null?Math.min(u,f0):u,g,g+.3),z=b*b*(3-2*b);if(v<=0||b>=1)continue;
  /* un cercle couché sur le dôme : sa hauteur h, son inclinaison th ; il colle à la vitre sans jamais y entrer */const h=(.06+.8*HZ(i,807))*RD,R0=Math.sqrt((RD+12)*(RD+12)-h*h),s=i%2?1:-1,th=(HZ(i,802)-.5)*1.15*(1-.5*h/RD),a1=.3+HZ(i,808)*1.2+(u-ta)*(3.1+1.6*HZ(i,803)),lg=Math.min(a1-.05,3.6+HZ(i,804)*1.8),P=a=>{const x0=Cs(a)*R0,x=x0*Cs(th)-h*Sn(th),y=Math.max(2,x0*Sn(th)+h*Cs(th)),d=Sn(a)*R0,X=HX+s*x,Y=GY-y+d*.2,X1=CLB[0]+s*Cs(a)*CLR*.8,Y1=CLB[1]+Sn(a)*CLR*.25;return[lp(lp(X,X1,z),HX+s*Cs(a)*15,fe),lp(lp(Y,Y1,z),GY-24-q*70+Sn(a)*4,fe)]},e=(5.4+3.4*HZ(i,806))*(1-.4*z)*mo;
  if(u>ta){let z0=a1-lg*(1-z*.6);while(z0<a1-.02){const m=Math.floor(z0/PI+1e-6),z1=Math.min(a1,(m+1)*PI);if((m%2===0)===!!dev&&z1-z0>.04)for(const [kk,vv] of dev?[[1,.02],[.62,.34],[.2,.86]]:[[1,.01],[.6,.18]])bande(c,x=>{const p=P(lp(z0,z1,x));return kk<.3?[p[0],p[1]-e*.28]:p},0,1,e*2*kk,[T('nuit',vv),T('nuit',vv),T('nuit',vv)],1,16);z0=z1+1e-4}}
  /* le brin qui le relie encore à sa main */if(dev&&z<.4&&D){const A=D[i%D.length],B=u>ta?P(Math.max(.02,a1-lg)):P(0),k=Math.pow(v,1.4),L=[];for(let j=0;j<=14;j++){const x=j/14*k;L.push([lp(A[0],B[0],x),lp(A[1],B[1],x)-60*Sn(PI*x)*(1-.5*k)+5*Sn(x*11+u*13+i)*(1-k)])}c.save();c.globalAlpha*=(1-z*2.5)*mo*(u>ta?1-sm(w(u,ta,ta+.55)):1);ligne(c,L,T('nuit',.03),5);ligne(c,L,T('nuit',.36),2.6);ligne(c,L.map(p=>[p[0],p[1]-1]),T('nuit',.8),.9);c.restore()}}});
 if(dev&&!O.nu&&u<(O.uB||O.r)){const r=rayV(O,u),p=w(u,vPlein(O),vPlein(O)+.15);boule(c,CLB[0]+p*2.2*Sn(u*70),CLB[1]+p*1.8*Cs(u*83),r,u,p,OB)}}
const dalle=C7C.dalle_2(Cs,Sn,T,colle,ligne,poly);
const esprit=(c,u,E,p)=>{if(u<0||u>=E.part[1])return;GU_.v=null;ESP.corps(c,u,E);if(u>=E.choc&&u<E.choc+.95)choc(c,p||prise(E,E.choc),u-E.choc,1.3,.2,261)},
 lien=(c,u,E,F)=>{if(u>=0&&u<E.part[1]&&F.v&&F.v.l)ESP.lien(c,F.v.l,u,E)};
const frontV=(u,O)=>{const x1=HX+RD+34,x0=720;return u<O.l1?x0:u<O.t?lp(x0,x1,Math.pow(w(u,O.l1,O.t),1.35)):x1-(u-O.t)*1050},
 rase=(u,O)=>[Math.max(-260,frontV(u,O)+.6*O.H),lp(790,-260,Math.pow(w(u,O.r-.62,O.r+.08),1.2))],
 bordDome=(c,k)=>{if(k<=.5)return;c.beginPath();c.rect(-400,-400,1900,1100);c.arc(HX,GY,RD+3,0,PI,true);c.closePath();c.clip('evenodd')};
function deborde(c,u,O,pl,D){const le=sm(w(u,O.l0,O.l1)),F=frontV(u,O),k=O.k(u);if(le<=0||u>O.r+.5)return;const H=O.H*(.12+.88*le)*(u>O.t?1-.4*w(u,O.t,O.t+.5):1),[xa,xb]=rase(u,O),B=GY+9;
 if(!pl){/* les dalles qu'elle arrache en passant */[[560,70],[470,64],[330,66],[256,54],[-20,60],[-90,60]].forEach(([x,l],i)=>{let a=O.l1;while(frontV(a,O)>x+10&&a<O.r)a+=.01;const d=u-a;if(d<=0||d>1.6)return;const v=Math.min(1,d/.8),up=(120+50*HZ(i,951))*4*v*(1-v);/* elle retombe dans son trou, puis s'y tasse */c.save();c.globalAlpha*=1-sm(w(d,1.2,1.6));dalle(c,[[x-l*.46,GY-3],[x+l*.46,GY-3],[x+l*.56,GY+20],[x-l*.56,GY+20]],-46*Sn(PI*v),-up-3*(1-sm(w(d,1.1,1.6))),(i%2?-1:1)*.9*Sn(PI*v));c.restore()});
  c.save();bordDome(c,k);
  /* sa traîne, encore haute, qui sort du puits */if(xb-xa>30&&u>O.l1){const P=[],h=x=>lp(104,56,cl((xb-x)/600))*Math.min(1,(xb-x)/90+.05)+7*Sn(x*.03+u*13);for(let i=0;i<=22;i++){const x=lp(xb,xa,i/22),z=h(x);P.push([x,B-z*.5,0,1,-z*.5,z*.5])}poly(c,[...P.map(p=>[p[0],p[1]+p[4]]),[xa,B],[xb,B]],(O.fo||OB[0]));M6.bande(c,P,u,.1,760,16,O.tn||'encre7');M6.bande(c,P.map(p=>[p[0],p[1]-p[5]*.62,0,1,-p[5]*.32,p[5]*.32]),u,.34,900,12,O.tn||'encre7')}
  /* la lame : la vague commune (LB.matiere.vague), assombrie en encre */if(F>-420){/* jamais un filtre à chaque image : elle se peint à part, un voile sombre la teinte */const mer=O.tn==='mer7',g=toile7('v',LB.plein.w(c),c.canvas.height);g.setTransform(LB.plein.m(c));LB.matiere.vague(g,F,B,H,k>.5?1-w(u,O.t,O.t+.22):1,u,mer?'mer':'larmes');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=mer?'rgba(0,14,30,.42)':'rgba(4,2,16,.58)';g.fillRect(0,0,g.canvas.width,g.canvas.height);c.save();LB.plein.raw(c);c.drawImage(vu_(g.canvas),0,0);c.restore()}
  c.restore()}
 else{/* sur le dôme : elle l'habille d'une nappe épaisse, du bord droit au bord gauche, puis le quitte */const a0=w(u,O.t-.02,O.t+.26),a1=w(u,O.r-.42,O.r-.06);if(k>.5&&a0>a1){const P=[],n=26;for(let i=0;i<=n;i++){const v=lp(a1,a0,i/n),an=-PI*v,e=(15+9*Sn(PI*v)+3*Sn(v*13-u*17))*Math.min(1,.25+4*Math.min(a0-v+.02,v-a1+.08)),R=RD+2+e;P.push([HX+Cs(an)*R,GY+Sn(an)*R,Cs(an),Sn(an),-e,e])}poly(c,[...P.map(p=>[p[0]+p[2]*p[5],p[1]+p[3]*p[5]]),...P.slice().reverse().map(p=>[p[0]-p[2]*p[5],p[1]-p[3]*p[5]])],(O.fo||OB[0]));M6.bande(c,P,u,.16,640,14,O.tn||'encre7');M6.bande(c,P.map(p=>[p[0]+p[2]*p[5]*.4,p[1]+p[3]*p[5]*.4,p[2],p[3],-p[5]*.4,p[5]*.4]),u,.46,820,12,O.tn||'encre7');ligne(c,P.map(p=>[p[0]+p[2]*p[5],p[1]+p[3]*p[5]]),`rgba(${O.ri||'200,186,255'},.85)`,1.8);
   for(const h of [O.t,O.t+.4,O.t+.8]){const d=u-h;if(d>0&&d<.45)M6.choc(c,[HX+RD+6,GY-58],d,.9,O.tn||'encre7',5)}}
  /* le pied de la lame passe devant tout le monde : on est dedans, pas devant */const X0=Math.max(-260,F-10),hs=22+10*le,sans=1-k;if(u>O.l1&&xb-X0>30){const P=[];for(let i=0;i<=26;i++){const x=lp(xb,X0,i/26),z=(hs+sans*92*Math.exp(-Math.pow((x-HX)/80,2)))*Math.min(1,(xb-x)/60+.05)*Math.min(1,(x-X0)/50+.15)+3*Sn(x*.05+u*15);P.push([x,B+12-z*.5,0,1,-z*.5,z*.5])}c.save();c.globalAlpha*=.94;M6.bande(c,P,u,.14,800,14,O.tn||'encre7');M6.bande(c,P.map(p=>[p[0],p[1]-p[5]*.7,0,1,-p[5]*.22,p[5]*.22]),u,.5,900,8,O.tn||'encre7');c.restore()}}}
/* P : son poignet. Couché vers nous, un bras passe par-dessus la margelle ; debout, elle est devant lui. Il se perd dans le noir du trou, et son ombre tombe sur les pierres de devant */
const duPuits=(c,f,P)=>{const [x,y,rx,ry]=UM.PUITS,la=!P||P[0]<560||P[0]<660&&P[1]<400,E=(a,b,h)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,h||TAU)};c.save();c.beginPath();c.rect(-400,-300,1800,y+300);if(la)c.rect(-400,-300,400+x-rx+6,1200);c.ellipse(x,y,rx,ry,0,0,PI);if(la){c.moveTo(x-rx,y-9);c.lineTo(x-112,y-9);c.lineTo(x-112,y+27);c.lineTo(x-rx+22,y+60);c.lineTo(x-rx,y+150);c.closePath()}c.clip();f();c.restore();
 const X=P?Math.max(x-90,Math.min(x+60,la?x-4:lp(x,P[0],.55))):x,om=(q,s,a,b)=>{c.save();c.translate(X,y+34);c.scale(1,s);const g=c.createRadialGradient(0,0,0,0,0,q);g.addColorStop(0,'rgba(3,2,8,'+a+')');g.addColorStop(.5,'rgba(3,2,8,'+a*b+')');g.addColorStop(1,'rgba(3,2,8,0)');c.fillStyle=g;c.fillRect(-q,-q,2*q,2*q);c.restore()};
 /* dedans : le noir monte le long du bras */c.save();c.beginPath();c.rect(la?x-rx-44:x-rx,-300,2*rx+44,y+300);c.ellipse(x,y,rx,ry,0,0,PI);c.clip();om(la?162:176,.62,.98,.84);c.restore();
 /* devant : son ombre, sur la margelle puis les dalles */c.save();c.beginPath();c.rect(-400,y-ry,1800,300);c.ellipse(x,y,rx,ry,0,0,TAU);c.clip('evenodd');if(!la)om(150,.3,.62,.6);c.restore();
 /* le bord de la pierre passe devant lui : ses vrais blocs, serrés, usés, jamais pareils */for(let i=0,a=PI*.24;i<(la?6:8);i++){const l=PI*(.052+.03*HZ(i,2901)),a0=a+.004,a1=a+l-.004,h=3.2+2.6*HZ(i,2902),h1=h-1.4+2.8*HZ(i,2903),p=(b,r,d)=>[x+Cs(b)*rx*r,y+Sn(b)*ry*r+d],v=.17+.07*HZ(i,2904),L=[p(a0,.99,2),p(a0+.01,.985,-h*.5),p(a0+.03,.985,-h),p((a0+a1)/2,.985,-(h+h1)/2-.5),p(a1-.02,.985,-h1),p(a1,.99,2)];a+=l;poly(c,[...L,p(a1,1.03,4),p(a0,1.03,4)],T('marbre',v));poly(c,[p(a0,.99,2),p(a1,.99,2),p(a1,1.03,4),p(a0,1.03,4)],T('marbre',v+.13));ligne(c,L.slice(1,5),T('marbre',.5,.7),.9);ligne(c,[p(a1,.985,-h1*.6),p(a1+.004,1.03,4)],T('marbre',.03),1.2)}};
return{NU,umb,etat,brin,frange,doigtier,parNoeud,marionnette,clair:(...a)=>an0(...a),lieu,fils,main,volee,duelV,mart,cede,BOU,martDe,silhouette,surLui,colonne,garde,rendT(){for(const n in toiles7){LB.mem.zero(toiles7[n]);delete toiles7[n]}SIL=null},noir,cousu,cocon,esprit,lien,dalle,deborde,duPuits,init(){umb(()=>{UM.init();FIN.init();PA=pauM(.34,1);PD=pauM(.32,0);AV=avb();QS={};for(const n of ['g0','g1','g2','d0','d1','d2','og','od'])QS[n]=sombreV(FIN.CO.Q[n]);petites()})}}})();
const HIT=F=>{const S=F.suite,d=S&&S[S.length-1];return d&&!F.m.rate&&d.tc!=null?d.tc+F.ct.h:1e9};
const ombre=L=>L.map(q=>({...q,ton:'o',ec:.4}));
const TETE=[[604,196],[596,206],[612,214]];
const REPOS=[[0,{}]];
const tempsR=(o)=>({pause:'lourd',fin:.12,coups:()=>[],clesH:REPOS,av:[],ar:[],gestes:()=>[],...o});
const criS=tempsR({nom:'Il rugit',dur:1.7,bruits:[[.25,'cri',1.1],[.3,'vide',1]],sec:[[.35,9],[.8,6]],vent:u=>.9*sm(w(u,.2,.5))*(1-sm(w(u,1.2,1.9))),susp:u=>{const k=sm(w(u,.2,.6))*(1-sm(w(u,1.2,1.62)));return[6*Sn(u*9)*k,-34*k]},clesH:[[0,{}],[.4,{a:.12,ra:.3,bx:6,by:-3,tr:1}],[1.2,{a:.05}],[1.68,{...B0,by:7}]],um:u=>({gueule:sm(w(u,.2,.42))*(1-sm(w(u,1.2,1.65))),cri:sm(w(u,.15,.45))*(1-sm(w(u,1.2,1.7))),faim:sm(w(u,.15,.45))*(1-sm(w(u,1.2,1.7)))}),dev(c,u,X){/* son cri sort de la gueule du torse : le souffle d'ombre part du gosier, passe entre les crocs et file vers le Veilleur. La tête suit le geste, sans souffle */const s=X&&X.F&&X.F.s;if(!s||u<.3||u>1.75)return;const L=UM.LIB(s),t=X.t||u,G=s.gueule||0,g=.42+.1*L.b2+.5*s.faim+.2*G,y0=-272,ax=y=>-12+6*Sn((y+272)*.018),wd=v=>(5+46*g)*Math.pow(Sn(PI*Math.min(1,Math.max(0,v))),.75)*(1-.22*v)+1,bo=(k,v)=>{const y=y0+274*v;return[ax(y)+k*(wd(v)*(k<0?1:.94)+1.4*Sn(s.t*1.6-v*7)),y]};c.save();c.translate(L.O[0],L.O[1]);c.rotate(.012*L.b-.02*s.faim+.05*s.son+(s.oa||0));
 /* il ne déborde jamais derrière la lèvre du fond */c.save();c.beginPath();c.moveTo(-900,-620);c.lineTo(-12,-620);for(let i=1;i<=21;i++){const p=bo(1,i/22);c.lineTo(p[0]-5,p[1])}c.lineTo(-12,420);c.lineTo(-900,420);c.closePath();c.clip();
 for(let i=0;i<9;i++){const q=[0,8,1,7,2,6,3,5,4][i],v=.17+.08*q+.03*(HZ(q,2913)-.5),m=(q-4)/4,d=(u-.32-.04*(i%4))/(1.12+.16*HZ(q,2911)),k=d<=0||d>=1?0:sm(w(d,0,.14))*(1-sm(w(d,.55,1)));if(k<.05)continue;const p=[ax(y0+274*v)-wd(v)*(.02+.3*HZ(q,2914)),y0+274*v],a=PI-.62*m-.1+.05*Sn(u*17+q*2);c.save();c.globalAlpha*=Math.min(1,k*1.6);LB.matiere.langue(c,p[0],p[1],a,(150+120*(1-m*m)+80*HZ(q,2912))*k*(1+.05*Sn(u*41+q)),2920+q,t,'ombre7',1);c.restore()}
 /* il sort du noir : le fond du gosier reste sombre, les lumières avalées y vacillent */const E=sm(w(u,.32,.45))*(1-sm(w(u,1.45,1.7)));{const W=wd(.42),g_=c.createLinearGradient(-12-W*.75,0,-6+W*.8,0);g_.addColorStop(0,'rgba(4,2,12,0)');g_.addColorStop(.45,'rgba(4,2,12,.5)');g_.addColorStop(.8,'rgba(4,2,12,.94)');g_.addColorStop(1,'rgba(3,1,9,.98)');c.save();c.globalAlpha*=E;c.beginPath();for(let i=0;i<=22;i++)c.lineTo(...bo(-1,i/22));for(let i=22;i>=0;i--)c.lineTo(...bo(1,i/22));c.closePath();c.clip();c.fillStyle=g_;c.fillRect(-120,-280,220,290);['255,120,60','70,220,200','190,230,90','150,205,255','235,235,255','176,120,255'].forEach((q,i)=>{const v=.2+.115*i,f=.35+.65*Math.abs(Sn(u*21+i*2.3)*Sn(u*8+i)),x=ax(y0+274*v)+wd(v)*(.28+.2*HZ(i,2917)),y=y0+274*v,h=c.createRadialGradient(x,y,0,x,y,24);h.addColorStop(0,`rgba(${q},${.75*f})`);h.addColorStop(.3,`rgba(${q},${.28*f})`);h.addColorStop(1,`rgba(${q},0)`);c.fillStyle=h;c.fillRect(x-24,y-24,48,48);c.fillStyle=`rgba(255,255,255,${f})`;c.beginPath();c.ellipse(x,y,1.8,3.4,0,0,TAU);c.fill()});c.restore()}
 /* des lambeaux se détachent du souffle et filent plus loin */for(let i=0;i<14;i++){const d=((u-.42)*1.7+HZ(i,2915))%1,k=sm(w(u,.42,.6))*(1-sm(w(u,1.2,1.6)))*Sn(PI*d);if(u<.42||k<.08)continue;const m=((i*5)%14-6.5)/6.5,a=PI-.42*m-.1,r=190+330*d;c.save();c.globalAlpha*=Math.min(1,k*1.4);LB.matiere.langue(c,ax(-150)+Cs(a)*r,-140+50*m+Sn(a)*r,a,(44+50*HZ(i,2916))*k,2940+i,t,'ombre7',1);c.restore()}c.restore();
 /* les crocs de devant passent devant lui : il jaillit d'entre les dents */if(E>.02){c.save();c.globalAlpha*=E;/* leur gencive : la lèvre de devant, ronde, sa tranche dans l'ombre, son dos à la lune ; chaque croc y est planté */const le=(a,b,i0,i1,q)=>{c.fillStyle=q;c.beginPath();for(let i=i0;i<=i1;i++){const p=bo(-1,i/22),z=Math.min(1,Sn(PI*(i-i0)/(i1-i0))*2.2);c.lineTo(p[0]-lp((a+b)/2,a,z)*(1+.1*Sn(i*1.9)),p[1])}for(let i=i1;i>=i0;i--){const p=bo(-1,i/22),z=Math.min(1,Sn(PI*(i-i0)/(i1-i0))*2.2);c.lineTo(p[0]-lp((a+b)/2,b,z)*(1+.13*Sn(i*2.3+1)),p[1])}c.closePath();c.fill()};le(-2,15,0,22,'#08060f');le(-1,12,0,22,'#1c182b');le(3,10,1,21,'#2b2640');le(6.4,8.4,3,18,'#56507a');
  for(const k_ of [1,-1])for(let i=1;i<21;i+=1.5){const j=Math.floor(i),v=j/22,p=bo(k_,v),l=(9+30*g)*Math.pow(Sn(PI*v),.6)*(.82+.18*Sn(s.t*1.8-v*8))*(.86+.07*((j*5)%3));UM.croc(c,p[0]+1.5*k_,p[1]+(k_>0?5:0),k_,l,2.9+1.7*Sn(PI*v),k_<0?.92:.7);if(k_<0){const w_=3.4+1.6*Sn(PI*v);for(const [dx,dy,r_,q] of [[-2,.8,1.2,'#0b0814'],[-2.6,0,1.02,'#262139'],[-3.6,-1.4,.42,'#3d3756']]){c.fillStyle=q;c.beginPath();c.ellipse(p[0]+dx,p[1]+dy,w_*r_*1.7,w_*r_*.85,.12,0,TAU);c.fill()}}}
  /* entre deux crocs, un filet de souffle passe par-dessus la lèvre */for(let i=0;i<6;i++){const v=(2.75+3*i)/22,p=bo(-1,v),m=(i-2.5)/2.5,k=E*(.75+.25*Sn(u*19+i*2));LB.matiere.langue(c,p[0]+6,p[1],PI-.5*m-.1,(92+50*HZ(i,2918))*k,2960+i,t,'ombre7',1)}c.restore()}c.restore()}});
const voleeS=tempsR(C7C.objet_5(B0,GARDE,UM,US_,ombre,sm,w));
const volH=(P,g,h)=>{const e=.42*h;if(g<e)return volB(P,g/e*.26);const v=w(g,e,h),z=.4*v+.6*v*v,A=volB(P,.26),M=[lp(A[0],P[0],.45),-70],n=1-z;return[n*n*A[0]+2*n*z*M[0]+z*z*P[0],n*n*A[1]+2*n*z*M[1]+z*z*P[1],1]};
const renvoi=(c,g,X,P,h,N)=>{if(g<0||g>=h)return;if(g>.42*h)bande(c,v=>{const p=volH(P,Math.max(0,g-.14*(1-v)),h);return[p[0],p[1]]},0,1,42,(N||OB).slice(1),.8,14);const p=volH(P,g,h);boule(c,p[0],p[1],CLR*1.05*p[2],X.t,1,N||OB)};
const RETOMBE=(h,fin)=>[[h,{}],[h+.12,{a:.05,bx:3,ra:.12}],[h+.42,{hx:-16,hy:-80,a:-.08,by:7,ra:-.2}],[fin-.7,{hx:-14,hy:-82,by:6}],[fin,{...B0}]];
const CE={t:1.3,r:2.95};
const cerneO=X=>({t:CE.t,r:CE.r,uB:X.uB,nu:!!X.rate&&X.uB==null,uM:X.uM});
const cerneS=tempsR(C7C.objet_2(CE,GY,HX,OB,OBC,PI,RETOMBE,Sn,TETE,UM,US_,cerneO,choc,crevO,eclatsS,lache,ombre,rayV,renvoi,sm,w));
const reac=(h,R)=>(u,x)=>{const d=u-h;if(d<=0)return{};const r=R.ret||1.1,k=sm(w(d,0,R.vif||.09))*(1-sm(w(d,r,r+.7))),o=Math.exp(-d*3)*Sn(d*24),tr=(R.tr||0)*Sn(d*58)*k*Math.exp(-d*1.2),z=v=>(v||0)*(k+.22*o);return{mx:(x.mx||0)+z(R.mx)+tr,my:(x.my||0)+z(R.my)+tr*.6,wx:z(R.wx),wy:z(R.wy),ouv:z(R.ouv),...(R.dj?{dj:R.dj.map(([v,q])=>v*sm(w(d,q,q+.08))*(1-sm(w(d,r+q,r+q+.5))))}:{}),son:Math.max(x.son||0,(R.son||0)*k),cri:Math.max(x.cri||0,(R.cri||0)*k),...(R.nx?{nx:(x.nx||0)+R.nx*k,ny:(x.ny||0)+(R.ny||0)*k}:{})}};
const claque=(c,D,d,L,l)=>{if(d<0||d>1.25)return;US_.umb(()=>{for(const i of L)for(let n=0;n<2;n++){const e=Math.exp(-d*2.6),al=1-sm(w(d,.75,1.25)),q=D[i],Ln=(l||92)*(1-.25*n),P=[];for(let j=0;j<=12;j++){const v=j/12,a=PI/2+1.9*e*Sn(d*19-v*4.2+i*1.3+n*2)*v+.12*(i-2);P.push([q[0]+Cs(a)*Ln*v,q[1]+Sn(a)*Ln*v])}c.save();c.globalAlpha*=al;ligne(c,P,T('nuit',.03),4);ligne(c,P.map(p=>[p[0]-.7,p[1]]),T('nuit',.72),1.1);const f=P[12];if(d<.35)lueur(c,f[0],f[1],22,'255,206,120',1-d/.35);c.restore()}})};
const encaisse=(d,k,ret)=>{if(d<=0)return{};ret=ret||.9;const v=q=>{const e=d-q;return e<=0?0:sm(w(e,0,.12))*(1-sm(w(e,ret,ret+1)))},o=(q,f,z)=>d>q?Math.exp(-(d-q)*z)*Sn((d-q)*f):0,a=v(0),b=v(.07);return{ox:k*(30*a+11*o(0,16,3.2)),oy:k*(-8*a+9*o(0,19,3)),oa:k*(.075*a+.03*o(0,14,3)),tx:k*(40*b+17*o(.07,13,2.6)),ty:k*(-20*b+13*o(.07,15,2.8)),ta:k*(.3*b+.12*o(.07,12,2.4)),lag:k*(-.75*o(.1,9,1.9)-.25*b),la:[0,1,2,3,4].map(i=>k>.8?v(.02*i)*Math.min(1,k*.6):0),lb:[0,1,2,3,4].map(i=>k>1.1?v(.05+.02*i)*.7:0)}};
const bez=(A,C,B,v)=>{const n=1-v;return[n*n*A[0]+2*n*v*C[0]+v*v*B[0],n*n*A[1]+2*n*v*C[1]+v*v*B[1]]};
const trait7=(c,x,y,a,l,e,al,t)=>{if(al<=0)return;c.save();c.globalAlpha*=al;c.translate(x,y);c.rotate(a);lueur(c,-10,0,46*e,'255,214,130',.9);
 for(const [k,lo,col] of [[1,1,'rgba(255,150,48,.55)'],[.62,.96,'#ffc85c'],[.34,.9,'#fff3cc']]){const h=6.2*e*k,q=-l*lo;c.fillStyle=col;c.beginPath();c.moveTo(6*k,0);c.quadraticCurveTo(-18*e,-h*.55,-30*e,-h);c.quadraticCurveTo(-40*e,-h*.42,-58*e,-h*.34);c.quadraticCurveTo(q*.75,-h*.3,q,0);c.quadraticCurveTo(q*.75,h*.3,-58*e,h*.34);c.quadraticCurveTo(-40*e,h*.42,-30*e,h);c.quadraticCurveTo(-18*e,h*.55,6*k,0);c.fill()}
 /* l'empenne : trois langues de lumière qui battent */for(let i=0;i<3;i++){const s=i-1,o=2.4*Sn((t||0)*31+i*2);c.fillStyle=i===1?'#ffe9a8':'rgba(255,190,90,.85)';c.beginPath();c.moveTo(-l*.8,0);c.quadraticCurveTo(-l*.92,s*5*e,-l*1.06,s*4*e+o*.6);c.quadraticCurveTo(-l*.98,s*3*e,-l*.92,0);c.fill()}c.restore()};
const archer=O=>{const K=O.K||2.1,x=O.x||74,h=O.LA[0],e=O.TI[0],fin=O.fin||e+.6,QB=()=>[x+K*(O.ex||7),GY-4-K*(O.ey||82)],AN=()=>{const B=O.but(),q=QB();return Math.atan2(B[1]-q[1],B[0]-q[0])},tend=u=>sm(w(u,h-.55,h-.12))*(1-w(u,h,h+.035)),
 /* où ses mains doivent être à l'écran : l'arc au bout du bras tendu, la corde de la poignée à la joue ; lâchée, la main part en arrière */
 vise=u=>{const a=AN(),q=QB(),k=sm(w(u,h-.55,h-.12))*(1-sm(w(u,h+.45,h+.9))),r=sm(w(u,h,h+.06))*(1-sm(w(u,h+.5,h+.9))),p=sm(w(u,.12,.42)),b=sm(w(u,fin-.1,fin+.4)),C=Cs(a),S=Sn(a),g=[lp(lp(x+K*22,q[0]+C*K*45,p),x+K*24,b),lp(lp(GY-4-K*100,q[1]+S*K*45,p),GY-4-K*62,b)],d=K*(9+28*k+7*r);return[g,[lp(x+K*22,g[0]-C*d,p),lp(GY-4-K*106,g[1]-S*d+3*K*r,p)]]},SO={},
 /* ses bras suivent ses mains : quelques essais, et chaque poing tombe à sa place */pris=u=>{const n=u.toFixed(4)+AN().toFixed(3);if(SO[n])return SO[n];const [g,m]=vise(u),v=SO[n]=[24,-60,(m[0]-x)/K,(m[1]-GY+4)/K];if(u>.04&&u<fin+.5)for(let i=0;i<4;i++){const M=ESP.poingA(E,u)[2];if(!M||!M[1])break;v[0]+=(g[0]-M[1][0])/K*.9;v[1]+=(g[1]-M[1][1])/K*.9;v[2]+=(m[0]-M[0][0])/K*.9;v[3]+=(m[1]-M[0][1])/K*.9;for(let q=0;q<4;q++)v[q]=Math.max(-160,Math.min(160,v[q]))}return v},
 E={K,sol:GY-4,L:58,lame:1,cour:.35,arme:{ne:[.06,.3],fn(){}},ne:[.04,.36],part:[fin,fin+.6],
  geste:u=>{const v=SO[u.toFixed(4)+AN().toFixed(3)]||[24,-60,28,-100],k=tend(u),r=sm(w(u,h,h+.07))*(1-sm(w(u,h+.5,h+.9)));return{hx:v[2],hy:v[3],sa:-1.5,le:-.13*Math.max(k,.7*r),ca:.3+.5*k+1.1*r,ve:1+2.6*r,x:x-5*Math.max(k,r)}},
  pas:{ar:[x-13*K,[.1,.34,x-27*K,5]],av:[x+11*K,[.2,.46,x+18*K,8]],plie:[[0,1],[h-.5,3],[h-.1,8],[h+.1,4],[fin,2],[9,2]],/* le bras de l'arc, tendu vers ce qu'il vise */libre:u=>{const v=SO[u.toFixed(4)+AN().toFixed(3)]||[24,-60];return{net:1,mx:v[0],my:v[1],mf:.9*sm(w(u,.12,.3))}}}};
 /* où sont ses mains, à l'écran : [poignée, corde] */
 const mains=u=>{pris(u);const M=ESP.poingA(E,u)[2];return M&&M[1]?[M[1],M[0]]:[[x+90,240],[x+20,270]]};
 const arc=(c,u,t)=>{const v=ESP.vie(E,u),p=sm(w(u,.14,.44));if(v<=0||p<=0)return;const [G,M]=mains(u),B=O.but(),a=Math.atan2(B[1]-G[1],B[0]-G[0]),C=Cs(a),S=Sn(a),at=(s,n)=>[G[0]+C*s-S*n,G[1]+S*s+C*n],k=tend(u),L=lp(40,140,p),vb=u>h?7*Math.exp(-(u-h)*9)*Sn((u-h)*95):0,
   /* une branche : elle part de la poignée, ploie d'autant plus que la corde est tirée, et son bout se relève en crosse comme celui de son bâton */br=s=>v=>{const f=1.02+.34*k,r=v*1.0;return at(-L*(Math.pow(r,1.9)*(.3+.34*k)-.16*Math.pow(r,7))+vb*.3*r,s*L*(r-.12*k*r*r))};
  c.save();c.globalAlpha*=v;const T=[br(-1)(.95),br(1)(.95)],ti=k>.02||u<h&&p>=1,rep=mil(T[0],T[1],.5),Q=u<h?[lp(rep[0],M[0],p),lp(rep[1],M[1],p)]:[rep[0]+C*vb,rep[1]+S*vb];
  /* la corde : deux brins, du bout de l'arc à ses doigts */for(const [l,col] of [[4.4,'rgba(255,170,70,.35)'],[2.1,'#ffe3a0'],[.9,'#fffbe6']]){c.strokeStyle=col;c.lineWidth=l;c.lineJoin='round';c.beginPath();c.moveTo(...T[0]);if(u<h)c.lineTo(...Q);else c.quadraticCurveTo(Q[0]+C*vb,Q[1]+S*vb,...T[1]);c.lineTo(...T[1]);c.stroke()}
  for(const s of [-1,1]){const f=br(s),P=[];for(let i=0;i<=22;i++)P.push(f(i/22));lueur(c,...f(.5),60,'255,190,90',.35);const la=(q,n)=>{const A=[],Z=[];P.forEach((o,i)=>{const z=i/22,A0=P[Math.max(0,i-1)],B0_=P[Math.min(22,i+1)],m=Math.hypot(B0_[0]-A0[0],B0_[1]-A0[1])||1,nx=-(B0_[1]-A0[1])/m,ny=(B0_[0]-A0[0])/m,r=(z<.1?lp(5.4,8.4,z*10):lp(8.4,2.2,Math.pow((z-.1)/.9,.8)))*q;A.push([o[0]+nx*(r+n),o[1]+ny*(r+n)]);Z.push([o[0]-nx*(r-n),o[1]-ny*(r-n)])});return A.concat(Z.reverse())};
   poly(c,la(1.25,0),'rgba(255,170,64,.4)');poly(c,la(1,0),AM[0]);poly(c,la(.78,-.4*s),AM[1]);poly(c,la(.4,-2.2*s),AM[2]);poly(c,la(.14,-3*s),AM[4]||'#fffbe6');
   /* deux feuilles de son bâton, restées sur le bois */const z=f(.6),y=f(.68),b=Math.atan2(y[1]-z[1],y[0]-z[0]);c.save();c.translate(...z);c.rotate(b-s*.8);c.fillStyle=AM[2];c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(9,-9,24,-2);c.quadraticCurveTo(11,5,0,0);c.fill();c.strokeStyle=AM[3];c.lineWidth=1;c.stroke();c.restore()}
  /* la poignée, enroulée */for(let i=-2;i<3;i++){const q0=at(-6,i*4.6-2),q1=at(6,i*4.6+2);ligne(c,[q0,q1],i%2?AM[3]:AM[0],2.6)}
  if(u<h&&p>.75){const q=sm(w(p,.75,1)),l=132,n=[Q[0]+C*l,Q[1]+S*l];trait7(c,n[0],n[1],a,l,.95+.25*k,q,t);if(k>.3)for(let i=0;i<8;i++){const o=(t*2.3+i/8)%1,b=i*2.4,r=(1-o)*54;lueur(c,n[0]-10*C+Cs(b)*r,n[1]-10*S+Sn(b)*r*.7,7,'255,224,150',k*o)}}
  c.restore();
  /* ses deux poings repassent devant le bois et la corde */c.save();c.beginPath();c.arc(G[0],G[1],15,0,TAU);if(u<h+.1){c.moveTo(M[0]+15,M[1]);c.arc(M[0],M[1],15,0,TAU)}c.clip();ESP.encore(c,u,E);c.restore()};
 return{E,mains,dos(c,u,X){if(u>=E.part[1])return;GU_.v=null;pris(u);ESP.nuit(c,u,E,O.nuit||.26);ESP.corps(c,u,E);arc(c,u,X&&X.t||u)},
 /* la flèche en vol et sa traînée : fine derrière elle, elle s'éteint après son passage */trait(c,u,z){const d=u-h;if(d<0||u>e+.25)return;const [G]=mains(h-.001),A=[G[0],G[1]],C=O.ctl(),B=O.but(),k=(z||[])[0]||1,v=w(u,h,e),al=1-w(u,e,e+.25);trainee7(c,q=>bez(A,C,B,q),Math.max(0,v-.8+.6*w(u,e,e+.25)),v,k,al);if(v<1){const p=bez(A,C,B,v),q=bez(A,C,B,Math.min(1,v+.02)),o=bez(A,C,B,Math.max(0,v-.02));trait7(c,p[0],p[1],Math.atan2(q[1]-o[1],q[0]-o[0]),150*k,1.25*k,1,u)}}}};
const trainee7=(c,f,a,b,k,al)=>{if(b<=a||al<=0)return;for(const [l,col] of [[15,'rgba(255,150,48,.3)'],[8,'rgba(255,204,104,.62)'],[3,'rgba(255,250,226,.95)']]){const P=[],Z=[];for(let i=0;i<=20;i++){const z=i/20,p=f(lp(a,b,z)),q=f(lp(a,b,Math.min(1,z+.03))),r=f(lp(a,b,Math.max(0,z-.03))),m=Math.hypot(q[0]-r[0],q[1]-r[1])||1,e=l*.5*k*Math.pow(z,1.3);P.push([p[0]-(q[1]-r[1])/m*e,p[1]+(q[0]-r[0])/m*e]);Z.push([p[0]+(q[1]-r[1])/m*e,p[1]-(q[0]-r[0])/m*e])}c.save();c.globalAlpha*=al;poly(c,P.concat(Z.reverse()),col);c.restore()}};
const sonneur=(T,fin)=>{const x=92,K=2.15,cles=[[0,22,-104,-1.4,0,.3,1,x],[.5,50,-118,-1.5,.1,.6,1.6,x+4]];T.forEach((h,i)=>{const f=[.7,.85,1][i]||1;if(i)cles.push([h-.34,50,-120,-1.5,.12,.5,-1.4,x+2]);cles.push([h-.02,42,-118+54*f,-1.55,-.24*f,1.6,-4,x-10*f,1],[h+.16,41,-116+54*f,-1.55,-.27*f,1,-2,x-11*f])});cles.push([fin,42,-92,-1.4,0,.4,1,x],[9,42,-92,-1.4,0,.3,1,x]);
 const E={K,sol:GY-4,L:58,cour:.1,lame:1,arme:{ne:[.02,.2],fn(){}},ne:[.02,.36],part:[fin,fin+.6],cles,pas:{ar:[x-30,[.12,.34,x-52,6],[T[1]-.3,T[1]-.1,x-66,6]],av:[x+28,[T[0]-.3,T[0]-.1,x+34,8],[T[2]-.32,T[2]-.08,x+44,9]],plie:[[0,1],[T[0]-.3,1],[T[0],9],[T[1]-.3,2],[T[1],10],[T[2]-.32,1],[T[2],14],[T[2]+.5,11],[fin,2]],deux:[[0,0],[.3,1],[fin-.2,1],[fin,0]]}};return E};
const corde=(c,P,e,al,t)=>{if(al<=0)return;const at=v=>surP(P,v);c.save();c.globalAlpha*=al;ligne(c,P,'rgba(255,170,70,.28)',e*3.4);ligne(c,P,AM[0],e*1.5);const n=Math.max(8,Math.round(P.reduce((s,p,i)=>i?s+Math.hypot(p[0]-P[i-1][0],p[1]-P[i-1][1]):0,0)/9));for(let j=0;j<n;j++){const a=at((j+.12)/n),b=at((j+.95)/n),x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)||1,k=e*.42;ligne(c,[[a[0]-y/l*k,a[1]+x/l*k],[b[0]+y/l*k,b[1]-x/l*k]],j%2?AM[2]:AM[3],e*.62)}ligne(c,P.map(p=>[p[0]-e*.3,p[1]-e*.3]),'rgba(255,251,230,.55)',1.1);c.restore()};
const faucheur=(h,fin)=>{const x=96;return{K:2.2,sol:GY-4,L:78,cour:.5,ne:[.02,.36],part:[fin,fin+.7],choc:h,cles:[[0,22,-104,-1.4,0,.3,1,x],[.4,6,-108,-2.3,-.14,.8,2,x-6],[h-.36,-20,-96,-3.6,-.3,1.4,3,x-14],[h-.22,-22,-94,-3.75,-.33,1.2,2,x-15],[h-.1,14,-92,-5.2,-.05,2,-3,x-4],[h,38,-104,-6.75,.2,2.4,-7,x+8,1],[h+.14,30,-120,-7.7,.1,2,-3,x+10],[h+.9,28,-116,-7.75,.04,.7,1.6,x+8],[fin,24,-104,-7.68,0,.4,1,x+4],[9,22,-104,-7.68,0,.3,1,x+20]],pas:{ar:[x-30,[.14,.36,x-66,6],[h+.02,h+.22,x-20,8]],av:[x+30,[h-.26,h-.03,x+92,14]],plie:[[0,1],[.4,5],[h-.25,13],[h,8],[h+.14,1],[h+.5,3],[fin,2]]}}};
const planteur=(h,fin)=>{const x=92;return{K:2.2,sol:GY-4,L:70,cour:.3,ne:[.02,.36],part:[fin,fin+.7],choc:h,cles:[[0,22,-104,-1.4,0,.3,1,x],[.36,24,-112,-1.45,.04,.6,1.4,x+2],[h-.24,28,-146,-1.7,-.2,1.2,3,x-12],[h-.13,29,-149,-1.72,-.22,1.1,2,x-13],[h,34,-84,-1.86,.2,2,-6,x+2,1],[h+.14,34,-81,-1.88,.23,1.6,-3,x+2],[h+.7,32,-88,-1.8,.14,.6,1.4,x+2],[fin,28,-100,-1.44,.02,.4,1,x+6],[9,24,-104,-1.4,0,.3,1,x+4]],pas:{ar:[x-30,[.14,.36,x-52,6]],av:[x+30,[h-.24,h-.02,x+68,12]],plie:[[0,1],[h-.2,0],[h,12],[h+.14,14],[h+.6,8],[fin,2]],deux:[[0,0],[.3,1],[fin-.2,1],[fin,0]]}}};
const pilonneur=(T,fin,x)=>{const c_=[[0,22,-104,-1.4,0,.3,1,x]],p_=[[0,1]];T.forEach((h,i)=>{c_.push([h-.2,28,-144,-1.7,-.18,1.2,3,x-9],[h,34,-84,-1.84,.2,2,-6,x+2,1],[h+.09,34,-81,-1.86,.23,1.6,-3,x+2]);p_.push([h-.2,0],[h,12],[h+.09,14])});c_.push([T[T.length-1]+.7,32,-88,-1.8,.12,.6,1.4,x+2],[fin,28,-100,-1.5,.02,.4,1,x+2],[9.9,24,-104,-1.4,0,.3,1,x]);p_.push([T[T.length-1]+.7,7],[fin,2]);return{K:2.2,sol:GY-4,L:70,cour:.3,ne:[.02,.36],part:[fin,fin+.7],choc:T[0],cles:c_,pas:{ar:[x-30,[.14,.36,x-50,6]],av:[x+30,[T[0]-.22,T[0]-.02,x+64,12]],plie:p_,deux:[[0,0],[.3,1],[fin-.2,1],[fin,0]]}}};
const sillon=(c,x0,x1,v,d,t,k,ri)=>{k=k||1;ri=ri||'255,190,90';const al=1-sm(w(d,.1,.8));if(v<=0||al<=0)return;const y=x=>GY+13+5*Sn(x*.021),P=[];for(let i=0;i<=26;i++){const z=i/26,x=lp(x0,x1,z);P.push([x,y(x)+(i%2?3.6:-3.2)*(.5+.8*HZ(i,1201))])}const n=Math.max(1,Math.ceil(v*26)),L=P.slice(0,n+1),tete=surP(P,v);c.save();c.globalAlpha*=al;c.save();c.translate(0,GY+13);c.scale(1,.22);c.translate(0,-GY-13);lueur(c,tete[0],GY+13,150,'255,196,96',.95);for(let i=2;i<n;i+=4)lueur(c,P[i][0],GY+13,74,'255,170,70',.42);c.restore();
 for(const [l,col] of [[13*k,`rgba(${ri},.16)`],[6*k,`rgba(${ri},.42)`],[3*k,`rgba(${ri},.95)`],[1.3*k,'rgba(255,250,232,.98)']])ligne(c,L,col,l);for(let i=3;i<n;i+=3){const s=i%2?-1:1,p=P[i];ligne(c,[p,[p[0]+9,p[1]+s*6],[p[0]+15,p[1]+s*13]],'rgba(255,190,90,.75)',1.5)}c.restore();
 for(let i=0;i<6;i++){const q=(v-(i+.5)/6)*.4+Math.max(0,d);if(q>0&&q<.8)pierres(c,lp(x0,x1,(i+.5)/6),GY+6,q,3,1211+i*3,.42,-90)}};
const croissant=(c,u,h,e,A,C,B,R,N)=>{N=N||AM.slice(1);const v=Math.pow(w(u,h,e),1.25),d=u-e;if(u<h||d>.34)return;const v0=lp(Math.max(0,v-.62),1,sm(w(d,-.02,.34))),n=30,X=[],T=[],D=[];for(let i=0;i<=n;i++){const z=i/n,q=lp(v0,v,z),p=bez(A,C,B,q),a=bez(A,C,B,Math.max(0,q-.02)),b=bez(A,C,B,Math.min(1,q+.02)),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;let nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l;const s=(C[0]-(A[0]+B[0])/2)*nx+(C[1]-(A[1]+B[1])/2)*ny<0?-1:1;const f=Math.pow(z,1.5)*(1-sm(w(z,.9,1))),e_=R*.42*f*(1-.7*w(d,0,.34));X.push([p[0]+nx*s*e_*.35,p[1]+ny*s*e_*.35]);D.push([p[0]-nx*s*e_*(.65+.16*Math.sin(z*21)),p[1]-ny*s*e_*(.65+.16*Math.sin(z*21))]);T.push(f)}
 c.save();c.globalCompositeOperation='screen';c.globalAlpha*=1-w(d,.1,.34);for(let i=0;i<n;i++){const z=(i+.5)/n,q=(k)=>[mil(X[i],D[i],k),mil(X[i+1],D[i+1],k)],[a,b]=q(1),[a2,b2]=q(.45),[a3,b3]=q(.14),g=c.globalAlpha;c.globalAlpha=g*.4*z*z;poly(c,[X[i],X[i+1],b,a],N[0]);c.globalAlpha=g*.75*z*z;poly(c,[X[i],X[i+1],b2,a2],N[1]);c.globalAlpha=g*Math.min(1,1.3*z);poly(c,[X[i],X[i+1],b3,a3],N[2]);c.globalAlpha=g}
 for(let k=0;k<5;k++){/* l'air se déchire en filets derrière le fer */const i0=6+k*3,L=[];for(let i=i0;i<n-3;i++)L.push(mil(X[i],D[i],.5+.22*k));ligne(c,L,N[1],1.5-.2*k)}const p=X[n-2];lueur(c,p[0],p[1],R*.7,N[0]==='#8fa6d8'?'200,220,255':'255,206,120',.6*(1-w(d,0,.2)));c.restore()};
const repond=(c,d,k,sd)=>{if(d<0||d>1.7)return;[612,556,960,1010,330,268,204,60].forEach((x,i)=>pierres(c,x,GY+4,d-.05-Math.abs(x-785)*.0007,Math.round(4*k)+1,sd+i*3,.55+.35*k,-90));for(let i=0;i<4;i++)poudre(c,300+i*210,w(d,.08+.05*i,1+.05*i),7,sd+i,.75*k)};
const platras=(c,d,k,sd)=>{if(d<0||d>2.4)return;for(let i=0;i<Math.round(26*k);i++){const q=d-.5*HZ(i,sd),x=-60+1100*HZ(i,sd+1),y=-10+30*q+330*q*q,z=(1.6+3.6*HZ(i,sd+2)*HZ(i,sd+3));if(q<=0||y>GY+16)continue;const a=q*5+i;poly(c,[[x+Cs(a)*z,y+Sn(a)*z],[x+Cs(a+2)*z,y+Sn(a+2)*z],[x+Cs(a+4)*z,y+Sn(a+4)*z]],T('marbre',.3+.4*HZ(i,sd+4)))}for(let i=0;i<5;i++){const q=w(d,.05*i,1.7+.05*i),x=120+i*190+40*HZ(i,sd+5);if(q<=0||q>=1)continue;EF.nuage(c,'pierre7',[0,1,2,3].map(j=>[x+(j-1.5)*16+6*Sn(j+d*2),30+(150+30*j)*q,(13+5*j)*(.6+q),i*4+j,j%2?1:-1]),.6,.4*k*Sn(PI*q))}};
const rompt=(c,P,a,d,k,sd)=>{if(d<0||d>1.2)return;k=k||1;if(d<.5){lueur(c,P[0],P[1],95*k,'255,206,120',.9*Math.exp(-d*8));for(let i=0;i<9;i++){const b=a+(i%2?PI:0)+(HZ(i,sd)-.5)*1.5,l=(26+34*HZ(i,sd+1))*k,q=1-Math.pow(1-w(d,0,.24),2),r=1-w(d,.05,.34);if(r>0)bande(c,v=>[P[0]+Cs(b)*l*lp(q*.55,q,v),P[1]+Sn(b)*l*lp(q*.55,q,v)],0,1,2.9*Math.sqrt(k)*r,AM.slice(1),1,6)}}
 US_.umb(()=>{const n=Math.round(6*k);for(let i=0;i<n;i++){/* des brins arrachés, du poil court à la longue mèche : lancés par la tension, ils tombent vite, chacun à son poids */const g=HZ(i,sd+5),l=(3+20*g*g*g+3*HZ(i,sd+7))*Math.sqrt(k),lo=l>13,vx=(HZ(i,sd+2)-.5)*(lo?170:330)*k,vy=-(20+190*HZ(i,sd+3))*k,ai=1-Math.exp(-d*(lo?2.2:4)),o0=(HZ(i,sd+8)-.5)*64*Math.sqrt(k),x=P[0]+Cs(a)*o0+vx*ai/(lo?2.2:4)*2,y=P[1]+Sn(a)*o0+vy*d+(lo?900:600)*d*d,r=a+(HZ(i,sd+4)-.5)*(lo?.7:3)+d*(lo?4.4:9)*(i%2?1:-1),al=y>GY+6?0:1-w(d,.62,1),L=[];if(al<=0)continue;for(let j=0;j<=7;j++){const m=j/7-.5,o=lo?6*Sn(m*5+d*15+i)*(1-w(d,.2,.7)):2.4*(g-.3);L.push([x+Cs(r)*m*l*2-Sn(r)*(o+l*.5*(m*m)*(i%3-1)),y+Sn(r)*m*l*2+Cs(r)*(o+l*.5*(m*m)*(i%3-1))])}c.save();c.globalAlpha*=al;if(lo){bande(c,z=>surP(L,z),0,1,3.3,[T('nuit',.03),T('nuit',.26),T('nuit',.6)],1,8);for(let q=-1;q<2;q++)ligne(c,[L[7],[L[7][0]+Cs(r+q*.6)*6,L[7][1]+Sn(r+q*.6)*6]],T('nuit',.4),.8)}else{ligne(c,L,T('nuit',.05),.8+1.6*g);if(g>.4)ligne(c,L.slice(1,6),T('nuit',.55),.6)}c.restore()}})};
const surFil=(F,i,v)=>mil(UM.doigts(F.s)[i],F.A[i],v==null?.42:v);
const FEU_=['196,74,22','255,186,84','255,176,84','255,170,70'];
const FEU7=['132,44,196','214,140,255','206,120,255','190,110,255'];
const fuse=(c,L,q,d,sd,t,F_)=>{if(q<=0)return;const C_=F_||FEU_,H_=F_?OB:AM;const p=surP(L,Math.min(1,q)),N=18,P=[];for(let j=0;j<=N;j++)P.push(surP(L,Math.min(1,q)*j/N));const f=1-w(d,.02,.4);if(f>0)LB.matiere.flot(c,LB.matiere.trajet(v=>surP(P,v),v=>4.6*f*(.35+.65*v),0,1,18),t,F_?'feu7':'or',.62,420,5);if(q<1){lueur(c,p[0],p[1],62,C_[2],1);for(let i=0;i<3;i++)LB.matiere.foyer(c,p[0]+(i-1)*5,p[1]+6,11-3*Math.abs(i-1),34-9*Math.abs(i-1),t,sd%40+i,0,F_?'feu7':'or',1);}for(let i=0;i<9;i++){const h=HZ(i,sd),e=(q-h)*1.1+Math.max(0,d);if(e<=0||e>1.2)continue;const b=surP(L,h),x=b[0]+9*Sn(e*5+i),y=b[1]+26*e+120*e*e;c.fillStyle=e<.5?(F_?`rgba(${C_[3]},${1-e*.6})`:`rgba(255,${170-120*e},70,${1-e*.6})`):`rgba(96,88,112,${1-e/1.2})`;c.fillRect(x,y,2.2,2.2)}};
const allumeur=(o,a,b,fin,x,K)=>{x=x||128;return{K:K||2.35,sol:GY-4,L:78,cour:.35,ne:[o,o+.36],part:[fin,fin+.6],cles:[[0,22,-104,-1.4,0,.3,1,x],[a-.62,10,-100,-1.75,-.16,.7,1.8,x-8],[a,42,-118,-.92,.2,1.5,-3,x+44,1],[a+.2,42,-117,-.94,.18,.8,1,x+43],[b,36,-112,-1.02,.05,.9,2,x+34],[b+.25,20,-108,-1.5,-.12,1.4,4,x+18],[fin,22,-104,-1.4,0,.4,1,x+14],[9,22,-104,-1.4,0,.3,1,x+14]],pas:{ar:[x-31,[a-.55,a-.33,x-6,7]],av:[x+31,[a-.36,a-.05,x+92,11],[b+.12,b+.36,x+58,7]],plie:[[0,1],[a-.5,6],[a,5],[b,8],[b+.3,3],[fin,2]]}}};
const s3=(t,a,b)=>sm(w(t,a,b));
const PALB={pal:['#171a2e','#454a68','#a9abc0'],lis:'206,204,226',nuit:'7,8,22'};
let BLO=null;
const bloc=(c,i,x,y,l,h,r)=>{if(l<2)return;const S=(BLO=BLO||[])[i&7]&&BLO[i&7].width?BLO[i&7]:(BLO[i&7]=(()=>{const Z=2.4,W=40*Z,e=toile_();e.width=e.height=W;const g=e.getContext('2d'),q=LB.fx.rnd((i&7)*61+17),P=LB.pierre;g.scale(Z,Z);g.translate(20,29);P.morceau(g,q,0,0,(i&7)%3?P.moellon(q,11.5,6.5+2*q()):P.plaque(q,12.5,8),7+4*q(),[(q()-.5)*1.3,.15+.5*q(),(q()-.5)*.5],i%2?1:-1,PALB,0,0);
  const D=g.getImageData(0,0,W,W).data;let a=W,b=W,u=0,v=0;for(let Y=0;Y<W;Y++)for(let X=0;X<W;X++)if(D[(Y*W+X)*4+3]>8){a=Math.min(a,X);u=Math.max(u,X+1);b=Math.min(b,Y);v=Math.max(v,Y+1)}const f=toile_();f.width=u-a;f.height=v-b;f.getContext('2d').drawImage(vu_(e),-a,-b);LB.mem.zero(e);return f})()),k=Math.sqrt(l*h*1.25/(S.width*S.height)),w_=S.width*k,h_=S.height*k;c.save();c.translate(x,y);c.rotate(r);c.drawImage(vu_(S),-w_/2,-h_/2,w_,h_);c.restore()};
let DAL=null;
const dalle7=(c,i,x,y,l,r)=>{if(l<2)return;const S=(DAL=DAL||[])[i%5]&&DAL[i%5].width?DAL[i%5]:(DAL[i%5]=(()=>{const W=236,e=toile_();e.width=W;e.height=W*.62|0;const g=e.getContext('2d'),q=LB.fx.rnd((i%5)*43+29),P=LB.pierre;g.scale(1.9,1.9);g.translate(61,48);P.morceau(g,q,0,0,P.plaque(q,46,24),11+4*q(),[(q()-.5)*.9,.5+.25*q(),(q()-.5)*.16],i%2?1:-1,PALB,0,0);return e})());c.save();c.translate(x,y);c.rotate(.6*Sn(r)+(i%2?.1:-.1));c.scale(1,.62+.38*Math.abs(Cs(r)));const w_=l*1.3,h_=w_*S.height/S.width;c.drawImage(vu_(S),-w_/2,-h_*.55,w_,h_);c.restore()};
const s01_=(t,a,b)=>sm(w(t,a,b));
const tenu=(c,t,a,b)=>{if(t<a||t>b+.25)return;c.save();c.globalAlpha*=1-w(t,b,b+.25);LB.marteler.bouclier(c,HX,GY,t,{u:1});c.restore()};
const LANCE=[[0,0,64],[.03,-34,46],[.05,26,52],[.09,-62,34],[.08,50,30],[.12,-10,38]];
const lances=(c,t,A,T,V,passe,k)=>{k=k||1;LANCE.forEach(([r,e,l],i)=>{const a=T-V+r*.6,b=T+r,v=w(t,a,b);if(v<=0)return;const B=[passe?HX-10:GARDE[0]+20,GARDE[1]-20+e*.8],A_=[A[0]+(HZ(i,1811)-.5)*110,A[1]+e*1.4],d=t-b;l*=k;if(d<0){const p=[lp(A_[0],B[0],v),lp(A_[1],B[1],v)-70*Sn(PI*v)*(1-.3*v)],r_=v*(5+3*HZ(i,1812))*(i%2?1:-1);for(let j=3;j>0;j--){const q=Math.max(0,v-.035*j);c.save();c.globalAlpha*=.16;bloc(c,i,lp(A_[0],B[0],q),lp(A_[1],B[1],q)-70*Sn(PI*q)*(1-.3*q),l,l*.62,r_-j*.2);c.restore()}bloc(c,i,p[0],p[1],l,l*.62,r_)}
 else if(d<1.3)for(let j=0;j<4;j++){const h=HZ(i*4+j,1813),s=l*(.24+.3*h),vx=passe?-160-220*h:60+260*h,X=B[0]+vx*d,Y=B[1]-(180+190*HZ(i*4+j,1814))*d+620*d*d;if(Y<GY+14)bloc(c,i+j,X,Y,s,s*.6,(h-.5)*14*d)}});const d=t-T;if(d>0)for(const [x,y] of [[GARDE[0]+20,GARDE[1]],[GARDE[0]+40,GARDE[1]-50]])EF.poussiere(c,x,y+40,d,90,96,(x+y)|0,{dur:.9,v:.75,a:.9,g:14})};
const frappe7=(c,t,m,an,cols)=>{if(m!=null&&t>=m)choc(c,[HX+4,GY-66],t-m,1.2,an,171,cols||OBC)};
const OUV7=[[-.42,.05,.28,.24],[-.14,-.02,.24,.2],[.1,-.05,.22,.2],[.35,.02,.28,.24]];
const FER7=[[-.34,.52,.72,.55],[-.12,.45,.74,.52],[.08,.4,.74,.52],[.24,.33,.78,.52]];
const main7=(K,t,a,o)=>{o=o||{};const P=K(t),q=K(t-.05),net=o.net?o.net(t):1,ef=o.ef?o.ef(t):0,sp=o.spas?o.spas(t):0,tr=1.6*ef,el=net*Math.max(-.45,Math.min(.45,((P.x-q.x)*-.9+(P.y-q.y)*.5)*-.0042))*(o.traine==null?1:o.traine),
 B=[0,1,2,3].map(i=>{const D=.02*(3-i),vi=.06*Sn(a*1.7+i*1.3)+.04*ef*Sn(a*31+i*2.1)+sp*.4*Sn(a*(13+3*i)+i*2),w_=[0,1,2].map(j=>Math.max(-.55,lp(OUV7[i][j+1],FER7[i][j+1],Math.max(-1.6,K(t-(D+.035*j)*net).c+el*(j+1)*.6))+vi*(j?1:.5)));return[lp(OUV7[i][0],FER7[i][0],cl(P.c))*P.f+.03*Sn(a*1.1+i)+sp*.12*Sn(a*9+i*1.7),...w_]});
 B.push([P.po+.02*Sn(a*1.4)+sp*.2*Sn(a*11),P.pp,P.pc+.03*Sn(a*2)+sp*.25*Sn(a*15),.4+.18*Math.max(0,P.c)+.03*ef*Sn(a*27)]);
 const g=K(t-.05*net),W=[P.x+tr*Sn(a*61),P.y+tr*.7*Cs(a*53),P.w],E=[g.x+g.ex,g.y+g.ey+4*Sn(a*1.3),g.w+g.ew];return{W,E,S:o.S?o.S(E):[1560,E[1]*.8+70,820],a:P.a+.02*ef*Sn(a*23),de:P.d,ro:P.r,z:P.z,B,L:[HX+58,GY-112,o.lu==null?.5:o.lu],t:a,v:.25}};
const fil7=(c,P,w0,w1,v)=>{const n=P.length-1;if(n<1)return;/* un seul côté éclairé d'un bout à l'autre : sinon le fil se pince quand il fait demi-tour */const s=P[n][0]<P[0][0]?-1:1,N_=P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(n,i+1)],x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)||1;return[y/l*s,-x/l*s]}),R=(k0,k1,col)=>{const A=[],B=[];P.forEach((p,i)=>{const w_=lp(w0,w1,i/n)*.5,m=N_[i];A.push([p[0]+m[0]*w_*k0,p[1]+m[1]*w_*k0]);B.push([p[0]+m[0]*w_*k1,p[1]+m[1]*w_*k1])});poly(c,A.concat(B.reverse()),col)};v=v==null?.17:v;R(-1,1,T('nuit',.02));R(-.6,.94,T('nuit',v));R(.05,.9,T('nuit',v+.16));/* son œil accroche l'arête */R(.42,.88,`rgba(132,98,226,${cl(.35+v*2)})`);R(.68,.88,`rgba(214,198,255,${cl(.2+v*2.2)})`)};
const cran7=(tc,t)=>tc.reduce((m,x)=>{const d=t-x;return d<0||d>.6?m:Math.max(m,d<.07?w(d,0,.07):1-s3(d,.1,.33))},0);
const rendsP=()=>{OM.rendsC();for(const e of [FA,FB,OG&&OG.s,OG])if(e)LB.mem.zero(e);FA=FB=OG=null};
return{T,bz,poly,ligne,ESP,K,PI,Sn,Cs,GY,HX,PX,E1,BX,BY,RD,GARDE,BL,OB,AM,lueur,eclat,tonDe,BLC,OBC,B0,AV0,AR0,RET,HACHE,GARDEE,rater,H0,SAUT,GU_,rang,ACHEVE,NS,espritDe,espritC,lienC,PI_,EV,RP,eo_,REV,CH,chF,chM,chI,chO,BLU,BLT,morceau,BR,prend,KC,TB,EC,ecSol,CHARGE,TOUR,DEBOUT,RY,FL,ryS,FY,CL_,clF,CLB,CLR,RG,HR,LD,ech,mx,onde,PF,NA,surA,DP,PA,FAC,vPlein,CPN,CPM,CPD,avalee,capeFin,sansCape,BUTE,duel,LANT,ES,AVE,ARE,PUITS,E0,EP,PG,FO,NE,prise,LOIN_,prevu,TR,LEVE,LEVEP,VOL,deroule,dire,T0_,un1,TD_,VT,VP,cl,sm,lp,w,HZ,piste,TAU,mil,meche,bande,fil,surP,choc,poudre,pierres,sol,corps,premier,acheve,EF,MA,ARM,IMP_,touche,clVol,MOR,pose_,chaineS,eclatsS,lache,faille,rayonS,son,boule,clocheS,volB,SORTS,regle,ptE,crevO,ouvertO,corpsE,blanc,chaineE,nappeO,feuO,ombreA,EA,US_,HIT,ombre,tempsR,criS,voleeS,RETOMBE,CE,cerneS,claque,encaisse,bez,trait7,archer,trainee7,sonneur,corde,faucheur,planteur,sillon,croissant,repond,platras,rompt,surFil,fuse,allumeur,rendsP,ez,court,M6,lambeaux,reac,pilonneur,FEU7,s3,bloc,dalle7,s01_,main7,cran7,NOMG,traits,botte,veilleur,defenses,brisure,chA,roc,rocA,rocS,solP,chute_,tombe,rondeau,ancien,bouE,lesTrois,nappe,lameX,tLame,jeuF,branle,levre,houle,suie,lumiereCloche,onde3,chute,bouR,nourrit,rayV,image,TETE,renvoi,cerneO,tenu,lances,frappe7,fil7,MET_:{lueur:v=>lueur=v,meche:v=>meche=v,bande:v=>bande=v,fil:v=>fil=v,ancien:v=>ancien=v,son:v=>son=v,boule:v=>boule=v}}})();
return{B_,K6,D6,K7,BR7,PR,UM_DH,NB,OM,EB,US,UM,SL,CL7,K4,FIN,ET,MN,LI,PO_L}})();
return H_;
};
