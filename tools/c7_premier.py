#!/usr/bin/env python3
"""C7, phase II : porte dans le jeu le Premier et le sommet validés (docs/planches/src-c7-p2), sans les recopier à la main.
Usage : ACORN=<dossier de node_modules/acorn> python3 tools/c7_kit.py [--cuire] (l'Umbryn et le kit commun se refont avec lui)
bruts() assemble la planche (build.py) et y pose ses crochets ; c7_kit.py écrit chapters/ch7-the-first-bell/src/js/11-premier.js. --cuire repeint aussi le sommet (images/7 à 9.webp).
Ne pas retoucher ce fichier à la main : changer la planche ou un crochet d'ici, puis relancer."""
import sys,re,json,subprocess,pathlib,importlib.util,tempfile
sys.dont_write_bytecode=True
R=pathlib.Path(__file__).resolve().parents[1];P2=R/'docs/planches/src-c7-p2';C7=R/'chapters/ch7-the-first-bell';T=pathlib.Path(tempfile.mkdtemp())
PIECES=['kit2.js','effets.js','manteau.js','armes.js','impacts.js','contres.js','sorts.js','finir.js','rages.js','entree.js']
RACINES='SORTS,SL,VIF,MA,EA,IMP_,EF,US,PR,ARM,corps,premier,choc,poudre,lache,piste,w,sm,B0,AV0,AR0,GY,HX,PX,GARDE,RD,BLC,CLB,H0,SAUT,EC,CL_,sol,rage,RET,HACHE,acheve,regle,pareC,MA_,frontM,BUTE,cadre1,VO,NO,dire,EPR,VT,VP,versFond,versMil'.split(',')
# les pièces du décor qui bougent à part, dans l'image 9 : nom -> [calque, x, y, largeur, hauteur, échelle, place x, place y]
DECOUPE={'g':['cadre',0,0,145,645,1.4,0,0],'d':['cadre',1260,0,40,670,1.4,210,0],'t':['tours',0,236,1300,160,1.6,0,945],'b':['cloche',0,0,270,280,2.2,280,0]}
def un(s,x,y,n=1):
    assert s.count(x)==n,(s.count(x),x[:90]);return s.replace(x,y)
# Les étapes qui suivent servent aussi à la phase III (tools/c7_umbryn.py), dont la planche reprend tout ce combat. FERME_, donné par c7_kit.py : le puits est scellé
def sommet(haut):
    # ---------- 2. le sommet est peint d'avance : on lit ses images, on ne garde pas son peintre ----------
    haut=un(haut,"function init(){F.ciel=plein(ciel);","function init(){return;F.ciel=plein(ciel);")
    i=haut.index("function init(){return;F.ciel=");k=haut.index("return{nue,HN,CO,init,",i);haut=haut[:i]+"function init(){}\n"+haut[k:]
    haut=un(haut,"init(o){FERME=o&&o.ferme?1:0;S7.init();K6.R.nuit=NB;Q.sol=plein(solo);Q.bati=plein(bati);Q.cadre=plein(cadre,1.4);Q.r=RAIS.map(lame)}",
      "init(I){FERME=FERME_;K6.R.nuit=NB;SL.C=I.salle;SL.C0=I.ciel;Object.assign(S7.F,{cloche:I.b,tours:I.t});Q.g=I.g;Q.d=I.d;Q.r=Q.r||RAIS.map(lame);VIF.init()},rends(){for(const n of ['C','C0'])SL[n]=null;for(const n of ['cloche','tours'])S7.F[n]=null;Q.g=Q.d=null;for(const e of Q.r||[])LB.mem.zero(e);Q.r=null;VIF.rends()}")
    i=haut.index("if(SL.cuit!==2){c.fillStyle='#0a0e28'");k=haut.index("/* le sommet avant l'Umbryn, prêt",i);haut=haut[:i]+"},\n"+haut[k:]
    haut=un(haut,"if(SL.C&&!SL.cuit){c.save();","c.save();");haut=un(haut,"voiles(c,t);if(FERME)filets(c,t,.4*Math.sin(Math.PI*cl((tour(t)-.2)/.8)),o&&o.coup);c.restore();return}","voiles(c,t);"+"if(FERME)filets(c,t,.4*Math.sin(Math.PI*cl((tour(t)-.2)/.8)),o&&o.coup);"+"c.restore()")
    i=haut.index("function plans(c){if(!VOY){");k=haut.index("\nconst EC_=()",i);haut=haut[:i]+"function plans(c){c.drawImage(SL.C,-AI,-140,1300,680)}"+haut[k:]
    i=haut.index("voyage(v){VOY=v},glisse,cuire(k){");k=haut.index("\n",i);haut=haut[:i]+haut[k:]
    haut=un(haut,"met(c,Q.cadre);","c.drawImage(Q.g,-AI,-140,145,645);c.drawImage(Q.d,-AI+1260,-140,40,670);")
    haut=un(haut,"else met(c,Q.bati);","")
    haut=un(haut,"const e=S7.F.tours,q=e.width/1300;c.drawImage(e,0,236*q,e.width,160*q,-AI,236,1300,160)","c.drawImage(S7.F.tours,-AI,236,1300,160)")
    # la lune des bancs de nuages, découpée dans le ciel cuit ; les calques du fond se rendent
    haut=un(haut,"c.translate(RL+2-LX,RL+2-LY);S7.met(c,S7.F.ciel)","c.translate(RL+2-LX,RL+2-LY);c.drawImage(SL.C0,-AI,-140,1300,680)")
    haut=un(haut,"return{init,ciel,bas,salle,voile,rafale,t:0}","const rends=()=>{if(!L)return;for(const o of L.R)for(const n of ['S','C','T'])LB.mem.zero(o[n]);for(const p of L.B)p.forEach(LB.mem.zero);LB.mem.zero(L.lune);LB.mem.zero(L.ombre);L=null};return{init,rends,ciel,bas,salle,voile,rafale,t:0}")
    haut=un(haut,"g.drawImage(queue,0,0,100,H)})}","g.drawImage(queue,0,0,100,H);LB.mem.zero(queue);LB.mem.zero(s)})}")
    # poids : ce que la salle cache toujours (sous y = 406, plus aucune baie) n'est pas recopié ; les rais sont rognés à ce qu'ils éclairent. L'image est la même
    haut=un(haut,"c.drawImage(SL.C0,-AI+glisse(0),-140,1300,680)","c.drawImage(SL.C0,0,0,SL.C0.width,SL.C0.height*546/680,-AI+glisse(0),-140,1300,546)")
    haut=un(haut,"c.drawImage(o.T,-AI-4+o.dx,RG[i][4]-S7.HN+RG[i][9]*Math.sin(t*.5-i*1.1),1308,o.h)","const y=RG[i][4]-S7.HN+RG[i][9]*Math.sin(t*.5-i*1.1),h=Math.min(o.h,406-y);c.drawImage(o.T,0,0,1308*K,h*K,-AI-4+o.dx,y,1308,h)")
    haut=un(haut,"Q.r=Q.r||RAIS.map(lame);","Q.r=Q.r||RAIS.map(q=>rogne(lame(q)));")
    haut=un(haut,"c.drawImage(Q.r[i],110,-150,480,640)","{const e=Q.r[i],z=e.z;c.drawImage(e,110+z[0],-150+z[1],z[2],z[3])}")
    haut=un(haut,"const RAIS=","const rogne=e=>{const W=e.width,H=e.height,k=W/480,D=e.getContext('2d').getImageData(0,0,W,H).data;let a=W,b=0,h=H,l=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(D[(y*W+x)*4+3]){if(x<a)a=x;if(x>b)b=x;if(y<h)h=y;l=y}const n=document.createElement('canvas');n.width=b-a+1;n.height=l-h+1;n.getContext('2d').drawImage(e,-a,-h);n.z=[a/k,h/k,n.width/k,n.height/k];LB.mem.zero(e);return n};\nconst RAIS=")
    return haut
def direct(bas):
    # ---------- 3. en direct : le manteau, la chaîne, la lanterne et le corps se calculent au fil du combat, pas d'avance ----------
    # tisse : un pas de calcul à la fois ; b.va(t) l'amène à l'instant demandé, les vieilles images s'effacent
    bas=un(bas,"for(let s=0;s<=n;s++){const t=s*DT-PRE;","let s=0;const pas=()=>{const t=s*DT-PRE;")
    bas=un(bas,"out.push([Float32Array.from(X),Float32Array.from(cx),pan])}\n return{FR,out,NC}}","out.push([Float32Array.from(X),Float32Array.from(cx),pan]);if(++s===N0&&K0){TIEDE.size>5&&TIEDE.delete(TIEDE.keys().next().value);TIEDE.set(K0,{a:W0.map(a=>a.slice()),tb:tb.map(o=>({...o})),v:[neuf,vx0,ax_,gx0]})}};\n {const d=K0&&TIEDE.get(K0);if(d){W0.forEach((a,i)=>a.set(d.a[i]));tb.forEach((o,i)=>Object.assign(o,d.tb[i]));[neuf,vx0,ax_,gx0]=d.v;s=N0}}\n return{FR,out,NC,vieux:0,tiede(n){while(n-->0&&s<N0)pas();return s>=N0},va(t){const fin=Math.floor(Math.max(0,t)*FR)+1;while(out.length<=fin+1)pas();while(this.vieux<fin-3*FR)out[this.vieux++]=null}}}")
    # l'écart au repos entre deux points du drap ne change jamais : lu une fois
    bas=un(bas,"const larg=(i,j)=>{","const LG=new Map(),larg=(i,j)=>{const k=i*64+j+(F.court?4096:0);let v=LG.get(k);if(v==null)LG.set(k,v=larg_(i,j));return v},larg_=(i,j)=>{")
    bas=un(bas,"const PRE=4,n=Math.round((F.len+PRE)/DT),FR=30,","const PRE=F.pre||4,FR=30,")
    # le repos de l'étoffe avant le premier instant : calculé une fois par pose de départ, par petits pas, puis repris (docs/decisions/2026-12-29-raccords-scenes.md)
    bas=un(bas,'const PRE=F.pre||4,FR=30,out=[],G=760;\n',"const PRE=F.pre||4,FR=30,out=[],G=760,N0=Math.round(PRE/DT),K0=F.mou?null:JSON.stringify([F.pre,F.debout,F.court,F.lourd,coupee(F,0),fendu(F,0),SL.TROU,ep(p),p]),W0=[X,P,cx,cp];/* l'étoffe se pose avant le premier instant : pour une même pose de départ ce repos est toujours le même, calculé une fois (tiede : n pas à la fois), puis repris */\n")
    bas=un(bas,"function tisse(F){","const TIEDE=new Map();\nfunction tisse(F){")
    bas=un(bas,"const image=(b,t,q)=>{","const image=(b,t,q)=>{b.va(t);");bas=un(bas,"const monde=(b,t)=>{","const monde=(b,t)=>{b.va(t);")
    bas=un(bas,"const pan=(F,t)=>{const b=F.t,","const pan=(F,t)=>{const b=F.t;b.va(t);const ")
    # les balanciers (lanterne tenue, lanterne de ceinture) : de même
    for y in ["return t=>A[Math.max(0,Math.min(n,Math.round(t*120)))]"]:bas=un(bas,y,"i++};return t=>{const k=Math.max(0,Math.round(t*120));while(A.length<=k)pas();return A[k]}",2)
    bas=un(bas,"const n=Math.round(F.len*120),A=[];let a=0,v=0,m1=null,m2=null;for(let i=0;i<=n;i++){","const A=[];let a=0,v=0,m1=null,m2=null,i=0;const pas=()=>{",2)
    bas=un(bas,"m2=m1;m1=x;A.push(a)}i++}","m2=m1;m1=x;A.push(a);i++}",2)
    # bake : la place du corps, calculée à la demande ; F.refait(t) : la suite des pas change à l'instant t, le corps y glisse en .35 s au lieu de sauter
    i=bas.index("function bake(F){");k=bas.index("/* le buste ne pivote pas d'un bloc",i)
    bas=bas[:i]+r"""function bake(F){const HZ_=60,A=new Map(),M=new Map(),Y=new Map(),L=[],memo=(C,i,f)=>{i=Math.max(0,i);let v=C.get(i);if(!v)C.set(i,v=f(i));return v},
 brut=i=>memo(A,i,i=>{const t=i/HZ_,a=pied(F.L[0],t),z=pied(F.L[1],t);return[a,z,(a.x+z.x)/2,(a.z+z.z)/2]}),
 moy=(r,f)=>{let s=0,g=0;for(let j=-r;j<=r;j++){const v=1+Math.cos(Math.PI*j/(r+1));s+=v*f(j);g+=v}return s/g},
 /* le corps ne s'arrête jamais tout à fait entre deux pas : son poids le porte */milieu=i=>memo(M,i,i=>{const x=moy(17,j=>brut(i+j)[2]),z=moy(17,j=>brut(i+j)[3]);let H=-1e9;for(const [f,dh] of [[brut(i)[0],-8],[brut(i)[1],11]]){const o=tour(f.th),dx=f.x+o[0]-(x+dh+3),y=f.h+14-o[1];H=Math.max(H,-(y+Math.sqrt(Math.max(400,95*95-dx*dx))))}return{x,z,hb:H-9}}),
 place=i=>memo(Y,i,i=>({x:milieu(i).x,z:milieu(i).z,by:moy(7,j=>milieu(i+j).hb)})),
 lu=t=>{const f=Math.max(0,t)*HZ_,i=Math.floor(f),k=f-i,a=place(i),z=place(i+1);return{x:lp(a.x,z.x,k),z:lp(a.z,z.z,k),by:lp(a.by,z.by,k)}},
 vide=t=>{for(const C of [A,M,Y])for(const i of C.keys())if(i>=t*HZ_-30||i<t*HZ_-600)C.delete(i)};
 return{lire(t){const g=lu(t);for(const d of L){const k=t<d.t?sm(w(t,d.t-.4,d.t)):1-sm(w(t,d.t,d.t+.35));if(k>0)for(const n of ['x','z','by'])g[n]+=d[n]*k}return g},
  refait(t,f){const a=this.lire(t);while(L.length&&L[0].t<t-1.5)L.shift();f();vide(t);const b=this.lire(t);L.push({t,x:a.x-b.x,z:a.z-b.z,by:a.by-b.by})}}}
const lire=(b,t)=>b.lire(t);
"""+bas[k:]
    # un combat n'a pas de fin connue ; ses pas et ses poses sont lus dans des listes vivantes
    i=bas.index("const pas=(L,X,z,x0)=>[[X,z],...L.slice(1).map(");k=bas.index(",K_E=1.18;",i)
    bas=bas[:i]+"const pas=(L,X,z,x0)=>{const D=()=>[[X+(L[0]-x0)/K_E,z+(L[0]-x0>0?2:0)],...L.slice(1).map(([a,b,p,h])=>[a,b,X+(p-x0)/K_E,z+(p-x0>0?2:0),(h||9)/K_E])];return D}"+bas[k:]
    bas=un(bas,"return MA.monter({L:[pas(F.av,but[0]-34,but[1]-6,F.av[0]),pas(F.ar,but[0]+27,but[1]+4,F.ar[0])],len,","const g=()=>[pas(F.av,but[0]-34,but[1]-6,AV0)(),pas(F.ar,but[0]+27,but[1]+4,AR0)()];const G={L:g(),relit(t){G.b.refait(t,()=>{G.L=g()})},len:1e9,")
    bas=un(bas,"p.a+=Sn(d*31)*.035*e}}return p}})}","p.a+=Sn(d*31)*.035*e}}return p}};return MA.monter(G)}")
    bas=un(bas,"const F0_=()=>MA.monter({","const F0_=()=>MA.monter({pre:1.5,")   # sur son trône : l'étoffe se pose en 1,5 s
    return bas
def outils(haut):
    # un calque repeint plus tard (LB.mem, SOMMET) reprend la teinte de nuit qu'il avait
    haut=un(haut,"const cale=(w,h,ox,oy,f,k)=>{const L=LB.cacheLayer(w,h,c=>{c.translate(ox,oy);f(c)},","const cale=(w,h,ox,oy,f,k)=>{const n=R.nuit,L=LB.cacheLayer(w,h,c=>{const m=R.nuit;R.nuit=n;c.translate(ox,oy);f(c);R.nuit=m},")
    # ---------- 4. les petits calques des sorts (le Veilleur de lumière, la grande ombre) se rendent ----------
    haut=haut.replace("q.g=q.e.getContext('2d')}if(q.e.width<W","q.g=q.e.getContext('2d',n.startsWith('e7-')?{willReadFrequently:true}:undefined)}if(q.e.width<W");haut=un(haut,"function calque(n,B,d,f){","const rendsC=()=>{for(const n in TO){LB.mem.zero(TO[n].e);delete TO[n]}};function calque(n,B,d,f){");haut=un(haut,"return{cl,sm,lp,w,TAU,HZ,calque,","return{rendsC,cl,sm,lp,w,TAU,HZ,calque,")
    # l'esprit, présent tout au long d'une rage : sa toile s'arrête où il s'arrête (hallebarde comprise, au pas de 20, même finesse), et ses trois liserés, posés aussitôt faits, partagent un calque. L'image est la même
    haut=un(haut,"const d=fin(c,s,B,8e5);","const d=fin(c,s,EB0,8e5),B=boite(P,h,h2,lame>0);")
    haut=un(haut,",LL=122,IMP=261;",",LL=122,IMP=261,EB0=B,boite=(P,h,h2,arme)=>{const X=[h[0],h2[0],P.pl-40],Y=[h[1],h2[1],-190+P.by];if(arme){const g=P.gl||0;for(const k of [170+Math.max(0,g),-150-Math.max(0,-g)]){X.push(h2[0]+C(P.la)*k);Y.push(h2[1]+S(P.la)*k)}}const q=v=>Math.floor(v/20)*20;return[Math.max(EB0[0],q(Math.min(...X)-50)),Math.max(EB0[1],q(Math.min(...Y)-50)),EB0[2],EB0[3]]};")
    for n in ["'b-bor2'","'b-bn'"]:haut=un(haut,"lisere("+n,"lisere('b-bord'")
    return haut
def calques(haut,bas):
    haut=outils(haut)
    bas+="\nconst rendsP=()=>{OM.rendsC();for(const e of [FA,FB,OG&&OG.s,OG])if(e)LB.mem.zero(e);FA=FB=OG=null};"
    # les rages : la barre des gestes n'est que pour la page
    i=bas.index("const nom={feinte:'La feinte'");k=bas.index("\n  const vagues=",i);bas=bas[:i]+bas[k+3:];bas=un(bas,"return{len,gestes,F,G,L,","return{len,F,G,L,")
    return haut,bas
def bruts():
    rac=RACINES+['rendsP','APPELS']
    sp=importlib.util.spec_from_file_location('c7p2',P2/'build.py');B=importlib.util.module_from_spec(sp);sp.loader.exec_module(B)
    js=B.js;own=B.own
    if '--cuire' in sys.argv:
        (T/'p.js').write_text(un(js,'return{SONS:IMP_.SONS,plans:PLANS,','return{S7,SONS:IMP_.SONS,plans:PLANS,'),encoding='utf-8')
        subprocess.run(['node',R/'tools/c7_premier_cuire.js',T/'p.js',C7/'images',json.dumps(DECOUPE)],check=True)
    # ---------- 1. ce que le jeu a déjà : shared/ et ses réglages ----------
    a="LB.lang.cur='fr';LB.motion={reduced:()=>false};LB.DA_T.max=80;LB.dpr=2;LB.contre.tient=()=>null;LB.access=Object.assign({T:{},get:()=>false},LB.access||{});\n"
    i=js.index(a);js=js[i+len(a):]
    j=js.index("\nconst US={};const C7=(()=>{\n");haut=js[:j]+'\nconst US={};\n'
    bas=B._b.gestes('\n'.join(own(f).replace('/*BANDE6*/',B.BANDE) for f in PIECES))# avec ses vrais bras (bras.py)
    # des scènes, seulement ce que le jeu rejoue : l'entrée, l'éclat qui nous éprouve, l'ombre qui revient ; il en peint lui-même le décor et le Veilleur (36-premier-scenes.js)
    sc=own('scenes.js');bas+='\n'+sc[sc.index("/* le texte d'une scène"):sc.index("/* ---------- ce qu'il perd")]+sc[sc.index("/* ---------- l'ombre revient"):sc.index("const combo=")]
    haut=sommet(haut);bas=direct(bas);haut,bas=calques(haut,bas)
    # ce que le jeu appelle sur ces objets (33-premier.js, 35-premier-rendu.js) : sans ce mot, l'arbre le croirait inutile
    bas+="\nconst APPELS=()=>[EA.combat,EA.peint,EA.neuf,EA.arrive,EA.len,EA.AC,EA.TI,EA.T,MA_.etat,MA_.bouclier,SL.init,SL.rends,SL.cam,SL.decor,SL.avant,PR.init,ARM.init,IMP_.dos,IMP_.dev,IMP_.cam,IMP_.vent,IMP_.secousse,IMP_.sons];"
    print('DECOUPE',json.dumps({k:v[3:] for k,v in DECOUPE.items()}))
    # son : l'élan avant le poing de la rage (docs/decisions/2026-12-27-sons-controle-lot1.md)
    x="else F.imp.push({t,sorte:'garde',x:GARDE[0],k:n==='estoc'?.9:1.2,ton:'o',son:n==='poing'?'garde':'hallebarde'})}";bas=un(bas,x,"else{if(n==='poing')F.bruits.push({t:t-.3,son:'elan',v:1});"+x[5:-1]+"}}")
    return haut,bas,rac
if __name__=='__main__':import c7_kit;c7_kit.main()
