"""Étalonnage commun : les bleus-gris des planches validées passent sur la rampe du C4 (indigo, bleu, glace), sans toucher aux chauds."""
import re
RAMP=[(0,(6,14,36)),(.1,(12,31,66)),(.2,(25,60,99)),(.34,(48,98,137)),(.5,(94,150,182)),(.68,(150,203,220)),(.86,(214,238,244)),(1,(250,254,255))]
def ramp(l):
    for (a,A),(b,B) in zip(RAMP,RAMP[1:]):
        if l<=b: u=(l-a)/(b-a);return [A[i]+(B[i]-A[i])*u for i in range(3)]
    return list(RAMP[-1][1])
def g(r,gn,b,k=.68):
    if r>b+4: return r,gn,b
    l=((.3*r+.59*gn+.11*b)/255)**.93
    return tuple(max(0,min(255,round(o+(n-o)*k))) for o,n in zip((r,gn,b),ramp(l)))
def grade(s):
    s=re.sub(r"'#([0-9a-fA-F]{6})'",lambda m:"'#%02x%02x%02x'"%g(*[int(m[1][i:i+2],16) for i in (0,2,4)]),s)
    return re.sub(r"rgba\((\d+),(\d+),(\d+),",lambda m:"rgba(%d,%d,%d,"%g(*map(int,m.groups())),s)
