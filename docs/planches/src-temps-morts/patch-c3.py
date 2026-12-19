# C3 : accroches dans la page construite (exécuté par build.py : rep). Tout tient dans DY3 (26-fx.js) et sa table DY3_T (06-tables.js) : c'est ce qui sera versé dans les sources après validation.
# Idée : le repos habité validé (PR 393) se prolonge dans les creux des sorts, quand le boss n'a aucun geste à faire ; il s'éteint en glissant dès qu'un geste de sort reprend.
#  bande  : pendant qu'un villageois (ou un égaré caché) marche, ils se penchent et se balancent comme au repos, et le meneur lève le bras et lui fait signe d'avancer.
#  chef   : Marcheur, une fois le bâton planté : il se ramasse sur son bâton et suit le villageois de la tête (sa pause).
#  souche : Porteurs (tout le sort), Vesses, Ronde, Semis (après son geste) : elle respire plus fort et son poing libre se soulève un peu puis se replante, lentement. La base ne bouge jamais.
#  Rages et dernier assaut : non touchés. Aucune valeur de jeu.
rep("const DY3_T={k:1,monte:.7,lisse:.18,","const DY3_T={k:1,monte:.7,lisse:.18,\n  creux:{k:1,monte:.5,bande:.9,dep:.3,fin:.45,meneur:{raise:.6,reach:.32,f:3.5},chef:.85,chefDe:1.2,souche:1,soucheDe:{ports:.3,ves:1.7,ronde:2.1,semis:1.7},poing:{h:46,dx:10,open:.5,f:3.5},souffle:1.6},")
rep("let k=0,idT=0,lt=-1,St=null,hp=0,rg=false;","let k=0,idT=0,lt=-1,St=null,hp=0,rg=false,c=0,cT=0,kk=0,mar=null;\n"
 "  /* creux d'un sort : le boss n'a aucun geste à faire pendant que son sort court (0 = aucun) */\n"
 "  function creux(t){const Z=T.creux;mar=null;if(!(Z.k>0)||S.mode!=='play'||S.cnt||S.roar||!S.ser||S.ser.rage||S.ser.fin||S.ser.fail||fixe())return 0;\n"
 "    if(S.ph===1){for(const th of S.th){if(th.res||th.ser!==S.ser||!(th.k==='vill'||th.k==='hid'))continue;if((th.learn||t>th.ti-P1.walk+Z.dep)&&t<th.ti-Z.fin&&(!mar||th.ti<mar.ti))mar=th}return mar?Z.bande:0}\n"
 "    if(S.ph===2){let st=-1,sp=null;for(const th of S.th){if(th.st==null||th.st>t)continue;if(th.st>=st){st=th.st;sp=th.sp}}\n"
 "      return (sp==='marcheur'||sp==='vfinal')&&t-st>Z.chefDe&&S.th.some(x=>x.st===st&&x.sp===sp&&!x.res&&t<x.ti-Z.fin)?Z.chef:0}\n"
 "    if(S.ph===3&&S.part!==2){let sp=null;for(const x of S.sps||[])if(x.ser===S.ser&&!x.cut&&x.st<=t&&(!sp||x.st>=sp.st))sp=x;if(!sp)return 0;const de=Z.soucheDe[sp.nm];\n"
 "      return de!=null&&t-sp.st>de&&S.ser.th.some(x=>!x.res&&x.sp===sp.nm)?Z.souche:0}\n"
 "    return 0}")
rep("k=0;idT=0;hp=S.bossHp;rg=false;TF.reset()}","k=0;c=0;cT=0;idT=0;hp=S.bossHp;rg=false;TF.reset()}")
rep("if(k<.002&&!idle)k=0}","if(k<.002&&!idle)k=0;\n    {const cz=creux(t);cT=cz>0?cT+dt:0;c+=((cz>0?T.creux.k*cz*sm(cT/T.creux.monte):0)-c)*(1-Math.exp(-dt/T.lisse));if(c<.002&&!(cz>0))c=0;kk=Math.max(k,c)}}")
rep("function bande(ov,t){if(k<=0||S.mode!=='play')return;const B=T.bande;","function bande(ov,t){if(kk<=0||S.mode!=='play')return;const B=T.bande,k=kk;\n"
 "    if(c>0&&mar){const M=T.creux.meneur,w=.5+.5*Math.sin(t*M.f);addO(ov,LD,{raise:c*M.raise*(.75+.25*w),reach:c*M.reach*w})}   /* le meneur fait signe au villageois d'avancer */")
rep("function chef(P,t){if(k<=0)return P;","function chef(P,t){const k=kk;if(k<=0)return P;")
rep("function souche(S2,A,t){if(k<=0)return;","function souche(S2,A,t){const k=kk;if(k<=0)return;\n"
 "    /* creux d'un sort : le poing libre se soulève un peu et se replante, lentement, doigts qui s'ouvrent (jamais un poing levé par le sort, ni la main enfoncée qui pousse un Porteur) */\n"
 "    if(c>0){const Q=T.creux.poing;for(const n of['L','R']){const a=A[n];if(!a||a.fi[1]<-20||a.dig>=1)continue;const v=Math.max(0,Math.sin(t*Q.f+(n==='L'?0:Math.PI)));a.fi=[a.fi[0]-c*Q.dx*v*(n==='L'?-1:1),a.fi[1]-c*Q.h*v*v];a.open=Math.min(1,(a.open||0)+c*Q.open*v)}}")
rep("return{cam,bande,chef,souche,cerf,","return{souffle:()=>c*T.creux.souffle,cam,bande,chef,souche,cerf,")
rep("const sx=1+b*L.br[2],sy=1+b*L.br[1],","const bk=1+DY3.souffle(),sx=1+b*L.br[2]*bk,sy=1+b*L.br[1]*bk,")
