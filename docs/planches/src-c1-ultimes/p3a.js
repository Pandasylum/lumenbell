/* ================= Phase III, première vie : il a encore ses ailes =================
   Le bouton bloque. Charge, piétinement, geyser, griffes, queue : les sorts du jeu, joués par le jeu (rLaunch). Le final seul est neuf : il s'envole, plus rien, sa silhouette devant la lune, il replie ses ailes et tombe sur nous.
   La foudre du contre lui ronge les ailes et le ramène à la vie : il ne volera plus, d'où l'autre ultime. Le vol est une scène de RIP qui mène son corps (libre), comme les contres de rage.
   CRI : le cri d'ouverture ; V : les instants du vol, en s depuis la fin du dernier sort. */
const CRI={fin:1.45},V={arme:.5,saut:.66,haut:1.02,lune:[1.3,1.95],plie:2.5,pique:2.72,choc:3.3,recul:3.62,garde:4.3,fin:4.35};
const L3A=[{L:['charge','claws'],n:{claws:1},q:0},{L:['charge','claws'],q:0},{L:['charge','claws'],q:2}];
Object.assign(RIP_T,{cri3a:{choc:9,fin:CRI.fin},vol:{choc:V.choc,fin:V.fin}});
{const {ailes}=DEF,X0=BX+C3X,LUNE=[704,250],AR=[X0-176,DECK],U=mkU({HX:PX,ZV:DECK,KV:1,EGT:C3,gx:X0,gy:DECK,haut:[704,14],bel:[642,336]}),e1=u=>u*u,
 mele=(p,g,k)=>{if(k<=0)return;for(const f in g){const a=p[f],b=g[f];if(typeof b==='number')p[f]=lp(typeof a==='number'?a:0,b,k);else p[f]=b.map((x,i)=>lp(a&&a[i]!=null?a[i]:x,x,k))}};
 const CRIP=piste([[0,{hx:4,hy:30,b:-.1,v:-.08,a:-.18,te:-.26,ja:3,H:[-92,-92],ho:.2,N:[84,-90],no:.2,wL:.3,wR:.3,pL:.3,pR:.3,q:[150,-50,110,18,200,-20],feu:1,ca:.2,yeux:.4}],[.3,{hy:36}],[.48,{hx:-14,hy:26,b:-.1,v:-.1,a:-.14,te:.36,ja:22,H:[-196,-186],ho:1,N:[190,-200],no:1,wL:-.6,wR:-.55,pL:0,pR:0,q:[156,-110,214,-120,262,-216],feu:1.8,ca:.8,yeux:1},'o'],[1.05,{te:.4,ja:19,wL:-.45,wR:-.42}],[1.45,{hx:0,hy:6,b:0,v:0,a:0,te:0,ja:4,H:[-138,-118],ho:.5,N:[112,-104],no:.4,wL:.1,wR:.1,q:[150,-56,104,18,196,-26],feu:1.1,ca:.3}]]);
 /* il se ramasse, bondit d'un coup d'ailes, frappe des deux mains, repousse la garde et recule d'un bond */
 const AIR={F:[-44,-70,-.5],P:[62,-58,-.7]},SOLP=piste([[0,{hx:0,hy:4,b:0,v:0,a:0,te:0,ja:2,H:[-138,-118],ho:.4,N:[112,-104],no:.4,F:[-56,-35.5,0],P:[66,-25,0],wL:0,wR:0,pL:0,pR:0,q:[150,-56,104,18,196,-26],feu:1,ca:.2,yeux:.6}],
  [V.arme,{hx:8,hy:58,b:-.16,v:-.14,a:-.24,te:-.34,ja:4,H:[-120,-40],ho:.8,N:[110,-44],no:.8,wL:-1,wR:-.95,q:[150,-70,160,-10,240,-60],feu:1.3,ca:.6,yeux:1}],[V.arme+.08,{hy:62}],
  [V.saut,{hx:6,hy:-8,b:.02,v:.04,a:.1,te:.34,ja:12,H:[-150,-70],ho:1,N:[140,-80],no:1,wL:.75,wR:.72,q:[110,-10,120,70,160,120],...AIR},'i'],[V.haut,{wL:.3,wR:.3,te:.3}],
  [V.choc-.02,{hx:-26,hy:30,b:-.24,v:-.16,a:-.26,te:-.2,ja:22,H:[-178,-104],ho:1,N:[-96,-96],no:1,wL:-.5,wR:-.45,q:[120,-150,170,-220,230,-290],F:[-86,-48,-.2],P:[88,-54,-.9],feu:1.8,ca:1}],
  [V.choc+.1,{hy:58,te:.1,ja:16,F:[-88,-35.5,0],P:[92,-30,-.2],wL:.3,wR:.34,q:[140,-60,170,10,250,-20],feu:1.2},'o'],[V.recul,{hy:50,wL:-.2,wR:-.2}],[V.recul+.2,{hx:10,hy:4,b:.02,v:.04,a:.1,te:.1,ja:10,H:[-150,-170],N:[120,-150],wL:.4,wR:.4,...AIR}],[V.recul+.38,{hy:30,a:-.06,te:-.1,ja:5,F:[-56,-35.5,0],P:[66,-25,0]},'i'],[V.garde,{hx:0,hy:2,b:0,v:0,a:0,te:0,ja:0,H:[-138,-118],ho:.4,N:[112,-104],no:.4,wL:0,wR:0,q:[150,-56,104,18,196,-26],feu:1,ca:.2}]]);
 /* où il est : [x, y, échelle] ; le grand arc du piqué part de la lune */
 const haut=u=>u<V.saut?0:-1500*Math.pow(u-V.saut+.02,1.5),pique=u=>{const q=w(u,V.pique,V.choc),a=q*q*(1.2-.2*q),k=lp(.34,1,Math.pow(q,2.2));return[lp(LUNE[0],AR[0],a)+70*Math.sin(Math.PI*q),lp(LUNE[1],AR[1],Math.pow(q,1.7))-46*Math.sin(Math.PI*Math.min(1,q*1.2)),k*C3]};
 const recul=u=>{const q=sm(w(u,V.recul,V.recul+.38));return[lp(AR[0]-X0,0,q),-64*Math.sin(Math.PI*w(u,V.recul+.04,V.recul+.38))]};
 const VP=piste([[0,{hx:0,hy:0,b:-.1,v:-.04,a:-.02,te:.2,ja:6,el:1,F:[-40,-22,-1],P:[60,-14,-1],kf:[0,0,0],kn:[0,0,0],H:[-150,-120],hg:0,ho:1,hs:-1,N:[150,-120],ng:0,no:1,ns:-1,pl:0,pr:0,q:[70,-20,60,50,110,84],feu:1.3,foy:1,ca:.7,ra:0,rl:0,yeux:1,clos:0,sou:1,pL:0,pR:0,wL:-.5,wR:-.5}],[V.lune[0]+.1,{wL:-.7,wR:-.66}],[V.lune[0]+.32,{wL:.5,wR:.46},'i'],[V.lune[1],{wL:-.4,wR:-.36}],[V.lune[1]+.26,{wL:.3,wR:.3},'i'],[V.plie-.1,{wL:-.24,wR:-.2,a:.12,te:.36,ja:18,H:[-180,-210],N:[180,-210]}],[V.pique,{q:[100,-60,150,-120,220,-170],wL:-1.05,wR:-1.05,pL:.5,pR:.5,b:-.3,v:-.14,a:-.2,te:.3,H:[-110,-250],N:[70,-260],ja:10}],[V.choc-.2,{b:-.3,H:[-150,-230],N:[-30,-240],ja:20,pL:.35,pR:.35}],[V.choc,{H:[-178,-104],N:[-96,-96],a:-.26,ja:22,pL:0,pR:0,wL:-.5,wR:-.45},'i']]);
 let toile=null;const feuDe=(c,u,al)=>{const f=t=>{const z=pique(t);return[z[0]-20*z[2],z[1]-170*z[2]]},k=pique(u)[2],p=f(u);c.save();c.globalAlpha*=al;U.C1.queue(c,u,f,90*k,.3);F6.halo(c,p[0],p[1],300*k,'255,130,50',.5*al);c.restore()};
 const loin=(c,u)=>{if(u<V.lune[0]||u>=V.choc)return;const q=sm(w(u,...V.lune)),P=u<V.pique?[lp(1010,LUNE[0],q)+0*u,lp(96,LUNE[1],q)-26*Math.sin(Math.PI*q)+5*Math.sin(u*7),lp(.24,.34,q)*C3]:pique(u),[x,y,k]=P,w_=900,h=760,r=Math.max(.3,k*dpr);
  toile=toile||document.createElement('canvas');const A=Math.ceil(w_*r),B=Math.ceil(h*r);if(toile.width!==A||toile.height!==B){toile.width=A;toile.height=B}const s=toile.getContext('2d');s.setTransform(1,0,0,1,0,0);s.globalCompositeOperation='source-over';s.clearRect(0,0,A,B);s.setTransform(r,0,0,r,A/2,(h-200)*r);
  const p=VP(u);p.t=u;p.brise=0;p.dosM=1;p.bas=1e9;p.bl=R.bl;p.dos=ailes(VP,u,{x:40,y:-240,k:lp(1.7,1,sm(w(u,V.plie,V.pique+.35)))});const oeil=COLOSSE.vif(s,p).T(-52,-244),d=1-w(u,V.pique+.12,V.choc-.16);if(d>0){s.setTransform(1,0,0,1,0,0);s.globalCompositeOperation='source-atop';s.fillStyle='rgba(24,17,56,'+.86*d+')';s.fillRect(0,0,A,B)}
  if(u>V.pique)feuDe(c,u,sm(w(u,V.pique+.06,V.pique+.3)));
  c.drawImage(toile,x-w_/2*k,y-(h-200)*k,w_*k,h*k);
  /* ses yeux s'allument : c'est le signe */const o=sm(w(u,V.plie-.12,V.plie))*(1-w(u,V.pique+.1,V.pique+.3));if(o>.01){const X=x+oeil[0]*k,Y=y+oeil[1]*k;F6.halo(c,X,Y,44,'255,150,60',.9*o);F6.halo(c,X,Y,13,'255,240,190',o)}};
 const neutre={derriere(){},devant(){},cam(){},guide:{E:null,C:[],part:[0,-9]},pose:()=>({...K3_DOS})};
 RIP.scenes.cri3a={...neutre,libre(p,u){mele(p,CRIP(u),sm(w(u,0,.16))*(1-sm(w(u,CRI.fin-.3,CRI.fin))))},corps:(c,fn,u)=>fn(c),devant(c,u){const d=u-.48;if(d>0&&d<1.3){c.save();c.translate(X0,DECK);c.scale(C3,C3);COLFX.ondes(c,d);c.restore()}},cam(c,u){const e=u>.46?Math.exp(-(u-.46)*3.4):0;c.translate(6*e*Math.sin(u*83),7*e*Math.cos(u*71))}};
 RIP.scenes.vol={...neutre,libre(p,u){mele(p,SOLP(u),sm(w(u,0,.2))*(1-sm(w(u,V.garde-.3,V.garde))));if(u>V.arme+.1&&u<V.choc)p.bas=1e9},
  derriere(c,u){const k=sm(w(u,V.saut,V.haut+.3))*(1-sm(w(u,V.pique+.2,V.choc)));if(k>.01){c.fillStyle='rgba(8,4,26,'+.3*k+')';c.fillRect(-80,-80,W+160,H+160)}},
  corps(c,fn,u){if(u<V.haut+.2){c.save();c.translate(0,haut(u));fn(c);c.restore()}else if(u<V.choc){loin(c,u);
    /* son ombre grandit sur les dalles */const q=w(u,V.pique,V.choc);if(q>0){c.save();c.fillStyle='rgba(8,4,22,'+.5*q+')';c.beginPath();c.ellipse(lp(620,AR[0],q),DECK+8,40+120*q,5+8*q,0,0,7);c.fill();c.restore();loin(c,u)}}else{const [x,y]=recul(u);if(u<V.choc+.3)feuDe(c,V.choc-.02,1-sm(w(u,V.choc,V.choc+.3)));c.save();c.translate(x,y);fn(c);c.restore()}},
  devant(c,u){const s0=u-V.saut+.04;if(s0>0&&s0<1.6){k3pas(c,X0,s0,1.35,7);DEF.rouleau(c,DECK,X0-30,s0,1.6,11,0,1.2,['#6d74a6','#aab2d8']);k3eclats(c,X0,DECK-6,s0,18,['#5a5688','#8f8abb','#d5dcf6'],360,23,DECK+6)}
   const d=u-V.choc;if(d>=0){const g=[PX+92,DECK-90];LB.matiere.eclats(c,g[0],g[1],d,22,420,31,{an:-.5,ouv:2.6,sol:DECK+5});U.creve(c,g,d*1.15,1.3,29);if(d<1.4)DEF.rouleau(c,DECK,PX+130,d,1.5,17,0,1.1,['#6d74a6','#aab2d8'])}
   const b=u-V.recul-.38;if(b>0&&b<1){k3pas(c,X0,b,.9,41)}},
  cam(c,u){const L=[[V.saut-.03,.8],[V.choc,1.9],[V.recul+.38,.6]],e=L.reduce((n,[t,f])=>u>=t?n+f*Math.exp(-(u-t)*7):n,0);c.translate(5*e*Math.sin(u*83),7*e*Math.cos(u*71))}};
 const ob0=GST.ombres;GST.ombres=(c,o,x,y,s,k)=>{const r=RIP.p3();if(r&&r.k==='vol'){const v=r.u<V.choc?-haut(r.u):-recul(r.u)[1];if(v>240)return;c.save();c.translate(0,v);ob0(c,o,x,y,s,k*(1-v/240));c.restore()}else ob0(c,o,x,y,s,k)}}
/* la suite : le cri, les sorts du jeu, le vol, puis la foudre d'aujourd'hui */
const VOL={init(n){RAG.etat('p3a',n);R.ch={n,s:0,miss:0};R.boss.s='vol';R.boss.t=0;RIP.lance(R,'cri3a');roar(true)},
 pas(rate,nb,note){const S=R.ch;if(!S)return;if(S.s===0&&!R.rip){S.s=1;const o=L3A[S.n];R.rage=o.q;rLaunch(o.L[0],{chain:o.L.slice(1),fixed:true})}
  if(R.atk&&!R.atk.vu3){R.atk.vu3=1;const c=(L3A[S.n].n||{})[R.atk.kind];if(c){R.atk.hits=R.atk.hits.slice(0,c);R.atk.end=R.atk.hits[c-1].at+R_T.fin}}
  if(S.s===2){const u=R.rip?R.rip.u:99,p=R.pl;if(!S.ok&&u>V.choc-.1&&rate!==nb+1&&(p.s==='ready'||p.s==='act')){p.s='act';p.t=.05}
   if(!S.ok&&u>=V.choc){S.ok=1;const h={k:'ram',at:0,ok:null,done:true};R.atk={kind:'vol',t:0,pt:0,off:0,hits:[h],miss:0};rResolve(h);S.miss+=R.atk.miss;R.atk=null;note('vol')}
   if(!R.rip){R.ch=null;if(S.miss){R.boss.s='fail';R.boss.t=0}else{R.cn={sort:null,k:'bolt',t:0,hit:false,lv:1};R.boss.s='cn';R.boss.t=0;R.pl.s='counter';R.pl.t=0}}}}};
{const e0=rAtkEnd;rAtkEnd=()=>{const S=R.ch,a=R.atk;if(S&&S.s===1&&!(a.chain&&a.chain.length)){S.miss+=a.miss;S.s=2;R.atk=null;R.boss.s='vol';R.boss.t=0;RIP.lance(R,'vol');return}e0()}}
RAG.fais('p3a','Bloquer',n=>VOL.init(n),(S,I)=>I.scene&&S.healed&&S.boss.s==='idle',[1,1,1]);
