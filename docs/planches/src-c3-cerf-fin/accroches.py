# points où la nouvelle fin se branche sur le code du jeu
# 1 · fin.js vit dans BN (le corps du boss) : il réutilise ses brins, ses pièces cuites et ses matières
k='return{masque,ORB,naissance,'
rep(k,lire('fin.js')+'\nreturn{FC,masque,ORB,naissance,')
# teinte de brume des jambes lointaines : elle peut revenir au proche quand il roule sur le flanc
rep('function jambe(c,D,A,F,S,t,sol,pli){const pp=D.far?EF:EC','function jambe(c,D,A,F,S,t,sol,pli){const pp=D.pp||(D.far?EF:EC)')
# les trois racines qui tenaient la lanterne se rompent l'une après l'autre
a=s.index("rub(c,sp([[-38,-26],[-14,-20],[-20,6],[-34,24]],5)");b=s.index("for(const [x,y,a] of[[-40,-22,3.5]",a)
s=s[:a]+"if(S.liens)FC.liens(c,S.liens);else{"+s[a:b]+"}"+s[b:]
# 2 · scene.js vit dans D3 (les scènes de la phase III)
rep("\nreturn{draw,over,cam,SC,ctrTime,","\n"+lire("scene.js")+"\nreturn{hold0:()=>dk3(T3.ultc).hold[0][1],draw,over,cam,SC,ctrTime,")
# 3 · la forêt répond : voûte secouée, chouette qui s'envole, cloche
rep("c.transform(1,0,Math.sin(t*s[0]*v+ph0)*s[2]*4*v,1,Math.sin(t*s[0]*v*.8+ph0+1)*s[1]*.6*v,0)","c.transform(1,0,Math.sin(t*s[0]*v+ph0)*s[2]*4*v+BN.FC.choc.v*.02,1,Math.sin(t*s[0]*v*.8+ph0+1)*s[1]*.6*v+BN.FC.choc.v*5,BN.FC.choc.v*3)")
rep("ringT=lastT},pal:()=>C,","ringT=lastT},envol:t=>{ringT=t},pal:()=>C,")
rep("DV.ring(a)},RIM,MOON,TX,TP}","DV.ring(a)},RIM,MOON,TX,TP,envol:t=>DV.envol(t)}")
# 4 · le Veilleur : sa pose vient de la scène
rep("const cnt=u=>({pose:'counter',o:{k:u<1?ez(u/.5)","if(S.mode==='ko'&&FINV.on){const h=FINV.hero(t-S.koT);if(h)return h}const cnt=u=>({pose:'counter',o:{k:u<1?ez(u/.5)")
rep("const DEC=(()=>{\n","const FINV={on:false,hero:null};\nconst DEC=(()=>{\n")
# 5 · la tornade se défait plus tôt et la foudre suit la plaie (il se cabre) ; le vieux bois du chef est emporté par la tornade
rep("dis=pg(u,1.9,2.6),","dis=pg(u,...(o.dis||[1.9,2.6])),")
rep("CH.morceau(c,2,...P2.ramure.sol[1],1);","{const e=FINV.on&&S.mode==='ko'?t-S.koT:-1;if(e<.6)CH.morceau(c,2,...P2.ramure.sol[1],1);else if(e<2)FIN_.bois2(c,e)}")
