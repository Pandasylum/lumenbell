/* ================= Les cinq autres : une image clé par salle =================
   L'instant du coup, celui où la mort commence. Le géant, la salle, les morceaux et la matière sont ceux du jeu ; seuls la pose de notre esprit et l'instant sont neufs. Images fixes : l'animation vient après l'accord de Kevin, sur le modèle du Dragon. */
const C6B=(()=>{const M=LB.matiere,PI=Math.PI,U=1.6,G=ZG;let FO=[760,280];
const arme=n=>({arme:{ne:[.2,.5],fn:c=>ESP.ARMES[n](c)}});
const pou=(c,x,l,h,s,o)=>M.poussiere(c,x,G+5,.42,l,h,s,{dur:1.2,dense:1,n:['brune','pierre','mousse','pierre','suie'][SALLE],...o});
const sol=(c,x,n)=>{for(let i=0;i<n;i++)SA[SALLE].frappe(c,[x+(i-(n-1)/2)*150,G+24],.2+.04*i,1)};
const contact=(c,p,k,an)=>{ESP.eclat(c,p,.05,k,an,7);ESP.traits(c,p,.2,34,820,29,an,2.6,['#ffd27a','#fffdf0'])};
/* un filet de matière, large au départ, qui file de A à B en passant par H */
const filet=(A,H,B,n,w0,w1,s)=>Array.from({length:n},(_,i)=>{const z=i/(n-1),m=1-z;return[m*m*A[0]+2*m*z*H[0]+z*z*B[0]+(HZ(i,s)-.5)*w0*.7,m*m*A[1]+2*m*z*H[1]+z*z*B[1]+(HZ(i,s+1)-.5)*w0*.5,lp(w0,w1,z)*(.6+.6*HZ(i,s+2))]});
const FI=[
 /* I, le Colosse : la crosse à deux mains sur son crâne ; il plie, les poings sur les dalles comme les piles d'un pont, et son feu part à la voûte */
 {ca:1.3,over:{X:4,b:-.16,a:-.2,te:.3,ja:24,kf:1,kn:1,hl:1,emb:.62,feu:.35,foy:1,tr:0,ho:1,lib:0,yeux:1},p:[72,-92,-.52,.32,2.4,-6],x:404,ar:300,av:470,
  der(c,X,a){const g=[X+110,G-230];M.souffle(c,v=>[g[0]+70*v+16*Math.sin(v*7),g[1]-420*v],v=>46+70*Math.pow(v,.7),0,1,a,'feu',{nl:14})},
  dev(c,X,a){sol(c,X-70,3);for(const d of [-1,1])pou(c,X-40+d*250,240,40,8+d,{vx:d*90,dense:0});M.eclats(c,X-60,G-10,.3,34,900,43,{n:'brune',an:-PI/2,ouv:2.6,sol:G+4,s:1.8,vie:1.6});M.eclats(c,FO[0],FO[1],.24,20,700,51,{n:'rouille',an:-1.2,ouv:2.6,s:1.5,vie:1.4})},pt:()=>null},
 /* II, l'Ancien : la hache ouvre la mer en deux et lui avec ; sa cloche tombe */
 {ca:.5,over:{},br:.34,...arme('hache'),p:[66,-56,.06,.42,2.5,-7],x:372,ar:262,av:436,
  der(c,X,a){F6.ton('eau',()=>{for(const [x0,d,h] of [[X-150,-1,330],[X+190,1,400]]){const L=[],E_=[];for(let i=0;i<120;i++){const z=HZ(i,61),e=HZ(i,62),x=x0+d*(20+120*z+90*z*z*e)+30*(e-.5),y=G+4-h*Math.pow(z,.75)*(.35+.65*e),r=(34-16*z)*(.7+.6*HZ(i,63));L.push([x,y,r]);if(i%3===0)E_.push([x-d*8,y-r*.6,r*.42])}F6.masse(c,L,'feu',.34,.96);F6.masse(c,E_,'feu',.8,.9)}})},
  dev(c,X,a){F6.ton('eau',()=>{const P=[];for(let i=0;i<150;i++){const an=-PI/2+(HZ(i,71)-.5)*2.8,s=90+330*HZ(i,72);P.push([X-20+Math.cos(an)*s,G-60+Math.sin(an)*s*.95,2+4*HZ(i,73),i])}F6.grainsM(c,'feu',P,.88,.95)});sol(c,X-30,2);M.eclats(c,X-20,G-190,.24,26,760,57,{n:'rouille',an:-PI/2,ouv:3.4,sol:G+4,s:1.8,vie:1.6})},
  /* le fer est dans l'eau : elle bouillonne devant lui */main(c){const X=GX[1]-30;F6.ton('eau',()=>{const L=[],E_=[];for(let i=0;i<70;i++){const z=HZ(i,64)*2-1,e=HZ(i,65),x=X+z*150,h=96*Math.pow(1-Math.abs(z),.8),y=G+12-h*e,r=(26-9*e)*(.6+.6*HZ(i,66));L.push([x,y,r]);if(i%2)E_.push([x-4,y-r*.5,r*.42])}F6.masse(c,L,'feu',.4,.95);F6.masse(c,E_,'feu',.84,.95)})},pt:X=>null},
 /* III, le Cerf : la faux passe d'un seul tour ; la ramure se détache et prend racine */
 {ca:1.36,over:{},br:.29,...arme('faux'),p:[70,-88,-.42,.34,2.6,-5],x:352,ar:270,av:452,
  der(c,X,a){},
  dev(c,X,a){/* la coupe : le bois éclaté des deux moitiés, ses fibres arrachées, et les racines qui les tiennent encore */const [fx,fy]=FO;for(const d of [-1,1])for(let i=0;i<9;i++){const z=(i+.5)/9*2-1,x0=fx+d*(100-34*z*z),y0=fy-26+z*50,l=(14+52*HZ(i,701+d))*(1.15-.6*z*z),L=[];for(let j=0;j<=8;j++){const v=j/8;L.push([x0+d*16*(1-z*z)-d*(l+16*(1-z*z))*v,y0+10*Math.sin(v*4+i)*v+(HZ(i,703+d)-.4)*34*v*v])}M.ronce(c,L,6.5+5*HZ(i,705+d),{w1:.6,seed:i+20*d+30,nu:1,nu2:1,ep:0,t:0})}
   for(let i=0;i<3;i++){const L=[];for(let j=0;j<=16;j++){const v=j/16;L.push([fx+110-220*v,fy-58+30*i+(16+12*HZ(i,707))*Math.sin(v*6.3+i*2)+14*Math.sin(Math.PI*v)])}M.ronce(c,L,4.2,{w1:3,seed:50+i,nu:1,nu2:1,ep:0,t:0})}
   for(let i=0;i<150;i++){const z=HZ(i,81),an=2.5+4.1*z,r=(300+110*HZ(i,82)),x=X-90+Math.cos(an)*r*1.05,y=G-215+Math.sin(an)*r*.5;if(y>G)continue;c.save();c.globalAlpha=.35+.65*z;A3.leaf(c,x,y,11+13*HZ(i,83),an+1.6+HZ(i,84),(i%3?A3.LEAFV:A3.LEAF)[i%A3.LEAFV.length],0);c.restore()}},pt:X=>null},
 /* IV, le Scribe : l'épée le raye d'un trait, il se déchire, son encre court vers le grand livre */
 {ca:.7,over:{},br:.52,...arme('lame'),p:[64,-58,.34,.44,2.5,-7],x:356,ar:258,av:430,
  der(){},
  dev(c,X,a){F6.ton('encre',()=>{for(const [d,t] of [[-105,1.15],[122,1]])CHU.vers(c,t,[592+d,276],{t0:0,x:X-20,w:180,h:260,n:260,d:.9,haut:40,ex:38,ey:46,v:.4})});for(let i=0;i<44;i++){const an=HZ(i,91)*6.283,r=90+330*Math.sqrt(HZ(i,92)),x=X-10+Math.cos(an)*r,y=G-210+Math.sin(an)*r*.62;if(y>G)continue;page(c,x,y,.36+.5*HZ(i,93),an+HZ(i,94),Math.cos(i*2.1),i%3?null:ecrit4(i))}sol(c,X-40,1)},pt:X=>[X-20,G-60]},
 /* V, la Désenchaînée : l'ancre se prend dans ses chaînes et tire ; elles cassent, le jour tombe sur elle */
 {ca:1.62,over:{dy:64},...arme('ancre'),gh:52,p:[62,-66,.0,-.06,2.6,4],x:330,ar:214,av:408,
  der(c,X,a){c.save();c.globalCompositeOperation='screen';for(const [l,al] of [[170,.16],[110,.2],[54,.26]]){const g=c.createLinearGradient(0,-20,0,G);g.addColorStop(0,`rgba(255,236,196,${Math.min(1,al*3.4)})`);g.addColorStop(1,`rgba(255,214,150,${al*1.3})`);c.fillStyle=g;c.beginPath();c.moveTo(X+30-l*.45,-60);c.lineTo(X+30+l*.45,-60);c.lineTo(X+10+l*1.5,G+6);c.lineTo(X-30-l*1.5,G+6);c.fill()}c.restore()},
  dev(c,X,a){sol(c,X-40,2);pou(c,X-20,460,64,7)},
  liens(c,A,arc,fil){const [a,b]=A;/* du poignet et du manche, cassées net : les deux bouts fouettent vers nous */fil(arc(b,[b[0]-150,b[1]+142],[34,34],16));fil(arc(a,[a[0]-34,a[1]+104],[-26,0],10));M.eclats(c,b[0]-156,b[1]+150,.1,16,520,77,{n:'suie',s:1,vie:.8})},pt:X=>null}][SALLE];
const E={K:2.55,sol:ZE,L:74,cour:0,ne:[0,.42],part:[90,91],arme:{ne:[.2,.5],fn:c=>{}},cles:[[0,...FI.p,FI.x],[1,...FI.p,FI.x],[99,...FI.p,FI.x]],pas:{ar:[FI.ar],av:[FI.av],plie:[[0,14],[99,14]],deux:[[0,1],[99,1]],recul:[[0,0],[99,0]]},...(FI.arme?{arme:FI.arme}:{})};
/* ses chaînes : la chaîne commune (LB.chaine), au fer du jeu. L'une vient de casser, ses deux bouts fouettent ; l'autre, prise dans l'ancre, est tendue à rompre */
let CHC=null;const fers=(c,L)=>{CHC=CHC||LB.chaine(K6.T);const arc=(A,B,m,n)=>Array.from({length:n+1},(_,i)=>{const z=i/n;return[lp(A[0],B[0],z)+m[0]*4*z*(1-z),lp(A[1],B[1],z)+m[1]*4*z*(1-z)]});FI.liens(c,L.map(l=>l[0]),arc,(P,s)=>CHC.fil(c,P,s||13,.62,{pres:1}))};
const ag0=GS.agonie,cam=FI.cam||{z:1.02,x:600,y:380};
const contre=(c,u,q)=>{ESP.arme(c,u,E);ESP.corps(c,u,E);if(FI.main)FI.main(c,u,E)};
Object.assign(GS,{B:1,sobre:r=>({}),agonie:(cs,P0)=>({...ag0(FI.ca,P0),...FI.over}),brise:()=>FI.br==null?null:FI.br,TF:{...GS.TF,fin:99},vent:()=>({}),
 avant:(c,cs,q)=>{SA[SALLE].blessure(c,q.gx-60,ZG+6,.6,190,23,IMPACT[SALLE].G);FI.der(c,q.gx,3+cs)},apres:(c,cs,R,q,a)=>{if(R&&R.I)FO=ecr(q,R.I.foyer||R.I.dos||R.I.coeur||R.I.tete);FI.dev(c,q.gx,a,R,q);if(FI.br==null&&R&&R.I&&R.I.liens){c.save();c.translate(q.gx,q.gy);c.scale(EGT,EGT);fers(c,R.I.liens);c.restore()}}});
Object.assign(GS.EC,{n:5,p:FI.gh||30,t0:-1.05,d:.05,fin:90});EK[SALLE]=E;
return{U,E,contre,cam:()=>cam,secs:()=>0,nuitB:(c,u)=>ESP.nuit(c,u,E,.34),eclair:(c,u)=>{const p=FI.pt(GX[SALLE],FO);if(p)contact(c,p,2.6,-.9)}}})();
