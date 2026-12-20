# Accroches : le correctif (un seg local dans farUp / farLowA, comme brasProche) est derrière le drapeau BL.fix ; clés de cache distinctes.
rep("function farUp(c){\n","function farUp(c){const seg=BL.fix?(d,l,col)=>{pc(c,d,col||FE_F,l,12)}:seg0;\n")
rep("function farLowA(c){\n","function farLowA(c){const seg=BL.fix?(d,l,col)=>{pc(c,d,col||FE_F,l,12)}:seg0;\n")
rep("put(c,'farUp',farUp)","put(c,BL.fix?'farUpF':'farUp',farUp)")
rep("put(c,'farLowA',farLowA)","put(c,BL.fix?'farLowAF':'farLowA',farLowA)")
rep("function seg(x0,y0,x1,y1,w){","const BL={fix:true};const seg0=(...a)=>seg(...a);\nfunction seg(x0,y0,x1,y1,w){")
