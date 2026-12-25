"""Le Veilleur qui guide son esprit : dès que son avant-bras ou son bâton toucherait son capuchon, ils passent derrière lui ; rien ne barre sa visière. Même code du héros dans toutes les pages."""
A="const N=T([4,-42]);c.save();c.translate(N[0],N[1]);c.rotate(ta*.35+G.tete+m.hd);(JN?JN.tete:tete)(c,rim,G.clin,G.flamme);c.restore();"
B="else poing(c,B.H,an,1);"
def tete(s):
    assert s.count(A)==1 and s.count(B)==1,'héros'
    s=s.replace(A,A.replace("c.save();","const TE_=()=>{c.save();",1)+"""};
    const der_=!far&&LB.guide_&&(()=>{const r=ta*.35+G.tete+m.hd,C=Math.cos(r),S=Math.sin(r),E=ik(SN,hN2,RG.bN[0],RG.bN[1],1),l=p=>{const x=p[0]-N[0],y=p[1]-N[1];return[(x*C+y*S-2)/19,(-x*S+y*C+19)/21]},t_=(a,b)=>{a=l(a);b=l(b);const dx=b[0]-a[0],dy=b[1]-a[1],k=Math.max(0,Math.min(1,-(a[0]*dx+a[1]*dy)/(dx*dx+dy*dy||1)));return Math.hypot(a[0]+dx*k,a[1]+dy*k)<1};return t_(E[0],E[1])||t_(G.sb,G.st)})();if(!der_)TE_();""")
    return s.replace(B,B+"if(der_)TE_();")
