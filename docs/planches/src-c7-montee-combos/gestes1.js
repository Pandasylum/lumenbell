/* ================= GS : les gestes du Colosse pendant ses combos =================
   GS.pose(K) : une piste de clés pour tout un passage, du repos au repos ; GS.P : la pose de l'instant, posée par palier() avant de dessiner le géant. Vrai corps du Chapitre I, une main au marteau, l'autre libre pour la chaîne et la boule.
   Champs en plus de la pose commune (C0) : X, Y corps avancé, soulevé ; lh main gauche libre 0 à 1, Hx, Hy où elle est ; bo la boule quitte la ceinture ; emb le corps s'embrase ; br la braise du marteau ; ouv la fournaise ouverte ; vide elle n'a plus de feu ; tr il tremble. */
const GS=(()=>{const DG=Math.PI/180,mi=(a,b,u)=>[lp(a[0],b[0],u),lp(a[1],b[1],u)],borne=(m,o,r)=>{const u=[m[0]-o[0],m[1]-o[1]],l=Math.hypot(u[0],u[1]);return l>r?[o[0]+u[0]*r/l,o[1]+u[1]*r/l]:m};
const R0={hx:0,hy:2,b:-.015,v:-.027,a:-.028,te:-.2,ja:0,el:1,dF:0,dN:0,mx:34,my:-96,ma:-62,mg:150,F:-56,P:66,Fh:0,Ph:0,yeux:.3,foy:.55,feu:1,X:0,Y:0,lh:0,Hx:-110,Hy:-110,ho:.4,bo:0,bk:.8,emb:0,ca:0,br:0,ouv:0,vide:0,tr:0};
/* des poses entières, reprises d'un combo à l'autre */
const PO7={/* levé devant lui : on voit la tête du marteau, et si elle brûle */arme:{hx:14,hy:20,b:.03,v:.04,a:.06,te:-.26,ja:5,dF:4,dN:-26,el:.97,mx:-24,my:-140,ma:-140,mg:156,yeux:.8,foy:.9},
 haut:{hx:42,hy:28,b:.08,a:.2,dF:26,mx:92,my:-212,ma:-14},passe:{hx:8,hy:14,b:-.03,a:.03,mx:28,my:-232,ma:-84,F:-74,dN:-14},
 frappe:{hx:-30,hy:27,b:-.13,v:-.1,a:-.14,te:-.22,ja:16,mx:-76,my:-106,ma:-208,mg:178,dF:4,dN:-46,F:-92,yeux:1},
 /* une main au marteau posé à terre derrière lui, l'autre libre */libre:{lh:1,mx:124,my:-124,ma:74,mg:150,dN:14},
 repos:{...R0}};
/* les points de son corps d'où montent les flammes, sans rien dessiner */const CORPS=[[-84,-262,.9],[-30,-300,1],[36,-296,1.1],[92,-262,1.1],[-112,-206,.9],[122,-208,1],[-84,-120,.8],[96,-120,1],[-60,-60,.7],[84,-50,.8],[30,-250,1.1],[0,-160,1]];
const corps=(P,t)=>{const S=BOSS.ch1.COLOSSE.os({hx:P.hx,hy:P.hy,b:P.b,v:P.v,a:P.a,te:P.te,el:P.el,F:[P.F,-35.5,0],P:[P.P,-25,0]});return CORPS.map(z=>[...S.A(z[0],z[1]),z[2]])};
/* l'arête de ses épaules et de son dos, d'où le feu lèche vers l'avant */const bord=P=>{const C=corps(P),L=[];for(const [a,b] of [[4,0],[0,1],[2,3],[3,5]])for(let i=0;i<3;i++){const u=(i+.5)/3;L.push([lp(C[a][0],C[b][0],u),lp(C[a][1],C[b][1],u)+16,.42+.16*HZ(a*3+i,8)])}return L};
const pose=K=>OM.piste([[-2,{}],...K],R0);
function dessine(c,t){const P=V.P,K=BOSS.ch1.COLOSSE,b=Math.sin(t*1.3),tx=P.tr*1.5*Math.sin(t*83),p={hx:P.hx+tx,hy:P.hy+b*.8,b:P.b,v:P.v,a:P.a+.006*b+.006*P.tr*Math.sin(t*71),te:P.te,ja:P.ja,el:P.el,dF:P.dF,dN:P.dN,F:[P.F,-35.5-P.Fh,0],P:[P.P,-25-P.Ph,0],H:[-138,-118],ho:P.ho,N:[112,-104],ng:1,no:.4,bt:[-112,-20],bs:4,bo:P.bo,bk:P.bk,pl:0,pr:0,q:[150,-56,104,18,196,-26],wL:0,wR:0,pL:0,pR:0,feu:P.feu,foy:P.foy,ca:P.ca,ra:0,rl:0,yeux:P.yeux,t};
 const S=K.os(p),nr=S.A(70+p.dN/p.el,-215),fr=S.A(-70+p.dF/p.el,-215),a=P.ma*DG,D=[Math.cos(a),Math.sin(a)];let m=borne([P.mx,P.my],nr,130),B0=[m[0]-D[0]*34,m[1]-D[1]*34];const q=borne(B0,fr,130),u=1-P.lh;m=[m[0]+(q[0]-B0[0])*u,m[1]+(q[1]-B0[1])*u];B0=[m[0]-D[0]*34,m[1]-D[1]*34];const H=mi(B0,borne([P.Hx,P.Hy],fr,146),sm(P.lh));
 p.bt=[H[0]-6,H[1]+10];Object.assign(p,{ham:{x:m[0]+D[0]*P.mg,y:m[1]+D[1]*P.mg,a},hamDer:P.lh>.5?1:0,hamAv:P.lh<.5&&P.ma<-66,main:m,N:m,ng:1,H,hg:P.lh>.4?0:1,ns:-1,hs:-1});
 const Z=K.vif(c,p),e=P.emb,det=[[S.coeur[0],S.coeur[1],46+30*e,'255,140,60',1]];if(e>.02)for(const [x,y,r] of [[10,-120,130],[-50,-250,120],[70,-220,120],[-70,-40,90],[80,-40,90]]){const z=S.A(x,y);det.push([z[0],z[1],r,'255,120,50',.4*e,.25])}if(P.br>.02)det.push([p.ham.x,p.ham.y,58,'255,140,60',P.br]);
 return{det,pointe:[p.ham.x,p.ham.y],coeur:S.tete,ham:[p.ham.x,p.ham.y,a],loin:Z.loin,foyer:S.A(-14,-152),A:S.A,gueule:Z.gueule,tete:S.T(-52,-244),ang:S.ang}}
/* la boule de sa ceinture, vraie image du Chapitre I */
const boulet=(c,x,y,a,z)=>{c.save();c.translate(x,y);BOSS.ch1.COLOSSE.outils().boulet(c,a,z);c.restore()};
const V={P:null,corps,bord,R0,PO7,pose,dessine,boulet};return V})();
