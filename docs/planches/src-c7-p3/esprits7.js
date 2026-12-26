/* ================= E7 : les esprits des anciens Veilleurs =================
   Le fantôme de la montée (FA, src-c7-communs/fantomes.js), devenu géant et fait de son élément. Son dessin n'est pas refait : il est peint à part, puis chaque point devient de la matière
   (l'ombre donne le ton, la matière coule au travers et déchire les bords) ; les flammes, l'eau, les feuilles qui en sortent viennent de LB.matiere.
   E7.esprit(c, k, x, y, t, o) : k 0 à 5 ; x, y ses pieds ; il regarde à droite.
   o : {P la pose (celle de FA, plus un départ), nee 0 à 1 il se forme, pale 1 sa tour est perdue, feu 0 à 1 sa force, s taille, vit vitesse de l'arme}. Rend {arme, tete, lan} à l'écran.
   Tout dépend du temps donné. */
const E7=(()=>{const {cl,sm,lp,w,HZ,TAU,calque,pose,piste}=OM,M=LB.matiere,S=Math.sin,C=Math.cos,PI=Math.PI,SOL=150;
/* le bruit qui coule dans la matière : 256 x 256, se répète sans couture */
let NO=null;const bruit=()=>{if(NO)return NO;const N=256,A=new Float32Array(N*N);for(const [f,a] of [[8,.5],[16,.27],[32,.15],[64,.08]]){const G=Array.from({length:f*f},(_,i)=>HZ(i,f+7)),q=N/f;for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X=x/q,Y=y/q,i=X|0,j=Y|0,u=sm(X-i),v=sm(Y-j),g=(a_,b_)=>G[(b_%f)*f+a_%f];A[y*N+x]+=a*lp(lp(g(i,j),g(i+1,j),u),lp(g(i,j+1),g(i+1,j+1),u),v)}}return NO=A};
const TA={};/* 256 tons d'une rampe */const table=n=>TA[n]||(TA[n]=(()=>{const e=document.createElement('canvas');e.width=256;e.height=1;const g=e.getContext('2d');for(let i=0;i<256;i++){g.fillStyle=M.T(n,i/255);g.fillRect(i,0,1,1)}return g.getImageData(0,0,256,1).data})());
let SO=null;const TP={};/* change un calque en matière. o : {n rampe, t, am ondulation, ch chaleur qui passe, vx, vy le sens du courant, fx, fy sa finesse, g0, g1 la plage des tons, D [[x, y, rayon, force]] ce qui reste net, nee 0 à 1, sol, bord éclat du contour, use l'usure des bords, bas [y0, y1] où le tissu se déchire} */
function mue(nom,F,o){const {W,H,d}=F,N=bruit(),L=table(o.n),src=F.g.getImageData(0,0,W,H).data,Q=calque(nom,F.B,d),im=Q.g.createImageData(W,H),D=im.data,t=o.t,am=o.am*d,ch=o.ch,fx=o.fx/d,fy=o.fy/d,ox=t*o.vx,oy=t*o.vy,bx=F.B[0],by=F.B[1],P=o.D||[],nee=o.nee==null?1:o.nee,G0=o.g0,G1=o.g1-o.g0,r=Math.max(1,Math.round(2.2*d)),us=o.use||0;
 /* la force de protection, par cases de 8 */const cw=(W>>3)+2,chh=(H>>3)+2,PR_=new Float32Array(cw*chh);if(P.length)for(let j=0;j<chh;j++)for(let i=0;i<cw;i++){const x=bx+i*8/d,y=by+j*8/d;let m=0;for(const p of P){const q=p[3]*(1-sm(w(Math.hypot(x-p[0],y-p[1]),p[2]*.6,p[2])));if(q>m)m=q}PR_[j*cw+i]=m}
 const front=o.nee==null?-1e9:lp(SOL+30,-250,nee);
 const La=TP.l&&TP.l.length>=W*H?TP.l:(TP.l=new Float32Array(W*H)),Al=TP.a&&TP.a.length>=W*H?TP.a:(TP.a=new Float32Array(W*H));for(let i=0,j=0,n=W*H;i<n;i++,j+=4){const q=src[j+3];Al[i]=q;if(q){const v=(src[j]*.32+src[j+1]*.56+src[j+2]*.12)/255;La[i]=q*(v<.5?v*v+v*.5:1-(1-v)*(1-v)*1.1-(1-v)*.45)}else La[i]=0}
 /* les cases vides ne coûtent rien : une case vit si le corps y passe, ou passe assez près dessous */const OC=new Uint8Array(cw*chh),VI=new Uint8Array(cw*chh),hl=Math.ceil(((o.lg||0)*1.3+am*1.2/d)*d/8)+1,ml=Math.ceil(am*1.3/8)+1;for(let y=0;y<H;y+=2)for(let x=0,j=y*W;x<W;x+=2)if(Al[j+x]>5)OC[(y>>3)*cw+(x>>3)]=1;for(let j=0;j<chh;j++)for(let i=0;i<cw;i++)if(OC[j*cw+i])for(let q=Math.max(0,j-hl);q<=Math.min(chh-1,j+ml);q++)for(let p=Math.max(0,i-ml);p<=Math.min(cw-1,i+ml);p++)VI[q*cw+p]=1;
 const lan=(o.lg||0)*d,vol=o.vol||0,X0=o.x0||0,ton=o.ton;
 for(let y=0;y<H;y++){const ny=((y*fy+oy)%256+256)%256,n2y=((y*fy*2.3+oy*1.7+91)%256+256)%256,ly=by+y/d,bas=o.bas?sm(w(ly,o.bas[0],o.bas[1])):0,n0=(ny|0)<<8,n1=(((ny|0)+1)&255)<<8,nf=ny-(ny|0),m0=(n2y|0)<<8;for(let x=0;x<W;x++){if(!(x&7)&&!VI[(y>>3)*cw+(x>>3)]){x+=7;continue}
  const qx=x*fx+ox+512,xi=qx&255,xf=qx-(qx|0),xj=(xi+1)&255,a=(N[n0+xi]*(1-xf)+N[n0+xj]*xf)*(1-nf)+(N[n1+xi]*(1-xf)+N[n1+xj]*xf)*nf-.5,b=N[m0+((x*fx*2.3-ox+700)&255)]-.5,g=(y>>3)*cw+(x>>3),gx=(x&7)/8,gy=(y&7)/8,pr=(PR_[g]*(1-gx)+PR_[g+1]*gx)*(1-gy)+(PR_[g+cw]*(1-gx)+PR_[g+cw+1]*gx)*gy,l=1-pr;
  /* la matière monte : au-dessus d'un bord, on voit ce qui est dessous, étiré en langue */const X=x+a*am*l*2.4,ho=Al[y*W+x]<90?1:.3,Y=y+b*am*l+Math.max(0,a*1.9+b*.6+.1)*lan*l*ho;if(X<0||Y<0||X>=W-1||Y>=H-1)continue;
  const Xi=X|0,Yi=Y|0,u=X-Xi,z_=Y-Yi,i=Yi*W+Xi,c0=(1-u)*(1-z_),c1=u*(1-z_),c2=(1-u)*z_,c3=u*z_;let al=Al[i]*c0+Al[i+1]*c1+Al[i+W]*c2+Al[i+W+1]*c3;if(al<6)continue;
  let v=G0+G1*(La[i]*c0+La[i+1]*c1+La[i+W]*c2+La[i+W+1]*c3)/al;v+=(a*1.1+b*.9)*ch*(.25+.75*l);
  const lx=bx+x/d;if(vol)v-=vol*sm((lx-X0)/90+.35);if(ton)for(const q of ton){const e=Math.hypot(lx-q[0],ly-q[1])/q[2];if(e<1)v-=q[3]*(1-e*e)}
  /* le contour côté lumière */const e=Yi>=r&&Xi>=r?Al[i-r*W-r]:0;if(e<90)v+=o.bord*(1-e/90)*(.6+.4*l);
  /* une langue pâlit vers sa pointe */const mo=Y-y;if(mo>2&&lan){const e2=Al[y*W+x];if(e2<90){const q=1-e2/90,h=mo/lan;v+=q*(.16-.5*h)}}
  if(us||bas){const z=a+b+.5;if(bas&&z<bas*1.05)al*=Math.max(0,1-(bas*1.05-z)*7)}
  if(ly<front+60){const z=(front-ly)/60+a*1.6;if(z>.35)continue;if(z>-1.1)v+=(1.1+z)*.7}
  if(v<.2)v=.2*Math.exp((v-.2)*2.4);const k=(y*W+x)*4,q=(v<0?0:v>1?255:v*255|0)*4;D[k]=L[q];D[k+1]=L[q+1];D[k+2]=L[q+2];D[k+3]=al}}
 Q.g.setTransform(1,0,0,1,0,0);if(!SO)SO=document.createElement('canvas');Q.g.putImageData(im,0,0);Q.g.setTransform(d,0,0,d,-F.B[0]*d,-F.B[1]*d);Q.src=src;return Q}
/* sa tour est perdue : la cendre froide */const PALE=['#1f2638','#364058','#5a6782','#8592ab','#b3bed2','#e6ebf4'];
/* le haut du corps, colonne par colonne : c'est de là que la matière s'échappe */
const cretes=(Q,n)=>{const {W,H,d,src}=Q,R=[];for(let i=0;i<n;i++){const x=Math.min(W-1,((i+.5)/n*W)|0);let y=0;while(y<H&&src[(y*W+x)*4+3]<140)y+=2;if(y<H-4)R.push([Q.B[0]+x/d,Q.B[1]+y/d,i])}return R};
/* un point du portrait, penché comme le corps */const pli=(P,x,y)=>{const a=P.l,X=x*C(a)-(y-70)*S(a),Y=70+x*S(a)+(y-70)*C(a);return[X+P.l*52+(P.dx||0),Y+(P.dy||0)]};
const inv=(m0,m)=>p=>{const X=m.a*p[0]+m.c*p[1]+m.e,Y=m.b*p[0]+m.d*p[1]+m.f,D=m0.a*m0.d-m0.b*m0.c,x=X-m0.e,y=Y-m0.f;return[(m0.d*x-m0.c*y)/D,(m0.a*y-m0.b*x)/D]};
function peindre(c,k,P,t,o,z){const hx=P.x+S(P.a)*112+P.l*52+(P.dx||0),hy=P.y-C(P.a)*112+(P.dy||0),B=[Math.min(-135,hx-75,P.x-50)+(P.dx||0)*.5,Math.min(-190,hy-75),Math.max(165,hx+75,P.ex+45),176].map(v=>Math.round(v/8)*8),d=OM.fin(c,z,B,3.8e5),d2=OM.fin(c,z,B,1.8e5),R={},gl=LB.da.glow;LB.da.glow=()=>{};let I,m0;const cap=calque('e7-cape',B,d2,q=>FA7.dessin(q,k,t,P,{lum:0,que:'cape'},1)),
  cor=calque('e7-corps',B,d,q=>{m0=q.getTransform();I=FA7.dessin(q,k,t,P,{tend:o.tend,vL:o.vL,lum:.8,eveil:0,que:'nu',surT:g=>R.tete=inv(m0,g.getTransform()),surA:g=>R.rep=inv(m0,g.getTransform())},1)});LB.da.glow=gl;
 const T_=R.tete,A=p=>R.rep([P.x+C(P.a)*p[0]-S(P.a)*p[1],P.y+S(P.a)*p[0]+C(P.a)*p[1]]);return{d,cap,cor,I,tete:T_,arme:A,main:R.rep([P.x,P.y]),pt:(x,y)=>R.rep([x,y])}}
/* ---------- I. le Colosse ---------- */
const FEU=(c,k,P,t,o,z)=>{const V=peindre(c,k,P,t,o,z),pv=(P.vv||0),n=o.pale?PALE:'feu',f=o.feu==null?1:o.feu,nee=o.nee,T=V.tete,te=T([-3,-34]),mar=V.arme([0,-112]),f_=(o.pale?.35:1)*f;
 const D=[[te[0],te[1],40,.92],[V.main[0],V.main[1],26,.85],(p=>[p[0],p[1],20,.7])(V.pt(-8,38)),...[-30,-62,-88].map(h=>{const p=V.arme([0,h]);return[p[0],p[1],19,.9]}),[mar[0],mar[1],46,.75]];if(V.I.lan)D.push([V.I.lan[0],V.I.lan[1]-8,34,.9]);
 const ne=nee>=1?null:nee;
 const cap=mue('e7-mc',V.cap,{n,t,am:12,lg:70,ch:1.15,vx:9,vy:120,fx:2.3,fy:.95,g0:.16,g1:1.15,bord:.26,vol:.1,x0:60,bas:[70,190],nee:ne}),cor=mue('e7-mb',V.cor,{n,t,am:3,lg:44,ch:.6,vx:5,vy:96,fx:2.6,fy:1.05,g0:-.03,g1:1.02,bord:.3,vol:.3,x0:te[0]+20,ton:[[te[0]-2,te[1]-4,34,.26],[mar[0],mar[1],64,-.6*(o.chaud||0)]],bas:[120,215],D,nee:ne});
 const vu=ne==null?1:sm(w(nee,.55,.95));
 /* derrière : la cape brûle, ses langues traînent derrière lui */pose(c,cap);
 for(const [x,y,i] of cretes(cap,26)){if(HZ(i,3)<.3)continue;if(ne!=null&&y<lp(SOL+30,-250,nee))continue;const q=t*(1.1+.5*HZ(i,4))+HZ(i,5),v=q-Math.floor(q);M.foyer(c,x,y+10,7+6*HZ(i,6),(34+44*HZ(i,7))*f_*(.6+.4*S(PI*v)),t,i,14-pv*46,n)}
 o.cour&&o.cour({...V,te,mar,vu,f_,n});pose(c,cor);
 /* ce qui s'échappe de ses épaules, de ses bras, de son dos */for(const [x,y,i] of cretes(cor,46)){if(Math.hypot(x-te[0],y-te[1]+14)<44||HZ(i,13)<.42||Math.hypot(x-V.main[0],y-V.main[1])<20)continue;if(ne!=null&&y<lp(SOL+30,-250,nee))continue;const q=t*(1.4+.6*HZ(i,14))+HZ(i,15),v=q-Math.floor(q);M.foyer(c,x,y+7,4+4*HZ(i,16),(18+30*HZ(i,17))*f_*S(PI*Math.min(1,.15+v)),t,i+5,8-pv*30,n)}
 return{...V,te,mar,vu,f_,n}};
/* sa couronne : cinq grandes langues, plus hautes au milieu ; elle sort de ses cheveux, derrière le front, et ses petites langues passent devant */
const couronne7=(c,V,t,P,dev)=>{const v=(P.vv||0)*26;if(!dev){const L=[];for(const [x,y,l,h,p,i] of [[-15,-42,7,41,-8,0],[-6,-46,9,56,-5,1],[5,-48,10,70,1,2],[16,-45,9,57,8,3],[25,-38,7,42,13,4]]){const q=V.tete([x,y]);L.push([q[0],q[1],l,h*V.vu*V.f_*(.9+.12*S(t*6+i*2)),p-v*.7,i])}M.criniere(c,L,t,V.n);return}
 for(const [x,y,l,h,i] of [[-15,-50,5,15,0],[-8,-57,6,20,1],[1,-61,6,24,2],[11,-60,6,21,3],[20,-54,6,22,4],[27,-42,6,24,5],[27,-28,5,20,6]]){const q=V.tete([x,y]);M.foyer(c,q[0],q[1]+7,l,h*V.vu*V.f_*(.85+.25*S(t*7+i*1.9)),t,i+3,4-v*.6,V.n)}};
const regard=(c,V,t,o)=>{const a=V.tete([-15,-35]),b=V.tete([-5,-35.4]),k=(o.oeil==null?1:o.oeil)*V.vu;if(k<=.02||o.pale)return;c.save();c.lineCap='round';for(const [e,v,al] of [[7,.6,.3],[4,.8,.7],[2.1,1,1]]){c.strokeStyle=M.T(V.n,v,al*k);c.lineWidth=e;c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke()}c.restore()};
/* la couleur de leur lumière */const TE_=['255,132,48'];

/* vers un point de l'écran, dans le repère du corps penché */const visee=(P,x,y,s,v)=>{const a=-P.l,X=-(v[0]-x)/s-P.l*52-(P.dx||0),Y=(v[1]-y)/s+SOL-70-(P.dy||0);return[X*C(a)-Y*S(a),70+X*S(a)+Y*C(a)]};
function esprit(c,k,x,y,t,o){o=o||{};const s=o.s||1,P=o.P||FA7.G[k](-9),nee=o.nee==null?1:o.nee;if(nee<=0)return{};const RG=o.pale?'150,170,215':TE_[k],pal=o.pale?.35:1,fo=(o.feu==null?1:o.feu)*nee*pal*(.9+.1*S(t*9)*S(t*5.3));/* sa lumière : dans l'air, puis couchée sur la dalle */lueur(c,x,y-150*s,300*s,RG,.42*fo);c.save();c.translate(x+20*s,y+4);c.scale(1,.17);lueur(c,0,0,260*s,RG,.95*fo);c.restore();c.save();c.translate(x,y);c.scale(-s,s);c.translate(0,-SOL);if(o.vers)o.vL=visee(P,x,y,s,o.vers);const V=FEU(c,k,P,t,{...o,nee,cour:v=>couronne7(c,v,t,P,0)},s);couronne7(c,V,t,P,1);regard(c,V,t,o);c.restore();const Q=p=>p&&[x-p[0]*s,y+(p[1]-SOL)*s];return{arme:Q(V.mar),tete:Q(V.te),lan:Q(V.I.lan),main:V.I.main&&Q(V.I.main)}}
/* ---------- il vit ---------- le souffle, le poids qui passe d'une jambe à l'autre, le regard qui descend vers nous puis repart devant */
const vie=(P,t,k,f)=>{f=f==null?1:f;const q=(t*.16+k*.21)%1,nous=sm(w(q,.3,.4))*(1-sm(w(q,.62,.72))),b=S(t*1.5+k),r=S(t*.62+k*1.7);return{...P,dx:(P.dx||0)+3.4*r*f,dy:(P.dy||0)+(2.4+2*b)*f,l:P.l+(.014*r-.01*b)*f,n:(P.n||0)+(.15*nous+.03*S(t*.8+k))*f,y:P.y+(1.5*b+1)*f,ey:P.ey+1.2*b*f,a:P.a+.02*S(t*1.5+k-.7)*f}};
const oeil7=(t,k)=>{const q=(t*.23+k*.37)%1;return q>.965?Math.abs(q-.9825)/.0175:1};
/* ses pas : chaque botte reste posée où elle est dans la salle, entre deux enjambées. X où est son bassin, F, R les bottes [x, hauteur] */
const LG=[1.2,1.14,.98,.95,1.46,1.08],pieds=(P,k,X,s,F,R)=>({...P,fx:-(F[0]-X)/s+22*LG[k],fy:-F[1]/s,gx:-(R[0]-X)/s-22*LG[k],gy:-R[1]/s});
/* I : il se forme accroupi, se redresse sous son marteau, recule d'une jambe, puis tout le corps passe dans le coup. d : secondes par rapport au coup */
const R0=FA7.Gk[0].r,MARTO=piste([[-9,{dy:52,l:-.2,n:.3,y:66,ey:78,a:.42}],[-1.35,{}],[-.98,{dy:-5,l:.05,n:-.1,y:38,ey:58,a:.16}],[-.8,{...R0,dy:3}],
 [-.46,{x:82,y:-46,a:.5,l:.15,ex:105,ey:8,dx:12,dy:18,n:-.08}],[-.34,{x:85,y:-47,a:.6,l:.18,ex:106,ey:9,dx:14,dy:21,n:-.08}],[-.15,{x:44,y:-66,a:.12,l:.07,ex:80,ey:-26,sx:-8,sy:-6,dx:-6,dy:4,n:0},'vif'],
 [-.06,{x:-46,y:-22,a:-.42,l:-.08,ex:-6,ey:-14,sx:-30,sy:-2,dx:-20,dy:9,n:.08},'lin'],[0,{x:-82,y:20,a:-.86,l:-.17,ex:-40,ey:10,sx:-46,sy:0,dx:-27,dy:18,n:.2},'lin'],[.05,{a:-.9}],[.2,{x:-86,y:42,a:-1.5,l:-.27,ex:-42,ey:26,dy:27,n:.26},'out'],[.55,{x:-84,y:44,a:-1.56,l:-.25,dy:23}],
 [.95,{x:-62,y:34,a:-1.7,l:-.1,ex:-22,ey:40,sx:-34,dy:8,dx:-16,n:.12}],[1.22,{x:-34,y:-20,a:-.95,ex:16,ey:0,sx:-22,sy:0,l:-.01,dx:-8,dy:3,n:.02}],[1.45,{x:40,y:-40,a:-.12,ex:76,ey:0,sx:-8,l:.04}],[1.65,{...R0,l:-.03}],[1.95,{n:.27,l:-.06}],[2.5,{n:.24}],[3.1,R0]],R0);
/* av : de combien il s'élance vers sa cible ; il y reste */const X1=(d,av)=>lp(lp(lp(44,30,sm(w(d,-.8,-.42))),62,sm(w(d,-.34,.03))),26,sm(w(d,1.45,2.5)))+(av||0)*sm(w(d,-.36,.03));
const tetM=(P)=>pli(P,P.x+S(P.a)*112,P.y-C(P.a)*112);
/* l'élément se rassemble : des filets de feu courent sur la dalle jusqu'à lui, montent en colonne, et le corps sort de la chaleur. u : 0 rien, 1 il est là */
const rassemble=(c,x,y,u,t,s,n)=>{if(u<=0||u>=1.25)return;for(let i=0;i<13;i++){const de=HZ(i,31)*.34,q=w(u,de,de+.42);if(q<=0||q>=1)continue;const z=i%2?1:-1,A=[x+z*(150+190*HZ(i,32))*s,y+(HZ(i,33)-.35)*34*s],v=q*q*(3-2*q),h=(12+26*HZ(i,34))*S(PI*q)*s,p=e=>{const f=cl(v-e);return[lp(A[0],x,f),lp(A[1],y,f)-(e?0:0)-26*s*Math.pow(f,3)-10*S(f*9+i)*s*(1-f)]};for(let j=5;j>=0;j--){const P_=p(j*.05);M.foyer(c,P_[0],P_[1]+4,(7-j*.8)*s,h*(1.5-.2*j),t,i+j*3,-z*14*(1-q),n)}const T_=p(0);M.flammeche(c,T_[0],T_[1]-7*s,z>0?-.25:PI+.25,(16+12*HZ(i,35))*s,i,t,n)}
 const k=S(PI*cl(u*.92))*sm(w(u,.12,.4));if(k>0)for(const [dx,l,h,i] of [[-34,30,170,1],[30,28,150,2],[0,44,250,3]])M.foyer(c,x+dx*s,y+6,l*s*(.6+.4*k),h*k*s,t,i,0,n)};
/* le sillage du marteau : la matière commune, couchée sur l'arc qu'il vient de tracer */
const sillage=(c,x,y,s,d,t,n,av)=>{const a=sm(w(d,-.24,-.12))*(1-sm(w(d,.06,.3)));if(a<=.02)return;const N=14,PT=Array.from({length:N+1},(_,i)=>{const e=d-.095*(1-i/N),p=tetM(MARTO(Math.min(e,.12)));return[X1(e,av)-p[0]*s,y+(p[1]-SOL)*s]}),X=u=>{const f=cl(u)*N,i=Math.min(N-1,f|0);return[lp(PT[i][0],PT[i+1][0],f-i),lp(PT[i][1],PT[i+1][1],f-i)]};c.save();c.globalAlpha*=a;M.souffle(c,X,u=>s*(3+29*Math.pow(u,1.8))*a,0,1,t,n,{fum:0,front:4,nl:9});c.restore()};
/* le Colosse vient, frappe et reste. d : par rapport au coup */
const colosse=(c,d,t,o)=>{o=o||{};if(d<-1.86)return null;const s=o.s||1.1,y=o.y||GY-8,av=o.av||0,X=X1(d,av),Pa=MARTO(d),Pb=MARTO(d-.05),nee=sm(w(d,-1.62,-.92)),re=sm(w(d,1.7,2.6)),vv=Math.max(-1,Math.min(1,(-(X-X1(d-.05,av))/s+(Pa.dx-Pb.dx)+(Pa.l-Pb.l)*120)/.05/620)),n=o.pale?PALE:'feu';
 const P={...pieds(vie(Pa,t,0,d<-.8?0:re),0,X,s,botte([73,[-.36,-.03,120+av,26+av*.2],[1.4,1.78,84+av,16],[2.2,2.5,58+av,10]],d),botte([14,[-.24,.04,8+av,12+av*.1],[1.75,2.12,-2+av,12]],d)),vv};
 rassemble(c,X,y,w(d,-1.86,-.9)*1.02,t,s,n);const V=esprit(c,0,X,y,t,{...o,s,P,nee,chaud:sm(w(d,-.3,-.03))*(1-sm(w(d,.25,1.1))),feu:1+.5*Math.exp(-Math.pow(d/.22,2)),oeil:oeil7(t,0)});sillage(c,X,y,s,d,t,n,av);return V};
/* il nous éclaire dans le dos */const eclaire=(c,k,x,y,f)=>{lueur(c,x-30,y-58,78,TE_[k],.5*f*(.88+.12*S(f*3+x)));lueur(c,x-20,y-96,30,TE_[k],.4*f)};
/* il pousse : il se fend vers nous, la paume ouverte, son lumen part de sa main. f 0 à 1 ; cible : notre lanterne */
const pousse=(c,k,x,y,s,f,t,cible,o)=>{const P0=vie(FA7.Gk[k].r,t,k,1-f),P={...P0,l:P0.l-.13*f,dx:P0.dx-20*f,dy:P0.dy+13*f,fx:-34*f,gx:14*f,n:(P0.n||0)+.05*f,vv:-.25*f},m=[x+138*s,y-160*s];const V=esprit(c,k,x,y,t,{...o,s,P,feu:1+.55*f,oeil:oeil7(t,k),...(f>.01?{tend:f,vers:m}:{})});if(f>.08&&V.main&&!(o&&o.pale)){/* de sa paume à notre lanterne */const A=V.main,q=sm(w(f,.08,.7)),dx=cible[0]-A[0],dy=cible[1]-A[1],h=Math.hypot(dx,dy)||1,L=Array.from({length:13},(_,i)=>{const z=i/12*q;return[lp(A[0],cible[0],z),lp(A[1],cible[1],z)-18*s*S(PI*z),-dy/h,dx/h,(3+9*f)*s*S(PI*Math.min(1,.16+z*.8))]});for(const [e,v] of [[1,.45],[.55,.85]])M.flot(c,L.map(p=>[p[0],p[1],p[2],p[3],p[4]*e]),t,k?'lu'+k:'feu',v,900,8);lueur(c,cible[0],cible[1],60*s*f,TE_[k],.7*f)}return V};
return{esprit,eclaire,mue,pousse,vie,oeil7,rassemble,colosse}})();
