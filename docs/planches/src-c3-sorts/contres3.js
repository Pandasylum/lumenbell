/* ---- contres de la phase III : la souche se défend, encaisse, retombe ; le cerf perd ses appuis et les retrouve sabot après sabot. Temps du jeu (SP.p3a.ctr, SP.p3b.ctr) ---- */
{const env=(v,a,h,d)=>v<=0?0:v<a?1-Math.pow(1-v/a,3):v<h?1:1-sm(w(v,h,d));
/* le coup reçu : bras arrachés vers le haut, puis lâchés, qui retombent au sol l'un après l'autre */
const chute=(M,s,h,d,x,y)=>{M.push([h-.01,...M.fin],[h+.09,x,y,2,1],[h+.24+d,x*1.05,y*.94,0,1],[h+.52+d,0,2,1,.1],[h+.8+d,0,0],[99,0,0])};
const bras=(L,R,h,o)=>{o=o||{};for(const [M,s]of[[L,1],[R,-1]])chute(M,s,h,s<0?.1:0,-s*(o.x||44),-(o.y||150));return[[h+.52,-264,1.1],[h+.62,268,1.1]]};
const suite=(M,...k)=>{const o=M.concat(k);o.fin=k[k.length-1].slice(1,3);return o};
Object.assign(G,{
 c_ronce(u){const h=CTA.ronce.hit,L=suite([[0,0,0],[.6,0,0]],[.86,-6,-104,2,.9],[.98,-6,-112,0,1],[1.1,40,4,1,.1],[1.22,44,-20,2,.6],[1.5,128,-122,0,.2],[h-.02,120,-128,0,.1]),R=suite([[0,0,0],[1.12,0,0]],[1.42,-122,-96,2,.6],[h-.02,-118,-106,0,.1]),c=bras(L,R,h,{x:52,y:128});
   return{L:su(L,u),R:su(R,u),penche:-.04*bmp(u-.62,.3,.16)+.07*bmp(u-1.02,.09,.4)+.02*Math.sin(u*34)*bmp(u-1.12,.3,.25)-.095*env(u-h,.06,.2,.55)+.06*bmp(u-h-.42,.14,.5),tasse:.085*env(u-h,.05,.24,.5)-.06*bmp(u-h-.44,.1,.36),choc:[[1.1,-224,1]].concat(c),tremble:1.8*bmp(u-1.15,.4,.12)+3*env(u-h,.04,.16,.45),seve:.5*bmp(u-1.2,.4,.3)}},
 c_ronde(u){const h=CTA.ronde.hit,q=u*13,L=suite([[0,0,0],[.7,0,0]],[1.02,70,-150,2,1],[1.2,30,-200,2,1],[1.38,110,-180,2,1],[h-.02,92,-206,2,.6]),R=suite([[0,0,0],[.82,0,0]],[1.14,-60,-166,2,1],[1.3,-110,-190,2,1],[1.46,-50,-204,2,1],[h-.02,-96,-196,2,.6]),c=bras(L,R,h,{x:30,y:176}),e=env(u-h,.06,.26,.7);
   return{L:su(L,u),R:su(R,u),penche:.045*Math.sin(q*.8)*sm(w(u,.9,1.2))*(1-w(u,h-.08,h))-.115*e+.055*bmp(u-h-.5,.16,.5),tasse:.03*bmp(u-.9,.5,.2)-.03*e-.05*bmp(u-h-.5,.08,.34),choc:c,tremble:2.4*env(u-h,.04,.12,.4),seve:0}},
 /* la boule renvoyée : elle la suit des yeux, lève la main pour l'arrêter, trop tard ; la tête part, les bras sautent et retombent */
 c_balle(u){const h=A_.hT,L=suite([[0,0,0],[h-.62,0,0]],[h-.3,-64,-150,2,1],[h-.02,-40,-206,2,1]),R=suite([[0,0,0],[h-.4,0,0]],[h-.02,-34,-70,2,.7]),c=bras(L,R,h,{x:60,y:150}),e=env(u-h,.05,.26,.72);
   return{L:su(L,u),R:su(R,u),penche:.03*bmp(u-h+.75,.35,.3)-.05*bmp(u-h+.2,.16,.06)+.15*e-.07*bmp(u-h-.52,.16,.5),tasse:.05*bmp(u-h+.2,.16,.05)-.05*env(u-h,.05,.2,.42)-.06*bmp(u-h-.5,.08,.36),choc:c,tremble:3.2*env(u-h,.04,.16,.45),seve:0}},
 c_vesse(u){const V=CTA.vesse,h=V.hit,L=suite([[0,0,0],[.85,0,0]],[1.12,-30,-168,2,1],[h-.02,-44,-182,0,1]),R=[[0,0,0],[h,0,0],[h+.12,30,-70,2,1],[h+.4,0,2,1,.2],[h+.6,0,0],[99,0,0]];L.push([h+.1,40,-214,2,1],[h+.3,96,-196,0,.3],[V.echo[0]+.3,92,-188,0,.2],[V.echo[0]+.52,0,2,1,.1],[V.echo[0]+.75,0,0],[99,0,0]);
   const t=V.echo.reduce((z,e,i)=>z+(i?-1:1)*.06*env(u-e,.05,.1,.4),0);
   return{L:su(L,u),R:su(R,u),penche:.03*bmp(u-.9,.35,.15)-.12*env(u-h,.06,.18,.45)+t,tasse:-.035*env(u-h,.05,.14,.4)+.035*V.echo.reduce((z,e)=>z+bmp(u-e+.1,.1,.06)-1.6*bmp(u-e,.05,.24),0),choc:[[h+.4,268,1],[V.echo[0]+.52,-264,1.1]],tremble:2.4*env(u-h,.04,.12,.35)+V.echo.reduce((z,e)=>z+1.6*env(u-e,.04,.08,.3),0),seve:0}},
 c_bougies(u){const B=CTA.bougies,n=bougN()*3,h=CTR.bougies.hit(),t0=B.fly+B.dur,L=suite([[0,0,0],[t0-.3,0,0]],[t0,64,-90,2,.6],[h-.02,96,-128,0,.2]),R=suite([[0,0,0],[t0-.2,0,0]],[t0+.12,-70,-96,2,.6],[h-.02,-100,-120,0,.2]),c=bras(L,R,h,{x:48,y:140});let p=0,ta=0;
   for(let i=0;i<n-1;i++){const e=env(u-t0-i*B.gap,.03,.05,.2);p+=(i%2?.035:-.045)*e;ta-=.02*e}
   return{L:su(L,u),R:su(R,u),penche:p-.12*env(u-h,.05,.24,.62)+.06*bmp(u-h-.44,.15,.5),tasse:ta+.05*env(u-h,.05,.2,.45)-.055*bmp(u-h-.46,.08,.34),choc:c,tremble:1.2*sm(w(u,t0,t0+.1))*(1-w(u,h,h+.1))+2.8*env(u-h,.04,.14,.4),seve:0}}});
/* ---- le cerf ---- */
const F0={fn:[-122,0],ff:[-80,-9],hn:[118,0],hf:[154,-9]};
/* appuis : chaque sabot fait ses pas [instant, durée, écart d'arrivée, hauteur] ; entre deux pas il ne glisse jamais */
const appuis=(u,Q)=>{const f={};for(const k in F0){let x=0,y=0;for(const [t,d,X_,H]of Q[k]||[]){const q=w(u,t,t+d);if(q<=0)break;const a=x;x=mix(a,X_,sm(q));y=H*Math.sin(Math.PI*q)}f[k]=[F0[k][0]+x,F0[k][1]-y]}return f};
const RC=(h,d)=>({fn:[[h+.08,.2,d,34],[h+.78,.24,0,22]],ff:[[h+.2,.2,d,30],[h+.94,.24,0,20]],hn:[[h,.16,d*.9,20],[h+.62,.22,0,16]],hf:[[h+.12,.17,d*.9,18],[h+.86,.22,0,16]]});
const CF={
 essaim(u){const h=CTB.essaim.pop[0],v=u-h,e=env(v,.08,.75,1.35),q=v*15,p=bmp(u-1,.36,.1);return{head:.1*p+e*.26*Math.sin(q)-.1*e,neck:.08*p+e*(.16*Math.sin(q*.5+.6)-.1),pitch:.03*p+.05*e*Math.sin(q*.5),bx:8*p+30*e,drop:8*e*Math.abs(Math.sin(q*.5)),ear:e,jaw:.55*e*Math.max(0,Math.sin(q*.5)),eyes:1-.85*env(v,.08,.5,1.1),feet:appuis(u,{fn:[[h,.18,34,40],[h+.36,.16,16,46],[h+.95,.24,0,22]],ff:[[h+.18,.18,30,34],[h+.56,.16,18,38],[h+1.08,.22,0,18]],hn:[[h+.1,.17,26,18],[h+.8,.22,0,14]],hf:[[h+.28,.17,26,16],[h+.98,.22,0,14]]})}},
 arche(u){const h=CTB.arche.hit,v=u-h,a=env(v,.1,.3,.62),l=bmp(v-.52,.1,.34),p=bmp(u-.95,.3,.08),k=Math.sin(v*19)*a,r=1-sm(w(v,.3,.56));const f=appuis(u,{hn:[[h+.1,.18,26,16],[h+.9,.22,0,16]],hf:[[h+.2,.18,26,14],[h+1.02,.22,0,14]]});
   if(v>0&&v<.62){const z=env(v,.1,.3,.6);f.fn=[F0.fn[0]-26*z+16*k,F0.fn[1]-104*z+18*k];f.ff=[F0.ff[0]-30*z-16*k,F0.ff[1]-90*z-20*k]}
   return{pitch:-.02*p+.3*a-.06*l,neck:-.16*p+.1*a-.2*l,head:-.14*p-.22*a+.22*l,bx:26*env(v,.1,.7,1.25),drop:8*p-16*a+20*l,jaw:.9*a,ear:Math.max(p,a),eyes:1-.85*env(v,.05,.6,1.2),feet:f}},
 fleur(u){const h=CTB.fleur.hit,v=u-h,a=env(v,.07,.24,.6),l=bmp(v-.42,.16,.5),p=bmp(u-1,.36,.09);return{bloom:1-sm(w(v,.02,.7)),pitch:.02*p+.15*a-.09*l,neck:.12*p+.24*a-.34*l,head:.08*p-.3*a+.1*l,bx:-8*p+46*env(v,.08,.62,1.25),drop:-4*p-6*a+20*l,jaw:.8*a,ear:a,eyes:1-.85*env(v,.05,.6,1.2),feet:appuis(u,RC(h,44))}},
 tete(u){return CF.rafale(u-A_.hT+CTB.rafale.hit)},
 rafale(u){const h=CTB.rafale.hit,v=u-h,a=env(v,.06,.4,.72),s=env(v-.62,.1,.35,.75),q=(v-.62)*24,p=bmp(u-.68,.34,.1);return{head:.12*p-.42*a+.2*s*Math.sin(q),neck:-.06*p-.02*a+.2*a+.1*s*Math.sin(q+.8),pitch:-.02*p+.1*a,bx:-10*p+42*env(v,.08,.6,1.2),drop:6*p+4*a+6*s,jaw:.35*p+a,ear:Math.max(a,s),eyes:1-.85*env(v,.05,.55,1.1),feet:appuis(u,RC(h,40))}}};
/* quel corps est peint : celui du contre, dès qu'il part, sauf si le sort suivant a commencé ; le Cerf y glisse depuis la pose de son sort */
A_.corps=(F,g)=>{const B=F.filter(f=>f.boss),n=B.find(f=>f.imp),d=B[B.length-1];if(!n||!g.cfx||B.some(f=>f!==n&&f.st>g.cfx.t0))return d;
  if((g.part||1)!==2||d===n)return n;const a=g.cfx.kind==='fleur'?CTB.fleur.hit-.42:.28,k=sm(w(n.imp.u,a,a+.34));if(k<=0)return d;if(k>=1)return n;
  return{boss:c=>{let P=[];A_.cap=o=>P.push(o);d.boss(c);n.boss(c);A_.cap=null;const [p,q]=P,o=Object.assign({},p),fp=q.feet||{},ff=p.feet||{};
    for(const i of['bx','pitch','neck','head','drop','jaw','ear','vein','y','gal','bloom','open','grow','trail'])if(p[i]!=null||q[i]!=null)o[i]=mix(p[i]||(i==='y'?CY:0),q[i]||(i==='y'?CY:0),k);
    o.x=mix(p.x==null?CX:p.x,q.x==null?CX:q.x,k);o.eyes=mix(p.eyes==null?1:p.eyes,q.eyes==null?1:q.eyes,k);o.feet={};for(const i in F0){const A=ff[i]||[F0[i][0]+(p.bx||0),F0[i][1]],B_=fp[i]||[F0[i][0]+(q.bx||0),F0[i][1]];o.feet[i]=[mix(A[0],B_[0],k),mix(A[1],B_[1],k)]}
    stag(c,o)}}};
A_.cerf=(k,u)=>CF[k](u);
/* le brame : à chaque rafale il se gonfle, puis la crache de tout le corps ; pour la grande, il se cabre et retombe */
A_.brame=(P,lt,Q)=>{let i=0,s=0;for(const t of Q.w){i+=bmp(lt-t+1.08,.24,.1);s+=bmp(lt-t+.78,.1,.36)}const B=Q.big-.75,r=bmp(lt-B+.3,.26,.1),c=env(lt-B+.03,.09,.6,1.05);
  P.bx=(P.bx||0)+18*i-22*s+30*r-30*c;P.neck+=.1*i-.17*s+.16*r-.15*c;P.head+=.1*i+.06*s+.14*r+.02*c;P.pitch+=.02*i-.04*s+.16*r-.1*c;P.drop=(P.drop||0)-5*i+9*s-6*r+11*c;P.jaw=Math.min(1,Math.max(P.jaw*.45,s,c)+.1);P.vein=Math.max(P.vein,.7*i,r);
  P.feet=appuis(lt,{fn:Q.w[0]!=null?[[Q.w[0]-.8,.16,-20,26]]:[],hf:[[Q.w[0]-.7,.18,12,14]]});if(r>0){P.feet.fn=[P.feet.fn[0]-24*r,P.feet.fn[1]-78*r];P.feet.ff=[P.feet.ff[0]-20*r,P.feet.ff[1]-62*r]}
  const z=sm(w(lt,Q.big+.3,Q.big+.9));if(z>0)for(const k in F0)P.feet[k]=[mix(P.feet[k][0],F0[k][0],z),P.feet[k][1]]}}
