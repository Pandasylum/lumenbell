FINS({ec:{n:5,p:38},T:{cede:2.05,fin:4.2,lueur:3.1},teinte:'206,238,120',chocs:[[1.1,4],[1.6,6]],
K:[[.08,{x:14,pitch:.12,neck:-.5,head:-.4,drop:46,jaw:.8,eyes:1,vein:1,ete:0,ouv:1},'out'],[.46,{x:34,pitch:.36,neck:.36,head:.42,drop:0,fnx:-46,fny:-150,ffx:-40,ffy:-112,jaw:1,vrai:.9},'out'],[.74,{pitch:.4,neck:.42,head:.5,fny:-164,ffy:-124}],[1.1,{x:10,pitch:-.12,neck:.02,head:-.1,drop:66,fnx:10,fny:0,ffx:14,ffy:0,jaw:.5},'in'],[1.3,{drop:78,neck:-.2}],[1.6,{x:0,pitch:-.05,neck:-.72,head:-.4,drop:128,hn:-96,hf:-84,jaw:.2,eyes:.3,vrai:.8},'in'],[1.95,{drop:124,neck:-.78,eyes:0}],[9,{}]],
vit:.8,vent:FIN.vent(1.6),fond(c,u,q){FIN.plaie(c,q.gx-60,u-1.6,33);
 /* là où il s'est couché, le sol refleurit : du poitrail vers la croupe, les touffes du fond d'abord */for(let i=0;i<44;i++){const z=i/44,x=q.gx-250+430*HZ(i,91),k=sm(w(u,2.45+Math.abs(x-q.gx+60)/420+.35*HZ(i,92),3.2+Math.abs(x-q.gx+60)/420+.35*HZ(i,92)));if(k<=.02)continue;const y=ZG-8+34*z,h=(15+17*HZ(i,93))*(.8+.35*z)*k,b=.05*Math.sin(u*1.9+i),g=1+.12*Math.sin(Math.PI*Math.min(1,k*1.05));
  for(let j=0;j<4;j++){const an=-1.57+(j-1.5)*.42+.2*(HZ(i+j*50,94)-.5)+b,L=h*(.8+.4*HZ(i+j*50,95));A3.leaf(c,x+Math.cos(an)*L*.5,y+Math.sin(an)*L*.5,L*.62,an,A3.LEAFV[(i+j)%A3.LEAFV.length],0)}
  const f=sm(w(k,.55,1));if(f>0&&i%4!==3)A3.blossom(c,x+b*h,y-h*.95,(7+4*HZ(i,96))*(.85+.3*z)*g,f)}},
apres(c,u,fo,q,I,a){const X=q.gx;FIN.deborde(c,fo,u-.16,'feuilles',150,61);
 FIN.pas(c,X-110,u-1.1,.9,3);FIN.pas(c,X-20,u-1.6,1.5,7);F6.ton('fleurs',()=>CHU.vers(c,u,C1.lan(),{t0:3.1,x:X-30,w:200,h:60,n:260,v:.72}))}});
