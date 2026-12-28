/* Fonderie (phase II) : tout le décor. Redessiné le 21 décembre (planche docs/planches/c1-fonds.html, décision docs/decisions/2026-12-21-c1-fonds.md).
   Une cathédrale du feu : la lumière chaude monte du lac et de la gueule du four ; la seule lumière froide tombe de la brèche du pont effondré, au-dessus du Veilleur.
   Mêmes lieux, mêmes places que la maquette validée le 27 novembre : nef, ateliers, passerelle, haut fourneau, pont roulant, mur de la chaîne, rebord.
   Repère : « monde » de la maquette (échelle DK.T.p2.zw, y = 592 sur QFLOOR). Calques cuits une fois : fond, rebord, avant-plan, roues, croûtes de lave, creuset ; le reste vit à chaque image. */
const FDN=(()=>{
  const {TAU,rnd,P,B,lg,rect,poly}=DK,{tr,ligne,bande,pose,mur}=KT,K=DK.T.p2,Z=K.zw,OY=QFLOOR-592*Z,VP=[667,384],LV=600;
  const X=LB.ailes.X+(LB.ailes.X%2),AX=Math.ceil(X/Z)+2,GX=-AX,DX=1230+AX,LX=DX-GX;
  const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mx=(a,b,u)=>{const p=hx(a),q=hx(b);u=u<0?0:u>1?1:u;return'rgb('+p.map((v,i)=>Math.round(v+(q[i]-v)*u)).join(',')+')'};
  const rec=(x,y,d)=>[x+(VP[0]-x)*d,y+(VP[1]-y)*d],og=(x,w,y,fl,bas)=>P('M'+x+' '+bas+'V'+y+'Q'+x+' '+(y-fl*.74)+' '+(x+w/2)+' '+(y-fl)+'Q'+(x+w)+' '+(y-fl*.74)+' '+(x+w)+' '+y+'V'+bas+'Z');
  const qb=(a,b,d,u)=>{const v=1-u;return[v*v*a[0]+2*v*u*b[0]+u*u*d[0],v*v*a[1]+2*v*u*b[1]+u*u*d[1]]},dans=(c,p,f)=>{c.save();c.clip(p);f();c.restore()};
  const CL='255,186,150',FO='16,6,30';
  /* la chaleur du lac monte dans une forme */
  const chaud=(c,y0,y1,a,x0,x1)=>{x0=x0==null?GX:x0;x1=x1==null?DX:x1;c.fillStyle=lg(c,0,y0,0,y1,[[0,'rgba(255,120,64,0)'],[.6,'rgba(255,116,62,'+a*.38+')'],[1,'rgba(255,146,76,'+a+')']]);c.fillRect(x0,y0,x1-x0,y1-y0)};
  function arcV(c,x,w,y,fl,ep,n,cols,cle,r){[[[x,y],[x,y-fl*.74],[x+w/2,y-fl],-1],[[x+w,y],[x+w,y-fl*.74],[x+w/2,y-fl],1]].forEach(([a,b,d,s])=>{const pt=u=>{const p=qb(a,b,d,u),e=qb(a,b,d,Math.min(1,u+.01)),f=qb(a,b,d,Math.max(0,u-.01)),dx=e[0]-f[0],dy=e[1]-f[1],l=Math.hypot(dx,dy)||1;return[p,[p[0]-s*dy/l*ep*(s<0?1:1)*(s<0?1:1),p[1]+s*dx/l*ep]]};
      for(let i=0;i<n;i++){const a0=pt(i/n+.008),a1=pt((i+1)/n-.008),k=1-(i+.5)/n;poly(c,[a0[0],a1[0],a1[1],a0[1]],cols[(i*2+(s>0?1:0)+(r()<.3?1:0))%cols.length]);poly(c,[a0[0],a1[0],[a1[0][0]*.72+a1[1][0]*.28,a1[0][1]*.72+a1[1][1]*.28],[a0[0][0]*.72+a0[1][0]*.28,a0[0][1]*.72+a0[1][1]*.28]],'rgba(255,170,112,'+(.16+.34*k)+')')}});
    const q=x+w/2,k=ep*.5;poly(c,[[q-k,y-fl+3],[q+k,y-fl+3],[q+k*1.5,y-fl-ep-4],[q-k*1.5,y-fl-ep-4]],cle);poly(c,[[q-k,y-fl+3],[q+k,y-fl+3],[q+k*1.1,y-fl-2],[q-k*1.1,y-fl-2]],'rgba(255,190,140,.55)')}
  /* ---- 1. la montagne creuse ---- */
  function roche(c){c.fillStyle=lg(c,0,-20,0,LV,[[0,'#150e2e'],[.3,'#2e1b47'],[.62,'#5d2f55'],[.86,'#98494f'],[1,'#c8684c']]);c.fillRect(GX,-30,LX,680);const r=rnd(7);
    /* grands pans de roche, facette éclairée d'en bas */
    for(let i=0;i<Math.round(34*LX/1230);i++){const x=GX+r()*LX,y=120+r()*360,w=50+r()*90,h=40+r()*70,u=(y-100)/420;poly(c,[[x-w*.5,y],[x-w*.1,y-h*.5],[x+w*.5,y-h*.2],[x+w*.3,y+h*.3]],'rgba(20,9,42,'+(.18+.1*r())+')');poly(c,[[x-w*.5,y],[x+w*.3,y+h*.3],[x+w*.1,y+h*.52],[x-w*.3,y+h*.34]],'rgba(255,140,104,'+(.05+.12*u)+')')}
    B(c,null,[GX,60,LX,460],110,'rgba(255,150,120,.07)',11,1.4,54,6);B(c,null,[GX,40,LX,460],110,'rgba(14,6,36,.13)',12,1.6,60,7)}
  /* ---- 2. la nef, vue par le grand portail : neuf travées qui pâlissent vers la clarté du fond ---- */
  const PT={x:528,w:278,y:316,fl:150},cxN=PT.x+PT.w/2;
  function nef(c){const Q=[1,.8,.64,.51,.41,.33,.265,.21,.17].reverse(),sol0=560;c.save();c.clip(og(PT.x,PT.w,PT.y,PT.fl,LV+20));
    const geo=q=>({hw:PT.w/2*q,sol:VP[1]+(sol0-VP[1])*q,y:VP[1]+(PT.y-VP[1])*q,fl:PT.fl*q});
    c.fillStyle=lg(c,0,330,0,430,[[0,'#ffd9a6'],[.6,'#ffe9bf'],[1,'#fff3d6']]);c.fillRect(PT.x-10,120,PT.w+20,500);
    {const g=geo(Q[0]);poly(c,[[cxN-11,g.sol],[cxN-8,g.sol-15],[cxN-4,g.sol-20],[cxN-4,g.sol-38],[cxN+4,g.sol-38],[cxN+4,g.sol-20],[cxN+8,g.sol-15],[cxN+11,g.sol]],'#e09a78');rect(c,cxN-2.4,g.sol-8,4.8,8,'#fffbe6')}
    Q.forEach((q,i)=>{const g=geo(q),n=geo(i<Q.length-1?Q[i+1]:1.22),k=i/(Q.length-1),e=Math.pow(k,.8);
      /* murs et voûte de la travée */
      const m=new Path2D();m.rect(PT.x-60,60,PT.w+120,600);m.addPath(og(cxN-g.hw,2*g.hw,g.y,g.fl,g.sol));
      c.fillStyle=lg(c,0,n.y-n.fl,0,n.sol,[[0,mx('#e2a18c','#3d2050',e)],[.5,mx('#eba888','#6d3450',e)],[1,mx('#ffd09c','#d2704a',e)]]);c.fill(m,'evenodd');
      /* canal : lave entre deux quais dallés en fuite */
      poly(c,[[cxN-g.hw,g.sol],[cxN+g.hw,g.sol],[cxN+n.hw,n.sol],[cxN-n.hw,n.sol]],mx('#fff3cc','#ff9238',e));poly(c,[[cxN-g.hw*.24,g.sol],[cxN+g.hw*.2,g.sol],[cxN+n.hw*.14,n.sol],[cxN-n.hw*.27,n.sol]],mx('#fffdf0','#ffd685',e));
      for(const s of [-1,1]){poly(c,[[cxN+s*g.hw,g.sol],[cxN+s*g.hw*.44,g.sol],[cxN+s*n.hw*.44,n.sol],[cxN+s*n.hw,n.sol]],mx('#dc9880','#5e2a48',e));poly(c,[[cxN+s*g.hw*.49,g.sol],[cxN+s*g.hw*.44,g.sol],[cxN+s*n.hw*.44,n.sol],[cxN+s*n.hw*.49,n.sol]],mx('#fff0cc','#ffbe7c',e));poly(c,[[cxN+s*g.hw*.44,g.sol],[cxN+s*g.hw*.44,g.sol+2*q],[cxN+s*n.hw*.44,n.sol+9*q],[cxN+s*n.hw*.44,n.sol]],mx('#d8926e','#56223c',e))}
      /* pilier composé et doubleau, face à nous : la tranche intérieure reçoit la clarté du fond */
      const ep=15*q,z=new Path2D();z.addPath(og(cxN-g.hw-ep,2*(g.hw+ep),g.y,g.fl+ep,g.sol+2*q));z.addPath(og(cxN-g.hw,2*g.hw,g.y,g.fl,g.sol+2*q));c.fillStyle=lg(c,0,g.y-g.fl,0,g.sol,[[0,mx('#c98478','#2a1642',e)],[.6,mx('#d89080','#532843',e)],[1,mx('#f0b488','#a4503f',e)]]);c.fill(z,'evenodd');
      c.strokeStyle=mx('#fff2d0','#ffb478',e);c.globalAlpha=.85-.25*k;c.lineWidth=Math.max(1,3*q);c.stroke(og(cxN-g.hw+1*q,2*g.hw-2*q,g.y,g.fl-1*q,g.sol+4));c.globalAlpha=1;
      for(const s of [-1,1]){const x=cxN+s*(g.hw+ep*.5);rect(c,x-ep*.95,g.y-3*q,ep*1.9,6*q,mx('#f2bd96','#8c4a56',e));rect(c,x-ep*.95,g.y-3*q,ep*1.9,1.4*q,mx('#fff0d0','#ffb68c',e));for(let yy=g.y+14*q,j=0;yy<g.sol-8*q;yy+=15*q,j++)rect(c,x-ep*.5,yy,ep,Math.max(.6,1.2*q),'rgba(30,8,36,'+.42*k+')');rect(c,x-ep*.85,g.sol-9*q,ep*1.7,11*q,mx('#f0b890','#8a4450',e));rect(c,x-ep*.85,g.sol-9*q,ep*1.7,1.4*q,mx('#fff0d0','#ffc08c',e))}});
    /* le canal, d'un seul tenant : lave mate, courants qui filent vers le fond, croûtes qui dérivent */
    {const g=geo(Q[0]),h=1.24,n={hw:PT.w/2*h,sol:VP[1]+(sol0-VP[1])*h},e=(t,u)=>{const v=u*u;return[cxN+t*(g.hw+(n.hw-g.hw)*v),g.sol+(n.sol-g.sol)*v]},cv=tr([e(-.44,0),e(.44,0),e(.44,1),e(-.44,1)]);
      c.fillStyle=lg(c,0,g.sol,0,n.sol,[[0,'#fff0c4'],[.22,'#ffc874'],[.55,'#f58c3c'],[1,'#d9602c']]);c.fill(cv);dans(c,cv,()=>{const r=rnd(140);
        for(let i=0;i<9;i++){const t=-.4+i*.1+(r()-.5)*.05,w=.012+r()*.022,A=[],Bb=[];for(let j=0;j<=14;j++){const u=j/14,k=t+Math.sin(u*7+i*1.7)*.03;A.push(e(k-w*(.4+u),u));Bb.push(e(k+w*(.4+u),u))}poly(c,[...A,...Bb.reverse()],i%3===1?'rgba(255,240,186,.6)':i%3?'rgba(255,196,104,.55)':'rgba(176,58,34,.42)')}
        for(let i=0;i<11;i++){const u=.42+r()*.55,t=-.36+r()*.72,p=e(t,u),k=u*u;poly(c,[[p[0]-22*k,p[1]],[p[0]-9*k,p[1]-4*k],[p[0]+12*k,p[1]-3.4*k],[p[0]+24*k,p[1]+1],[p[0]+8*k,p[1]+4*k],[p[0]-12*k,p[1]+3.6*k]],'#7c2f34')}});
      for(const s of [-1,1]){ligne(c,[e(s*.44,0),e(s*.44,1)],'rgba(255,226,168,.9)',1.6);poly(c,[e(s*.44,.3),e(s*.44,1),e(s*.4,1),e(s*.43,.3)],'rgba(120,34,36,.45)')}}
    c.fillStyle=lg(c,0,500,0,590,[[0,'rgba(255,170,110,0)'],[1,'rgba(255,170,110,.26)']]);c.fillRect(PT.x-20,440,PT.w+40,150);c.restore()}
  /* ---- 3. le mur du fond : appareil colossal, arcades aveugles, quai, portail ---- */
  function murFond(c){const r=rnd(23),y0=470,y1=556,hors=new Path2D();hors.rect(GX,-40,LX,720);hors.addPath(og(PT.x,PT.w,PT.y,PT.fl,LV+30));c.save();c.clip(hors,'evenodd');
    /* étage bas : arcades profondes, chaque pile a sa face et sa tranche chaude */
    mur(c,GX,y0,LX,y1-y0,{seed:31,h:14,w:[26,52],cols:['#4e274e','#9a4a4c'],cl:CL,fo:FO,a:.8});
    for(let x=34-74*Math.ceil(AX/74);x<DX;x+=74){if(x>PT.x-90&&x<PT.x+PT.w+20)continue;const g=x<VP[0];c.fillStyle='#2a1238';c.fill(og(x,44,y0+38,24,y1));dans(c,og(x,44,y0+38,24,y1),()=>{chaud(c,y0+20,y1,.6,x,x+44);poly(c,g?[[x,y0],[x+7,y0+6],[x+7,y1],[x,y1]]:[[x+44,y0],[x+37,y0+6],[x+37,y1],[x+44,y1]],'#d0705a')});c.strokeStyle='rgba(255,180,130,.55)';c.lineWidth=2;c.stroke(og(x,44,y0+38,24,y1));}
    /* corniche, étage haut : galerie de baies hautes, sombres, une sur quatre veille encore */
    rect(c,GX,y0-6,LX,9,'#7c3f5a');rect(c,GX,y0-6,LX,1.6,'rgba(255,200,164,.6)');rect(c,GX,y0+3,LX,4,'rgba(14,4,28,.5)');
    {const gy=300,x0=186,x1=500;for(let x=x0,i=0;x<x1-26;x+=44,i++){const w=24;c.fillStyle='#20103a';c.fill(og(x,w,gy-34,22,gy));poly(c,[[x,gy-38],[x+5,gy-34],[x+5,gy],[x,gy]],'#a2525c');if(i===2||i===5){dans(c,og(x+6,w-9,gy-28,18,gy),()=>{rect(c,x,gy-60,w,62,'#c2623e');poly(c,[[x+8,gy],[x+11,gy-22],[x+17,gy-26],[x+21,gy-16],[x+21,gy]],'#ffb45c')})}c.strokeStyle='rgba(255,170,130,.35)';c.lineWidth=1.6;c.stroke(og(x,w,gy-34,22,gy));rect(c,x+w+7,gy-62,7,62,'#5a2e56');rect(c,x+w+7,gy-62,2,62,'rgba(255,176,140,.4)')}
      rect(c,x0-10,gy,x1-x0+8,8,'#6e385a');rect(c,x0-10,gy,x1-x0+8,1.6,'rgba(255,196,160,.55)');rect(c,x0-10,gy+8,x1-x0+8,3,'rgba(14,4,28,.45)');rect(c,x0-10,gy-70,x1-x0+8,7,'#56305c');rect(c,x0-10,gy-64,x1-x0+8,1.6,'rgba(255,170,130,.4)')}
    /* escalier qui monte du quai à la passerelle */
    {const xa=524,yb=y0-6,n=10,pw=9.4,ph=10.6,p=[[xa,yb]];for(let i=0;i<n;i++){p.push([xa-i*pw,yb-(i+1)*ph]);p.push([xa-(i+1)*pw,yb-(i+1)*ph])}p.push([xa-n*pw,yb]);poly(c,[[xa+4,yb],[xa+4,yb-26],[xa-n*pw+4,yb-n*ph-24],[xa-n*pw-6,yb-n*ph-24],[xa-n*pw-6,yb]],'rgba(22,8,44,.5)');poly(c,p,'#713a58');for(let i=0;i<n;i++){rect(c,xa-(i+1)*pw,yb-(i+1)*ph,pw,2,'#e08c70');rect(c,xa-i*pw-2,yb-(i+1)*ph+2,2,ph-2,'rgba(255,160,120,.5)')}}
    c.restore();
    /* le portail : piédroits à harpes, double rang de claveaux, tranche éclairée par la nef */
    dans(c,og(PT.x,PT.w,PT.y,PT.fl,LV),()=>{c.strokeStyle='#e58a5c';c.lineWidth=17;c.stroke(og(PT.x,PT.w,PT.y,PT.fl,LV+30));c.strokeStyle='#ffd39a';c.lineWidth=5;c.stroke(og(PT.x,PT.w,PT.y,PT.fl,LV+30));c.strokeStyle='rgba(60,16,44,.5)';c.lineWidth=1.2;for(let yy=PT.y;yy<LV;yy+=20){rect(c,PT.x,yy,9,1.4,'rgba(60,16,44,.5)');rect(c,PT.x+PT.w-9,yy,9,1.4,'rgba(60,16,44,.5)')}});
    arcV(c,PT.x,PT.w,PT.y,PT.fl,24,11,['#5b2f58','#4a2650','#6d3a5e'],'#a05a68',r);
    for(let yy=PT.y,i=0;yy<y1;yy+=22,i++)for(const s of [-1,1]){const w=24+(i%2?12:0),x=s<0?PT.x-w:PT.x+PT.w,u=(yy-PT.y)/240;rect(c,x,yy,w,22,mx(i%2?'#5b2f58':'#4a2650','#a2504e',u));rect(c,x,yy,w,1.4,'rgba(14,4,28,.6)');rect(c,x+1,yy+1.6,w-2,1.3,'rgba(255,196,160,.35)')}
    for(const s of [-1,1]){const x=s<0?PT.x-34:PT.x+PT.w-4;rect(c,x,PT.y-8,38,9,'#8c4c62');rect(c,x,PT.y-8,38,1.8,'rgba(255,214,176,.7)')}
    /* quai : dessus en fuite, nez clair, face dans la chaleur */
    const q=new Path2D();q.rect(GX,540,LX,40);q.addPath(og(PT.x+9,PT.w-18,PT.y,PT.fl,LV+30));c.save();c.clip(q,'evenodd');rect(c,GX,y1-3,LX,8,'#c4705e');rect(c,GX,y1-3,LX,2,'rgba(255,230,190,.8)');mur(c,GX,y1+5,LX,14,{seed:33,h:14,w:[24,50],cols:['#6e2f46','#b4523e'],cl:CL,fo:FO,a:.8});c.restore()}
  /* ateliers : deux forges sous arc, en avancée */
  function ateliers(c){const r=rnd(31);[[196,96],[318,96]].forEach(([x,w],i)=>{const y=456,fl=66,a=x-24,b=x+w+22,ft=362;
      poly(c,[[b,ft],rec(b,ft,.055),rec(b,562,.055),[b,562]],'#c86a58');for(let yy=ft+16;yy<560;yy+=16)poly(c,[[b,yy],rec(b,yy,.055),[rec(b,yy,.055)[0],rec(b,yy,.055)[1]+1.2],[b,yy+1.2]],'rgba(40,8,34,.5)');
      mur(c,a,ft,b-a,200,{seed:41+i,h:16,w:[22,44],cols:['#472450','#99484a'],cl:CL,fo:FO});rect(c,a-5,ft-8,b-a+12,9,'#864660');rect(c,a-5,ft-8,b-a+12,1.8,'rgba(255,206,170,.65)');rect(c,a-5,ft+1,b-a+12,4,'rgba(14,4,28,.5)');
      const o=og(x,w,y,fl,562);dans(c,o,()=>{c.fillStyle=lg(c,0,y-fl,0,562,[[0,'#1a0b30'],[.6,'#3b1838'],[1,'#8c3434']]);c.fillRect(x,y-fl,w,180);const f=x+w*.6;c.fillStyle='#160824';poly(c,[[f-20,562],[f-20,516],[f-11,488],[f+11,488],[f+20,516],[f+20,562]],'#160824');rect(c,f-7,380,14,110,'#160824');c.fillStyle='#d4562c';c.fill(og(f-13,26,536,18,562));c.fillStyle='#ff9c46';c.fill(og(f-8.5,17,542,13,562));c.fillStyle='#ffe3a0';c.fill(og(f-4.5,9,547,8,562));ligne(c,[[f-20,516],[f-11,488],[f+11,488]],'rgba(255,150,104,.6)',1.6);
        const e=x+w*.24;poly(c,[[e-14,538],[e-14,531],[e+6,531],[e+17,527],[e+17,534],[e+8,539],[e+6,550],[e+10,562],[e-10,562],[e-7,550]],'#160824');ligne(c,[[e-14,531],[e+6,531],[e+17,527]],'#ff9c64',1.4);poly(c,[[x,y-fl],[x+8,y-fl+6],[x+8,562],[x,562]],'#a04c50')});
      arcV(c,x,w,y,fl,13,8,['#6c3a5c','#592e54','#7c4462'],'#b46a6c',r);for(let yy=y;yy<556;yy+=15)for(const px of [x-13,x+w]){rect(c,px,yy,13,15,mx('#6c3a5c','#b05a4e',(yy-y)/110));rect(c,px,yy,13,1.3,'rgba(14,4,28,.55)')}
      [[0,562,6],[8,568,7],[18,575,8]].forEach(([e,yy,h])=>{rect(c,a+4-e,yy-6,b-a-8+2*e,h,'#cc7660');rect(c,a+4-e,yy-6,b-a-8+2*e,1.6,'rgba(255,232,196,.75)')})})}
  /* passerelle : arcs de fonte, un seul grand arc devant la nef */
  function passerelle(c){const y=356,n='#3b1c44',cl='#ff9f72',S=[];for(let x=532;x>GX-134;x-=134)S.push([x-134,x]);S.push([532,802]);for(let x=802;x<DX+134;x+=134)S.push([x,x+134]);
    S.forEach(([a,b])=>{const w=b-a,f=Math.min(62,w*.36),p=P('M'+a+' '+(y+12)+'H'+b+'V'+(y+18+f)+'Q'+(b-w*.14)+' '+(y+22)+' '+(a+w/2)+' '+(y+22)+'Q'+(a+w*.14)+' '+(y+22)+' '+a+' '+(y+18+f)+'Z');c.fillStyle=n;c.fill(p);c.strokeStyle=cl;c.globalAlpha=.7;c.lineWidth=2;c.beginPath();c.moveTo(b-4,y+16+f);c.quadraticCurveTo(b-w*.14,y+22,a+w/2,y+22);c.quadraticCurveTo(a+w*.14,y+22,a+4,y+16+f);c.stroke();c.globalAlpha=1;
      c.globalCompositeOperation='source-over';for(const s of [0,1]){const cx=s?b-w*.075-3:a+w*.075+3,rr=Math.min(9,f*.16);c.fillStyle='#8a4658';c.beginPath();c.arc(cx,y+24+rr*.4,rr,0,TAU);c.fill();c.strokeStyle='rgba(255,170,120,.6)';c.lineWidth=1.3;c.beginPath();c.arc(cx,y+24+rr*.4,rr,.3,2.6);c.stroke()}
      /* colonne de fonte : fût, bague, base */
      if(a>GX){rect(c,a-5,y+14,10,540-y-6,n);rect(c,a+1.6,y+40,2.6,540-y-32,'rgba(255,166,122,.65)');[y+18+f,480].forEach(q=>{rect(c,a-8,q-4,16,7,'#5a2c50');rect(c,a-8,q+2,16,1.6,cl)});rect(c,a-11,540,22,12,'#7a3a4c');rect(c,a-11,540,22,2,'rgba(255,220,180,.8)')}});
    rect(c,GX,y-1,LX,14,'#4e274e');rect(c,GX,y-1,LX,1.8,'rgba(226,190,214,.55)');rect(c,GX,y+11,LX,2.4,cl);
    rect(c,GX,y-20,LX,2.6,n);rect(c,GX,y-11,LX,1.4,n);for(let x=8-26*Math.ceil(AX/26);x<DX;x+=26){rect(c,x,y-20,2.2,20,n)}}
  /* le lac au loin : clair et fin au fond, plus chaud et plus large vers nous ; plaques de laitier en volume */
  function lac(c){const r=rnd(47);[[560,'#ffdc9c'],[566,'#fbbd74'],[576,'#ee9350'],[590,'#dc6c3a']].forEach(([y,col],j)=>{const p=[[GX,LV+60]];for(let x=GX;x<=DX+24;x+=24)p.push([x,y+Math.sin(x*.05+j*2.1)*(1+j*.8)+Math.sin(x*.021+j)*(1+j*.6)]);p.push([DX+24,LV+60]);poly(c,p,col)});
    for(let i=0;i<Math.round(15*LX/1230);i++){const y=568+r()*36,k=(y-556)/50,x=GX+r()*LX,w=(16+r()*34)*(.5+k);poly(c,[[x-w,y],[x-w*.4,y-4*k-2],[x+w*.3,y-5*k-2],[x+w,y-1],[x+w*.4,y+4*k+1],[x-w*.5,y+4*k+1]],'#5a1f30');poly(c,[[x-w,y],[x-w*.4,y-4*k-2],[x+w*.3,y-5*k-2],[x+w,y-1],[x+w*.2,y]],'#8e3c42');ligne(c,[[x-w*.5,y+4*k+2],[x+w*.4,y+4*k+2]],'rgba(255,240,190,.8)',1.4)}
    c.globalAlpha=.8;for(let i=0;i<14;i++){const y=562+i*3.2,w=30+r()*60;rect(c,946-w+r()*40-20,y,w*1.6,1.8,'#fff0c0')}c.globalAlpha=1}
  /* ---- 4. le haut fourneau : tour ronde d'assises courbes, chaque pierre prend sa part de feu ; cercles de fer ; gueule ---- */
  function four(c){const cx=946,ys=352,yb=600,g0=132,E=VP[1],r=rnd(53),hw=y=>{const u=Math.max(0,Math.min(1,(ys-y)/(ys-g0)));return 134-66*(u*.7+u*u*.3)},sg=(y,w)=>(y-E)*w/1150,pt=(y,t,e)=>{const w=hw(y)+(e||0);return[cx+w*Math.sin(t),y+sg(y,w)*Math.cos(t)]};
    /* cheminée de tôle */
    {const w=56;for(let y=-34;y<g0+10;y+=33){const N=9;for(let i=0;i<N;i++){const a=-1.571+i*3.1416/N,b=a+3.1416/N,m=(a+b)/2,l=Math.max(0,-Math.sin(m)*.75+.1);poly(c,[[cx+w*Math.sin(a)-.3,y+sg(y,w)*Math.cos(a)],[cx+w*Math.sin(b)+.3,y+sg(y,w)*Math.cos(b)],[cx+w*Math.sin(b)+.3,y+33.5+sg(y+33,w)*Math.cos(b)],[cx+w*Math.sin(a)-.3,y+33.5+sg(y+33,w)*Math.cos(a)]],mx('#1f1438','#8a4456',l*(.5+.5*y/140)))}
        c.strokeStyle='rgba(12,4,26,.6)';c.lineWidth=2;c.beginPath();c.ellipse(cx,y+33,w,Math.abs(sg(y+33,w)),0,y<E?Math.PI:0,y<E?TAU:Math.PI);c.stroke();for(let k=-4;k<=4;k++){const t=k*.36;c.fillStyle=k<0?'#d88468':'#5c3558';c.beginPath();c.arc(cx+w*Math.sin(t),y+27+sg(y+27,w)*Math.cos(t),1.8,0,TAU);c.fill()}}}
    /* conduit du vent */
    {const y=210;for(let i=0;i<6;i++)rect(c,cx+60,y-18+i*6,DX-cx,6.4,['#231640','#301b46','#42224a','#5a2c4c','#864050','#c0624e'][i]);for(let x=cx+140;x<DX;x+=70){rect(c,x,y-23,12,46,'#1f1238');rect(c,x,y+20,12,3,'#e0805c');rect(c,x,y-23,2.4,46,'rgba(255,170,130,.35)')}}
    /* cuve */
    const H0=19;for(let y=g0,j=0;y<ys;y+=H0,j++){const N=13;for(let k=-1;k<=N;k++){const a=Math.max(-1.571,-1.571+(k+(j%2)*.5)*3.1416/N),b=Math.min(1.571,-1.571+(k+1+(j%2)*.5)*3.1416/N);if(b<=a)continue;const m=(a+b)/2,v=(y-g0)/(ys-g0),l=Math.max(0,-Math.sin(m)*.62+.2)*(.45+.6*v)+(r()-.5)*.13,yf=Math.min(ys+6,y+H0);
        const q=[pt(y,a),pt(y,b),pt(yf,b),pt(yf,a)];poly(c,q,'#170a26');const i=1.1;poly(c,[[q[0][0]+i,q[0][1]+i],[q[1][0]-i,q[1][1]+i],[q[2][0]-i,q[2][1]-i],[q[3][0]+i,q[3][1]-i]],mx('#271640','#cf6e52',l));ligne(c,[[q[3][0]+2,q[3][1]-1.6],[q[2][0]-2,q[2][1]-1.6]],'rgba(255,176,126,'+(.08+.5*Math.max(0,l))+')',1.2)}}
    dans(c,tr([...[0,1,2,3,4,5,6,7,8].map(i=>{const y=g0+i*(ys-g0)/8;return[cx-hw(y),y]}),...[8,7,6,5,4,3,2,1,0].map(i=>{const y=g0+i*(ys-g0)/8;return[cx+hw(y),y]})]),()=>{B(c,null,[cx-140,g0,280,ys-g0],60,'rgba(255,170,130,.08)',57,1.5,34,5);B(c,null,[cx-20,g0,170,ys-g0],60,'rgba(14,6,34,.16)',58,1.6,40,6);for(let i=0;i<8;i++){const t=-1.1+i*.33,a=pt(g0+6,t),h=36+r()*60;poly(c,[[a[0]-5,a[1]],[a[0]+5,a[1]],[a[0]+2,a[1]+h*.8],[a[0]-1,a[1]+h]],'rgba(12,4,24,.34)')}});
    const cer=(y,h,e)=>{for(let k=0;k<16;k++){const a=-1.571+k*3.1416/16,b=a+3.1416/16+.01,m=(a+b)/2,l=Math.max(0,-Math.sin(m)*.7+.12);poly(c,[pt(y,a,e),pt(y,b,e),pt(y+h,b,e),pt(y+h,a,e)],mx('#190e2c','#7c3e50',l));const p=pt(y+h,a,e),q=pt(y+h,b,e);ligne(c,[p,q],mx('#4a2a4c','#ffb482',l*1.3),2);if(k%2){const z=pt(y+h*.45,m,e);c.fillStyle=mx('#4c2c50','#f0a07c',l);c.beginPath();c.arc(z[0],z[1],2.6,0,TAU);c.fill()}}};
    [186,262,328].forEach(y=>cer(y,15,4));cer(g0-6,17,17);
    /* garde-corps du gueulard */
    for(let k=-6;k<=6;k++){const p=pt(g0-6,k*.24,17);rect(c,p[0]-1,p[1]-24,2.2,24,'#2c1840')}for(const d of [-24,-12]){c.strokeStyle='#2c1840';c.lineWidth=d<-20?3:1.6;c.beginPath();for(let k=-12;k<=12;k++){const p=pt(g0-6,k*.13,17);k>-12?c.lineTo(p[0],p[1]+d):c.moveTo(p[0],p[1]+d)}c.stroke()}
    /* socle carré à fruit */
    const x0=cx-150,x1=cx+150,b0=cx-166,b1=cx+166;{const a=rec(x0,ys,.085),b=rec(b0,yb,.085),p=tr([[x0,ys],a,b,[b0,yb]]);c.fillStyle='#d67256';c.fill(p);dans(c,p,()=>{for(let y=ys+24;y<yb;y+=24){const k=(y-ys)/(yb-ys),xa=x0+(b0-x0)*k,q=rec(xa,y,.085);ligne(c,[[xa,y],q],'rgba(60,12,36,.6)',1.5)}chaud(c,ys,yb,.6,b0-40,b0+40)});ligne(c,[a,b],'#ffdca4',2)}
    dans(c,tr([[x0,ys],[x1,ys],[b1,yb],[b0,yb]]),()=>{mur(c,b0,ys,b1-b0,yb-ys,{seed:61,h:24,w:[36,70],cols:['#462344','#a04a40'],cl:CL,fo:FO});c.fillStyle=lg(c,b0,0,b1,0,[[0,'rgba(255,150,100,.2)'],[.3,'rgba(20,6,34,0)'],[.7,'rgba(20,6,34,.05)'],[1,'rgba(14,5,32,.6)']]);c.fillRect(b0,ys,b1-b0,yb-ys)});ligne(c,[[x0,ys],[b0,yb]],'#ffc490',2);
    {const a=rec(x0-12,ys-12,.05);poly(c,[[x0-12,ys-12],a,[a[0],a[1]+16],[x0-8,ys+8]],'#d0745c');rect(c,x0-12,ys-12,x1-x0+24,10,'#76405c');rect(c,x0-12,ys-12,x1-x0+24,1.8,'rgba(255,206,170,.5)');rect(c,x0-9,ys-2,x1-x0+18,8,'#3a1a3c');rect(c,x0-9,ys+4.6,x1-x0+18,2.2,'#ff9c66')}
    /* contreforts */
    [[cx-146,42,0],[cx+104,42,1]].forEach(([x,w,d])=>{const y=440,a=rec(x,y+22,.1),b=rec(x,yb,.1);poly(c,[[x,y+22],a,b,[x,yb]],d?'#ff9550':'#cc6a54');mur(c,x,y+22,w,yb-y-22,{seed:71+d,h:23,w:[20,32],cols:['#532748','#a84c3e'],cl:CL,fo:FO});poly(c,[[x,y+22],[x+w,y+22],[x+w-4,y],[x+4,y]],'#a25a64');poly(c,[[x+4,y],a,[x,y+22]],d?'#ffa866':'#d8785c');ligne(c,[[x,y+22],[x+w,y+22]],'rgba(255,220,180,.8)',1.8)});
    /* gueule : feu mat en cinq tons, herse, claveaux */
    {const x=cx-86,w=172,y=476,fl=92,dx=-20,dy=-6;dans(c,og(x,w,y,fl,yb),()=>{rect(c,x,y-fl,w,300,'#6e2028');[[0,0,0,'#a83426'],[13,9,14,'#d8552a'],[29,20,30,'#f6812f'],[48,38,50,'#ffb14a'],[66,64,68,'#ffe29a']].forEach(([a,b,d,q])=>{c.fillStyle=q;c.fill(og(x+dx+a,w-2*a,y+dy+b,fl-d,yb+9))});poly(c,[[x+w,y-fl],[x+w+dx,y-fl+dy],[x+w+dx,yb],[x+w,yb]],'#f28a4a');for(let yy=y-30;yy<yb;yy+=20)rect(c,x+w+dx,yy,20,1.5,'rgba(90,20,24,.5)');rect(c,x+w+dx-1.6,y-76,2.2,yb-y+76,'#fff0bc');
        for(let i=0;i<7;i++){const bx=x+17+i*23,h=92-Math.abs(i-3)*7;poly(c,[[bx-4,y-fl-6],[bx+4,y-fl-6],[bx+4,y-fl+h],[bx,y-fl+h+15],[bx-4,y-fl+h]],'#1b0a24');rect(c,bx+1.6,y-fl-6,2,h+4,'#e0703e')}[38,72].forEach(k=>{rect(c,x,y-fl+k,w,8,'#1b0a24');rect(c,x,y-fl+k+7,w,2,'#ff9450')})});
      arcV(c,x,w,y,fl,24,9,['#7c3c54','#64304e','#90485a'],'#c87468',r);for(let yy=y,i=0;yy<yb-14;yy+=22,i++)for(const s of [-1,1]){const ww=24+(i%2?9:0),px=s<0?x-ww:x+w;rect(c,px,yy,ww,22,mx(i%2?'#7c3c54':'#64304e','#c4583e',(yy-y)/130));rect(c,px,yy,ww,1.4,'rgba(20,4,24,.6)');rect(c,s<0?x-3:x+w,yy+2,3,18,'#ffb070')}
      poly(c,[[x-16,yb-15],[x+w+16,yb-15],[x+w+11,yb-24],[x-11,yb-24]],'#e89068');rect(c,x-16,yb-15,w+32,22,'#5c2436');rect(c,x-16,yb-15,w+32,2,'#ffe6b4');[[20,'#ff9a35'],[13,'#ffc05c'],[6,'#fff2c0']].forEach(([q,col])=>poly(c,[[cx-q,yb-24],[cx+q,yb-24],[cx+q*.8,yb-14],[cx+q*.7,yb+12],[cx-q*.7,yb+12],[cx-q*.8,yb-14]],col))}}
  /* ---- 5. pont roulant : poutre à œils, semelles éclairées par-dessous ; deux piles rivetées sur socle ---- */
  function pont(c){const [a,b,y0,y1]=[180,880,96,150];
    [[166,34],[776,32]].forEach(([x,w],i)=>{const g=x<VP[0],f=g?x+w:x,d=(VP[0]-f)*.04,yb=LV-36;c.fillStyle=lg(c,0,y1,0,yb,[[0,'#5c2e54'],[.55,'#a4505a'],[1,'#ff9458']]);c.fillRect(Math.min(f,f+d),y1,Math.abs(d),yb-y1);
      c.fillStyle=lg(c,0,y1,0,yb,[[0,'#1d1236'],[.55,'#331a40'],[1,'#74324a']]);c.fillRect(x,y1,w,yb-y1);rect(c,x+8,y1,w-16,yb-y1,'rgba(12,4,28,.4)');for(let y=y1+18,j=0;y<yb-20;y+=54,j++){rect(c,x-2,y,w+4,9,'#46244c');rect(c,x-2,y+7.6,w+4,1.8,mx('#8a4a5e','#ffae78',(y-y1)/400));for(const q of [4,w/2,w-4]){c.fillStyle=mx('#7c4660','#ffb88a',(y-y1)/420);c.beginPath();c.arc(x+q,y+4,1.9,0,TAU);c.fill()}}rect(c,g?x+w-2.6:x,y1,2.6,yb-y1,'rgba(255,180,134,.75)');
      for(const s of [-1,1]){const q=s<0?x:x+w;c.fillStyle='#2c1640';c.fill(P('M'+q+' '+(y1+4)+'H'+(q+s*36)+'Q'+(q+s*6)+' '+(y1+12)+' '+q+' '+(y1+48)+'Z'));c.strokeStyle='rgba(255,166,124,.6)';c.lineWidth=1.8;c.stroke(P('M'+(q+s*36)+' '+(y1+4)+'Q'+(q+s*6)+' '+(y1+12)+' '+q+' '+(y1+48)))}
      const s0=x-14,s1=x+w+14,ff=g?s1:s0;poly(c,[[ff,yb],rec(ff,yb,.06),rec(ff,LV+8,.06),[ff,LV+8]],'#ee8450');poly(c,[[s0,yb],[s1,yb],rec(s1,yb,.05),rec(s0,yb,.05)],'#c07468');mur(c,s0,yb,s1-s0,46,{seed:75+i,h:15,w:[18,34],cols:['#6e3450','#c0583c'],cl:CL,fo:FO});rect(c,s0,yb,s1-s0,2,'rgba(255,232,196,.85)')});
    poly(c,[[a,y1+2],[b,y1+2],rec(b,y1+2,.05),rec(a,y1+2,.05)],'#b85e58');ligne(c,[rec(a,y1+2,.05),rec(b,y1+2,.05)],'rgba(255,214,170,.7)',1.8);
    const am=new Path2D();am.rect(a,y0,b-a,y1-y0+3);for(let x=a+34;x<b-20;x+=50)am.ellipse(x,(y0+y1)/2+4,16,11,0,0,TAU);c.fillStyle=lg(c,0,y0,0,y1,[[0,'#2a1a46'],[1,'#4c2648']]);c.fill(am,'evenodd');
    for(let x=a+34;x<b-20;x+=50){c.strokeStyle='#ff9e72';c.globalAlpha=.6;c.lineWidth=2;c.beginPath();c.ellipse(x,(y0+y1)/2+4,16,11,0,.25,2.9);c.stroke();c.globalAlpha=1;c.fillStyle='#93536a';for(const q of [y0+11,y1-5]){c.beginPath();c.arc(x+25,q,2.2,0,TAU);c.fill()}rect(c,x+23.6,y0+8,2.8,y1-y0-12,'#23143c')}
    rect(c,a-4,y0-3,b-a+8,9,'#3c2552');rect(c,a-4,y0-3,b-a+8,2,'rgba(190,176,226,.6)');rect(c,a-4,y1-5,b-a+8,9,'#40204a');rect(c,a-4,y1+2,b-a+8,2.6,'#ffa274');
    {const g=lg(c,300,0,540,0,[[0,'rgba(196,196,250,0)'],[.5,'rgba(206,206,255,.75)'],[1,'rgba(196,196,250,0)']]);c.fillStyle=g;c.fillRect(300,y0-3.4,240,2.8)}
    rect(c,b-10,y0-18,14,20,'#2c1840');rect(c,b-10,y0-18,14,2,'rgba(190,176,226,.5)')}
  /* ---- 6. voûte de roche ; la brèche : par où le pont est tombé. On y voit la nuit, son bord prend la lune ---- */
  const BR=[[330,-34],[322,4],[346,20],[340,42],[372,58],[398,50],[420,70],[448,54],[470,60],[492,34],[486,14],[512,-4],[508,-34]];
  function voute(c){
    const nap=(y,am,st,col,rim,ra,sd,trou)=>{const q=rnd(sd),v=[],n=Math.ceil(LX/st)+1;for(let i=0;i<=n;i++){const x=GX+i*st,f=(x>830&&x<1066)?-46:0;v.push([x,y+f+q()*am]);if(q()<(sd===9&&x>160&&x<830?.22:.55)&&!(x>826&&x<1070)&&!(x>296&&x<530)){const h=30+q()*am*2;v.push([x+st*.32,y+f+am*.4+h*.3],[x+st*.44,y+f+am*.5+h],[x+st*.56,y+f+am*.35+h*.24])}}
      const p=new Path2D();p.moveTo(GX-4,-40);v.forEach(e=>p.lineTo(e[0],e[1]));p.lineTo(DX+40,-40);p.closePath();if(trou)p.addPath(tr(BR));c.fillStyle=col;c.fill(p,'evenodd');c.save();c.clip(p,'evenodd');for(let i=0;i<v.length-1;i++){const a=v[i],b=v[i+1];if(b[1]<a[1]-6||q()<.5)poly(c,[a,b,[b[0]+6,b[1]-20-q()*18],[a[0]-4,a[1]-16-q()*22]],rim+(ra*(.3+q()*.6))+')')}
      B(c,null,[GX,-20,LX,y+30],70,'rgba(130,84,140,.12)',sd+1,.2,56,6);B(c,null,[GX,-20,LX,y+40],60,'rgba(8,3,20,.2)',sd+2,.3,60,8);ligne(c,v,rim+ra+')',2.6);c.restore()};
    nap(82,34,58,'#2d1a48','rgba(255,150,120,',.24,5,0);
    /* le ciel par la brèche, puis la voûte percée */
    const b=tr(BR);c.fillStyle=lg(c,0,-34,0,72,[[0,'#33407e'],[1,'#7a7ab8']]);c.fill(b);dans(c,b,()=>{const q=rnd(3);for(let i=0;i<16;i++)rect(c,330+q()*180,-30+q()*70,1.8,1.8,'rgba(255,250,255,.9)');poly(c,[[322,72],[420,30],[512,46],[512,80],[322,80]],'rgba(170,150,206,.35)')});
    nap(50,30,46,'#140c28','rgba(255,146,108,',.34,9,1);
    /* lèvres de pierre : claveaux du pont encore pris dans la roche, liseré froid */
    for(let i=1;i<BR.length-2;i++){const a=BR[i],e=BR[i+1],m=[(a[0]+e[0])/2,(a[1]+e[1])/2],o=[m[0]-418,m[1]+30],l=Math.hypot(...o),n=[o[0]/l*13,o[1]/l*13];poly(c,[a,e,[e[0]+n[0],e[1]+n[1]],[a[0]+n[0],a[1]+n[1]]],i%2?'#453a6e':'#39305f');ligne(c,[a,e],i%3?'#c9c8f6':'#9b98d8',2.4);ligne(c,[[a[0],a[1]],[a[0]+n[0],a[1]+n[1]]],'rgba(10,6,28,.7)',1.6)}}
  /* ---- 7. le mur de la chaîne ---- */
  function murG(c){const x1=150,y1=592;{const d=.055,a=rec(x1,20,d),b=rec(x1,y1,d),p=tr([[x1,20],a,b,[x1,y1]]);c.fillStyle=lg(c,0,60,0,y1,[[0,'#3a2048'],[.5,'#a04e54'],[1,'#ff9054']]);c.fill(p);dans(c,p,()=>{for(let y=40;y<y1;y+=30){const q=rec(x1,y,d);ligne(c,[[x1,y],q],'rgba(50,10,34,.55)',1.6)}});ligne(c,[a,b],'rgba(255,226,180,.75)',2)}
    mur(c,GX,10,x1-GX,y1-10,{seed:83,h:30,w:[40,74],cols:['#1d1434','#5c2a3e'],cl:CL,fo:FO,lum:'d',ar:.7});
    rect(c,GX,242,x1-GX+8,15,'#5c3152');rect(c,GX,242,x1-GX+8,2,'rgba(196,184,232,.5)');rect(c,GX,255,x1-GX+8,2.4,'#f09068');for(let x=22-52*Math.ceil(AX/52);x<x1;x+=52){poly(c,[[x-10,257],[x+10,257],[x+7,274],[x-7,274]],'#3b2040');rect(c,x-7,272,14,2.4,'#e08460')}
    poly(c,[[44,308],[104,308],[117,325],[117,369],[104,385],[44,385],[31,369],[31,325]],'#170a20');poly(c,[[48,314],[100,314],[111,328],[111,366],[100,379],[48,379],[37,366],[37,328]],'#3d2138');poly(c,[[48,314],[100,314],[111,328],[104,328],[96,320],[52,320],[44,328],[37,328]],'#6f4c6c');poly(c,[[37,366],[48,379],[100,379],[111,366],[111,340],[105,364],[97,373],[51,373]],'#b06050');[[50,329],[98,329],[50,365],[98,365]].forEach(([x,y])=>{c.fillStyle='#8c5060';c.beginPath();c.arc(x,y,4.6,0,TAU);c.fill();c.fillStyle='#ffc498';c.beginPath();c.arc(x+1,y+1.4,2,0,TAU);c.fill()});
    [[[31,325],[16,310],[21,292],[12,278]],[[117,369],[134,386],[129,406],[142,432]],[[60,385],[50,404],[56,420]]].forEach(l=>{ligne(c,l,'#120718',3);ligne(c,l.map(q=>[q[0]+1.6,q[1]+1]),'rgba(255,170,126,.4)',1)});
    rect(c,GX,y1-20,x1-GX+12,20,'#6c3248');rect(c,GX,y1-20,x1-GX+12,2,'rgba(255,206,164,.65)');rect(c,GX,y1-2,x1-GX+30,4,'rgba(8,2,18,.5)')}
  const monde=c=>{c.translate(0,OY);c.scale(Z,Z)};
  function fond(c){monde(c);roche(c);nef(c);murFond(c);
    c.fillStyle=lg(c,0,150,0,560,[[0,'rgba(150,86,140,.04)'],[.6,'rgba(206,110,116,.16)'],[1,'rgba(255,158,108,.3)']]);c.fillRect(GX,0,LX,565);
    passerelle(c);ateliers(c);c.fillStyle=lg(c,0,430,0,575,[[0,'rgba(255,150,104,0)'],[1,'rgba(255,168,112,.34)']]);c.fillRect(GX,430,LX,146);
    /* halo mat du four sur la brume : il détache le Colosse */
    c.save();c.translate(900,420);c.scale(1,.8);const g=c.createRadialGradient(0,0,40,0,0,400);g.addColorStop(0,'rgba(255,190,140,.40)');g.addColorStop(1,'rgba(255,160,120,0)');c.fillStyle=g;c.fillRect(-420,-420,840,700);c.restore();
    lac(c);four(c);c.fillStyle='rgba(214,112,104,.13)';c.fillRect(700,60,DX-700,500);pont(c);voute(c);murG(c)}
  /* ---- rebord et tronçon du pont : dessus froid (la brèche), flanc brûlant (la lave) ---- */
  function reb(c){const E=QEDGE,F=QFLOOR,L=QLAKE,N0=F+40,V=[520,300],x0=QH[0]-52,x1=QH[0]+64,ty=QH[1]+44,L0=-6-X,fx=(x,y)=>V[0]+(x-V[0])*(y-V[1])/(N0-V[1]),r=rnd(61);
    const top=tr([[L0,F],[E-4,F],[E-22,N0],[L0,N0]]);c.fillStyle=lg(c,0,F,0,N0,[[0,'#6d4a72'],[.4,'#4d3054'],[1,'#33203f']]);c.fill(top);
    dans(c,top,()=>{const rg=[F,F+7,F+16,F+27,N0];for(let j=0;j<4;j++){const y0=rg[j],y1=rg[j+1],pas=52+j*9;for(let x=-((j*31)%pas)-pas*(4+Math.ceil(X*2.4/pas));x<E+pas*3;x+=pas){const a=fx(x,y0),b=fx(x+pas,y0),d=fx(x+pas,y1),e=fx(x,y1),m=(a+b+d+e)/4,k=Math.max(0,1-Math.abs(m-262)/150),w=Math.max(0,1-(E-m)/120),v=r();
          poly(c,[[a+1,y0+1],[b-1,y0+1],[d-1.5,y1-1],[e+1.5,y1-1]],k>.1&&w<.62?'rgba(198,190,246,'+(.10+.3*k+.08*v)+')':'rgba('+(v<.5?'16,6,34':'170,110,150')+','+(.08+.14*v)+')');if(w>0)poly(c,[[a+1,y0+1],[b-1,y0+1],[d-1.5,y1-1],[e+1.5,y1-1]],'rgba(255,126,66,'+(.12+.42*w)+')');
          ligne(c,[[a,y0],[e,y1]],'rgba(16,6,28,.7)',1+j*.25);ligne(c,[[a+2,y0+1],[b-2,y0+1]],'rgba(232,218,255,'+(.12+.4*k)+')',1)}rect(c,L0,y1-1,E-L0,1+j*.25,'rgba(16,6,28,.7)')}
      rect(c,L0,F,E-L0,6,'rgba(12,4,26,.5)');B(c,null,[L0,F,E-L0,40],70,'rgba(16,6,34,.16)',63,.03,34,3.4);[[x0+30,F+18],[x0-8,F+24],[x0-40,F+20],[x0-78,F+31]].reduce((a,b)=>{ligne(c,[a,b],'rgba(10,3,20,.8)',1.8);return b});c.fillStyle='rgba(12,4,28,.45)';c.beginPath();c.ellipse((x0+x1)/2-14,F+22,112,11,0,0,TAU);c.fill()});
    poly(c,[[E-22,N0],[E-4,F],[E-1,L+6],[E-14,H+6],[E-22,H+6]],'#e0683a');poly(c,[[E-22,N0+30],[E-6,F+34],[E-14,H+6],[E-22,H+6]],'#ff9a4c');ligne(c,[[E-4,F],[E-22,N0]],'#ffd9a0',2);for(let y=N0+14;y<H;y+=15)ligne(c,[[E-22,y],[E-5,y-22]],'rgba(110,24,28,.6)',1.4);
    mur(c,L0,N0,E-22-L0,H+6-N0,{seed:65,h:15,w:[30,58],cols:['#38203f','#170a1f'],cl:'214,170,210',fo:FO,lum:'d',ar:.8});rect(c,L0,N0-1,E-22-L0,6,'#8c6488');rect(c,L0,N0-1,E-22-L0,2,'rgba(242,226,255,.75)');rect(c,L0,N0+5,E-22-L0,3,'rgba(10,3,20,.6)');
    /* tronçon */
    const by=F+20,t0=ty-10,t1=ty+10;
    const cail=(x,y,w,h,s)=>{const k=rnd(s),p=[[x-w,y],[x-w*(.7+k()*.2),y-h*(.5+k()*.3)],[x-w*.2,y-h*(.9+k()*.2)],[x+w*(.4+k()*.3),y-h*(.8+k()*.2)],[x+w,y-h*(.2+k()*.3)],[x+w*.9,y]],m=[x+w*.1,y-h*.42];poly(c,p,'#38213f');poly(c,[p[0],p[1],m,p[5]],'#2a1734');poly(c,[p[1],p[2],p[3],m],'#8f7aa8');poly(c,[p[3],p[4],p[5],m],'#d8683f');ligne(c,[p[1],p[2],p[3]],'rgba(240,228,255,.75)',1.2);ligne(c,[p[3],p[4]],'rgba(255,206,140,.8)',1.2)};
    [[x0-30,F+8,13,12,3],[x1+24,F+9,10,9,4],[x0-58,F+7,8,7,5]].forEach(a=>cail(...a));
    const fl=tr([[x1,t1],[x1+12,t0+1],[x1+13,by-14],[x1+2,by]]);c.fillStyle=lg(c,0,t0,0,by,[[0,'#a4545a'],[.5,'#dc6a40'],[1,'#ff9c50']]);c.fill(fl);dans(c,fl,()=>{for(let y=t1+24;y<by;y+=20)ligne(c,[[x1,y],[x1+13,y-17]],'rgba(80,16,30,.6)',1.6)});ligne(c,[[x1+12,t0+1],[x1+13,by-14]],'#ffe2ac',1.8);
    const A0=[x0-6,t1+52],A1=[x0+44,t1+58],A2=[x0+48,by],fc=new Path2D();[[x1+2,by],[x1,t1],[x0,t1],[x0-2,t1+12],[x0+7,t1+12],[x0+7,t1+32],[x0-6,t1+32],A0].forEach((p,i)=>i?fc.lineTo(p[0],p[1]):fc.moveTo(p[0],p[1]));fc.quadraticCurveTo(A1[0],A1[1],A2[0],A2[1]);fc.closePath();
    dans(c,fc,()=>{mur(c,x0-10,t1,x1-x0+14,by-t1,{seed:77,h:20,w:[24,44],cols:['#54395f','#6c3044'],cl:'236,196,220',fo:FO,lum:'d',ar:.9});c.fillStyle=lg(c,0,by-64,0,by,[[0,'rgba(255,120,60,0)'],[1,'rgba(255,120,60,.36)']]);c.fillRect(x0-10,by-64,x1-x0+14,64);
      const pt=u=>{const p=qb(A0,A1,A2,u),e=qb(A0,A1,A2,Math.min(1,u+.02)),f=qb(A0,A1,A2,Math.max(0,u-.02)),dx=e[0]-f[0],dy=e[1]-f[1],l=Math.hypot(dx,dy)||1;return[p,[p[0]+dy/l*16,p[1]-dx/l*16]]};for(let i=0;i<5;i++){const a=pt(i/5+.01),b=pt((i+1)/5-.01);poly(c,[a[0],b[0],b[1],a[1]],['#7a4f74','#684264','#8a5c7c'][i%3]);ligne(c,[a[1],b[1]],'rgba(244,220,240,.5)',1.2)}
      LB.fx.fente(c,LB.fx.casse([[x1-30,t1],[x1-34,t1+18],[x1-25,t1+36],[x1-31,t1+60]],8,4,31),(j,u)=>2.6*Math.pow(1-u,.6)+.4,['#190a20','#5a3956','rgba(244,214,236,.5)'],33,1)});
    c.strokeStyle='#ff9a5c';c.lineWidth=2;c.beginPath();c.moveTo(A0[0],A0[1]);c.quadraticCurveTo(A1[0],A1[1],A2[0],A2[1]);c.stroke();
    poly(c,[[x0-2,t1+1],[x1+2,t1+1],[x1+2,t1+12],[x0+3,t1+12],[x0,t1+7]],'#8a6690');rect(c,x0+3,t1+12,x1-x0-1,3,'rgba(12,4,24,.6)');poly(c,[[x1+2,t1+1],[x1+14,t0+2],[x1+14,t0+13],[x1+2,t1+12]],'#e88458');
    const ds=tr([[x0,t1],[x0+9,t0],[x1+12,t0+1],[x1,t1]]);c.fillStyle='#8878ac';c.fill(ds);dans(c,ds,()=>{for(let i=0;i<4;i++){const a=x0+i*29,b=x0+9+i*29.6;poly(c,[[a,t1],[a+28,t1],[b+28.6,t0],[b,t0]],['rgba(236,228,255,.34)','rgba(60,40,96,.2)','rgba(236,228,255,.22)','rgba(255,150,96,.34)'][i]);ligne(c,[[a,t1],[b,t0]],'rgba(20,8,36,.7)',1.4)}rect(c,x0,t0+9,x1-x0+14,1.4,'rgba(20,8,36,.55)');rect(c,x0,t0+10.4,x1-x0+14,1,'rgba(246,238,255,.4)')});ligne(c,[[x0,t1],[x1,t1]],'rgba(250,240,255,.9)',2);
    [[x0+2,by-6,20,30,21],[x0+30,by-4,18,26,22],[x0-22,by+1,17,18,23],[x0+20,by+4,15,16,11],[x0-4,by+7,13,13,12],[x0+46,by+6,10,10,13],[x0-40,by+8,11,9,14],[x0+18,by+9,8,6,15],[x1+14,by+3,7,6,16],[x1-8,by+7,6,5,17],[x0-58,by+8,6,5,18]].forEach(a=>cail(...a))}
  /* avant-plan : dents de basalte à facettes, liseré de lave */
  function devant(c){const roc=(x,y,w,h,s)=>{const r=rnd(s),n=5,p=[[x-w/2,H+6]];for(let i=0;i<=n;i++){const u=i/n;p.push([x-w/2+w*(.08+.84*u),y+h*(.55*Math.abs(u-.42)*1.6+r()*.18)])}p.push([x+w/2,H+6]);poly(c,p,'#150b22');for(let i=1;i<=n;i++){const a=p[i],b=p[i+1];poly(c,[a,b,[b[0]-w*.04,H+6],[a[0]+w*.05,H+6]],i%2?'#24122f':'#1b0e28');poly(c,[a,b,[b[0]-2,b[1]+7],[a[0]+3,a[1]+9]],i<n*.55?'#6d3042':'#a84a3a')}ligne(c,p.slice(1,-1),'rgba(255,170,104,.75)',1.8)};
    roc(XR_-40,462,150,84,5);roc(XR_-118,498,70,46,8);roc(528,500,96,44,11);roc(596,514,54,30,13)}
  const XL_=-X,XR_=W+X;
  /* roue dentée en fer : une face (biseaux, boulons) et une tranche, cuites ; roueVol les monte en volume, lumière fixe venue de droite */
  function roue(n,R,ri,m,bras,col,cote,k){const S=2*R+12,face=LB.cacheLayer(S,S,c=>{c.translate(S/2,S/2);c.fillStyle=col;const p=new Path2D();for(let i=0;i<n;i++){const a=i/n*TAU,d=TAU/n;[[-.30,ri+m],[-.2,R],[.2,R],[.30,ri+m]].forEach(([u,q])=>p.lineTo(Math.cos(a+u*d)*q,Math.sin(a+u*d)*q))}p.closePath();p.moveTo(ri*.8,0);p.arc(0,0,ri*.8,0,TAU,true);c.fill(p,'evenodd');
      {c.strokeStyle='rgba(214,170,190,.22)';c.lineWidth=R*.016;c.stroke(p)}
      for(let i=0;i<bras;i++){c.save();c.rotate(i/bras*TAU);poly(c,[[-R*.075,-R*.1],[R*.075,-R*.1],[R*.115,-ri*.84],[-R*.115,-ri*.84]],col);{poly(c,[[-R*.075,-R*.1],[-R*.028,-R*.1],[-R*.05,-ri*.81],[-R*.115,-ri*.81]],'rgba(8,3,20,.4)');poly(c,[[R*.04,-R*.1],[R*.075,-R*.1],[R*.115,-ri*.81],[R*.072,-ri*.81]],'rgba(220,176,190,.22)')}c.restore()}c.beginPath();c.arc(0,0,R*.21,0,TAU);c.fill();
      for(let i=0;i<bras*2;i++){const a=(i+.5)/(bras*2)*TAU,q=(ri+m+ri*.8)/2,x=Math.cos(a)*q,y=Math.sin(a)*q,b=R*.034;c.fillStyle='rgba(8,3,20,.6)';c.beginPath();c.arc(x-b*.3,y+b*.3,b*1.15,0,TAU);c.fill();c.fillStyle='#6d5070';c.beginPath();c.arc(x,y,b,0,TAU);c.fill();c.fillStyle='rgba(255,208,190,.55)';c.beginPath();c.arc(x+b*.3,y-b*.2,b*.4,0,TAU);c.fill()}},{k});
    /* la tranche : le même contour, en tracé (rien à recopier à chaque image) */const t=new Path2D();for(let i=0;i<n;i++){const a=i/n*TAU,d=TAU/n;[[-.30,ri+m],[-.2,R],[.2,R],[.30,ri+m]].forEach(([u,q])=>t.lineTo(Math.cos(a+u*d)*q,Math.sin(a+u*d)*q))}t.closePath();t.moveTo(ri*.8,0);t.arc(0,0,ri*.8,0,TAU,true);
    /* les rayons et le moyeu ont leur tranche aussi ; rien ne se chevauche */for(let i=0;i<bras;i++){const a=i/bras*TAU,C=Math.cos(a),S_=Math.sin(a);[[-R*.08,-R*.209],[R*.08,-R*.209],[R*.113,-ri*.8],[-R*.113,-ri*.8]].forEach(([x,y],j)=>t[j?'lineTo':'moveTo'](x*C-y*S_,x*S_+y*C));t.closePath()}t.moveTo(R*.21,0);t.arc(0,0,R*.21,0,TAU);
    return{face,tranche:t,cote,R,ri,m,S}}
  /* D : taille à l'écran ; ombre sur le mur, épaisseur vers la gauche, face, puis le jour et le moyeu qui ne tournent pas */
  function roueVol(c,W,x,y,D,ang){const q=D/W.S,R=W.R*q,ep=R*.13,t=(dx,dy,a)=>{c.save();c.translate(x+dx,y+dy);c.rotate(ang);c.scale(q,q);c.globalAlpha*=a;c.fillStyle=W.cote;c.fill(W.tranche,'evenodd');c.restore()};
    t(-ep*1.9,ep*1.3,.42);for(let i=3;i>0;i--)t(-ep*i/3,ep*.4*i/3,1);c.save();c.translate(x,y);c.rotate(ang);c.drawImage(W.face,-D/2,-D/2,D,D);c.restore();
    const an=(W.ri+W.m+W.ri*.8)/2*q,g=c.createLinearGradient(x-R,y-R*.4,x+R,y+R*.5);g.addColorStop(0,'rgba(10,4,24,.5)');g.addColorStop(.5,'rgba(10,4,24,0)');g.addColorStop(1,'rgba(255,164,112,.34)');c.strokeStyle=g;c.lineWidth=(W.ri+W.m-W.ri*.8)*q;c.beginPath();c.arc(x,y,an,0,TAU);c.stroke();
    for(const [r,d,col] of [[W.ri*.8*q,1.2,'rgba(255,170,124,.55)'],[(W.ri+W.m)*q,-1.2,'rgba(200,188,236,.35)']]){c.strokeStyle=col;c.lineWidth=R*.02;c.beginPath();c.arc(x,y,r,d>0?2:-1,d>0?4.3:1.1);c.stroke()}
    c.fillStyle='rgba(8,3,20,.55)';c.beginPath();c.arc(x-R*.035,y+R*.035,R*.19,0,TAU);c.fill();const h=c.createRadialGradient(x+R*.07,y-R*.05,0,x,y,R*.18);h.addColorStop(0,'#a9788a');h.addColorStop(.5,'#5a3a5c');h.addColorStop(1,'#22122e');c.fillStyle=h;c.beginPath();c.arc(x,y,R*.17,0,TAU);c.fill();c.fillStyle='#1a0e28';c.beginPath();c.arc(x,y,R*.06,0,TAU);c.fill()}

  const croute=s=>LB.cacheLayer(130,34,c=>{const r=rnd(s),n=9,p=[],q=[];for(let i=0;i<n;i++){const a=i/n*TAU,k=.74+r()*.3;p.push([65+Math.cos(a)*56*k,15+Math.sin(a)*10*k])}q.push(...p.map(e=>[e[0],e[1]+5]));poly(c,p.map(e=>[65+(e[0]-65)*1.06,18+(e[1]-15)*1.25+3]),'rgba(255,236,170,.75)');poly(c,q,'#7a2426');poly(c,p,'#3a1628');poly(c,[p[5],p[6],p[7],p[8],[65,14]],'#5e2a3a');ligne(c,[[65-30,12],[60,15],[74,11],[96,16]],'#ff8a3a',1.4);ligne(c,[[60,15],[66,22]],'#ff8a3a',1.2);ligne(c,p.slice(5).concat([p[0]]),'rgba(255,150,104,.6)',1.2)},{k:LB.dpr});
  let L=null;
  LB.mem.set('c1-foundry-fond',{uses:['p2','menu'],free:()=>{if(L)for(const k in L)[].concat(L[k]).forEach(q=>LB.mem.zero((q.face||q).e||q.face||q));L=IT=null}});
  let IT=null;   /* cuisson en cours (LB.prep) : build() la finit */
  function build(){LB.mem.use('c1-foundry-fond');if(L&&!IT)return L;for(const _ of IT||cuisson());return L}
  function prepare(){if(!L)IT=cuisson();return IT||[][Symbol.iterator]()}
  function* cuisson(){LB.mem.use('c1-foundry-fond');const k=LB.dpr;L={};L.fond=bande(XL_,0,XR_,476,fond,Math.min(k,1.5));yield;L.reb=bande(XL_,320,370,H,reb,k);yield;L.av=bande(480,452,XR_,H,devant,k);yield;L.cog=roue(16,124,96,8,5,'#33233f','#120920',k*.7);yield;L.rou=roue(14,72,54,6,5,'#5a345e','#241232',k*.8);yield;L.cr=[3,5,8,12].map(croute);yield;L.br=DK.puff('255,176,124');yield;L.cuve=[0,1].map(cuve);yield;L.sta=LB.cacheLayer(40,110,stal,{k});IT=null}
  /* stalactite d'où tombe la goutte */
  function stal(c){poly(c,[[2,0],[38,0],[27,58],[20,104],[13,54]],'#1a1030');poly(c,[[13,54],[20,104],[21,20],[8,20]],'#53304f');poly(c,[[27,58],[20,104],[22,40]],'#0f081f');ligne(c,[[9,30],[13,54],[20,104]],'rgba(255,160,116,.6)',1.4)}
  /* creuset : cuve de fonte cerclée, bec, bain */
  function cuve(pl){return LB.cacheLayer(200,140,c=>{c.translate(104,66);const hw=y=>66-(y+42)*.17-(y>40?(y-40)*.75:0),st=['#ff9c62','#c8604c','#874450','#5e3050','#442448','#331b3e','#26142f','#1c0e26'],N=st.length;st.forEach((q,i)=>{const a=-1+2*i/N,b=a+2/N+.01,p=[],z=[];for(const y of [-42,-10,20,40,52,60]){p.push([a*hw(y),y+4*(1-a*a)]);z.push([b*hw(y),y+4*(1-b*b)])}poly(c,[...p,...z.reverse()],q)});
      [-26,20].forEach(y=>{const w=hw(y)+2;c.fillStyle='#24132e';c.beginPath();c.moveTo(-w,y);c.quadraticCurveTo(0,y+9,w,y);c.lineTo(w-1,y+12);c.quadraticCurveTo(0,y+21,-w+1,y+12);c.fill();c.strokeStyle='#ffa670';c.lineWidth=1.8;c.beginPath();c.moveTo(-w+1,y+12);c.quadraticCurveTo(-w*.3,y+19,w*.35,y+18);c.stroke();[-46,-16,16,46].forEach(x=>{c.fillStyle=x<0?'#ffc08c':'#7c4a5c';c.beginPath();c.arc(x,y+9-Math.abs(x)*.05,2.8,0,TAU);c.fill()})});
      B(c,P('M-66 -42H66L50 46L34 60H-34L-50 46Z'),[-66,-42,132,100],26,'rgba(255,180,130,.12)',5,1.5,24,4);
      poly(c,[[-76,-56],[76,-56],[74,-40],[-74,-40]],'#38203f');rect(c,-76,-56,152,3,'rgba(255,220,180,.8)');rect(c,-74,-42,148,2.4,'#ff9c66');poly(c,[[-76,-56],[-99,-46],[-94,-41],[-72,-40]],'#6e3a4c');
      /* les pattes : la même fonte que les cercles, elles sortent du cercle du haut, montent par-dessus le bord et finissent en œil (38-p2-render.js y passe la manille) */
      const oreilles=()=>[-60.5,60.5].forEach(x=>{const g=x<0;c.fillStyle='#24132e';c.fill(P(`M${x-(g?3.5:8)} -24.5L${x-8} -42V-50Q${x-9} -64 ${x} -64Q${x+9} -64 ${x+8} -50V-42L${x+(g?8:3.5)} -24.5Z`));c.strokeStyle=g?'#ffa670':'#7c4a5c';c.lineWidth=1.8;c.stroke(P(`M${x-(g?3:7)} -26L${x-7} -42V-50Q${x-7.8} -62.6 ${x} -62.8`));c.fillStyle='#120716';c.beginPath();c.arc(x,-53.5,4.4,0,TAU);c.fill();c.fillStyle=g?'#ffc08c':'#7c4a5c';c.beginPath();c.arc(x,-36,2.8,0,TAU);c.fill()});
      if(pl){c.fillStyle='#ffae4c';c.beginPath();c.ellipse(-2,-56,68,6,0,0,TAU);c.fill();poly(c,[[-60,-59],[-98,-47],[-92,-43],[-50,-52]],'#ffc868');c.fillStyle='#fff0ba';c.beginPath();c.ellipse(-8,-56.6,48,3.4,0,0,TAU);c.fill()}oreilles()},{k:LB.dpr*.8})}
  /* ---- vie ---- */
  const lueur=(c,x,y,R,a0,a1,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.arc(x,y,R,a0,a1);c.stroke()};
  function brume(c,t){[[486,64,18,.20],[556,46,-26,.26]].forEach(([y,h,v,a],j)=>{const S=LX+700;for(let i=0;i<4;i++){const x=GX-350+(((i*.27+j*.11)*S+t*v)%S+S)%S,w=420+i*60;c.globalAlpha=a;c.drawImage(L.br,x-w/2,y-h/2,w,h)}});c.globalAlpha=1}
  function ambiance(c,t){
    for(let i=0;i<9;i++){const x=GX+((i*211+t*9*(1+i%3*.4))%LX),y=563+(i*13)%36,a=.5+.5*Math.sin(t*1.3+i*2);c.globalAlpha=.7*a;rect(c,x,y,(24+(i%3)*16)*(.6+(y-560)/50),2,'#fff2c4')}c.globalAlpha=1;
    /* wagonnet */
    if(!reduce){const tt=t%K.cart.every;if(tt<K.cart.dur){const x=190+(tt/K.cart.dur)*610,y=356,j=Math.sin(t*22)*.5;c.save();c.beginPath();c.rect(200,300,576,58);c.clip();poly(c,[[x-12,y-15+j],[x-7,y-23+j],[x+1,y-19+j],[x+8,y-24+j],[x+13,y-15+j]],'#e8804c');poly(c,[[x-7,y-23+j],[x+1,y-19+j],[x-3,y-15+j]],'#ffd694');poly(c,[[x-17,y-16+j],[x+17,y-16+j],[x+12,y-4+j],[x-12,y-4+j]],'#28143a');rect(c,x-17,y-16+j,34,2,'#c87c6c');poly(c,[[x-13,y-6+j],[x+13,y-6+j],[x+12,y-4+j],[x-12,y-4+j]],'#ff9c68');c.fillStyle='#120820';c.beginPath();c.arc(x-8,y-2,3.6,0,TAU);c.arc(x+8,y-2,3.6,0,TAU);c.fill();c.restore()}}
    brume(c,t);
    /* roue du pilier */
    {const x=250,y=262;poly(c,[[198,y-12],[x,y-9],[x,y+9],[198,y+12]],'#2c1640');poly(c,[[198,y+88],[198,y+70],[x-6,y+4],[x+6,y+12]],'#2c1640');rect(c,198,y-12,x-198,2.4,'rgba(200,188,236,.6)');roueVol(c,L.rou,x,y,156,t*.35);lueur(c,x,y,55,.15,2.5,'rgba(255,166,116,.9)',2.6);lueur(c,x,y,43,3.5,5.4,'rgba(255,150,104,.5)',1.8);lueur(c,x,y,55,3.8,5.2,'rgba(196,186,236,.55)',2);}
    [[420,154,92,0],[716,154,130,1.7],[1186,60,230,4.4]].forEach(([x,y,l,p])=>{const s=Math.sin(t*1.3+p)*9;fdBrin(c,x,y,-Math.atan(s/l),l)});
    if(!reduce)LB.fx.braises(c,{n:9,life:2.8,rise:170,spread:100},t,946,520,.9,3.4,53);c.globalAlpha=1;
    /* poussière et cendre qui tombent de la brèche, froides */
    if(!reduce){c.fillStyle='#d9d6ff';for(let i=0;i<16;i++){const u=(t*(.035+(i%5)*.008)+i*.137)%1,x=352+(i*53)%136+Math.sin(t*.7+i*2)*14,y=60+u*330;c.globalAlpha=.75*Math.sin(u*Math.PI);const s=1.4+(i%3)*.8;c.fillRect(x,y,s,s)}c.globalAlpha=1}
    K.drip.forEach(([x,y,per,off])=>{c.drawImage(L.sta,x-20,y-104,40,110);if(reduce)return;const u=(t+off)%per,f=1.15,s=1.4;if(u<s){const k=u/s;c.fillStyle='#ffb868';c.beginPath();c.arc(x,y+2*k,1+3*k,0,TAU);c.fill()}else if(u<s+f){const k=(u-s)/f,q=y+3+(600-y-3)*k*k;poly(c,[[x,q-14-14*k],[x+3.4,q],[x,q+4],[x-3.4,q]],'#ff9a35');poly(c,[[x,q-6],[x+1.8,q],[x,q+2.5],[x-1.8,q]],'#fff0b0')}
      else if(u<s+f+.7){const k=(u-s-f)/.7;c.strokeStyle='rgba(255,240,180,'+(1-k)+')';c.lineWidth=3*(1-k)+.5;c.beginPath();c.ellipse(x,602,6+34*k,1.5+6*k,0,0,TAU);c.stroke();for(let j=-1;j<2;j+=2)poly(c,[[x+j*(6+18*k),594-22*Math.sin(k*3.14)],[x+j*(6+18*k)+3,598-22*Math.sin(k*3.14)],[x+j*(6+18*k),602-22*Math.sin(k*3.14)]],'#ffd070')}});
    roueVol(c,L.cog,34,168,260,-t*.16);lueur(c,34,168,101,-.1,1.5,'rgba(255,160,110,.7)',3);lueur(c,34,168,78,3.3,4.9,'rgba(255,150,104,.32)',2);lueur(c,34,168,103,4.6,5.9,'rgba(186,178,232,.5)',2.4)}
  /* lave du premier plan : dégradé mat du clair au rouge profond, courants, croûtes en volume qui dérivent (vite et grandes devant, lentes et petites au fond), bulles */
  const CR=(()=>{const r=rnd(29),a=[];for(let i=0;i<22;i++){const z=Math.pow(i/21,1.1);a.push({z,y:QLAKE+7+z*52,w:46+z*96+r()*24,u:r(),v:5+z*15,k:i%4})}return a})();
  /* ligne de surface du lac à l'abscisse x : la vague de tête de lave() */
  const surf=(x,t)=>QLAKE-1+Math.sin(x*.043+t*1.6)*2.6+Math.sin(x*.019-t*.96)*1.56;
  function lave(t){const c=ctx,x0=QEDGE-26,x1=XR_+4,w=x1-x0;c.save();c.beginPath();c.moveTo(QEDGE-3,QLAKE-8);c.lineTo(x1,QLAKE-8);c.lineTo(x1,H+4);c.lineTo(QEDGE-22,H+4);c.closePath();c.clip();
    const on=(dy,am,col,v,ph)=>{c.fillStyle=col;c.beginPath();c.moveTo(x0,H+4);for(let x=x0;x<=x1+24;x+=24)c.lineTo(x,QLAKE+dy+Math.sin(x*.043+t*v+ph)*am+Math.sin(x*.019-t*v*.6)*am*.6);c.lineTo(x1+24,H+4);c.closePath();c.fill()};
    on(-1,2.6,'#ffdc98',1.6,0);on(2.2,2.6,'#f9a54c',1.6,.2);on(8,3,'#e27435',1.3,1.4);on(20,4,'#bd4b2a',1.1,3);on(38,5,'#8c2f26',.9,1);
    /* reflet de la gueule du four */
    for(let i=0;i<9;i++){const y=QLAKE+5+i*7,s=26+i*7+Math.sin(t*2.1+i*1.7)*9;c.globalAlpha=.55-.05*i;c.fillStyle='#ffe6a4';c.beginPath();c.ellipse(738+Math.sin(t*1.1+i)*7,y,s,1.6,0,0,TAU);c.fill()}c.globalAlpha=1;
    for(const p of CR){const S=w+p.w*2,x=x0-p.w+((p.u*S-t*p.v)%S+S)%S,h=p.w*.26;c.drawImage(L.cr[p.k],x,p.y-h*.45+Math.sin(t*1.2+p.u*9)*1.2,p.w,h)}
    for(let i=0;i<7;i++){const u=(t*.55+i*.37)%1,z=((i*41)%50)/50,x=QEDGE+20+((i*131+Math.floor(t*.55+i*.37)*83)%570),y=QLAKE+10+z*46,r=(3+u*8)*(.7+z*.6);if(u<.82){c.fillStyle='#e8662a';c.beginPath();c.arc(x,y,r,Math.PI,TAU);c.fill();c.fillStyle='#ffd27a';c.beginPath();c.arc(x-r*.12,y,r*.74,Math.PI,TAU);c.fill();c.fillStyle='#fff6d0';c.beginPath();c.arc(x-r*.35,y-r*.42,r*.18,0,TAU);c.fill()}else{const k=(u-.82)/.18;c.strokeStyle='rgba(255,232,160,'+(1-k)+')';c.lineWidth=2;c.beginPath();c.ellipse(x,y,r*(1+k),r*.3*(1+k),0,0,TAU);c.stroke()}}
    c.restore()}
  /* back : fond, vie et creuset au repos, derrière le Colosse ; dessus : lave, rebord et avant-plan, devant lui ; fond(c) : le fond seul ; cuve : le creuset */
  function back(){build();const t=reduce?0:Q.time;pose(ctx,L.fond);MARQUES.fond(ctx,0,t);QR.geo=fdCrGeo(t);ctx.save();ctx.translate(0,OY);ctx.scale(Z,Z);ambiance(ctx,t);fdCrBack(ctx,t);ctx.restore();
    for(let i=0;i<22;i++){const u=(t*(.10+(i%5)*.025)+i*.137)%1,x=QEDGE+((i*97)%590)+Math.sin(u*9+i)*14,y=QLAKE-u*330,r=(1-u)*(2+(i%3)*.8);if(r>.4)poly(ctx,[[x,y-r*2],[x+r,y],[x,y+r],[x-r,y]],i%3?'#ff9a45':'#ffe8a4')}
    if(!(QR.rg&&Q.cn))FONTE.four(ctx,QR.cr)}   /* le trou que son corps a laissé dans le four (39-contre-fonte.js) */
  function dessus(){build();const t=reduce?0:Q.time,c=ctx;lave(t);MARQUES.fond(c,1,t);

    pose(c,L.reb);MARQUES.fond(c,2,t);fdRebordAnim(t);pose(c,L.av)}
  return{prepare,back,dessus,fond,surf,cuve:(c,p)=>{build();c.drawImage(L.cuve[p?1:0],-104,-66,200,140)}}})();
