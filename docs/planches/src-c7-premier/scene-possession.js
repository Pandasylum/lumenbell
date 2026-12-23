/* La possession (phase III, première partie). L'Umbryn est celui qui a été validé (src-umbryn), dans son lieu ; le provisoire pendu à ses doigts laisse la place au vrai Premier.
   Sa chaîne plongeait dans le puits : c'est lui qui la retenait. Elle cède, les fils prennent sa place. */
const {T,cl,ez,lp,rn,lueur,TAU,chaine,ligne,brise,poly}=K6,NU=K6.R.nuit,E=1.02,GY=452,PX=404;K6.R.nuit=NB;
const umb=f=>{K6.R.nuit=NU;f();K6.R.nuit=NB},bosse=(t,a,b,c,d)=>ez(cl((t-a)/(b-a)))*(1-ez(cl((t-c)/(d-c))));
const RT={d:25,cede:7.6,fils:9.3,leve:10.4,tete:13.4,fin:23.6};
/* état de l'Umbryn : ses poses d'origine, sur notre horloge */
const etat=(cy,t,o)=>({...UM.etat(cy,'surgit'),t,...o});
let OF=null;
/* le Premier. p : pris par les fils (0 à 1) ; h : hauteur ; bras : 0 pendants, 1 tenus en l'air ; enc : encre qui descend ; oe : œil en éclipse */
function lui(c,s,q){const t=s.t,D=UM.doigts(s),k=q.h,hv=q.hv||(()=>k),osc=T=>Math.sin(T*1.05-.6)*7+Math.sin(T*2.3+1)*1.6,bal=osc(t)*k+(q.bx||0),X=PX+bal,y=GY-46*k,R=i=>[(D[i][0]-X)/E,(D[i][1]-y)/E],
  /* la main suit le doigt qui la tient, à portée de bras */vers=(S,P,l)=>{const dx=P[0]-S[0],dy=P[1]-S[1],d=Math.hypot(dx,dy)||1,n=Math.min(d,l);return[S[0]+dx/d*n,S[1]+dy/d*n]},
  g0=[-66,-128],d0=[lp(22,8,q.ch),lp(-92,-138,q.ch)],pb=q.bras,g1=vers([-20,-168],[R(0)[0]-22,R(0)[1]+34],58),d1=vers([24,-168],[R(4)[0]+16,R(4)[1]+30],55),
  h2=[lp(g0[0],g1[0],pb),lp(g0[1],g1[1],pb)],h=[lp(d0[0],d1[0],pb),lp(d0[1],d1[1],pb)],w=Math.sin(t*1.05-1.3)*k;
  const m=c.getTransform(),z=Math.hypot(m.a,m.b);OF=OF||document.createElement('canvas');const W=Math.ceil(560*z),H=Math.ceil(330*z);if(OF.width!==W||OF.height!==H){OF.width=W;OF.height=H}const x=OF.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);x.setTransform(z,0,0,z,-(PX-190)*z,-(GY-300)*z);
  const r=PR.premier(x,X,y,t,{s:E,h,h2,sol:46*k,/* la cape : poids, retard, et l'air qu'elle prend quand il monte ou retombe */pend:ez(cl(hv(.22)*1.15)),gon:1.5*(hv(.42)-hv(.08))-1.1*(hv(.95)-hv(.6)),lag:u=>((osc(t-.75*u)-osc(t))*2.1*k-(q.ra||0)*8*u*k)/E,vent:lp(.45,.12,k)+(q.vent||0),sansC:q.ch>0?0:1,anneau:q.an,flux:q.flux==null?1:q.flux,a:q.a||0,ra:q.ra||0,clos:q.clos||0,oe:q.oe||0,tr:q.tr||0,lant:q.lant==null?1:q.lant,bal:.16*w+(q.bal||0),lev:0,bx:0,by:q.by||0,
    pl:[lp(q.pl||-34,8+6*w,k),lp(0,-7,k),-.5*k+.1*w],pp:[lp(q.pp||27,31+8*w,k),lp(0,-2,k),-.42*k+.12*w]});
  /* l'encre entre par les points d'attache, et coule */if(q.enc>0){x.save();x.globalCompositeOperation='source-atop';r.att.forEach((p,i)=>{const R0=(i===2?11:i===1||i===3?23:30)*q.enc*(1+.08*Math.sin(t*2.3+i)),g=x.createRadialGradient(p[0],p[1],1,p[0],p[1],R0+1);g.addColorStop(0,'rgba(5,4,12,.96)');g.addColorStop(.55,'rgba(9,7,20,.72)');g.addColorStop(1,'rgba(9,7,20,0)');x.fillStyle=g;x.fillRect(p[0]-R0,p[1]-R0,2*R0,2*R0);if(i!==2)for(let j=0;j<4;j++){const a=1.57+(j-1.5)*.5+.12*Math.sin(t*1.7+i+j),l=(26+((i*7+j*11)%19))*q.enc,L=[];for(let n=0;n<=6;n++){const u=n/6;L.push([p[0]+Math.cos(a)*l*u+3*Math.sin(u*7+i+j+t*.8)*u,p[1]+Math.sin(a)*l*u])}for(let n=0;n<6;n++)ligne(x,[L[n],L[n+1]],'rgba(6,5,14,.92)',3.6*(1-n/6)+.5)}});x.restore()}
  c.drawImage(OF,PX-190,GY-300,W/z,H/z);if(r.lt>.05)lueur(c,r.lan[0],r.lan[1],70+(q.ec||0)*150,(.5*r.lt+(q.ec||0)*.5)*(q.lant==null?1:q.lant),'232,240,255');return r}
/* les tours gardées répondent à chaque coup, l'une après l'autre */const rep=(son,cy)=>x=>{let r=0;if(son)for(let k=0;k<4;k++){const d=cy-2-k*.95-.4-Math.abs(x-785)/900;if(d>0&&d<1.7)r=Math.max(r,Math.pow(1-d/1.7,1.3))}return r};
const lieu=(c,s,son,cy)=>{SL.fond(c,s.t,s,{rep:rep(son,cy)});SL.cloche(c,s.t,son||0,cy||0);SL.rais(c,s.t,s);umb(()=>{LI.brume(c,s.t);if(son)LI.onde(c,cy);LI.souffle(c,s.t,s);LI.pierres(c,s.t,s,0);LI.grains(c,s.t,s)})};
const veil=(c,t,pose,o)=>{c.fillStyle='rgba(3,2,8,.4)';c.beginPath();c.ellipse(150,GY+1,42,5,0,0,7);c.fill();LB.drawWatcher(c,150,GY,pose||'idle',t,{id:'p',lanternCol:'#ffe066',...o})};
const devant=(c,s)=>umb(()=>{UM.agrippe(c,s);UM.tetes(c,s);LI.pierres(c,s.t,s,1)})||SL.cadre(c);
/* caméra : elle ne sort jamais du décor peint */
const cam=(c,t,X,Y,z,sh)=>{X+=Math.sin(t*47)*sh;Y+=Math.cos(t*39)*sh*.7;const hw=600/z,hh=270/z;X=hw>=650?480:Math.max(-170+hw,Math.min(1130-hw,X));Y=Math.max(-140+hh,Math.min(540-hh,Y));SL.cx=X;c.translate(480,270);c.scale(z,z);c.translate(-X,-Y)};
const vign=c=>{const g=c.createRadialGradient(560,250,300,560,250,760);g.addColorStop(0,'rgba(8,7,16,0)');g.addColorStop(1,'rgba(8,7,16,.62)');c.fillStyle=g;c.fillRect(-170,0,1300,540)};
/* ---------- la prise ---------- */
function prise(c,t){const u=t%RT.d,R=RT,rom=u-R.cede,/* il sort pendant que la chaîne se tend */cy=u<1.6?0:Math.min(6.4,.7+(u-1.6)*.86),
  mar=ez(cl((u-R.fils+1.1)/1.6)),fil=ez(cl((u-R.fils)/1)),lev=ez(cl((u-R.leve)/1.5)),coup=bosse(u,R.leve,R.leve+.25,R.leve+.3,R.leve+1.1),faim=bosse(u,R.cede-1.4,R.cede-.6,R.cede+.5,R.cede+1.6)+.9*bosse(u,R.tete+.3,R.tete+1.1,R.tete+3,R.tete+4.4);
  const s=etat(cy,t,{mar,fil,vol:lev,faim:Math.min(1,faim),cri:Math.min(1,faim)*.8,gen:0}),ten=ez(cl((u-1.8)/2.6))*(rom<0?1:0),secoue=ten*(.4+.6*Math.pow(Math.max(0,Math.sin(u*2.6)),4)),
  rec=rom>0?Math.exp(-rom*2.2)*Math.sin(Math.min(rom*3.2,3.14)):0,rel=rom>0?ez(cl(rom/.9)):0;
  const sh=2.2*secoue*(u>2)+(rom>0?11*Math.exp(-rom*3):0)+7*coup+4*bosse(u,R.tete+.3,R.tete+.8,R.tete+2.6,R.tete+3.6);
  const a=ez(cl((u-.4)/2))*(1-ez(cl((u-R.cede-.5)/1.4))),b=ez(cl((u-R.leve-.4)/1.6))*(1-ez(cl((u-R.tete-2.6)/1.8)));
  c.save();cam(c,t,lp(lp(480,470,a),410,b),lp(lp(262,292,a),296,b),lp(lp(.95,1.2,a),1.7,b),sh);lieu(c,s);umb(()=>UM.draw(c,s));
  /* il tient : jambes écartées, tout le poids en arrière ; puis la chaîne cède, il part vers l'avant et se rattrape */
  const te=ez(cl((u-R.tete)/.35)),pend=lev*(1-te),q={h:lev,ch:rom<0?1:0,an:[(690-PX)/E,10],a:-.05-.19*ten-.04*secoue+.3*rec-.05*rel*(1-lev)+.05*lev,pl:-34-20*ten+6*rel,pp:27+17*ten-10*rel,by:9*ten+16*rec+7*rel*(1-lev),bx:-7*ten,tr:.9*ten,
    bras:lev,ra:-.1*ten-.3*rel*(1-lev)-.62*pend+.12*te*lev,clos:.85*pend,oe:te,enc:ez(cl((u-R.leve-.1)/2.6)),vent:.5*rec+.8*coup,bal:.5*coup+.3*rec,flux:rom<0?1:0,lant:1-.45*lev};
  q.hv=d=>ez(cl((u-d-R.leve)/1.5));/* la chaîne descend dans le noir */if(rom<0){chaine(c,[[690,462],[697,468],[703,474],[706,482]],8.6,3,.28);chaine(c,[[706,482],[708,486],[709,489],[710,493]],8.6,2,.1)}const p=lui(c,s,q);umb(()=>UM.fils(c,s,p.att));
  /* la chaîne : elle blanchit, casse, et file dans le puits */if(ten>0)lueur(c,560,416,34+50*ten,.55*ten*(.6+.4*secoue),'236,242,255');
  if(rom>0&&rom<1.6){const g=rom,A=[p.att[3][0]+18+230*g*g+60*g,330+90*g+190*g*g];if(A[1]<470)chaine(c,[A,[lp(A[0],700,.35),A[1]+34*Math.sin(g*9)],[lp(A[0],700,.7),lp(A[1],460,.6)-40*Math.exp(-g*2)],[704+30*g,464]],9,Math.max(4,Math.round(19-13*g)),.5);
    if(g<.6){const v=g/.6;lueur(c,p.att[3][0]+22,p.att[3][1]+18,60+230*v,1-v,'255,255,255');const r=rn(5);for(let i=0;i<16;i++){const an=r()*TAU,d=(30+r()*150)*ez(v),X=p.att[3][0]+22+Math.cos(an)*d,Y=p.att[3][1]+18+Math.sin(an)*d+90*v*v;c.save();c.translate(X,Y);c.rotate(an+v*7);poly(c,[[-4,-1.6],[4,-1.2],[3,1.8],[-4,1.4]],T('fer',i%3?.8:.4));c.restore()}}}
  devant(c,s);veil(c,t,rom>-.2&&u<R.tete+4?'hold':'idle',{});c.restore();vign(c);
  const f=Math.max(1-ez(cl(u/.7)),ez(cl((u-R.fin)/1.2)));if(f>0){c.fillStyle=`rgba(3,2,8,${f})`;c.fillRect(-170,0,1300,540)}}
/* ---------- possédé : les doigts jouent, il suit ---------- */
function tenu(c,t,z){const s=etat(6.5,t,{mar:1,fil:1,vol:1,gen:0}),fa=.8*bosse(t%11,5,6,7.4,8.8);s.faim=fa;s.cri=fa*.6;c.save();if(z)cam(c,t,436,288,1.74,fa);else cam(c,t,486+8*Math.sin(t*.2),262,.98,2.4*fa);lieu(c,s);umb(()=>UM.draw(c,s));
  const p=lui(c,s,{h:1+.05*Math.sin(t*1.05),ch:0,bras:1,ra:.1*fa-.06+.05*Math.sin(t*.7),oe:1,enc:1,a:.05+.05*Math.sin(t*.9)-.08*fa,lant:.55,vent:.2*fa});umb(()=>UM.fils(c,s,p.att));devant(c,s);veil(c,t);c.restore();vign(c)}
/* ---------- la cloche le lui rend, le temps d'un coup ---------- */
function cloche(c,t){const s0=UM.etat(t,'cloche'),son=s0.son,cy=s0.cy,tb=x=>ez(cl((x-2.05)/.42))*(1-ez(cl((x-6.6)/1.1))),tombe=tb(cy),re=1-ez(cl((cy-6.4)/1)),rep=cy>2?Math.exp(-(cy-2.47)*4)*(cy>2.47?1:0)*Math.sin(Math.min(3.14,(cy-2.47)*7)):0,s={...s0,vol:1-tombe,gen:0,faim:s0.faim*(1-son)};
  c.save();cam(c,t,lp(486,440,son),lp(262,264,son),lp(.98,1.14,son),(cy>2?6*Math.exp(-((cy-2)%.95)*4)*son:0));lieu(c,s,son,cy);umb(()=>UM.draw(c,s));
  const lv=bosse(cy,3.5,4.3,5.9,6.7);const p=lui(c,s,{h:1-tombe,hv:d=>1-tb(cy-d),ch:0,bras:(1-tombe)*(1-.0*lv),ra:-.34*bosse(cy,2.2,2.6,3.2,4)+.02,oe:1-son,enc:1-.86*son,a:.05-.12*rep+.06*lv,by:17*rep,pl:-40,pp:24,lant:.55+.45*son,ec:son*(.55+.45*Math.sin(t*2.7)),vent:.6*rep});umb(()=>UM.fils(c,s,p.att));devant(c,s);veil(c,t,cy>2.2&&cy<6.6?'raise':'idle',{});
  if(son>0){c.fillStyle=`rgba(255,255,255,${.08*son*(.6+.4*Math.sin(t*7))})`;c.fillRect(-170,-140,1300,680)}c.restore();vign(c)}
/* ---------- la salle seule ---------- le puits est ouvert, il n'est pas encore sorti ; la caméra se promène */
function salle(c,t){const a=.5-.5*Math.cos(t*TAU/26),s=etat(0,t,{gen:0});c.save();cam(c,t,lp(410,560,a),lp(252,262,a),lp(1.02,1.12,a),0);lieu(c,s);SL.cadre(c);veil(c,t);c.restore();vign(c)}
const V=[['La salle',0,salle],['La chaîne cède, les fils le prennent',c=>0,prise],['Possédé',0,(c,t)=>tenu(c,t,0)],['Possédé, de près',0,(c,t)=>tenu(c,t,1)],['La cloche le rend à lui-même',0,cloche]];
return{plans:V.map(v=>({lab:v[0]})),init(){PR.init();umb(()=>{UM.init();LI.init()});SL.init()},draw(c,i,t){c.save();c.beginPath();c.rect(-170,0,1300,540);c.clip();V[i][2](c,t);c.restore()}};
