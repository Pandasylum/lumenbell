/* ================= EF : les effets des salles II à VI, à un seul endroit =================
   EMPLACEMENT SIMPLE, en attendant les pièces communes (LB.matiere et la suite) : rien n'est dessiné ici, c'est la matière du feu du Colosse (C1, F6) aux tons de chaque sort, avec les pièces de chaque chapitre portées dedans.
   Quand les effets communs seront dans le jeu, seules les fonctions de ce fichier changent ; les combos ne connaissent qu'elles.
   Règles de docs/GRAMMAIRE-SORTS.md, comme au Colosse : un tenir épouse le dôme dès son bord, sans dôme il traverse le Veilleur ; un vortex grossit de ce qu'il a pris et finit dans la tête. */
const EF=(()=>{const TAU=Math.PI*2,{T:TF,H2}=F6;
/* le trajet d'un souffle sur LB.flot : p(l, a) la place d'un grain, l dans l'épaisseur, a son âge */
const FL={},flotW=D=>{const id=D.join();return FL[id]||(FL[id]=LB.flot(HX,ZV,RD,D))};
/* o : {S(s) la source, ton, ep, D, puce(c, i, x, y, angle, âge, s), n combien, fin : sans la nappe} ; a : l'action */
const souffle=(c,s,a,q,o)=>{if(s<a.e[0]||s>a.f1+1)return;const k=MC.kd(a,s),D=o.D||[.42,.34,.42],ep=o.ep||120,S=()=>o.S(s),
  jet=(v,g)=>F6.ton(o.ton,()=>{if(!o.fin)C1.souffle(g,s,{S,t0:a.e[0],t1:a.e[1],f:a.f,f1:a.f1,k,ep,D,v:o.v},v)}),
  puces=(g,v)=>{if(!o.puce)return;const W=flotW(D),P=S();g.save();if(v>.5){g.beginPath();g.rect(-200,-120,1500,800);g.arc(HX,ZV,RD-1,0,TAU);g.clip('evenodd')}for(let i=0;i<(o.n||40);i++){const b=lp(a.e[0],a.e[1],H2(i,11)),u=(s-b)*(.85+.3*H2(i,12));if(u<=0||u>=W.fin)continue;const l=.04+.92*H2(i,13),A=x=>W.chemin(P,l,ep,Math.min(W.fin-.003,x+(1-k)*.17*sm(w(x,D[0]-.14,D[0]+.09))),k),p=A(u),z=A(Math.min(W.fin-.003,u+.02));g.save();g.globalAlpha*=Math.min(1,u*8)*(1-sm(w(u,W.fin-.22,W.fin)));o.puce(g,i,p[0],Math.min(p[1],ZV+2),Math.atan2(z[1]-p[1],z[0]-p[0]),u,s);g.restore()}g.restore()};
  a.G=[s,()=>{jet(0,c);puces(c,0)}];
  if(k<.5&&s>a.f)F6.ton(o.ton,()=>C1.surLui(c,g=>{jet(k,g);puces(g,0)},{s,k:(1-k)*w(s,a.f+.06,a.f+.16)*lp(1,.45,w(s,a.f1-.1,a.f1+.1))*(1-w(s,a.f1+.3,a.f1+.8))}));else{jet(k,c);puces(c,k)}};
/* ce qui passe derrière la première colonne et ressort devant : la même image, rejouée dans sa découpe */
const gauche=(c,s,a)=>{if(a.G&&a.G[0]===s)passeG(c,a.G[1])};
/* ce qui tourne autour de lui, puis entre dans la boule. o : {ton, N, S(i) d'où vient chaque morceau, puce(c, i, x, y, z, s, t), R, H(q) la tête du géant, boule(c, x, y, r, s, vol)} */
const place=(i,s,a,o)=>{const N=o.N||30,tb=a.nb,h=H2(i,51),th=i/N*TAU*3+H2(i,52)*.7+(s-tb)*4.3,cy=ZV-80+(h-.5)*92+(Math.sin(th)>0?16*Math.sin(th):0),Rx=RD+10+20*H2(i,53)-.1*Math.abs(h-.5)*RD,X=HX+Math.cos(th)*Rx,Y=cy+Math.sin(th)*Rx*.27,em=sm(w(s,tb+.22*H2(i,54),tb+.62+.2*H2(i,54))),P=o.S(i,s);return[lp(P[0],X,em),lp(P[1],Math.min(ZV+5,Y),em)-70*Math.sin(Math.PI*em)*(o.saute==null?.4:o.saute)*H2(i,59),Math.sin(th),em]};
const part=(i,a)=>a.v0+(a.plein-a.v0)*(.02+.62*(i%16)/16),plein=(s,a)=>{let n=0;for(let i=0;i<16;i++){const p=part(i,a)+(a.plein-a.v0)*.36;n+=sm(w(s,p-.1,p))}return n/16};
const ronde=(c,s,a,o,av)=>{const g=a.g,ca=g.casse;if(s<a.nb||s>(g.rate?g.tt+.16:a.vr+.5))return;const re=g.rate?Math.pow(w(s,g.tt-.24,g.tt),1.6):0,N=o.N||30;c.save();if(!av)c.globalAlpha*=.8;const V=[];
  for(let i=0;i<N;i++){const p0=place(i,s,a,o),reste=g.nu||ca!=null&&part(i,a)+.06>ca,dep=part(i,a);let al=reste&&(g.nu||s>=ca)?1-w(s,g.tt,g.tt+.14):1-w(s,dep,dep+.12);if((p0[2]>0)!==!!av&&p0[3]>.5||p0[3]<=.5&&!av)continue;al*=w(s,a.nb+.02,a.nb+.2);if(al<=.02)continue;const x=re?lp(p0[0],HX+4+26*(p0[0]-HX)/RD,re):p0[0],y=re?lp(p0[1],ZV-66-88*(H2(i,58)-.5),re):p0[1],z=lp(.6,1.22,(p0[2]+1)/2);V.push([i,x,y,z,al])}
  F6.ton(o.ton,()=>{if(o.voile!==0)F6.masse(c,V.map(([i,x,y,z,al])=>[x,y,(8+9*H2(i,56))*z*al]),'feu',av?.5:.34)});
  for(const [i,x,y,z,al] of V){c.save();c.globalAlpha*=al;o.puce(c,i,x,y,z*(1+.5*H2(i,57)),s);c.restore()}c.restore()};
const VXG=LB.vortex.make({});
const boule=(c,x,y,r,s,o,vol)=>{F6.ton(o.ton,()=>C1.boulette(c,x,y,r,s,vol));if(o.boule)o.boule(c,x,y,r,s,vol)};
const vortex=(c,s,a,q,o)=>{const g=a.g,ca=g.casse,tr=g.nu?0:ca!=null?ca:g.t1,R=o.R||34;ronde(c,s,a,o,1);
  if(s>a.v0&&s<tr){const pl=s>=a.plein,X=CB[0]+(pl?2.2*Math.sin(s*70):0),Y=CB[1]+(pl?1.8*Math.cos(s*83):0);VXG.charge(c,s,{t0:a.v0,tp:a.plein,tr:1e9,C:CB,src:i=>{const p=place(i,s,a,o);return[p[0],p[1]]},seed:9,mat:o.mat||'flame',R,sillage:o.sillage||'rgba(200,220,240,.4)',puce:(c,x,y,A,z)=>{c.save();o.puce(c,Math.round(z*90)%31,x,y,.9*z,s);c.restore()}});boule(c,X,Y,R*(.25+.75*plein(s,a)),s,o)}
  if(!g.rate&&s>=tr){const v=w(s,tr,a.vh),H=q.R?a.tete=o.H(q):a.tete/* le géant tombé, l'éclat finit où il était */;if(v<1){const f=t=>{const z=Math.pow(w(t,tr,a.vh),1.25);return[lp(CB[0],H[0],z),lp(CB[1],H[1],z)-60*Math.sin(Math.PI*z)]},p=f(s);F6.ton(o.ton,()=>C1.queue(c,s,f,R));boule(c,p[0],p[1],R,s,o,1)}else{eclat(c,H,s-a.vh,1.12,37,o.ton);if(o.gerbe)o.gerbe(c,H,s-a.vh)}}
  if(g.rate&&s>=(g.nu?g.tt:ca)){/* le dôme se brise : la boule, avec ce qu'elle a pris, retombe sur lui ; sans dôme, la ronde se referme et le touche */const z=g.nu?.8:.25+.75*plein(ca,a),v=g.nu?1:w(s,ca,g.tt),f=t=>{const u=Math.pow(w(t,ca,g.tt),2);return[lp(CB[0],HX+10,u),lp(CB[1],ZV-80,u)]},p=g.nu?[HX+10,ZV-80]:f(s);if(v<1)boule(c,p[0],p[1],R*z,s,o);else{eclat(c,p,s-g.tt,.45+.27*z,41,o.ton);if(o.gerbe)o.gerbe(c,p,s-g.tt)}}};
/* un éclat : la matière qui crève, sans flamme ni suie quand ce n'est pas du feu */
const eclat=(c,p,u,z,sd,ton)=>{if(u<0||u>2.6)return;const f=g=>F6.ton(ton,()=>C1.explose(g,p,u,z,u*1.4+sd,sd,null));Math.abs(p[0]-HX)<90&&p[1]>330?F6.ton(ton,()=>C1.surLui(c,f)):f(c)};
/* un coup arrêté par la garde, ou qui le touche : un choc court, dans la matière du coup */
const coup=(c,s,a,o)=>{const p=a.g.rate?[HX+24,ZV-86]:[PG[0]+10,ZV-(a.g.h||84)*KV],u=s-a.t;if(u<0||u>1.8)return;o=o||{};F6.ton(o.ton,()=>F6.choc6(c,p,u,o.z||.8,'feu',3));if(o.gerbe)o.gerbe(c,p,u)};
/* un coup qui pèse : le choc commun, des éclats de ce qui frappe qui repartent vers lui, et la poussière que le poids chasse au ras des dalles, des deux côtés. o : {ton, z, ec (matière des éclats), ne, sol} */
const poids=(c,p,u,o)=>{if(u<0||u>2)return;const M=LB.matiere,R=F6.R(o.ec||o.ton),z=o.z||1.1;M.bouffee(c,R,p[0]-60,ZV+4,u-.02,104*z,52*z,61,{dur:1.45,vx:-105,dense:1,g:20,v:.5});F6.ton(o.ton,()=>F6.choc6(c,p,u,z,'feu',o.sd||3,{an:-.5,ec:o.ec||o.ton,ne:o.ne||20,sol:ZV+3}));M.bouffee(c,R,p[0]+34,ZV+5,u-.02,140*z,72*z,67,{dur:1.6,vx:92,dense:1,g:30,v:.54});M.eclats(c,p[0]+4,p[1]+18,u-.03,9,330,83,{n:R,an:-1.1,ouv:2.1,s:.95,sol:ZV+3,vie:1.35})};
const lourd=(c,s,a,o)=>{const p=a.g.rate?[HX+24,ZV-86]:[PG[0]+10,ZV-(a.g.h||84)*KV];poids(c,p,s-a.t,o)};
return{souffle,gauche,ronde,vortex,eclat,coup,poids,lourd,place,flotW}})();
