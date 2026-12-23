"""Le corps libre (COLOSSE.vif) apprend à ranger ses bras dans la profondeur. À reporter dans 26-boss-body.js au codage.
nAv : le bras proche passe devant la chaîne du torse, son épaulière reste posée dessus ; fDer : le bras lointain passe derrière le torse et les jambes ; bDer : la boule qu'il traîne aussi, derrière la queue."""
def corps(sub):
    sub("c.save();\n    {const q=p.q,r0=ap(B,8,-128)","c.save();let fa=null;const loin=()=>{fa=br(1,far,p.H,main_(far,p.H,p.hg,p.ho,p.ha,1,p.hs,p.hak))};if(p.fDer){loin();if(p.bDer)boule_()}\n    {const q=p.q,r0=ap(B,8,-128)")
    sub("const fa=br(1,far,p.H,main_(far,p.H,p.hg,p.ho,p.ha,1,p.hs,p.hak));","if(!p.fDer)loin();")
    # les outils des bras montent avant le premier dessin
    i="    const main_=(S,H,g,o,w,ph,s,kw)=>"
    a="    const br=(f,S,H,m)=>bras(c,S,H,f,ra,m);\n"
    def bouge(s):
        l=[x for x in s.split('\n') if x.startswith(i)];assert len(l)==1
        s=s.replace(l[0]+'\n','',1);assert s.count(a)==1;s=s.replace(a,'',1)
        k="    const far=ap(A,-70+(p.dF||0)/E,-215),near=ap(A,70+(p.dN||0)/E,-215);\n";assert s.count(k)==1
        return s.replace(k,k+l[0]+'\n'+a+BOULE,1)
    return bouge
BOULE="""    const band=()=>{if(sil)return;const a=ap(A,58,-226),m1=ap(A,40+cha*.5,-186),m2=ap(V,cha,-140),sl=ap(B,-46,-121);chaine(c,[a,m1,m2,sl],11,.92)};
    function boule_(){if(sil)return;const sl=ap(B,-46,-121),lib=sl[1]+49,bas=p.bas==null?-20:p.bas,bo=p.bo||0,x=Math.max(0,lib-bas),b=[sl[0]-x*.7+cro*30,Math.min(lib,bas)];
      if(bo>0){const f=q=>[lp(sl[0],fa.W[0],bo),lp(sl[1],fa.W[1],bo)][q],h=[f(0),f(1)],e=[lp(b[0],p.bt[0],bo),lp(b[1],p.bt[1],bo)],g=(p.bs==null?30:p.bs)*bo;chaine(c,[h,[(h[0]*2+e[0])/3,(h[1]*2+e[1])/3+g],[(h[0]+e[0]*2)/3,(h[1]+e[1]*2)/3+g],e],Math.max(4,Math.round(Math.hypot(e[0]-h[0],e[1]-h[1])/14)),.92);b[0]=e[0];b[1]=e[1]}
      else chaine(c,[sl,[sl[0],sl[1]+8],[b[0],b[1]-24],[b[0],b[1]-15]],Math.max(1,Math.round(Math.hypot(b[0]-sl[0],b[1]-15-sl[1])/13)),.8);
      c.save();c.translate(b[0],b[1]);boulet(c,bo>0&&p.bk?p.bt[0]*.012:cro*2-x*.05,lp(.8,p.bk||.8,bo));c.restore();p._b=b}
"""
def ordre(s):
    """bandoulière et boule à leur place dans la profondeur"""
    i=s.index("    if(!sil){const a=ap(A,58,-226),m1=ap(A,40+cha*.5,-186)");j=s.index('\n',i)
    s=s[:i]+"    if(!p.nAv)band();if(!p.bDer||!p.fDer)boule_();"+s[j:]
    k="if(!dev)proche();";assert s.count(k)==1
    s=s.replace(k,"if(p.nAv)band();"+k,1)
    # hamAv : le marteau passe devant lui, tête comprise, avec les poings qui le tiennent
    k="if(p.ham&&!p.hamDer&&!sil){masse_();if(p.hg>.5)seg(c,SP.poi_[1],fa.W[0],fa.W[1],fa.an);if(p.ng>.5&&na)seg(c,SP.poi_[0],na.W[0],na.W[1],na.an)}";assert s.count(k)==1
    s=s.replace(k,"const tenu=()=>"+k[k.index('{'):]+";if(p.ham&&!p.hamDer&&!p.hamAv&&!sil)tenu();")
    k="c.restore();if(dev){proche();plP()}";assert s.count(k)==1
    return s.replace(k,k+"if(p.ham&&p.hamAv&&!sil)tenu();",1)
