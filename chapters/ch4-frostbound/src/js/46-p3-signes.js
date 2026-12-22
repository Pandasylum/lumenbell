/* ---------- P3 : signes à l'encre, souvenirs, charge du relâcher ---------- */
const mixC=(a,b,k)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),A=h(a),B=h(b);return'rgb('+A.map((v,i)=>Math.round(lp(v,B[i],k))).join(',')+')'};
const FROST=a=>'rgba(223,241,249,'+a+')';
const pg=(x,a,b)=>cl((x-a)/(b-a));
const eo=u=>1-Math.pow(1-cl(u),3);
const SH=[VX+82,HY-76];
const BALL=[VX+LB.DOME_FX.r+14,HY-82];
const ACT=LB.HERO_T.block.act;
const CH=1.25;
const W_={moon:1,mx:LM.x,my:LM.y,ms:LM.s,mr:0,bites:0,crack:0,dark:0,adv:0,under:null};
const wReset=()=>Object.assign(W_,{moon:1,mx:LM.x,my:LM.y,ms:LM.s,mr:0,bites:0,crack:0,dark:0,adv:0,under:null,vx:0,vy:0,bel:1});
const BITES=[[-116,-34,58],[-56,-72,56],[-62,14,58]];
const MCR=(()=>{const r=rn(77),L=[];for(let k=0;k<7;k++){const h=-1.15+k*.42;let x=-96,y=30;const p=[[x,y]];for(let i=0;i<9;i++){const a=h*(.25+.09*i)+(r()-.5)*1.25,l=15+r()*13;x+=Math.cos(a)*l;y+=Math.sin(a)*l;if(Math.hypot(x,y)>126)break;p.push([x,y])}L.push(p);if(p.length>5){const q=p[4],a=h+(k%2?.9:-.9);L.push([q,[q[0]+Math.cos(a)*20,q[1]+Math.sin(a)*20],[q[0]+Math.cos(a+.4)*38,q[1]+Math.sin(a+.4)*38]])}}return L})();
/* ---------- le requin avancé : la lune dans le ventre, derrière les côtes ; grappe d'yeux ouverte ; crête de givre ; aileron allongé ---------- */
const EYES3=[[.075,-39,4.6],[.105,-47,4],[.2,-40,5],[.225,-24,4.2],[.205,-10,3.4],[.25,-44,3.6],[.04,-24,3],[.185,-52,3]];
/* pose du requin : S={X,Y,a,jaw,bite,gash,tear,sc,fl (1 vers la gauche, -1 vers la droite),clipY,clipL,clipR} ; point du corps (u le long, v : -1 dos, 1 ventre) dans le monde */
const SC=()=>W_.adv>0?1+.14*W_.adv:1;
function sPt(S,T,u,v){const s=S.sc||SC(),x=(u-.45)*SL*s,y=(spine(u,T)+hw(u)*v)*s,ca=Math.cos(S.a),sa=Math.sin(S.a);return[S.X+(x*ca-y*sa)*S.fl,S.Y+x*sa+y*ca]}
function clipS(c,S){if(S.clipY!=null){const p=new Path2D();p.rect(-300,-500,W+600,S.clipY+500);if(S.clipX!=null)p.ellipse(S.clipX,S.clipY-1,S.clipW||92,13,0,0,TAU);c.clip(p)}
  if(S.clipL!=null){c.beginPath();c.rect(S.clipL,-300,2000,1200);c.clip()}if(S.clipR!=null){c.beginPath();c.rect(S.clipR-2000,-300,2000,1200);c.clip()}}
function drawShark0(c,S,T,al){if(!S||S.hide)return;W_.S=S;const s=S.sc||SC();c.save();if(al!=null)c.globalAlpha=al;clipS(c,S);c.translate(S.X,S.Y);c.scale(s*S.fl,s);c.translate(-S.X,-S.Y);
  shark(c,S.X,S.Y,{t:T,a:S.a,jaw:S.jaw,bite:S.bite,biteL:S.biteL,gash:S.gash,tear:S.tear,adv:W_.adv,eyesK:S.eyesK,lan:(1-cl((S.X-SL*.45*s*S.fl-330)/250))*(S.fl>0?1:0),ml:W_.moon*(1-cl(W_.dark*1.1)),fin:S.fin,finEye:S.finEye,finFx:S.finFx,warm:.8});c.restore()}
function signLine(c,x0,p,a,dir){if(p<=0||a<=0)return;dir=dir||1;const e=ez(p),x1=VX+30*dir,L=[];for(let i=0;i<=20;i++){const u=i/20*e;L.push([lp(x0,x1,u),lp(422,414,u)+Math.sin(u*9)*2.2*(1-u)])}
  inkBand(c,L,u=>lp(12,8,u)*(u>.93?(1-u)/.07*.9+.1:1)*Math.min(1,.12+u*4.5),a);script(c,L,a);}
const ARC=s=>{const th=Math.PI+1.22-2.44*s;return[VX+232+238*Math.cos(th),HY+5+42*Math.sin(th)]};
function signArc(c,p,a){if(p<=0||a<=0)return;const e=ez(p),L=[];for(let i=0;i<=26;i++)L.push(ARC(i/26*e));inkBand(c,L,u=>2.5+9*Math.sin(Math.PI*Math.min(1,u*.86+.07)),a);script(c,L,a)}
/* lettres : signes d'écriture inventés, jamais des mots */
const GLY=[[[-1,-.5],[-.3,-1],[.2,.1],[-.3,.6],[1,1]],[[-1,.9],[-.5,-.7],[.4,-1],[.1,.2],[1,.3]],[[1,-.9],[.1,-.4],[.9,.1],[-.2,.4],[-.9,1]],[[-.9,-.2],[0,-1],[.9,-.3],[.2,.2],[.5,1]],[[-1,.3],[-.2,-.2],[.1,-1],[.5,.3],[-.1,1]],[[-1,-.8],[-.5,.3],[.3,-.2],[1,.6],[.4,1]],[[.9,-1],[.4,.1],[-.6,-.3],[-1,.6],[.2,.9]]];
/* ---------- souvenirs : dessins au trait, pâles, sans masse ---------- */
const cir=(x,y,r,a0,a1,n)=>Array.from({length:n||12},(_,i)=>{const a=lp(a0,a1,i/((n||12)-1));return[x+Math.cos(a)*r,y+Math.sin(a)*r]});
const SOUV={
  visage:[[[-.1,-1],[-.5,-.8],[-.6,-.4],[-.5,-.1],[-.78,.16],[-.52,.24],[-.6,.42],[-.46,.5],[-.52,.68],[-.3,.86],[.05,.82],[.16,1.05]],[[-.1,-1],[.4,-.95],[.72,-.55],[.7,0],[.5,.4],[.55,1.02]],[[-.42,-.12],[-.3,-.2],[-.16,-.14]],[[-.46,-.34],[-.28,-.42],[-.1,-.34]],cir(.36,.02,.13,-1.6,1.8,7),[[.1,-.9],[.36,-.6],[.44,-.2]]],
  main:[[[-.35,1],[-.4,.45],[-.72,.1],[-.86,-.2],[-.72,-.3],[-.45,-.02],[-.42,-.72],[-.3,-.86],[-.2,-.7],[-.16,-.1],[-.1,-.95],[.04,-1.06],[.12,-.9],[.12,-.1],[.24,-.8],[.38,-.88],[.44,-.72],[.38,0],[.54,-.44],[.68,-.48],[.7,-.34],[.56,.3],[.36,.6],[.34,1]],[[-.2,.3],[.05,.2],[.3,.3]],[[-.24,.5],[0,.42],[.2,.52]]],
  cloche:[[[-.2,-.72],[-.44,-.5],[-.52,0],[-.62,.4],[-.86,.62],[.86,.62],[.62,.4],[.52,0],[.44,-.5],[.2,-.72],[-.2,-.72]],cir(0,-.86,.14,.6,5.8,9),[[-.72,.5],[0,.44],[.72,.5]],[[0,.62],[.02,.8]],cir(.02,.9,.11,0,6.3,9),[[-.28,-.4],[-.36,.1]]],
  maison:[[[-.8,.8],[-.8,-.1],[0,-.9],[.8,-.1],[.8,.8],[-.8,.8]],[[-.98,.08],[0,-.92],[.98,.08]],[[-.2,.8],[-.2,.24],[.16,.24],[.16,.8]],[[.36,.1],[.62,.1],[.62,.4],[.36,.4],[.36,.1]],[[.4,-.52],[.4,-.92],[.6,-.92],[.6,-.32]],[[.5,-1],[.42,-1.16],[.58,-1.28],[.5,-1.44]]],
  oiseau:[[[-.95,-.1],[-.62,-.3],[-.4,-.22],[-.1,.04],[.4,.12],[.98,.42],[.4,.4],[-.1,.42],[-.46,.2],[-.62,-.04],[-.95,-.1]],[[-.2,.02],[-.1,-.6],[.4,-1.02],[.42,-.5],[.24,.06]],[[.06,-.02],[.4,-.42],[.82,-.62],[.6,-.16],[.3,.1]],cir(-.6,-.16,.04,0,6.3,6)],
  enfant:[cir(-.1,-.62,.26,0,6.3,13),[[-.1,-.36],[-.4,.1],[-.46,.62],[.22,.62],[.14,.1],[-.1,-.36]],[[-.02,-.12],[.3,-.02],[.54,-.16]],[[-.28,.62],[-.3,.96],[-.42,.98]],[[.06,.62],[.08,.96],[.2,.98]],[[.54,-.16],[.54,.02]],[[.4,.02],[.68,.02],[.72,.4],[.36,.4],[.4,.02]],[[.54,.14],[.5,.24],[.54,.32],[.58,.24],[.54,.14]]]};
/* o.pull : aspiré point par point dans la boule o.C ; o.gold : rendu à la lumière */
function souvenir(c,k,x,y,s,rot,al,T,o){if(al<=0)return;o=o||{};const L=SOUV[k],n=L.reduce((q,l)=>q+l.length,0),ca=Math.cos(rot),sa=Math.sin(rot);let id=0;c.save();c.globalAlpha*=al;c.lineCap='round';c.lineJoin='round';
  for(const st of L){const P=st.map(q=>{const j=id++,wx=q[0]*s+Math.sin(T*1.6+j*.5)*1.1,wy=q[1]*s+Math.cos(T*1.3+j*.7)*1.1;let X=x+wx*ca-wy*sa,Y=y+wx*sa+wy*ca;if(o.pull>0&&o.to){/* bu par la lanterne : le trait file en fil continu jusqu'à la flamme */
      const u=ez(cl(o.pull*1.75-(1-j/n)*.75)),v=1-u,mx=(X+o.to[0])/2+16,my=Math.min(Y,o.to[1])-46;X=v*v*X+2*v*u*mx+u*u*o.to[0];Y=v*v*Y+2*v*u*my+u*u*o.to[1]}else if(o.pull>0){const u=ez(cl(o.pull*1.7-j/n*.7));if(u>0){const q=aL([X,Y],u);X=q[0];Y=q[1]}}return[X,Y]});
    const pa=new Path2D();pa.moveTo(P[0][0],P[0][1]);for(let i=1;i<P.length-1;i++)pa.quadraticCurveTo(P[i][0],P[i][1],(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2);pa.lineTo(P[P.length-1][0],P[P.length-1][1]);
    c.strokeStyle='rgba(6,22,58,.62)';c.lineWidth=7.4;c.stroke(pa);c.strokeStyle=o.gold?'rgba(255,200,110,.35)':'rgba(134,207,224,.5)';c.lineWidth=5;c.stroke(pa);c.strokeStyle=o.gold?'#fff3cf':o.gk>0?mixC('#e0f2f8','#ffe2a0',cl(o.gk)):o.white?'#fcfeff':'#e0f2f8';c.lineWidth=o.w||2.4;c.stroke(pa)}
  if(!(o.pull>0))for(let i=0;i<7;i++){const u=(T*.4+i/7)%1;c.fillStyle='rgba(223,241,249,'+(.7*(1-u))+')';c.fillRect(x+Math.cos(i*2.4)*s*1.05+u*14,y+Math.sin(i*2.4)*s+u*26,1.8,1.8)}
  c.restore()}
const {noyau,noyauDessus}=VX4,VT={spin:3.4,rb:30,full:.08};   /* vortex commun : tour, rayon plein, durée où il tremble */
/* ---------- vortex officiel du tenir / relâcher (jeu, C3) ----------
   Mêmes noyau, réglages (VT) et trajet ; seule la matière change. Pleine, la boule se fend et tremble : on relâche, elle éclate. */
NOY.t.encre=['#060f22','#0e203c','#244667','#d9eef6'];
const VR=(()=>{const r=rn(77),a=[];for(let i=0;i<26;i++)a.push([r(),r(),r(),r(),r()]);return a})();
/* aspiration : c'est l'élément lui-même qui est bu, d'un seul mouvement. Il reste suspendu, se vide dans un ruban qui s'enroule,
   et la boule ne grossit que de ce qui est arrivé. aP : où en est chacun (0 à 1) ; aV : ce qu'il reste de l'élément à sa source. */
const AS={part:[0,.42],reste:[.06,.68],queue:[.5,1],boule:[.3,1],tour:1.35};
const aP=(t,q,[a,b])=>pg(t,q.a+a*q.d,q.a+b*q.d),aV=(t,q)=>1-ez(aP(t,q,AS.reste));   /* q : la charge, voir 49 */
function aL(S,s){const dx=S[0]-BALL[0],dy=(S[1]-BALL[1])/.86,R=Math.hypot(dx,dy),e=ez(s)*.55+s*.45,r=lp(R,VT.rb*.5,Math.pow(e,.8)),a=Math.atan2(dy,dx)+AS.tour*TAU*Math.pow(e,1.7);return[BALL[0]+Math.cos(a)*r,BALL[1]+Math.sin(a)*r*.86]}
function ruban(c,L,w,cols){if(L.length<3)return;const A=[],B=[],n=L.length-1;L.forEach((p,i)=>{const q=L[Math.min(n,i+1)],o=L[Math.max(0,i-1)],dx=q[0]-o[0],dy=q[1]-o[1],l=Math.hypot(dx,dy)||1,z=w(i/n);A.push([p[0]-dy/l*z,p[1]+dx/l*z]);B.push([p[0]+dy/l*z,p[1]-dx/l*z])});
  const P=PP(A.concat(B.slice().reverse()));c.save();c.lineJoin='round';c.strokeStyle=cols[2];c.lineWidth=2.6;c.stroke(P);fill(c,P,cols[0]);const M=L.map((p,i)=>[lp(p[0],B[i][0],.4),lp(p[1],B[i][1],.4)]);rim(c,M.slice(1,-1),cols[1],Math.max(1.2,w(.4)*.5));c.restore()}
const RUB={encre:['#050f26','#4f86ac','#e2f4ee'],etoile:['#9fdbe6','#ffffff','#f4fcf2']};
function vortex(c,t,q,m,o){o=o||{};if(t<q.a)return 0;const N=26,T=q.T,f=q.a+q.d,tt=Math.min(t,T),k=ez(aP(tt,q,AS.boule)),full=tt>=f,S=o.src||[BALL[0]+90,BALL[1]-50],
    C=full?[BALL[0]+Math.sin(tt*70)*1.6,BALL[1]+Math.cos(tt*83)*1.1]:BALL,sc=1-.14*ez(pg(tt,f,f+VT.full)),cr=full?.45+.55*pg(tt,f,f+.4):0,rk=VT.rb*sc*Math.pow(k,.55),d=t-T;
  const P=i=>{const R=VR[i],s=ez(aP(tt,q,[.02+.5*i/N,.46+.5*i/N])),rr=VT.rb*.88*sc*Math.sqrt((i+.5)/N),an=i*2.39996+(tt-f)*VT.spin*(1-.8*(full?1:0)),v=[C[0]+Math.cos(an)*rr,C[1]+Math.sin(an)*rr*.8],p=aL([S[0]+(R[0]-.5)*26,S[1]+(R[1]-.5)*26],s),q=ez(pg(s,.72,1));return[lp(p[0],v[0],q),lp(p[1],v[1],q),an*2+i,6*(.8+.5*R[2])*(1-.25*q),S01(s,.01,.1)]};
  if(d<0){if(rk>1)noyau(c,m,C[0],C[1],rk,{seed:7,time:tt,gy:HY+8});
    if(RUB[m]&&!full){const h=ez(aP(t,q,AS.part)),q=ez(aP(t,q,AS.queue)),L=[];if(h>q+.02){for(let i=0;i<=34;i++)L.push(aL(S,lp(q,h,i/34)));const v=aV(t,q),z=o.r||14;ruban(c,L,u=>Math.max(.4,(lp(z*(.35+.65*v),z*.5,u))*Math.min(1,u*5+(q<=0?.9:.05))*Math.min(1,(1-u)*4+.12)),RUB[m])}}
    for(let i=0;i<N;i++){const p=P(i);morceau(c,m,p[0],p[1],p[3],p[2],p[4],i)}if(rk>1)noyauDessus(c,m,C[0],C[1],rk,cr,7);return k}
  if(d>1.3)return 1;
  for(let i=0;i<N;i++){const p=P(i),R=VR[i],an=Math.atan2(p[1]-(HY-80),p[0]-VX-18)+(R[3]-.5)*1.4,v=260+R[2]*300;morceau(c,m,p[0]+Math.cos(an)*v*d,p[1]+Math.sin(an)*v*d*.8+380*d*d,p[3],p[2]+d*9*(R[2]-.5),1-pg(d,.45,.9),i)}
  if(d<.6){const r=rn(7);for(let i=0;i<16;i++){const an=-.45+(r()-.5)*2.2,sp=320*(.4+r()),x=BALL[0]+Math.cos(an)*sp*d,y=BALL[1]+Math.sin(an)*sp*d+420*d*d,z=(3+r()*6)*(1-d/.6),q=r()*6+d*9;fill(c,PP([[x+Math.cos(q)*z,y+Math.sin(q)*z],[x+Math.cos(q+2.2)*z,y+Math.sin(q+2.2)*z],[x+Math.cos(q+4)*z*.7,y+Math.sin(q+4)*z*.7]]),NOY.t[m][i%3===2?3:i%3])}}
  return 1}
function pips(c,x,y,n,max,flash,lab,right){c.save();{const w=max*19+16;c.fillStyle='rgba(7,17,37,.72)';c.beginPath();c.roundRect(right?x-w+6:x-8,y-27,w,42,6);c.fill()}c.font="600 13px 'Alegreya SC',serif";c.fillStyle='#bddbe5';c.textAlign=right?'right':'left';c.fillText(lab,x,y-12);for(let i=0;i<max;i++){const X=right?x-8-(max-1-i)*19:x+8+i*19,on=i<Math.floor(n+1e-6),f=flash&&i===flash[0]?flash[1]:0,s=7+4*f;const P=PP([[X-s,y],[X,y-s],[X+s,y],[X,y+s]]);fill(c,P,on?(right?'#d6eaf2':'#ffd27a'):'rgba(11,25,49,.8)');if(f>0)fill(c,P,'rgba(252,254,255,'+f+')');c.strokeStyle='rgba(187,218,230,.7)';c.lineWidth=1.2;c.stroke(P)}c.restore()}
