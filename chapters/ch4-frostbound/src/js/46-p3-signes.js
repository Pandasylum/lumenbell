/* ---------- P3 : signes à l'encre, souvenirs, charge du relâcher ---------- */
const mixC=(a,b,k)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),A=h(a),B=h(b);return'rgb('+A.map((v,i)=>Math.round(lp(v,B[i],k))).join(',')+')'};
const FROST=a=>'rgba(223,241,249,'+a+')';
const eo=u=>1-Math.pow(1-cl(u),3);
const SH=[VX+82,HY-76];
const W_={moon:1,mx:LM.x,my:LM.y,ms:LM.s,mr:0,bites:0,crack:0,dark:0,adv:0,under:null};
const wReset=()=>Object.assign(W_,{moon:1,mx:LM.x,my:LM.y,ms:LM.s,mr:0,bites:0,crack:0,dark:0,adv:0,under:null,vx:0,vy:0,bel:1});
/* la roche de la lune, pour LB.pierre : les tons de sa cassure */
const ROCLUNE={pal:['#2c6089','#8db3c6','#f6fbf0'],lis:'255,255,246',nuit:'12,34,70',poudre:['#2c6089','#477fa6','#6c9fbf','#a9cbd8','#dfecea','#fdfef6']};
const BITES=[[-116,-34,58],[-56,-72,56],[-62,14,58]];
/* ---------- le requin avancé : la lune dans le ventre, derrière les côtes ; grappe d'yeux ouverte ; crête de givre ; aileron allongé ---------- */
const EYES3=[[.075,-39,4.6],[.105,-47,4],[.2,-40,5],[.225,-24,4.2],[.205,-10,3.4],[.25,-44,3.6],[.04,-24,3],[.185,-52,3]];
/* pose du requin : S={X,Y,a,jaw,bite,gash,tear,sc,fl (1 vers la gauche, -1 vers la droite),clipY,clipL,clipR} ; point du corps (u le long, v : -1 dos, 1 ventre) dans le monde */
const SC=()=>NV.sc();
function sPt(S,T,u,v){const s=S.sc||SC(),x=(u-.45)*SL*s,y=(spine(u,T)+hw(u)*v)*s,ca=Math.cos(S.a),sa=Math.sin(S.a);return[S.X+(x*ca-y*sa)*S.fl,S.Y+x*sa+y*ca]}
/* la ligne où la mer de feuillets le prend : elle houle ; et les pages qu'il soulève tout le long de son corps quand il la perce */
const RAS=(x,y)=>y+5*Math.sin(x*.045+gt*2.1)+3*Math.sin(x*.117-gt*3.4);
function remous(c,S,T){if(!S||S.hide||!S.beh||S.clipY==null||S.clipX!=null)return;let a=1e9,b=-1e9;for(let u=0;u<=1;u+=.03){const h=sPt(S,T,u,u>.3&&u<.62?-2.4:-1),d=sPt(S,T,u,1.1);if(Math.min(h[1],d[1])<S.clipY+10&&Math.max(h[1],d[1])>S.clipY-10){a=Math.min(a,h[0],d[0]);b=Math.max(b,h[0],d[0])}}if(b<a)return;a-=34;b+=34;const r=rn(131),n=Math.round((b-a)/6);
  for(let i=0;i<n;i++){const p=r(),q=r(),z=r(),e=(T*(1.1+.7*q)+z)%1,m=Math.sin(Math.PI*(i+.5)/n),x=a+(b-a)*(i+p)/n,y=RAS(x,S.clipY)+7-14*q*m,saute=z<.35?Math.sin(Math.PI*e)*(26+44*q)*m:4*Math.sin(T*5+i);leaf(c,x+(z<.35?(q-.5)*40*e:0),y-saute,(q-.5)*1.6+(z<.35?e*5:.3*Math.sin(T*4+i)),(.95+.8*p)*(z<.35?1-.35*e:1),z<.6?PAPER[i%4]:DPAPER[i%4],i%2)}}
function clipS(c,S){if(S.clipY!=null){const p=new Path2D(),v=S.beh&&S.clipX==null;if(v){p.moveTo(-300,-500);for(let x=-300;x<=W+300;x+=12)p.lineTo(x,RAS(x,S.clipY));p.lineTo(W+300,-500);p.closePath()}else p.rect(-300,-500,W+600,S.clipY+500);if(S.clipX!=null)p.ellipse(S.clipX,S.clipY-1,S.clipW||92,13,0,0,TAU);c.clip(p)}
  if(S.clipL!=null){c.beginPath();c.rect(S.clipL,-300,2000,1200);c.clip()}if(S.clipR!=null){c.beginPath();c.rect(S.clipR-2000,-300,2000,1200);c.clip()}}
function drawShark0(c,S,T,al){if(!S||S.hide)return;W_.S=S;const s=S.sc||SC();c.save();if(al!=null)c.globalAlpha=al;clipS(c,S);c.translate(S.X,S.Y);c.scale(s*S.fl,s);c.translate(-S.X,-S.Y);
  shark(c,S.X,S.Y,{t:T,a:S.a,jaw:S.jaw,bite:S.bite,biteL:S.biteL,gash:S.gash,tear:S.tear,adv:W_.adv,eyesK:S.eyesK,lan:(1-cl((S.X-SL*.45*s*S.fl-330)/250))*(S.fl>0?1:0),ml:W_.moon*(1-cl(W_.dark*1.1)),fin:S.fin,finEye:S.finEye,finFx:S.finFx,warm:.8});c.restore()}
function signLine(c,x0,p,a,dir){if(p<=0||a<=0)return;dir=dir||1;const e=ez(p),x1=VX+30*dir,L=[];for(let i=0;i<=20;i++){const u=i/20*e;L.push([lp(x0,x1,u),lp(422,414,u)+Math.sin(u*9)*2.2*(1-u)])}
  NS3.bande(c,L,u=>lp(12,8,u)*(u>.93?(1-u)/.07*.9+.1:1)*Math.min(1,.12+u*4.5),a);script(c,L,a);}
const ARC=s=>{const th=Math.PI+1.22-2.44*s;return[VX+232+238*Math.cos(th),HY+5+42*Math.sin(th)]};
function signArc(c,p,a){if(p<=0||a<=0)return;const e=ez(p),L=[];for(let i=0;i<=26;i++)L.push(ARC(i/26*e));NS3.bande(c,L,u=>2.5+9*Math.sin(Math.PI*Math.min(1,u*.86+.07)),a);script(c,L,a)}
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
/* o.pull : bu par la lanterne, en o.to ; o.gold : rendu à la lumière */
function souvenir(c,k,x,y,s,rot,al,T,o){if(al<=0)return;o=o||{};const L=SOUV[k],n=L.reduce((q,l)=>q+l.length,0),ca=Math.cos(rot),sa=Math.sin(rot);let id=0;c.save();c.globalAlpha*=al;c.lineCap='round';c.lineJoin='round';
  for(const st of L){const P=st.map(q=>{const j=id++,wx=q[0]*s+Math.sin(T*1.6+j*.5)*1.1,wy=q[1]*s+Math.cos(T*1.3+j*.7)*1.1;let X=x+wx*ca-wy*sa,Y=y+wx*sa+wy*ca;if(o.pull>0){/* bu par la lanterne : le trait file en fil continu jusqu'à la flamme */
      const u=ez(cl(o.pull*1.75-(1-j/n)*.75)),v=1-u,mx=(X+o.to[0])/2+16,my=Math.min(Y,o.to[1])-46;X=v*v*X+2*v*u*mx+u*u*o.to[0];Y=v*v*Y+2*v*u*my+u*u*o.to[1]}return[X,Y]});
    const pa=new Path2D();pa.moveTo(P[0][0],P[0][1]);for(let i=1;i<P.length-1;i++)pa.quadraticCurveTo(P[i][0],P[i][1],(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2);pa.lineTo(P[P.length-1][0],P[P.length-1][1]);
    c.strokeStyle='rgba(6,22,58,.62)';c.lineWidth=7.4;c.stroke(pa);c.strokeStyle=o.gold?'rgba(255,200,110,.35)':'rgba(134,207,224,.5)';c.lineWidth=5;c.stroke(pa);c.strokeStyle=o.gold?'#fff3cf':o.gk>0?mixC('#e0f2f8','#ffe2a0',cl(o.gk)):o.white?'#fcfeff':'#e0f2f8';c.lineWidth=o.w||2.4;c.stroke(pa)}
  if(!(o.pull>0))for(let i=0;i<7;i++){const u=(T*.4+i/7)%1;c.fillStyle='rgba(223,241,249,'+(.7*(1-u))+')';c.fillRect(x+Math.cos(i*2.4)*s*1.05+u*14,y+Math.sin(i*2.4)*s+u*26,1.8,1.8)}
  c.restore()}
const {NOY}=G4.VX4;
NOY.t.encre=['#060f22','#0e203c','#244667','#d9eef6'];
function ruban(c,L,w,cols){if(L.length<3)return;const A=[],B=[],n=L.length-1;L.forEach((p,i)=>{const q=L[Math.min(n,i+1)],o=L[Math.max(0,i-1)],dx=q[0]-o[0],dy=q[1]-o[1],l=Math.hypot(dx,dy)||1,z=w(i/n);A.push([p[0]-dy/l*z,p[1]+dx/l*z]);B.push([p[0]+dy/l*z,p[1]-dx/l*z])});
  const P=PP(A.concat(B.slice().reverse()));c.save();c.lineJoin='round';c.strokeStyle=cols[2];c.lineWidth=2.6;c.stroke(P);fill(c,P,cols[0]);const M=L.map((p,i)=>[lp(p[0],B[i][0],.4),lp(p[1],B[i][1],.4)]);rim(c,M.slice(1,-1),cols[1],Math.max(1.2,w(.4)*.5));c.restore()}
const RUB={encre:['#050f26','#4f86ac','#e2f4ee']};
