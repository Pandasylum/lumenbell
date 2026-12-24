# les contres d'un novice (Kevin, 24 déc. 2026 : « on sent qu'il débute ») : mêmes temps, mêmes gestes, mais plus petits, troués, hésitants.
# LB.NOV n'est vrai que pendant le dessin de la cour ; au codage, une option de LB.contre
def nov(a,b,apres):
    global s
    k=s.index(apres);i=s.index(a,k);assert i-k<9000,(i-k,a[:60]);s=s[:i]+b+s[i+len(a):]
G="function garde(c,x,y,t,act,o){"
nov("const cx=x+80,cy=y-76,rx=38,ry=96,","const NO=LB.NOV?1:0,NP=NO?3:5,cx=x+80,cy=y-(NO?72:76),rx=38,ry=NO?64:96,",G)
# trois pans au lieu de cinq, qui se lèvent l'un après l'autre, tremblent et ne se rejoignent pas tout à fait
nov("u=eo((t-.012*j)/.085);","u=eo((t-(NO?.03*((j*2)%3):.012*j))/.085)*(NO?.93+.07*Math.sin(tm*17+j*2.1):1);",G)
nov("al=A*(1-z)*Math.min(1,.55+u);","al=A*(1-z)*Math.min(1,.55+u)*(NO?.74+.2*Math.sin(tm*21+j*2.3)*Math.sin(tm*7.3+j):1);",G)
nov("a0=m-TB/NP*1.25*ouv,a1=m+TB/NP*1.12*ouv;","a0=m-TB/NP*(NO?1.04-.06*(j%2):1.25)*ouv,a1=m+TB/NP*(NO?.97+.05*(j%2):1.12)*ouv;",G)
s=s.replace("const TB=1.36,NP=5;","const TB=1.36;",1)
D_="function dome(c,x,y,o){"
nov("const r=o.r||LB.DOME_FX.r,t=o.t||0,warn=o.warn?1:0,","const NO=LB.NOV?1:0,r=o.r||LB.DOME_FX.r,t=o.t||0,warn=o.warn?1:0,",D_)
nov("A=c.globalAlpha,e=eo(a),","A=c.globalAlpha*(NO?.84+.12*Math.sin(t*19)*Math.sin(t*6.1+1)-.2*Math.pow(Math.max(0,Math.sin(t*4.3+.6)),24):1),A0=c.globalAlpha,e=eo(a),",D_)
nov("sx=1+ec,sy=1-ec*1.3;","sx=1+ec+NO*.014*Math.sin(t*5.2),sy=1-ec*1.3-NO*.02*Math.sin(t*6.7+1);",D_)
nov("const lm=e*PI/2,gl=t*.16,","const lm=e*PI/2,gl=t*(NO?.05:.16),MP=NO?5:6,",D_)
# pétales inégaux : l'un ne monte pas jusqu'en haut, il reste un jour entre eux
nov("p=pt(lp(g0,g1,.5+(k0-.5)*(1-Math.pow(v,3)*ferm)),l);","p=pt(lp(g0,g1,.5+(k0-.5)*(1-Math.pow(v,3)*ferm)),l*hN);",D_)
nov("p=pt(lp(g0,g1,.5+(k1-.5)*(1-Math.pow(v,3)*ferm)),l);","p=pt(lp(g0,g1,.5+(k1-.5)*(1-Math.pow(v,3)*ferm)),l*hN);",D_)
nov("g1=Math.min(PI/2,f0+pas*1.22);","g1=Math.min(PI/2,f0+pas*(NO?[.94,1.06,.86][(j+3)%3]:1.22)),hN=NO?[.98,.66,.86][(j+3)%3]+.035*Math.sin(t*3.1+j*2):1;",D_)
nov("FX.virgule(c,0,0,r,r,.02,-lm-.25,13,br);FX.virgule(c,0,0,r,r,-PI-.02,-PI+lm+.1,8,br);FX.virgule(c,0,0,r-3,r-3,-.1,-lm*.85,5.5,'#ffffff');",
 "if(NO){const w=.05*Math.sin(t*3.3);FX.virgule(c,0,0,r,r,.02,-lm*.43+w,7,br);FX.virgule(c,0,0,r,r,-lm*.62+w,-lm*.97,4.5,br);FX.virgule(c,0,0,r,r,-PI-.02,-PI+lm*.34-w,5,br);FX.virgule(c,0,0,r,r,-PI+lm*.6-w,-PI+lm*.9,3.5,br);FX.virgule(c,0,0,r-2,r-2,-.14,-lm*.42,3,'#ffffff')}else{FX.virgule(c,0,0,r,r,.02,-lm-.25,13,br);FX.virgule(c,0,0,r,r,-PI-.02,-PI+lm+.1,8,br);FX.virgule(c,0,0,r-3,r-3,-.1,-lm*.85,5.5,'#ffffff')}",D_)
nov("}}}\n    c.restore();c.globalAlpha=A}","}}}\n    c.restore();c.globalAlpha=A0}",D_)
# arrêt et éclats : plus petits ; le corps encaisse davantage, les bras tremblent sous le dôme
nov("arret(c,a.x,a.y,u,{pf:a.pf,sol:a.sol,seed:a.seed});","if(LB.NOV){c.translate(a.x,a.y);c.scale(.62,.62);c.translate(-a.x,-a.y)}arret(c,a.x,a.y,u,{pf:a.pf,sol:LB.NOV?a.y+(a.sol-a.y)/.62:a.sol,seed:a.seed});","function finit(c){")
nov("function cristal(c,x,y,r,rot,te,inc){","function cristal(c,x,y,r,rot,te,inc){if(LB.NOV)r*=.7;","function cristal(")
nov("function corpsDome(t,ch,f){","function corpsDome(t,ch,f){if(LB.NOV)f=Math.max(f,.38);","function corpsDome(")
nov("function corpsGarde(t,ch,pf){","function corpsGarde(t,ch,pf){const o=corpsGarde0(t,ch,pf);if(LB.NOV&&ch>=0&&!pf){o.x*=1.35;o.q*=1.3;o.bx*=1.2}return o}\n  function corpsGarde0(t,ch,pf){","function corpsGarde(")
nov("if(a<1){const q=1-a;for(let i=0;i<9;i++)","if(a<1&&!NO){const q=1-a;for(let i=0;i<9;i++)",D_)
nov("FX.etoile(c,IX,IY,86*(1-q*.6),","const NE=LB.NOV?.55:1;FX.etoile(c,IX,IY,86*NE*(1-q*.6),","function brise(")
nov("FX.etoile(c,IX,IY,52*(1-q*.8),","FX.etoile(c,IX,IY,52*NE*(1-q*.8),","function brise(")
