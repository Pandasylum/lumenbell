/* ================= Un seul homme, du Doyen au Monstre =================
   Ses blessures de la phase I restent sur le Roi, dès sa naissance (règle des blessures : celles d'une phase restent aux suivantes).
   - visage : le front, l'arcade et la joue du Doyen, au même endroit (VH.marques) ; la nuit les a recousues, la première rage les rouvre ;
   - bras proche : le bandage dépasse de l'avant-bras de fer ;
   - épaulière proche : la lame du bas a été forgée sur une plaie, une moitié manque et la bure du Doyen en sort ;
   - cape : déchirée derrière cette épaule, là où la robe l'était.
   Chargé après blessures.js. Branché dans vharos.js et monstre.js par memoire6.py, sans toucher aux sources des boss. */
{const {T,poly,ligne,piece,galon,rn,lp}=K6,
/* bande le long d'un tracé, qui s'amincit aux deux bouts ; k largeur, d décalage */
fus=(c,L,w,k,d,col)=>{const n=L.length-1,A=[],Z=[];L.forEach((p,i)=>{const a=L[Math.max(0,i-1)],b=L[Math.min(n,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,z=w*k*Math.sin(Math.PI*(.1+.82*i/n));A.push([p[0]-(b[1]-a[1])/l*z+d,p[1]+(b[0]-a[0])/l*z]);Z.unshift([p[0]+(b[1]-a[1])/l*z+d,p[1]-(b[0]-a[0])/l*z])});poly(c,A.concat(Z),col)},
/* les coupures du Doyen, au même endroit que VH.marques : [tracé, largeur] */
PL=[[[[-3,-58],[-5,-53],[-6,-49],[-9,-45]],1.35],[[[-8,-45],[-5.6,-43.2],[-3,-40]],1],[[[-14.6,-26.6],[-12,-24.9],[-10.9,-22.4],[-8.6,-21],[-7,-17.4]],1.05]];
BL.memoire={
 /* bl 0 : refermées sur la nuit, la chair encore rouge autour ; 1 et plus : rouvertes, elle luit au fond */
 visage(c,t,st,bl){const v=st>1?-.12:0,bat=.5+.5*Math.sin(t*2.4);
  c.fillStyle='rgba(44,16,54,.3)';c.beginPath();c.ellipse(-9,-29,7.4,2.6,-.1,0,Math.PI*2);c.fill();
  for(const [L,w] of PL){const W=w*(bl?1.25:1);fus(c,L,W,2.2,.2,'rgba(92,26,48,.34)');fus(c,L,W,1.5,.6,T('peau',.9+v,.75));fus(c,L,W,1.2,0,'#3a1322');fus(c,L,W,.82,-.1,'#7d2c40');fus(c,L,W,.5,.25,T('ombre',.06));if(bl)fus(c,L,W,.36,.3,T('lum',.42+.16*bat))}},
 /* entre le poing et l'avant-bras de fer : deux tours de lin salis, et le bout qui pend. k : 0 armure close, 1 ouverte (il s'est défait) */
 bandage(c,E,H,a,t,k){c.save();c.translate(H[0],H[1]);c.rotate(a);const s=1.15+.25*k;for(const [x,g,v] of [[4.6,9.4,.44],[.4,10.2,.52]]){piece(c,`M${x-3} ${-g*s}Q${x+1.6} 0 ${x-1} ${g*s}L${x+4} ${g*s*.94}Q${x+6.6} 0 ${x+2.6} ${-g*s*.95}Z`,v-.12*k,{r:'lin',w:1.3,n:3,t:.4,e:.8});ligne(c,[[x,-g*s*.7],[x+3.4,0],[x+1.4,g*s*.7]],T('lin',v-.26,.8),.9)}c.restore();
  const b=[-Math.sin(a),Math.cos(a)],d=b[1]/Math.sqrt(b[1]*b[1]+.05)/* le bout pend toujours du bas du poignet, sans sauter quand le bras se retourne */;ET.lambeau(c,H[0]+Math.cos(a)*3+b[0]*d*8*s,H[1]+Math.sin(a)*3+b[1]*d*8*s,25+13*k,6.4,.1+.1*Math.sin(t*1.7),t,{r:'lin',v:.5-.14*k,s:11,feu:k?1:0})},
 /* la lame du bas, côté dos, a cédé : tranche visible, et la bure prise dessous */
 lame(c,v){ET.lambeau(c,14,27,46,19,-.2,0,{s:9,v:.46});ET.lambeau(c,3,32,27,11,.08,0,{s:4,v:.38});
  const B=[[2,24],[-1,30],[4,34],[0,39],[3,46]],w=25,y=30;piece(c,`M${-w} ${y-14}Q-12 ${y-8} 2 24L-1 30L4 34L0 39L3 46L0 ${y+18}L${-w*.6} ${y+9}L${-w-1} ${y+1}Z`,v-.16,{t:.6,w:2.6});galon(c,[[-w+1,y-4],[-12,y+1],[-1,y+3.4]],1.5,.42);
  for(let i=0;i<B.length-1;i++){const A=B[i],Z=B[i+1];poly(c,[A,Z,[Z[0]+3,Z[1]+1.4],[A[0]+3,A[1]+1.4]],T('acier',i%2?.16:.4));ligne(c,[A,Z],T('acier',.82,.8),.9)}},
 /* cape : ce qui manque au bord du dehors, langue x, à la hauteur u */
 mord(x,u,W){const d=(a,m,b,k)=>u<=a||u>=b?0:W*k*(u<m?Math.pow((u-a)/(m-a),1.6):Math.pow((b-u)/(b-m),.7));return x===40?Math.max(d(.3,.5,.74,1.5),d(.12,.24,.33,.5)):x===24?d(.46,.62,.8,1.15):0}};
}
