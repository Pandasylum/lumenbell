# le dernier accord de la mort (ré), tenu et sans mélodie, jusqu'à l'entrée des cordes de l'outro
import musiques as m, mixage, numpy as np
from orchestre import Morceau
M=Morceau('pont',44);N=M.N
for n,p in(('nappe3',38),('nappe3',45),('nappe',57),('nappe2',62)):N(n,0,p,5.4,76)
N('contrebasse',0,38,5.2,74)
for p in(57,62):N('choeur',0,p,5,66)
for n in('nappe','nappe2','nappe3','choeur'):M.nuance(n,0,6,lambda t:np.interp(t,[0,1,2.5,5],[60,80,74,40]))
M.rendre(6);r=dict(m.REGLAGES['large']);r.pop('per');r['dur']=5.4;mixage.mix('pont',**r)
