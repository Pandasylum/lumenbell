/* ---------- planche C4 · P3 · plans et lecture ----------
   Durées de planche (s) : rien n'est un réglage de jeu. Tout arrive en glissant (principe commun) : anticipation, coup, retour. */
const PL_T={p1:{d:11,cyc:2.6,yank:[6,6.7,6.95,8.4],eye:[3.2,4.6]},
  tr:{d:14,slump:[.8,2],fly:[1.4,3],draw:[3,5],sink:[5,5.8],pale:[5.4,7.4],fin:[7.4,9.6,10.2],rift:[9.2,12.6],rise:[9.6,11.8]},
  p2:{d:13,hover:[624,206],lunge:[3.4,4.3,4.75,5.1,6.2],dive:[6.2,7.8],cruise:[7.8,10.2],breach:[10.2,12.4]},
  fin:{d:11,break:[0,2.4],rem:[1.2,5],back:[3,7],face:[7.4,9.6]}};
function hero(c,T,o){o=o||{};c.fillStyle='rgba(0,0,0,.38)';c.beginPath();c.ellipse(VX,HY+1,30,5,0,0,TAU);c.fill();
  try{LB.drawWatcher(c,VX,HY,o.pose||'idle',T,{lamp:o.lamp==null?1:o.lamp,glow:o.glow,k:o.k,id:1})}catch(e){console.error(e)}}
const pal=(c,a)=>{if(a>0){c.fillStyle='rgba(6,10,16,'+a+')';c.fillRect(0,0,W,H)}};
function roomBack(c,T){put(c,ARCH);lifeArchive(c,T);snow(c,T,.5);looseLeaves(c,T,DEC_T.leaves.n)}
function roomFront(c,T){put(c,FRONT);openBook(c,T)}
function voidBack(c,T){put(c,VOID);lifeVoid(c,T)}
function voidFront(c,T){sea(c,T,DEC_T.seaN,.55)}
/* déchirure : le monde des archives s'ouvre comme une page autour de la pile */
function rifts(u){const p=new Path2D(),k=ez(u),R=24+k*980,cx=PILE[0]-10,cy=PILE[1]-6,n=96;
  for(let j=0;j<=n;j++){const a=j/n*TAU,j2=Math.sin(j*.55+1)*.6+Math.sin(j*1.7)*.4,rr=R*(.86+.16*j2)+((j*7)%5-2)*2.2*k;const q=[cx+Math.cos(a)*rr*1.25,cy+Math.sin(a)*rr*.8];j?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1])}
  p.closePath();return p}
function riftEdge(c,u,T){const rp=rifts(u);c.strokeStyle='#22303c';c.lineWidth=10;c.lineJoin='round';c.stroke(rp);c.strokeStyle='#5f7686';c.lineWidth=4;c.stroke(rp);c.strokeStyle=COLD(.5);c.lineWidth=1.2;c.stroke(rp);
  /* lambeaux du décor : de grandes pages se détachent du bord */
  const k=ez(u),R=24+k*980,r=rn(57);for(let j=0;j<18;j++){const a=r()*TAU,d=1.02+.12*Math.sin(T*1.3+j),x=PILE[0]-10+Math.cos(a)*R*1.25*d*.9,y=PILE[1]-6+Math.sin(a)*R*.8*d*.9;if(x<-30||x>W+30||y<-30||y>H+30){r();continue}leaf(c,x,y,T*(1+r())+j,2.2+r()*1.6,DPAPER[j%4],true)}}
function murmur(c,t,a){if(a<=0)return;const r=rn(77);for(let i=0;i<46;i++){const sx=80+r()*800,sy=396+r()*40,ph=r(),u=((t*.45+ph)%1),e=ez(u);
  const x=lp(sx,PILE[0]-10,e)+Math.sin(u*9+i)*10*(1-e),y=lp(sy,PILE[1]-10,e)-Math.sin(e*Math.PI)*60;c.fillStyle='rgba(10,16,24,'+(a*.85*Math.sin(u*Math.PI))+')';c.fillRect(x,y,4,1.6);c.fillRect(x+1,y-2,1.4,4)}}
/* coup de fouet d'encre : la plume tire le bras et cingle vers le Veilleur */
function inkLash(c,from,k,fade){if(k<=0||fade>=1)return;const to=[VX+34,HY-44],m=[(from[0]+to[0])/2,Math.min(from[1],to[1])-70],n=30;c.save();c.globalAlpha=1-fade;c.lineCap='round';c.strokeStyle=INK;
  let pv=from;for(let i=1;i<=n*k;i++){const u=i/n,v=1-u,x=v*v*from[0]+2*v*u*m[0]+u*u*to[0],y=v*v*from[1]+2*v*u*m[1]+u*u*to[1]+fade*fade*40*Math.sin(u*Math.PI);c.lineWidth=lp(1.6,6.5,Math.pow(Math.sin(u*Math.PI),.7))*(1-fade*.7);c.beginPath();c.moveTo(pv[0],pv[1]);c.lineTo(x,y);c.stroke();
    if(i%5===0){c.fillStyle=INK;c.fillRect(x-1,y+4+fade*46+((i*7)%9),2,5)}pv=[x,y]}
  if(k>=1){const r=rn(5);for(let i=0;i<9;i++){const a=Math.PI*(.6+r()*.9),d=8+fade*46*r();c.fillStyle=INK;c.beginPath();c.arc(to[0]+Math.cos(a)*d,to[1]+Math.sin(a)*d+fade*fade*30,2.4*(1-fade),0,TAU);c.fill()}}
  c.restore()}
/* la plume en vol : le bec devant, elle ondule comme un poisson */
function quillFly(c,p,head,T,eye,al){quill(c,p[0],p[1],head+Math.PI+Math.sin(T*9)*.16,al==null?1:al,{eye})}
/* éclats de souvenirs avalés */
function memories(c,lt,S,a,b){for(let i=0;i<5;i++){const u=cl((lt-a-i*(b-a-1.4)/5)/1.4);if(u<=0||u>=1)continue;const x=lp(790,S.X-SL*.45+SL*.14,ez(u)),y=lp(430,S.Y+24,ez(u))-Math.sin(u*Math.PI)*60;
  c.save();c.translate(x,y);c.rotate(u*4+i);c.globalAlpha=1-u*.5;quad(c,[[-7,0],[0,-10],[7,0],[0,10]],'#a9bfcd');quad(c,[[-7,0],[0,-10],[0,10]],'#c3d4de');rim(c,[[-7,0],[0,-10],[7,0]],COLD(.6),1);c.restore()}}
const SHEET={o:[PILE[0]-24,PILE[1]-24],a:-.12,s:.36,at:[-21,13]};   /* feuillet de la pile ; échelle et place de l'aileron dans la marge */
function sheet(c,fd,merged,tear){c.save();c.translate(SHEET.o[0],SHEET.o[1]);c.rotate(SHEET.a);quad(c,[[-22,-15],[22,-15],[22,15],[-22,15]],'#a3b6c3');c.fillStyle=COLD(.4);c.fillRect(-22,-15,44,1);
  c.fillStyle='rgba(22,32,44,.45)';for(let i=0;i<7;i++)c.fillRect(-5,-11+i*3.6,24-((i*5)%4)*2,.9);
  c.strokeStyle='rgba(22,32,44,.35)';c.lineWidth=.6;c.beginPath();c.moveTo(-7,-15);c.lineTo(-7,15);c.stroke();
  c.save();c.translate(SHEET.at[0],SHEET.at[1]);const L=104*SHEET.s*.36,Hh=122*SHEET.s*.36;
  if(merged>0){c.globalAlpha=merged;c.save();vane(c,L,Hh,{eye:merged});c.restore();c.globalAlpha=1}
  else if(fd>0){const n=Math.floor(fd*(VANE.length-1)),f=fd*(VANE.length-1)-n;c.strokeStyle=INK;c.lineWidth=.8;c.lineJoin='round';c.beginPath();VANE.slice(0,n+1).forEach((q,i)=>i?c.lineTo(q[0]*L,q[1]*Hh):c.moveTo(q[0]*L,q[1]*Hh));if(n<VANE.length-1)c.lineTo(lp(VANE[n][0],VANE[n+1][0],f)*L,lp(VANE[n][1],VANE[n+1][1],f)*Hh);else c.closePath();c.stroke()}
  c.restore();
  if(tear>0){c.strokeStyle='rgba(8,12,18,.85)';c.lineWidth=.9;c.beginPath();c.moveTo(-18,-15);c.lineTo(-16+tear*8,-2);c.lineTo(-19+tear*4,4);c.lineTo(-17,15);c.stroke()}
  c.restore()}
const sheetPt=(u)=>{const L=104*SHEET.s*.36,Hh=122*SHEET.s*.36,n=u*(VANE.length-1),m=Math.min(VANE.length-2,Math.floor(n)),f=n-m,q=[SHEET.at[0]+lp(VANE[m][0],VANE[m+1][0],f)*L,SHEET.at[1]+lp(VANE[m][1],VANE[m+1][1],f)*Hh],ca=Math.cos(SHEET.a),sa=Math.sin(SHEET.a);return[SHEET.o[0]+q[0]*ca-q[1]*sa,SHEET.o[1]+q[0]*sa+q[1]*ca]};
function sharkP2(lt,T){const K=PL_T.p2,[hx,hy]=K.hover,bob=Math.sin(T*.9)*6,L=K.lunge;
  if(lt<L[0])return{show:1,X:hx,Y:hy+bob,a:Math.sin(T*.5)*.03,jaw:.3+.6*ez(Math.sin(lt*1.6)*.5+.5)};
  if(lt<L[1]){const k=sg(lt,L[0],L[1]);return{show:1,X:hx+46*k,Y:hy+bob-16*k,a:.1*k,jaw:.5*(1-k)}}
  if(lt<L[3]){const k=sg(lt,L[1],L[2]);return{show:1,X:lp(hx+46,506,k),Y:lp(hy+bob-16,262,k),a:lp(.1,-.14,k),jaw:k,bite:sg(lt,L[2]-.12,L[2]+.1)*(1-sg(lt,L[3]-.15,L[3]))}}
  if(lt<L[4]){const k=sg(lt,L[3],L[4]);return{show:1,X:lp(506,hx,k),Y:lp(262,hy+bob,k),a:lp(-.14,0,k),jaw:lp(1,.3,k)}}
  if(lt<K.dive[1]){const k=sg(lt,K.dive[0],K.dive[1]);return{show:1,behind:1,X:lp(hx,720,k),Y:lp(hy+bob,640,ez(k)),a:-1.15*sg(lt,K.dive[0],K.dive[0]+.8),jaw:.2,clip:404,sp:lt-K.dive[0]-.7,spx:690,spy:404}}
  if(lt<K.cruise[1]){const k=sg(lt,K.cruise[0],K.cruise[1]);return{fin:lp(940,360,k),finS:lp(.5,.8,k)*(1-sg(lt,K.cruise[1]-.4,K.cruise[1]))}}
  const k=sg(lt,K.breach[0],K.breach[1]);return{show:1,behind:lt<K.breach[0]+1.1,X:lp(400,hx,k),Y:lp(600,hy+bob,k),a:lp(1.05,0,sg(lt,K.breach[0]+.5,K.breach[1])),jaw:.9*(1-sg(lt,K.breach[1]-.8,K.breach[1]))+.3,sp:lt-K.breach[0]-.2,spx:400,spy:372}}
const PLANS=[
 {id:'p1',n:'Partie 1 · le Scribe',d:PL_T.p1.d,note:'<b>Partie 1.</b> Ce n\'est pas lui qui écrit : c\'est <b>la plume</b>. Elle est noire, taillée comme un aileron, et un œil pâle s\'y ouvre un instant. Des veines d\'encre montent de sa main jusqu\'au cœur ; ce qui reste de sa lumière quitte la lanterne éteinte et descend vers elle, grain à grain. Puis la plume tire le bras comme celui d\'un pantin et cingle le Veilleur d\'un trait d\'encre (geste d\'exemple, les sorts restent à dessiner). Décor : salle en fuite vers un seul point, allées profondes, coursive, fenêtre dans son embrasure ; le lustre se balance, la neige entre par la vitre brisée, un rouleau tombe parfois de son casier.',
  draw(c,lt,T){const K=PL_T.p1,Y=K.yank;roomBack(c,T);pupitre(c,1);
   const cy=(lt%K.cyc)/K.cyc,w=cy<.82?ez(cy/.82):1-ez((cy-.82)/.18),eye=sg(lt,K.eye[0],K.eye[0]+.4)*(1-sg(lt,K.eye[1]-.4,K.eye[1]));
   let o={w,warm:1,eye:Math.max(eye,sg(lt,Y[0]-.3,Y[0])*(1-sg(lt,Y[3]-.4,Y[3])))},nib=null;
   if(lt>Y[0]-.01&&lt<Y[3]+.8){const up=sg(lt,Y[0],Y[1]),st=sg(lt,Y[1],Y[2]),bk=sg(lt,Y[3]-.9,Y[3]+.8),h0=[599,327];
     const hx=lp(lp(lp(h0[0],624,up),574,st),h0[0],bk),hy=lp(lp(lp(h0[1],232,up),286,st),h0[1],bk);o.hand=[hx,hy];o.qa=lp(lp(lp(-1.9,-.9,up),.22,st),-1.9,bk);o.slump=.5*up*(1-bk);nib=[hx-4,hy+3]}
   scribe(c,T,o);breath(c,T,true);
   if(nib)inkLash(c,nib,sg(lt,Y[1]+.05,Y[2]+.02),sg(lt,Y[2]+.25,Y[2]+1));
   hero(c,T,{pose:lt>Y[1]+.05&&lt<Y[2]+.75?'block':'idle'});roomFront(c,T);D.vign(c,.5)}},
 {id:'tr',n:'Transition · naissance',d:PL_T.tr.d,note:'<b>Naissance du Grand Blanc, sans carton.</b> La main s\'arrête, la tête tombe, les veines d\'encre se retirent : la plume a fini. Elle quitte ses doigts, <b>nage</b> jusqu\'à la pile des archives (jamais la page du pupitre), l\'œil ouvert, trace dans la marge son propre contour, puis <b>s\'y enfonce</b> : le dessin devient l\'aileron. Les lettres glissent vers lui, la lanterne pâlit. L\'aileron grandit, fend la neige de papier, le corps se déchire hors des feuillets. <b>La salle s\'arrache comme une page</b> : le Scribe disparaît avec elle, dans le même mouvement.',
  draw(c,lt,T){const K=PL_T.tr;
   const z=lt<1.2?1:lt<3?lp(1,2.6,sg(lt,1.2,3)):lt<5.8?2.6:lp(2.6,1,sg(lt,5.8,6.8)),fxx=lp(480,PILE[0]-26,cl((z-1)/1.6)),fyy=lp(270,PILE[1]-22,cl((z-1)/1.6));const fxc=Math.max(W/2/z,Math.min(W-W/2/z,fxx)),fyc=Math.max(H/2/z,Math.min(H-H/2/z,fyy));
   const lamp=lt<5?1:lp(1,.32,sg(lt,K.pale[0],K.pale[1])),warm=lamp,rv=sg(lt,K.rift[0],K.rift[1]);
   c.save();D.cam(c,z,fxc,fyc);
   const so={w:lt<1.2?ez(((lt%2.6)/2.6)/.82):.46,slump:sg(lt,K.slump[0],K.slump[1]),quill:lt<K.fly[0],warm,vein:1-sg(lt,1,2),eye:sg(lt,.9,1.4)};
   roomBack(c,T);
   /* le Scribe fait partie de la salle : la déchirure l'efface avec elle, dans le même mouvement */
   if(rv<1){pupitre(c,warm);scribe(c,T,so)}
   if(rv>0){c.save();c.clip(rifts(rv));voidBack(c,T);put(c,ISLEL);chains(c,T);c.restore();riftEdge(c,rv,T)}
   pal(c,.22*sg(lt,K.pale[0],K.pale[1])*(1-rv));
   const fd=sg(lt,K.draw[0],K.draw[1]),mg=sg(lt,K.sink[0]+.2,K.sink[1]);
   if(lt<K.fin[0]+.4)sheet(c,fd,mg,sg(lt,6.6,7.6));
   murmur(c,T,sg(lt,5,5.8)*(1-sg(lt,8.4,9.2)));
   /* la plume nage vers la pile, trace, puis s'enfonce dans son propre dessin */
   if(lt>=K.fly[0]&&lt<K.sink[1]){const k=sg(lt,K.fly[0],K.fly[1]),s0=sheetPt(0);let p,head;
     if(lt<K.fly[1]){p=[lp(596,s0[0],k)+Math.sin(k*Math.PI*3)*10*(1-k),lp(326,s0[1],k)-Math.sin(k*Math.PI)*84];head=Math.atan2(s0[1]-326+(k-.5)*168,s0[0]-596)}
     else{p=sheetPt(fd);head=Math.PI*.62}
     const sk=sg(lt,K.sink[0],K.sink[1]);if(sk>0){const tg=sheetPt(.5);p=[lp(p[0],tg[0],sk),lp(p[1],tg[1]+4,sk)]}
     c.save();if(sk>0){c.translate(p[0],p[1]);c.scale(1-sk*.7,1-sk*.7);c.translate(-p[0],-p[1])}quillFly(c,p,lt<K.fly[1]?head:head+Math.sin(T*14)*.03*(fd<1?1:0),lt<K.fly[1]?T:0,1,1-sk);c.restore();
     if(sk>0&&sk<1){c.strokeStyle='rgba(8,12,18,'+(.7*(1-sk))+')';c.lineWidth=.8;for(let i=0;i<2;i++){c.beginPath();c.ellipse(p[0],p[1],4+sk*(10+i*8),1.6+sk*(4+i*3),SHEET.a,0,TAU);c.stroke()}}}
   /* l'aileron grandit hors de la pile et fend la neige de papier vers le Veilleur */
   if(lt>=K.fin[0]&&lt<K.fin[2]+.4){const k=sg(lt,K.fin[0]+.2,K.fin[1]),x=lp(PILE[0]-4,344,k),s=lp(.14,1,sg(lt,K.fin[0],K.fin[0]+1.1))*(1-sg(lt,K.fin[2]-.4,K.fin[2]));
     spray(c,PILE[0]-20,PILE[1],lt-K.fin[0],30,41,260);if(s>.02){c.save();c.beginPath();c.rect(0,0,W,DRIFT+6);c.clip();finCut(c,x,DRIFT+2,T,s);c.restore()}}
   /* le corps se déchire hors des feuillets */
   let S=null;if(lt>=K.rise[0]){const k=sg(lt,K.rise[0],K.rise[1]);S={X:lp(410,624,k),Y:lp(580,206,k)+Math.sin(T*.9)*4,a:lp(.95,0,sg(lt,K.rise[0]+.6,K.rise[1]+.2))};
     spray(c,410,DRIFT,lt-K.rise[0]-.2,60,43,420)}
   hero(c,T,{pose:lt>10.2&&lt<13?'block':'idle',lamp,glow:lamp*.6});
   if(S)shark(c,S.X,S.Y,{t:T,a:S.a,jaw:.25+sg(lt,11.6,12.4)*(1-sg(lt,13.2,14))*.75,clip:lt<K.rise[0]+1.5?DRIFT+8:null,warm});
   if(rv>0){c.save();c.clip(rifts(rv));voidFront(c,T);c.restore()}
   if(rv<1){c.save();c.globalAlpha=1-rv;roomFront(c,T);c.restore()}
   c.restore();D.vign(c,.5+.1*sg(lt,5.4,7.4))}},
 {id:'p2',n:'Partie 2 · le Grand Blanc',d:PL_T.p2.d,note:'<b>Partie 2.</b> Plus de salle, plus de Scribe : il reste un morceau de plancher sur une <b>mer de feuillets</b>, sous une lune immense ; des pans d\'archives dérivent, les pages montent en spirale. Le Grand Blanc porte <b>la plume sur le dos</b> (même dessin, même œil). Crâne à nu, orbite vide qui pleure de l\'encre, grappe d\'yeux pâles fixes, aiguilles sur deux rangs, mâchoire fendue, couronnes de dents qui tournent au fond de la gorge autour de la lueur volée, et une <b>seconde mâchoire</b> qui jaillit au moment de mordre. Le flanc s\'ouvre sur une gueule de côtes. Il avale les souvenirs, recule, frappe en glissant, plonge dans la mer ; la plume seule revient, puis il jaillit derrière le plancher.',
  draw(c,lt,T){const S=sharkP2(lt,T),K=PL_T.p2,L=K.lunge;voidBack(c,T);
   if(S.fin!=null&&S.finS>.02){finCut(c,S.fin,372,T,S.finS);spray(c,S.fin-20,368,(lt-K.cruise[0])%.7,8,(lt/.7|0)+5,110)}
   const dr=()=>shark(c,S.X,S.Y,{t:T,a:S.a,jaw:S.jaw,bite:S.bite,clip:S.clip,warm:.8});
   if(S.show&&S.behind)dr();if(S.sp!=null&&S.behind)spray(c,S.spx,S.spy,S.sp,50,47,380);
   put(c,ISLEL);chains(c,T);snow(c,T,.35);
   memories(c,lt,S,.5,L[0]);
   hero(c,T,{pose:lt>L[1]+.1&&lt<L[3]+.35?'block':'idle',lamp:.75,glow:.45});
   if(S.show&&!S.behind)dr();if(S.sp!=null&&!S.behind)spray(c,S.spx,S.spy,S.sp,50,47,380);
   voidFront(c,T);D.vign(c,.55)}},
 {id:'fin',n:'Fin · le retour',d:PL_T.fin.d,note:'<b>Fin du combat (proposition).</b> Le Grand Blanc se défait en feuillets qui tombent en neige, l\'encre s\'efface, et la lumière qu\'il avait mangée s\'évapore en blanchissant. La plume retombe, cassée, sans œil. <b>La salle revient</b> comme une page qu\'on referme et <b>le Scribe avec elle</b>, à son pupitre : son visage revient, le gel le reprend, apaisé. La lanterne du Veilleur retrouve sa flamme.',
  draw(c,lt,T){const K=PL_T.fin,bk=sg(lt,K.back[0],K.back[1]),rv=1-bk,dis=sg(lt,K.break[0],K.break[1]),lamp=lp(.75,1,bk);
   const so={slump:lp(1,.45,sg(lt,K.face[0],K.face[1])),quill:false,warm:lamp,vein:0,face:sg(lt,K.face[0],K.face[1]),hand:[604,326]};
   if(rv<1){roomBack(c,T);pupitre(c,lamp);scribe(c,T,so);breath(c,T,lt>K.face[0])}
   if(rv>0){c.save();if(rv<1)c.clip(rifts(rv));voidBack(c,T);put(c,ISLEL);chains(c,T);c.restore();if(rv<1)riftEdge(c,rv,T)}
   /* la plume retombe et se casse */
   {const k=sg(lt,1.4,4.2),x=lp(600,366,k)+Math.sin(k*9)*14*(1-k),y=lp(96,426,ez(k)),a=lp(-1.2,.06,k)+Math.sin(k*11)*.3*(1-k);if(lt>1.2){if(k<1)quill(c,x,y,a,cl((lt-1.2)/.4),{eye:0});else{quill(c,x,y,.06,1,{eye:0});c.fillStyle='#24313b';c.save();c.translate(x+44,y);c.rotate(.5);c.fillRect(-2,-4,5,9);c.restore()}}}
   hero(c,T,{lamp,glow:lamp*.6});
   if(dis<1){c.save();c.globalAlpha=1-dis;shark(c,624,206+Math.sin(T*.9)*6+dis*30,{t:T,a:.12*dis,jaw:.9,warm:.8});c.restore()}
   /* il se défait en feuillets qui tombent en neige */
   {const r=rn(91);for(let i=0;i<90;i++){const d=lt-r()*2.2;if(d<0){r();r();r();continue}const x0=470+r()*400,y0=110+r()*120,x=x0+Math.sin(d*2+i)*20,y=y0+d*d*26+d*20;r();if(y>(x<700?412:520))continue;c.globalAlpha=cl(1.2-d*.25);leaf(c,x,y,d*(1+i%3)+i,.9,PAPER[i%4],i%2);c.globalAlpha=1}}
   /* Rémanence : la lumière mangée s'évapore, de plus en plus blanche */
   {const a=sg(lt,K.rem[0],K.rem[0]+.6)*(1-sg(lt,K.rem[1]-1,K.rem[1])),r=rn(33);for(let i=0;i<26;i++){const u=((lt-K.rem[0])*.28+r())%1,x=600+(r()-.5)*90+Math.sin(u*8+i)*10,y=200-u*210,w=lp(190,246,u)|0;c.fillStyle='rgba('+w+','+(w+6>250?250:w+6)+','+(w+10>252?252:w+10)+','+(a*Math.sin(u*Math.PI)*.9)+')';const s=2.4-u*1.2;c.fillRect(x,y,s,s)}}
   if(rv>0){c.save();if(rv<1)c.clip(rifts(rv));voidFront(c,T);c.restore()}
   if(rv<1){c.save();c.globalAlpha=1-rv;roomFront(c,T);c.restore()}
   D.vign(c,.5)}}
];
/* ======================= lecture ======================= */
const cv=document.getElementById('cv'),c=cv.getContext('2d'),note=document.getElementById('note'),tl=document.querySelector('#tl i');cv.width=W*KQ;cv.height=H*KQ;
let cur=0,mode='suite',t0=performance.now(),paused=false,pt=0;
const bar=document.getElementById('plans');
PLANS.forEach((p,i)=>{const b=document.createElement('button');b.textContent=p.n;b.onclick=()=>go(i);bar.appendChild(b)});
function go(i){cur=i;t0=performance.now();pt=0;[...bar.children].forEach((b,j)=>b.classList.toggle('on',j===i));note.innerHTML=PLANS[i].note}
document.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{const l=b.dataset.l;if(l==='pause'){paused=!paused;if(!paused)t0=performance.now()-pt*1000;b.classList.toggle('on',paused);return}
  mode=l;document.querySelectorAll('[data-l]:not([data-l=pause])').forEach(x=>x.classList.toggle('on',x===b))});
const q=new URLSearchParams(location.search);
go(+(q.get('plan')||0));
let shotMode=false;
function paint(P,lt,T){c.setTransform(KQ,0,0,KQ,0,0);c.clearRect(0,0,W,H);P.draw(c,lt,T)}
function frame(now){if(shotMode)return;const P=PLANS[cur];let lt=paused?pt:(now-t0)/1000;
  if(!paused&&lt>=P.d){if(mode==='suite'){go((cur+1)%PLANS.length);lt=0}else{t0=now;lt=0}}
  pt=lt;paint(PLANS[cur],lt,now/1000);tl.style.width=(100*lt/PLANS[cur].d)+'%';requestAnimationFrame(frame)}
requestAnimationFrame(frame);
window.__shot=(i,t)=>{shotMode=true;cur=i;paint(PLANS[i],t,t+3)};
