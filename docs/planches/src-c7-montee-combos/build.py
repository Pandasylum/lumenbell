#!/usr/bin/env python3
"""Planche des combos de la montée (C7, phase I), une page par salle. Usage : python3 build.py [sortie] [--salle 1 à 6] [--muet]. Sans --salle : le Colosse.
Reprend tels quels la salle, les personnages et les outils de src-c7-montee (rien n'y est modifié ni recopié) ; les crochets posés ici ne servent qu'à cette page."""
import sys,pathlib,importlib.util
sys.dont_write_bytecode=True
H=pathlib.Path(__file__).resolve().parent;MO=H.parent/'src-c7-montee'
N=1
if '--salle' in sys.argv:i=sys.argv.index('--salle');N=int(sys.argv[i+1]);del sys.argv[i:i+2]
NOM=['colosse','ancien','cerf','scribe','desenchaine','dragon'][N-1];TITRE=['du Colosse','de l’Ancien','du Cerf','du Scribe','du Désenchaîné','du Dragon'][N-1]
if '--salle1' not in sys.argv:sys.argv.append('--salle1')  # l'arrêt seul, sans le reste de la montée
sp=importlib.util.spec_from_file_location('montee',MO/'build.py');M=importlib.util.module_from_spec(sp);sp.loader.exec_module(M)
own=lambda f:(H/f).read_text(encoding='utf-8');un=M.un;js=un(M.js,"const PL=(()=>{'use strict';","const PL=(()=>{'use strict';const SALLE=%d;"%(N-1))
# le Colosse : un geste par action (gestes1.js), au lieu du seul coup de marteau
js=un(js,"const colosse=(g,P,t)=>{","const colosse=(g,P,t)=>{if(GS.P&&P.D==null)return GS.dessine(g,t);")
# le boulet et la chaîne : le Colosse les prête lui-même depuis ses nouveaux ultimes (PR 716)
if 'return{outils:()=>({boulet,' not in js:js=un(js,"return{outils:()=>({ouvreP,","return{outils:()=>({boulet,ouvreP,")
# la chaîne tenue en main n'est plus fondue dans l'ombre du corps
js=un(js,"const G=g.createRadialGradient(S[0],S[1],16,S[0],S[1],105);","const G=g.createRadialGradient(S[0],S[1],o.pres?3:16,S[0],S[1],o.pres?16:105);")
# sa gueule s'éclaire du dedans (gorge, gestes1.js)
js=un(js,"O.g.globalCompositeOperation='color';pose(O.g,q);O.g.restore()}","O.g.globalCompositeOperation='color';pose(O.g,q);O.g.restore()}if(I.gorge)I.gorge(O,F);")
for S_ in('S2','S'):js=un(js,"return{det:[[%s.coeur[0],%s.coeur[1],46,'255,140,60',1]],"%(S_,S_),"return{gorge:(O,F)=>GS.gorge(O,F,%s.T,{ja:P.ja,foy:P.foy,vide:0},t),det:[[%s.coeur[0],%s.coeur[1],46,'255,140,60',0,0]],"%(S_,S_,S_))
# son corps embrasé garde sa matière : pas de halo par-dessus
js=un(js,"LB.da.glow(c,p[0],p[1],q[2]*2.2*s*(.8+.4*arme),q[3],a)","LB.da.glow(c,p[0],p[1],q[2]*2.2*s*(.8+.4*arme),q[3],a*(q[5]==null?1:q[5]*q[4]))")
js=un(js,"(SO!=null?w(SO,3.15,3.6):1)]);if(D.some","(SO!=null?w(SO,3.15,3.6):1)*(q[5]==null?1:q[4])]);if(D.some")
js=un(js,"{s:TG[k],jour:1,","{s:TG[k],jour:gP?1-.75*gP.emb:1,")
# une garde levée pour rien : aucun coup ne la touche
js=un(js,"an=CN.corpsGarde(t0,d>=0?d:-1,g.pf);","an=CN.corpsGarde(t0,d>=0&&!g.vide?d:-1,g.pf);")
# un coup lourd le fait reculer d'un pas, bouclier compris ; il revient ensuite
js=un(js,"an=CN.corpsGarde(t0,d>=0&&!g.vide?d:-1,g.pf);","an=CN.corpsGarde(t0,d>=0&&!g.vide?d:-1,g.pf);if(g.lourd&&d>=0){const r=(1-Math.pow(1-w(d,0,.11),2))*(1-sm(w(d,.38,.88)));an.x-=g.lourd*r;an.q-=.05*r}")
js=un(js,"{ch:d>=0?d:-1,pf:g.pf,L:g.haut","{ch:d>=0&&!g.vide?d:-1,pf:g.pf,L:g.haut")
js=un(js,"if(d>=0&&d<1)apres.push(()=>{const f=()=>CN.arret(","if(!g.vide&&d>=0&&d<1)apres.push(()=>{const f=()=>CN.arret(")
# les ratés d'un tenir : sans dôme, appuyé trop tard (le dôme éclate dès l'appui), l'alerte de fatigue au même instant que LB.tenir
js=un(js,"if(g.k==='tenir'||g.k==='relâcher'){const D0=s-g.t,","if((g.k==='tenir'||g.k==='relâcher')&&!g.sans){const D0=s-(g.tp||g.t),")
js=un(js,"sm(w(D0,NI().tient*.62,NI().tient))","sm(w(D0,NI().tient*LB.TENIR_T.ambre,NI().tient))")
js=un(js,"(s-f)/LB.DOME_CRUSH,{bleu:1,","(s-f)/LB.DOME_CRUSH,{bleu:g.amb?0:1,")
js=un(js,"const G=m.gv.find(g=>g.k==='tenir'&&g.casse!=null);return G?1-w(","const G=m.gv.find(g=>g.k==='tenir'&&(g.nu||g.casse!=null));return G?G.nu?0:1-w(")
js=un(js,"if(arr)arr(r);for(const f of apres)f(r)});return","if(!o.sil){if(arr)arr(r);for(const f of apres)f(r)}});return")  # sil : sa seule silhouette, sans dôme ni éclats
js=un(js,"veilleur(c,a,s,A,occ||GU","C1.corps(c,a,s,A,occ||GU")
# l'arrêt : la pose du géant, les secousses et les marques viennent du combo
js=un(js,"function suite(k,v,o){","function suite_(k,v,o){")
js=un(js,"gx=GX[k],gy=ZG-86*vol;","gP=GS.P=S.corps&&m&&s>=0?S.corps(Q.choc!=null&&m===Q.passes[Q.passes.length-1].m?Math.min(s,Q.choc-p.t):s,m):null,gF=GS.fan=S.fan&&m&&s>=0?S.fan(s,m):null,gx=GX[k]+(gP?(k?gP.dX:gP.X)*EGT:0),gy=ZG-86*vol-(gP?(k?gP.dY:gP.Y)*EGT:0);")
js=un(js,"const sec=Q.coups.reduce((n,C)=>t>=C&&t<C+.6?n+Math.exp(-(t-C)*8)*Math.sin((t-C)*60)*5:n,0)","const sec=(Q.chocs||Q.coups.map(C=>[C,1])).reduce((n,[C,f])=>t>=C&&t<C+.6?n+f*Math.exp(-(t-C)*8)*Math.sin((t-C)*60)*5:n,0)")
js=un(js,"if(!S.vol)Q.coups.forEach((C,i)=>{if(i<1||C-Q.coups[0]>2.6)","if(Q.sols)Q.sols.forEach((C,i)=>SA[k].blessure(c,SOLX+(i%2)*9,ZF-10,t-C,96,11+i,IMPACT[k].G));else if(!S.vol)Q.coups.forEach((C,i)=>{if(i<1||C-Q.coups[0]>2.6)")
js=un(js,"if(!S.vol)Q.coups.forEach((C,i)=>{const e=t-C;if(e>=0&&e<1.6)","if(Q.sols)Q.sols.forEach((C,i)=>{const e=t-C;if(e>=0&&e<1.6)SA[k].frappe(c,[SOLX+(i%2)*9,ZF-6],e,1)});else if(!S.vol)Q.coups.forEach((C,i)=>{const e=t-C;if(e>=0&&e<1.6)")
js=un(js,"{s:TG[k],jour:gP?1-.75*gP.emb:1,lev:w(t,...Q.leve),g,casse:","{s:TG[k],jour:gP?1-.75*gP.emb:1,lev:w(t,...Q.leve),g:gP?-.4-.7*(1-(k?gP.ar:Math.max(gP.foy,gP.br))):g,casse:")
js=un(js," let R=null;if(t>Q.leve[0]&&cs<2.9)R="," if(gP&&S.fond&&cs<0){const s_=s;S.fond(c,s_,{m,gx,gy})}\n let R=null;if(t>Q.leve[0]&&cs<2.9)R=")
js=un(js,"al=w(s,b-.25,b-.05)*(1-w(s,tc+.8,tc+1.12))","al=w(s,b-.25,b-.05)*(o.pres?1-w(s,tc+.4,tc+.62):1-w(s,tc+.8,tc+1.12))")
js=un(js,"const q=m?{m,R,D:NI().pas,","const q=m?{m,R,Q,gx,gy,D:NI().pas,")
# notre esprit frappe deux fois : sous le menton, puis sur le crâne, où l'ombre se brise (lui seul : les cinq autres ont leur arme et leur coup)
if N==1:
    js=un(js,"const DC=1.17,PAS_={ar:[227,[.2,.42,206,5],[.6,.9,328,12],[1.55,1.84,374,7]],av:[280,[.84,DC-.01,458,10],[1.84,2.06,428,5]],iy:[[0,.98],[.42,.92],[.7,.86],[.92,.95],[DC,.88],[DC+.1,.85],[1.45,.87],[1.95,.97],[9,.98]],pousse:[[1,1.55,1]]};","const DC=2.02,DM=.98,PAS_={ar:[227,[.2,.42,206,5],[.56,.82,384,12],[1.2,1.42,336,5],[2.4,2.69,374,7]],av:[280,[.72,DM-.01,506,12],[1.14,1.36,468,5],[1.62,DC-.01,466,12],[2.69,2.91,428,5]],iy:[[0,.98],[.42,.96],[.66,.98],[DM,1.02],[1.14,1],[1.36,.8],[1.66,.84],[1.85,.82],[DC,.88],[DC+.1,.85],[2.3,.87],[2.8,.97],[9,.98]],deux:[[0,0],[.3,1],[2.5,1],[2.9,0]],pousse:[[1.85,2.4,1]]};")
    js=un(js,"fE([deb_,[.42,-42,-102,-2.15,-.2,.8,2,240],[.7,-48,-99,-2.35,-.27,1,2.6,238],[.98,40,-116,-1.2,.05,1.8,2,320],[DC,63,-86,-.46,.32,2.2,-6,392,1],[1.45,62,-85,-.44,.3,.9,2,397],...fin_],{cour:.25})","fE([deb_,[.38,-24,-112,.1,-.1,.7,2,240],[.62,-40,-104,.74,-.24,1,2.6,240],[.82,2,-104,.8,-.02,1.8,2,326],[DM,64,-100,-.3,.2,2.2,-6,446,1],[1.12,65,-99,-.4,.16,1,0,450],[1.36,34,-62,-1.36,.06,1.4,1,428],[1.66,-22,-72,-2.5,-.22,1,2.4,392],[1.85,30,-66,-1.36,.04,1.8,2,398],[DC,63,-86,-.46,.32,2.2,-6,400,1],[2.3,62,-85,-.44,.3,.9,2,404],[2.8,30,-108,-.9,.03,.5,1.4,398],[9.9,26,-102,-1.2,0,.3,1,396]],{cour:.25,part:[2.9,3.45]})")
    js=un(js,"const ap=u-.9;if(ap>0","if(!k)premier(c,u,E);const ap=u-(DC-.27);if(ap>0")
    js=un(js,"const E1=EK[0],","const TR0=[];/* le premier coup : la trace du bâton, l'éclat sous le menton */function premier(c,u,E){const n=16,t0=DM-.24;if(!TR0.length)for(let i=0;i<=n;i++)TR0.push(ESP.poingA(E,lp(t0,DM,i/n)));const tr=t=>{const q=w(t,t0,DM)*n,i=Math.min(n-1,Math.floor(q)),m=j=>[lp(TR0[i][j][0],TR0[i+1][j][0],q-i),lp(TR0[i][j][1],TR0[i+1][j][1],q-i)],M=m(0),Z=m(1);return[[lp(M[0],Z[0],1.06),lp(M[1],Z[1],1.06)],[lp(M[0],Z[0],.45),lp(M[1],Z[1],.45)]]};c.save();c.globalAlpha*=.4;ESP.sillage(c,u,E,t0,DM,tr,.2);c.restore();if(u>=DM&&u<DM+1.4)VI.choc(c,[TR0[n][1][0]+34,TR0[n][1][1]-10],u-DM)}\nconst E1=EK[0],")
    js=un(js,"V.reagit=u=>{","V.reagit=u_=>{const u=u_-(DC-1.17);")
# le chapiteau de gauche : deux tracés de sens contraire s'annulaient au découpage et laissaient un trou
js=un(js,"p.moveTo(x-R*1.05,Y(HV-78));p.lineTo(x+R*1.05,Y(HV-78));p.lineTo(x+R*1.5,Y(HV-10));p.lineTo(x+R*1.5,Y(HV));p.lineTo(x-R*1.5,Y(HV));p.closePath()","p.moveTo(x-R*1.05,Y(HV-78));p.lineTo(x-R*1.5,Y(HV-10));p.lineTo(x-R*1.5,Y(HV));p.lineTo(x+R*1.5,Y(HV));p.lineTo(x+R*1.5,Y(HV-10));p.lineTo(x+R*1.05,Y(HV-78));p.closePath()")
# le fantôme suit le combo quand celui-ci lui donne un geste (moteur.js, `fan`) : [sa pose, la même un instant plus tôt pour l'étoffe]
js=un(js,"const P={...(o.ok>0&&o.ok<1?OKK[i](o.ok):G[i](g))};P.der=g>-1.3&&g<1.65?G[i](g-.09):P;","const fan=i===SALLE&&!(o.ok>0)&&!(g>-1.3&&g<1.65)&&GS.fan,P={...(fan?{...Gk[i].r,...fan[0]}:o.ok>0&&o.ok<1?OKK[i](o.ok):G[i](g))};P.der=fan?{...Gk[i].r,...fan[1]}:g>-1.3&&g<1.65?G[i](g-.09):P;")
js=un(js,"calme=!(g>-1.3&&g<1.65)&&","calme=!fan&&!(g>-1.3&&g<1.65)&&")
# le feu passe derrière la colonne de gauche et ressort devant la niche
js=un(js,"if(cs>=0)VI.choc(c,frappe(k),cs,1)});","if(cs>=0)VI.choc(c,frappe(k),cs,1)});if(!k&&S.gauche&&s>=0&&cs<0)S.gauche(c,s,m,q);")
# la première salle garde la pierre du temple telle quelle : l'onde y lève aussi ses vraies dalles
js=un(js,"VI.S.te(()=>{const im=","(VI.S.te||(f=>f()))(()=>{const im=")
# la braise sous les dalles levées : un creux sombre au fond, le feu couve vers nous et rougit la tranche des dalles
js=un(js,"c.fillStyle=o.lum;c.fillRect(E0[0],y0+3,C0[0]-E0[0]+9,y1-y0);c.restore()}","{const G=c.createLinearGradient(0,y0+1,0,y1+1);G.addColorStop(0,'#1a0c18');G.addColorStop(.45,'#5e2018');G.addColorStop(.85,'#c8561f');G.addColorStop(1,'#7a2c1a');c.fillStyle=G}c.fillRect(Math.min(A0[0],E0[0])-2,y0-1,U+60,y1-y0+3);c.restore()}")
js=un(js,"K6.ligne(c,[[E[0],E[1]+ep],[C[0],C[1]+ep]],T('temple',.1),1.2);","if(o.lum&&z>3){const Y=Math.max(E[1],C[1])+ep,G=c.createLinearGradient(0,Y-ep,0,Y);G.addColorStop(0,'rgba(255,130,56,0)');G.addColorStop(1,'rgba(255,130,56,.5)');c.save();c.globalAlpha*=Math.min(1,k);K6.poly(c,[E,C,[C[0],C[1]+ep],[E[0],E[1]+ep]],G);c.restore()}K6.ligne(c,[[E[0],E[1]+ep],[C[0],C[1]+ep]],T('temple',.1),1.2);")
# les pièces du Chapitre I : la chaîne, que son module ne rendait pas encore
if 'return{outils:()=>({boulet,chaine,' not in js:js=un(js,"return{outils:()=>({boulet,ouvreP,","return{outils:()=>({boulet,chaine,ouvreP,")
# le trou de la poitrine se peint dans le torse, avant les bras, la bandoulière et la tête
js=un(js,"halo(c,...ap(A,-24,-200),44,.42*pul);","halo(c,...ap(A,-24,-200),44,.42*pul);if(p.trou&&!sil)p.trou(c,(x,y)=>ap(A,x,y));")
# la bandoulière glisse sur la hanche quand la carapace cède : elle ne barre pas le trou
js=un(js,"m1=ap(A,40+cha*.5,-186),m2=ap(V,cha,-140),sl=ap(B,-46,-121),q=","m1=ap(A,40+cha*.5+40*(p.trouK||0),-186+26*(p.trouK||0)),m2=ap(V,cha+44*(p.trouK||0),-140+46*(p.trouK||0)),sl=ap(B,-46,-121),q=")
RD=H.parents[2]
if N>1:
    js=un(js,"P=SO!=null?G.sor(SO):G.p(g==null?-9:g)","P=SO!=null?G.sor(SO):GS.P&&k===SALLE&&k?GS.P:G.p(g==null?-9:g)")
    # le détail coloré suit la pose : q[4], s'il est donné, le règle seul
    js=un(js,"const D=I.det.map(q=>[q[0],q[1],q[2],(.34+.66*arme)*","const D=I.det.map(q=>[q[0],q[1],q[2],(q[5]!=null?1:.34+.66*arme)*")
# sa fin (fin1.js, finN.js) : il vit encore après le choc, puis il se défait à sa façon (GS.chute)
js=un(js,"GS.P=S.corps&&m&&s>=0?","GS.P=(q=>cs>0&&q?GS.agonie(cs,q):q)(S.corps&&m&&s>=0?");js=un(js,"Math.min(s,Q.choc-p.t):s,m):null,gF=","Math.min(s,Q.choc-p.t):s,m):null),gF=")
js=un(js,"if(q&&actif)S.derr(","if(cs>0&&q)GS.apres(c,cs,R,q,a);if(q&&actif&&R&&R.I)S.derr(");js=un(js,"if(SA[k]&&cs>=0)VI.choc(c,frappe(k),cs,1);","if(SA[k]&&cs>=0){VI.choc(c,frappe(k),cs,1);GS.avant(c,cs,{gx})}");js=un(js,"Math.exp(-cs*8)*Math.sin(cs*60)*4:0)","Math.exp(-cs*8)*Math.sin(cs*60)*4:0)+(cs>0?GS.sec(cs):0)");js=un(js,"if(q&&actif)S.dev(","if(q&&actif&&R&&R.I)S.dev(")
js=un(js,"if(gar&&cs>0)monteeL(c,k,cs,a);","if(gar&&cs>0)monteeL(c,k,cs-GS.TF.cede-.3,a);")
js=un(js,"cs<2.9)R=","cs<GS.TF.fin)R=");js=un(js,"casse:cs>=0?cs:null,de:","chute:GS.chute,casse:cs>=0?GS.brise(cs):null,de:")
js=un(js,"fini=casse(c,O,mort,o.hit||I.coeur,{cle,","fini=(o.chute||casse)(c,O,mort,o.hit||I.coeur,{cle,I,")
js=un(js,"VI.reagit(u):{})","{...VI.reagit(u),...(cs>0&&Q.valide?GS.pas(cs,Q.valide[0]-Q.choc):{})}:{})")
# il s'écarte vers nous pendant la mort, puis revient à sa place (GS.ecart, chutes.js)
js=un(js,"a:{x:FXk(k),y:ZF}","a:{x:FXk(k)+(cs>0&&Q.valide?GS.ecart(cs,Q.valide[0]-Q.choc).x:0),y:ZF}")
# au bout, ses vraies couleurs reviennent (P.vrai, de 0 à 1)
js=un(js,"q.g.globalAlpha=.75;plein(q,'source-atop'","q.g.globalAlpha=.75*(1-.85*VR);plein(q,'source-atop'")
js=un(js,"O.g.globalCompositeOperation='color';O.g.globalAlpha=.8;","O.g.globalCompositeOperation='color';O.g.globalAlpha=.8*(1-.9*VR);")
js=un(js,"const D=I.det.map(q=>","const VR=GS.P&&k===SALLE&&GS.P.vrai||0;if(VR>.02&&!I.det.length)I.det=[[0,-200,0,GS.TEINTE,0,1]];const D=(VR>.02?I.det.concat([[0,-190,560,GS.TEINTE,VR,0]]):I.det).map(q=>")
if N>1:
    # notre esprit : un geste par salle, le choc au même instant (DC). Hache : il bondit et l'abat en retombant ; faux : du ras des dalles vers le haut ; lame : de haut en bas, jusqu'au sol
    def cles(k,debut,neuf):
        global js
        i=js.index(debut);j=js.index('...fin_]',i);js=js[:i]+neuf+js[j:]
    if N==2:
        cles(1,"[.42,-18,-126,-1.95,-.16,.7,2,242]","[.36,-10,-84,-1.7,-.2,.7,2,240],[.62,-30,-128,-2.5,-.3,1.4,2.4,268],[.96,24,-142,-1.75,-.06,2.2,2,350],[DC,66,-98,-.36,.34,2.3,-6,392,1],[1.36,60,-66,.3,.42,1.2,2,397],[1.6,58,-66,.34,.4,.9,2,397],")
        js=un(js,"if(k)ESP.arme(c,u,E);ESP.corps(c,u,E);","const bond=128*Math.sin(Math.PI*Math.pow(w(u,.5,DC),.85));c.save();c.translate(0,-bond);if(k)ESP.arme(c,u,E);ESP.corps(c,u,E);c.restore();")
        js=un(js,"if(k)ESP.entaille(c,[[b[0]-70,b[1]-[0,46,-40,-4,40,-30][k]],[b[0],b[1]],[b[0]+80,b[1]+[0,60,-60,-22,56,-62][k]]],cs,13);","if(k)ESP.entaille(c,[[b[0]-172,b[1]-120],[b[0]-168,b[1]-30],[b[0]-150,b[1]+70]],cs,13);")
    if N==3:
        cles(2,"[.42,-34,-84,-3.5,-.12,.7,2,240]","[.4,-6,-86,.7,-.06,.7,2,240],[.72,-46,-74,2.2,-.24,1,2.4,238],[.98,14,-70,1.35,-.02,1.9,3,322],[DC,64,-104,-.5,.28,2.4,-6,392,1],[1.4,34,-146,-1.7,.04,1.6,-2,397],[1.62,30,-146,-1.78,.02,.9,0,397],")
    if N==4:
        cles(3,"[.42,-20,-100,-.42,-.12,.6,1.6,238]","[.42,-18,-124,-1.7,-.14,.6,1.6,238],[.74,-26,-142,-2.1,-.24,1,2.2,226],[.99,34,-140,-1.3,.02,1.9,2,262],[DC,70,-112,-.5,.26,2.4,-6,304,1],[1.36,58,-58,.62,.44,1.4,2,309],[1.62,56,-58,.66,.42,.9,2,309],")
        js=un(js,"if(k)ESP.entaille(c,[[b[0]-70,b[1]-[0,46,-40,-4,40,-30][k]],[b[0],b[1]],[b[0]+80,b[1]+[0,60,-60,-22,56,-62][k]]],cs,13);","if(k)ESP.entaille(c,[[b[0]-46,b[1]-150],[b[0]-66,b[1]],[b[0]-92,b[1]+170]],cs,13);")
    if N==5:
        cles(4,"[.42,-30,-92,-2.7,-.16,.7,2,242]","[.36,-20,-110,-1.2,-.12,.7,2,242],[.62,-34,-126,-3.4,-.22,1.2,2.2,250],[.8,-10,-150,-6.2,-.1,1.9,2.4,300],[DC,72,-96,-7.1,.3,2.4,-6,392,1],[1.3,-10,-92,-7.5,-.2,2.2,2,330],[1.6,-22,-88,-7.6,-.24,.9,2,300],")
def bout(t,a,b):i=t.index(a);return t[i:t.index(b,i)]
CH=lambda c,f:(RD/'chapters'/c/'src/js'/f).read_text(encoding='utf-8')
PIECES=''  # les pièces du chapitre de chaque géant, lues dans ses sources, jamais recopiées
if N==2:
    # le geste, la cloche, le battant et le cœur viennent du combo ; la coque s'ouvre dans le corps, avec les pièces du chapitre (trou de la rage, roues, barreaux)
    js=un(js,"BLC={niv:()=>0}","OUV2={o:0},BLC={niv:()=>0}");js=un(js,"RPR={cage:()=>0}","RPR={cage:(c,k)=>OUV2.o>.02?(OUV2.barres(c,k),1):0}")
    js=un(js,"{S,ANCIEN,CRANS,","{S,ANCIEN,CRANS,OUV2,");js=un(js,"const n=BLC.niv()>1,H=n?HOLE2:HOLE,k=n?.78:.88;pose(c,CH,-.12-q.ps*TORS,COEUR_V,()=>{","const n=BLC.niv()>1||OUV2.o>.02,H=n?HOLE2:HOLE,k=n?.78:.88;pose(c,CH,-.12-q.ps*TORS,COEUR_V,()=>{c.scale(1+.22*OUV2.o,1+.3*OUV2.o);")
    js=un(js,"const ancien=(g,P,t,u)=>{","const ancien=(g,P,t,u)=>{if(P.combo)return G2.dessine(g,P,t);")
if N in(2,4):
    # la vraie vague du Chapitre II : l'Ancien la lâche, le Scribe la recopie à l'encre (vague2.js)
    a=CH('ch2-silent-bells','36-ancien-sorts.js');v=a.index('function vague(');v=a.index('\n',v)
    b=CH('ch2-silent-bells','49-sur-dome.js');d=CH('ch2-silent-bells','38-spells.js')
    PIECES="const A2=(()=>{const GY=424,clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,k)=>a+(b-a)*k;"+a[a.index('const PI='):v]+bout(a,'const GLA=','\nfunction toll')+'\nconst ANCIEN=BOSS.ch2.ANCIEN;'+bout(a,'const NU=','\nconst HUL=')+";return{vague,onde,son,gerbe,ecailles,goutte,croissant,trait,GLA,ROU}})();\n"
    PIECES+="const D2=(()=>{const {cl,lp}=OM,PI=Math.PI,TAU=PI*2,G=424,R=RD,Z={marge:3,sol:11,pied:46,bosse:30,pente:.66,fond:26};let E={k:0,z:1,r:R,X:HX,pa:null};const etat=()=>E,TL=new Map(),NV={reserve:m=>m,toile:(w,h)=>{const e=document.createElement('canvas');e.width=w;e.height=h;return e}};"+bout(b,'function coupe(','\nconst sur=')+'\n'+bout(b,'const PROF=','/* la vague du Phare')+bout(b,'const vague=','\n/* les vagues des phases')+";return{met:e=>E={X:HX,r:R,pa:null,...e},vague,coupe}})();\n"
if N==2:
    PIECES+="const B2=(()=>{let ctx=null;"+bout(d,'const CALE_FX=','/* clou forg')+";return{planche:(c,x,y,a,L)=>{ctx=c;plancheCale(x,y,a,L)}}})();\n"
if N==6:  # le Dragon
    # la pose vient du combo ; son poitrail s'ouvre dans le corps, avant l'aile, la patte et le cou ; la plaie est celle du Chapitre VI
    js=un(js,"const dragon=(g,P,t)=>{","const dragon=(g,P,t)=>{if(P.combo)return G6.dessine(g,P,t);")
    js=un(js,"...{NR,NO,DN}}","...{NR,NO,DN,BL,K6}}")
    js=un(js,"ar(DN.HA,184,P.kx,P.ky,0,[214,-22-5*bt]);","ar(DN.HA,184,P.kx,P.ky,0,[214,-22-5*bt]);if(P.poi)P.poi(c,b);")
    # en vol, son ombre au sol s'en va avec lui
    js=un(js,"else{c.save();c.globalAlpha*=so;{const W=G.h*.62*s*","else{c.save();c.globalAlpha*=so*(o.omb==null?1:o.omb);{const W=G.h*.62*s*")
    js=un(js,"{s:TG[k],jour:gP?1-.75*gP.emb:1,","{s:TG[k],omb:gP?gP.omb:1,jour:gP?1-.75*gP.emb:1,")
    # marteler : le geste et le bouclier du jeu (LB.marteler), à la place de l'ancien
    k=js.index("if(g.k==='marteler'&&s>=g.t-.1");js=js[:k]+"if(g.k==='marteler')MT.veille(c,x,a,s,g,op,apres,f=>arr=f,p=>pose=p);"+js[js.index("\n",k):]
    js=un(js,"const X=x+(an?0:0);","const X=x+(op.dx||0);")
    # sous les dalles levées, la lumière de la salle et non la braise du Colosse
    for a,b in [("'#1a0c18'","'#0c0718'"),("'#5e2018'","'#2c1a58'"),("'#c8561f'","'#8a5ae0'"),("'#7a2c1a'","'#46307e'"),("'rgba(255,130,56,0)'","'rgba(168,120,240,0)'"),("'rgba(255,130,56,.5)'","'rgba(168,120,240,.5)'")]:js=un(js,a,b)
    PIECES=M.rd('shared/js/39-marteler.js')
if N==3:
    # le cerf entier du chapitre : son poitrail s'ouvre (le trou de sa dernière partie), il galope ; les pièces de ses sorts viennent de 47-p3-sorts.js
    js=un(js,"  if(S.open>0){/* l'écorce du poitrail","  if(S.trou)S.trou(c,tb([-66,-220]));\n  if(S.open>0){/* l'écorce du poitrail")
    js=un(js,"const cerf=(g,P,t,u)=>{","const cerf=(g,P,t,u)=>{if(P.combo)return G3.dessine(g,P,t);")
    f=CH('ch3-hollow-roots','48-p3-fx.js')
    # le premier arbre passe devant les sorts jusqu'à son chapiteau
    js=un(js,"p.moveTo(x-r*1.02,Y(260));p.lineTo(x+r*1.02,Y(260));","p.moveTo(x-r*1.02,Y(372));p.lineTo(x+r*1.02,Y(372));")
    PIECES="const A3=(()=>{const {B3,BN}=BOSS.ch3,TAU=Math.PI*2,lerp=(a,b,k)=>a+(b-a)*k,GYW=ZV,VX=HX,DOME=RD,STX=700;"+'const RGT={'+bout(CH('ch3-hollow-roots','06-tables.js'),'grow:',',')+'};\n'+bout(f,'const LEAF=','\n')+'\n'+bout(f,'const LEAFV=','\n')+'\n'+bout(f,'const IVY=','\n')+'\n'+CH('ch3-hollow-roots','47-p3-sorts.js')+"\nreturn{...SORTS3({LEAF,LEAFV,IVY,VX,GYW,DOME,MOUTH:[480,260],STX,STY:474,CX:700,CY:498,bzAt:(a,m,b,u)=>[(1-u)*(1-u)*a[0]+2*u*(1-u)*m[0]+u*u*b[0],(1-u)*(1-u)*a[1]+2*u*(1-u)*m[1]+u*u*b[1]]}),LEAF,LEAFV}})();\n"
if N==4:
    # la bure se fend au milieu du corps, du col à l'ourlet ; ses pièces d'encre et ses livres viennent de 47-p3-sorts.js
    js=un(js,"c.drawImage(Q.pele,p[0],p[1],p[2],p[3])}","c.drawImage(Q.pele,p[0],p[1],p[2],p[3])}if(S5.fend)S5.fend(c);")
    js=un(js,"const scribe=(g,P,t)=>{","const scribe=(g,P,t)=>{if(P.combo)return G4.dessine(g,P,t);")
    f=CH('ch4-frostbound','47-p3-sorts.js')
    A4="const A4=(()=>{const FXC=LB.fx,K_=K4.T;"+bout(CH('ch4-frostbound','46-p3-signes.js'),'const GLY=','\n')+'\n'+bout(f,'const S3=','/* ---------- traits')+bout(f,'const glyph=','\n')+'\n'+bout(f,'const morceau=','\n')+'\n'+bout(f,'const pearl=','\n')+'\n'+bout(f,'const gros=','\n')+'\n'+bout(f,'const jawBook=','const skimBook=')+"return{S3,glyph,morceau,pearl,gros,jawBook,quill,K4}})();"
    js=un(js,"return{scribe,GE3,SC4,S5,shark,finCut}})();",A4+"return{scribe,GE3,SC4,S5,shark,finCut,A4}})();")
if N==5:
    # le corps entier du chapitre ; son dos s'ouvre seul, le reste de l'armure tient (dosO)
    js=un(js,"const desench=(g,P,t)=>{","const desench=(g,P,t)=>{if(P.combo)return G5.dessine(g,P,t);")
    js=un(js,"D(c,bl>1?Q.dos2:Q.dos,0,b);if(bl>1)fond(","D(c,bl>1||o.dosO?Q.dos2:Q.dos,0,b);if(bl>1||o.dosO)fond(")
    js=un(js,"if(dos&&bl>1)for(","if(dos&&(bl>1||o.dosO))for(");js=un(js,"D(c,bl>1?Q.flanc2:Q.flanc,0,b)","D(c,bl>1||o.dosO?Q.flanc2:Q.flanc,0,b)")
    js=un(js,"const GT=(()=>{","const CHOCS={on:0},C5F={};const GT=(()=>{")
    # ses deux chaînes : relevées à chaque image, et rendues à sa chute au moment du choc (elles cassent à leur attache)
    js=un(js,"const pend=(c,m,l,n,s,v,w,sol,d)=>{","const PEND={on:1,L:[]};const pend=(c,m,l,n,s,v,w,sol,d)=>{PEND.L.push([m,l,n,s,w]);if(!PEND.on)return;")
    js=un(js,"return{agrippe,cubi:","return{pose,PEND,agrippe,cubi:")
# le feu, les explosions, la poussière, les coups : la matière commune (LB.matiere), sous les noms des combos
F6=own('matiere7.js')+'\n';jeu1=own('jeu1.js')
if N==6:
    # le jet du dragon, lu dans les sources du Chapitre VI
    def c6(f,neuf):
        q='chapters/ch6-the-breach/src/js/'+f;t=(RD/q).read_text(encoding='utf-8')
        if neuf in t:return t
        import subprocess;return subprocess.run(['git','show','f1adb6c^:'+q],cwd=RD,capture_output=True,text=True,check=True).stdout  # le Chapitre VI d'avant les effets communs (PR 688)
    ma=c6('17-masse.js','un ton : les gammes');pu=c6('17-pousse.js','const choc6');vi=c6('17-victoire.js','flammeJ(');el=c6('18-elements.js','PAL_F');mo=c6('15-moteur.js','const filet=')
    # le souffle du dragon garde la lumière du Chapitre VI : les mêmes pièces que F6, dans leur propre rampe, plus son jet et ses éclats, sans l'étoile du front
    p3=c6('19-plans-p3.js','const PUCE_O=')
    F6N="const J6=(()=>{const {poly,cale,TAU,cl,ez,lp,T,brise,lueur}=K6,PI=Math.PI,H2=F6.H2,S01=(t,a,d)=>cl((t-a)/d),ORL='255,196,104';\n"+'\n'.join([bout(vi,'const GO=','const ORL'),bout(ma,'/* un ton : les gammes','const MASSE='),bout(ma,'const grainsM=','const flocM='),"const bandeC=(c,P,t,v,f,nf,tn,large)=>LB.passe.voiles(c,P,t,GAMME6(tn||'etole'),v,f,nf,large);\n",bout(el,'const PAL_F=','/* la colonne'),bout(pu,'const repere=','const POUSSE='),un(bout(pu,'const jetFeu=','/* flammèches laissées'),"LB.fx.etoile(c,F[0],F[1],(17+24*q)*k*(1+.4*pr),7,t*6,'#fffaf0',.36)",''),bout(mo,'const puls=','\n'),bout(mo,'const filet=','\n'),bout(vi,'const entre=','\n'),bout(p3,'const ECLATS_O=','const PUCE_O=')+bout(p3,'const PUCE_O=',',PUCE_F=')+';'])+"\nreturn{H2,masse,bandeC,jetFeu,tient,entre,choc6,buteV,largeV,choqueV,PUCE_O,lueur}})();\n"
    PIECES+=F6N
JEU=F6
i=js.index(M.own('scenes.js').split('\n',1)[0]);js=js[:i]+JEU+PIECES+'\n'.join(own(f).replace('/*JEU1*/',jeu1 if f=='combo1.js' else '').replace('EGT=1.02*TG[0]','EGT=1.02*TG[0]' if N==1 else 'EGT=GO.L[SALLE].s*TG[SALLE]') for f in ['gestes1.js','combo1.js','combo2.js']+(['chutes.js','fin1.js'] if N==1 else ['effets.js','moteur.js','chutes.js']+(['vague2.js'] if N in(2,4) else [])+[f'geant{N}.js',f'combos{N}.js']+(['fin6.js'] if N==6 else ['fins.js',f'fin{N}.js']))+['suite6.js'])+'\n'+js[i:]
a="{const G=['l0','s0a','s0b','salle']";i=js.index(a);j=js.index("PLANS[0].lab='L’arrêt complet'}",i)+len("PLANS[0].lab='L’arrêt complet'}")
js=js[:i]+"{const V=PLANS.find(p=>p.id==='salle');PLANS.length=0;PLANS.push(...SO7[SALLE].map((_,v)=>planCombo(SALLE,v)))}"+js[j:]
import base64
def cuites():return M.cuites() if N==1 else 'window.CUITES={%d:"data:image/webp;base64,%s"};'%(N,base64.b64encode((MO/'cuites'/f'{N}.webp').read_bytes()).decode())
def sons():  # la musique de cette salle seulement
    if N==1 or '--muet' in sys.argv or not M.SON.exists():return M.sons()
    return '['+','.join('"'+base64.b64encode((M.SON/f'c7-p1-{N}.mp3').read_bytes()).decode()+'"' if i==N-1 else 'null' for i in range(7))+']'
def page():
    p=M.own('page.html');T='Chapitre VII · Phase I · Les combos '+TITRE
    assert p.count('Chapitre VII · Phase I · La montée')==2;p=p.replace('Chapitre VII · Phase I · La montée',T)
    # le résultat, geste par geste : un bouton « Raté » pour chaque action du combo
    p=un(p,'<span class="sep"></span><button data-r="0">Réussi</button><button data-r="1">Raté une fois</button></div>','</div><div class="bar" id="res"></div>')
    p=un(p,'<div class="bar" id="six"><b>Tour du Chapitre VI</b><button data-s="1">Gardée</button><button data-s="0">Sacrifiée</button></div>','')
    p=un(p,"const va=(i,garde)=>{cur=i;","const resultat=()=>{const N=PL.plans[cur].noms();if(PL.ET.rate>N.length)PL.ET.rate=0;const B=['Réussi'].concat(N);$('#res').innerHTML='<b>Résultat</b>';B.forEach((n,r)=>{const b=document.createElement('button');b.textContent=n;b.classList.toggle('on',r===PL.ET.rate);b.onclick=()=>{PL.ET.rate=r;va(cur)};$('#res').appendChild(b)})};\nconst va=(i,garde)=>{if(cur!==i)PL.ET.rate=0;cur=i;resultat();")
    p=un(p,"va(1);PL.pret=1","va(0);PL.pret=1")
    return p
if __name__=='__main__':
    A=[a for a in sys.argv[1:] if a[0]!='-'];out=pathlib.Path(A[0]) if A else H.parent/f'c7-combos-{NOM}.html'
    out.write_text(page().replace('/*FONTS*/',M.rd('build/fonts.css')).replace('/*SONS*/null',sons(),1).replace('/*CUITES*/',cuites(),1).replace('/*JS*/',js,1),encoding='utf-8');print(out,out.stat().st_size)
