C=rd('c1_corps.js')+rd('c1_posture.js')
sub("  let LAY=null;\n  function draw(c,o){accord();if(!SP)build();else LB.mem.use('c1-colosse');",C+"""  let LAY=null;
  function draw(c,o){accord();if(!SP)build();else LB.mem.use('c1-colosse');const n=NB=window.__CRAN!=null?window.__CRAN:CRAN(o);if(!n)return draw0(c,o);
    const S0=SP;SP=jeu(n);try{const q=posture(o,n),rig=draw0(c,q);vie(c,q,n,rig);const u=CHOC();if(window.__CHOC>=0&&window.__CHOC<3.4)casse(c,n,window.__CHOC,rig,o.vol?window.__SOLV:20,o.vol);return rig}finally{SP=S0}}
  function draw0(c,o){""")
sub("function piece(k,f){const q=f==null?SP[k]:SP[k][f],z=PLAIE[k];if(","function piece(k,f){const q=f==null?SP[k]:SP[k][f],z=PLAIE[k];if(NB||")
sub("function aileV(c,loin,ronge,w){","function aileV(c,loin,rongeP,w){")
sub("for(let i=0;i<5;i++){const a=pts[i],b=pts[i+1],n=bord(i,cr*1.7+.02*Math.sin(T*3+i)),o=i===4?E:W;","for(let i=0;i<5;i++){const ronge=rongeP===true||!!(rongeP&&rongeP[i]),a=pts[i],b=pts[i+1],n=bord(i,cr*1.7+.02*Math.sin(T*3+i)),o=i===4?E:W;")
sub("aileV(c,sd<0,w.ronge,{","aileV(c,sd<0,w.ronge||(NB>3?AIB[sd]:false),{")
sub("aileV(c,sd<0,false,{","aileV(c,sd<0,NB>3?AIB[sd]:false,{")
sub("  const AIL={},WK=","  const AIB={'1':[0,1,1,0,0],'-1':[1,0,1,0,0]};   /* membranes crevées au cran 4 */\n  const AIL={},WK=")
