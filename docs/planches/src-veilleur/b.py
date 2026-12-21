h=open('page.html').read()
w=lambda n,f:'var '+n+'=(()=>{const LB={DENY_COL:"#ff5a4a"};\n'+open(f).read()+'\nreturn LB})();'
open('veilleur-vivant.html','w').write(h.replace('/*OLD*/',w('LBA','old.js')).replace('/*NEW*/',w('LBB','new4.js')))
