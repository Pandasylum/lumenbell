/* ================= G4 : le Scribe de Givre pendant ses combos =================
   Vrai corps du Chapitre IV (GE3.dessine). Un copiste : la main précède le corps, l'épaule suit, la tête en dernier ; il écrit en l'air, puis lâche ce qu'il a écrit.
   Champs : ceux de c4 (geants.js : x, y sa main, qa sa plume, sl la tête tombe, l penché, q tassé, n la tête), et dX, dY le géant avancé ; ar il arme ; ouv son corps fendu, ete l'encre éteinte ; vi il tremble ; pl sa plume en main (0 : elle est partie). */
const G4=(()=>{const base={combo:1,x:600,y:326,qa:-1.9,sl:.16,l:0,q:0,n:0,dX:0,dY:0,ar:0,emb:0,ouv:0,ete:0,vi:0,pl:1};
/* la fente : son corps est un livre. Les feuillets de sa bure s'écartent, tranche après tranche, jusqu'au noir où l'encre tourne */
const H0=[774,226],H1=[754,440],COE=[768,332],bord=(d,e,op)=>{const L=[];for(let i=0;i<=16;i++){const u=i/16,b=Math.pow(Math.sin(Math.PI*u),.72),h=(HZ(i,40+(d>0?1:0))-.5);L.push([lp(H0[0],H1[0],u)+8*Math.sin(u*3.1)+d*op*b*(46-e*4.6)+h*(7-e*.6)*op,lp(H0[1],H1[1],u)+e*2.2*(1-2*u)])}return L},
 forme=(c,op,e)=>{const A=bord(-1,e,op),B=bord(1,e,op).reverse();c.beginPath();A.concat(B).forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath()};
const fend=(c,op,ete,t)=>{const T=BOSS.ch4.A4.K4.T;c.save();
 /* la bure repoussée fait deux bourrelets, clairs du côté de la lumière */for(const d of [-1,1]){const L=bord(d,0,op),M=L.map((p,i)=>[p[0]+d*(4+11*op*Math.sin(Math.PI*i/16)),p[1]]);c.beginPath();L.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));M.reverse().forEach(p=>c.lineTo(...p));c.closePath();c.fillStyle=T('gel',d<0?.72:.3);c.fill()}
 for(let e=0;e<7;e++){forme(c,op,e);c.fillStyle=e===6?'#040a1e':e%2?T('papier',.34+.05*(6-e)):T('papier',.94-.09*e);c.fill();if(e<6&&!(e%2)){const L=bord(-1,e,op);c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=.9;c.beginPath();L.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke()}}
 forme(c,op,6);c.clip();/* au fond, l'encre tourne sur elle-même, avec les lettres qu'elle a bues */const k=1-ete;for(let i=0;i<7;i++){const a=i*.9+t*(1.6-.1*i),r=(44-i*5.4);LB.fx.virgule(c,COE[0],COE[1],r*.5*op+3,r*1.7,a,a+2.5,9-i,T('encre',.24+.1*i*(.35+.65*k)))}
 for(let i=0;i<12;i++){const v=(t*.32+HZ(i,51))%1,a=i*2.4+v*7,r=1-v;c.globalAlpha=Math.sin(Math.PI*v)*(.25+.75*k);BOSS.ch4.A4.glyph(c,COE[0]+Math.cos(a)*24*r*op,COE[1]+Math.sin(a)*78*r,6.5*(.5+.6*r),a*.4,'#e8f8f2',i,1)}c.globalAlpha=1;
 if(k>.02)LB.da.glow(c,COE[0],COE[1],46,'190,236,255',.9*k*op);c.restore();
 /* des feuillets restés accrochés aux bords, qui battent */if(op>.25)for(let i=0;i<6;i++){const d=i%2?1:-1,L=bord(d,1,op)[3+i*2],a=.35*Math.sin(t*5+i*2)+d*.5,z=(10+7*HZ(i,53))*op;c.save();c.translate(L[0],L[1]);c.rotate(a);c.fillStyle=T('papier',d<0?.98:.62);c.beginPath();c.moveTo(0,-z*.7);c.lineTo(d*z*1.5,-z*.95);c.lineTo(d*z*1.2,z*.3);c.lineTo(d*z*1.55,z*.8);c.lineTo(0,z*.6);c.closePath();c.fill();c.fillStyle=T('papier',.3);c.fillRect(d<0?-z*1.1:z*.25,-z*.35,z*.8,1.2);c.fillRect(d<0?-z*1.1:z*.25,z*.05,z*.6,1.2);c.restore()}};
function dessine(g,P,t){const B=BOSS.ch4,o=sm(P.ouv),vi=P.vi*Math.sin(t*88),K=(x,y)=>{const u=448-y,q=P.q;return[x-730-P.l*0+P.l*u,y-448+q*u]};
 B.S5.fend=o>.02?c=>fend(c,o,P.ete,t):null;g.save();g.translate(-730,-448);B.GE3.dessine(g,t,{...P,l:P.l+.004*vi,x:P.x+1.5*vi},{quill:P.pl>.5});g.restore();B.S5.fend=null;
 const m=[P.x-726,P.y-462],C=K(...COE),L=P.pl>.5?104:0,det=[[m[0],m[1],64,'150,210,245',.34+.66*P.ar,1]];if(o>.02)for(const [x,y,z] of [[771,276,44],[768,332,56],[761,392,42]])det.push([...K(x,y),z*o,'170,220,250',o*(1-.8*P.ete),1]);
 return{det,pointe:[m[0]-4,m[1]+17],coeur:[8,-262],plume:[m[0]-8+Math.cos(P.qa)*L,m[1]+17+Math.sin(P.qa)*L],tete:K(676,232),foyer:C,main:[m[0],m[1]+14]}}
/* il se renverse, la plume lui échappe presque, sa bure se fend de haut en bas */
const large={x:566,y:262,qa:-2.6,l:.15,q:-.02,n:.2,sl:-.3};
const ouvre=op=>[[op-.45,{...base,ar:.5,l:-.09,q:.03,n:-.14,sl:.5}],[op-.12,{...large,l:.1,ouv:.3,vi:1},'vif'],[op,{...large,ouv:1}],[op+.35,{l:.13,y:268,vi:.25}],[op+.8,{l:.145,y:258}],[op+2,{l:.135,y:264}]];
const perce=pt=>[[pt+.06,{...base,...large,ouv:1,vi:.25}],[pt+.17,{l:.22,n:.34,y:240,x:572,ete:1,vi:1},'out'],/* puis tout le poids retombe sur le devant */[pt+.62,{x:596,y:372,qa:.6,l:-.1,q:.05,n:-.2,sl:.9,vi:0},'in'],[pt+1,{y:380,q:.06,sl:1}],[pt+4,{y:382,q:.062,sl:1}]];
const ferme=t=>[[t,{ouv:.4}],[t+.35,{...base,sl:.5,l:-.04},'in'],[t+.8,{...base}]];
return{dessine,base,large,ouvre,perce,ferme,ton:'encre',encaisse:t=>[[t+.09,{l:.15,n:.36,sl:-.2,y:300,vi:1,dX:16},'out'],[t+.45,{l:-.03,n:-.05,sl:.5,y:334,vi:0,dX:11}]],point:q=>ecr(q,q.R.I.foyer),
 ouvert(c,s,q){const P=GS.P,k=sm(w(P.ouv,.3,1))*(1-P.ete);if(k<=.02)return;const p=ecr(q,q.R.I.foyer),b=.5+.5*Math.sin(s*5.5);c.save();c.globalCompositeOperation='screen';LB.da.glow(c,p[0],p[1],120,'120,180,240',(.1+.14*b)*k);LB.da.glow(c,p[0],p[1],28+7*b,'240,250,255',(.35+.35*b)*k);c.restore()}}})();
