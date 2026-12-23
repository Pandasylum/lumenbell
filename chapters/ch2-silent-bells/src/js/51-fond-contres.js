/* Contres de la Sans-Fond : ses propres pièces lui reviennent dessus. Départ c.t, impact c.t+hitAt (table R_CNT), rien d'autre ne change.
   Repère : celui du jeu pour les effets ; pièces et corps dans celui de la maquette (sol 424, tour 686), d'où j() et L().
   Le corps passe par la posture commune (gestes-fond.js) : corps(P,t) s'y ajoute, bras et jupe traînent donc aussi ici. */
const FDC=(()=>{const{TAU,sin,cos,c1,sm,vif,lp,H,cle,poly}=CK,PI=Math.PI;
  const DX=()=>LX-686,DY=()=>GY-424,j=p=>[p[0]+DX(),p[1]+DY()],lampe=()=>({x:S.orbX||HX+40,y:S.orbY||HY-40});
  const NOM={ring:'ring',anchor:'anchor',shard:'shard',bell:'trap',cross:'cross'};
  let SORTE=null;const sort=M=>{if(M.rage)return M.rage===1?'gulf':'wheel';if(SORTE&&SORTE.t===M.t)return SORTE.s;const th=S.threats,s=M.sp==='bell'&&th.some(h=>h.k==='trap'&&h.fx)?'storm':M.sp==='cross'&&th.some(h=>h.k==='reform'||h.k==='disp')?'recomp':NOM[M.sp]||'shard';SORTE={t:M.t,s};return s};
  const ici=()=>{const M=CK.cours();return M&&M.k===3&&S.form===2&&!S.cine?M:null};
  const bz=(a,m,b,k)=>[(1-k)*(1-k)*a[0]+2*(1-k)*k*m[0]+k*k*b[0],(1-k)*(1-k)*a[1]+2*(1-k)*k*m[1]+k*k*b[1]];
  const osc=(u,w,q)=>u<=0?0:Math.exp(-u*q)*sin(u*w);
  let ME={x:686,y:154,r:80};const C=()=>j([ME.x,ME.y]),GU=()=>{const g=FDG.bou(ME.x,ME.y);return[ME.x+DX()+(NV.G2?NV.G2.pen*.3*ME.r:0),ME.y+DY()-.34*ME.r]};
  /* ---- matières (les mêmes que pour le Phare) ---- */
  const AMB=['rgba(214,112,24,.62)','rgba(255,184,74,.86)','#fff1c6'];
  /* trait de lumière effilé aux deux bouts : ventre près de la tête, jamais coupé au carré */
  const OR3=['#c0651a','#ffbe5c','#fff4d2'],MER3=['#14606c','#5fbdb4','#e6fff6'];
  const fil=(f,a,b,w,al,C)=>{if(al<=0||b-a<.004)return;const n=16,Q=[];for(let i=0;i<=n;i++)Q.push(f(lp(a,b,i/n)));ctx.save();ctx.globalAlpha*=Math.min(1,al);[1,.64,.27].forEach((z,k)=>{const A=[],B=[];for(let i=0;i<=n;i++){const p=Q[Math.max(0,i-1)],q=Q[Math.min(n,i+1)],l=Math.hypot(q[0]-p[0],q[1]-p[1])||1,u=i/n,e=w*z*(u<.78?Math.pow(u/.78,1.15):Math.sqrt(Math.max(0,1-Math.pow((u-.78)/.22,2)))),nx=-(q[1]-p[1])/l,ny=(q[0]-p[0])/l;A.push([Q[i][0]+nx*e,Q[i][1]+ny*e]);B.push([Q[i][0]-nx*e,Q[i][1]-ny*e])}poly([...A,...B.reverse()],(C||OR3)[k])});ctx.restore()};
  const corde=(f,al)=>{if(al<=0)return;const n=26;ctx.save();ctx.globalAlpha*=al;ctx.lineCap='round';ctx.lineJoin='round';for(const[w,c]of[[6.4,'#a85418'],[4.2,'#ffbe5c']]){ctx.lineWidth=w;ctx.strokeStyle=c;ctx.beginPath();for(let i=0;i<=n;i++){const p=f(i/n);i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])}ctx.stroke()}ctx.strokeStyle='#fff4d2';ctx.lineWidth=1.5;ctx.beginPath();for(let i=0;i<n;i++){const p=f(i/n),q=f((i+.62)/n);ctx.moveTo(p[0],p[1]-1.5);ctx.lineTo(q[0],q[1]+1.3)}ctx.stroke();ctx.restore()};
  const rai=(a,b,wa,wb,al,fil)=>{if(al<=0)return;const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;ctx.save();ctx.globalAlpha*=al;[1,.62,.27].forEach((z,i)=>{const p=wa*z,q=wb*z;ctx.fillStyle=AMB[i];ctx.beginPath();ctx.moveTo(a[0]+nx*p,a[1]+ny*p);ctx.lineTo(b[0]+nx*q,b[1]+ny*q);ctx.quadraticCurveTo(b[0]+dx/l*q*1.1,b[1]+dy/l*q*1.1,b[0]-nx*q,b[1]-ny*q);ctx.lineTo(a[0]-nx*p,a[1]-ny*p);ctx.closePath();ctx.fill()});
    if(fil)for(let i=0;i<fil;i++){const u=(gt*2.6+i/fil)%1,s=(H(i,3)*2-1)*.72,w=lp(wa,wb,u)*s,L=.10+.08*H(i,4),q=Math.min(1,u+L),w2=lp(wa,wb,q)*s,t=1.1+wb*.03;poly([[a[0]+dx*u+nx*w,a[1]+dy*u+ny*w],[a[0]+dx*(u+L*.6)+nx*(w+t),a[1]+dy*(u+L*.6)+ny*(w+t)],[a[0]+dx*q+nx*w2,a[1]+dy*q+ny*w2],[a[0]+dx*(u+L*.6)+nx*(w-t),a[1]+dy*(u+L*.6)+ny*(w-t)]],i%3?'#ffe9ae':'#fffdf0')}ctx.restore()};
  const cone=(a,an,L,w0,ev,al)=>{if(al<=0||L<4)return;ctx.save();ctx.globalAlpha*=al;ctx.translate(a[0],a[1]);ctx.rotate(an);[['214,112,24',.50,1],['255,184,74',.62,.64],['255,241,198',.85,.28]].forEach(([c,o,z])=>{const g=ctx.createLinearGradient(0,0,L,0);g.addColorStop(0,`rgba(${c},${o})`);g.addColorStop(.55,`rgba(${c},${o*.6})`);g.addColorStop(1,`rgba(${c},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,-w0*z);ctx.lineTo(L,-(w0+L*ev)*z);ctx.lineTo(L,(w0+L*ev)*z);ctx.lineTo(0,w0*z);ctx.closePath();ctx.fill()});ctx.restore()};
  const verre=(p,v,sd,dir)=>{if(v<0)return;glowC(p[0],p[1],78,'255,200,104',.9*(1-c1(v,.05,.4)));CK.chasse(p[0],p[1],v,{dir,ev:.9,R:120,n:6,e:11,sd});CK.bris(p[0],p[1],v,{n:22,dir:dir-.3,ev:2,v:360,r:7,pal:'verre',pal2:'or',sd,lx:30,ly:36,sol:GY+6});CK.bris(p[0],p[1],v,{n:8,dir,ev:1.4,v:460,r:3.6,long:1,pal:'or',sd:sd+5,trait:1,sol:GY+6})};
  const son=(x,y,v,f,d)=>{for(let i=0;i<2;i++){const u=c1(v,.02+i*.09,.34+i*.09);if(u>0&&u<1)for(const s of d?[d]:[-1,1]){ctx.save();ctx.globalAlpha*=1-u;ctx.translate(x+s*(40+40*u)*f,y);ctx.scale(s,1);VS.croissant((26+20*u)*f,8*(1-u)+1,14,'#c8691c');VS.croissant((25+19.5*u)*f,4.4*(1-u)+.6,15,'#ffdf92');ctx.restore()}}};
  /* le métal contre la chair : fer et or giclent, l'eau de son corps aussi ; ni étoile ni anneau */
  const choc=(x,y,v,o)=>{if(v<0)return;const f=o.f||1,d=o.dir||0;glowC(x,y,84*f,'255,186,92',.8*(1-c1(v,.05,.42)));if(!o.sec)for(const q of[-1,1])CK.chasse(x-sin(d)*q*26*f,y+cos(d)*q*26*f,v+.045,{dir:d+PI+q*1.12,ev:.34,R:150*f,n:3,e:13,sd:o.sd+q+1,d:.30});
    if(v>.004){CK.bris(x,y,v,{n:Math.round(14*f),dir:d+PI,ev:2.6,v:360*f,r:6,pal:o.pal||'rouille',pal2:'or',sd:o.sd+3,lx:64*f,ly:60*f,sol:GY+6});CK.bris(x,y,v,{n:8,dir:d+PI,ev:1.7,v:450*f,r:4,long:1,pal:'or',sd:o.sd+8,lx:40,ly:40,sol:GY+6,trait:1})}};
  /* gouttes jetées par la jupe */
  const goutte=(x,y,v,n,V,dir,ev,sd)=>{if(v<=.012||v>.9)return;for(let i=0;i<n;i++){const a=dir+(H(i,sd)-.5)*ev,w=V*(.4+.8*H(i,sd+1)),X=x+(H(i,sd+2)-.5)*110+cos(a)*w*v,Y=y+(H(i,sd+5)-.5)*46+sin(a)*w*v+460*v*v,r=(1.6+3.4*H(i,sd+3))*(1-c1(v,.6,.9)),g=Math.atan2(sin(a)*w+920*v,cos(a)*w);if(Y>GY+6||r<.3)continue;ctx.save();ctx.translate(X,Y);ctx.rotate(g);for(const[k,c]of[[1,'#3f9d9c'],[.62,'#b9f1e6']]){const R=r*k;ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-R*4.2,0);ctx.bezierCurveTo(-R*1.6,-R*.4,-R*.8,-R,R*.1,-R);ctx.bezierCurveTo(R*1.3,-R,R*1.3,R,R*.1,R);ctx.bezierCurveTo(-R*.8,R,-R*1.6,R*.4,-R*4.2,0);ctx.fill()}ctx.restore()}};
  /* une pièce menée de là où elle est vers (x, y) du jeu */
  const mene=(p,n,x,y,r,s,k,z)=>{const q=p[n];if(!q||k<=0)return;let d=r-(q.r||0);d-=TAU*Math.round(d/TAU);q.x=lp(q.x,x-DX(),k);q.y=lp(q.y,y-DY(),k);q.r=(q.r||0)+d*k;const a=Math.sign(q.sx)||1;q.sx=a*lp(Math.abs(q.sx),s,k);q.sy=lp(q.sy,s,k);q.z=z==null?1:z};
  const dore=(p,n,k)=>{if(k>0)LUEUR.push([n,k])};let LUEUR=[];

  /* ---- anneaux : cueilli au bâton, il tourne, monte et lui cercle la cloche ; elle force, il saute ---- */
  const AN=(M,e,v)=>{const L=lampe(),h=M.h,c=C();
    if(e<h*.36){const k=c1(e,0,h*.36),a=-1.1+k*k*7;return{x:lp(HX+34,L.x+cos(a)*20,c1(k,0,.3)),y:lp(HY-34,L.y+sin(a)*15,c1(k,0,.3)),r:a*1.2,s:lp(.95,1.05,k)}}
    if(v<0){const k=c1(e,h*.36,h),q=Math.pow(k,1.15),b=bz([L.x+18,L.y-12],[LX-150,GY-520],[c[0],c[1]-66],q);return{x:b[0],y:b[1],r:lp(8.4,4*PI,vif(k)),s:lp(1.05,3.1,q),plat:k>.9?1:0,b}}
    if(v<.50){const d=cle(v,[[0,-66],[.05,-6,1],[.12,-14],[.38,-20],[.50,-46]]),w=cle(v,[[0,3.1],[.06,2.72,1],[.38,2.95],[.50,2.5]])+.03*sin(gt*60)*c1(v,.2,.45);return{x:c[0]+(NV.G2?-NV.G2.pen*.28*ME.r:0),y:c[1]+d,r:NV.G2?NV.G2.pen*.7:0,s:w,plat:1,serre:1}}
    return{saut:1,u:v-.50}};
  let ANR='rR1';
  const ringP=(M,e,v,p)=>{ANR=(M.ri||0)%2?'rR2':'rR1';const A=AN(M,e,v),q=p[ANR];if(!q)return;if(!A.saut){delete p[ANR];return}
    const c=C(),u=A.u,k=c1(u,0,.62),b=bz([c[0],c[1]-60],[c[0]+20,c[1]-290],[q.x+DX(),q.y+DY()],k);const R=(q.r||0);const s0=q.sx,s1=q.sy;q.x=b[0]-DX();q.y=b[1]-DY();q.r=lp(0,R-TAU*Math.round(R/TAU)+TAU,k);q.sx=lp(2.5,s0,vif(k));q.sy=lp(1.3,s1,vif(k));q.z=1;dore(p,ANR,1-k)};
  const bande=(x,y,r,s,f,ch)=>{ctx.save();ctx.translate(DX(),DY());DA4().piece1(ctx,'rR1',{x:x-DX(),y:y-DY(),r,sx:s,sy:s*.46+.24});ctx.restore();if(ch>0)glowC(x,y+6,70*s*.8,'255,150,60',.35*ch)};
  function ring(M,e,v){const A=AN(M,e,v);if(A.saut){const c=C(),z=A.u;CK.chasse(c[0],c[1]-62,z,{dir:-PI/2,ev:.8,R:120,n:6,e:10,sd:6});goutte(c[0],c[1]-40,z,20,300,-PI/2,1.6,44);return}
    if(v<0){if(e>M.h*.36){const c=C(),L=lampe(),f=z=>bz([L.x+18,L.y-12],[LX-150,GY-520],[c[0],c[1]-66],z),q=Math.pow(c1(e,M.h*.36,M.h),1.15);fil(f,Math.max(0,q-.42),q,10,.9)}else{const k=c1(e,0,M.h*.36);for(let i=0;i<2;i++)fil(z=>{const a=-1.1+k*k*7-(1-z)*1.8+i*PI;return[lampe().x+cos(a)*(26+5*i),lampe().y+sin(a)*(20+4*i)]},0,1,5,k)}}
    if(!A.plat){glowC(A.x,A.y,54,'255,178,80',.7);NV.cerceau(ctx,A.x,A.y,A.r,{sx:A.s,sy:.8});return}
    bande(A.x,A.y,A.r,A.s,1,v<0?0:1-c1(v,.1,.5));
    if(v>=0){const c=C();choc(c[0]-92,A.y+4,v,{dir:0,f:.8,sd:21});choc(c[0]+92,A.y+4,v,{dir:PI,f:.8,sd:27});goutte(c[0],c[1]+50,v,26,260,PI/2,3.2,51);
      /* elle force : la peau grince contre le fer */const g=c1(v,.2,.48);if(g>0)for(const s of[-1,1])for(let i=0;i<3;i++){const u=(gt*5+i/3)%1;fil(z=>[A.x+s*(84+30*u*z),A.y-4+i*6-16*u*z*z],0,1,3.4*(1-u),g*(1-u))}}}

  /* ---- ancre de lune : il la lui rend sur la tête, puis tire : sa propre ancre l'arrache vers lui ---- */
  const ANC=(M,e,v)=>{const D=DA4(),h=M.h,c=C(),q0=D.dessinLune(3.9).q,pr=(tx,ty,r,s)=>{const q=D.frappe(tx-DX(),ty-DY(),r,s);return[q[0]+DX(),q[1]+DY(),r,s]};
    if(v<0){const k=c1(e,h*.16,h),q=k*k*(1.6-.6*k),a=j([q0[0],q0[1]]),t=bz([a[0]+D.rot(q0[2],0,150*.52)[0],a[1]+D.rot(q0[2],0,150*.52)[1]],[LX-250,GY-545],[c[0]-14,c[1]-56],q),pre=e<h*.16?sin(e*60)*.03:0;return pr(t[0],t[1],lp(q0[2],-.36-TAU,q)+pre,lp(.52,.54,q))}
    const d=cle(v,[[0,-56],[.05,-26,1],[.34,-28],[.46,-46]]);return pr(c[0]-14+(NV.G2?-NV.G2.pen*.7*ME.r*0:0),c[1]+d,-.36-TAU+cle(v,[[0,0],[.1,.05,1],[.24,0],[.40,-.42],[.46,-.5]]),.54)};
  const anchorP=(M,e,v,p)=>{const q=p.ancre;if(!q)return;const k=v<.44?1:1-sm(c1(v,.44,1.05));const A=ANC(M,e,Math.min(v,.44));if(v>.44){const u=c1(v,.44,1.05);A[0]-=90*sin(PI*u);A[1]+=30*sin(PI*u)}mene(p,'ancre',A[0],A[1],A[2],A[3],k,1);dore(p,'ancre',v<0?c1(e,.02,.2):1-c1(v,.05,.5))};
  const oeilA=A=>{const g=DA4().gripPt([A[0]-DX(),A[1]-DY(),A[2],A[3]]);return j(g)};
  function anchor(M,e,v){const L=lampe(),h=M.h,c=C();
    if(v<0){const A=ANC(M,e,v),k=c1(e,h*.16,h);for(let i=0;i<3;i++)fil(z=>{const B=ANC(M,Math.max(h*.16,e-(1-z)*.15),-1);return[B[0]+cos(i*2.1)*24,B[1]+sin(i*2.1)*24]},0,1,8-2*i,k*.8);CK.chasse(HX+60,GY-20,e-h*.14,{dir:-.7,ev:.9,R:110,n:6,e:10,sd:4});CK.bris(HX+66,GY,e-h*.14,{n:10,dir:-1.4,ev:1.6,v:240,r:5,long:1,pal:'bois',sd:7,sol:GY+8})}
    else{choc(c[0]-14,c[1]-58,v,{dir:PI/2,f:1.15,sd:31});goutte(c[0],c[1]+46,v,30,300,PI/2,3.6,55);
      /* la corde de lumière : jetée à l'impact, tendue, elle casse */const g=c1(v,.02,.13),cut=c1(v,.44,.62);if(g>0&&cut<1){const A=oeilA(ANC(M,e,Math.min(v,.44))),te=c1(v,.14,.22),f=(1-te)*46+3*sin(gt*70)*te*(1-cut),b=[lp(L.x,A[0],g),lp(L.y,A[1],g)],q=z=>bz([L.x,L.y],[(L.x+b[0])/2,(L.y+b[1])/2+f],b,z);if(cut<=0)corde(q,1);else{corde(z=>{const a=q(z*.45*(1-cut));return[a[0],a[1]+80*cut*cut*z]},1-cut);corde(z=>{const a=q(1-z*.45*(1-cut));return[a[0],a[1]+80*cut*cut*z]},1-cut)}}
      CK.bris(lp(L.x,c[0],.5),lp(L.y,c[1],.5),v-.44,{n:10,dir:0,ev:6,v:200,r:3.4,long:1,pal:'or',sd:61,trait:1,sol:GY+6})}}

  /* ---- cloche piège : la grande cloche l'attrape, elle ; coup de gong, elle sonne dedans, puis elle s'en arrache ---- */
  const TE=(M,e,v)=>{const h=M.h,c=C(),a=[HX+12,GY-252];if(v<0){const k=c1(e,h*.30,h),q=Math.pow(k,1.5),b=bz(a,[LX-90,GY-560],[c[0],c[1]-44],q);return[b[0],b[1],e<h*.30?.5*osc(e,30,3):-TAU*sm(k),lp(.82,1.95,q)]}
    const t=c1(v,0,.03)*(1-c1(v,.46,.56));return[c[0]+5*sin(gt*58)*t*Math.exp(-v*2.4),c[1]-30+cle(v,[[0,-14],[.04,10,1],[.14,0],[.40,-2],[.50,-20]]),.14*osc(v,24,3),1.95]};
  const trapP=(M,e,v,p)=>{const A=TE(M,e,Math.min(v,.50)),k=v<.50?1:0;if(k)mene(p,'tete',A[0],A[1],A[2],A[3],1,1);else{const q=p.tete;if(q){const u=c1(v,.50,1.10),b=bz([A[0],A[1]],[A[0]+90,A[1]-300],[q.x+DX(),q.y+DY()],u);q.x=b[0]-DX();q.y=b[1]-DY();{const R=(q.r||0);q.r=lp(A[2],R-TAU*Math.round(R/TAU)+TAU,u)}q.sx=lp(1.95,q.sx,vif(u));q.sy=lp(1.95,q.sy,vif(u));q.z=1}}
    dore(p,'tete',v<0?c1(e,0,.15):1-c1(v,.05,.55));for(const n of['epL','epR']){const w=1-c1(e,.05,.4);dore(p,n,w)}};
  function trap(M,e,v){const h=M.h,c=C();
    if(v<0){for(const[x,y]of[[HX-124,GY-126],[HX+12,GY-236],[HX+132,GY-126]])son(x,y,e-.02,.8);}
    else{const y=c[1]+24;CK.chasse(c[0]-70,y,v,{dir:PI-.2,ev:.8,R:130,n:6,e:12,sd:3});CK.chasse(c[0]+70,y,v,{dir:.2,ev:.8,R:130,n:6,e:12,sd:5});choc(c[0],c[1]-84,v,{dir:PI/2,f:.9,sd:35});goutte(c[0],c[1]+60,v,34,280,PI/2,3.6,57);for(let i=0;i<3;i++)son(c[0],c[1]-10,v-.02-i*.14,1.7-.25*i);
      const z=v-.50;CK.chasse(c[0],c[1]-60,z,{dir:-PI/2,ev:.9,R:140,n:7,e:12,sd:9,col:['#1d6f7a','#6fc4bd','#eafff6']});goutte(c[0],c[1]-60,z,30,420,-PI/2,1.5,59)}}

  /* ---- tempête : ses deux cloches d'épaule se referment sur elle comme des cymbales ---- */
  const CY=(M,e,v,i)=>{const h=M.h,c=C(),s=i?1:-1,a=[HX+(i?132:-124)+20,GY-126],t=.10*(1-i),T0=h*(.14+.06*i),T1=h-(i?0:.13),k=c1(e,T0,T1),q=k*k*(1.5-.5*k),out=[c[0]+s*190,c[1]-30],b=k<1?bz(a,i?[LX+30,GY-600]:[LX-300,GY-420],out,sm(c1(q,0,.72))):out,u=v+(i?0:.13);
    let x=b[0],y=b[1];const f=c1(e,lp(T0,T1,.74),T1);x=lp(x,c[0]+s*74,f*f);y=lp(y,c[1]-4,f*f);if(u>0){x=c[0]+s*(74+cle(u,[[0,0],[.07,16,1],[.16,2],[.46,-6]])+2.5*sin(gt*66+i)*c1(v,0,.1)*(1-c1(v,.4,.5)))}
    return[x,y,s*PI/2+(1-c1(k,.2,.9))*(i?-4.2:2.2),lp(.9,1.55,k)]};
  const stormP=(M,e,v,p)=>{['epL','epR'].forEach((n,i)=>{const A=CY(M,e,Math.min(v,.5),i),k=v<.48?1:1-sm(c1(v,.48,.98));if(v>.48)A[0]+=(i?1:-1)*150*sin(PI*c1(v,.48,.98));mene(p,n,A[0],A[1],A[2],A[3],k,1);dore(p,n,v<0?c1(e,0,.12):1-c1(v,.1,.6))})};
  function storm(M,e,v){const h=M.h,c=C();if(v<.02)for(const i of[0,1])if(e>h*.16)fil(z=>{const A=CY(M,Math.max(h*.16,e-(1-z)*.14),-1,i);return[A[0],A[1]]},0,1,10,.75*(1-c1(v,-.03,.02)));
    if(e<h*.5)for(const[x,y]of[[HX-124,GY-126],[HX+132,GY-126]])son(x,y,e-.02,.8);
    choc(c[0]-66,c[1]-4,v+.13,{dir:0,f:.85,sd:41});if(v>=0){choc(c[0]+66,c[1]-4,v,{dir:PI,f:1.05,sd:45});goutte(c[0],c[1]-60,v,24,380,-PI/2,1.2,61);goutte(c[0],c[1]+56,v,22,280,PI/2,2.4,63);for(let i=0;i<3;i++){const z=v-.06-i*.13;son(c[0],c[1]-86-6*i,z,1.0);}}}

  /* ---- faisceaux croisés : les deux projecteurs se retournent contre elle ---- */
  const PO=(i)=>j([i?876:498,132]),SP=(M,e,v,i)=>{const p=PO(i),g=GU(),h=M.h,a0=Math.atan2(-(LX-120-p[0]),GY-p[1]),a1=Math.atan2(-(g[0]-p[0]),g[1]-p[1]);let d=a1-a0;d-=TAU*Math.round(d/TAU);const k=c1(e,h*.38,h*.86),s=1.70158,q=1+(s+1)*Math.pow(k-1,3)+s*Math.pow(k-1,2);return[p[0]+(i?1:-1)*cle(v,[[0,0],[.05,14,1],[.42,12],[.52,-6],[.8,0]]),p[1]-6*c1(v,.44,.5),a0+d*(e<h*.38?0:q)+(e<h*.38?.18*osc(e-h*.3,40,8):0)+(v>0&&v<.44?.02*sin(gt*80+i):0)+(v>.44?(i?-1:1)*.7*osc(v-.44,14,3):0),1.12]};
  const crossP=(M,e,v,p)=>{['epL','epR'].forEach((n,i)=>{const A=SP(M,e,v,i),k=c1(e,0,.12)*(1-sm(c1(v,.62,1.1)));mene(p,n,A[0],A[1],A[2],A[3],k,1);NV.allume&&v<.44&&NV.allume(n,k);dore(p,n,c1(e,.15,.4)*(1-c1(v,.4,.7)))})};
  const bouA=A=>[A[0]-sin(A[2])*28*A[3],A[1]+cos(A[2])*28*A[3]];
  function cross(M,e,v){const L=lampe(),h=M.h,g=GU();
    for(const i of[0,1]){const A=SP(M,e,v,i),B=bouA(A),t0=h*(.06+.06*i),u=c1(e,t0,t0+h*.32),f=z=>bz([L.x,L.y],i?[LX-60,GY-600]:[LX-330,GY-330],B,z);if(u>0&&u<1)fil(f,Math.max(0,u-.45),u,10,1);const w=e-t0-h*.32;if(w>0)CK.chasse(B[0],B[1],w,{dir:i?PI*.6:PI*.75,ev:.8,R:70,n:5,e:8,sd:3+i});
      const ch=c1(e,h*.5,h)*(1-c1(v,.42,.46));if(ch>0)glowC(B[0],B[1],30+34*ch,'255,196,96',.95*ch);
      if(v>=0&&v<.46){const d=vif(c1(v,-.05,.02)),al=1-c1(v,.40,.46),b=[lp(B[0],g[0],d),lp(B[1],g[1]+(i?6:-6),d)];rai(B,b,17+2*sin(gt*50+i),12,al,7)}
      const z=v-.44;if(z>0)verre(B,z,71+i*9,i?-.6:PI+.6)}
    if(v>=0){const al=c1(v,.02,.08)*(1-c1(v,.42,.52));glowC(g[0],g[1],74+8*sin(gt*44),'255,190,96',.95*al);glowC(g[0],g[1],36,'255,244,208',al);for(let i=0;i<4;i++)CK.chasse(g[0],g[1],v-.02-i*.10,{dir:(i%2?-1:1)*1.45-(i>1?.3:0),ev:.75,R:120,n:5,e:9,sd:13+i,d:.26});goutte(g[0],g[1]+30,v,26,330,-PI/2,2.8,47)
      if(M.sp==='cross'&&S.threats.some(q=>q.k==='bolt')&&v<.4)NV.foudre(ctx,[L.x,L.y],g,{or:1,w:6*(1-c1(v,.2,.4)),al:1-c1(v,.2,.4),seed:Math.floor(gt*20)%9})}}

  /* ---- recomposition : il referme la tour sur elle, trop fort ; la lumière coincée dedans fait tout sauter ---- */
  const recompP=(M,e,v,p)=>{const h=M.h,D=DA4(),k=v<0?Math.pow(c1(e,h*.20,h*.70),2.2):1-c1(v,0,.02);D.recompPose(p,k);const c=C(),tr=c1(e,h*.72,h)*(v<0?1:0);let i=0;for(const n in p){if(/^(t0|t1|t2|poing|harpon|piedL|piedR|rL0|rL1|rL2|rR0)$/.test(n))continue;const q=p[n],hh=H(i++,5);if(tr>0){q.x+=sin(gt*70+i)*3*tr;q.r=(q.r||0)+.03*tr*sin(gt*60+i*2)}
      if(k<1&&v<0&&e>h*.2)dore(p,n,k*.7);
      if(v>=0){const dx=q.x-ME.x,dy=q.y-ME.y+6,l=Math.hypot(dx,dy)||1,u=v-.02*hh,am=cle(u,[[0,-60],[.02,-40],[.20,95+50*hh,1],[.46,70+30*hh],[1.15,0]]);q.x+=dx/l*am;q.y+=dy/l*am*.7+40*sin(PI*c1(u,.3,1.1))*(hh-.2);q.r=(q.r||0)+(hh>.5?1:-1)*TAU*vif(c1(u,0,1.1));dore(p,n,1-c1(v,.05,.4))}}};
  function recomp(M,e,v){const L=lampe(),h=M.h,c=C();
    if(v<0){for(let i=0;i<5;i++){const a=-2.6+i*1.25,b=[c[0]+cos(a)*190,c[1]+sin(a)*110],u=c1(e,i*.012,h*.42+i*.012),f=z=>bz([L.x,L.y],[lp(L.x,b[0],.4),Math.min(L.y,b[1])-120+i*50],b,z);if(u<1)fil(f,Math.max(0,u-.4),u,7,1)}
      const z=e-h*.70;if(z>0){CK.chasse(c[0]-60,c[1],z,{dir:PI,ev:1.1,R:90,n:6,e:9,sd:3});CK.chasse(c[0]+60,c[1],z,{dir:0,ev:1.1,R:90,n:6,e:9,sd:5});CK.bris(c[0],c[1],z,{n:14,dir:-PI/2,ev:5,v:240,r:4,long:1,pal:'or',sd:7,lx:120,ly:120,trait:1,sol:GY+6});
        /* la lumière cherche les joints */const g=c1(e,h*.74,h);for(const[a,l,w,x,y,t]of[[-2.72,120,.20,-46,-22,0],[-.62,150,.15,40,-40,.25],[.42,96,.26,52,18,.45],[2.35,132,.17,-38,34,.6]]){const k=c1(g,t,t+.4);cone([c[0]+x,c[1]+y],a+.04*sin(gt*30+a*9),l*(.4+.6*k),5,w,k)}glowC(c[0],c[1],60+70*g,'255,190,96',g)}}
    else{glowC(c[0],c[1],190,'255,196,104',.95*(1-c1(v,.04,.5)));for(let i=0;i<5;i++)CK.chasse(c[0]+cos(i*1.256)*36,c[1]+sin(i*1.256)*30,v,{dir:i*1.256+.3,ev:.55,R:230,n:4,e:15,sd:81+i,d:.36});CK.bris(c[0],c[1],v,{n:30,dir:-PI/2,ev:5.6,v:560,r:6.5,pal:'rouille',pal2:'or',sd:83,lx:250,ly:190,sol:GY+6});CK.bris(c[0],c[1],v,{n:12,dir:-PI/2,ev:5.6,v:600,r:4,long:1,pal:'or',sd:87,lx:190,ly:150,trait:1,sol:GY+6});goutte(c[0],c[1]+40,v-.05,26,320,PI/2,4,65)}}

  /* ---- éclatement : la lanterne avale le souffle, le rend d'un seul côté ; elle se retourne comme un parapluie ---- */
  const VENT=v=>c1(v,-.03,.06)*(1-c1(v,.42,.62));
  const shardP=(M,e,v,p)=>{let i=0;for(const n in p){if(/^(t0|t1|t2|poing|harpon|piedL|piedR|rL0|rL1|rL2|rR0)$/.test(n))continue;const hh=H(i++,7),q=p[n],pr=(q.x-ME.x)/260,u=v-.05*(pr+1)*.6,k=cle(u,[[-.04,0],[.10,1,1],[.34,.85],[.50,.9],[.80,-.22],[1.1,0]]);q.x+=k*(46+46*hh)+4*sin(gt*38+i*2)*VENT(v);q.y+=k*(-16+30*(hh-.5))+4*sin(gt*31+i)*VENT(v);q.r=(q.r||0)+k*(.35+.5*hh)+.08*sin(gt*27+i)*VENT(v)}};
  function shard(M,e,v){const L=lampe(),h=M.h,c=C();
    if(e<h*.62){const g=c1(e,0,h*.55);for(let i=0;i<12;i++){const t0=H(i,1)*.30,u=c1(e,t0*h,h*(t0+.32));if(u<=0||u>=1)continue;const a=H(i,2)*TAU,R=150+90*H(i,3),f=z=>{const r=R*(1-z),b=a+z*2.6;return[L.x+cos(b)*r,L.y+sin(b)*r*.72]},q=sm(u);fil(f,Math.max(0,q-.34),q,8,1,i%2?MER3:OR3)}glowC(L.x,L.y,30+60*g,'255,196,96',.9*g)}
    /* le souffle : des lames d'air et d'eau en travers de l'écran, de plus en plus ouvertes */
    for(let i=0;i<34;i++){const t0=h*.60+i*.023,T=.26+.12*H(i,4),u=(e-t0)/T;if(u<=0||u>=1.35)continue;const s=(H(i,5)*2-1),y0=L.y+s*20,y1=c[1]+20+s*150,X=LX+330,f=z=>[lp(L.x+10,X,z),lp(y0,y1,z*(1.32-.32*z))+sin(z*5+i*1.7)*9*z],b=Math.min(1,u),a=Math.max(0,u-.55);if(b>a)fil(f,a,b,4+9*H(i,6)*H(i,8),.92*(1-c1(v,.40,.60)),i%3?OR3:MER3)}
    CK.chasse(L.x+14,L.y,e-h*.60,{dir:-.15,ev:.8,R:120,n:7,e:12,sd:5});
    if(v>=0){choc(c[0]-62,c[1]-6,v,{dir:0,f:1,sd:91,pal:'verre',sec:1});for(let i=0;i<3;i++)goutte(c[0]+20,c[1]+30,v-i*.12,20,520,-.1,.9,67+i);CK.bris(c[0]-30,c[1],v,{n:14,dir:-.25,ev:.7,v:620,r:6,pal:'verre',pal2:'or',sd:95,lx:60,ly:100,sol:GY+6});goutte(c[0]-20,c[1]+10,v-.60,16,220,-PI/2,2,73)}}

  /* ---- Gouffre (rage) : il lui rend la grosse cloche, elle l'avale ; elle sonne dedans, trois coups, et ressort ---- */
  const gulfM=(M,e,v)=>({ouv:sm(c1(e,M.h*.44,M.h*.62))*(1-c1(e,M.h*.78,M.h*.81)),dans:c1(e,M.h*.79,M.h*.82)*(1-c1(v,.56,.6))});
  const BE=(M,e,v)=>{const h=M.h,L=lampe(),g=GU();if(e<h*.42){const k=c1(e,0,h*.42),a=-.6-k*k*3.2*PI,R=lp(66,82,k);return[L.x+cos(a)*R,L.y-44+sin(a)*R*.55,lp(2.2,2.5,k),a*1.0+1.6]}const k=c1(e,h*.42,h*.79),q=k*k*(1.4-.4*k),a=-.6-3.2*PI,b=bz([L.x+cos(a)*82,L.y-44+sin(a)*45],[LX-210,GY-520],g,q);return[b[0],b[1],lp(2.5,1.7,q)*(1-.35*c1(k,.85,1)),lp(a+1.6,a+1.6+2.5*PI,k)]};
  function gulf(M,e,v,av){const h=M.h,L=lampe(),c=C(),g=GU(),Z=gulfM(M,e,v);
    if(av){/* derrière elle : la cloche recrachée retombe à la mer */const u=v-.56;if(u>.30&&u<1.1){const x=g[0]+150*u,y=g[1]-560*u+1150*u*u*.62;if(y<GY-30)NV.bronze(ctx,x,y,1.7,u*9,1,0);}return}
    if(v<0){const u=c1(e,0,h*.42);if(e<h*.42){glowC(L.x,L.y,60+40*u,'255,196,96',.8*u);for(let i=0;i<2;i++)fil(z=>{const B=BE(M,Math.max(0,e-(1-z)*.20),-1);return[B[0]+i*7,B[1]+i*6]},0,1,13-6*i,.35+.6*u)}}
    if(Z.ouv>0){ctx.save();ctx.translate(DX(),DY());DA4().gueule(ctx,rt,(34+66*Z.ouv),Math.min(1,Z.ouv*4));ctx.restore()}
    if(e<h*.80){const B=BE(M,e,v);if(e>h*.42)fil(z=>{const Q=BE(M,Math.max(h*.42,e-(1-z)*.17),-1);return[Q[0],Q[1]]},0,1,20,.8);glowC(B[0],B[1],34*B[2],'255,186,84',.55);NV.bronze(ctx,B[0],B[1],B[2],B[3],1,0)}
    if(e>h*.79&&v<0){const z=e-h*.79;CK.chasse(g[0]-10,g[1],z,{dir:PI,ev:.8,R:100,n:6,e:10,sd:4});goutte(g[0],g[1]+20,z,14,240,PI,1.6,75)}
    if(Z.dans>0){/* la cloche brille à travers le manteau, pendue dans son ventre */const w=v>=0?sin(v*2*PI/.18)*Math.exp(-v*2.2):0,x=c[0]+15*w,y=c[1]+2,al=Z.dans*(v<0?lp(.35,.75,c1(e,h*.82,h)):.95);glowC(x,y,78+26*Math.abs(w),'255,178,80',al);ctx.save();ctx.globalAlpha*=.62*al;NV.bronze(ctx,x,y,1.55,.7*w,1,0);ctx.restore();glowC(x,y+8,34,'255,240,196',.7*al)}
    if(v>=0){for(let i=0;i<3;i++){const z=v-i*.18,f=[1,.8,.65][i];if(z<0)continue;CK.chasse(g[0]-12,g[1],z,{dir:PI,ev:.9,R:190*f,n:8,e:16*f,sd:21+i,d:.34});son(c[0],c[1]-10,z,2.0*f);goutte(g[0]-30,g[1],z,Math.round(18*f),430*f,PI-.2,1.5,31+i*7);goutte(c[0],c[1]+56,z,18,300,PI/2,3.6,77+i)}
      const u=v-.56;if(u>0){CK.chasse(g[0],g[1]-40,u,{dir:-PI/2+.2,ev:.6,R:150,n:6,e:13,sd:35});goutte(g[0],g[1]-40,u,24,460,-PI/2+.2,1,83);if(u<=.30){const x=g[0]+150*u,y=g[1]-560*u+713*u*u;NV.bronze(ctx,x,y,1.7,u*9,1,0)}}}}

  /* ---- roue (rage) : il l'arrête, elle patine, se dore et repart ; elle grimpe la tour et la scie ---- */
  const RO=(M,e,v)=>{const h=M.h,c=C(),x0=HX+30-170,y0=GY-100;if(e<h*.40){const k=c1(e,0,h*.40);return{x:x0-22*vif(c1(k,0,.4))+6*sin(gt*50)*k,y:y0+3*Math.abs(sin(gt*44))*k,r:95,a:-cle(e,[[0,0],[h*.14,1.2,1],[h*.2,1.3]])+30*Math.pow(k,3)*.6,or:c1(k,.25,.8)}}
    const k=c1(e,h*.40,h),q=Math.pow(k,2.1),X1=LX-238,Y=c[1]+4,X2=c[0]-104;let x,y;const kp=.80;if(q<kp){const z=q/kp;x=lp(x0-22,X1,z);y=y0+8*z}else{const z=(q-kp)/(1-kp),b=bz([X1,y0+8],[LX-170,y0-10],[X2,Y],z);x=b[0];y=b[1]}
    if(v>=0){x=X2+cle(v,[[0,0],[.06,20,1],[.5,34]])+2.4*sin(gt*74);y=Y+2*sin(gt*61)}return{x,y,r:lp(95,72,c1(q,.6,1)),a:18+34*q+(v>0?v*26:0),or:1}};
  function wheel(M,e,v,av){const h=M.h,R=RO(M,e,v),c=C();if((R.x<HX+128)!==!!av)return;
    if(v<.50){const pat=c1(e,h*.18,h*.42)*(1-c1(e,h*.42,h*.62));if(pat>0){for(let i=0;i<3;i++)CK.bris(R.x-10,GY+2,(e-h*.18+i*.06)%.18,{n:5,dir:PI+.5,ev:.9,v:330*pat,r:4,long:1,pal:'or',sd:11+i+Math.floor((e+i*.06)/.18)*5,trait:1,sol:GY+8});CK.chasse(R.x-20,GY-4,(e-h*.18)%.2,{dir:PI+.25,ev:.5,R:120*pat,n:5,e:10,sd:7,d:.2})}
      const roule=c1(e,h*.42,h*.6)*(v<0?1:0);if(roule>0){CK.flaque(R.x,150,.7*roule);for(let i=0;i<4;i++)fil(z=>{const Q=RO(M,Math.max(h*.41,e-(1-z)*.20),-1);return[Q.x-Q.r*.5,Math.min(GY+4,Q.y+Q.r*(.96-.45*i))]},0,1,9-1.5*i,.75*roule)}
      ctx.save();if(R.or<1)NV.roue(ctx,R.x,R.y,R.r,1,R.a,false,1,1);if(R.or>0)NV.roue(ctx,R.x,R.y,R.r,1,R.a,true,R.or,1);ctx.restore()}
    if(v>=0){/* le point de sciage : gerbe tangente continue */const x=R.x+R.r*.82,y=R.y-10,al=1-c1(v,.46,.54);goutte(x,y+20,v,34,430,-PI/2+.5,1.5,53);goutte(c[0],c[1]+50,v,30,320,PI/2,3.4,85);CK.chasse(x,y,v,{dir:PI,ev:1.2,R:150,n:7,e:12,sd:51,d:.28});
      if(v<.54){glowC(x,y,58+10*sin(gt*50),'255,206,120',.95*al);for(let i=0;i<20;i++){const q0=v*5.2+i/20,z=q0%1,n=Math.floor(q0),a=-PI/2-.75+1.0*H(i,n),l=330*(.45+.7*H(i,n+9));fil(q=>{const w=z*(.62+.38*q)+.05*q;return[x+cos(a)*l*w,y-6+sin(a)*l*w+130*w*w]},0,1,3.6*(1-z)+1.2,(1-z*z*z)*al)}CK.bris(x,y,v%.24,{n:9,dir:-PI/2-.3,ev:1.2,v:520,r:3.4,long:1,pal:'or',sd:53+Math.floor(v/.24)*4,trait:1,sol:GY+6})}
      const u=v-.50;if(u>0){glowC(R.x,R.y,150,'255,200,110',.9*(1-c1(u,0,.35)));CK.chasse(R.x,R.y,u,{dir:PI,ev:1.4,R:200,n:9,e:15,sd:57,d:.36});CK.bris(R.x,R.y,u,{n:14,dir:-PI/2,ev:5,v:420,r:4,long:1,pal:'or',sd:59,lx:70,ly:70,trait:1,sol:GY+6});for(let i=0;i<8;i++){const a=i*TAU/8+.35,V=300+140*H(i,3),vx=cos(a)*V-60,vy=sin(a)*V*.8-190,x=R.x+cos(a)*R.r+vx*u,y=R.y+sin(a)*R.r+vy*u+520*u*u;if(y>GY-6){const tt=(-(vy)+Math.sqrt(Math.max(0,vy*vy+4*520*(GY-6-R.y-sin(a)*R.r))))/1040,w=(u-tt)/.45;if(w<1)CK.eclab(R.x+cos(a)*R.r+vx*tt,GY+4,Math.max(0,w),34,CK.PAL.verre);continue}NV.bronze(ctx,x,y,.86,a+u*(i%2?9:-8),1-c1(u,1.1,1.3),0)}}}}

  const D={ring,anchor,trap,storm,cross,recomp,shard,gulf,wheel},PIE={ring:ringP,anchor:anchorP,trap:trapP,storm:stormP,cross:crossP,recomp:recompP,shard:shardP};
  /* ---- le corps, contre par contre : clés [temps depuis l'impact, valeur, 1 = départ sec] ---- */
  const CO={ring:{dy:[[0,0],[.06,20,1],[.22,8],[.46,16],[.55,-20,1],[.85,5],[1.1,0]],et:[[0,0],[.06,-.20,1],[.20,.12],[.46,.20],[.55,.26,1],[.78,-.10],[1.1,0]],ev:[[0,0],[.08,.34,1],[.44,.42],[.55,-.22,1],[.8,.12],[1.1,0]],gr:[[0,0],[.06,-.10,1],[.44,-.04],[.54,.10,1],[.9,0]],pen:[[0,0],[.1,.06,1],[.25,-.08],[.40,.08],[.55,0]],clos:[[0,0],[.05,.8,1],[.45,.6],[.55,0]],o:[[.45,0],[.55,.4,1],[.9,0]]},
    anchor:{dy:[[0,0],[.05,36,1],[.20,14],[.40,20],[.56,-14],[.85,4],[1.1,0]],et:[[0,0],[.05,-.26,1],[.18,.04],[.40,.10],[.56,.12],[.8,-.05],[1.1,0]],ev:[[0,0],[.07,.44,1],[.22,.05],[.42,.24],[.6,-.12],[1,0]],pen:[[0,0],[.06,.05,1],[.17,.02],[.38,-.42],[.44,-.44],[.58,.22,1],[.82,-.07],[1.1,0]],dx:[[.13,0],[.38,-52],[.44,-56],[.62,26,1],[.88,-8],[1.15,0]],rot:[[.13,0],[.40,-.16],[.60,.10,1],[.95,0]],clos:[[0,0],[.04,.8,1],[.25,.2],[.6,0]],o:[[.14,0],[.4,.3],[.7,0]]},
    trap:{gr:[[-.02,0],[.04,-.30,1],[.46,-.28],[.56,.20,1],[.74,-.06],[1,0]],dy:[[0,0],[.05,26,1],[.16,12],[.46,16],[.56,-26,1],[.82,6],[1.1,0]],et:[[0,0],[.05,-.18,1],[.2,.04],[.46,-.10],[.56,.28,1],[.8,-.09],[1.1,0]],ev:[[0,0],[.07,.40,1],[.3,.12],[.46,.22],[.57,-.2,1],[.8,.14],[1.1,0]],clos:[[0,0],[.04,.8,1],[.46,.8],[.54,0]],rot:[[0,0],[1,0]]},
    storm:{dx:[[-.13,0],[-.07,22,1],[0,18],[.05,-4,1],[.2,0]],et:[[-.13,0],[-.08,.08,1],[0,.05],[.04,.30,1],[.40,.24],[.50,-.16,1],[.75,.06],[1.05,0]],ev:[[-.13,0],[0,.1],[.05,-.34,1],[.40,-.28],[.50,.44,1],[.8,-.08],[1.05,0]],dy:[[0,0],[.05,-12,1],[.40,-6],[.50,16,1],[.8,-4],[1.05,0]],pen:[[-.13,0],[-.07,.16,1],[.02,.08],[.07,-.05,1],[.2,0]],clos:[[-.13,0],[-.09,.5,1],[.03,.8,1],[.4,.7],[.5,0]],o:[[.4,0],[.5,.4,1],[.9,0]]},
    cross:{et:[[-.12,0],[-.02,-.08],[.06,.16,1],[.42,.12],[.54,-.18,1],[.8,.06],[1.1,0]],ev:[[-.12,0],[-.02,-.14],[.07,.30,1],[.42,.20],[.54,-.16],[.8,.08],[1.1,0]],dy:[[-.12,0],[0,8],[.07,-16,1],[.42,-10],[.56,22],[.85,-4],[1.1,0]],pen:[[0,0],[.08,-.12,1],[.2,.12],[.32,-.12],[.44,.08],[.6,-.05],[.9,0]],o:[[0,0],[.05,.4,1],[.4,.4],[.55,-.3],[1,0]],clos:[[.44,0],[.54,.8],[.8,.5],[1.1,0]]},
    recomp:{gr:[[-.18,0],[-.13,-.18,1],[0,-.24],[.05,.26,1],[.3,.06],[.6,0]],et:[[-.18,0],[-.12,.10,1],[0,-.06],[.06,-.20,1],[.2,.18],[.4,-.10],[.65,.05],[.95,0]],ev:[[-.18,0],[-.12,-.24,1],[0,-.28],[.06,.60,1],[.24,.10],[.42,.26],[.7,-.06],[1,0]],dy:[[-.18,0],[0,8],[.08,-30,1],[.36,20],[.62,-6],[.95,0]],pen:[[0,0],[.10,.22,1],[.30,-.20],[.52,.14],[.74,-.08],[1,0]],rot:[[0,0],[.10,.10,1],[.32,-.12],[.56,.06],[.95,0]],clos:[[-.18,0],[-.13,.8,1],[-.01,.8],[.04,0]],o:[[0,0],[.05,.5,1],[.5,.3],[1,0]]},
    shard:{pen:[[-.04,0],[.08,.40,1],[.26,.32],[.44,.40],[.64,-.24,1],[.86,.08],[1.1,0]],dx:[[-.04,0],[.09,54,1],[.28,44],[.44,58],[.66,-26,1],[.9,7],[1.15,0]],ev:[[-.04,0],[.10,.66,1],[.30,.54],[.44,.70],[.60,-.28,1],[.8,.16],[1.1,0]],et:[[-.04,0],[.08,-.12,1],[.30,-.22],[.44,-.26],[.60,.20,1],[.82,-.06],[1.1,0]],dy:[[-.04,0],[.1,-14,1],[.44,-22],[.62,16,1],[.9,0]],rot:[[-.04,0],[.1,.12,1],[.44,.16],[.64,-.10,1],[.95,0]],o:[[0,0],[.1,.35,1],[.45,.35],[.6,-.2],[1,0]],clos:[[.5,0],[.62,.8,1],[.9,.3],[1.1,0]]},
    gulf:{gr:[[-.75,0],[-.58,.34],[-.30,.40],[-.26,-.06,1],[-.12,.10],[-.03,-.04],[.03,.42,1],[.16,.06],[.21,.36,1],[.34,.06],[.39,.32,1],[.52,-.10],[.60,.16,1],[.85,0]],et:[[-.30,0],[-.25,-.16,1],[-.10,.08],[0,-.04],[.04,-.14,1],[.17,.10],[.22,-.12,1],[.35,.09],[.40,-.10,1],[.52,-.22],[.61,.30,1],[.85,-.08],[1.1,0]],ev:[[-.7,0],[-.35,.2],[-.26,-.26,1],[0,-.1],[.04,.48,1],[.17,-.05],[.22,.42,1],[.35,-.05],[.40,.36,1],[.53,-.16],[.62,.30,1],[.9,0]],dx:[[-.7,0],[-.34,-20],[-.24,22,1],[-.05,4],[.04,-10,1],[.17,8],[.22,-8,1],[.35,6],[.40,-6,1],[.6,0]],pen:[[-.7,0],[-.34,-.12],[-.24,.20,1],[-.05,.02],[.05,-.12,1],[.17,.10],[.23,-.10,1],[.36,.08],[.41,-.08,1],[.6,.05],[.9,0]],dy:[[-.30,0],[-.24,8,1],[-.02,2],[.04,-8,1],[.17,5],[.22,-7,1],[.35,4],[.40,-6,1],[.54,16],[.62,-22,1],[.95,0]],clos:[[-.27,0],[-.25,.8,1],[-.02,.8],[.02,0],[.12,.5],[.18,0],[.30,.5],[.36,0],[.48,.8],[.56,0]],o:[[-.02,0],[.02,.5,1],[.5,.4],[.9,0]]},
    wheel:{dx:[[-.35,0],[-.05,12],[.07,46,1],[.48,56],[.60,30],[.95,0]],pen:[[-.35,0],[-.05,-.10],[.07,.26,1],[.48,.36],[.62,.40,1],[.86,-.10],[1.15,0]],et:[[-.05,0],[.06,-.12,1],[.48,.08],[.60,.16,1],[.85,-.05],[1.1,0]],ev:[[-.05,0],[.07,.40,1],[.30,.24],[.48,.40],[.62,.10],[1,0]],dy:[[0,0],[.06,-10,1],[.48,-16],[.60,-24,1],[.9,8],[1.15,0]],rot:[[0,0],[.07,.10,1],[.48,.16],[.62,.18,1],[.95,0]],o:[[0,0],[.05,.4,1],[.5,.4],[.9,0]],clos:[[.5,0],[.6,.8,1],[.9,.2],[1.1,0]]}};
  /* tremblement : [début, fin, px] */
  const TR={ring:[.18,.50,2.4],anchor:[.16,.44,2],trap:[0,.48,3.4],storm:[.03,.47,3.6],cross:[.02,.44,3.2],recomp:[-.15,0,2.4],shard:[.03,.44,3.4],gulf:[-.20,0,2.6],wheel:[.02,.5,4]};
  const corps=(P,t)=>{const M=ici();if(!M)return;const u=t-M.t-M.h,T=CO[sort(M)],r=TR[sort(M)];for(const n in T)P[n]=(P[n]||0)+cle(u,T[n]);if(u>r[0]&&u<r[1]){P.dx+=r[2]*sin(t*83);P.pen+=r[2]*.006*sin(t*71)}};
  const pose_=f=>{ctx.save();ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;f();ctx.restore()};
  const local=(c,f)=>{const m=ctx;ctx=c;ctx.save();ctx.translate(-DX(),-DY());ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';try{f()}finally{ctx.restore();ctx=m}};
  const med=m=>{ME.x=m.x;ME.y=m.y;ME.r=m.r};
  const pieces=p=>{LUEUR=[];const M=ici();if(!M)return;const e=gt-M.t,f=PIE[sort(M)];if(f)f(M,e,e-M.h,p);for(const l of LUEUR){const q=p[l[0]];l[2]=q?[q.x,q.y]:null}};
  /* derrière elle : l'or autour des pièces rendues, la cloche recrachée */
  const fond=c=>{const M=ici();if(!M)return;const e=gt-M.t;local(c,()=>{for(const[n,k,q]of LUEUR)if(q)glowC(q[0]+DX(),q[1]+DY(),64,'255,178,80',.55*k);if(sort(M)==='gulf')gulf(M,e,e-M.h,true);if(sort(M)==='trap'&&e<M.h){const h=M.h;if(e>h*.3)fil(z=>{const A=TE(M,Math.max(h*.3,e-(1-z)*.16),-1);return[A[0],A[1]]},0,1,20,.8)}})};
  const contre=av=>{const M=ici();if(!M)return;const s=sort(M),e=gt-M.t;if(s==='wheel')pose_(()=>wheel(M,e,e-M.h,av));else if(!av)pose_(()=>D[s](M,e,e-M.h))};
  /* ce que le jeu dessinait encore du sort, repris par le contre */
  const tient=(s,h)=>{const M=ici();return!!M&&sort(M)===s&&(s!=='ring'||h===S.threats.filter(q=>q.k==='ring').pop())};
  /* ---- le bras du Veilleur ---- */
  const LANCE={a:[[0,-1.42],[.30,-2.1],[.40,-2.3],[.56,-.72,1],[1.1,-.85],[2.3,-1.42]],l:[[0,0],[.34,-.15],[.56,.16,1],[1.1,.08],[2.3,0]]};
  const BR={ring:{a:[[0,-1.42],[.10,-.7],[.24,-2.0],[.36,-2.55],[.52,-.75,1],[1.1,-.95],[2.3,-1.42]],l:[[0,0],[.12,.08],[.34,-.16],[.52,.15,1],[1.1,.06],[2.3,0]]},
    anchor:{a:[[0,-1.42],[.10,-.55],[.17,-.5],[.42,-1.9,1],[.9,-1.35],[1.12,-.62],[1.26,-.70],[1.70,-2.25],[1.84,-2.2],[2.3,-1.42]],l:[[0,0],[.12,.12],[.42,-.10,1],[1.0,.06],[1.22,.10],[1.70,-.25],[1.82,-.24],[2.3,0]]},
    trap:{a:[[0,-1.42],[.06,-1.6],[.12,-1.32,1],[.30,-2.2],[.52,-.9,1],[1.2,-1.1],[2.3,-1.42]],l:[[0,0],[.06,-.08],[.12,.08,1],[.30,-.12],[.52,.14,1],[1.3,.05],[2.3,0]]},storm:LANCE,
    cross:{a:[[0,-1.42],[.12,-.75,1],[.30,-1.3],[.80,-2.0],[1.0,-1.0,1],[1.7,-1.0],[2.3,-1.42]],l:[[0,0],[.12,.10,1],[.5,-.04],[.85,-.12],[1.0,.10,1],[1.7,.08],[2.3,0]]},
    recomp:{a:[[0,-1.42],[.10,-2.0],[.24,-.8,1],[.66,-1.0],[.94,-1.9],[1.02,-.8,1],[2.3,-1.42]],l:[[0,0],[.10,-.08],[.24,.10,1],[.90,-.10],[1.02,.13,1],[1.4,.06],[2.3,0]]},
    shard:{a:[[0,-1.42],[.35,-2.1],[.55,-2.35],[.66,-.62,1],[1.75,-.66],[2.3,-1.42]],l:[[0,0],[.35,-.12],[.55,-.18],[.68,.18,1],[1.7,.17],[2.3,0]]},
    gulf:{a:[[0,-1.42],[.12,-.8],[.26,-2.1],[.38,-2.7],[.47,-.72,1],[.8,-1.0],[1.1,-1.42]],l:[[0,0],[.12,.08],[.36,-.2],[.47,.18,1],[.8,.06],[1.1,0]]},
    wheel:{a:[[0,-1.42],[.10,-1.75,1],[.34,-2.35],[.44,-.70,1],[.95,-.78],[1.5,-.9],[1.76,-1.42]],l:[[0,0],[.10,-.10,1],[.34,-.18],[.44,.18,1],[1,.14],[1.76,0]]}};
  const bras=(c,e,h)=>{const M=ici(),B=BR[M?sort(M):'shard'],u=e/h;return{staffA:cle(u,B.a),lean:cle(u,B.l),jet:cntJet(B)==null?null:B.jet*h}};
  const joue=()=>S.phase===3&&S.form===2&&!S.cine;
  return{joue,contre,fond,bras,med,pieces,corps,ici,tient}})();
