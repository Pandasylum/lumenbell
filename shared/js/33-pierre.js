/* ---------- LB.pierre : la pierre de taille commune (phare du Chapitre II, puis pont du Chapitre I) ---------- */
{const cl=v=>v<0?0:v>1?1:v,poly=LB.da.poly,line=(c,p,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();for(let i=0;i<p.length;i++)i?c.lineTo(p[i][0],p[i][1]):c.moveTo(p[i][0],p[i][1]);c.stroke()},
 hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,k)=>{const x=hx(a),y=hx(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*k).toString(16).padStart(2,'0')).join('')},
 ton=(pal,k)=>k<.5?mix(pal[0],pal[1],k*2):mix(pal[1],pal[2],k*2-1);
/* une pierre : F(u, v) sa face, u en travers, v vers le haut ; l, h sa taille vraie , k son ton, q son tirage, g le côté du jour, o = {pal : [ombre, moyen, clair] en #rrggbb, lis : la lumière, nuit : le noir des creux, fele : la part des pierres fêlées, .2 d'ordinaire, trous : leur nombre, 1 d'ordinaire ; donné, ils se peignent en deux tracés (pierres bâties en jouant)}. Bords usés, quatre chanfreins (le haut et le côté du jour clairs, le bas et l'autre côté à l'ombre), méplats, trous, fêlure */
LB.pierre=(c,F,l,h,k,q,g,o)=>{const {pal,lis}=o,N=o.nuit||'8,4,18',lit=v=>'rgba('+lis+','+v+')',nuit=a=>'rgba('+N+','+a+')';const j=()=>.35+q()*.75,L=[],nx=Math.max(2,Math.round(l/6)),ny=2,J=[0,1,2,3].map(()=>q()<.2?1.8+1.6*q():.7),p=(u,v)=>F(u,v);
    for(let i=0;i<=nx;i++)L.push([i/nx,(i===0?J[0]:i===nx?J[1]:j())/h]);for(let i=1;i<ny;i++)L.push([1-j()/l,i/ny]);for(let i=nx;i>=0;i--)L.push([i/nx,1-(i===0?J[2]:i===nx?J[3]:j())/h]);for(let i=1;i<ny;i++)L.push([j()/l,1-i/ny]);
    for(const e of L){if(e[0]<=0)e[0]=j()/l;if(e[0]>=1)e[0]=1-j()/l}const O=L.map(e=>p(e[0],e[1])),bu=1.7/l,bv=1.8/h,n=4,rang=(v,a,b)=>{const R=[];for(let i=0;i<=n;i++)R.push(p(a+(b-a)*i/n,v));return R};
    poly(c,O,ton(pal,cl(k)));const pa=new Path2D();O.forEach((e,i)=>i?pa.lineTo(...e):pa.moveTo(...e));pa.closePath();c.save();c.clip(pa);
    poly(c,[...rang(0,0,1),...rang(bv*1.25,bu,1-bu).reverse()],ton(pal,cl(k*.5)));poly(c,[...rang(1,0,1),...rang(1-bv,bu,1-bu).reverse()],ton(pal,cl(k*1.2+.13)));
    const cote=(a,b,t)=>poly(c,[p(a,0),p(b,bv),p(b,1-bv),p(a,1)],ton(pal,cl(t)));cote(g>0?1:0,g>0?1-bu:bu,k*1.18+.09);cote(g>0?0:1,g>0?bu:1-bu,k*.58);
    /* méplats du ciseau */for(let i=0;i<3;i++){const u=.1+.7*q(),v=.15+.5*q(),w=.12+.25*q(),z=.18+.28*q();poly(c,[p(u,v),p(u+w,v+z*.2),p(u+w*.8,v+z),p(u+w*.1,v+z*.8)],ton(pal,cl(k+(q()<.5?.07:-.07))))}
    const TR=o.trous==null?null:[new Path2D(),new Path2D()];for(let i=0;i<l*h/38*(o.trous==null?1:o.trous);i++){const e=p(q(),q());const s=q()<.65,w=.6+.8*q(),z=.6+.6*q();if(TR)(s?TR[0]:TR[1]).rect(e[0],e[1],w,z);else{c.fillStyle=s?nuit(.4):lit(.12+.3*k);c.fillRect(e[0],e[1],w,z)}}if(TR){c.fillStyle=nuit(.4);c.fill(TR[0]);c.fillStyle=lit(.12+.3*k);c.fill(TR[1])}
    if(q()<(o.fele==null?.2:o.fele)){const u=.2+.6*q(),M=[p(u,1),p(u+.05-.1*q(),.68),p(u+.06,.45),p(u-.04+.1*q(),.15)];line(c,M,nuit(.6),.9);line(c,M.map(e=>[e[0]+.8*g,e[1]+.2]),lit(.08+.22*k),.5)}
    c.restore();c.strokeStyle=lit(.05+.5*k*k);c.lineWidth=.8;c.beginPath();rang(1-.7/h,bu*1.5,(.5+.45*q())).forEach((e,i)=>i?c.lineTo(...e):c.moveTo(...e));c.stroke()};
LB.pierre.ton=(pal,k)=>ton(pal,cl(k));LB.pierre.line=line}
