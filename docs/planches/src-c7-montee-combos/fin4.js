FINS({T:{cede:1.2,fin:3.5,lueur:2.9},teinte:'150,210,245',chocs:[[.95,4]],
K:[[.08,{l:-.18,n:-.4,y:400,x:610,sl:1.1,vi:1,ete:0,ouv:1},'out'],[.42,{l:.2,n:.4,x:566,y:214,qa:-2.7,sl:-.4,vrai:.9,vi:1},'out'],[.7,{l:.23,n:.44,y:206,vi:1}],[.95,{l:-.08,q:.09,n:-.16,x:590,y:384,qa:.4,sl:.9,vi:0},'in'],[1.2,{l:-.04,q:.08,n:.05,y:372,vrai:.7}],[9,{}]],
vit:.8,vent:FIN.vent(.95),
apres(c,u,fo,q,I,a){const X=q.gx;FIN.deborde(c,fo,u-.16,'encre',165,61);FIN.pas(c,X-20,u-.95,1,3);
 /* son encre retourne au grand livre du fond */F6.ton('encre',()=>{for(const [d,i] of [[-105,0],[122,1]])CHU.vers(c,u,[592+d,276],{t0:1.5+.25*i,x:X-20,w:180,h:190,n:150,d:1.4,haut:60,ex:38,ey:46,v:.4})})}});
