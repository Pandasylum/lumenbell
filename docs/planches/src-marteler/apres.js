/* L'après, en remplacements dans le jeu : APRES = 0, le jeu d'aujourd'hui ; APRES = 1, la proposition. Rien d'autre que l'image ne change : appuis, terrain, temps avant la casse, PV sont ceux du jeu.
   BRAS : le bras de fer. p0 : où le sort bute à l'arrivée (0 le bouclier, 1 la source) ; elan : ce que l'appui arrache en plus, d'un coup ; monte : temps du coup ; cran : quand il revient, en secondes après l'appui, et de combien ; pas : durée d'un cran ; bat : cadence du battement, de la charge jusqu'au bout */
module.exports=un=>{
 const BRAS=`const BRAS={p0:.2,elan:.3,monte:.085,cran:[[.34,.44],[.65,.32],[.96,.24]],pas:.1,bat:.31,vague:.27};
 /* où en est le point de choc. rep : temps depuis le dernier appui */
 /* le bouclier de profil : la matière du dôme du jeu (LB.domeNu), bombée vers le sort, entière et posée. u : depuis qu'il s'ouvre */
 function garde6(c,x,y,u){const o=1-Math.pow(1-Math.min(1,u/.12),3),A=c.globalAlpha;c.translate(x+68,y-78);c.rotate(Math.PI/2);for(const [e,a] of [[-.13,.55],[.5,1]]){c.save();c.globalAlpha=A*a;c.scale(1,e);LB.domeNu(c,0,0,{r:90,a:o,t:hor(),ch:-1});c.restore()}}
 window.garde6=garde6;
 function bras6(V,m,rep){const T=BRAS,E=x=>{x=x<0?0:x>1?1:x;return x*x*(3-2*x)};if(m.nL!==V.L.length||m.pic==null){m.nL=V.L.length;m.de=m.nL?V.k:T.p0;m.pic=m.nL?Math.min(.94,Math.max(V.k+.08,T.p0+(1-T.p0)*m.but+T.elan*(1-m.but))):T.p0}
  let p=m.de+(m.pic-m.de)*Math.min(1,1-Math.pow(1-Math.min(1,rep/T.monte),3)),st=0,sp=null,fr=9;
  for(const [a,q] of T.cran){st+=q*E((rep-a+T.pas*.5)/T.pas);if(rep>a-T.vague&&rep<a+.02)sp=(rep-a+T.vague)/T.vague;if(rep>=a)fr=rep-a}
  /* contre le bouclier, il cogne encore, au même battement */const z=T.cran[2][0];if(rep>z){const u=(rep-z)%T.bat;sp=(u-T.bat+T.vague)/T.vague;if(sp<0)sp=null;fr=u;st=1-.13*Math.sin(Math.PI*Math.min(1,u/T.bat))*(m.pic>.3?.3/m.pic:1)}
  V.sp=sp;V.fr=fr;V.rep=rep;return Math.max(0,p*(1-st))}
 `;
 un('function martele(g,t){',BRAS+'function martele(g,t){');
 un('V.k+=(m.but-V.k)*Math.min(1,dt/M.pas*1.6);V.fend=','if(window.APRES){const f0=V.fr;V.k=bras6(V,m,rep);if(V.fr<f0&&V.fr<.1&&gt-(m.sec||-9)>.2){m.sec=gt;secoue(4.5)}if(V.L.length&&rep>.62&&m.eL!==V.L.length&&enLecon()){m.eL=V.L.length;m.echec=m.bas?2:1}}else V.k+=(m.but-V.k)*Math.min(1,dt/M.pas*1.6);V.fend=');
 un('p.vif.L.length=0;p.vif.k=0;p.vif.x=null}','p.vif.L.length=0;p.vif.k=window.APRES?BRAS.p0:0;p.vif.x=null;p.vif.dx=0;p.vif.sp=null;p.vif.fr=9;p.vif.rep=0}');
 un("m.der=gt;V.L.push(t);son('pousse'","m.der=gt;m.bas=1;V.L.push(t);son('pousse'");
 un("function relache(){$('ward')","function relache(){if(S.f&&S.f.mart)S.f.mart.bas=0;$('ward')");
 /* le corps cède quand le sort avance : ses bottes labourent, puis il reprend son terrain. Aujourd'hui, c'est l'inverse : il recule quand il gagne */
 un('if(M&&!M.res){v.pose','if(M&&(!M.res||window.APRES&&M.res==="ok")){v.pose');
 un('LB.marteler.pose(v,t,M,F.p.vif,1);return v}','if(window.APRES){const V=F.p.vif;LB.marteler.pose(v,t,M,{L:V.L,k:1.5-1.6*V.k+.14*Math.max(0,1-V.fr/.16)},doux((t-M.from+.02)/.16));V.dx=v.dx}else LB.marteler.pose(v,t,M,F.p.vif,1);return v}');
 /* touché, il part de là où le sort l'avait repoussé, puis reprend sa place */
 un('v.pose=\'hurt\';v.k=1-borne((gt-S.hurtT-.1)/.32);return v}','v.pose="hurt";v.k=1-borne((gt-S.hurtT-.1)/.32);if(window.APRES&&F.bg){v.dx=F.dxV=F.bg[1]*(1-doux((gt-S.hurtT-.12)/.3))}return v}');
 /* le bouclier du jeu, visible tant qu'il porte le choc ; il se fend, puis se brise par plaques */
 un('const HEROS={dome(c,x,y){if(!S.f.k)','const HEROS={dome(c,x,y){const F=S.f,V=window.APRES&&F.p&&F.p.vif;if(gt-S.hurtT>.42)F.dxV=0;const M=V&&F.G&&F.G.find(g=>g.k==="mart");if(V&&V.x!=null&&F.bg==null)F.bg=[gt-hor()+V.x,V.dx||0];if(F.bg&&gt-F.bg[0]<1.5){c.save();c.translate(F.bg[1]-(F.dxV||0),0);C6.PS.brisee(c,gt-F.bg[0]);c.restore();return}F.bg=null;if(M&&(!M.res||M.res==="ok"&&!F.k)&&hor()>M.from-.12&&S.mode==="play"){const u=hor()-M.from+.12;c.save();garde6(c,x,y,u);c.restore();if(!enLecon()&&!M.res){const q=borne((V.rep-.5)/.7);C6.PS.fentes(c,q);C6.PS.fentes(c,q)}return}if(!S.f.k)');
 /* accès du combat au bouclier fendu et à sa casse, déjà dessinés pour le chapitre (17-pousse.js) */
 un('return{D6,touche,DOM,','return{PS:POUSSE(null,null),D6,touche,DOM,');
 /* gagné : c'est le même bouclier qui s'efface */
 un('c.globalAlpha*=v.dome;LB.drawBlock(c,HX,HY,.07,1e3);','c.globalAlpha*=v.dome;if(window.APRES&&p.vif)window.garde6(c,HX,HY,1);else LB.drawBlock(c,HX,HY,.07,1e3);');
 /* le bouclier casse : le jet pousse encore dessus, puis déferle, sans se reprendre de plus loin */
 un('deferle=(V,t,F)=>{if(V.x==null||t<V.x)return null;const e=ez(S01(t,V.x+.05,.14));','deferle=(V,t,F)=>{const AP=window.APRES;if(V.x==null||t<V.x+(AP?.04:0))return null;const e=AP?Math.max(.3,ez(S01(t,V.x,.18))):ez(S01(t,V.x+.05,.14));');
 /* ---- le jet ---- une onde le parcourt et pousse le point de choc : sp, où elle en est (0 la source, 1 le choc) */
 un('*(av?1:1-.75*Math.pow(s,7)),ond=k=>s=>w*k*Math.sin(s*d*.028-t*17)*s;','*(av?1:1-.75*Math.pow(s,7))*(o.sp===undefined?1:(1+.35*(1-s))*(1+(o.sp==null?0:.42*Math.exp(-Math.pow((s-o.sp)/.2,2))))),ond=k=>s=>w*k*Math.sin(s*d*.028-t*17)*s;');
 /* son cœur : d'un seul tenant, de ses mains au choc ; l'onde l'élargit sans jamais le couper */
 un("for(let i=0;i<18;i++){const u=(t*(1.7+.6*H2(i,941))","if(o.sp!==undefined&&av){const n=Math.max(8,Math.ceil(d/16)),K=(q,m)=>{const B=[];for(let i=0;i<=n;i++){const s=i/n,p=R.at(s*(d-w*.1),ond(.13)(s));B.push([p[0],p[1],Math.min(m,Math.max(8,W*q*larg(s)))])}return B};masse(c,K(.4,26),tn,.4);masse(c,K(.24,15),tn,.95)}for(let i=0;i<18;i++){const u=(t*(1.7+.6*H2(i,941))");
 /* sa lumière faiblit quand le terrain est perdu */
 un('const w=fleuveW(L,t)*k*Math.min(1,R.d/60);','const w=fleuveW(L,t)*k*Math.min(1,R.d/60)*(window.APRES&&L.faible!=null?L.faible:1);');
 /* ---- la flamme du Doyen ---- */
 const X0='const planFlamme=P1=>()=>{const J=2.1,V=vif(J+.2),L=V.L,z=V.z,m=z+.14,h=z+.5,b=z+.3,x=560,u=V.u,';
 un(X0,X0.replace('x=560','AP=window.APRES,x=AP?632:560')+'BT=t=>{const q=((J-t)%.31+.31)%.31/.31;return Math.pow(q,3)},');
 un("return{id:'flamme',vif:V,","return{id:'flamme',nuit:AP?t=>.3*S(t,.7,J)*(1-S(t,z+.1,h+.5)):null,vif:V,");
 /* il pousse des deux bras à chaque onde */
 un("X.P={...X.P,hx:X.P.hx+8*q+4*e*Math.sin(t*67)","const pu=AP&&t>J&&t<z&&V.x==null&&V.sp!=null?Math.sin(PI*Math.min(1,V.sp*1.7))*(V.sp<.6?1:0):0,ch=AP?S01(t,.8,1)*(1-S01(t,J-.1,.1)):0;X.P={...X.P,x:X.P.x-5*pu,ro:X.P.ro,hx:X.P.hx-13*pu+2.4*ch*Math.sin(t*57)+8*q+4*e*Math.sin(t*67)");
 un("rot:X.P.rot+.05*q};P1.geoD(t,X)},boss:P1.bossP(),","rot:X.P.rot+.05*q-.07*pu};P1.geoD(t,X)},boss:P1.bossP(),");
 /* il ne déborde plus : rien ne passe par-dessus le Veilleur ni derrière lui, c'est la lecture du tenir. La charge bat au rythme qu'il faudra taper */
 un("if(t>J&&t<z&&V.x==null)debord(c,t,[GF[0]+gl(t),GF[1]],.8*S01(t,J+.26,.1)*Math.pow(1-u(t),1.2),1.15);if(k>0){","if(!AP&&t>J&&t<z&&V.x==null)debord(c,t,[GF[0]+gl(t),GF[1]],.8*S01(t,J+.26,.1)*Math.pow(1-u(t),1.2),1.15);if(AP&&k>0){const g=S(t,.75,J-.1);P1.gorgee(c,l,(.2+.42*g)*(1+.38*BT(t))*(1-S01(t,J,.16)),t);arrache6(c,t,HX+110,l[0]-14,.95*g*(1-S01(t,J-.1,.1)),181)}if(k>0){");
 un('decorP,geoD,bossP})();','decorP,geoD,bossP,gorgee})();');
 un("F0=[lp(GF[0],A[0]-8,v),lp(GF[1],A[1],v)],F=[lp(A[0],F0[0],a),lp(A[1],F0[1],a)],e=1-S01(t,m-.1,.1),d=deferle(V,t,F);jetFeu(c,t*.8,A,d?d.F:F,(46+9*puls(L,t)-10*v+14*(1-S01(t,J+.2,.3)))*e*(d?d.k:1),{libre:a<1||!!d});",
    "F0=[lp(GF[0]+(AP?24+gl(t)+(V.dx||0):0),A[0]-8,v),lp(GF[1],A[1],v)],F=[lp(A[0],F0[0],a),lp(A[1],F0[1],a)],e=1-S01(t,m-.1,.1),d=deferle(V,t,F);if(AP)L.faible=.4+.6*Math.min(1,v*1.5);jetFeu(c,t*.8,A,d?d.F:F,((AP?35+15*(1-v)+16*Math.max(0,1-V.fr/.14):46+9*puls(L,t)-10*v)+14*(1-S01(t,J+.2,.3)))*e*(d?d.k:1),{libre:a<1||!!d,sp:AP&&!d&&a>=1?V.sp:undefined});if(AP&&!d&&a>=1&&V.fr<.3)choc6(c,[F[0]+4,F[1]],V.fr,.5,'lum',3);");
 un("if(t<z+.03&&!d)tient(c,t,[GF[0]+gl(t),GF[1]],F,L,m,.85)}","if(t<z+.03&&!d&&(!AP||L.length))tient(c,t,[GF[0]+gl(t)+(AP?V.dx||0:0),GF[1]],F,L,m,.85)}");
 /* ---- l'ultime du Doyen ---- même jet, plus gros : les mêmes règles */
 un("mil(c,t,X){if(t>J&&t<z&&V.x==null)debord(c,t,[GU[0]+glU(t),GU[1]]","mil(c,t,X){if(!window.APRES&&t>J&&t<z&&V.x==null)debord(c,t,[GU[0]+glU(t),GU[1]]");
 un("gorgee(c,X.G.lant,fl(t),t);lanterneV(c,t,X);","gorgee(c,X.G.lant,fl(t)*(window.APRES&&t>7.9&&t<J?1+.2*Math.pow((((J-t)%.31+.31)%.31)/.31,3):1),t);lanterneV(c,t,X);");
 un("F0=[lp(GU[0],A[0]-10,v),lp(GU[1],A[1],v)],F=[lp(A[0],F0[0],q),lp(A[1],F0[1],q)],GG=[GU[0]+glU(t),GU[1]],","AP=window.APRES,dX=AP?V.dx||0:0,F0=[lp(GU[0]+(AP?84+glU(t)+dX:0),A[0]-10,v),lp(GU[1],A[1],v)],F=[lp(A[0],F0[0],q),lp(A[1],F0[1],q)],GG=[GU[0]+glU(t)+dX,GU[1]],");
 un("w=(88+14*puls(L,t)-26*v+24*(1-S01(t,J+.2,.35)))","w=((AP?62+24*(1-v)+24*Math.max(0,1-V.fr/.14):88+14*puls(L,t)-26*v)+24*(1-S01(t,J+.2,.35)))");
 un("jetFeu(c,t,A,d?d.F:F,w,{libre:q<1||!!d});if(!d)arrache6(c,t,A[0]-20","if(AP)L.faible=.4+.6*Math.min(1,v*1.5);jetFeu(c,t,A,d?d.F:F,w,{libre:q<1||!!d,sp:AP&&!d&&q>=1?V.sp:undefined});if(AP&&!d&&q>=1&&V.fr<.3)choc6(c,[F[0]+4,F[1]],V.fr,.44,'lum',3);if(!d)arrache6(c,t,A[0]-20");
 un('function vies(){','window.__vies=()=>vies();function vies(){');
 un("if(e>0&&e<.4)choc6(c,GG,e,1.15,'lum',2)}","if(e>0&&e<.4)choc6(c,AP?[F[0]+20,F[1]]:GG,e,AP?.7:1.15,'lum',2)}");
 un("if(t<z+.03&&!d)tient(c,t,GG,F,L,m,1.05);","if(t<z+.03&&!d&&(!AP||L.length))tient(c,t,GG,F,L,m,1.05);");
 /* ---- la leçon ---- la phrase d'aujourd'hui d'abord ; quand son seul appui, ou son appui maintenu, vient d'échouer sous ses yeux, elle dit pourquoi. TEXTES PROPOSÉS, à valider par Kevin */
 un("LB.consigne('hammer');LB.leconBouton(att)}","LB.consigne(window.APRES&&F.mart&&F.mart.echec?'hammer'+(1+F.mart.echec):'hammer');LB.leconBouton(att)}");
 un("LB.consigneMot=(C,m)=>","{const f=()=>LB._('*Again!* One press is not enough.','*Encore !* Un seul appui ne suffit pas.'),g=()=>LB._('*Let go*, then press again and again.','*Relâche*, puis appuie encore et encore.');LB.CONSIGNE.push({id:'hammer2',pc:f,tel:f,pad:f},{id:'hammer3',pc:g,tel:g,pad:g})}\nLB.consigneMot=(C,m)=>");
 /* le bouton s'enfonce au battement du sort, au lieu de scintiller */
 un('</head>','<style>html.apres .controls>.ward.hint{animation:martele .31s cubic-bezier(.3,0,.3,1) infinite}@keyframes martele{0%,100%{scale:1}45%{scale:.86}}</style></head>');
};
