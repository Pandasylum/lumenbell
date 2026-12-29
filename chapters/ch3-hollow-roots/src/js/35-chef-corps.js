/* ---------- Le chef aux ramures (C3, phase II ; il revient au réveil de la phase III) : corps, tissus, bâton. Planche validée docs/planches/c3-chef-ramures.html.
   Os de longueur constante (IK), pièces cuites une fois (bake) puis posées ; seuls les tissus, la mousse, les doigts libres, la sève et les liserés sont tracés à chaque image.
   Repères : hanche, épaules, mains, pieds des poses PO (38-p2-render.js). Lumière : lune derrière en haut à droite (liseré pâle), lanterne à gauche (touche chaude).
   RAM : ce que les autres fichiers appellent (36-chef-masse, 37-chef-sorts, 34-p2-boss, 38-p2-render). Dessin seul. ---------- */
const RAM={};
(()=>{
  const SAP=a=>'rgba(185,207,90,'+a+')';
  /* accord avec le fond : une seule recette pour toutes les matières. Les ombres prennent le bleu-vert de la nuit, les clairs l'or pâle de la lune ; ds : saturation retirée */
  RAM.acc=(P,ds,f)=>{const T=[['#0d2229',.42],['#17333a',.36],['#33494a',.24],['#8b8a63',.2],['#dccf9c',.26]],h=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));P.forEach((c,i)=>{const [t,k]=T[Math.min(4,i+(P.length===3?1:0))],z=h(t),a=h(c),g=a[0]*.3+a[1]*.59+a[2]*.11;P[i]='#'+a.map((v,j)=>{v=v+(g-v)*(ds||0);return Math.round(v+(z[j]-v)*k*(f||1)).toString(16).padStart(2,'0')}).join('')});return P};
  const C={ec:['#110a09','#271711','#4b2f1e','#7b5334','#b08350'],ecF:['#0d0908','#170f0c','#281a13','#3c2a1d','#57412b'],
    os:['#2b2519','#5b5038','#93865f','#c9bc8c','#efe6bf'],osF:['#1a1a14','#33342a','#535540','#77775a','#9a9a78'],
    ma:['#0c1510','#17241a','#293b28','#445c38','#84986a'],oc:['#4a3016','#8a6230','#c79a50','#f0cf8a'],enc:'#070504'};RAM.acc(C.ec,0,.45);RAM.acc(C.ecF,0,.6);RAM.acc(C.ma,0,.4);
  const LL=[.55,-.835],RM=a=>'rgba(232,232,190,'+a+')',WR=a=>'rgba(255,184,104,'+a+')';
  const cl=v=>v<0?0:v>1?1:v,mixn=(a,b,u)=>a+(b-a)*u,sm=v=>{v=cl(v);return v*v*(3-2*v)};
  const PC=new Map(),Pd=d=>{let p=PC.get(d);if(!p){p=new Path2D(d);PC.set(d,p)}return p};
  /* ---- pièces cuites ---- */
  const BK2=new Map();
  LB.mem.set('c3-ch',{uses:['p2','p3'],free:()=>{for(const s of BK2.values())if(s)LB.mem.zero(s.e);BK2.clear()}});
  const resOf=c=>{const m=c.getTransform();return Math.min(4,Math.max(1,Math.ceil(Math.hypot(m.a,m.b)/ZG*2-.02)/2))};
  /* la matière peinte : des touches de pinceau larges posées dans la forme cuite (jamais dehors), chaudes et claires en haut, froides et sombres en bas, comme les fonds et le Veilleur */
  function peint(q,key,b,S){if(S<900)return;let s=7;for(const ch of key)s=(s*31+ch.charCodeAt(0))%9973;const os=/mask|jaw|ant|bell/.test(key),w=Math.min(74,Math.sqrt(S)*.42),n=Math.min(70,Math.max(5,Math.round(S/(w*w)*1.6))),B=LB.da.brush;q.save();q.globalCompositeOperation='source-atop';
    B(q,null,b,n,os?'rgba(60,84,78,.06)':'rgba(16,44,52,.09)',s+1,.5,w,w*.22);B(q,null,[b[0],b[1],b[2],b[3]*.7],n,'rgba(232,196,132,.08)',s+5,-.45,w*.9,w*.16);q.restore()}
  RAM.peint=peint;
  function bake(c,key,box,fn){LB.mem.use('c3-ch');const r=resOf(c),kk=key+'|'+r;let s=BK2.get(kk);
    if(s===undefined){LB.prep.point();const e=document.createElement('canvas');e.width=Math.ceil(box[2]*r);e.height=Math.ceil(box[3]*r);const q=e.getContext('2d',{willReadFrequently:true});q.setTransform(r,0,0,r,-box[0]*r,-box[1]*r);q.lineCap=q.lineJoin='round';
      fn(q);peint(q,key,box,box[2]*box[3]);const W=e.width,H=e.height,d=new Uint32Array(q.getImageData(0,0,W,H).data.buffer);let x0=W,y0=H,x1=-1,y1=-1;
      for(let y=0;y<H;y++){const k=y*W;for(let i=0;i<W;i++)if(d[k+i]>>>24){if(i<x0)x0=i;if(i>x1)x1=i;if(y<y0)y0=y;y1=y}}
      if(x1<0)s=null;else{if(x0===0||y0===0||x1===W-1||y1===H-1)console.warn('pce: cadre trop petit',key);const o=document.createElement('canvas');o.width=x1-x0+1;o.height=y1-y0+1;o.getContext('2d').drawImage(e,-x0,-y0);
        s={e:o,x:box[0]+x0/r,y:box[1]+y0/r,w:o.width/r,h:o.height/r};s.L=paves(d,W,x0,y0,o.width,o.height,Math.round(20*r))}
      LB.mem.zero(e);BK2.set(kk,s)}
    if(!s)return;if(s.L){const m=c.getTransform();if(Math.abs(m.b)+Math.abs(m.c)<1e-6&&m.a>0){/* bords calés au pixel : pas de couture */const kx=m.a*s.w/s.e.width,ky=m.d*s.h/s.e.height,ox=m.a*s.x+m.e,oy=m.d*s.y+m.f,R=Math.round;c.save();c.setTransform(1,0,0,1,0,0);
      for(const [x,y,w,h] of s.L){const a=R(ox+x*kx),b=R(oy+y*ky),d=R(ox+(x+w)*kx),e=R(oy+(y+h)*ky);if(d>a&&e>b)c.drawImage(s.e,x,y,w,h,a,b,d-a,e-b)}c.restore();return}}
    c.drawImage(s.e,s.x,s.y,s.w,s.h)}
  /* grande pièce ajourée (ronces, racines) : seuls ses pavés pleins sont composés */
  function paves(d,W,x0,y0,w,h,C){if(w*h<60000)return null;const L=[];let ar=0;for(let y=0;y<h;y+=C){let a=-1;for(let x=0;x<w+C;x+=C){let on=false;if(x<w)for(let v=y;v<Math.min(h,y+C)&&!on;v++){const q=(v+y0)*W+x0;for(let z=x;z<Math.min(w,x+C);z++)if(d[q+z]>>>24){on=true;break}}if(on&&a<0)a=x;if(!on&&a>=0){const l=Math.min(w,x)-a,g=Math.min(h,y+C)-y;L.push([a,y,l,g]);ar+=l*g;a=-1}}}return ar<w*h*.8?L:null}
  const st=(c,d,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.stroke(typeof d==='string'?Pd(d):d)};
  /* pièce : aplat, plans nets et touches de pinceau dans la forme */
  function pi(c,d,fill,planes,T){const p=Pd(d);c.fillStyle=fill;c.fill(p);c.save();c.clip(p);
    if(planes)for(const [q,col] of planes){c.fillStyle=col;c.fill(Pd(q))}
    if(T)LB.da.matiere(c,p,d,T);c.restore()}
  const TB={lum:'rgba(176,132,84,.10)',omb:'rgba(6,3,4,.10)',froid:'rgba(120,150,130,.05)',acc:'rgba(236,206,150,.10)'},
    TM={lum:'rgba(140,170,96,.10)',omb:'rgba(2,8,6,.12)',froid:'rgba(120,160,150,.05)',acc:'rgba(200,214,140,.10)'},
    TO={lum:'rgba(255,240,196,.10)',omb:'rgba(40,28,16,.07)',froid:'rgba(90,120,120,.05)',acc:'rgba(255,246,214,.12)'};
  /* ---- branches fondues : un groupe de rubans effilés dont les jonctions se soudent (ombre, masse, clair, arête, l'un après l'autre pour tout le groupe) ---- */
  const spl=(P,n)=>{const R=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],d=P[i+1],e=P[Math.min(P.length-1,i+2)];for(let k=0;k<n;k++){const u=k/n,u2=u*u,u3=u2*u;R.push([0,1].map(z=>.5*(2*b[z]+(d[z]-a[z])*u+(2*a[z]-5*b[z]+4*d[z]-e[z])*u2+(3*b[z]-a[z]-3*d[z]+e[z])*u3)))}}R.push(P[P.length-1]);return R};
  function band(c,P,w,off,k,col){const n=P.length-1,A=[],B=[];for(let i=0;i<=n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,dt=nx*LL[0]+ny*LL[1],W=w(i/n)/2,o=W*off*dt,x=P[i][0]+nx*o,y=P[i][1]+ny*o,h=W*k;A.push([x+nx*h,y+ny*h]);B.push([x-nx*h,y-ny*h])}
    c.fillStyle=col;c.beginPath();c.moveTo(A[0][0],A[0][1]);for(const q of A)c.lineTo(q[0],q[1]);for(let i=n;i>=0;i--)c.lineTo(B[i][0],B[i][1]);c.closePath();c.fill();return[A,B]}
  const wf=(a,b,p)=>u=>mixn(a,b,Math.pow(u,p||1));
  function edge(c,P,w,al,lw,m){const n=P.length-1;let on=false;c.strokeStyle=RM(al);c.lineWidth=lw;c.beginPath();for(let i=0;i<=n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,dt=nx*LL[0]+ny*LL[1];if(Math.abs(dt)<(m||.25)){on=false;continue}const s=Math.sign(dt)*w(i/n)/2*.94,x=P[i][0]+nx*s,y=P[i][1]+ny*s;on?c.lineTo(x,y):c.moveTo(x,y);on=true}c.stroke()}
  function grp(c,L,pal,o){o=o||{};for(const b of L)band(c,b.P,b.w,0,1,pal[o.d0==null?1:o.d0]);
    for(const b of L)band(c,b.P,b.w,.26,.72,pal[2]);for(const b of L)band(c,b.P,b.w,.5,.36,pal[3]);
    if(o.hi!==0)for(const b of L)band(c,b.P,u=>b.w(u),.68,.12,pal[4]);
    if(o.rim)for(const b of L)edge(c,b.P,b.w,o.rim,o.rw||1.2)}
  RAM.kit={C,pi,st,spl,band,edge,grp,wf,bake,RM,TB,sm,cl,Pd};

  /* ================= PIÈCES ================= */
  /* bras : os vers +x, de l'articulation (0,0) à la suivante */
  const UA=74,FA=72,TH=82,SH=80;
  const upArm=(f)=>c=>{const E=f?C.ecF:C.ec;
    pi(c,'M-12 -17C-2 -23 18 -22 34 -18C50 -14 64 -13 78 -12C84 -6 84 7 78 12C62 14 48 16 32 18C14 21 -4 20 -13 15C-19 6 -19 -8 -12 -17Z',E[1],[
      ['M-12 -9C8 -15 34 -12 80 -7L80 5C50 7 10 12 -14 7Z',E[2]],['M-6 -7C14 -11 42 -8 76 -5L76 0C44 0 12 3 -8 1Z',E[3]]],TB);
    /* fibres de bois qui s'enroulent */
    for(const d of['M4 -19C22 -10 34 2 44 15','M22 -20C36 -10 50 0 60 13','M44 -16C54 -8 64 0 72 11'])st(c,d,'rgba(8,4,4,.5)',2.2);
    for(const d of['M6 -19C24 -10 36 1 46 14','M24 -20C38 -10 52 0 62 12'])st(c,d,'rgba(200,156,100,'+(f?.1:.24)+')',1);
    /* brassard de corde */
    pi(c,'M50 -16L62 -15L62 14L50 16Z',C.oc[0],[['M50 -10L62 -9L62 3L50 4Z',f?C.oc[0]:C.oc[1]]]);for(let i=0;i<3;i++)st(c,'M'+(51+i*4)+' -15L'+(54+i*4)+' 15','rgba(20,10,4,.6)',1.3);if(!f)st(c,'M51 -8L61 -7','rgba(255,220,150,.4)',1)};
  const foArm=(f)=>c=>{const E=f?C.ecF:C.ec;
    pi(c,'M-6 -12C8 -20 30 -18 44 -12C56 -8 66 -8 76 -8C81 -4 81 5 76 8C62 9 52 10 42 13C28 18 8 18 -6 12C-12 6 -12 -6 -6 -12Z',E[1],[['M-8 -6C16 -13 42 -8 78 -4L78 4C44 5 16 10 -8 6Z',E[2]]],TB);
    /* canon d'écorce : trois lames qui se chevauchent, du coude au poignet */
    const Lm=(x,w,h,t)=>{pi(c,'M'+x+' '+(-h)+'C'+(x+w*.5)+' '+(-h-5)+' '+(x+w*.9)+' '+(-h+1)+' '+(x+w)+' '+(-h*.55)+'L'+(x+w+9)+' 0L'+(x+w)+' '+(h*.6)+'C'+(x+w*.8)+' '+(h+2)+' '+(x+w*.4)+' '+(h+4)+' '+x+' '+h+'C'+(x-4)+' '+(h*.4)+' '+(x-4)+' '+(-h*.4)+' '+x+' '+(-h)+'Z',E[t],[
        ['M'+(x-4)+' '+(-h*.5)+'C'+(x+w*.5)+' '+(-h*.75)+' '+(x+w)+' '+(-h*.4)+' '+(x+w+9)+' 0L'+x+' '+(h*.25)+'Z',E[t+1]]],TB);
      st(c,'M'+(x+w)+' '+(-h*.55)+'L'+(x+w+9)+' 0L'+(x+w)+' '+(h*.6),'rgba(6,3,3,.75)',2);st(c,'M'+(x+w-2)+' '+(-h*.5)+'L'+(x+w+6)+' 0','rgba(226,190,134,'+(f?.14:.42)+')',1.2)};
    Lm(34,20,12,1);Lm(16,22,15,2);Lm(-4,24,17,2);
    if(!f){st(c,'M2 -15C4 -5 4 6 1 15',C.oc[1],2.6);st(c,'M24 -14C26 -5 26 6 23 14',C.oc[1],2.2)}if(!f){st(c,'M3 -10C4 -4 4 1 3 5','rgba(255,222,150,.5)',.9)}};
  /* coudière : nœud de bois à pointe */
  const knob=(f,k)=>c=>{const E=f?C.ecF:C.ec;c.save();c.scale(k,k);pi(c,'M-15 -9C-10 -17 6 -18 13 -11C22 -7 30 -2 34 0C28 4 20 8 13 12C4 18 -9 16 -15 8C-18 3 -18 -4 -15 -9Z',E[1],[['M-13 -9C-6 -15 8 -14 14 -9C22 -5 28 -2 34 0L8 3C-4 3 -12 0 -13 -9Z',E[3]],['M-10 -9C-4 -13 6 -12 11 -8L4 -3C-2 -3 -8 -4 -10 -9Z',E[4]]],TB);
    pi(c,'M-15 4C-6 8 8 5 20 2L34 0C28 4 20 8 13 12C4 18 -9 16 -15 8Z',E[0]);st(c,'M-14 -8C-9 -16 5 -17 12 -10C21 -6 29 -2 33 0',RM(f?.2:.5),1.3/k);c.restore()};
  /* jambe */
  const thigh=f=>c=>{const E=f?C.ecF:C.ec;pi(c,'M-16 -21C6 -29 40 -24 64 -17L88 -14C94 -6 94 8 88 14L60 18C34 24 4 27 -16 20C-24 8 -24 -9 -16 -21Z',E[1],[['M-18 -10C20 -20 60 -13 92 -8L92 5C54 8 14 15 -18 9Z',E[2]],['M-10 -8C20 -14 56 -9 88 -5L88 0C54 1 18 5 -10 2Z',E[3]]],TB);
    for(const d of['M0 -24C18 -12 30 4 36 21','M22 -25C40 -12 52 2 60 17','M46 -20C60 -10 70 0 80 14'])st(c,d,'rgba(8,4,4,.5)',2.6);for(const d of['M3 -24C21 -12 33 4 39 20','M25 -25C43 -12 55 2 63 16'])st(c,d,'rgba(200,156,100,'+(f?.08:.2)+')',1.1)};
  const shin=f=>c=>{const E=f?C.ecF:C.ec;pi(c,'M-8 -15C10 -22 34 -20 52 -13L84 -11L84 11L52 13C32 20 8 20 -8 14C-14 6 -14 -7 -8 -15Z',E[1],[['M-10 -7C20 -15 50 -8 86 -6L86 4C50 6 18 11 -10 7Z',E[2]]],TB);
    /* jambière : une grande plaque d'écorce liée de corde */
    pi(c,'M4 -20C20 -26 44 -22 60 -14L68 -2L60 10C44 16 22 18 6 14C0 4 0 -10 4 -20Z',E[2],[['M4 -20C20 -26 44 -22 60 -14L68 -2C46 -6 22 -8 3 -6Z',E[3]],['M10 -20C22 -23 40 -20 52 -14L50 -11C36 -15 22 -16 9 -14Z',E[4]]],TB);
    st(c,'M60 -14L68 -2L60 10','rgba(6,3,3,.7)',2);for(const x of[18,44]){st(c,'M'+x+' -23C'+(x+4)+' -8 '+(x+4)+' 4 '+x+' 16','rgba(20,10,4,.8)',4.6);st(c,'M'+x+' -22C'+(x+4)+' -8 '+(x+4)+' 4 '+x+' 15',C.oc[f?0:1],2.4)}};
  const foot=f=>c=>{const E=f?C.ecF:C.ec,b=(a,m,e,w)=>({P:spl([a,m,e],7),w:wf(w,1.6,.8)});
    grp(c,[b([2,-14],[16,-4],[40,2],13),b([0,-14],[-20,-5],[-52,1],17),b([-2,-12],[-14,0],[-38,5],13),b([2,-12],[4,0],[-6,6],12),b([4,-12],[18,2],[26,6],10)],E,{rim:f?0:.35,hi:f?0:1});
    pi(c,'M-13 -26C-4 -30 8 -30 14 -25C16 -14 14 -6 8 -3C0 0 -10 -2 -14 -7C-17 -14 -16 -20 -13 -26Z',E[1],[['M-13 -22C-4 -25 6 -25 12 -20L8 -10C0 -8 -8 -9 -14 -12Z',E[2]]],TB)};
  /* poing fermé sur le bâton : l'axe du bâton est +x ; la main commune, dans le ton de l'écorce */
  LB.mains.ton('chef',{plat:1,ombre:C.ec[2],peau:C.ec[3],jour:C.ec[4]});
  const fist=loin=>c=>{c.save();c.scale(2.55,2.55);LB.mains.prise(c,[0,0],0,null,{ton:'chef',mir:1,loin});c.restore();
    /* fil de l'écorce sur le dos de la main */if(!loin)for(const [d,a,w]of[['M-7 21C-9 13 -8 6 -10 0',.6,1.5],['M1 22C-1 14 2 8 0 -1',.55,1.3],['M8 20C6 13 9 7 7 1',.5,1.2]]){st(c,d,'rgba(20,10,5,'+a+')',w)}};
  /* le poignet reste du côté du coude ; quand l'avant-bras s'aligne sur le bâton, la main tourne avec lui et reste au bout du bras */
  const poignet=(c,a,h,e)=>{const x=(e[0]-h[0])*Math.cos(a)+(e[1]-h[1])*Math.sin(a),y=(e[1]-h[1])*Math.cos(a)-(e[0]-h[0])*Math.sin(a),d=Math.atan2(x,Math.abs(y)),k=cl((Math.abs(d)-.7)/.8);
    c.rotate(a);c.scale(1,y<0?-1:1);c.rotate(-Math.sign(d)*1.45*k*k*(3-2*k))};
  /* buste : plastron d'écorce fendu (la sève dort dans la fente), ventre pris dans des racines tressées */
  const torso=c=>{const E=C.ec;
    pi(c,'M-40 -116C-20 -126 24 -126 44 -112C54 -94 52 -66 46 -44C42 -24 42 -6 46 12C30 20 -24 22 -42 14C-40 -8 -36 -26 -40 -48C-48 -70 -50 -96 -40 -116Z',E[0],[['M16 -124C34 -122 44 -118 46 -108C54 -90 52 -66 46 -44C42 -24 42 -6 46 12L18 16C14 -20 24 -70 16 -124Z','#0c0807']],null);
    /* racines du ventre : elles naissent du dos, se croisent devant */
    const R=(p,w)=>({P:spl(p,8),w:u=>w*(.7+.5*Math.sin(Math.min(1,u*1.15)*3))});
    grp(c,[R([[46,6],[20,14],[-10,12],[-40,2]],12),R([[46,-14],[16,-4],[-12,-2],[-39,-14]],13)],E,{rim:.18,d0:0});
    grp(c,[R([[47,-34],[18,-20],[-14,-16],[-38,-30]],14)],E,{rim:.22,d0:0});
    grp(c,[R([[44,-4],[26,-14],[4,-30],[-36,-48]],9),R([[48,-52],[22,-38],[-8,-36],[-39,-46]],13)],E,{rim:.25,d0:0});
    /* plastron : deux plaques, la fente au milieu */
    pi(c,'M-42 -112C-32 -120 -14 -123 -4 -121L-1 -92L-5 -62C-14 -52 -26 -52 -40 -58C-48 -72 -50 -96 -42 -112Z',E[2],[['M-42 -112C-32 -120 -14 -123 -4 -121L-3 -108C-18 -108 -32 -102 -46 -90Z',E[4]],['M-46 -90C-32 -102 -18 -108 -3 -108L-3 -96C-18 -92 -34 -84 -46 -74Z',E[3]],['M-5 -62C-14 -52 -26 -52 -40 -58L-42 -66C-28 -62 -14 -66 -4 -76Z',E[1]]],TB);
    pi(c,'M4 -121C20 -122 38 -118 46 -108C52 -92 52 -74 46 -58C34 -50 18 -52 7 -60L3 -92Z',E[1],[['M4 -121C20 -122 38 -118 46 -108L46 -100C32 -108 18 -110 4 -109Z',E[3]],['M4 -109C18 -110 32 -108 46 -100L48 -88C32 -96 18 -98 4 -96Z',E[2]]],TB);
    st(c,'M-5 -62C-14 -52 -26 -52 -40 -58','rgba(4,2,2,.9)',3);st(c,'M7 -60C18 -52 34 -50 46 -58','rgba(4,2,2,.9)',3);st(c,'M-6 -64C-15 -55 -26 -55 -38 -60','rgba(224,184,124,.35)',1.1);
    /* gravures du chef : trois entailles ocre sur la plaque de devant */
    for(let i=0;i<3;i++){st(c,'M'+(-36+i*9)+' '+(-86-i*4)+'C'+(-33+i*9)+' '+(-78-i*4)+' '+(-32+i*9)+' '+(-72-i*3)+' '+(-33+i*9)+' '+(-66-i*2),'rgba(8,4,3,.8)',3.4);st(c,'M'+(-36+i*9)+' '+(-86-i*4)+'C'+(-33+i*9)+' '+(-78-i*4)+' '+(-32+i*9)+' '+(-72-i*3)+' '+(-33+i*9)+' '+(-66-i*2),C.oc[1],1.3)}
    st(c,'M0 -122C-3 -108 3 -96 0 -84C-3 -74 2 -66 0 -58',C.enc,5.5);
    /* mousse accrochée au bord des plaques */
    for(const [x,y,l] of[[20,-52,12],[29,-51,17],[38,-54,11],[-14,-54,8],[-30,-54,10]])strand(c,x,y-3,l+6,-2,7,C.ma[2],C.ma[3]);
    /* ceinture : corde tressée, nœud, bourse */
    pi(c,'M-43 2C-20 11 24 9 47 0L47 13C24 22 -20 24 -43 15Z',C.oc[0],[['M-43 4C-20 13 24 11 47 2L47 6C24 15 -20 17 -43 9Z',C.oc[1]]]);for(let i=0;i<11;i++)st(c,'M'+(-40+i*8)+' '+(5+3.4*Math.sin((i+1)/12*3.14))+'l6 9','rgba(22,11,4,.75)',1.8);
    st(c,'M-40 5C-20 13 24 11 45 3','rgba(255,222,154,.35)',1.1);
    pi(c,'M-34 12L-18 14L-15 32C-20 38 -32 37 -36 31Z','#3a2618',[['M-34 12L-28 13L-28 36L-36 31Z','#5b3d25']],TB);st(c,'M-35 20L-16 22','rgba(8,4,3,.7)',2);pi(c,'M-29 16L-23 16.6L-23 22L-29 21.4Z',C.oc[2]);
    st(c,'M44 -112C54 -94 52 -66 46 -44',RM(.5),2);st(c,'M46 -44C42 -24 42 -6 46 10',RM(.2),1.4);st(c,'M-41 -112C-49 -96 -48 -72 -41 -52',WR(.42),1.5)};
  /* le tronc sous la ceinture : mêmes racines que le ventre, qui s'évasent vers la souche (0 : la ceinture, 64 : dans la greffe) */
  const taille=c=>{const E=C.ec,R=(x0,x1,x2,w)=>({P:spl([[x0,0],[x1,30],[x2,68]],8),w:u=>w*(.85+.3*u)});
    pi(c,'M-42 0C-42 24 -48 46 -60 68L62 68C50 46 46 24 46 0Z',E[0],[],null);
    grp(c,[R(-36,-34,-50,15),R(38,38,52,15)],E,{rim:.2,d0:0});grp(c,[R(-14,-24,-20,17),R(20,24,20,17)],E,{rim:.22,d0:0});grp(c,[R(-26,-6,6,15),R(6,2,-34,12)],E,{rim:.25,d0:0});
    c.save();c.globalCompositeOperation='source-atop';const g=c.createLinearGradient(0,0,0,30);g.addColorStop(0,'rgba(4,2,2,.75)');g.addColorStop(1,'rgba(4,2,2,0)');c.fillStyle=g;c.fillRect(-68,-4,136,40);c.restore()};
  /* mantelet : rangs d'écailles d'écorce, frange de mousse, cordon ocre */
  const mantle=c=>{const E=C.ec,
      /* lame : du col vers la pointe, trois plans (clair, corps, ombre) et une arête */
      lame=(x0,y0,x1,y1,w,t,al)=>{const dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy);c.save();c.translate(x0,y0);c.rotate(Math.atan2(dy,dx)-Math.PI/2);const W=w/2,q=v=>(v*l).toFixed(1),z=v=>(v*W).toFixed(1);
        pi(c,'M'+z(-.7)+' 0C'+z(-1.25)+' '+q(.3)+' '+z(-1.05)+' '+q(.62)+' '+z(-.1)+' '+q(1)+'C'+z(.75)+' '+q(.72)+' '+z(1.3)+' '+q(.36)+' '+z(.7)+' 0Z',E[t],[
          ['M'+z(-1.4)+' 0L'+z(-.15)+' 0C'+z(-.5)+' '+q(.36)+' '+z(-.45)+' '+q(.7)+' '+z(-.1)+' '+q(1)+'L'+z(-1.4)+' '+q(1)+'Z',E[Math.min(4,t+1)]],
          ['M'+z(.55)+' 0C'+z(.75)+' '+q(.36)+' '+z(.45)+' '+q(.7)+' '+z(-.1)+' '+q(1)+'L'+z(1.6)+' '+q(1)+'L'+z(1.6)+' 0Z',E[Math.max(0,t-1)]]]);
        st(c,'M'+z(.74)+' '+q(.06)+'C'+z(1.26)+' '+q(.36)+' '+z(.72)+' '+q(.72)+' '+z(-.08)+' '+q(.99),'rgba(5,3,3,.8)',1.8);
        if(al)st(c,'M'+z(-.76)+' '+q(.08)+'C'+z(-1.16)+' '+q(.32)+' '+z(-.98)+' '+q(.62)+' '+z(-.12)+' '+q(.97),'rgba(246,214,156,'+al+')',1.2);c.restore()};
    pi(c,'M-38 -118C-22 -138 22 -142 46 -126C60 -116 64 -100 60 -88C30 -84 -10 -84 -40 -88C-46 -102 -44 -112 -38 -118Z',E[0]);
    /* rang du dessous, dans l'ombre */
    for(const a of[[50,-116,59,-60,20],[36,-120,42,-58,20],[20,-122,24,-60,20],[4,-122,6,-62,20],[-12,-120,-13,-64,20],[-26,-116,-32,-68,18]])lame(...a,1,.16);
    /* rang du dessus : la lumière vient de la gauche, l'ombre gagne vers le dos */
    for(const [a,t,al] of[[[46,-128,56,-80,23],1,.2],[[31,-131,37,-77,24],2,.24],[[14,-132,17,-78,24],2,.34],[[-3,-131,-4,-80,24],3,.42],[[-19,-127,-24,-83,23],3,.55]])lame(...a,t,al);
    /* col de mousse : une seule masse, trois tons */
    pi(c,'M-34 -122C-24 -140 20 -146 46 -130C54 -124 58 -117 59 -110C52 -112 50 -106 44 -112C38 -110 34 -114 27 -118C20 -112 14 -122 6 -119C0 -112 -6 -122 -13 -117C-19 -110 -24 -116 -34 -112Z',C.ma[2],[['M-34 -122C-24 -140 20 -146 46 -130L38 -125C16 -134 -12 -132 -32 -117Z',C.ma[3]],['M27 -118C34 -124 44 -122 59 -110L44 -106Z',C.ma[1]]],TM);
    st(c,'M-22 -134C-6 -142 24 -141 44 -128C56 -119 63 -104 61 -88L59 -64',RM(.8),2)};
  /* épaulière de devant : une grande plaque bombée, deux écailles, un éperon */
  const paul=c=>{const E=C.ec;
    pi(c,'M-22 6C-26 22 -14 34 4 34C20 33 28 20 25 6Z',E[1],[['M-22 10C-10 18 10 18 25 8L25 14C10 26 -10 26 -22 18Z',E[2]]],TB);st(c,'M-20 24C-8 34 12 34 23 20','rgba(230,190,130,.3)',1.2);
    pi(c,'M-26 -6C-26 -22 -8 -30 8 -27C24 -24 32 -10 29 4C20 16 -10 20 -26 10Z',E[2],[['M-26 -6C-26 -22 -8 -30 8 -27C14 -26 19 -23 23 -19C6 -20 -12 -12 -26 2Z',E[4]],['M-26 2C-12 -12 6 -20 23 -19L28 -10C12 -10 -8 -4 -26 9Z',E[3]],['M-22 12C-8 14 16 12 29 0L29 4C20 16 -10 20 -26 10Z',E[1]]],TB);
    st(c,'M-26 9C-10 20 20 16 29 4','rgba(5,3,3,.85)',2.6);st(c,'M-16 -10C-6 -16 8 -18 18 -14','rgba(8,4,3,.5)',1.6);st(c,'M-18 -1C-6 -8 12 -10 24 -5','rgba(8,4,3,.5)',1.6);
    pi(c,'M4 -26C8 -38 18 -46 30 -50C28 -40 26 -30 20 -20Z',E[2],[['M4 -26C8 -38 18 -46 30 -50C20 -38 14 -30 12 -23Z',E[4]]]);
    pi(c,'M-10 -26C-10 -36 -4 -42 4 -46C4 -38 4 -32 2 -26Z',E[2],[['M-10 -26C-10 -36 -4 -42 4 -46C-2 -38 -4 -32 -4 -26Z',E[4]]]);
    pi(c,'M-24 -8C-20 -20 -8 -27 2 -27C-2 -20 -10 -14 -24 -4Z',C.ma[2],[['M-22 -12C-16 -21 -6 -26 2 -27C-4 -22 -12 -18 -22 -8Z',C.ma[3]]]);
    for(const [x,l] of[[-20,12],[-13,17],[-6,10],[14,13],[21,9]])strand(c,x,11,l+4,-2,6.5,C.ma[2],C.ma[3]);
    st(c,'M4 -28C16 -26 28 -16 29 0',RM(.6),1.8);st(c,'M-26 8C-28 -8 -20 -20 -8 -25',WR(.45),1.6)};
  /* capuche d'écorce (derrière le masque) */
  const hood=c=>{const E=C.ec;
    for(const d of['M20 -40L40 -50L34 -32Z','M31 -28L52 -30L40 -14Z','M36 -10L55 -6L39 4Z'])pi(c,d,E[2],[[d,E[2]]]);
    st(c,'M20 -40L40 -50M31 -28L52 -30M36 -10L55 -6',RM(.6),1.5);
    pi(c,'M-14 -35C-4 -48 18 -50 31 -36C42 -23 44 -2 38 16C35 27 29 36 20 41C14 34 12 22 12 12C18 -8 12 -26 -14 -35Z',E[1],[['M-14 -35C-4 -48 18 -50 31 -36L24 -30C14 -40 0 -40 -10 -33Z',E[3]],['M24 -30C34 -18 36 0 30 16L20 41C35 30 46 -4 31 -36Z',E[2]]],TB);
    st(c,'M23 -31C33 -18 34 2 26 22','rgba(6,3,3,.7)',2);st(c,'M12 -45C24 -46 42 -28 41 -4C40 14 34 30 22 40',RM(.72),2)};
  /* masque d'écorce pâle */
  const mask=c=>{const O=C.os;
    pi(c,'M-25 -21C-24 -31 -14 -38 -3 -38C10 -37 18 -29 20 -16C22 -3 19 9 12 16L4 19C-4 20 -15 19 -23 15L-28 9C-30 5 -29 1 -32 -3C-34 -7 -28 -12 -25 -21Z',O[2],[
      ['M0 -38C10 -37 18 -29 20 -16C22 -3 19 9 12 16L4 19C9 7 6 -2 10 -11C10 -22 6 -32 0 -38Z',O[1]],
      ['M-25 -21C-24 -31 -14 -38 -6 -38C-12 -30 -17 -21 -18 -13L-30 -5C-31 -9 -28 -12 -25 -21Z',O[4]],
      ['M-6 -38C-12 -30 -17 -21 -18 -13L-10 -15C-7 -24 -4 -32 0 -38Z',O[3]],
      ['M-4 3C3 -2 12 -2 19 1L12 16L3 17C1 12 -2 7 -4 3Z',O[1]],['M0 6C5 3 11 3 15 5L10 15L4 15Z',O[0]]],TO);
    /* arête du nez */
    pi(c,'M-17 -15L-9 -16L-9 0L-13 7L-22 8L-27 4Z',O[3],[['M-9 -16L-9 0L-13 7L-18 8C-15 0 -13 -8 -12 -16Z',O[1]],['M-17 -15L-14 -15L-21 7L-27 4Z',O[4]]]);
    pi(c,'M-24 5L-20 4L-19 7L-23 7.6Z',C.enc);
    /* orbites */
    pi(c,'M-7 -15C-1 -20 9 -19 14 -13C12 -5 4 -2 -2 -3C-7 -5 -9 -10 -7 -15Z',C.enc);pi(c,'M-29 -12C-25 -17 -20 -17 -17 -14C-17 -7 -21 -3 -26 -4C-29 -6 -30 -9 -29 -12Z',C.enc);
    st(c,'M-3 -2C4 -1 10 -4 14 -10',O[3],1.4);
    /* larmes de sève séchée : la marque du chef */
    st(c,'M-3 -1C-3 5 -1 9 0 14M4 -1C5 4 6 7 6 11M-25 -3C-26 0 -26 2 -27 5',C.oc[1],2.1);
    /* arcade */
    pi(c,'M-33 -13C-28 -22 -20 -23 -14 -18C-6 -26 10 -26 21 -14C16 -16 11 -15 9 -12C1 -18 -8 -17 -13 -10C-18 -16 -25 -16 -33 -13Z',C.ec[2],[['M-33 -13C-28 -22 -20 -23 -14 -18C-6 -26 10 -26 21 -14C10 -21 -4 -21 -13 -14C-19 -19 -26 -18 -33 -13Z',C.ec[4]]]);
    /* fentes du bois */
    st(c,'M-8 -36C-6 -31 -9 -28 -7 -24','rgba(30,18,10,.7)',1.5);st(c,'M8 -33C6 -29 8 -26 6 -23','rgba(30,18,10,.7)',1.4);st(c,'M16 -8C14 -3 17 1 14 6','rgba(20,12,8,.6)',1.3);
    /* dents de bois, en haut */
    for(let i=0;i<7;i++){const x=-23+i*4.4,y=14+Math.sin((i+1)/8*3.1)*4.2;pi(c,'M'+x+' '+(y-1)+'L'+(x+3.8)+' '+(y-.6)+'L'+(x+2)+' '+(y+5+(i%2)*1.6)+'Z',i%2?O[3]:O[2])}
    st(c,'M-25 -21C-28 -12 -34 -7 -32 -3C-29 1 -30 5 -28 9',WR(.6),1.5);st(c,'M2 -38C12 -36 19 -27 20 -14',RM(.5),1.3)};
  /* mâchoire : charnière en (0,0) */
  const jawP=c=>{const O=C.os;c.translate(-10,-11);
    for(let i=0;i<6;i++){const x=-20+i*4.6,y=19+Math.sin((i+1)/7*3.1)*2;pi(c,'M'+x+' '+(y+1)+'L'+(x+3.8)+' '+(y+1)+'L'+(x+1.8)+' '+(y-5-(i%2)*1.4)+'Z',i%2?O[2]:O[1])}
    pi(c,'M-24 16C-16 21 -4 23 6 20L13 12C17 20 13 30 4 36C-4 41 -14 41 -20 36C-25 30 -26 22 -24 16Z',O[2],[['M6 20L13 12C17 20 13 30 4 36C-2 40 -8 41 -12 40C-2 34 4 28 6 20Z',O[0]],['M-24 16C-20 19 -15 20 -12 21C-14 28 -16 34 -17 38C-24 32 -26 22 -24 16Z',O[4]]],TO);
    st(c,'M-8 24L-9 34M-1 24L-3 33','rgba(30,18,10,.55)',1.4);st(c,'M-24 17C-26 24 -24 31 -19 36',WR(.5),1.3)};
  /* ramures : mêmes courbes que le jeu, bois soudé, sillons, meule */
  const ANTL=(B,front)=>c=>{const pal=front?C.os:C.osF,P=spl([B.base].concat(B.pts),8),N=P.length-1,at=u=>P[Math.round(u*N)],L=[{P,w:u=>mixn(B.w0||B.w[0]*1.5,B.wf||7,Math.pow(u,.7))}];
    B.tines.forEach(([u,ang,len,w],n)=>{const a=at(u),k=len*1.08,cx=[a[0]+Math.cos(ang+.55*(front?1:-1))*k*.42,a[1]+Math.sin(ang+.55*(front?1:-1))*k*.42],e=[a[0]+Math.cos(ang)*k,a[1]+Math.sin(ang)*k];L.push({P:spl([a,cx,e],9),w:v=>mixn(w*1.75,1.1,Math.pow(v,.72))})});
    grp(c,L,pal,{rim:front?.75:.4,rw:front?1.5:1.1});
    {const b=L[0],m=Math.round(N*.78),side=k=>b.P.slice(2,m).map((p,i)=>{const n=i+2,q=b.P[n+1],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy)||1,w=b.w(n/N)*k;return[p[0]-dy/l*w,p[1]+dx/l*w]});if(m>4)for(const k of[-.2,.12])band(c,side(k),v=>.4+2.6*Math.sin(Math.min(1,v*1.02)*3.1),0,1,'rgba(30,22,12,.5)')}
    const casse=(e,q,h,gros)=>{const an=Math.atan2(e[1]-q[1],e[0]-q[0]);c.save();c.translate(e[0],e[1]);c.rotate(an);
      const D=gros?[[-7,-h*1.02],[3,-h*.98],[1,-h*.6],[13,-h*.5],[4,-h*.16],[9,h*.1],[2,h*.34],[17,h*.62],[4,h*.72],[1,h],[-8,h*1.02]]:[[-8,-h*1.05],[7,-h*.9],[3,-h*.5],[24,-h*.32],[6,-h*.02],[14,h*.3],[3,h*.44],[8,h*.86],[-6,h*1.05]];
      const f=(L,col)=>{c.fillStyle=col;c.beginPath();L.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()};
      f(D.map(p=>[p[0]+1.4,p[1]]),pal[0]);f(D,'#c9a869');f(D.map(([x,y])=>[x*.86-1,y*.72+h*.16]),'#8f6d3c');
      /* fibres du bois frais, arête claire */
      c.lineCap='round';for(let i=0;i<6;i++){const y=-h*.72+i*h*.29,x=[2,10,3,5,1,6][i];c.strokeStyle=i%2?'#5a4122':'#f3deaa';c.lineWidth=i%2?1.5:1.2;c.beginPath();c.moveTo(-6,y);c.lineTo(x,y+.6);c.stroke()}
      c.strokeStyle='#fbeec4';c.lineWidth=1.3;c.lineJoin='miter';c.beginPath();D.slice(1,gros?6:5).forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();c.restore();};
    if(B.deb)casse(P[0],P[1],B.w0/2,B.w0>22);
    if(B.cas){const e=P[N];casse(e,P[N-1],B.wf/2,B.cas>1);if(!B.deb){
      /* fente qui remonte vers le crâne */
      const a=P[Math.max(0,N-Math.min(N-2,B.cas>1?5:9))];c.strokeStyle='rgba(14,8,4,.85)';c.lineWidth=2.4;c.beginPath();c.moveTo(e[0],e[1]+1);c.lineTo((e[0]+a[0])/2+2.5,(e[1]+a[1])/2-2);c.lineTo(a[0],a[1]);c.stroke()}}
    /* meule perlée */
    if(B.deb)return;const b0=P[0],an=Math.atan2(P[3][1]-b0[1],P[3][0]-b0[0]);c.save();c.translate(b0[0],b0[1]);c.rotate(an);for(let i=-3;i<=3;i++){c.fillStyle=pal[i<0===front?3:1];c.beginPath();c.ellipse(5+Math.abs(i)*-.8,i*5.2,5,4.4,0,0,TAU);c.fill();c.fillStyle=pal[front?4:2];c.beginPath();c.ellipse(6,i*5.2-1.2,2,1.6,0,0,TAU);c.fill()}c.restore();
    /* mousse posée sur la fourche */
    if(front&&!B.cas){const a=at(.42);c.fillStyle=C.ma[2];c.beginPath();c.ellipse(a[0]+3,a[1]-3,11,5,.7,0,TAU);c.fill();c.fillStyle=C.ma[3];c.beginPath();c.ellipse(a[0]+4,a[1]-5,7,2.6,.7,0,TAU);c.fill()}};
  /* morceau de ramure tombé : cuit une fois */
  RAM.morceau=(c,B,n,x,y,a,s)=>{X=c;c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);bake(c,'mor'+n,[-150,-150,190,190],ANTL(B,true));c.restore()};
  /* bâton de chef : axe +x, du talon (0) à la tête (STF) ; nœud de racines, deux andouillers */
  const STF=358;
  const staffP=c=>{const P=[];for(let i=0;i<=26;i++){const u=i/26;P.push([u*(STF-6),Math.sin(u*9)*2.6+Math.sin(u*23)*1.1])}
    grp(c,[{P,w:u=>12+4*u+1.6*Math.sin(u*31)}],C.ec,{rim:.5,rw:1.3});
    for(const u of[.2,.47,.7,.86]){const x=u*STF,y=Math.sin(u*9)*2.6;c.save();c.translate(x,y);c.scale(.62,.62);knob(0,1)(c);c.restore()}
    /* prise de cuir et cordons ocre */
    pi(c,'M126 -9L172 -9L172 9L126 9Z','#3b2417',[['M126 -9L172 -9L172 -3L126 -3Z','#6b4529']]);for(let i=0;i<7;i++)st(c,'M'+(128+i*6.6)+' -9l5 18','rgba(10,5,3,.7)',1.5);for(const x of[124,174,300])for(let i=0;i<3;i++)st(c,'M'+(x+i*3)+' -9L'+(x+i*3)+' 9',C.oc[i===1?2:1],2.4);
    /* tête : racines qui s'ouvrent en couronne et se referment */
    const b=(p,w,e)=>({P:spl(p,8),w:wf(w,e||1.4,.8)});
    grp(c,[b([[STF-20,2],[STF+2,20],[STF+30,30],[STF+56,22]],10),b([[STF-20,-2],[STF+2,-20],[STF+28,-32],[STF+58,-30]],11),b([[STF-18,0],[STF+14,8],[STF+40,10],[STF+62,2]],8)],C.ec,{rim:.55});
    grp(c,[b([[STF-14,-2],[STF+12,-12],[STF+30,-40],[STF+46,-58]],10),b([[STF+20,-26],[STF+30,-28],[STF+44,-38]],6),b([[STF-14,3],[STF+10,14],[STF+34,36],[STF+52,50]],9),b([[STF+20,22],[STF+32,24],[STF+46,30]],5)],C.os,{rim:.6,rw:1.2});
    c.save();c.translate(STF-8,0);c.scale(.95,.95);knob(0,1)(c);c.restore();
    for(let i=0;i<3;i++)st(c,'M'+(STF-28+i*4)+' -10L'+(STF-28+i*4)+' 10',C.oc[i===1?2:1],2.6)};
  /* cloche du village, fêlée, muette */
  const bellP=c=>{pi(c,'M-3 -2C-3 -7 3 -7 3 -2L2 2L-2 2Z',C.oc[1]);pi(c,'M-5 1C2 -1 5 -1 7 2C9 12 11 20 16 26L15 30C6 33 -7 33 -15 30L-16 26C-11 20 -10 10 -7 3Z','#7a6236',[['M-5 1C-2 0 0 0 1 0C-2 10 -5 20 -7 32L-15 30L-16 26C-11 20 -10 10 -7 3Z','#b59a58'],['M5 1C9 12 11 20 16 26L15 30L6 32C8 20 6 8 3 0Z','#41311b']],TO);
    st(c,'M-15.5 26C-6 30 7 30 15.5 26','#d9c078',1.6);st(c,'M3 4L1 12L5 18L2 26L4 31','#120b06',2);st(c,'M-12 30C-4 33 6 33 12 30','#1a110a',1.6)};

  /* ================= TISSUS ET MOUSSE ================= */
  const MEM={t:-1,S:null,cp:null,hv:0,ha:0,hx:null,an:0,av:0,bd:0,bv:0};
  const NC=8,LC=[27,27,25];
  function capeInit(A){const p=[];for(let j=0;j<3;j++)for(let i=0;i<NC;i++){const x=A[j][0]+i*(9-3*j),y=A[j][1]+i*LC[j]*.92;p.push([x,y,x,y])}return p}
  function capeStep(p,A,t,v,fl){const h2=1/3600;
    for(let j=0;j<3;j++)for(let i=1;i<NC;i++){const q=p[j*NC+i],r=i/(NC-1),raf=Math.sin(t*1.7-r*2.9+j*.8)*.6+Math.sin(t*3.1-r*4.6+j*1.4)*.3,
        ax=(430-j*90)*(.5+v*.6)*r+raf*190*(.6+v*.8),ay=820-240*v*r+Math.sin(t*2.3-r*4+j)*150*r*(.4+v),vx=(q[0]-q[2])*.95,vy=(q[1]-q[3])*.95;q[2]=q[0];q[3]=q[1];q[0]+=vx+ax*h2;q[1]+=vy+ay*h2}
    for(let n=0;n<5;n++){for(let j=0;j<3;j++){const a=p[j*NC];a[0]=a[2]=A[j][0];a[1]=a[3]=A[j][1];
        for(let i=1;i<NC;i++){const u=p[j*NC+i-1],q=p[j*NC+i],dx=q[0]-u[0],dy=q[1]-u[1],d=Math.hypot(dx,dy)||1,e=(d-LC[j])/d;if(i===1){q[0]-=dx*e;q[1]-=dy*e}else{u[0]+=dx*e*.5;u[1]+=dy*e*.5;q[0]-=dx*e*.5;q[1]-=dy*e*.5}}}
      for(let j=0;j<2;j++)for(let i=1;i<NC;i++){const u=p[j*NC+i],q=p[j*NC+NC+i],dx=q[0]-u[0],dy=q[1]-u[1],d=Math.hypot(dx,dy)||1,M=20+i*5.5,m=M*.72,e=d>M?(d-M)/d:d<m?(d-m)/d:0;if(e){u[0]+=dx*e*.5;u[1]+=dy*e*.5;q[0]-=dx*e*.5;q[1]-=dy*e*.5}}
      if(MEM.lo)for(let j=0;j<3;j++)for(let i=1;i<NC;i++){const q=p[j*NC+i],m=A[j][1]+i*LC[j]*.5;if(q[1]<m){q[1]=m;q[3]=m-(m-q[3])*.3}const n=A[j][0]-6+i*2;if(q[0]<n){q[0]=n;q[2]=n}}for(let k=0;k<p.length;k++){const y=fl(p[k][0]);if(p[k][1]>y){p[k][1]=y;p[k][2]=p[k][0]-(p[k][0]-p[k][2])*.6}}}}
  const crb=LB.crb;
  const mid2=(A,B,k)=>A.map((a,i)=>[a[0]+(B[i][0]-a[0])*k,a[1]+(B[i][1]-a[1])*k]);
  function capeDraw(c,p){const R=j=>p.slice(j*NC,j*NC+NC),K0=R(0),K1=R(1),K2=R(2),z=NC-1;
    /* ourlet en lambeaux : la pointe de chaque pan dépasse */
    const H=[K0,mid2(K0,K1,.33),mid2(K0,K1,.66),K1,mid2(K1,K2,.33),mid2(K1,K2,.66),K2],
      hem=(q,dent)=>{for(let i=0;i<H.length;i++){const a=H[i][z],b=H[i][z-1],l=Math.hypot(a[0]-b[0],a[1]-b[1])||1,ux=(a[0]-b[0])/l,uy=(a[1]-b[1])/l,o=-q+(dent?(i%2?9:0):0);if(i){const e=H[i-1][z],mx=(e[0]+a[0])/2,my=(e[1]+a[1])/2;if(dent)c.lineTo(mx-ux*(q+7),my-uy*(q+7));else c.quadraticCurveTo(mx,my-q,a[0]+ux*o,a[1]+uy*o)}if(dent||!i)c.lineTo(a[0]+ux*o,a[1]+uy*o)}};
    const form=()=>{c.beginPath();crb(c,K0,1);hem(0,1);crb(c,K2.slice().reverse(),0);c.closePath()};
    form();c.fillStyle=C.ma[1];c.fill();c.save();c.clip();
    c.fillStyle=C.ma[0];c.beginPath();crb(c,mid2(K1,K2,.25),1);crb(c,K2.slice().reverse(),0);c.closePath();c.fill();
    c.fillStyle=C.ma[2];c.beginPath();crb(c,K0,1);crb(c,mid2(K0,K1,.55).reverse(),0);c.closePath();c.fill();
    c.lineCap='round';
    for(const [j,k,w,l] of[[0,.3,6,1.6],[0,.72,9,2],[1,.12,7,1.6],[1,.52,8,1.6],[1,.85,6,1.3]]){const q=mid2(j?K1:K0,j?K2:K1,k).slice(1);c.strokeStyle='rgba(3,8,6,.5)';c.lineWidth=w;c.beginPath();crb(c,q,1);c.stroke();c.strokeStyle=j?'rgba(98,136,80,.3)':'rgba(158,186,110,.42)';c.lineWidth=l;c.beginPath();crb(c,q.map(v=>[v[0]+w*.55,v[1]]),1);c.stroke()}
    /* galon ocre usé */
    c.strokeStyle='rgba(60,36,14,.9)';c.lineWidth=8;c.beginPath();hemLine(c,H,z,20);c.stroke();c.strokeStyle='rgba(199,154,80,.85)';c.lineWidth=4;c.setLineDash([13,3.5]);c.beginPath();hemLine(c,H,z,20);c.stroke();c.setLineDash([]);
    c.restore();c.strokeStyle=RM(.72);c.lineWidth=2;c.beginPath();crb(c,K0.slice(3),1);c.stroke()}
  const hemLine=(c,H,z,q)=>{const Q=H.map(K=>{const a=K[z],b=K[z-1],l=Math.hypot(a[0]-b[0],a[1]-b[1])||1;return[a[0]-(a[0]-b[0])/l*q,a[1]-(a[1]-b[1])/l*q]});crb(c,Q,1)};
  /* brin de mousse : effilé, deux tons */
  function strand(c,x,y,l,sx,w,a,b){const x1=x+sx,y1=y+l;c.fillStyle=a;c.beginPath();c.moveTo(x-w/2,y);c.quadraticCurveTo(x-w/2+sx*.15,y+l*.55,x1,y1);c.quadraticCurveTo(x+w/2+sx*.25,y+l*.5,x+w/2,y);c.fill();if(b){c.fillStyle=b;c.beginPath();c.moveTo(x-w*.42,y+1);c.quadraticCurveTo(x-w*.4+sx*.15,y+l*.55,x1-sx*.03,y1-2);c.quadraticCurveTo(x-w*.02+sx*.2,y+l*.5,x-w*.02,y+1);c.fill()}}
  /* doigts libres : quatre racines à deux phalanges ; ang direction de la main, op ouverture 0..1 */
  function griffe(c,h,ang,op,sc,f){const E=f?C.ecF:C.ec,L=[];for(let j=0;j<4;j++){const s=j-1.5,a=ang+s*(.16+.24*op),l=(17+(j===1||j===2?5:0))*sc,k=[h[0]+Math.cos(a)*l,h[1]+Math.sin(a)*l],a2=a+(1-op)*.9+s*.05,e=[k[0]+Math.cos(a2)*l*1.25,k[1]+Math.sin(a2)*l*1.25];L.push({P:[h,[h[0]+(k[0]-h[0])*.6,h[1]+(k[1]-h[1])*.6],k,[(k[0]+e[0])/2+1,(k[1]+e[1])/2-1],e],w:u=>(8.4-7.2*u*u)*sc})}
    const a=ang-1.15,p=[h[0]+Math.cos(a)*13*sc,h[1]+Math.sin(a)*13*sc],e=[p[0]+Math.cos(a+.7)*12*sc,p[1]+Math.sin(a+.7)*12*sc];L.push({P:[h,p,e],w:u=>(8-6.4*u)*sc});
    for(const b of L)band(c,b.P,b.w,0,1,E[1]);for(const b of L)band(c,b.P,b.w,.3,.6,E[3]);c.fillStyle=E[2];c.beginPath();c.arc(h[0],h[1],8.6*sc,0,TAU);c.fill();if(!f)for(const b of L)edge(c,b.P,b.w,.4,1)}
  const seve=(c,d,a,w)=>{if(a<=.02)return;const p=typeof d==='string'?Pd(d):d;c.strokeStyle='rgba(16,30,8,'+Math.min(1,a*1.3)+')';c.lineWidth=w+2.4;c.stroke(p);c.strokeStyle='rgba(185,207,90,'+Math.min(1,a)+')';c.lineWidth=w;c.stroke(p);if(a>.3){c.strokeStyle='rgba(240,255,190,'+(a-.3)*1.3+')';c.lineWidth=w*.42;c.stroke(p)}};
  const ik=(p,q,h,a,b)=>{const dx=q[0]-p[0],dy=q[1]-p[1],d0=Math.hypot(dx,dy)||1,d=Math.min(a+b-.5,Math.max(Math.abs(a-b)+6,d0)),ux=dx/d0,uy=dy/d0,x=(d*d+a*a-b*b)/(2*d),y=Math.sqrt(Math.max(0,a*a-x*x)),per=(h[0]-p[0])*-uy+(h[1]-p[1])*ux,s=Math.max(-1,Math.min(1,per/10));
    return[[p[0]+ux*x-uy*y*s,p[1]+uy*x+ux*y*s],[p[0]+ux*d,p[1]+uy*d]]};
  const seg=(c,key,box,fn,a,b,L)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]);c.save();c.translate(a[0],a[1]);c.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));c.scale(d/L,1);bake(c,key,box,fn);c.restore()};
  /* liseré vivant d'un os : du côté de la lune, quelle que soit sa direction */
  const rimS=(c,a,b,w0,w1,al,wa)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,dt=nx*LL[0]+ny*LL[1],s=dt<0?-1:1,k=Math.min(1,Math.abs(dt)*1.5),L=(z,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(a[0]+dx*.06+nx*z*w0,a[1]+dy*.06+ny*z*w0);c.quadraticCurveTo(a[0]+dx*.45+nx*z*w0*1.12,a[1]+dy*.45+ny*z*w0*1.12,b[0]-dx*.06+nx*z*w1,b[1]-dy*.06+ny*z*w1);c.stroke()};
    if(al)L(s,RM(al*k),1.7);if(wa&&nx*-s<0)L(-s,WR(wa*k),1.3);else if(wa&&nx*s<0&&!al)L(s,WR(wa*k),1.3)};
  const eye=(c,x,y,rx,ry,a,rg)=>{if(a<=.02)return;const R=rx*2.7+rg*5,g=c.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,SAP(.5*a));g.addColorStop(1,SAP(0));c.fillStyle=g;c.beginPath();c.arc(x,y,R,0,TAU);c.fill();c.save();c.globalAlpha*=Math.min(1,a);
    c.fillStyle='#c6dc62';c.beginPath();c.moveTo(x-rx,y+ry*.55);c.quadraticCurveTo(x-rx*.2,y-ry*1.2,x+rx,y-ry*.5);c.quadraticCurveTo(x+rx*.4,y+ry*1.3,x-rx,y+ry*.55);c.fill();c.fillStyle='#fbffe0';c.beginPath();c.ellipse(x+rx*.02,y-ry*.02,rx*.42,ry*.5,-.2,0,TAU);c.fill();c.restore()};

  /* ================= LE CHEF ================= */
  const rot=(p,a)=>[p[0]*Math.cos(a)-p[1]*Math.sin(a),p[0]*Math.sin(a)+p[1]*Math.cos(a)];
  /* ================= blessures du Chef, v2 =================
   Niveau N = o.brk (0, 1, 2). 1 : ramure brisée, masque fendu à la joue, dos du manteau arraché ; 2 : ramure arrachée, l'autre brisée, la moitié du masque tombée
   (dessous, un visage de racines), dos ouvert jusqu'aux côtes de bois, bras à nu. Rien de sanglant : du bois, de la sève. */
const CB=RAM.CB=(()=>{let N=0;const H=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
const dech=(P,g,am,pas)=>{const R=[P[0]];for(let i=1;i<P.length;i++){const A=P[i-1],B=P[i],l=Math.hypot(B[0]-A[0],B[1]-A[1])||1,m=Math.max(1,Math.round(l/pas/2.2));for(let j=1;j<=m;j++){const v=j/m,k=j<m?(H(i*7+j,g)-.5)*am*.7:0;R.push([mixn(A[0],B[0],v)-(B[1]-A[1])/l*k,mixn(A[1],B[1],v)+(B[0]-A[0])/l*k])}}return R};
const traj=(c,L)=>{c.beginPath();L.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]))},pol=(c,L,col)=>{traj(c,L);c.closePath();c.fillStyle=col;c.fill()};
const sous=(c,B,fn)=>{const m=c.getTransform(),k=Math.hypot(m.a,m.b),e=document.createElement('canvas');e.width=Math.ceil(B[2]*k);e.height=Math.ceil(B[3]*k);const x=e.getContext('2d');x.setTransform(k,0,0,k,-B[0]*k,-B[1]*k);x.lineCap=x.lineJoin='round';fn(x);c.save();c.globalCompositeOperation='destination-over';c.drawImage(e,B[0],B[1],e.width/k,e.height/k);c.restore();e.width=e.height=0};
const BOIS=['#5a4122','#a9834a','#f3deaa'],PALE=['#4a3b22','#b09a63','#fff2cc'];
/* mord : enlève la matière entre le bord arraché B et le dehors F, peint dessous, puis l'épaisseur du bois frais et ses échardes */
const mord=(c,box,B,F,dessous,w,T)=>{T=T||BOIS;c.save();c.globalCompositeOperation='destination-out';pol(c,[...B,...F],'#000');c.restore();if(dessous)sous(c,box,c=>{dessous(c);
    /* ombre portée de la matière restée sur ce qui est dessous */
    c.globalCompositeOperation='source-atop';traj(c,B);c.lineJoin='round';c.strokeStyle='rgba(5,3,3,.5)';c.lineWidth=w*5;c.stroke()});
  const G=F.reduce((a,q)=>[a[0]+q[0]/F.length,a[1]+q[1]/F.length],[0,0]),n=B.length,dir=m=>{const x=G[0]-m[0],y=G[1]-m[1],d=Math.hypot(x,y)||1;return[x/d,y/d]};
  /* tranche de bois frais : large par endroits, nulle à d'autres */
  const I=B.map((m,i)=>{const d=dir(m),l=i&&i<n-1?w*(.5+2.3*H(i,w+2)*H(i,5)):0;return[m[0]-d[0]*l,m[1]-d[1]*l]});
  c.save();c.globalCompositeOperation='source-atop';c.lineCap=c.lineJoin='round';traj(c,I);c.strokeStyle='rgba(6,3,3,.8)';c.lineWidth=w*.9;c.stroke();pol(c,[...B,...I.slice().reverse()],T[1]);
  for(let i=1;i<n-1;i++){const a=B[i],b=I[i],k=B[i+1];pol(c,[a,b,[mixn(b[0],k[0],.5),mixn(b[1],k[1],.5)]],T[i%2?0:2])}traj(c,B);c.strokeStyle=T[2];c.globalAlpha=.55;c.lineWidth=.8;c.stroke();c.restore();
  for(let i=2;i<n-1;i+=3){const m=B[i],a=B[i-1],b=B[i+1],d=dir(m),l=w*(1+2.4*H(i,w)),p=[m[0]+d[0]*l,m[1]+d[1]*l];pol(c,[[mixn(m[0],a[0],.35),mixn(m[1],a[1],.35)],p,[mixn(m[0],b[0],.35),mixn(m[1],b[1],.35)]],T[1])}};
const cor=(P,w,n)=>({P:spl(P,n||7),w:u=>w*(.72+.4*Math.sin(Math.min(1,u*1.1)*3))}),pointe=(P,w)=>({P:spl(P,7),w:u=>w*(1-u*.86)});
const lueur=(c,x,y,r,a)=>{const g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,'rgba(236,255,180,'+a+')');g.addColorStop(.35,'rgba(185,207,90,'+a*.55+')');g.addColorStop(1,'rgba(120,150,50,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};
const fente=(c,d,w)=>{st(c,d,'rgba(8,4,3,.95)',w||2.4);c.save();c.translate(-.9,.5);st(c,d,'rgba(255,240,200,.5)',.8);c.restore()};
/* ---- masque ---- */
const visage=c=>{pol(c,[[2,-34],[-10,-33],[-19,-26],[-22,-17],[-19,-12],[-25,-4],[-26,2],[-20,6],[-22,14],[-10,18],[4,14],[6,-20]],'#0a0504');
  grp(c,[cor([[0,-33],[-12,-29],[-18,-20],[-15,-15]],6),cor([[4,-30],[-6,-25],[-12,-17],[-7,-10]],6)],C.ec,{rim:.5,rw:1});
  grp(c,[cor([[-15,-16],[-20,-5],[-24,0],[-18,5]],6.5),cor([[-5,-12],[-9,-3],[-17,4],[-20,13]],6),cor([[2,-8],[-3,4],[-10,9],[-13,18]],6)],C.ec,{rim:.4,rw:1});
  c.fillStyle='#050303';c.beginPath();c.ellipse(-17,-10,6,5,-.2,0,TAU);c.fill();st(c,'M-22 -13C-19 -16 -14 -16 -11 -13',C.ec[4],1.3)};
const fibres=c=>{pol(c,[[24,-24],[24,14],[10,24],[-2,20],[-2,-24]],'#0c0705');grp(c,[cor([[16,-22],[20,-8],[14,6],[6,17]],6),cor([[8,-16],[13,-4],[8,8],[1,16]],5)],C.ec,{rim:.3,rw:1})};
const DM=[[2,-42],[-3,-31],[1,-25],[-9,-19],[-6,-11],[-12,-5],[-8,2],[-13,8],[-8,12],[-11,24]];
const joue=c=>mord(c,[-44,-50,76,84],[[25,-9],[17,-7],[15,0],[9,3],[8,10],[2,13],[3,22]],[[32,28],[32,-22]],fibres,1.8,PALE);
const masque1=c=>{mask(c);joue(c);fente(c,'M-7 -37L-2 -29L5 -26L11 -18',1.9)};
const masque2=c=>{mask(c);joue(c);mord(c,[-44,-50,76,84],DM,[[-42,24],[-42,-42]],visage,2,PALE);fente(c,'M6 -37L4 -29L10 -24',1.6)};
const jaw2=c=>{jawP(c);c.setTransform(c.getTransform());mord(c,[-50,-16,72,58].map((v,i)=>i<2?v+(i?11:10):v),dech([[-9,14],[-13,22],[-6,27],[-11,34],[-5,44]],2,2.4,3),[[-32,46],[-32,8]],c=>grp(c,[pointe([[-4,24],[-12,29],[-19,26]],6),pointe([[-4,30],[-11,34],[-16,37]],5)],C.ec,{rim:.3}),2.2,PALE)};
/* ---- manteau ---- */
const MB=[-66,-160,150,110];
const dos1=c=>{mantle(c);mord(c,MB,dech([[64,-122],[50,-117],[45,-104],[36,-98],[41,-86],[31,-79],[35,-66],[25,-58],[24,-48]],7,5,5),[[24,-40],[84,-40],[84,-122]],c=>{pol(c,[[20,-126],[46,-122],[54,-108],[56,-88],[48,-62],[24,-56]],'#0b0605');
    grp(c,[cor([[30,-126],[50,-116],[57,-96],[50,-66]],9),cor([[26,-112],[42,-104],[46,-86],[40,-60]],8)],C.ec,{rim:.6});grp(c,[cor([[56,-108],[42,-96],[26,-92]],6),cor([[54,-84],[42,-76],[26,-74]],6)],C.ec,{rim:.35})},4)};
const dos2=c=>{mantle(c);mord(c,MB,dech([[6,-150],[12,-137],[1,-126],[13,-114],[3,-103],[10,-90],[-2,-80],[4,-66],[-8,-56],[-6,-46]],9,6,5),[[-6,-36],[86,-36],[86,-162],[6,-162]],c=>{
    /* côtes de bois : des arceaux, on voit la nuit entre eux */
    grp(c,[cor([[-4,-128],[22,-141],[48,-128],[59,-100],[52,-70]],9),pointe([[-4,-118],[20,-126],[40,-114],[50,-93]],9),cor([[-6,-104],[18,-110],[36,-98],[44,-78],[40,-56]],8)],C.ec,{rim:.75});
    grp(c,[pointe([[56,-112],[44,-104],[30,-108]],7),cor([[57,-86],[42,-80],[24,-86],[4,-80]],6)],C.ec,{rim:.4});
    grp(c,[pointe([[56,-104],[66,-112],[70,-124]],6),pointe([[50,-126],[56,-138],[54,-148]],5)],C.ec,{rim:.6})},4.4)};
/* ---- buste ---- */
const TBX=[-62,-140,136,190];
const buste1=c=>{torso(c);mord(c,TBX,dech([[52,-86],[38,-80],[30,-68],[18,-62],[22,-50],[34,-44],[52,-40]],4,4,5),[[66,-40],[66,-86]],c=>{pol(c,[[14,-88],[46,-88],[46,-36],[16,-40]],'#080504');grp(c,[cor([[44,-86],[34,-72],[38,-56],[46,-42]],7),cor([[30,-82],[24,-66],[30,-48]],6)],C.ec,{rim:.35})},3.6);
  grp(c,[pointe([[40,-22],[54,-26],[64,-40]],10)],C.ec,{rim:.5})};
const buste2=c=>{torso(c);mord(c,TBX,dech([[8,-128],[2,-110],[11,-97],[3,-83],[12,-70],[2,-58],[11,-46],[4,-33],[18,-24],[34,-30],[54,-20]],6,5,5),[[68,-20],[68,-130],[8,-130]],c=>{pol(c,[[0,-122],[34,-120],[42,-100],[42,-62],[36,-36],[42,-14],[4,-16]],'#070404');lueur(c,20,-64,32,.5);
    c.fillStyle='#c6dc62';c.beginPath();c.ellipse(20,-64,3.6,8,.3,0,TAU);c.fill();grp(c,[cor([[6,-80],[22,-78],[30,-62],[22,-46]],4.4,8),cor([[8,-56],[16,-74],[32,-72]],3.6,8)],C.ec,{rim:.3,rw:.9});
    grp(c,[cor([[-2,-112],[22,-116],[42,-104],[44,-88]],8),cor([[-2,-92],[24,-96],[44,-84],[45,-66]],7),cor([[0,-44],[22,-38],[40,-46],[45,-62]],8),cor([[0,-26],[24,-20],[44,-28]],8)],C.ec,{rim:.55})},4);
  grp(c,[pointe([[36,-10],[54,-12],[66,-26]],11),pointe([[34,2],[52,10],[68,4]],9),pointe([[-24,-20],[-46,-18],[-58,-30]],9)],C.ec,{rim:.5})};
/* ---- bras ---- */
const nu=f=>c=>{const E=f?C.ecF:C.ec,r=f?.25:.5;grp(c,[cor([[-6,-5],[22,7],[50,-5],[77,4]],10)],E,{rim:r});grp(c,[cor([[-6,6],[20,-8],[48,7],[77,-3]],10),cor([[-4,0],[34,1],[77,0]],6)],E,{rim:r});
  /* ce qui reste du canon : un moignon d'écorce au coude, la corde au poignet, des fibres qui rebiquent */
  c.save();const q=document.createElement('canvas');q.width=q.height=1;c.restore();
  const D=dech([[14,-19],[9,-10],[16,-3],[8,5],[13,18]],3,4,4);pol(c,[[-8,-13],[4,-19],...D,[0,18],[-8,11]],E[2]);traj(c,D);c.strokeStyle='rgba(6,3,3,.9)';c.lineWidth=4.4;c.stroke();c.strokeStyle=f?'#5a4122':'#a9834a';c.lineWidth=3;c.stroke();if(!f){c.strokeStyle='#f3deaa';c.lineWidth=.9;c.stroke()}
  grp(c,[pointe([[24,-5],[32,-14],[44,-17]],5),pointe([[40,6],[50,14],[60,15]],5),pointe([[54,-5],[62,-11],[66,-18]],4)],E,{rim:r});
  for(let i=0;i<3;i++)st(c,'M'+(66+i*3.4)+' -8L'+(67+i*3.4)+' 8',i%2?C.oc[0]:C.oc[f?0:1],2.6)};
const avB=f=>c=>{foArm(f)(c);mord(c,[-22,-32,112,64],dech([[0,22],[6,9],[17,12],[22,1],[34,5],[38,-4],[50,1],[57,16]],5,3.4,4),[[57,28],[0,28]],c=>{pol(c,[[0,-6],[60,-6],[60,8],[0,13]],'#0b0605');grp(c,[cor([[-4,2],[20,10],[44,3],[64,6]],7),cor([[0,12],[24,3],[60,9]],6)],f?C.ecF:C.ec,{rim:.3})},3)};
const haut2=c=>{upArm(0)(c);mord(c,[-28,-32,124,66],dech([[6,-24],[12,-12],[26,-14],[32,-4],[44,-9],[52,-22]],8,4,4),[[52,-30],[6,-30]],c=>{pol(c,[[4,-12],[56,-10],[56,4],[4,4]],'#0b0605');grp(c,[cor([[0,-6],[24,-11],[56,-7]],7)],C.ec,{rim:.5})},3.4)};
const ep2=c=>{paul(c);mord(c,[-46,-66,96,122],dech([[-4,-52],[-2,-32],[8,-24],[4,-14],[15,-8],[12,2],[22,8],[20,20],[32,24]],6,4,4),[[48,24],[48,-60],[-4,-60]],c=>{pol(c,[[-6,-22],[14,-20],[24,-8],[24,16],[4,22]],'#0b0605');grp(c,[cor([[-6,-20],[12,-18],[23,-4],[22,16]],7),cor([[-6,-8],[8,-6],[14,8],[10,22]],6)],C.ec,{rim:.5})},3.4)};
/* ---- ce qui vole ---- */
const ecl=(c,L,E,w)=>{pol(c,L.map(p=>[p[0]+1.4,p[1]+2.4]),'rgba(5,3,3,.95)');pol(c,L,E[2]);c.save();traj(c,L);c.closePath();c.clip();const k=L.slice(0,Math.ceil(L.length/2));pol(c,[...k.map(p=>[p[0]*.96,p[1]*.96]),[0,0]],E[4]);pol(c,[...L.slice(Math.ceil(L.length/2)-1).map(p=>[p[0],p[1]]),[2,4]],E[1]);c.restore();traj(c,L);c.closePath();c.strokeStyle='rgba(8,4,3,.85)';c.lineWidth=1.4;c.stroke();traj(c,L.slice(w));c.strokeStyle='#d8b374';c.lineWidth=2.4;c.stroke()};
const brut=(c,L,ox,oy,fn,w)=>{c.save();c.translate(1.4,2.4);pol(c,L,'rgba(5,3,3,.95)');c.restore();c.save();traj(c,L);c.closePath();c.clip();c.save();c.translate(-ox,-oy);fn(c);c.restore();c.lineJoin='round';traj(c,L.slice(w));c.strokeStyle='#a9834a';c.lineWidth=5;c.stroke();c.strokeStyle='#5a4122';c.lineWidth=1.2;c.stroke();c.restore();traj(c,L);c.closePath();c.strokeStyle='rgba(8,4,3,.9)';c.lineWidth=1.5;c.stroke()};
const BIT={e1:c=>brut(c,[[-15,-28],[-3,-23],[5,-29],[14,-22],[17,-4],[12,14],[3,29],[-4,16],[-13,17],[-18,-2]],22,-100,mantle,5),e2:c=>brut(c,[[-19,-10],[-6,-15],[4,-11],[17,-14],[19,2],[9,5],[6,14],[-4,8],[-13,12],[-20,3]],-22,-92,torso,5),
  m1:c=>ecl(c,[[-9,-15],[5,-13],[10,0],[4,14],[-3,17],[0,6],[-6,2],[-3,-5]],C.os,3),
  m2:c=>{c.save();c.translate(16,8);mask(c);c.globalCompositeOperation='destination-out';pol(c,[...DM,[40,24],[40,-42]],'#000');c.restore()},
  af:c=>ANTL({base:[0,0],pts:[[12,-26],[20,-58]],w:[22,5],w0:17,deb:1,tines:[[.14,-2.7,40,8],[1,-1.0,32,5],[1,-2.0,28,4.5]]},false)(c)};
const bit=(c,k)=>bake(c,'bl_'+k,k==='af'?[-90,-130,170,170]:[-52,-52,104,104],BIT[k]);
const V={1:{mask:masque1,mantle:dos1,torso:buste1,faN:avB(0),faF:avB(1)},2:{mask:masque2,mantle:dos2,torso:buste2,faN:nu(0),faF:nu(1),uaN:haut2,paul:ep2,jaw:jaw2}};
/* pièce de l'état : clé, cadre, dessin */
const v=(k,box,fn)=>{const f=N&&(V[N][k]);return f?[k+'_b'+N,k==='torso'?TBX:box,f]:[k,box,fn]};
/* ---- posture ---- hanche, dos, tête, mains : il tient à son bâton */
/* cuisson d'avance (36-chef-masse.js, pendant l'arrivée) : une pièce par appel, vrai quand tout est prêt */
const CADRE={mask:[-44,-50,76,84],mantle:[-66,-160,150,110],torso:TBX,faN:[-22,-32,112,64],faF:[-22,-32,112,64],uaN:[-28,-32,124,66],paul:[-46,-66,96,122],jaw:[-50,-16,72,58]},FILE=[1,2].flatMap(n=>Object.keys(V[n]).map(k=>[k+'_b'+n,CADRE[k],V[n][k]]));
const chauffe=(c,i)=>{const z=FILE[i];if(z){bake(c,...z);return false}const b=Object.keys(BIT)[i-FILE.length];if(b){bit(c,b);return false}return true};
const PO=[null,{hip:[3,4],lean:.12,hd:.12,eN:[6,10],hN:[8,6],eF:[2,10],hF:[-8,22],sa:-.05},{hip:[8,6],lean:.25,hd:.13,eN:[-4,-14],hN:[-6,-26],eF:[-6,16],hF:[-18,40],sa:-.12}];
let g1=1,tp=-1;
const pose=(P,t,n,u,occ)=>{if(!n)return P;const dt=Math.min(.05,Math.max(0,t-tp));tp=t;g1+=((occ?.4:1)-g1)*Math.min(1,dt*5);const e=u<0?1:sm((u-.35)/1.1),A=PO[n-1],B=PO[n],R=Object.assign({},P),tr=u<0||u>2?0:Math.exp(-u*3)*Math.sin(u*44);
  for(const k in B){const b=B[k],a=A?A[k]:null;R[k]=Array.isArray(b)?P[k].map((x,i)=>x+mixn(a?a[i]:0,b[i],e)*g1):P[k]+mixn(a||0,b,e)*g1}
  R.lean+=.03*tr+.012*Math.sin(t*2.3)*(n>1?1:0);R.hd+=.09*tr;R.eyes=(P.eyes==null?1:P.eyes)*(n>1&&Math.sin(t*1.9)+Math.sin(t*5.3)>1.75?.45:1);R.jaw=Math.min(1,(P.jaw||0)+.12*n);return R};
/* écailles qui pendent au bout d'un lien, dans le repère du buste */
const pend=(c,t,lean)=>{if(!N)return;const M=MEM;for(const [x,y,l,k,s,f] of N>1?[[4,-78,16,'e1',.72,0],[44,-60,10,'e2',.8,1.3]]:[[30,-74,9,'e1',.66,0]]){const a=lean+.09*Math.sin(t*1.7+f)-M.bd*.012-M.an*.8;c.save();c.translate(x,y);c.rotate(a);st(c,'M0 0L0 '+l,C.oc[0],2.4);st(c,'M0 0L0 '+l,C.oc[2],.9);c.translate(0,l+18*s);c.scale(s,s);bit(c,k);c.restore()}};
/* gouttes de sève : du masque et du flanc, lentes */
const goutte=(c,x,y,t,f,h)=>{const u=((t*.55+f)%1),r=u<.45?u/.45:1,yy=y+(u<.45?r*4:4+Math.pow((u-.45)/.55,2)*h),A=c.globalAlpha;c.globalAlpha=A*(u>.85?(1-u)/.15:1);c.fillStyle='#8fa63c';c.beginPath();c.moveTo(x,yy-5*r);c.quadraticCurveTo(x+2.6*r,yy+1,x,yy+2.6*r);c.quadraticCurveTo(x-2.6*r,yy+1,x,yy-5*r);c.fill();c.fillStyle='#f0ffc0';c.fillRect(x-.9,yy-.6,1,1.4);c.globalAlpha=A};
/* ---- le choc : à l'écran, devant la masse ---- [pièce, départ (tête ou dos), vitesse, tour, taille] */
const JET=[null,[['m1',[14,6],[70,-300],8,1.05],['e1',[58,40],[190,-330],-6,1],['e2',[62,58],[250,-210],9,1],['e1',[50,62],[120,-420],7,.8],['e2',[34,30],[-60,-380],-9,.8]],
  [['m2',[-10,4],[-170,-280],-5.4,1],['af',[34,-70],[190,-330],4.6,.82],['e1',[44,30],[230,-300],-7,1.05],['e1',[60,50],[130,-430],8,.9],['e2',[30,34],[-110,-420],-9,1],['e2',[66,70],[280,-190],10,.9],['e1',[24,60],[-210,-230],6,.75],['m1',[2,14],[-90,-360],9,.9]]];
let D0=null;
/* os et bois : l'éclat commun */const BRIS=[['#1a100a','#3a2416','#6b4629','#8f6a40','#b99360','#e0c795'],['#3a2c1c','#6e5838','#a68c5c','#cdb686','#e6d8ae','#f6efd4'],['#1c2a0e','#34501a','#55762a','#7f9c42','#a9bf62','#d6e49a']];
const choc=(c,t,n,u,tete,sol)=>{u-=n>1?.34:.26;if(!n||u<0||u>4.6)return;const id=n+'|'+Math.round((t-u)*50);if(!D0||D0.id!==id)D0={id,p:tete.slice()};const G=950,A=c.globalAlpha;
  if(u<1.1)for(let i=0;i<34;i++){const a=H(i,3)*TAU,w=130+330*H(i,5),x=D0.p[0]+30+Math.cos(a)*w*u,y=D0.p[1]+20+(Math.sin(a)*w-150)*u+.5*G*u*u;if(y>sol+8)continue;const z=(2+3*H(i,7))*(1-u/1.3);c.globalAlpha=A*(1-cl((u-.7)/.4));LB.matiere.eclat(c,BRIS[i%5?i%2:2],i%3?4+i%4:i%4,x,y,a+u*9,z*.085)}c.globalAlpha=A;
  JET[n].forEach(([k,o,vv,r2,s],i)=>{s*=.86;const s0=sol+(i*7)%15,p=[D0.p[0]+o[0],D0.p[1]+o[1]],h=s0-9*s-p[1],t1=(-vv[1]+Math.sqrt(vv[1]*vv[1]+2*G*Math.max(1,h)))/G,vb=(vv[1]+G*t1)*.28,t2=2*vb/G,al=1-cl((u-3.6)/.9);if(al<=0)return;let x,y,a;
    if(u<t1){x=p[0]+vv[0]*u;y=p[1]+vv[1]*u+.5*G*u*u;a=r2*u}else{const z=Math.min(u-t1,t2),r=r2*t1,f=(Math.round(r/Math.PI-.5)+.5)*Math.PI+(i%2?.14:-.1);x=p[0]+vv[0]*t1+vv[0]*.35*z;y=s0-9*s-(vb*z-.5*G*z*z);a=mixn(r,f,sm(z/t2))}
    c.save();c.globalAlpha=A*al;if(u>=t1){c.fillStyle='rgba(1,4,6,.5)';c.beginPath();c.ellipse(x,s0+1,24*s,4,0,0,TAU);c.fill()}c.translate(x,y);c.rotate(a);c.scale(s,s);bit(c,k);c.restore()})};
return{set:n=>{N=Math.min(2,n|0)},n:()=>N,v,pose,pend,goutte,choc,chauffe}})();
RAM.chef=(c,o,I)=>{CB.set(o.brk);X=c;HZ=0;c.lineCap=c.lineJoin='round';
    const t=o.t,rg=o.rg||0,B=beat(t),kn=o.kneel||0,M=MEM,heap=o.heap==null?0:o.heap;M.lo=o.lourde;
    const res=Math.abs(t-M.t)>.25||t<M.t-1e-4||M.S!==S;const dt=res?0:Math.max(0,t-M.t);M.t=t;M.S=S;
    /* respiration : la poitrine monte, les épaules suivent, la tête en dernier */
    const bp=t*1.55,br=Math.sin(bp)*(1-kn*.55),br2=Math.sin(bp-.5)*(1-kn*.55),br3=Math.sin(bp-1)*(1-kn*.55),sway=Math.sin(t*.62)*(1-kn);
    const lean=o.lean+sway*.012,hip=[o.hip[0]+sway*2.2,o.hip[1]+br*1.1],toG=p=>{const r=rot(p,-lean);return[hip[0]+r[0],hip[1]+r[1]]};
    /* tête : elle suit avec un léger retard, la ramure encore un peu plus */
    const hd=(o.hd||0)+.035*Math.sin(t*.47)+.02*Math.sin(t*1.13);
    if(res||M.hx==null){M.hx=hd;M.hv=0;M.an=0;M.av=0;M.bd=0;M.bv=0}else{const n=Math.max(1,Math.round(dt*120)),h=dt/n;for(let i=0;i<n;i++){const a=(hd-M.hx)*420-M.hv*34;M.hv+=a*h;M.hx+=M.hv*h;const w=-M.hv*.055;M.av+=((w-M.an)*260-M.av*15)*h;M.an+=M.av*h;const z=-M.hv*9;M.bv+=((z-M.bd)*70-M.bv*7)*h;M.bd+=M.bv*h}}
    const ha=-(.22+M.hx)-lean*.0+br3*.012,dodo=heap<.5;
    /* ombre au sol */
    if(dodo&&!(o.staff&&o.staff.air)){c.fillStyle='rgba(0,0,0,.5)';c.beginPath();c.ellipse(4,3,118,12,0,0,TAU);c.fill()}
    /* cape */
    {const A=[toG([54,-108+br]),toG([32,-122+br]),toG([-4,-118+br])],fl=heap>.02?x=>mixn(-4,-122+Math.pow(Math.max(0,Math.abs(x-6)-40)/96,2)*34,heap):()=>-4;
      if(res||!M.cp){M.cp=capeInit(A);for(let i=0;i<70;i++)capeStep(M.cp,A,t-1.2+i/60,.3,fl)}
      else{const n=Math.min(4,Math.max(0,Math.round(dt*60+(M.r||0))));M.r=dt*60+(M.r||0)-n;for(let i=0;i<n;i++)capeStep(M.cp,A,t,.3+1.5*(o.cape||0)+.5*rg,fl)}
      capeDraw(c,M.cp)}
    /* jambes : hanches, genoux, pieds posés */
    const J=[[[17,2],o.kF,o.fF,1],[[-15,5],o.kN,o.fN,0]];
    c.save();if(heap>.02){c.beginPath();c.rect(-900,-900,1800,900+o.clipY);c.clip()}
    if(heap<.98)for(const [j,k0,f0,f] of J){const a=toG(j),[k,q]=ik(a,[f0[0],f0[1]-10],k0,TH,SH);
      seg(c,'th'+f,[-34,-36,140,72],thigh(f),a,k,TH);if(!f)rimS(c,a,k,20,14,.4);
      c.save();c.translate(f0[0],f0[1]);c.scale(1,1-kn*.25);bake(c,'ft'+f,[-70,-44,130,64],foot(f));c.restore();
      seg(c,'sh'+f,[-24,-34,120,64],shin(f),k,q,SH);if(!f)rimS(c,k,q,19,10,.4);
      c.save();c.translate(k[0],k[1]);c.rotate(Math.atan2(k[1]-(a[1]+q[1])/2,k[0]-(a[0]+q[0])/2)*.0+Math.PI*.94);bake(c,'kn'+f,[-30,-26,76,52],knob(f,1.08));c.restore();
      if(rg>.3&&!f){c.beginPath();const V=new Path2D();V.moveTo(a[0],a[1]);V.quadraticCurveTo(k[0]-6,k[1]-16,k[0]+4,k[1]+8);V.lineTo(q[0],q[1]);seve(c,V,rg*(.35+.4*B),1.5)}}
    c.restore();
    /* bras du fond */
    const sF=toG([27,-108+br2]),hFt=toG(o.hF),[eF,hF]=ik(sF,hFt,toG(o.eF),UA,FA);
    seg(c,'uaF',[-28,-32,124,66],upArm(1),sF,eF,UA);
    if(!(o.gF&&o.staff))griffe(c,hF,Math.atan2((o.dF||[-.3,1])[1],(o.dF||[-.3,1])[0])*.55+Math.atan2(hF[1]-eF[1],hF[0]-eF[0])*.45+.04*Math.sin(t*1.9),.35+.35*(o.jaw||0)+.1*Math.sin(t*1.3),1.2,1);
    seg(c,...CB.v('faF',[-22,-32,112,64],foArm(1)),eF,hF,FA);c.save();c.translate(eF[0],eF[1]);c.rotate(Math.atan2(eF[1]-(sF[1]+hF[1])/2,eF[0]-(sF[0]+hF[0])/2));bake(c,'elF',[-30,-26,76,52],knob(1,.8));c.restore();rimS(c,sF,eF,16,12,.45);rimS(c,eF,hF,15,8,.45);
    /* pris dans la souche : le tronc qui porte la ceinture et descend dans la greffe ; le haut suit le bassin, le pied reste planté. Il se tend quand il se dresse : jamais de vide sous la taille */
    {const g=sm((heap-.6)/.35);if(g>0){const b=[mixn(hip[0],0,.75),-86],h=(b[1]-hip[1])*g/64;c.save();c.transform(1,0,(b[0]-hip[0])/64,h,b[0]-(b[0]-hip[0]),b[1]-64*h);bake(c,'taille',[-68,-4,136,74],taille);c.restore()}}
    /* pagne : cinq pans qui balancent, sous la ceinture */
    c.save();c.translate(hip[0],hip[1]);c.rotate(-lean);
    if(heap<.98){const kk=o.cape||0;for(let i=4;i>=0;i--){const x=-38+i*18,w=22,s=Math.sin(t*1.2-i*.7)*3+kk*(4+i*2)+(lean-.14)*46,L=62+(i%2?14:0)-kn*18,f=i>2;c.fillStyle=f?C.ma[0]:C.ma[1];c.beginPath();c.moveTo(x,8);c.lineTo(x+w,6);c.quadraticCurveTo(x+w+3+s*.4,L*.6,x+w-2+s,L-6);c.lineTo(x+w*.5+s,L+8);c.lineTo(x+1+s,L-4);c.quadraticCurveTo(x-2+s*.4,L*.6,x,8);c.fill();
      c.fillStyle=f?C.ma[1]:C.ma[2];c.beginPath();c.moveTo(x+2,9);c.lineTo(x+10,9);c.quadraticCurveTo(x+9+s*.4,L*.6,x+8+s,L);c.lineTo(x+2+s,L-5);c.quadraticCurveTo(x-1+s*.4,L*.6,x+2,9);c.fill();
      c.strokeStyle=f?C.oc[0]:C.oc[1];c.lineWidth=3;c.beginPath();c.moveTo(x+2+s*.95,L-11);c.lineTo(x+w*.5+s*.97,L);c.lineTo(x+w-3+s*.95,L-13);c.stroke()}}
    /* buste */
    c.save();c.translate(0,-10);c.scale(1+br*.006,1+br*.011);c.translate(0,10);bake(c,...CB.v('torso',[-62,-140,130,190],torso));
    seve(c,'M0 -120C-3 -108 3 -96 0 -84C-3 -74 2 -66 0 -60',.1+.9*cl((rg-.2)*1.25)*(.6+.4*B),2.2);if(rg>.3){const v=rg*(.45+.5*B);seve(c,'M0 -100C-12 -96 -20 -88 -30 -92M0 -84C-10 -78 -22 -76 -28 -68M1 -92C14 -90 24 -80 38 -84',v*.8,1.4);seve(c,'M-34 -38C-10 -26 14 -28 40 -44M-34 -8C-10 4 20 2 40 -8',v*.55,1.3)}
    c.restore();c.restore();
    /* bras de devant et bâton */
    const sN=toG([-32,-102+br2]),hNt=toG(o.hN),[eN,hN]=ik(sN,hNt,toG(o.eN),UA,FA);
    const St=o.staff;let top=null,butt=null;const hp=St&&(St.free||hN);
    if(St){St.a-=.13*(o.pl||0)*(1-kn);const d=[Math.cos(St.a),Math.sin(St.a)],dn=mixn(Math.max(St.bas||96,Math.min(208,St.dn==null?152:St.dn)),206,o.gd||0),up=STF-dn;top=[hp[0]+d[0]*up,hp[1]+d[1]*up];butt=[hp[0]-d[0]*dn,hp[1]-d[1]*dn]}
    seg(c,...CB.v('uaN',[-28,-32,124,66],upArm(0)),sN,eN,UA);rimS(c,sN,eN,17,12,.42,.4);
    if(St)RAM.staff(c,butt,St.a,t,rg,St.swing||0,B);
    seg(c,...CB.v('faN',[-22,-32,112,64],foArm(0)),eN,hN,FA);rimS(c,eN,hN,16,8,.45,.45);
    c.save();c.translate(eN[0],eN[1]);c.rotate(Math.atan2(eN[1]-(sN[1]+hN[1])/2,eN[0]-(sN[0]+hN[0])/2));bake(c,'elN',[-30,-26,76,52],knob(0,.86));c.restore();
    if(St&&!St.free){c.save();c.translate(hN[0],hN[1]);poignet(c,St.a,hN,eN);bake(c,'fist',[-32,-28,64,56],fist(0));c.restore();if(o.gF){c.save();c.translate(hF[0],hF[1]);poignet(c,St.a,hF,eF);c.scale(.94,.94);bake(c,'fistF',[-32,-28,64,56],fist(1));c.restore()}}
    else griffe(c,hN,Math.atan2((o.dN||[-.4,1])[1],(o.dN||[-.4,1])[0])*.6+Math.atan2(hN[1]-eN[1],hN[0]-eN[0])*.4,.6,1.15,0);
    if(rg>.3){const V=new Path2D();V.moveTo(sN[0],sN[1]);V.quadraticCurveTo(eN[0]-4,eN[1]-14,eN[0],eN[1]);V.lineTo(mixn(eN[0],hN[0],.8),mixn(eN[1],hN[1],.8));seve(c,V,rg*(.35+.45*B),1.5)}
    /* mantelet, épaulière, cou, tête */
    c.save();c.translate(hip[0],hip[1]);c.rotate(-lean);c.translate(0,br2*1.6);
    c.save();c.translate(-16,-126);c.rotate(-.7+ha*.25);bake(c,'neck',[-30,-46,60,72],c=>{pi(c,'M-15 14C-15 -6 -13 -24 -10 -38L12 -38C15 -20 17 -2 17 16Z',C.ec[1],[['M-15 14C-15 -6 -13 -24 -10 -38L-1 -38C-3 -20 -3 0 -2 16Z',C.ec[2]]],TB);for(const x of[-6,2,9])st(c,'M'+x+' 14Q'+(x-3)+' -10 '+x+' -36','rgba(6,3,3,.6)',2)});c.restore();
    bake(c,...CB.v('mantle',[-66,-160,150,110],mantle));CB.pend(c,t,lean);M.tl=-Math.tan(Math.max(-.9,Math.min(.9,lean)))*.8;
    for(let i=0;i<0;i++){const x=0,y=0,l=0;strand(c,x,y,l,l*M.tl+Math.sin(t*1.5+i*.8)*3+(o.cape||0)*4-M.bd*.1,6.4,C.ma[i%2?1:2],i%2?null:C.ma[3])}
    {const aa=Math.atan2(eN[1]-sN[1],eN[0]-sN[0])+lean,d=((aa-2.1+Math.PI*3)%(Math.PI*2))-Math.PI;c.save();c.translate(-34,-106);c.rotate(d*.34);bake(c,...CB.v('paul',[-46,-66,96,122],paul));c.restore()}
    c.translate(-34,-154+br3*1.2);c.rotate(ha);c.scale(1.2,1.2);M.tg=Math.tan(Math.max(-1,Math.min(1,ha-lean)))*.8;M.tg2=Math.tan(Math.max(-1,Math.min(1,ha-lean+.36)))*.8;
    RAM.tete(c,o,t,rg,I,B);
    c.restore();
    const Lk=o.lash;if(top&&Lk)RAM.lash(c,top,Lk,t,rg);
    return{hN,hF,top}};
  RAM.tete=(c,o,t,rg,I,B)=>{const M=MEM,jaw=.5*(o.jaw||0)+.06*Math.sin(t*2.1),ja=-Math.max(0,jaw)*.5,ey=o.eyes==null?1:o.eyes;
    const ant=(Bn,f,ph,k)=>{c.save();c.translate(Bn.base[0],Bn.base[1]);c.rotate(.36+M.an*(f?1:.7)+Math.sin(t*.9+ph)*.012);c.scale(.83,.83);c.translate(-Bn.base[0],-Bn.base[1]);
      /* mousse pendue */
      const P=k.P||(k.P=spl([Bn.base].concat(Bn.pts),8));(Bn.cas>1?[]:[[.3,50,7],[.44,30,5],[.56,40,6],[.72,26,5],[.9,22,4]]).forEach(([u,l,w],n)=>{const a=P[Math.round(u*(P.length-1))];strand(c,a[0],a[1]+2,l*(1-rg*.3),l*M.tg2+Math.sin(t*1.25+n+ph)*4-M.bd*.7-M.an*60,w,f?C.ma[2]:C.ma[1],f?C.ma[3]:null)});
      bake(c,'ant'+(f?1+(Bn.cas||0):Bn.cas?'F':0),[-190,-260,380,290],ANTL(Bn,f));
      if(f){const m=c.getTransform();RAM.pointe=[1,2].map(n=>{const p=n>1?[-29,-43]:[-90,-84];return[m.a*p[0]+m.c*p[1]+m.e,m.b*p[0]+m.d*p[1]+m.f]})}   /* où cassent les deux morceaux, en pixels du calque */
      if(rg>.02){const v=cl((rg-.1)*1.11)*(.6+.4*beat(t-.05*ph))*(f?1:.55);const V=k.V||(k.V=(()=>{const q=new Path2D();P.forEach((p,i)=>i<3?0:i===3?q.moveTo(p[0],p[1]):i<P.length-2?q.lineTo(p[0]+Math.sin(i*1.7)*1.6,p[1]):0);Bn.tines.forEach(([u,an,len],n)=>{if(n===2)return;const a=P[Math.round(u*(P.length-1))],e=.55*(f?1:-1);q.moveTo(a[0],a[1]);q.quadraticCurveTo(a[0]+Math.cos(an+e)*len*.42,a[1]+Math.sin(an+e)*len*.42,a[0]+Math.cos(an)*len*.8,a[1]+Math.sin(an)*len*.8)});return q})());seve(c,V,v,1.7);
        Bn.tines.forEach(([u,an,len],n)=>{const a=P[Math.round(u*(P.length-1))],x=a[0]+Math.cos(an)*len*1.08,y=a[1]+Math.sin(an)*len*1.08;c.fillStyle=SAP(.35*v);c.beginPath();c.arc(x,y,5.5,0,TAU);c.fill();c.fillStyle='rgba(243,255,200,'+v+')';c.beginPath();c.arc(x,y,2.1,0,TAU);c.fill()})}
      c.restore()};
    ant(I.BF,false,1.3,I.BF.k||(I.BF.k={}));
    bake(c,'hood',[-26,-64,96,116],hood);
    ant(I.BN,true,0,I.BN.k||(I.BN.k={}));
    /* barbe de radicelles : du menton, en retard sur la tête */
    c.save();c.translate(10,11);c.rotate(ja);
    for(const i of[4,0,3,1,2]){const x=-30+i*7.6,l=[34,56,68,50,30][i];strand(c,x,20+Math.sin(i/4*3.1)*5,l,l*M.tg+Math.sin(t*1.3+i*.7)*3.4-M.bd*1.2-4+(i-2)*-2.4+(ja*-14),10.5,C.ma[i%2+1],i%2?null:C.ma[3])}
    c.restore();
    /* gueule, mâchoire, masque */
    c.fillStyle='#0a0504';c.beginPath();c.moveTo(-25,8);c.lineTo(12,8);c.lineTo(10,24);c.quadraticCurveTo(-6,30+jaw*16,-20,24+jaw*14);c.closePath();c.fill();
    if(rg>.05){c.fillStyle=SAP(.3*rg*B);c.fill()}
    c.save();c.translate(10,11);c.rotate(ja-(CB.n()>1?.2+.04*Math.sin(t*3.1):0));bake(c,...CB.v('jaw',[-50,-16,72,58],jawP));c.restore();
    bake(c,...CB.v('mask',[-44,-50,76,84],mask));if(CB.n()){CB.goutte(c,12,8,t,.2,70);if(CB.n()>1)CB.goutte(c,-19,6,t,.65,70)}
    const cg=((t%5.3)>5.16?.15:1),eg=(.72+.28*rg)*ey*cg;eye(c,CB.n()>1?-17:-22.6,-10,CB.n()>1?4.2:3.6,2.5,eg*.92,rg);eye(c,2.6,-10.6,5.2,3.4,eg,rg)};
  /* bâton : talon b, angle a ; la cloche fêlée pend sous le nœud et se balance avec l'élan */
  const SW={a:0,v:0,pa:null,t:-1};
  RAM.staff=(c,b,a,t,rg,sw,B)=>{c.save();c.translate(b[0],b[1]);c.rotate(a);bake(c,'staff',[-14,-78,452,150],staffP);if(rg>.3)seve(c,'M20 0C80 5 130 -4 190 2S300 -3 '+(STF-10)+' 0M'+(STF)+' -8L'+(STF+30)+' -40M'+STF+' 8L'+(STF+34)+' 36',rg*(.5+.5*B),1.8);
    const hx=STF-36,m=[b[0]+Math.cos(a)*hx,b[1]+Math.sin(a)*hx];c.restore();
    if(SW.pa==null||Math.abs(t-SW.t)>.25||t<SW.t){SW.a=SW.v=0;SW.px=m[0];SW.pv=0}else if(t>SW.t){const h=t-SW.t,vx=(m[0]-SW.px)/h,ac=(vx-SW.pv)/h;SW.pv=vx;SW.px=m[0];const n=4;for(let i=0;i<n;i++){SW.v+=(-46*Math.sin(SW.a)-SW.v*2.4-Math.max(-900,Math.min(900,ac))*.045)*h/n;SW.a+=SW.v*h/n}SW.a=Math.max(-1.3,Math.min(1.3,SW.a))}SW.pa=a;SW.t=t;
    c.save();c.translate(m[0]-9,m[1]);c.rotate(SW.a+Math.sin(t*1.7)*.05+sw);c.strokeStyle=C.oc[0];c.lineWidth=2.6;c.beginPath();c.moveTo(4,-6);c.lineTo(0,18);c.stroke();c.strokeStyle=C.oc[2];c.lineWidth=1;c.stroke();c.translate(0,23);bake(c,'bell',[-24,-14,48,54],bellP);c.restore();
    for(let i=0;i<3;i++)strand(c,m[0]+(i-1)*7+4,m[1]+4,24+i*7,Math.sin(t*1.4+i)*4+SW.a*-16,5,C.ma[i%2+1],i%2?C.ma[3]:null)};
})();
