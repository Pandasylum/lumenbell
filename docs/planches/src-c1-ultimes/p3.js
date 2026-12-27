/* ================= Phase III, le Clocher : toute la tour prend feu =================
   Il est à terre, marteau en main, sans ailes. Le feu gagne le sommet à chaque sort, puis tout ce feu nous entoure et lui revient.
   Taper · Tenir · Ne rien faire · Taper · Tenir puis relâcher · Percer. Le percer lance la cloche de lumière, déjà validée (RIP.scenes.cloche). */
ULT.p3=(()=>{const GX=BX+C3X,GY3=DECK,U=mkU({HX:PX,ZV:DECK,KV:1,EGT:C3,gx:GX,gy:GY3,haut:[704,14],bel:[642,336]}),{HX,ZV,RD,PG,C1,W}=U,K1=GS.PO7,CUT=.44,DEB=.3;/* DEB : du percer au départ de la cloche ; CUT : l'instant de la cloche où le jeu prend la main, caméra sur elle */
function part(n,r){const N=U.NIV[n],D=N.pas,h=n?2.5:2.8,f=h+(n?1.6:1.9),f1=f+U.TEN[n],fe=n?f1+1.2:0,b=n?fe+1.3:f1+1.3*D,v=b+1.5,v0=v+.35,plein=v0+(n?1.05:.95),vr=plein+[.4,.28,.2][n],vh=vr+.46,f2=n===2?vh+1.7:0,f21=f2+U.TEN[n],op=n===2?f21+.75:vh+.8,pt=op+U.PER;
 const g=[{k:'bloquer',t:h,h:92,haut:.5,pf:0,lourd:16},{k:'tenir',t:f-.12,t1:f1,f,tc:[f,f+.4,f+.8].filter(q=>q<f1),ca:-.55}];if(fe)g.push({k:'ne rien faire',t:fe-.42,t1:fe+.3});g.push({k:'bloquer',t:b,h:82,pf:1},{k:'relâcher',t:v,t1:vr,f:v,ca:-.85});if(f2)g.push({k:'tenir',t:f2-.12,t1:f21,f:f2,tc:[f2,f2+.4,f2+.8].filter(q=>q<f21),ca:-.45});g.push({k:'percer',t:pt,op,t1:op+U.FEN_[n]});
 const m={n,h,f,f1,fe,b,b2:0,bl:b,v,v0,plein,vr,vh,f2,f21,op,pt,der:f2?f21:vh,g,e:[f-.42,f1-.6],e2:[f2-.42,f21-.6],chocs:[[.35,.7],[h-.03,1.2],[h+.62,.6],[f-.3,.7],[b,.8],[vh,1.1],...(f2?[[f2-.3,.8]]:[]),[pt+.07,.8]]};
 if(r)rateU(m,r,N);['Il bondit et abat son marteau en feu, d’en haut.','Tout son corps s’embrase et nous souffle dessus : le brasier passe par-dessus le dôme.',...(fe?['Il arme encore, mais la braise du marteau meurt et fume : le coup ne partira pas.']:[]),'Il lance sa boule au bout de sa chaîne : elle crève sur la garde.','Le feu de toute la tour tourne autour de nous. Le dôme l’absorbe, le sommet s’éteint ; boule pleine, on lâche : elle lui éclate en pleine tête.',...(f2?['Son torse s’est fendu : tout ce qui lui reste de feu en sort d’un coup, par-dessus le dôme.']:[]),'Il n’a plus de feu, le torse est ouvert : un appui, le rayon entre dedans.'].forEach((p,i)=>g[i].ph=p);m.gv=m.g;m.len=m.fin!=null?m.fin:pt+DEB+4.6;m.scene=g[g.length-1].rate?null:[pt+.16,m.len,'Contre déjà validé','Le contre d’aujourd’hui, inchangé : la grande cloche sonne, puis la cloche de lumière tombe sur lui.'];m.pose=poses(m);return m}
function poses(m){const A=K1.arme,H=K1.haut,Pa=K1.passe,Fr=K1.frappe,L=K1.libre,h=m.h,K=[[0,{}],/* il se ramasse sur son feu, et hurle */[.28,{hx:4,hy:30,b:-.1,v:-.06,a:-.16,te:-.24,ja:3,emb:0}],[.46,{...L,lh:1,hx:24,hy:8,b:.06,v:.06,a:.2,te:.34,ja:24,Hx:-196,Hy:-214,ho:1,yeux:1,foy:1,ca:.9,emb:.9},'out'],[1.05,{te:.3,ja:20,emb:.8}],
  /* 1. le marteau, à deux mains, d'en haut */[h-.95,{...A,lh:0,br:1,emb:0,ca:.6}],[h-.62,{...A,my:-146,ma:-137}],[h-.4,{...H}],[h-.3,{hy:34,X:-6}],[h-.15,{...Pa,hy:4,X:-66,Y:54,Fh:16,Ph:26},'vif'],[h,{...Fr,mx:-80,my:-116,ma:-198,X:-84,Y:0,Fh:0,Ph:0},'vif'],[h+.06,{hy:29,ja:20}],[h+.2,{mx:-52,my:-168,ma:-150,a:-.02,hy:22},'out'],[h+.36,{mx:20,my:-206,ma:-92,a:.06,hy:26,b:.02,v:.02}],[h+.48,{X:-46,Y:34,Fh:14,Ph:10}],[h+.62,{X:0,Y:0,Fh:0,Ph:0,hy:30,F:-56,dF:10,dN:0,br:.4}],
  /* 2. le brasier : tout son corps s'embrase et souffle */[m.f-.84,{...L,hx:10,hy:40,b:-.06,v:-.06,a:-.12,te:-.08,ja:4,dF:0,Hx:-128,Hy:-96,ho:.2,foy:1,feu:1,ca:.7,emb:.45,tr:.6,yeux:1,br:0}],[m.f-.56,{hx:26,hy:24,b:.05,v:.05,a:.15,te:-.34,ja:6,Hx:-140,Hy:-210,ca:1,emb:1,tr:1}],[m.f-.36,{hx:-20,hy:24,b:-.08,v:-.05,a:-.09,te:-.24,ja:24,Hx:-196,Hy:-176,ho:.9,tr:.5},'vif'],[m.f1-.55,{hx:-22,hy:26,ja:22,tr:.4}],[m.f1-.1,{hx:-6,hy:18,a:-.05,ja:8,emb:.4,ca:.4,tr:0}]];
 /* la feinte : il arme encore ; la braise du marteau meurt, ses bras retombent */if(m.fe)K.push([m.fe-.74,{...A,lh:0,br:1,emb:.15}],[m.fe-.3,{...A,my:-148,ma:-136,br:.9}],[m.fe-.18,{br:.7,tr:.4}],[m.fe+.08,{my:-146,ma:-136,br:0,tr:0}],[m.fe+.3,{hx:2,hy:26,a:-.06,b:-.04,v:-.02,te:-.02,mx:-22,my:-92,ma:-162,dN:-20,ja:2,foy:.45,yeux:.45,emb:0}]);
 /* 3. sa boule, au bout de sa chaîne */K.push([m.b-.98,{...L,hx:-2,hy:26,b:-.05,v:-.04,a:-.1,te:-.14,ja:4,Hx:-66,Hy:-70,ho:0,emb:0,ca:.2,foy:.8,bo:0,yeux:.8,br:0,dF:0}],[m.b-.9,{Hx:-62,Hy:-68}],[m.b-.84,{bo:1,bk:.01}],[m.b-.56,{hx:16,hy:12,a:.12,te:-.3,Hx:-96,Hy:-330}],[m.b-.3,{hx:26,hy:16,a:.18,Hx:-30,Hy:-350,ja:8}],[m.b-.03,{hx:-24,hy:22,b:-.09,v:-.06,a:-.14,te:-.2,ja:16,Hx:-208,Hy:-180},'vif'],
  /* 4. il lève les bras : le feu de toute la tour vient tourner autour de nous */[m.b+.6,{hx:16,hy:14,b:.03,v:.04,a:.14,te:.1,ja:16,Hx:-170,Hy:-236,ho:.9,foy:1,emb:.5,ca:.6,yeux:1}],[m.vr-.1,{hx:12,hy:18,a:.1,emb:.2}]);
 if(m.rv){if(m.f2)torrent(K,m,L);K.push([m.der+.5,{ouv:0,vide:0,emb:0}],[m.fin-.7,{bo:1,bk:.01}],[m.fin-.1,{...K1.repos}])}else{K.push([m.vh-.12,{yeux:1,te:-.2,emb:0}],...U.encaisse(m.vh,1).map(([t,q,e])=>[t,{...q,emb:0},e]));if(m.f2)torrent(K,m,L);const Z=U.perceK(m.op,m.pt);if(m.f2)Z[0]=[m.op-.3,{...U.OFFERT,ouv:1}];if(m.rp){K.push(...Z.slice(0,2),[m.op+U.FEN_[m.n],{...U.OFFERT}],...U.referme(m.op+U.FEN_[m.n]+.28))}else K.push(...Z.slice(0,5),[m.pt+6,Z[4][1]])}
 const f=GS.pose(K);/* marteau posé : sa main glisse sur le manche, la tête reste sur les dalles */return t=>{const P=f(t),S=Math.sin(P.ma*Math.PI/180);if(P.lh>0&&S>.5)P.mg=lp(P.mg,Math.min(P.mg,(-26-P.my)/S),sm(P.lh));return P}}
/* Difficile : sa propre boule lui a fendu le torse, tout son feu en sort */
const torrent=(K,m,L)=>K.push([m.f2-1.05,{...L,hx:4,hy:20,b:-.03,v:-.03,a:-.04,te:-.16,ja:4,F:-60,Hx:-96,Hy:-120,ho:.3,yeux:.8,foy:1,emb:0}],[m.f2-.6,{hx:28,hy:20,b:.06,v:.05,a:.2,te:-.34,ja:6,Hx:-150,Hy:-206,ouv:.3,ca:.6,tr:.8,yeux:1}],[m.f2-.42,{hx:14,hy:26,a:.1,te:-.3,ja:22,ouv:1,Hx:-172,Hy:-128,ho:.9,tr:.4}],[m.f21-.6,{hx:18,hy:30,a:.12,ja:20,tr:.4,vide:0}],[m.f21-.3,{vide:.8,tr:0,ja:10,ca:.2}]);
/* le sommet qui brûle : des foyers naissent un à un le long du parapet, aucun pareil ; k : de 0 à 1 */
const FOY=[[392,.62],[548,.95],[470,.5],[842,1.05],[898,.6],[330,.42],[610,.7],[788,.5],[946,.9],[122,.6],[60,.85],[176,.4]];
const tour=(c,s,k,al)=>{if(k<=.02||al<=.02)return;c.save();c.globalAlpha*=al;F6.halo(c,560,DECK-10,560,'255,110,40',.42*k);FOY.forEach(([x,z],i)=>{const q=sm(w(k,i/FOY.length*.8,i/FOY.length*.8+.2));if(q>.02){const y=i%3===2?DECK+4:DECK-42;F6.foyer6(c,x,y,46*z*q,(168+30*Math.sin(s*2+i))*z*q,s,i+5,6);F6.foyer6(c,x+27*z,y+1,27*z*q,88*z*q,s+.4,i+31,-4);F6.foyer6(c,x-24*z,y+1,20*z*q,58*z*q,s+.7,i+47,3)}});c.restore()};
/* ses ailes rongées par la foudre pendent dans son dos, comme dans le jeu à sa seconde vie */const ailP=m=>t=>{const a=m.pose(t);return{b:a.b,v:a.v,a:a.a,wL:.95+.12*Math.sin(t*1.9)-.5*a.emb,wR:.85+.12*Math.sin(t*1.9+.7)-.5*a.emb,pL:.55,pR:.55}};
const vif0=COLOSSE.vif;let RA=null;
function finJeu(c,m,s,u){/* le jeu lui-même : le contre de l'ultime, tel qu'il est */const P={ouv:1,vide:0,ete:.35+.3*sm(w(u,.3,2))};COLOSSE.vif=(x,p)=>{p.trouK=1;p.trou=(g,A)=>GS.trouF(g,A,P,s);return vif0(x,p)};try{SP.rejoue('cloche',u,()=>{SP.p3();R.healed=true;R.wdAt=-9;R.cycle=2;R.u5=R.u55=R.u1=true;R.bhp=1;R.deg=2;R.cn={sort:null,k:'cloche',t:0,hit:false,lv:1};RIP.lance(R,'cloche');R.boss.s='cn';R.boss.t=0;R.pl.s='counter';R.pl.t=0},{pas:1/60})}finally{COLOSSE.vif=vif0}}
function dessine(c,s,m){const fini=!m.rv&&!m.rp,uc=fini?s-m.pt-DEB:-1;if(uc>=CUT)return finJeu(c,m,s,uc);
 SP.oublie();R=RA;Q=null;R.time=s;const P=m.pose(s),ten=s>m.b-.88&&s<m.bl+.45;P.tc=ten?1:0;GS.P=P;
 const M=m.g.filter(g=>g.k==='tenir'),gR=m.g.find(g=>g.k==='relâcher'),k1=domeK(M[0],s),k2=domeK(M[1],s),q=U.q(P,m,k1);
 c.save();const z=secU(s,m.chocs);c.translate(z*.7,z);if(uc>0)RIP.scenes.cloche.cam(c,uc);
 r3Background();r3Ground();
 /* la nuit rougit, la tour prend feu sort après sort, puis tout ce feu part dans la ronde */const kt=.3*sm(w(s,.5,1.4))+.35*sm(w(s,m.f-.2,m.f1))+.35*sm(w(s,m.b,m.b+.9)),al=fini||m.rp?1-.75*sm(w(s,m.v0,m.plein))-.25*sm(w(s,m.vh,m.op)):1-sm(w(s,m.fin-.9,m.fin-.1));
 {const k=kt*al;if(k>.02){c.fillStyle='rgba(60,8,16,'+.34*k+')';c.fillRect(-60,-60,W_+120,H_+120)}}tour(c,s,kt,al);
 c.save();c.fillStyle='rgba(8,4,22,.42)';c.beginPath();c.ellipse(q.gx+6,DECK+6,150*(1-.3*Math.min(1,-P.Y/60)),11,0,0,7);c.fill();c.restore();
 if(s>m.b-.86&&s<m.bl)C1.file(c,s,U.boulePath(m),sm(w(s,m.b-.8,m.b-.45)));
 if(P.emb>.02)C1.langues(c,s,{pts:GS.corps(P,s).map(p=>[...W(q,p),1.4*p[2]]),k:P.emb,dx:s>m.f-.4&&s<m.f1?-56:12});
 if(P.br>.02||m.fe)0;
 c.save();c.translate(q.gx,GY3-P.Y*C3*1);c.scale(C3,C3);COLOSSE.vif=(x,p)=>{COLOSSE.vif=vif0;p.bl=R.bl;p.sol=0;p.brise=0;p.dos=DEF.ailes(ailP(m),s,{x:46,y:-262,k:1.05,ronge:1});return vif0(x,p)};const I=GS.dessine(c,s);COLOSSE.vif=vif0;c.restore();q.gy=GY3-P.Y*C3;
 const main=W(q,I.loin),fo=W(q,I.foyer),ham=W(q,I.ham);
 if(P.emb>.02)C1.langues(c,s,{pts:GS.bord(P).map(p=>[...W(q,p),p[2]]),k:P.emb,dx:s>m.f-.4&&s<m.f1?-46:10,sd:3},.85);
 if(P.lh<.5||P.br>.02)U.MA.braise(c,s,m,ham,P.br,I.ham[2]);
 {const u=s-.46;if(u>0&&u<1.3){c.save();c.translate(q.gx,GY3);c.scale(C3,C3);COLFX.ondes(c,u);c.restore()}}
 if(gR){const a=sm(w(s,m.b+.2,m.b+.9))*(gR.nu?1:1-sm(w(Math.min(s,gR.casse==null?99:gR.casse),m.v0,m.plein)))*(gR.rate?1-w(s,gR.tt-.1,gR.tt+.12):1)*(1-w(s,m.vr,m.vr+.3));if(a>.02)LB.matiere.tornade(c,HX-4,ZV+8,330,150,s,.85*a,'feu');U.CH.braises(c,s,m,0)}
 if(P.ouv>.02)C1.poitrine(c,fo,P,s);
 if(s>m.b-.86&&s<m.bl)U.CH.boule(c,s,m,main);if(s>=m.bl)U.CH.reste(c,s-m.bl,main);
 const pt=m.g[m.g.length-1];if(pt.k==='percer'){pt.P=fo;pt.rate=m.rp?1:0;U.perce(c,fo,m.rp?-1:s-m.pt-.07)}
 const L=m.rp?m.gv.filter(g=>g.k!=='percer'):m.gv;C1.corps(c,s,s,L,{x:HX,y:ZV});BEL3.fanal(c);
 const jet=(S,e,f,f1,k,ep,D)=>{if(s<=e[0]||s>=f1+1)return;const F_=(v,g=c)=>C1.souffle(g,s,{S:()=>S,t0:e[0],t1:e[1],f,f1,k,ep,D},v);k<.5&&s>f?C1.surLui(c,g=>F_(k,g),{s,k:(1-k)*w(s,f+.06,f+.16)*lp(1,.45,w(s,f1-.1,f1+.1))*(1-w(s,f1+.3,f1+.8))}):C1.perce(c,g=>F_(k,g),k)};
 {const g=m.g[0],p=g.rate?[HX+20,ZV-76]:[PG[0]+10,PG[1]-18];/* les éclats naissent sous l'éclair, qui cache leur départ */LB.matiere.eclats(c,p[0],p[1],s-m.h,14,380,27,{an:-.5,ouv:2.6,sol:DECK+5});U.creve(c,p,(s-m.h)*1.2,.85,17)}
 jet(W(q,I.gueule),m.e,m.f,m.f1,k1,118);
 {const br=m.g.find(g=>g.k==='bloquer'&&g.t===m.bl).rate,u=s-m.bl;U.creve(c,br?[HX+18,ZV-70]:[PG[0]+34,PG[1]+6],u*1.3,.78,23);U.morceauxB(c,PG,u,DECK+3)}
 if(gR){U.CH.braises(c,s,m,1);vortexU(U,c,s,m,gR,W(q,I.tete))}
 if(m.f2)jet(fo,m.e2,m.f2,m.f21,k2,112,[.42,.32,.4]);
 if(uc>0)RIP.scenes.cloche.devant(c,uc);
 BEL3.neige(c,s);c.restore();BEL3.vig(c)}
const W_=960,H_=540;
return{part,dessine,pret(){SP.p3();R.healed=true;R.wdAt=-9;R.cycle=2;R.u5=R.u55=R.u1=true;R.bhp=1;R.deg=2;RA=R}}})();
