/* ---------- contres du chapitre II : outils communs (planches docs/planches/c2-*-contres.html, décision docs/decisions/2026-12-23-c2-animations.md) ---------- */
/* Contres du chapitre II : la boîte commune aux boss. Formes pleines à bords nets, jamais d'étoile, d'anneau fermé ni de voile plein écran.
   Tout est fonction du temps (v, en s, depuis l'impact) : aucune simulation, donc aucun saut au ralenti ni en Épreuve. */
const CK=(()=>{const TAU=Math.PI*2,sin=Math.sin,cos=Math.cos,c1=(x,a,b)=>Math.max(0,Math.min(1,(x-a)/(b-a))),sm=k=>k*k*(3-2*k),vif=k=>1-(1-k)**3,lp=(a,b,k)=>a+(b-a)*k;
  const H=(i,k)=>{const x=sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
  const poly=(P,col)=>{ctx.fillStyle=col;ctx.beginPath();for(let i=0;i<P.length;i++)i?ctx.lineTo(P[i][0],P[i][1]):ctx.moveTo(P[i][0],P[i][1]);ctx.closePath();ctx.fill()};
  const cle=(t,l)=>{if(t<=l[0][0])return l[0][1];for(let i=1;i<l.length;i++)if(t<=l[i][0]){const k=(t-l[i-1][0])/(l[i][0]-l[i-1][0]);return l[i-1][1]+(l[i][1]-l[i-1][1])*(l[i][2]?vif(k):sm(k))}return l[l.length-1][1]};
  const PAL={verre:['#0d2a3a','#4f9aa6','#a9e4dc','#f2fffb'],violet:['#1a0d38','#5b3f9e','#a183e0','#f1e8ff'],or:['#6a2c0c','#d27a1e','#ffb944','#fff1c0'],bois:['#1c100a','#4d2f1b','#7c5130','#c99359'],fer:['#0d1216','#38444c','#6d7f86','#cfe0df'],rouille:['#1d0d08','#5e2c17','#9c5227','#eca35a'],pierre:['#0e1720','#33474f','#5f7a7e','#b9d6cf'],chair:['#120a20','#3a2350','#6f4a86','#c9a5d8'],encre:['#04040c','#10122c','#232a55','#5a69a8']};
  /* un morceau : la pierre du fond, le verre, le métal et le bois sont l'éclat taillé commun (LB.matiere.eclat), la lumière des grains d'or ; f : une écharde */
  Object.assign(LB.matiere.R,{c2pierre:['#0b1a24','#22424c','#3f626b','#6f979b','#b4dad0'],c2verre:['#0d2a3a','#24616f','#4f9aa6','#a9e4dc','#f2fffb'],c2violet:['#1a0d38','#3c2670','#5b3f9e','#a183e0','#f1e8ff'],c2bois:['#1c100a','#4d2f1b','#7c5130','#a87546','#dcb27c'],c2fer:['#0d1216','#38444c','#6d7f86','#9cb0b4','#cfe0df'],c2rouille:['#1d0d08','#45200f','#7a3d1e','#b0622f','#eca35a'],c2chair:['#120a20','#3a2350','#6f4a86','#a37cb4','#d8bce4'],c2encre:['#04040c','#10122c','#232a55','#3e4a80','#7b8ac0']});
  const NOM=new Map(Object.keys(PAL).map(k=>[PAL[k],k]));
  const morceau=(x,y,r,a,p,i,al,f)=>{const n=NOM.get(p);ctx.save();ctx.globalAlpha*=al;if(n==='or')LB.matiere.grains(ctx,'or',[[x,y,r*.6,a]],.74,1);else LB.matiere.eclat(ctx,'c2'+n,f?4+i%4:i%4,x,y,a,f?r*.064:r*.078);ctx.restore()};
  /* éclats arrachés : cône autour de dir, pesanteur, un rebond, puis ils restent et s'effacent (ou tombent dans l'eau) */
  const T={reste:.5,efface:.35};
  const bris=(x,y,v,o)=>{if(v<=0)return;const n=o.n||12,g=o.g||900,sol=o.sol==null?GY+4:o.sol,p=PAL[o.pal]||PAL.verre,p2=o.pal2?PAL[o.pal2]:p,sd=o.sd||1;
    for(let i=0;i<n;i++){const a=(o.dir==null?-Math.PI/2:o.dir)+(H(i,sd)-.5)*(o.ev||2.2),V=(o.v||320)*(.35+.75*H(i,sd+1)),vx=cos(a)*V,vy=sin(a)*V,d=(o.et||0)*H(i,sd+7),u=v-d+(o.et?0:.05);/* déjà ouverts pendant l'arrêt sur image */if(u<=0)continue;
      const x0=x+(H(i,sd+4)-.5)*(o.lx||20),y0=y+(H(i,sd+5)-.5)*(o.ly||20),r=(o.r||7)*(.5+.9*H(i,sd+2)),S0=sol-r*.4,D=vy*vy+2*g*Math.max(0,S0-y0),tf=(-vy+Math.sqrt(Math.max(0,D)))/g;let X,Y,A=a+(H(i,sd+3)-.5)*22*Math.min(u,tf),al=1;
      if(u<tf){X=x0+vx*u;Y=y0+vy*u+.5*g*u*u}
      else if(o.eau){const w=(u-tf)/.45;X=x0+vx*tf;if(w<1)eclab(X,sol,w,r*2.6,p2);continue}
      else{const w=u-tf,vb=Math.min(150,(vy+g*tf)*.28),tb=2*vb/g*1.2;X=x0+vx*tf+vx*.3*vif(Math.min(1,w/.3))*.3;Y=S0-(w<tb?vb*w-.5*g/1.2*w*w:0);al=1-c1(w,T.reste,T.reste+T.efface);if(al<=0)continue}
      if(o.trait&&u<tf){const q=k=>{const z=Math.max(0,u-(1-k)*.09);return[x0+vx*z,y0+vy*z+.5*g*z*z]};ctx.save();ctx.globalAlpha*=.8*(1-c1(u,.1,.5));VS.rub(k=>q(k)[0],k=>q(k)[1],0,1,.7,VS.TON.orfin,r/7);ctx.restore()}
      morceau(X,Y,r,A,H(i,sd+6)>.7?p2:p,i,al,o.long)}};
  /* une goutte qui tombe dans l'eau : deux pétales et un creux */
  const eclab=(x,y,w,h,p)=>{const e=sin(Math.PI*Math.min(1,w*1.1)),l=h*(.5+.9*w);ctx.save();ctx.globalAlpha*=1-w*w;for(const s of[-1,1]){ctx.fillStyle=p[2];ctx.beginPath();ctx.moveTo(x-s*h*.12,y);ctx.quadraticCurveTo(x+s*l*.5,y-h*e*.5,x+s*l,y-h*e);ctx.quadraticCurveTo(x+s*l*.8,y-h*e*.2,x+s*h*.5,y);ctx.closePath();ctx.fill()}ctx.fillStyle=p[3];ctx.beginPath();ctx.ellipse(x,y,l*1.2,h*.13*(1-w),0,0,TAU);ctx.fill();ctx.restore()};
  /* l'eau soulevée par un choc : la vague du jeu (lameOn), deux crêtes dos à dos qui montent, s'écartent, retombent ; des paquets d'eau s'en détachent */
  const flots=(x,v,o)=>{const D=o.d||.7;if(v<=0||v>=D)return;const w=v/D,h=o.h||120,e=o.e||60,up=sin(Math.PI*Math.min(1,.10+Math.pow(w,.66)*.92)),al=(o.al||1)*(1-c1(w,.78,1));
    /* jamais deux fois la même vague : la première part devant, haute et serrée ; l'autre la suit, plus basse et plus large, et l'eau du choc jaillit entre les deux */
    const S_=o.s||[-1,1],grande=H(o.sd||3,5)<.5?0:1;S_.map((s,i)=>[s,S_.length<2||i===grande]).sort((a,b)=>a[1]-b[1]).forEach(([s,un])=>{const z=un?w:Math.max(0,(v-D*.13)/(D*.87));if(z<=0)return;const u2=sin(Math.PI*Math.min(1,.10+Math.pow(z,un?.66:.8)*.92)),H_=h*u2*(un?1:.52)*(s>0?1:o.k||.94);if(H_<4)return;
      ctx.save();ctx.translate(x+s*(e*(un?.25:.55)+e*(un?1.3:1.75)*vif(z)),0);ctx.scale(-s*(o.lx||.62)*(un?1+.25*z:1.34+.3*z),1);o.vag?o.vag(H_,al,o.pal):lameOn(ctx,GY+4,0,H_,al,gt+(un?0:1.7),o.pal||'amber');ctx.restore()});
    if(S_.length>1)LB.matiere.jaillit(ctx,o.pal==='sea'?'mer':o.pal==='violet'?'larmes':'or',x,GY+6,v,e*1.25,h*.72,(o.sd||3)+40,D);
    paquets(x,GY+4,v,{n:o.g||14,h,l:e*1.5,d:D,sd:o.sd||3,pal:o.pal})};
  const paquets=(x,y,v,o)=>{const w=v/o.d,C=o.pal==='sea'?['#1d6f7a','#6fc4bd','#eafff6']:o.pal==='violet'?['#3b2c88','#a99cf8','#f3efff']:['#b86418','#ffc45c','#fff4d0'],sd=o.sd;for(let i=0;i<o.n;i++){const s=H(i,sd)*2-1,V=o.h*(2.6+2.4*H(i,sd+1))*(1-.35*Math.abs(s)),g=o.h*8.5,X=x+s*o.l*(.3+2.1*v),Y=y-V*v+g*v*v*.5;if(Y>y)continue;const r=(2+5.5*H(i,sd+2)*H(i,sd+3))*Math.min(1,o.h/110),a=Math.atan2(-V+g*v,s*o.l*2.1);ctx.save();ctx.globalAlpha*=1-c1(w,.85,1);ctx.translate(X,Y);ctx.rotate(a);for(const[k,c]of[[1,0],[.74,1],[.34,2]]){ctx.fillStyle=C[c];const R=r*k;ctx.beginPath();ctx.moveTo(-R*2.8,0);ctx.bezierCurveTo(-R,-R*.5,-R*.6,-R,R*.2,-R);ctx.bezierCurveTo(R*1.35,-R,R*1.35,R,R*.2,R);ctx.bezierCurveTo(-R*.6,R,-R,R*.5,-R*2.8,0);ctx.fill()}ctx.restore()}};
  /* le choc chasse la matière devant lui : l'explosion commune, couchée dans son sens (dir) ; o.R portée, o.eau : l'eau de son corps au lieu du feu */
  const chasse=(x,y,v,o)=>{if(v<=0)return;const a=o.dir||0,R=(o.R||120)*.5;LB.matiere.boom(ctx,x+cos(a)*R*.5,y+sin(a)*R*.5,v,R,{an:a,dur:(o.d||.34)*1.35,ton:o.eau?'mer':'or',seed:o.sd||5,sansF:1,lu:.7})};
  /* cassure du verre ou de la pierre : lignes droites, cassées net, qui s'effilent ; la lumière passe au travers. Jamais une branche : pas de courbe, pas de fourche épaisse */
  const fente=(x,y,a,L,w,g,al,sd)=>{if(g<=0||al<=0||w<=.1)return;const e=vif(Math.min(1,g)),N=3,P=[[x,y]];for(let k=1;k<=N;k++){const l=L*e*[.42,.33,.25][k-1],b=a+(k%2?1:-1)*(.10+.32*H(k,sd));P.push([P[k-1][0]+cos(b)*l,P[k-1][1]+sin(b)*l])}ctx.save();ctx.globalAlpha*=al;const nx=-sin(a),ny=cos(a);P.splice(1,0,[(P[0][0]*2+P[1][0])/3,(P[0][1]*2+P[1][1])/3]);
    for(const[z,c]of[[1,'#ffb74a'],[.45,'#fffbe8']])poly([...P.map((p,k)=>[p[0]+nx*w*z*(k?1.15-k/N*.86*(N/(N+1)):0)*(k>N?0:1),p[1]+ny*w*z*(k?1.15-k/N*.86*(N/(N+1)):0)*(k>N?0:1)]),...P.map((p,k)=>[p[0]-nx*w*z*(k?1.15-k/N*.86*(N/(N+1)):0)*(k>N?0:1),p[1]-ny*w*z*(k?1.15-k/N*.86*(N/(N+1)):0)*(k>N?0:1)]).reverse()],c);
    if(L>50){const p=P[1],b=a+(sd%2?.7:-.7);poly([[p[0]-ny*0+nx*w*.4,p[1]+ny*w*.4],[p[0]+cos(b)*L*.3*c1(g,.4,1),p[1]+sin(b)*L*.3*c1(g,.4,1)],[p[0]-nx*w*.4,p[1]-ny*w*.4]],'#ffe2a0')}ctx.restore()};
  /* flaque de lumière sous ce qui passe */
  const flaque=(x,l,a,y)=>{if(a<=0)return;ctx.save();ctx.globalAlpha*=a;for(const[k,c]of[[1,'rgba(214,118,34,.35)'],[.66,'rgba(255,184,78,.4)'],[.3,'rgba(255,240,196,.6)']]){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y==null?GY+5:y,l*k,l*k*.13,0,0,TAU);ctx.fill()}ctx.restore()};
  /* dessin fait une fois, gardé tant que la taille d'écran ne change pas (DA2.plane vide le groupe d'une autre phase) */
  const MEM={};LB.mem.onLost(()=>{for(const i in MEM)delete MEM[i]});const cuit=(id,w,h,f)=>{const m=MEM[id];if(m&&m.k===SC)return m.c;const c=document.createElement('canvas');c.width=Math.ceil(w*SC);c.height=Math.ceil(h*SC);const x=c.getContext('2d');x.scale(SC,SC);f(x);MEM[id]={k:SC,c};return c};
  /* le contre en cours, gardé un peu après sa fin : les morceaux retombent sans être coupés */
  let M=null;const cours=()=>{const c=S.cnt;if(c&&(!M||M.t!==c.t))M={side:c.side||0,ri:c.ri,t:c.t,h:c.hitAt,dur:c.dur,k:c.k,sp:c.spell,rage:c.rage,big:c.big,frz:(S.frz||[]).slice(),lp:null,touche:null};if(M&&(gt<M.t-.01||gt>M.t+M.dur+.9))M=null;return M};
  /* ---- matières de lumière des contres du Phare et de la Sans-Fond ---- */
  const AMB=['rgba(214,112,24,.62)','rgba(255,184,74,.86)','#fff1c6'];
  /* trait de lumière effilé aux deux bouts : ventre près de la tête, jamais coupé au carré */
  const OR3=['#c0651a','#ffbe5c','#fff4d2'],MER3=['#14606c','#5fbdb4','#e6fff6'];
  const fil=(f,a,b,w,al,C)=>{if(al<=0||b-a<.004)return;const D=b-a,K=C||OR3;ctx.save();ctx.globalAlpha*=Math.min(1,al);LB.fx.ruban(ctx,z=>f(a+D*z)[0],z=>f(a+D*z)[1],0,1,1,gt,[[w,K[0],1],[w*.66,K[1],.86],[w*.27,K[2],.6]]);ctx.restore()};
  /* corde de lumière : épaisseur égale, torsadée */
  const corde=(f,al)=>{if(al<=0)return;const n=26;ctx.save();ctx.globalAlpha*=al;ctx.lineCap='round';ctx.lineJoin='round';for(const[w,c]of[[6.4,'#a85418'],[4.2,'#ffbe5c']]){ctx.lineWidth=w;ctx.strokeStyle=c;ctx.beginPath();for(let i=0;i<=n;i++){const p=f(i/n);i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])}ctx.stroke()}ctx.strokeStyle='#fff4d2';ctx.lineWidth=1.5;ctx.beginPath();for(let i=0;i<n;i++){const p=f(i/n),q=f((i+.62)/n);ctx.moveTo(p[0],p[1]-1.5);ctx.lineTo(q[0],q[1]+1.3)}ctx.stroke();ctx.restore()};
  /* rayon plein : la lumière commune y file */
  const rai=(a,b,wa,wb,al,fil)=>{if(al<=0)return;const n=12,P=[],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;for(let i=0;i<=n;i++)P.push([a[0]+dx*i/n,a[1]+dy*i/n,-dy/l,dx/l,lp(wa,wb,i/n)*1.25]);ctx.save();ctx.globalAlpha*=Math.min(1,al);LB.matiere.clarte(ctx,P,gt,'or',{f:900,libre:1});ctx.restore()};
  /* faisceau ouvert qui se perd au loin */
  const cone=(a,an,L,w0,ev,al)=>{if(al<=0||L<4)return;LB.matiere.rayon(ctx,a,[a[0]+cos(an)*L,a[1]+sin(an)*L],w0,w0+L*ev,Math.min(1,al),gt,'or',{perdu:1})};
  return{OR3,MER3,fil,corde,rai,cone,cuit,TAU,sin,cos,c1,sm,vif,lp,H,poly,cle,PAL,morceau,bris,eclab,flots,paquets,chasse,fente,flaque,cours,neuf:()=>{M=null}}})();
