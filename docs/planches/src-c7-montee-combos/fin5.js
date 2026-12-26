/* Le Désenchaîné : il ne tenait debout que par ses chaînes. Le coup les tend, elles cassent l'une après l'autre, chaque rupture le secoue ; plus rien ne le retient, il s'effondre, sa cuirasse s'ouvre et le vide s'en va en cendre */
{const TR=[.78,1.3];let GEL=[];
FINS({T:{cede:2.2,fin:4.7,lueur:3.7},teinte:'255,226,190',chocs:[[TR[0],3],[TR[1],4],[1.78,8]],
K:[[.08,{rot:-.2,tr:-.3,dy:44,ty:10,oeil:1,ete:0,vrai:.3},'out'],[.44,{rot:.24,tr:.34,ty:-12,dy:4,oeil:1,vrai:.9},'out'],[TR[0]-.01,{rot:.27,tr:.38,ty:-13,dy:8,oeil:1,vrai:.9}],
 [TR[0],{nc:1,rot:.27,tr:.38,ty:-13,dy:8,oeil:1,vrai:.9}],[TR[0]+.12,{nc:1,rot:.04,tr:-.08,dy:40,ty:4,dX:-14,oeil:1,vrai:.9},'out'],[TR[1]-.12,{nc:1,rot:.12,tr:.16,dy:30,ty:-4,oeil:.9,vrai:.9}],[TR[1],{nc:1,rot:.13,tr:.18,dy:30,ty:-5,oeil:1,vrai:.9}],
 [TR[1]+.1,{nc:1,rot:.2,tr:.32,dy:22,ty:-10,dX:12,oeil:.8,vrai:.85},'out'],[1.78,{nc:1,rot:-.34,tr:-.34,dy:150,ec:46,ty:14,tx:-8,dX:-20,oeil:.4,vrai:.8},'in'],[1.92,{nc:1,rot:-.28,tr:-.24,dy:140,ec:46,ty:8,tx:-8,dX:-20,oeil:.25,vrai:.75},'out'],[2.2,{nc:1,rot:-.32,tr:-.36,dy:146,ec:46,ty:16,tx:-8,dX:-20,oeil:0,vrai:.7}],[9,{nc:1}]],
vit:.72,vent:FIN.vent(1.78),fond(c,u,q){FIN.plaie(c,q.gx-10,u-1.78,35)},
apres(c,u,fo,q,I,a){const X=q.gx;FIN.deborde(c,fo,u-.16,'gravat',165,61);
 /* chaque chaîne suit son attache tant qu'elle tient, puis tombe d'où elle a cassé */if(I&&I.liens)I.liens.forEach((l,i)=>{if(u<TR[i]||!GEL[i])GEL[i]=l});
 if(u>=TR[0]&&u<4.4&&GEL.length){c.save();c.translate(q.gx,q.gy);c.scale(EGT,EGT);G5.chaines(c,{liens:GEL},u,TR,1-sm(w(u,3.7,4.3)));c.restore();GEL.forEach((l,i)=>FIN.deborde(c,ecr(q,l[0]),u-TR[i],'gravat',78,70+i))}
 FIN.pas(c,X-10,u-1.78,1.6,3);
 F6.ton('cendre',()=>CHU.vers(c,u,C1.lan(),{t0:3.6,x:X-20,w:190,h:90,n:230,v:.8}))}})}
