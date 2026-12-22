/* ---------- phase II : signes au sol, coups de glace, contres (planche docs/planches/c4-p2-da.html, bouton Après) ----------
   Le signe dit le geste. Partie 1, l'ombre de la lame : elle s'allonge (bloquer), balaie en arc (sauter), s'étale en flaque (tenir), se détache et rampe (tenir puis relâcher). Partie 2, les mêmes formes en givre.
   Le froid : kit G4. Le chaud (contres) : LB.fx. Aucun contour autour d'un sort : la matière seule. */
const SO4=(()=>{const {T,TAU,cl,lp,rn,poly,brise,ligne,lisse,cristal}=K4,{S01,P2,PP,fillP}=O2,FX=LB.fx,{SX}=P2G,GY=VY,PX=VX,ez=es,NU='#04102c',GF='#c9f0f2',FEU3=['#d4501f','#ffb45c','#fff3cf'],FROID3=['#3f96bf',GF,'#fbfff6'];
/* ---------- éclats, chocs ---------- */
const pointe=(c,x,y,h,lean)=>{if(h<1)return;c.save();c.translate(x,y+2);c.rotate((lean||0)*.6);G4.gPt(c,Math.abs((x*7+y)|0),0,2,h/44,1);c.restore()};
const glacon=(c,x,y,a,l)=>G4.dEclat(c,x,y,a,l/23);
/* gerbe d'éclats de glace, u secondes après le choc. o : n, v vitesse, s taille, a0 et da secteur, sol, vie, seed, feu */
function eclats(c,x,y,u,o){const n=o.n||14,vie=o.vie||.8;if(u<0||u>vie)return;const r=rn(o.seed||3),k=u/vie,g=c.globalAlpha,v0=o.v||260;c.globalAlpha=g*(1-k*k*k);
  for(let i=0;i<n;i++){const a=(o.a0==null?-Math.PI:o.a0)+r()*(o.da==null?Math.PI:o.da),v=v0*(.35+r()),s=(o.s||7)*(.5+r()),w=(r()-.5)*16,ph=r()*TAU,px=x+Math.cos(a)*v*u;let py=y+Math.sin(a)*v*u+450*u*u,ro=ph+w*u;if(o.sol!=null&&py>o.sol){py=o.sol+(i%3)*2;ro=i%2?.1:-.1}glacon(c,px,py,ro,s*1.35)}
  c.globalAlpha=g;FX.gerbe(c,x,y,Math.max(.001,k*.9),Math.round(n*.8),v0*.42,o.feu?'#ffc768':'#f7fffa',o.seed||3)}
function choc(c,d,p){if(d<0||d>.3)return;const v=d/.3;FX.lames(c,p[0],p[1],4+24*v,18+46*Math.sqrt(v),11,.4,8*(1-v),FROID3);FX.etoile(c,p[0],p[1],20*(1-v),6,.2,'#fbfff6',.34)}
/* un contre touche : lames chaudes, onde rompue, braises et éclats */
function touche(c,d,p,k,s){if(d<0||d>.95)return;const e=1-Math.pow(1-cl(d/.22),3),f=1-cl(d/.5);if(f>0)FX.lames(c,p[0],p[1],6+40*k*cl(d/.5),(30+105*e)*k,15,.3+s,13*f*k,FEU3);for(let i=0;i<2;i++){const q=(d-i*.09)/.55;FX.onde(c,p[0],p[1],(26+140*q)*k,(18+88*q)*k,q,20-i*6,['#ff9a35','#ffe08a'],i*2+s)}
  FX.gerbe(c,p[0],p[1],Math.max(.001,d/.8),26,170*k,'#ffc768',41+s);eclats(c,p[0],p[1],d,{n:Math.round(16*k),v:420*k,s:9,a0:0,da:TAU,seed:41+s,vie:.9,sol:GY+6})}
/* ---------- givre sur la lame ---------- */
const surLame=(c,st,f)=>{c.save();c.translate(SX+st.H[0],GY+st.H[1]);c.rotate(st.A);f();c.restore()},C_=cristal;
function pointeLame(c,st,k){if(k<=0)return;const q=Math.PI/2;surLame(c,st,()=>{for(const [x,y,a,l,w,v] of [[168,-3,q-.5,40,6,-.1],[168,3,q+.5,42,6,.02],[186,-3,q-.34,40,6,.02],[150,3,q+.7,28,5,.08],[150,0,q,116,12,.06],[190,4,q+.28,46,6,.1]])C_(c,x,y,a,l*k,w*k,v)});if(k>.9)FX.etoile(c,SX+st.H[0]+Math.cos(st.A)*266,GY+st.H[1]+Math.sin(st.A)*266,12,4,gt*2,'#fbfff6',.3)}
function couperet(c,st,k,big){if(k<=0)return;const z=big?1.5:1;surLame(c,st,()=>{for(let i=0;i<8;i++){const x=58+i*25,l=(26+16*Math.sin(i*1.4+.4)+i*2)*z*k;C_(c,x,-5,.5,l*.62,6*z,-.16);C_(c,x,5,Math.PI-.5+(i%2?.16:0),l,8.5*z,i%2?.06:-.05)}C_(c,196,0,Math.PI/2,(big?104:74)*k,17*z*k,.05);C_(c,206,6,Math.PI/2+.4,50*z*k,9*z*k,.1)})}
/* ---------- signes au sol ---------- */
const L_=P2G.lame,bout=s=>{const a=Math.PI+.56-1.12*s;return[SX+410*Math.cos(a),GY+2+66*Math.sin(a)]},arc=(a,b,n)=>Array.from({length:n+1},(x,i)=>bout(lp(a,b,i/n)));   /* l'arc que suit la pointe de la lame fauchée */
const filet=(c,P)=>fillP(c,PP(P),NU);   /* l'ombre de la fusée, de l'armure jusqu'au signe */
/* bloquer : l'ombre de l'épée s'allonge jusqu'à ses pieds */
function ombreLame(c,p,a){if(p<=0||a<=0)return;const x0=560,x1=lp(500,258,ez(p)),y0=407,y1=lp(410,418,p),g=c.globalAlpha,P=[[x0+56,403],[x0+6,404],[x0+3,394],[x0-7,394],[x0-9,403],[lp(x0,x1,.6),lp(403,y1-6,.6)],[x1+22,y1-7],[x1-10,y1+1],[x1+22,y1+7],[lp(x0,x1,.6),lp(412,y1+6,.6)],[x0-11,412],[x0-11,422],[x0-1,422],[x0+4,411],[x0+56,411]];
  c.globalAlpha=g*a*.92;fillP(c,PP(P),NU);c.globalAlpha=g*a;brise(c,P.slice(4,9),'#86cfe0',1.8);brise(c,P.slice(8,11),'#2b77a8',1.4);if(p>.05)FX.etoile(c,x1-8,y1,7+9*p,4,.2,'#fbfff6',.3);c.globalAlpha=g}
/* sauter : elle balaie en arc ; givre : la même forme, partie de ses pieds */
function ombreArc(c,p,a,givre){if(p<=0||a<=0)return;const e=ez(p),A=arc(0,.5*e,8),g=c.globalAlpha,b=A[A.length-1];c.globalAlpha=g*a;if(!givre)filet(c,[[560,404],[560,411],[L_[0],L_[1]+4],[L_[0],L_[1]-4]]);fillP(c,PP([[L_[0],L_[1]+3]].concat(A.slice().reverse(),[[L_[0],L_[1]-3]])),givre?'rgba(134,207,224,.72)':'rgba(4,16,44,.9)');
  ligne(c,A,givre?'#f7fffa':'#5fb0cf',2.2);FX.brisure(c,[L_,[lp(L_[0],b[0],.5),lp(L_[1],b[1],.5)],b],1,3.4,givre?'#fbfff6':'#86cfe0',.2);if(givre)for(let i=1;i<A.length;i+=2)pointe(c,A[i][0],A[i][1],10+8*e,.4);FX.etoile(c,b[0],b[1],10,4,.3,'#fbfff6',.3);c.globalAlpha=g}
/* tenir : elle s'étale en flaque autour de lui ; leve : les pointes se dressent au coup */
function flaque(c,p,a,givre,big,leve){if(p<=0||a<=0)return;const e=ez(p),q=big?1.25:1,rx=(28+124*e)*q,ry=(7+25*e)*q,x=PX+6,y=GY+7,g=c.globalAlpha,bd=(k,s)=>lisse(c,Array.from({length:18},(v,i)=>{const an=i/18*TAU,z=k*(1+.07*Math.sin(i*2.6+s)+.05*Math.sin(gt*3+i));return[x+Math.cos(an)*rx*z,y+Math.sin(an)*ry*z]}),1);c.globalAlpha=g*a;
  if(!givre){filet(c,[[560,403],[560,412],[PX+60,y+10*e],[PX+60,y-10*e]]);c.globalAlpha=g*a*.9;bd(1,0);c.fillStyle=NU;c.fill();c.strokeStyle='#5fb0cf';c.lineWidth=1.5;c.stroke()}
  else{for(const [k,s,col] of [[1,0,'rgba(63,150,191,.75)'],[.8,2,'rgba(160,218,230,.8)'],[.5,4,'rgba(232,251,246,.75)']]){bd(k,s);c.fillStyle=col;c.fill()}for(let i=0;i<16;i++){const an=i/16*TAU+.2;pointe(c,x+Math.cos(an)*rx,y+Math.sin(an)*ry,(9+5*(i%3))*e*(1+2.4*leve),.3*Math.cos(an))}}c.globalAlpha=g}
/* ombre du Veilleur sous la lune (partie 2) et le givre qui la gagne : bloquer */
const OV=P2('M236 412Q250 406 266 412L214 448Q196 462 180 456Q176 446 190 438Z');
function ombreVeilleur(c,m){fillP(c,P2('M222 412Q236 404 262 406Q284 410 300 424Q330 440 322 446Q280 440 222 412Z'),'rgba(4,14,40,.42)');if(m>0){const g=c.globalAlpha;c.globalAlpha=g*m;fillP(c,OV,'rgba(3,10,30,.72)');c.globalAlpha=g}}
function givreOmbre(c,p,leve){if(p<=0)return;const e=ez(p),y1=lp(410,464,e);c.save();c.clip(OV);c.fillStyle='#5fb0cf';c.fillRect(150,400,140,y1-400);c.fillStyle='#c9f0f2';c.beginPath();c.moveTo(150,400);c.lineTo(290,400);c.lineTo(290,y1-9);for(let i=0;i<8;i++)c.lineTo(290-i*20,y1-(i%2?14:5));c.fill();c.restore();
  const P=[[250,414],[238,422],[226,430],[214,438],[202,446],[190,452]];for(let i=0;i<Math.ceil(P.length*e);i++)pointe(c,P[i][0],P[i][1],(15+5*(i%3))*(1+1.8*leve),-.3)}
/* rien : une ombre laissée au sol, le givre la gagne à la place de la sienne */
function ombreLaissee(c,p,a,leve,dx){if(a<=0)return;const g=c.globalAlpha;c.save();c.translate(dx,-2);c.globalAlpha=g*a;fillP(c,OV,'rgba(3,10,30,.6)');givreOmbre(c,p,leve);c.restore();c.globalAlpha=g}
const etire=(c,n)=>{c.translate(PX,GY+2);c.scale(1+2.1*n,1+1.5*n);c.translate(-PX,-GY-2)};   /* nuit de lune : les ombres s'allongent */
/* ---------- les coups ---------- */
/* la lame de givre qui fauche : crête de cristaux sur l'arc, lame posée de chant, poudre arrachée ; s : 0 côté mur, .5 sous lui, 1 côté caméra ; devant : la part passée devant lui */
function fauche(c,s,a,devant){if(a<=0)return;const b=bout(s),g=c.globalAlpha;if(!devant&&s>.02){c.globalAlpha=g*a*.6;fillP(c,PP([L_].concat(arc(Math.max(0,s-.42),s,8))),'rgba(134,207,224,.8)');c.globalAlpha=g*a;ligne(c,arc(Math.max(0,s-.6),s,8),'#fbfff6',2.4)}c.globalAlpha=g*a;
  for(let i=0;i<16;i++){const u=(i+.5)/16;if(u>s)break;if((u>.5)!==devant)continue;const q=bout(u);pointe(c,q[0],q[1],(17+11*Math.sin(i*2.7))*(.75+.5*u)*Math.min(1,(s-u)*14+.3),.5)}
  if((s>.5)===devant){const l=Math.hypot(b[0]-L_[0],b[1]-L_[1]),A=v=>T('glace',v);c.save();c.translate(L_[0],L_[1]-8);c.rotate(Math.atan2(b[1]-L_[1],b[0]-L_[0]));fillP(c,PP([[-6,12],[l,10],[l+14,7],[0,18]]),'rgba(4,16,44,.55)');poly(c,[[-14,-14],[l*.7,-11],[l+20,2],[l*.8,9],[-8,9]],A(.3));poly(c,[[-14,-14],[l*.7,-11],[l+20,2],[l*.6,-1],[-10,-3]],A(.86));poly(c,[[-10,-3],[l*.6,-1],[l+20,2],[-8,4]],A(.56));brise(c,[[-14,-14],[l*.7,-11],[l+20,2]],'#fbfff6',2);for(const u of [.16,.36,.56])C_(c,l*u,-12,-.6,16+10*u,4.5,.1);c.restore();G4.poudre(c,b[0],b[1]+3,.2+.3*s,34,22,3,.8)}c.globalAlpha=g}
/* onde de givre au ras des dalles, u : 0 au départ, 1 sous lui ; o : O centre, R portée, inv (elle se referme), tour (anneau entier), h hauteur */
function onde(c,u,devant,o){const O=o.O||P2G.onde,R=o.R||O[0]-PX,a=u<1?1:1-S01(u,1,.3);if(u<=0||a<=0)return;const rx=o.inv?R*(1-Math.min(u,1))+4:36+(R-36)*u,ry=rx*.16,a0=Math.PI*(o.tour?0:.6),a1=Math.PI*(o.tour?2:1.4),g=c.globalAlpha;c.globalAlpha=g*a;
  if(!devant){const s=o.inv?1:-1,m=(a0+a1)/2;for(const [q,w,col] of [[14,15,'rgba(43,119,168,.75)'],[24,9,'rgba(134,207,224,.7)'],[38,6,'rgba(134,207,224,.4)']])for(const [x,y] of o.tour?[[a0,a0+2.9],[a0+3.1,a1-.2]]:[[a0,m+.1],[m-.1,a1]])FX.virgule(c,O[0],O[1],Math.max(2,rx+s*q),Math.max(1,ry+s*q*.16),x,y,w,col)}
  const n=o.tour?24:18;for(let i=0;i<n;i++){const an=a0+(a1-a0)*(i+.5)/n,sn=Math.sin(an);if((sn>0)===devant)pointe(c,O[0]+Math.cos(an)*rx,O[1]+sn*ry,(38+18*Math.sin(i*2.3+u*11))*Math.min(1,u*5)*(.8+.35*sn)*(o.h||1),.4*Math.cos(an)*(o.inv?-1:1))}
  if(devant)for(let i=0;i<4;i++){const an=a0+(a1-a0)*(i+.5)/4,q=(gt*2.4+i*.3)%1;G4.poudre(c,O[0]+Math.cos(an)*rx,O[1]+Math.sin(an)*ry,q*.6+.02,26,20,i,.65)}c.globalAlpha=g}
/* lambeau d'ombre : la puce du tenir */
function lambeau(c,x,y,rot,s){s*=22;c.save();c.translate(x,y);c.rotate(rot);c.beginPath();c.moveTo(s*1.5,-s*.1);c.quadraticCurveTo(0,-s*.9,-s*1.2,-s*.5);c.lineTo(-s*.7,-s*.05);c.lineTo(-s*1.3,s*.35);c.quadraticCurveTo(0,s*.7,s*1.5,-s*.1);c.fillStyle='#061430';c.fill();c.beginPath();c.moveTo(s*1.5,-s*.1);c.quadraticCurveTo(0,-s*.9,-s*1.2,-s*.5);c.strokeStyle='#86cfe0';c.lineWidth=1.3;c.stroke();c.restore()}
/* colonne d'ombre torsadée, du sol à la boule ; reste : la part d'ombre encore à terre */
function colonne(c,t,w,reste){const B=P2G.boule,xc=B[0]-12,y=GY+6,s=Math.sin(t*7)*5,l=34*reste+6,g=c.globalAlpha,p=new Path2D();p.moveTo(xc-4,y);p.quadraticCurveTo(xc+6+s,y-34,B[0]-5*reste-2,B[1]+10);p.lineTo(B[0]+5*reste+2,B[1]+10);p.quadraticCurveTo(xc+l*.7+s,y-30,xc+l,y);p.closePath();c.globalAlpha=g*w;fillP(c,p,'#061430');
  c.strokeStyle='rgba(134,207,224,.75)';c.lineWidth=1.3;c.beginPath();c.moveTo(xc-4,y);c.quadraticCurveTo(xc+6+s,y-34,B[0]-5*reste-2,B[1]+10);c.stroke();for(let i=0;i<3;i++){const u=(t*1.8+i/3)%1,Y=lp(y,B[1]+12,u),x=lp(xc+l*.45,B[0],u)+s*(1-u)*Math.sin(u*3);brise(c,[[x-6*(1-u)-2,Y+3],[x+6*(1-u)+2,Y-3]],'rgba(134,207,224,'+.5*(1-u)+')',1)}c.globalAlpha=g}
/* ---------- fissures de la salle : quatre au mur quand le heaume se fend, puis une par figure (rage 2) et une par temps (ultime) ---------- */
function trace(seed,D,n){const r=rn(seed);return D.map(s=>{const p=[[s[0],s[1]]];let a=s[2];for(let i=0;i<n;i++){a+=(r()-.5)*1.1;const q=p[p.length-1],l=(13+r()*18)*(s[3]||1);p.push([q[0]+Math.cos(a)*l,q[1]+Math.sin(a)*l*(s[4]||1)])}return p})}
const MUR=trace(77,[[150,60,1.2],[880,100,2],[40,250,.6],[960,80,2.4]],6),FISS=[[[590,70,1.5],[166,150,1.9]],[[568,318,-1.3],[900,150,2.1]],[[60,110,1.2],[792,64,1.3]],[[620,424,2.95,1.6,.3],[560,300,-1.8]],[[700,432,.5,1.5,.35],[196,90,1.5]],[[640,446,2.2,1.8,.4],[930,300,-1.9]]].map((D,i)=>trace(201+i,D,6));
function fend(c,L,k,w){if(k<=0)return;for(const p of L){FX.brisure(c,p.map(q=>[q[0]+1.6,q[1]+1.4]),k,w*.8,'#86cfe0',.4);FX.brisure(c,p,k,w*.9,'#020817',.4)}}
/* ---------- les reflets descendus de la rosace (rage 1) ---------- */
const RF={w:200,h:220,ox:84,oy:204};let IM=[];LB.mem.set('reflets',{uses:['p2'],free(){IM.forEach(LB.mem.zero);IM=[]}});
function reflet(i,ps,k,t,blanc){LB.mem.use('reflets');const e=IM[i]||(IM[i]=LB.cacheLayer(RF.w,RF.h,()=>{},{k:1.5,jet:true})),x=e.getContext('2d'),q=e.width/RF.w;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,e.width,e.height);x.setTransform(q,0,0,q,0,0);LB.drawWatcher(x,RF.ox,RF.oy,ps,t,{id:'reflet'+i,k,fx:false});
  x.globalCompositeOperation='source-atop';x.fillStyle='rgba(58,134,180,.62)';x.fillRect(0,0,RF.w,RF.h);x.fillStyle=K4.lg(x,20,0,150,0,[[0,'rgba(10,33,72,.45)'],[.6,'rgba(120,188,212,.1)'],[1,'rgba(214,246,244,.6)']]);x.fillRect(0,0,RF.w,RF.h);if(blanc>0){x.fillStyle='rgba(248,255,244,'+.85*blanc+')';x.fillRect(0,0,RF.w,RF.h)}x.globalCompositeOperation='source-over';return e}
function poseReflet(c,e,x,y,s,flip,a,rot){const g=c.globalAlpha;c.save();c.translate(x,y);if(rot)c.rotate(rot);c.save();c.scale(flip?-s:s,-s*.42);c.globalAlpha=g*a*.16;c.drawImage(e,-RF.ox,-RF.oy,RF.w,RF.h);c.restore();c.scale(flip?-s:s,s);c.globalAlpha=g*a;c.drawImage(e,-RF.ox,-RF.oy,RF.w,RF.h);c.restore()}
/* la rage est tenue : chaque reflet tombe en éclats, l'un après l'autre */
function refletBrise(c,q,u){const d=u-q.j*.03;if(d<=.02)poseReflet(c,q.e,q.x,q.y,q.s,q.flip,q.a,q.rot);if(d<=0||d>1.8)return;const r=rn(q.j*7+3),g=c.globalAlpha;c.globalAlpha=g*(1-S01(d,.9,.9));for(let i=0;i<7;i++){const x=q.x+(r()-.5)*40*q.s+(r()-.5)*120*d,y0=q.y-r()*90*q.s,y=Math.min(q.y+4,y0-60*d*r()+750*d*d),s=6+r()*9,a=r();glacon(c,x,y,y>=q.y+4?(i%2?.1:-.1):a*TAU+d*9,s*1.35)}c.globalAlpha=g}
/* ---------- contres : la lumière de la lanterne ---------- */
function lance(c,A,b,u){if(u<=0)return;const an=Math.atan2(b[1]-A[1],b[0]-A[0]);FX.ruban(c,v=>lp(A[0],b[0],v),v=>lp(A[1],b[1],v)+Math.sin(v*16-gt*22)*4*(1-v),Math.max(0,u-.6),u,1.15,gt,[[17,'#8e2418',1],[12,'#d4501f',.85],[7,'#ff9a35',.65],[3,'#ffe08a',.45]]);
  c.save();c.translate(lp(A[0],b[0],u),lp(A[1],b[1],u));c.rotate(an);for(const [l,w,col] of [[66,15,'#d4501f'],[60,10,'#ff9a35'],[52,6,'#ffe08a'],[42,2.6,'#fffbea']]){c.fillStyle=col;c.beginPath();c.moveTo(l,0);c.quadraticCurveTo(l*.2,-w*1.2,-l*.7,-w*.3);c.lineTo(-l*.5,0);c.lineTo(-l*.7,w*.3);c.quadraticCurveTo(l*.2,w*1.2,l,0);c.fill()}c.restore()}
const orbe=(c,x,y,r)=>{if(r>0)FX.foyer(c,x,y,r*1.25,gt*4,['#d4501f','#ff9a35','#ffe08a','#fffbea'])};
const rayon=(c,A,b,k,a)=>{if(k>0&&a>0)LB.lanternBeam(c,A,[lp(A[0],b[0],k),lp(A[1],b[1],k)],3,a)};
/* coup de talon : l'onde d'ambre court jusqu'au pied de l'armure */
function talon(c,O,u,a){if(u<=0||a<=0)return;const rx=18+(P2G.motte[0]-40-O[0])*u,ry=rx*.16,g=c.globalAlpha;c.globalAlpha=g*a;for(const [q,w,col] of [[34,9,'#8e2418'],[18,12,'#d4501f'],[6,13,'#ff9a35'],[0,6,'#fff3cf']])FX.virgule(c,O[0],O[1],Math.max(2,rx-q),Math.max(1,ry-q*.16),-1.3,1.3,w,col);
  for(const z of [-1,1])FX.ruban(c,v=>O[0]+Math.cos(z*1.35*(1-v))*rx,v=>O[1]+Math.sin(z*1.35*(1-v))*ry-4-9*v*Math.min(1,u*4)-2.5*Math.sin(v*19+gt*19+z),0,1,.95,gt,[[13,'#8e2418',1],[9,'#d4501f',.9],[5.5,'#ff9a35',.75],[2.4,'#ffe08a',.55]]);FX.gerbe(c,O[0]+rx-8,O[1]-10,.1+.7*u,14,70,'#ffc768',23);c.globalAlpha=g}
return{eclats,choc,touche,glacon,pointeLame,couperet,ombreLame,ombreArc,flaque,ombreVeilleur,givreOmbre,ombreLaissee,etire,fauche,onde,lambeau,colonne,MUR,FISS,fend,reflet,poseReflet,refletBrise,lance,orbe,rayon,talon}})();
