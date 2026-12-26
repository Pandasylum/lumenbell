#!/usr/bin/env python3
"""Planche des combos de la montée (C7, phase I), salle du Colosse. Usage : python3 build.py [sortie] [--muet].
Reprend tels quels la salle, les personnages et les outils de src-c7-montee (rien n'y est modifié ni recopié) ; les crochets posés ici ne servent qu'à cette page."""
import sys,pathlib,importlib.util
sys.dont_write_bytecode=True
H=pathlib.Path(__file__).resolve().parent;MO=H.parent/'src-c7-montee'
if '--salle1' not in sys.argv:sys.argv.append('--salle1')  # la salle du Colosse seule : son image, sa musique
sp=importlib.util.spec_from_file_location('montee',MO/'build.py');M=importlib.util.module_from_spec(sp);sp.loader.exec_module(M)
own=lambda f:(H/f).read_text(encoding='utf-8');un=M.un;js=M.js
# le Colosse : un geste par action (gestes1.js), au lieu du seul coup de marteau
js=un(js,"const colosse=(g,P,t)=>{","const colosse=(g,P,t)=>{if(GS.P&&P.D==null)return GS.dessine(g,t);")
js=un(js,"return{outils:()=>({ouvreP,","return{outils:()=>({boulet,ouvreP,")
# la chaîne tenue en main n'est plus fondue dans l'ombre du corps
js=un(js,"const G=g.createRadialGradient(S[0],S[1],16,S[0],S[1],105);","const G=g.createRadialGradient(S[0],S[1],o.pres?3:16,S[0],S[1],o.pres?16:105);")
# son corps embrasé garde sa matière : pas de halo par-dessus
js=un(js,"LB.da.glow(c,p[0],p[1],q[2]*2.2*s*(.8+.4*arme),q[3],a)","LB.da.glow(c,p[0],p[1],q[2]*2.2*s*(.8+.4*arme),q[3],a*(q[5]==null?1:q[5]*q[4]))")
js=un(js,"(SO!=null?w(SO,3.15,3.6):1)]);if(D.some","(SO!=null?w(SO,3.15,3.6):1)*(q[5]==null?1:q[4])]);if(D.some")
js=un(js,"{s:TG[k],jour:1,","{s:TG[k],jour:gP?1-.75*gP.emb:1,")
# une garde levée pour rien : aucun coup ne la touche
js=un(js,"an=CN.corpsGarde(t0,d>=0?d:-1,g.pf);","an=CN.corpsGarde(t0,d>=0&&!g.vide?d:-1,g.pf);")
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
js=un(js,"gx=GX[k],gy=ZG-86*vol;","gP=GS.P=S.corps&&m&&s>=0?S.corps(Q.choc!=null&&m===Q.passes[Q.passes.length-1].m?Math.min(s,Q.choc-p.t):s,m):null,gx=GX[k]+(gP?gP.X*EGT:0),gy=ZG-86*vol-(gP?gP.Y*EGT:0);")
js=un(js,"const sec=Q.coups.reduce((n,C)=>t>=C&&t<C+.6?n+Math.exp(-(t-C)*8)*Math.sin((t-C)*60)*5:n,0)","const sec=(Q.chocs||Q.coups.map(C=>[C,1])).reduce((n,[C,f])=>t>=C&&t<C+.6?n+f*Math.exp(-(t-C)*8)*Math.sin((t-C)*60)*5:n,0)")
js=un(js,"if(!S.vol)Q.coups.forEach((C,i)=>{if(i<1||C-Q.coups[0]>2.6)","if(Q.sols)Q.sols.forEach((C,i)=>S1.blessure(c,SOLX+(i%2)*9,ZF-10,t-C,96,11+i,IMPACT[0].G));else if(!S.vol)Q.coups.forEach((C,i)=>{if(i<1||C-Q.coups[0]>2.6)")
js=un(js,"if(!S.vol)Q.coups.forEach((C,i)=>{const e=t-C;if(e>=0&&e<1.6)","if(Q.sols)Q.sols.forEach((C,i)=>{const e=t-C;if(e>=0&&e<1.6)S1.frappe(c,[SOLX+(i%2)*9,ZF-6],e,1)});else if(!S.vol)Q.coups.forEach((C,i)=>{const e=t-C;if(e>=0&&e<1.6)")
js=un(js,"{s:TG[k],jour:gP?1-.75*gP.emb:1,lev:w(t,...Q.leve),g,casse:","{s:TG[k],jour:gP?1-.75*gP.emb:1,lev:w(t,...Q.leve),g:gP?-.4-.7*(1-Math.max(gP.foy,gP.br)):g,casse:")
js=un(js," let R=null;if(t>Q.leve[0]&&cs<2.9)R="," if(gP&&S.fond&&cs<0){const s_=s;S.fond(c,s_,{m,gx,gy})}\n let R=null;if(t>Q.leve[0]&&cs<2.9)R=")
js=un(js,"al=w(s,b-.25,b-.05)*(1-w(s,tc+.8,tc+1.12))","al=w(s,b-.25,b-.05)*(o.pres?1-w(s,tc+.4,tc+.62):1-w(s,tc+.8,tc+1.12))")
js=un(js,"const q=m?{m,R,D:NI().pas,","const q=m?{m,R,Q,gx,gy,D:NI().pas,")
# notre esprit frappe deux fois : sous le menton, puis sur le crâne, où l'ombre se brise
js=un(js,"const DC=1.17,PAS_={ar:[227,[.2,.42,206,5],[.6,.9,328,12],[1.55,1.84,374,7]],av:[280,[.84,DC-.01,458,10],[1.84,2.06,428,5]],iy:[[0,.98],[.42,.92],[.7,.86],[.92,.95],[DC,.88],[DC+.1,.85],[1.45,.87],[1.95,.97],[9,.98]],pousse:[[1,1.55,1]]};","const DC=2.02,DM=.98,PAS_={ar:[227,[.2,.42,206,5],[.56,.82,384,12],[1.2,1.42,336,5],[2.4,2.69,374,7]],av:[280,[.72,DM-.01,506,12],[1.14,1.36,468,5],[1.62,DC-.01,466,12],[2.69,2.91,428,5]],iy:[[0,.98],[.42,.96],[.66,.98],[DM,1.02],[1.14,1],[1.36,.8],[1.66,.84],[1.85,.82],[DC,.88],[DC+.1,.85],[2.3,.87],[2.8,.97],[9,.98]],deux:[[0,0],[.3,1],[2.5,1],[2.9,0]],pousse:[[1.85,2.4,1]]};")
js=un(js,"fE([deb_,[.42,-42,-102,-2.15,-.2,.8,2,240],[.7,-48,-99,-2.35,-.27,1,2.6,238],[.98,40,-116,-1.2,.05,1.8,2,320],[DC,63,-86,-.46,.32,2.2,-6,392,1],[1.45,62,-85,-.44,.3,.9,2,397],...fin_],{cour:.25})","fE([deb_,[.38,-24,-112,.1,-.1,.7,2,240],[.62,-40,-104,.74,-.24,1,2.6,240],[.82,2,-104,.8,-.02,1.8,2,326],[DM,64,-100,-.3,.2,2.2,-6,446,1],[1.12,65,-99,-.4,.16,1,0,450],[1.36,34,-62,-1.36,.06,1.4,1,428],[1.66,-22,-72,-2.5,-.22,1,2.4,392],[1.85,30,-66,-1.36,.04,1.8,2,398],[DC,63,-86,-.46,.32,2.2,-6,400,1],[2.3,62,-85,-.44,.3,.9,2,404],[2.8,30,-108,-.9,.03,.5,1.4,398],[9.9,26,-102,-1.2,0,.3,1,396]],{cour:.25,part:[2.9,3.45]})")
js=un(js,"const ap=u-.9;if(ap>0","if(!k)premier(c,u,E);const ap=u-(DC-.27);if(ap>0")
js=un(js,"const E1=EK[0],","const TR0=[];/* le premier coup : la trace du bâton, l'éclat sous le menton */function premier(c,u,E){const n=16,t0=DM-.24;if(!TR0.length)for(let i=0;i<=n;i++)TR0.push(ESP.poingA(E,lp(t0,DM,i/n)));const tr=t=>{const q=w(t,t0,DM)*n,i=Math.min(n-1,Math.floor(q)),m=j=>[lp(TR0[i][j][0],TR0[i+1][j][0],q-i),lp(TR0[i][j][1],TR0[i+1][j][1],q-i)],M=m(0),Z=m(1);return[[lp(M[0],Z[0],1.06),lp(M[1],Z[1],1.06)],[lp(M[0],Z[0],.45),lp(M[1],Z[1],.45)]]};c.save();c.globalAlpha*=.4;ESP.sillage(c,u,E,t0,DM,tr,.2);c.restore();if(u>=DM&&u<DM+1.4)VI.choc(c,[TR0[n][1][0]+34,TR0[n][1][1]-10],u-DM)}\nconst E1=EK[0],")
js=un(js,"V.reagit=u=>{","V.reagit=u_=>{const u=u_-(DC-1.17);")
# le chapiteau de gauche : deux tracés de sens contraire s'annulaient au découpage et laissaient un trou
js=un(js,"p.moveTo(x-R*1.05,Y(HV-78));p.lineTo(x+R*1.05,Y(HV-78));p.lineTo(x+R*1.5,Y(HV-10));p.lineTo(x+R*1.5,Y(HV));p.lineTo(x-R*1.5,Y(HV));p.closePath()","p.moveTo(x-R*1.05,Y(HV-78));p.lineTo(x-R*1.5,Y(HV-10));p.lineTo(x-R*1.5,Y(HV));p.lineTo(x+R*1.5,Y(HV));p.lineTo(x+R*1.5,Y(HV-10));p.lineTo(x+R*1.05,Y(HV-78));p.closePath()")
# le feu passe derrière la colonne de gauche et ressort devant la niche
js=un(js,"if(cs>=0)VI.choc(c,frappe(k),cs,1)});","if(cs>=0)VI.choc(c,frappe(k),cs,1)});if(S.gauche&&s>=0&&cs<0)S.gauche(c,s,m,q);")
# la première salle garde la pierre du temple telle quelle : l'onde y lève aussi ses vraies dalles
js=un(js,"VI.S.te(()=>{const im=","(VI.S.te||(f=>f()))(()=>{const im=")
# la braise sous les dalles levées : un creux sombre au fond, le feu couve vers nous et rougit la tranche des dalles
js=un(js,"c.fillStyle=o.lum;c.fillRect(E0[0],y0+3,C0[0]-E0[0]+9,y1-y0);c.restore()}","{const G=c.createLinearGradient(0,y0+1,0,y1+1);G.addColorStop(0,'#1a0c18');G.addColorStop(.45,'#5e2018');G.addColorStop(.85,'#c8561f');G.addColorStop(1,'#7a2c1a');c.fillStyle=G}c.fillRect(Math.min(A0[0],E0[0])-2,y0-1,U+60,y1-y0+3);c.restore()}")
js=un(js,"K6.ligne(c,[[E[0],E[1]+ep],[C[0],C[1]+ep]],T('temple',.1),1.2);","if(o.lum&&z>3){const Y=Math.max(E[1],C[1])+ep,G=c.createLinearGradient(0,Y-ep,0,Y);G.addColorStop(0,'rgba(255,130,56,0)');G.addColorStop(1,'rgba(255,130,56,.5)');c.save();c.globalAlpha*=Math.min(1,k);K6.poly(c,[E,C,[C[0],C[1]+ep],[E[0],E[1]+ep]],G);c.restore()}K6.ligne(c,[[E[0],E[1]+ep],[C[0],C[1]+ep]],T('temple',.1),1.2);")
# les pièces du Chapitre I : la chaîne, que son module ne rendait pas encore
js=un(js,"return{outils:()=>({boulet,ouvreP,","return{outils:()=>({boulet,chaine,ouvreP,")
# le trou de la poitrine se peint dans le torse, avant les bras, la bandoulière et la tête
js=un(js,"halo(c,...ap(A,-24,-200),44,.42*pul);","halo(c,...ap(A,-24,-200),44,.42*pul);if(p.trou&&!sil)p.trou(c,(x,y)=>ap(A,x,y));")
# la bandoulière glisse sur la hanche quand la carapace cède : elle ne barre pas le trou
js=un(js,"m1=ap(A,40+cha*.5,-186),m2=ap(V,cha,-140),sl=ap(B,-46,-121),q=","m1=ap(A,40+cha*.5+40*(p.trouK||0),-186+26*(p.trouK||0)),m2=ap(V,cha+44*(p.trouK||0),-140+46*(p.trouK||0)),sl=ap(B,-46,-121),q=")
RD=H.parents[2]
def bout(t,a,b):i=t.index(a);return t[i:t.index(b,i)]
# le feu et les explosions : la matière du Chapitre VI, lue dans ses sources, aux tons du feu du Colosse
def c6(f,neuf):
    q='chapters/ch6-the-breach/src/js/'+f;t=(RD/q).read_text(encoding='utf-8')
    if neuf in t:return t
    import subprocess;return subprocess.run(['git','show','origin/claude/project-thread-vbk8m0:'+q],cwd=RD,capture_output=True,text=True,check=True).stdout  # tant que la PR 678 n'est pas dans main
ma=c6('17-masse.js','un ton : les gammes');pu=c6('17-pousse.js','const choc6');vi=c6('17-victoire.js','flammeJ(');el=c6('18-elements.js','PAL_F');mo=c6('15-moteur.js','const filet=')
F6="""const F6=(()=>{const {poly,cale,TAU,cl,ez,lp}=K6,PI=Math.PI,H2=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)},S01=(t,a,d)=>cl((t-a)/d);
/* une seule rampe, de la suie prune au blanc ; 'lum' et 'or', les deux lumières du Chapitre VI, y tombent */const GF=[[0,34,17,42],[.16,92,30,36],[.34,176,58,28],[.52,238,122,42],[.74,255,190,96],[.9,255,232,176],[1,255,250,236]],TO=(v,a)=>{let i=0;while(i<GF.length-2&&v>GF[i+1][0])i++;const A=GF[i],B=GF[i+1],k=cl((v-A[0])/(B[0]-A[0]));return`rgba(${[1,2,3].map(j=>Math.round(lp(A[j],B[j],k))).join()},${a==null?1:a})`},T=(r,v,a)=>r==='feu'||r==='or'||r==='lum'?TO(r==='or'?.3+.7*v:v,a):K6.T(r,v,a);
"""+'\n'.join([bout(ma,'/* un ton : les gammes','const MASSE='),bout(ma,'const grainsM=','const flocM='),bout(ma,'function bandeC(','const JET='),bout(el,'const PAL_F=','/* la colonne'),bout(pu,'const flammeJ=','/* ce qui rejaillit'),bout(pu,'const choc6=','const POUSSE='),bout(vi,'const boule6=','/* des crocs'),bout(mo,'const filet=','\n')])+"""
return{T,H2,masse,grainsM,bandeC,flammeJ,foyer6,choc6,boule6,filet}})();
"""
JEU=F6
i=js.index(M.own('scenes.js').split('\n',1)[0]);js=js[:i]+JEU+'\n'.join(own(f).replace('/*JEU1*/',own('jeu1.js') if f=='combo1.js' else '') for f in ['gestes1.js','combo1.js','combo2.js','suite6.js'])+'\n'+js[i:]
a="{const G=['l0','s0a','s0b','salle']";i=js.index(a);j=js.index("PLANS[0].lab='L’arrêt complet'}",i)+len("PLANS[0].lab='L’arrêt complet'}")
js=js[:i]+"{const V=PLANS.find(p=>p.id==='salle');PLANS.length=0;PLANS.push(planCombo(0),planCombo(1))}"+js[j:]
def page():
    p=M.own('page.html');T='Chapitre VII · Phase I · Les combos du Colosse'
    assert p.count('Chapitre VII · Phase I · La montée')==2;p=p.replace('Chapitre VII · Phase I · La montée',T)
    # le résultat, geste par geste : un bouton « Raté » pour chaque action du combo
    p=un(p,'<span class="sep"></span><button data-r="0">Réussi</button><button data-r="1">Raté une fois</button></div>','</div><div class="bar" id="res"></div>')
    p=un(p,'<div class="bar" id="six"><b>Tour du Chapitre VI</b><button data-s="1">Gardée</button><button data-s="0">Sacrifiée</button></div>','')
    p=un(p,"const va=(i,garde)=>{cur=i;","const resultat=()=>{const N=PL.plans[cur].noms();if(PL.ET.rate>N.length)PL.ET.rate=0;const B=['Réussi'].concat(N);$('#res').innerHTML='<b>Résultat</b>';B.forEach((n,r)=>{const b=document.createElement('button');b.textContent=n;b.classList.toggle('on',r===PL.ET.rate);b.onclick=()=>{PL.ET.rate=r;va(cur)};$('#res').appendChild(b)})};\nconst va=(i,garde)=>{if(cur!==i)PL.ET.rate=0;cur=i;resultat();")
    p=un(p,"va(1);PL.pret=1","va(0);PL.pret=1")
    return p
if __name__=='__main__':
    A=[a for a in sys.argv[1:] if a[0]!='-'];out=pathlib.Path(A[0]) if A else H.parent/'c7-combos-colosse.html'
    out.write_text(page().replace('/*FONTS*/',M.rd('build/fonts.css')).replace('/*SONS*/null',M.sons(),1).replace('/*CUITES*/',M.cuites(),1).replace('/*JS*/',js,1),encoding='utf-8');print(out,out.stat().st_size)
