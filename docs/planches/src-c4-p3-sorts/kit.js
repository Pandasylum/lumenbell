/* ===== Planche C4 · P3 · sorts : outils (monde, lune, requin avancé, signes à l'encre, livres, souvenirs, vortex) =====
   Un signe par coup, écrit à l'encre sur les dalles ; sa forme dit le geste (même grammaire que la Sentinelle) :
   un trait file jusqu'aux pieds : bloquer ; un arc passe au ras : sauter ; une flaque s'étale autour : tenir ; ce qui flotte et entre dans le vortex : tenir puis relâcher. */
const mixC=(a,b,k)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),A=h(a),B=h(b);return'rgb('+A.map((v,i)=>Math.round(lp(v,B[i],k))).join(',')+')'};
const FROST=a=>'rgba(214,236,250,'+a+')',INKA=a=>'rgba(4,8,13,'+a+')',pg=(x,a,b)=>cl((x-a)/(b-a)),eo=u=>1-Math.pow(1-cl(u),3);
const SH=[VX+82,HY-76],BALL=[VX+LB.DOME_FX.r+14,HY-82],ACT=LB.HERO_T.block.act,CH=1.25;
/* ---------- monde : la lune est une pièce (mordue, fendue, tombée, avalée) ---------- */
const VOIDNM=VOID,MOONL=layer(c=>{c.translate(-(800-140),-(128-140));paintMoon(c)},280,280),MOONB=D.mk(280*KQ,280*KQ);
const W_={moon:1,mx:LM.x,my:LM.y,ms:LM.s,mr:0,bites:0,crack:0,dark:0,adv:0,under:null};
const wReset=()=>Object.assign(W_,{moon:1,mx:LM.x,my:LM.y,ms:LM.s,mr:0,bites:0,crack:0,dark:0,adv:0,under:null,vx:0,vy:0,bel:1});
const BITES=[[-116,-34,58],[-56,-72,56],[-62,14,58]];
const MCR=(()=>{const r=rn(77),L=[];for(let k=0;k<7;k++){const h=-1.15+k*.42;let x=-96,y=30;const p=[[x,y]];for(let i=0;i<9;i++){const a=h*(.25+.09*i)+(r()-.5)*1.25,l=15+r()*13;x+=Math.cos(a)*l;y+=Math.sin(a)*l;if(Math.hypot(x,y)>126)break;p.push([x,y])}L.push(p);if(p.length>5){const q=p[4],a=h+(k%2?.9:-.9);L.push([q,[q[0]+Math.cos(a)*20,q[1]+Math.sin(a)*20],[q[0]+Math.cos(a+.4)*38,q[1]+Math.sin(a+.4)*38]])}}return L})();
function moonAt(c,x,y,rot,al,s){if(al<=0)return;let src=MOONL;
  if(W_.bites>0||W_.crack>0){const q=MOONB.getContext('2d');q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.clearRect(0,0,560,560);q.drawImage(MOONL,0,0);q.setTransform(KQ,0,0,KQ,280,280);
    if(W_.crack>0){q.globalCompositeOperation='source-atop';for(const p of MCR){const n=Math.max(2,Math.ceil(p.length*W_.crack));rim(q,p.slice(0,n),'#070d14',3.4);q.save();q.translate(1.6,1.2);rim(q,p.slice(0,n),'rgba(214,230,242,.5)',1);q.restore()}}
    q.globalCompositeOperation='destination-out';BITES.forEach(([bx,by,br],i)=>{const k=ez(cl(W_.bites-i));if(k<=0)return;q.beginPath();const n=9;for(let j=0;j<n;j++){const a=j/n*TAU,R=br*k;q.moveTo(bx+Math.cos(a)*R*.7+R*.42,by+Math.sin(a)*R*.7);q.arc(bx+Math.cos(a)*R*.7,by+Math.sin(a)*R*.7,R*.42,0,TAU)}q.arc(bx,by,br*k*.8,0,TAU);q.fill()});
    q.globalCompositeOperation='source-over';src=MOONB}
  c.save();c.translate(x,y);c.rotate(rot||0);if(s)c.scale(s,s);c.globalAlpha*=al;c.drawImage(src,-140,-140,280,280);c.restore()}
function voidBack(c,T){put(c,VOIDNM);if(W_.moon>0)moonAt(c,W_.mx,W_.my,W_.mr,W_.moon,W_.ms);
  if(W_.dark>0){c.fillStyle='rgba(2,4,8,'+W_.dark+')';c.fillRect(-60,-60,W+120,H+120)}
  ruins(c,T);if(W_.moon>.5&&W_.my<200)stream(c,T);if(W_.under)W_.under(c,T);sea(c,T,DEC_T.sea);if(W_.dark>0){c.fillStyle=D.lg(c,0,288,0,316,[[0,'rgba(2,6,20,0)'],[1,'rgba(2,6,20,'+W_.dark*.66+')']]);c.fillRect(-60,288,W+120,H)}}

/* ---------- le requin avancé : la lune dans le ventre, derrière les côtes ; grappe d'yeux ouverte ; crête de givre ; aileron allongé ---------- */
const EYES3=[[.075,-39,4.6],[.105,-47,4],[.2,-40,5],[.225,-24,4.2],[.205,-10,3.4],[.25,-44,3.6],[.04,-24,3],[.185,-52,3]];
function bellyMoon(c,x,y,A,t){const R=31;c.save();c.translate(x,y);
  c.globalAlpha=A;c.fillStyle='#060c13';c.fillRect(-120,-60,240,120);A*=W_.bel==null?1:W_.bel;c.globalAlpha=A;if(A<=0){c.restore();return}
  for(let i=0;i<12;i++){const a=i/12*TAU+t*.12;c.fillStyle='rgba(150,184,208,.2)';c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a)*130,Math.sin(a)*130);c.lineTo(Math.cos(a+.16)*130,Math.sin(a+.16)*130);c.fill()}
  c.fillStyle='#e9f3f9';c.beginPath();c.arc(0,0,R+2,0,TAU);c.fill();c.save();c.rotate(Math.sin(t*.4)*.2);c.drawImage(MOONL,-R*1.1,-R*1.1,R*2.2,R*2.2);c.restore();
  c.fillStyle='rgba(232,243,250,.42)';c.beginPath();c.arc(-3,-3,R-1,0,TAU);c.fill();c.restore()}
function crest(c,yAt,A){for(let i=0;i<11;i++){const u=.13+i*.03+(i>4?.13:0),x=u*SL,y=yAt(u)-hw(u)+5,h=(20+((i*7)%5)*7)*A,w=5.5;
    c.save();c.translate(x,y);c.rotate(.42+.02*i);quad(c,[[-w,3],[w,3],[2,-h]],'#8fb0c4');quad(c,[[-w,3],[-1,3],[2,-h]],'#d3e5f0');quad(c,[[w,3],[2,3],[2,-h]],'#56738a');rim(c,[[-w,3],[2,-h]],COLD(.8),1);c.restore()}}
function pearl(c,x,y,r,t){if(r<=.4)return;c.save();c.translate(x,y);const p=new Path2D();p.moveTo(0,-r*1.7);p.bezierCurveTo(r*.5,-r*.9,r,-r*.4,r,r*.15);p.arc(0,r*.15,r,0,Math.PI);p.bezierCurveTo(-r,-r*.4,-r*.5,-r*.9,0,-r*1.7);
  fill(c,p,'#04080d');c.save();c.clip(p);c.fillStyle='#16273a';c.beginPath();c.arc(r*.25,r*.35,r*.8,0,TAU);c.fill();c.fillStyle='#04080d';c.beginPath();c.arc(-r*.12,r*.05,r*.78,0,TAU);c.fill();
  c.fillStyle='rgba(200,222,238,.85)';for(let i=0;i<6;i++)c.fillRect(((i*37)%17/17-.5)*r*1.3,((i*23)%13/13-.35)*r*1.1,1.4,1.4);c.restore();
  c.strokeStyle=FROST(.95);c.lineWidth=1.6;c.stroke(p);c.strokeStyle='#fff';c.lineWidth=2.2;c.lineCap='round';c.beginPath();c.arc(0,r*.15,r*.66,Math.PI*1.02,Math.PI*1.35);c.stroke();c.restore()}

/* pose du requin : S={X,Y,a,jaw,bite,gash,tear,sc,fl (1 vers la gauche, -1 vers la droite),clipY,clipL,clipR} ; point du corps (u le long, v : -1 dos, 1 ventre) dans le monde */
const SC=()=>W_.adv>0?1+.14*W_.adv:1;
function sPt(S,T,u,v){const s=S.sc||SC(),x=(u-.45)*SL*s,y=(spine(u,T)+hw(u)*v)*s,ca=Math.cos(S.a),sa=Math.sin(S.a);return[S.X+(x*ca-y*sa)*S.fl,S.Y+x*sa+y*ca]}
function clipS(c,S){if(S.clipY!=null){const p=new Path2D();p.rect(-300,-500,W+600,S.clipY+500);if(S.clipX!=null)p.ellipse(S.clipX,S.clipY-1,S.clipW||92,13,0,0,TAU);c.clip(p)}
  if(S.clipL!=null){c.beginPath();c.rect(S.clipL,-300,2000,1200);c.clip()}if(S.clipR!=null){c.beginPath();c.rect(S.clipR-2000,-300,2000,1200);c.clip()}}
function drawShark(c,S,T,al){if(!S||S.hide)return;W_.S=S;const s=S.sc||SC();c.save();if(al!=null)c.globalAlpha=al;clipS(c,S);c.translate(S.X,S.Y);c.scale(s*S.fl,s);c.translate(-S.X,-S.Y);
  shark(c,S.X,S.Y,{t:T,a:S.a,jaw:S.jaw,bite:S.bite,biteL:S.biteL,gash:S.gash,tear:S.tear,adv:W_.adv,eyesK:S.eyesK,lan:(1-cl((S.X-SL*.45*s*S.fl-330)/250))*(S.fl>0?1:0),ml:W_.moon*(1-cl(W_.dark*1.1)),fin:S.fin,finEye:S.finEye,finFx:S.finFx,warm:.8});c.restore()}

/* ---------- signes : l'encre écrit la forme du geste sur les dalles, liserée de givre ---------- */
function inkBand(c,L,w,a,n0){if(L.length<2)return;const A=[],B=[];L.forEach((p,i)=>{const q=L[Math.min(L.length-1,i+1)],o=L[Math.max(0,i-1)],dx=q[0]-o[0],dy=(q[1]-o[1])*2.4,l=Math.hypot(dx,dy)||1,ww=w(i/(L.length-1))+Math.sin(i*2.1)*.7;A.push([p[0]-dy/l*ww,p[1]+dx/l*ww*.42]);B.push([p[0]+dy/l*ww,p[1]-dx/l*ww*.42])});
  const P=PP(A.concat(B.reverse()));c.save();c.globalAlpha*=a;c.lineJoin='round';c.strokeStyle='rgba(150,196,226,.3)';c.lineWidth=9;c.stroke(P);c.strokeStyle='rgba(214,236,250,.95)';c.lineWidth=3.4;c.stroke(P);fill(c,P,'#03060a');c.restore()}
function script(c,L,a){for(let i=2;i<L.length-1;i+=2){const p=L[i];c.fillStyle=FROST(.75*a);c.fillRect(p[0]-3,p[1]-.6,6,1.2);c.fillRect(p[0]-1+((i*3)%4),p[1]-2.6,1.2,3)}}
function signLine(c,x0,p,a,dir){if(p<=0||a<=0)return;dir=dir||1;const e=ez(p),x1=VX+30*dir,L=[];for(let i=0;i<=20;i++){const u=i/20*e;L.push([lp(x0,x1,u),lp(422,414,u)+Math.sin(u*9)*2.2*(1-u)])}
  inkBand(c,L,u=>lp(12,8,u)*(u>.93?(1-u)/.07*.9+.1:1)*Math.min(1,.12+u*4.5),a);script(c,L,a);}
const ARC=s=>{const th=Math.PI+1.22-2.44*s;return[VX+232+238*Math.cos(th),HY+5+42*Math.sin(th)]};
function signArc(c,p,a){if(p<=0||a<=0)return;const e=ez(p),L=[];for(let i=0;i<=26;i++)L.push(ARC(i/26*e));inkBand(c,L,u=>2.5+9*Math.sin(Math.PI*Math.min(1,u*.86+.07)),a);script(c,L,a)}
function signPool(c,p,a,big){if(p<=0||a<=0)return;const e=ez(p),K_=big?1.22:1,rx=(20+134*e)*K_,ry=(5+25*e)*K_,P=[];for(let i=0;i<44;i++){const an=i/44*TAU,k=1+.07*Math.sin(an*5+1)+.05*Math.sin(an*9);P.push([VX+4+Math.cos(an)*rx*k,HY+6+Math.sin(an)*ry*k])}
  const q=PP(P);c.save();c.globalAlpha*=a;c.lineJoin='round';c.strokeStyle='rgba(150,196,226,.3)';c.lineWidth=9;c.stroke(q);c.strokeStyle='rgba(214,236,250,.95)';c.lineWidth=3.4;c.stroke(q);fill(c,q,'rgba(3,6,10,.86)');for(let i=0;i<22;i++){const an=i*2.4,k=Math.sqrt((i+.5)/22)*.86;glyph(c,VX+4+Math.cos(an)*rx*k,HY+6+Math.sin(an)*ry*k,3.4,0,FROST(.6),i,.45)}c.restore()}
/* lettres : signes d'écriture inventés, jamais des mots */
const GLY=[[[-1,-1],[-1,1],[1,1]],[[-1,1],[0,-1],[1,1]],[[1,-1],[-1,0],[1,1]],[[-1,-1],[1,-1],[0,-1],[0,1]],[[-1,1],[-1,-1],[1,0],[-1,.2]],[[-1,0],[1,0],[0,-1],[0,1]],[[1,-1],[-1,-1],[1,1],[-1,1]]];
function glyph(c,x,y,s,rot,col,i,sy){c.save();c.translate(x,y);c.rotate(rot||0);c.scale(s,s*(sy||1));c.strokeStyle=col;c.lineWidth=.55;c.lineCap='round';c.lineJoin='round';c.beginPath();GLY[i%7].forEach((q,k)=>k?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();c.restore()}

/* ---------- livres ---------- */
/* livre ouvert posé à plat : il s'ouvre (k), l'encre ondule au milieu ; back puis front, le requin passe entre les deux */
function flatBook(c,x,y,w,k,T,front){if(k<=0)return;const e=ez(k),h=w*.17,ww=w*e;c.save();c.translate(x,y);
  if(!front){quad(c,[[-ww-7,h*.35+5],[ww+7,h*.35+5],[ww*.9+6,-h-1],[-ww*.9-6,-h-1]],'#0c131b');
    for(const d of [-1,1]){quad(c,[[0,-h*.72],[d*ww*.45,-h*1.25],[d*ww*.9,-h],[d*ww,h*.35],[d*ww*.5,h*.1],[0,h*.55]],d<0?'#8ea4b3':'#a9bdca');quad(c,[[0,-h*.72],[d*ww*.2,-h*1.05],[d*ww*.22,h*.3],[0,h*.55]],'rgba(20,30,42,.35)');
      c.strokeStyle='rgba(22,32,44,.5)';c.lineWidth=1.1;c.beginPath();for(let i=0;i<5;i++){const v=-h*.85+i*h*.23;c.moveTo(d*ww*.3,v+1);c.lineTo(d*ww*(.86-((i*3)%4)*.06),v+3)}c.stroke();rim(c,[[0,-h*.72],[d*ww*.45,-h*1.25],[d*ww*.9,-h]],COLD(.7),1.3)}
    c.fillStyle='#03060a';c.beginPath();c.ellipse(0,-1,ww*.62,h*.72,0,0,TAU);c.fill();
    for(let i=0;i<3;i++){const u=(T*.7+i/3)%1;c.strokeStyle=FROST(.55*(1-u));c.lineWidth=1.3;c.beginPath();c.ellipse(0,-1,ww*.62*u,h*.72*u,0,0,TAU);c.stroke()}}
  else{quad(c,[[-ww,h*.35],[-ww*.5,h*.1],[0,h*.62],[ww*.5,h*.1],[ww,h*.35],[ww,h*.35+7],[0,h*.62+8],[-ww,h*.35+7]],'#6c8292');rim(c,[[-ww,h*.35],[-ww*.55,h*.3],[0,h*.64],[ww*.55,h*.3],[ww,h*.35]],COLD(.75),1.4);quad(c,[[-ww-6,h*.35+7],[0,h*.62+8],[ww+6,h*.35+7],[ww+6,h*.35+12],[0,h*.62+13],[-ww-6,h*.35+12]],'#121b26')}
  c.restore()}
/* page dressée (miroir) : une feuille haute comme un homme, l'encre y ondule ; w : largeur vue de biais */
function standPage(c,x,k,T,hot,gold){if(k<=0)return;const e=ez(k),w=30,y0=HY+8,h=250*e,sw=Math.sin(T*.9+x)*3,P=PP([[x-w,y0-6],[x+w,y0+8],[x+w+sw,y0+8-h*1.02],[x-w+sw,y0-6-h*.93]]);
  c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(x,y0+4,w*1.5,7,0,0,TAU);c.fill();
  fill(c,P,gold?AMB.d:'#8ea4b3');c.save();c.clip(P);quad(c,[[x-w,y0],[x-w*.4,y0],[x-w*.3+sw,y0-h],[x-w+sw,y0-h]],gold?AMB.b:'#b9ccd8');
  const iw=w*.72;c.fillStyle=gold?'#fff3cf':'#04080e';c.beginPath();c.ellipse(x+sw*.5,y0-h*.5,iw,h*.42,0,0,TAU);c.fill();
  for(let i=0;i<4;i++){const u=(T*.6+i/4)%1;c.strokeStyle=gold?'rgba(255,251,234,'+(1-u)+')':FROST(.7*(1-u));c.lineWidth=1.5;c.beginPath();c.ellipse(x+sw*.5,y0-h*.5,iw*u,h*.42*u,0,0,TAU);c.stroke()}
  c.restore();rim(c,[[x-w,y0-6],[x-w+sw,y0-6-h*.93],[x+w+sw,y0+8-h*1.02]],gold?AMB.l:COLD(.8),1.8);rim(c,[[x+w,y0+8],[x+w+sw,y0+8-h*1.02]],'rgba(6,10,16,.6)',2)}
/* livre-gueule : dos à (x,y), il s'ouvre vers dir ; dents de pages déchirées */
function jawBook(c,x,y,op,s,dir,al,seed,gold){if(al<=0||s<=0)return;c.save();c.translate(x,y);c.scale(-dir*s,s);c.globalAlpha*=al;const Ln=132,B=gold?[AMB.d,AMB.b,AMB.l]:['#1b2836','#7d93a3','#b3c6d2'];
  /* gorge */
  c.fillStyle=gold?'#7a3d12':'#03060a';c.beginPath();c.moveTo(0,0);c.lineTo(-Math.cos(op)*Ln*.86,-Math.sin(op)*Ln*.86);c.quadraticCurveTo(-Ln*.35,0,-Math.cos(op)*Ln*.86,Math.sin(op)*Ln*.86);c.fill();
  for(const d of [-1,1]){c.save();c.rotate(-d*op);c.scale(1,d);
    /* plat de couverture, bloc de pages, page de garde */
    quad(c,[[6,4],[8,20],[-Ln-8,24],[-Ln-10,14]],B[0]);quad(c,[[6,16],[8,20],[-Ln-8,24],[-Ln-9,20]],gold?'#a9581c':'#0b121a');rim(c,[[8,20],[-Ln-8,24]],gold?AMB.l:COLD(.5),1.3);
    for(let i=0;i<4;i++)quad(c,[[2,1+i*3.6],[2,4+i*3.6],[-Ln+i*3,17+i*.4],[-Ln+i*2-2,13+i*.4]],i%2?B[1]:gold?AMB.b:'#93a9b8');
    quad(c,[[0,0],[2,5],[-Ln,14],[-Ln+2,6]],B[2]);
    /* dents : coins de pages déchirés */
    for(let i=0;i<9;i++){const u=(i+.7)/9.4,px=-Ln*u,py=lp(1,8,u),l=(12+((i*7+seed)%5)*4.4)*(.5+.5*u);tooth(c,px,py+1,-3,-l,6,gold?AMB.b:'#a9bfcd',gold?AMB.l:'#e4eef4')}
    c.restore()}
  /* œil sur la couverture, dos relié */
  quad(c,[[-4,-20],[12,-16],[14,16],[-4,20]],B[0]);for(const v of [-10,0,10])quad(c,[[-3,v-1.4],[13,v-1.2],[13,v+1.2],[-3,v+1.4]],gold?AMB.l:'#6d8497');rim(c,[[-4,-20],[12,-16],[14,16]],gold?AMB.l:COLD(.6),1.4);
  c.restore()}
/* livre lancé au ras des dalles, à plat, qui tourne */
function skimBook(c,x,y,rot,s){c.save();c.translate(x,y);c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(0,9,50*s,9*s,0,0,TAU);c.fill();for(let i=6;i>=0;i--){c.save();c.translate(0,i*1.3*s);c.scale(s,s*.42);c.rotate(rot);c.fillStyle=i>5||i<1?'#1b2836':i%2?'#8ea4b3':'#6c8292';c.fillRect(-44,-30,88,60);c.restore()}c.scale(s,s*.42);c.rotate(rot);
  c.strokeStyle=COLD(.8);c.lineWidth=2;c.strokeRect(-44,-30,88,60);c.fillStyle='#2f4254';c.fillRect(-44,-30,14,60);c.strokeStyle='#b4c6d2';c.lineWidth=2.4;c.beginPath();c.ellipse(8,0,18,11,0,0,TAU);c.stroke();c.fillStyle='#b4c6d2';c.fillRect(6,-8,4,16);c.restore()}

/* ---------- souvenirs : dessins au trait, pâles, sans masse ---------- */
const cir=(x,y,r,a0,a1,n)=>Array.from({length:n||12},(_,i)=>{const a=lp(a0,a1,i/((n||12)-1));return[x+Math.cos(a)*r,y+Math.sin(a)*r]});
const SOUV={
  visage:[[[-.1,-1],[-.5,-.8],[-.6,-.4],[-.5,-.1],[-.78,.16],[-.52,.24],[-.6,.42],[-.46,.5],[-.52,.68],[-.3,.86],[.05,.82],[.16,1.05]],[[-.1,-1],[.4,-.95],[.72,-.55],[.7,0],[.5,.4],[.55,1.02]],[[-.42,-.12],[-.3,-.2],[-.16,-.14]],[[-.46,-.34],[-.28,-.42],[-.1,-.34]],cir(.36,.02,.13,-1.6,1.8,7),[[.1,-.9],[.36,-.6],[.44,-.2]]],
  main:[[[-.35,1],[-.4,.45],[-.72,.1],[-.86,-.2],[-.72,-.3],[-.45,-.02],[-.42,-.72],[-.3,-.86],[-.2,-.7],[-.16,-.1],[-.1,-.95],[.04,-1.06],[.12,-.9],[.12,-.1],[.24,-.8],[.38,-.88],[.44,-.72],[.38,0],[.54,-.44],[.68,-.48],[.7,-.34],[.56,.3],[.36,.6],[.34,1]],[[-.2,.3],[.05,.2],[.3,.3]],[[-.24,.5],[0,.42],[.2,.52]]],
  cloche:[[[-.2,-.72],[-.44,-.5],[-.52,0],[-.62,.4],[-.86,.62],[.86,.62],[.62,.4],[.52,0],[.44,-.5],[.2,-.72],[-.2,-.72]],cir(0,-.86,.14,.6,5.8,9),[[-.72,.5],[0,.44],[.72,.5]],[[0,.62],[.02,.8]],cir(.02,.9,.11,0,6.3,9),[[-.28,-.4],[-.36,.1]]],
  maison:[[[-.8,.8],[-.8,-.1],[0,-.9],[.8,-.1],[.8,.8],[-.8,.8]],[[-.98,.08],[0,-.92],[.98,.08]],[[-.2,.8],[-.2,.24],[.16,.24],[.16,.8]],[[.36,.1],[.62,.1],[.62,.4],[.36,.4],[.36,.1]],[[.4,-.52],[.4,-.92],[.6,-.92],[.6,-.32]],[[.5,-1],[.42,-1.16],[.58,-1.28],[.5,-1.44]]],
  oiseau:[[[-.95,-.1],[-.62,-.3],[-.4,-.22],[-.1,.04],[.4,.12],[.98,.42],[.4,.4],[-.1,.42],[-.46,.2],[-.62,-.04],[-.95,-.1]],[[-.2,.02],[-.1,-.6],[.4,-1.02],[.42,-.5],[.24,.06]],[[.06,-.02],[.4,-.42],[.82,-.62],[.6,-.16],[.3,.1]],cir(-.6,-.16,.04,0,6.3,6)],
  enfant:[cir(-.1,-.62,.26,0,6.3,13),[[-.1,-.36],[-.4,.1],[-.46,.62],[.22,.62],[.14,.1],[-.1,-.36]],[[-.02,-.12],[.3,-.02],[.54,-.16]],[[-.28,.62],[-.3,.96],[-.42,.98]],[[.06,.62],[.08,.96],[.2,.98]],[[.54,-.16],[.54,.02]],[[.4,.02],[.68,.02],[.72,.4],[.36,.4],[.4,.02]],[[.54,.14],[.5,.24],[.54,.32],[.58,.24],[.54,.14]]]};
const SNAM=Object.keys(SOUV);
/* o.pull : aspiré point par point dans la boule o.C ; o.gold : rendu à la lumière */
function souvenir(c,k,x,y,s,rot,al,T,o){if(al<=0)return;o=o||{};const L=SOUV[k],n=L.reduce((q,l)=>q+l.length,0),ca=Math.cos(rot),sa=Math.sin(rot);let id=0;c.save();c.globalAlpha*=al;c.lineCap='round';c.lineJoin='round';
  for(const st of L){const P=st.map(q=>{const j=id++,wx=q[0]*s+Math.sin(T*1.6+j*.5)*1.1,wy=q[1]*s+Math.cos(T*1.3+j*.7)*1.1;let X=x+wx*ca-wy*sa,Y=y+wx*sa+wy*ca;if(o.pull>0&&o.to){/* bu par la lanterne : le trait file en fil continu jusqu'à la flamme */
      const u=ez(cl(o.pull*1.75-(1-j/n)*.75)),v=1-u,mx=(X+o.to[0])/2+16,my=Math.min(Y,o.to[1])-46;X=v*v*X+2*v*u*mx+u*u*o.to[0];Y=v*v*Y+2*v*u*my+u*u*o.to[1]}else if(o.pull>0){const u=ez(cl(o.pull*1.7-j/n*.7));if(u>0){const q=aL([X,Y],u);X=q[0];Y=q[1]}}return[X,Y]});
    const pa=new Path2D();pa.moveTo(P[0][0],P[0][1]);for(let i=1;i<P.length-1;i++)pa.quadraticCurveTo(P[i][0],P[i][1],(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2);pa.lineTo(P[P.length-1][0],P[P.length-1][1]);
    c.strokeStyle=o.gold?'rgba(255,200,110,.35)':'rgba(150,196,226,.28)';c.lineWidth=5.5;c.stroke(pa);c.strokeStyle=o.gold?'#fff3cf':o.gk>0?mixC('#d9ecf8','#ffe2a0',cl(o.gk)):o.white?'#ffffff':'#d9ecf8';c.lineWidth=o.w||1.9;c.stroke(pa)}
  if(!(o.pull>0))for(let i=0;i<7;i++){const u=(T*.4+i/7)%1;c.fillStyle='rgba(214,236,250,'+(.7*(1-u))+')';c.fillRect(x+Math.cos(i*2.4)*s*1.05+u*14,y+Math.sin(i*2.4)*s+u*26,1.8,1.8)}
  c.restore()}

/* ---------- vortex officiel du tenir / relâcher (jeu, C3) ----------
   Mêmes noyau, réglages (VT) et trajet ; seule la matière change. Pleine, la boule se fend et tremble : on relâche, elle éclate. */
NOY.t.encre=['#03060b','#101a27','#2a3d52','#cfe6f6'];NOY.t.etoile=['#22384c','#5a7f99','#b4d3e6','#ffffff'];
const VR=(()=>{const r=rn(77),a=[];for(let i=0;i<26;i++)a.push([r(),r(),r(),r(),r()]);return a})();
function morceau(c,m,x,y,s,rot,al,i){if(al<=0)return;c.save();c.globalAlpha*=cl(al);c.translate(x,y);c.rotate(rot);
  if(m==='etoile'){fill(c,PP([[-s*1.2,0],[0,-s*.36],[s*1.2,0],[0,s*.36]]),'#dceefa')}else{fill(c,PP([[-s,s*.5],[s*1.2,0],[-s,-s*.5]]),'#05090f');rim(c,[[-s,-s*.5],[s*1.2,0]],FROST(.8),1)}c.restore()}
/* aspiration : c'est l'élément lui-même qui est bu, d'un seul mouvement. Il reste suspendu, se vide dans un ruban qui s'enroule,
   et la boule ne grossit que de ce qui est arrivé. aP : où en est chacun (0 à 1) ; aV : ce qu'il reste de l'élément à sa source. */
const AS={part:[0,.42],reste:[.06,.68],queue:[.5,1],boule:[.3,1],tour:1.35};
const aP=(t,T,[a,b])=>{const c0=T-CH,d=CH-ACT;return pg(t,c0+a*d,c0+b*d)},aV=(t,T)=>1-ez(aP(t,T,AS.reste));
function aL(S,s){const dx=S[0]-BALL[0],dy=(S[1]-BALL[1])/.86,R=Math.hypot(dx,dy),e=ez(s)*.55+s*.45,r=lp(R,VT.rb*.5,Math.pow(e,.8)),a=Math.atan2(dy,dx)+AS.tour*TAU*Math.pow(e,1.7);return[BALL[0]+Math.cos(a)*r,BALL[1]+Math.sin(a)*r*.86]}
function ruban(c,L,w,cols){if(L.length<3)return;const A=[],B=[],n=L.length-1;L.forEach((p,i)=>{const q=L[Math.min(n,i+1)],o=L[Math.max(0,i-1)],dx=q[0]-o[0],dy=q[1]-o[1],l=Math.hypot(dx,dy)||1,z=w(i/n);A.push([p[0]-dy/l*z,p[1]+dx/l*z]);B.push([p[0]+dy/l*z,p[1]-dx/l*z])});
  const P=PP(A.concat(B.slice().reverse()));c.save();c.lineJoin='round';c.strokeStyle=cols[2];c.lineWidth=2.6;c.stroke(P);fill(c,P,cols[0]);const M=L.map((p,i)=>[lp(p[0],B[i][0],.4),lp(p[1],B[i][1],.4)]);rim(c,M.slice(1,-1),cols[1],Math.max(1.2,w(.4)*.5));c.restore()}
const RUB={encre:['#050b18','#28507a','rgba(226,244,252,.95)'],etoile:['#bfe0ee','#ffffff','rgba(255,255,255,.9)']};
function vortex(c,t,T,m,o){o=o||{};const ch=T-CH;if(t<ch)return 0;const N=26,f=T-ACT,tt=Math.min(t,T),k=ez(aP(tt,T,AS.boule)),full=tt>=f,S=o.src||[BALL[0]+90,BALL[1]-50],
    C=full?[BALL[0]+Math.sin(tt*70)*1.6,BALL[1]+Math.cos(tt*83)*1.1]:BALL,sc=1-.14*ez(pg(tt,f,f+VT.full)),cr=full?.45+.55*pg(tt,f,T+.06):0,rk=VT.rb*sc*Math.pow(k,.55),d=t-T;
  const P=i=>{const R=VR[i],s=ez(aP(tt,T,[.02+.5*i/N,.46+.5*i/N])),rr=VT.rb*.88*sc*Math.sqrt((i+.5)/N),an=i*2.39996+(tt-f)*VT.spin*(1-.8*(full?1:0)),v=[C[0]+Math.cos(an)*rr,C[1]+Math.sin(an)*rr*.8],p=aL([S[0]+(R[0]-.5)*26,S[1]+(R[1]-.5)*26],s),q=ez(pg(s,.72,1));return[lp(p[0],v[0],q),lp(p[1],v[1],q),an*2+i,6*(.8+.5*R[2])*(1-.25*q),S01(s,.01,.1)]};
  if(d<0){if(rk>1)noyau(c,m,C[0],C[1],rk,{seed:7,time:tt,gy:HY+8});
    if(RUB[m]&&!full){const h=ez(aP(t,T,AS.part)),q=ez(aP(t,T,AS.queue)),L=[];if(h>q+.02){for(let i=0;i<=34;i++)L.push(aL(S,lp(q,h,i/34)));const v=aV(t,T),z=o.r||14;ruban(c,L,u=>Math.max(.4,(lp(z*(.35+.65*v),z*.5,u))*Math.min(1,u*5+(q<=0?.9:.05))*Math.min(1,(1-u)*4+.12)),RUB[m])}}
    for(let i=0;i<N;i++){const p=P(i);morceau(c,m,p[0],p[1],p[3],p[2],p[4],i)}if(rk>1)noyauDessus(c,m,C[0],C[1],rk,cr,7);return k}
  if(d>1.3)return 1;
  for(let i=0;i<N;i++){const p=P(i),R=VR[i],an=Math.atan2(p[1]-(HY-80),p[0]-VX-18)+(R[3]-.5)*1.4,v=260+R[2]*300;morceau(c,m,p[0]+Math.cos(an)*v*d,p[1]+Math.sin(an)*v*d*.8+380*d*d,p[3],p[2]+d*9*(R[2]-.5),1-pg(d,.45,.9),i)}
  if(d<.6){const r=rn(7);for(let i=0;i<16;i++){const an=-.45+(r()-.5)*2.2,sp=320*(.4+r()),x=BALL[0]+Math.cos(an)*sp*d,y=BALL[1]+Math.sin(an)*sp*d+420*d*d,z=(3+r()*6)*(1-d/.6),q=r()*6+d*9;fill(c,PP([[x+Math.cos(q)*z,y+Math.sin(q)*z],[x+Math.cos(q+2.2)*z,y+Math.sin(q+2.2)*z],[x+Math.cos(q+4)*z*.7,y+Math.sin(q+4)*z*.7]]),NOY.t[m][i%3===2?3:i%3])}}
  return 1}
function hitRing(c,p,u,R,rgb){if(u<=0||u>=1)return;ring(c,p[0],p[1],R*eo(u),R*eo(u),'rgba('+rgb+','+(1-u)+')',5*(1-u)+1)}
function star8(c,x,y,r,rot,a){if(r<=0)return;c.save();c.globalAlpha*=a==null?1:a;c.translate(x,y);c.rotate(rot);for(let i=0;i<8;i++){const q=i%2?r*.52:r,a0=i*Math.PI/4;c.save();c.rotate(a0);quad(c,[[0,0],[r*.2,-r*.2],[q,0]],'#e6f3fb');quad(c,[[0,0],[r*.2,r*.2],[q,0]],'#7fa4bd');rim(c,[[r*.2,-r*.2],[q,0]],'#ffffff',1);c.restore()}c.fillStyle='#fff';c.beginPath();c.arc(0,0,r*.16,0,TAU);c.fill();c.restore()}

/* gerbe d'encre gelée : gouttes à facettes, liserées */
function splash(c,x,y,d,n,v,seed){if(d<0||d>.9)return;const r=rn(seed);for(let i=0;i<n;i++){const a=-Math.PI*(.08+.84*r()),s=v*(.35+r()),px=x+Math.cos(a)*s*d,py=y+Math.sin(a)*s*d+620*d*d,z=(4+r()*7)*(1-d/.9);if(py>HY+12)continue;morceau(c,'encre',px,py,z,Math.atan2(Math.sin(a)*s+1240*d,Math.cos(a)*s),1,i)}}
/* plume lancée au bout de son fil d'encre */
function dart(c,A,B,u,T,thread,ph){if(u<=0)return;const x=lp(A[0],B[0],u),y=lp(A[1],B[1],u),an=Math.atan2(A[1]-B[1],A[0]-B[0]);
  if(thread){const L=[];for(let i=0;i<=16;i++){const q=i/16;L.push([lp(A[0],x+90*Math.cos(an),q),lp(A[1],y+90*Math.sin(an),q)+Math.sin(q*Math.PI)*(10+8*Math.sin(T*13))])}rim(c,L,FROST(.5),5);rim(c,L,'#05090f',3.4)}
  quillG(c,x,y,an,1,{eye:1})}
/* barre de vie de planche */
function pips(c,x,y,n,max,flash,lab,right){c.save();{const w=max*19+16;c.fillStyle='rgba(5,9,14,.72)';c.beginPath();c.roundRect(right?x-w+6:x-8,y-27,w,42,6);c.fill()}c.font="600 13px 'Alegreya SC',serif";c.fillStyle='#b9ccd8';c.textAlign=right?'right':'left';c.fillText(lab,x,y-12);for(let i=0;i<max;i++){const X=right?x-8-(max-1-i)*19:x+8+i*19,on=i<Math.floor(n+1e-6),f=flash&&i===flash[0]?flash[1]:0,s=7+4*f;const P=PP([[X-s,y],[X,y-s],[X+s,y],[X,y+s]]);fill(c,P,on?(right?'#cfe0eb':'#ffd27a'):'rgba(12,18,26,.8)');if(f>0)fill(c,P,'rgba(255,255,255,'+f+')');c.strokeStyle='rgba(180,204,220,.7)';c.lineWidth=1.2;c.stroke(P)}c.restore()}

/* plume d'encre lisible sur le fond : silhouette de givre dessous */
function quillG(c,x,y,a,al,o){const K=BOSS_T.quill,k=c.globalAlpha;c.save();c.translate(x,y);c.rotate(a);c.globalAlpha=k*al*.85;c.lineJoin='round';c.lineCap='round';c.strokeStyle='#a9cbe0';c.lineWidth=5;c.beginPath();c.moveTo(3,0);c.lineTo(K.len,0);c.stroke();c.translate(K.vane[0],0);c.stroke(PP(VANE.map(([u,v])=>[u*K.vane[1],v*K.vane[2]])));c.restore();quill(c,x,y,a,al,o)}
