/* ================= L'Ancien : le contre et la mort, d'un seul mouvement =================
   Sa cloche appelle la mer, et la mer le reprend. Notre esprit frappe la cloche qui lui sert de tête, d'un grand coup de crosse : elle sonne, la salle entière vibre, les chutes d'eau s'arrêtent. Derrière lui se lève la plus grande des vagues, la sienne, jusqu'à la voûte.
   Il la voit venir. Elle le recouvre et s'abat. Le palier a cédé sous lui : il coule debout, sa lampe allumée ; sa cloche passe la dernière et sonne une fois sous la surface. L'eau devient lisse.
   u : secondes depuis le départ du contre ; la crosse touche la cloche à DC, comme avant. */
const C6B=(()=>{const M=LB.matiere,PI=Math.PI;
const I={touche:DC,leve:1.42,haute:2.4,ferme:2.92,cede:3.06,glas:4.56,lisse:5.1,part:5.0,fin:6.4},r=t=>t-DC;
const TF={cede:r(I.cede),part:r(I.part),fin:r(I.fin),lueur:9},RX=262,RY=25,CX=-26;/* le puits : demi-largeur, demi-hauteur, centre depuis lui */
/* ---- notre esprit ---- la crosse ramenée loin derrière, balancée comme on sonne une cloche ; elle rebondit, puis il recule devant la mer */
const E={K:2.55,sol:ZE,L:74,cour:0,ne:[0,.42],part:[4.6,5.2],arme:{ne:[.2,.5],fn:c=>{}},
 cles:[[0,22,-104,-1.4,0,.3,1,250],[.34,-10,-92,-2.0,-.12,.7,2,236],[.7,-34,-76,-3.3,-.28,1.2,2.6,214],[.86,-26,-66,-4.1,-.24,1.4,2.4,216],[1.02,34,-70,-6.0,.04,2.2,2,240],[DC,66,-98,-6.62,.32,2.6,-6,262,1],
  /* la cloche rend le coup */[1.34,52,-104,-7.0,.08,1.8,2.4,256],[1.6,36,-106,-7.42,-.1,1.2,2.6,244],[2.4,30,-106,-7.6,-.1,.9,2,236],/* le souffle de la vague */[I.ferme+.1,20,-100,-7.7,-.24,2.4,6,226],[3.6,28,-104,-7.65,-.04,.8,1.6,226],[9,26,-104,-7.68,0,.3,1,226]],
 pas:{ar:[204,[.4,.62,158,7],[.86,DC-.04,186,12],[1.5,1.7,168,6]],av:[304,[.8,DC-.02,340,18],[1.62,1.84,300,8],[2.7,2.88,280,6]],
  plie:[[0,1],[.7,10],[.86,12],[DC,3],[1.34,5],[2.4,3],[I.ferme+.1,9],[3.6,2]],deux:[[0,0],[.3,1],[1.4,1],[1.7,0]],recul:[[0,0],[9,0]]}};
/* ---- l'Ancien ---- */
const agonie=MOULE.piste([[-.01,{}],
 /* la tête part sous le coup, tout son corps sonne */[.07,{lean:.2,ps:.12,te:.62,bb:16,gl:1,bat:1,vi:1,ete:0,ouv:.5,lit:1,fl:1,vrai:.2},'out'],[.26,{lean:-.08,te:-.42,bb:30,gl:-1,bat:-1,vi:1}],[.5,{lean:.08,te:.34,bb:20,gl:.8,bat:.8,vi:.8,ouv:.8,vrai:.4}],[.74,{te:-.2,gl:-.5,bat:-.5,lean:0,vi:.5}],
 /* il se tourne vers ce qui se lève derrière lui */[r(2.16),{lean:.14,ps:.24,te:.44,bb:14,arm:-1.5,clap:-4.5,gl:.2,bat:.1,vi:.2,ouv:1,vrai:.6}],[r(I.haute),{lean:.18,ps:.26,te:.5,bb:20,vi:.3}],
 /* elle tombe sur lui */[r(I.ferme)-.06,{lean:.12,te:.34,bb:34,vi:.8,gl:0,bat:0}],[r(I.ferme)+.08,{lean:-.2,ps:-.1,te:-.3,bb:56,arm:-1.95,clap:-4.12,vi:1,vrai:.9},'in'],[99,{}]]);
/* ---- l'eau ---- celle du Chapitre II : la coulée (jet), la gerbe (jaillit), la masse */
const MER=['#052029','#0c4350','#1d6e76','#46a399','#9adccb','#effdf5'],DALLE=['#16262f','#2f4953','#587780','#8fb0b0','#c8dcd6','#f4fbf4'],TON={n:'pierre',dalle:DALLE,voute:'190,232,226'};
let T0=0,FO=null,TE=null;
/* le calme revient : 1 l'eau bout, 0 elle est lisse */const houle=u=>Math.max(.0,1-sm(w(u,I.glas+.1,I.lisse+.5)));
const CR={RX,RY,fond:['#04202a','#0b4854','#2a8c8e'],quartiers:['#0a3a46','#0f4a56','#08303c'],tranche:'#213c46',arete:'rgba(214,248,240,.65)',ombre:'4,18,26',
 dedans(c,x,y,X_,Y_){/* l'eau remplit le puits : des bandes de lumière qui filent, puis un miroir */const u=T0,k=houle(u),g=c.createLinearGradient(0,y-Y_,0,y+Y_);g.addColorStop(0,'#0a3d49');g.addColorStop(.5,'#17707a');g.addColorStop(1,'#3fa39c');c.globalAlpha=.94;c.fillStyle=g;c.fillRect(x-X_*1.3,y-Y_*1.3,X_*2.6,Y_*2.6);
  for(let i=0;i<22;i++){const z=HZ(i,451),yy=y-Y_*.9+Y_*1.8*z,l=(30+90*HZ(i,452))*(.5+.6*z),xx=x+(((HZ(i,453)+u*.05*(i%2?1:-1))%1+1)%1-.5)*X_*1.9,o=1.2+2.6*z*(.4+.6*k);c.globalAlpha=.25+.4*z;c.fillStyle=i%3?'#9adccb':'#effdf5';c.beginPath();c.moveTo(xx-l,yy+k*3*Math.sin(u*4+i));c.quadraticCurveTo(xx,yy-o-k*4*Math.sin(u*5+i*2),xx+l,yy+k*2*Math.sin(u*3+i));c.quadraticCurveTo(xx,yy+o*.3,xx-l,yy);c.fill()}
  /* sa cloche a sonné : ses ronds s'élargissent dans le puits */for(const t0 of [0,.26,.56]){const v=(u-I.glas-t0)/1.3;if(v<=0||v>=1)continue;c.globalAlpha=.9*(1-v)*(1-v);c.strokeStyle='#effdf5';c.lineWidth=3.4*(1-v)+.6;c.beginPath();c.ellipse(x+30,y+1,16+X_*1.05*Math.sqrt(v),3+Y_*1.05*Math.sqrt(v),0,0,7);c.stroke()}c.globalAlpha=1}};
/* ---- la vague ---- sa lame de fond (celle de ses sorts), à la taille de la salle : elle se lève derrière lui, le recouvre, s'abat devant et meurt aux pieds de notre esprit */
const VAGUE=u=>{const a=sm(w(u,I.leve,I.haute)),b=w(u,I.haute,I.ferme),d=w(u,I.ferme,I.ferme+.62);return{x:lp(470,205,a)-190*Math.pow(b,1.5)-300*(1-Math.pow(1-d,1.6)),h:lp(40,440,a)+34*b-360*Math.pow(d,.8),al:sm(w(u,I.leve,I.leve+.2))*(1-sm(w(d,.62,1)))}};
const vague=(c,X,u)=>{if(u<I.leve||u>I.ferme+.62)return;const V=VAGUE(u);c.save();c.beginPath();c.rect(-300,-160,1700,ZG+176);c.clip();M.vague(c,X+V.x,ZG+12,V.h,V.al,u,'mer');c.restore()};
/* l'eau soulevée par un choc : masses qui s'ouvrent, écume, gouttes */const gerbe=(c,x,y,v,l,h,sd)=>{if(v<0||v>1.5)return;const q=v/1.5,al=1-sm(w(q,.55,1));F6.ton('eau',()=>{const A=[],B=[],G=[];for(let i=0;i<54;i++){const z=HZ(i,sd)*2-1,vx=z*l*1.5,vy=-h*3.4*(.35+.65*HZ(i,sd+1))*(1-.55*z*z),X=x+vx*(1-Math.exp(-v*1.8)),Y=Math.min(ZG+14,y+vy*v+h*3.3*v*v),s=(12+24*HZ(i,sd+2))*(.5+1.1*Math.min(1,v*2))*(1-.6*q);A.push([X,Y,s]);if(i%2)B.push([X-s*.2,Y-s*.45,s*.5])}F6.masse(c,A,'feu',.44,.8*al);F6.masse(c,B,'feu',.9,.85*al);for(let i=0;i<90;i++){const an=-PI/2+(HZ(i,sd+4)-.5)*2.5,s=h*(1.4+2.6*HZ(i,sd+5)),X=x+(HZ(i,sd+6)-.5)*l+Math.cos(an)*s*v,Y=y+Math.sin(an)*s*v+h*3*v*v;if(Y<ZG+18)G.push([X,Y,(1.6+3*HZ(i,sd+7))*(1-q),i+v*4])}F6.grainsM(c,'feu',G,.92,.95*al)})};
/* ---- la cloche ---- des ronds de son, dorés, qui traversent toute la salle */
const ronds=(c,p,u)=>{if(!p)return;for(const [t0,k] of [[0,1],[.15,.7],[.34,.8],[.6,.5]]){const v=(u-DC-t0)/.95;if(v<=0||v>=1)continue;const R=60+720*(1-Math.pow(1-v,1.8)),a=k*(1-v)*(1-v);c.save();c.globalCompositeOperation='screen';for(const [l,q,b] of [[26,'255,176,80',.2],[9,'255,214,130',.42],[2.6,'255,252,232',.95]]){c.strokeStyle=`rgba(${q},${a*b})`;c.lineWidth=l*(1-.5*v);c.beginPath();c.arc(p[0],p[1],R,0,7);c.stroke()}c.restore()}};
/* ---- autour ---- */
const voir=(q,R)=>{const J=R&&R.I||q&&q.R&&q.R.I;if(J){FO=ecr(q,J.foyer);TE=ecr(q,J.tete)}};
const avant=(c,cs,q)=>{const u=T0=cs+DC,X=q.gx,b=u-I.ferme;ronds(c,TE,u);if(b<=0)vague(c,X,u);if(b>0){SA[SALLE].blessure(c,X-30,ZG+6,b,210,23,IMPACT[SALLE].G);MOULE.cratere(c,X+CX,b,0,CR)}
 for(const [t,p,k] of [[DC,TE||[X,150],1.3],[I.ferme,[X,ZG-120],1.1],[I.glas,[X+20,ZG-10],.7]]){const v=u-t;if(v>0&&v<1.6)VI.choc(c,p,v*k+.14,1)}};
const apres=(c,cs,R,q,a)=>{const u=T0=cs+DC,X=q.gx,G=ZG,b=u-I.ferme;if(u<I.cede)voir(q,R);
 /* le coup : la rouille saute de la cloche, la voûte lâche sa poussière */if(TE){const v=u-DC;if(v>0&&v<1.6)M.eclats(c,TE[0]-30,TE[1],v,26,640,57,{n:'rouille',an:-2.2,ouv:2.6,sol:G+4,s:1.5,vie:1.5});if(v>0)for(let i=0;i<60;i++){const z=(v-.12-.9*HZ(i,31))/(.8+.2*HZ(i,33));if(z>0&&z<1){c.fillStyle=`rgba(190,232,226,${.7*(1-z*z)})`;c.fillRect(-60+1100*HZ(i,32),-20+470*z*z,1.6+2*HZ(i,34),4+10*z)}}}
 if(b>0){vague(c,X,u);gerbe(c,X-20,G,b,300,230,51);gerbe(c,X-190,G+6,b-.16,170,110,53);MOULE.poids(c,X-20,b,.85,TON);MOULE.cratere(c,X+CX,b,1,CR)}
 /* l'eau bouillonne à sa ceinture tant qu'il descend */const h=sm(w(u,I.ferme+.1,I.ferme+.4))*(1-sm(w(u,I.glas-.25,I.glas+.2)));if(h>.02){const L=[],K=[],e=lp(170,60,w(u,I.cede,I.glas));for(let i=0;i<30;i++){const z=(i+.5)/30*2-1,x=X+CX+16+z*e+6*Math.sin(u*5+i),y=G+15+4*Math.sin(u*6+i*1.7)-4*z*z,s=(8+10*HZ(i,461))*h;L.push([x,y,s]);if(i%2)K.push([x-2,y-s*.55,s*.5])}F6.ton('eau',()=>{F6.masse(c,L,'feu',.5,.9);F6.masse(c,K,'feu',.92,.95)})}
 /* une dernière gerbe quand la cloche passe */gerbe(c,X+8,G+10,u-I.glas+.04,70,60,71);
 {const g=u-I.glas,k=g>0?Math.exp(-g*1.5)*sm(w(g,0,.08)):0;if(k>.01){c.save();c.globalCompositeOperation='screen';c.translate(X+4,G+12);c.scale(1,.3);LB.da.glow(c,0,0,250,'130,236,226',.75*k);LB.da.glow(c,0,0,90,'255,240,190',.8*k);c.restore()}}
 F6.ton('eau',()=>CHU.vers(c,cs,C1.lan(),{t0:TF.part-.1,x:X-10,w:150,h:20,n:200,v:.8}))};
const contre=(c,u,q)=>{if(u<DC)voir(q);if(u<0||u>E.part[1]+.1)return;ESP.corps(c,u,E);for(const [x,t,l,s] of [[340,DC-.03,210,51],[168,1.7,130,52],[280,2.88,120,53]])MOULE.botte(c,x,u-t,l,s)};
/* sa fin : il coule debout, par paliers, comme une coque qui se remplit ; sa cloche passe la dernière */
const chute=(c,O,u,h,o)=>{const D=I.glas-I.cede+.12,H=-O.B[1]+30,e=EGT,z=w(u,0,D),y=H*(.05*sm(w(z,0,.12))+.27*sm(w(z,.12,.46))+.2*sm(w(z,.44,.7))+.48*Math.pow(w(z,.66,1),1.25)),ro=.06*Math.sin(u*2.4)*(1-z*.5)-.05*z;
 c.save();c.beginPath();c.rect(-3000,-3000,6000,3000+4);c.ellipse(CX/e,8/e,RX*.98/e,RY*.72/e,0,0,PI);c.clip();c.translate(0,y);c.rotate(ro);OM.pose(c,O);c.restore();return u>=D};
return MOULE({I,E,TF,DL:3,EC:{fin:5.1},agonie,chute,apres,avant,contre,nuit:u=>.5*(1-sm(w(u,I.ferme,I.ferme+.5))),
 chocs:[[DC,15],[DC+.34,6],[I.haute-.2,3],[I.ferme,21],[I.ferme+.3,7],[I.glas,5]],
 eclats:()=>[[DC,TE||FO,2.6,-.6,30]],
 cam:[[0,{z:1,x:560,y:300}],[.86,{z:1.02,x:460,y:260}],[DC,{z:1.09,x:600,y:180},'vif'],[1.5,{z:1.03,x:620,y:160}],[I.haute,{z:1,x:640,y:160}],[I.ferme,{z:1.06,x:640,y:380},'in'],[3.6,{z:1.03,x:640,y:340}],[I.glas,{z:1.13,x:650,y:420}],[5.4,{z:1.08,x:640,y:420}],[6.2,{z:1}],[99,{}]],
 noms:[[0,I.touche,'Il prend son élan'],[I.touche,I.leve+.1,'Il sonne sa cloche'],[I.leve+.1,I.haute+.1,'La mer répond'],[I.haute+.1,I.ferme+.3,'Elle le recouvre'],[I.ferme+.3,I.glas-.05,'Il coule, debout'],[I.glas-.05,I.part,'Sa cloche sonne sous la surface'],[I.part,I.fin,'L’eau devient lisse']]})})();
