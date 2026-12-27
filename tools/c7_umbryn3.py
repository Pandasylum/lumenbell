#!/usr/bin/env python3
"""C7, phase III, troisième partie : porte dans le jeu les huit attaques et le choix (docs/planches/src-c7-p3, partie3.js), sans les recopier à la main.
Usage : ACORN=<dossier de node_modules/acorn> python3 tools/c7_umbryn3.py
La planche est assemblée (build.py), tools/c7_arbre.js n'en garde que ce que le final appelle, et chapters/ch7-the-first-bell/src/js/14-umbryn-final.js est écrit.
C7F_() fabrique un exemplaire neuf du dessin : tous ses calques sont suivis (toile) et rendus d'un coup en quittant la partie (rendsF), rien ne survit d'une partie à l'autre.
Ne pas retoucher ce fichier à la main : changer la planche ou un crochet d'ici, puis relancer."""
import sys,subprocess,importlib.util
sys.dont_write_bytecode=True
from c7_premier import R,C7,T,un
P3=R/'docs/planches/src-c7-p3'
RACINES='FINAL,initF,GARDE,RD,HX,GY,SAUT,w,sm'.split(',')
def main():
    sys.path.insert(0,str(P3));sp=importlib.util.spec_from_file_location('c7p3',P3/'build.py');B=importlib.util.module_from_spec(sp);sp.loader.exec_module(B)
    js=B.script(3)
    a="LB.lang.cur='fr';LB.motion={reduced:()=>false};LB.DA_T.max=80;LB.dpr=2;LB.contre.tient=()=>null;LB.access=Object.assign({T:{},get:()=>false},LB.access||{});\n"
    js=js[js.index(a)+len(a):];m="\nconst US={};const C7=(()=>{\n";j=js.index(m)
    haut=js[:j]+'\nconst US={};\n';bas=js[j+len(m):];bas=bas[:bas.index("const plan1=m=>")]
    # au rayon ultime, les six gardiens sont des esprits (E7) : les géants des autres chapitres, un million de lettres, ne viennent plus
    bas=un(bas,"const L=k<6?GO.L[k]:{B:[-190,-330,250,30],s:1}","const L={B:[-190,-330,250,30],s:1}");bas=un(bas,"if(k<6){let P=L.p(z?.05:-9);if(k===5)P={...P,a1:z?.95:1.3,a2:z?.9:1.25,hx:z?-150:-96,hy:z?-330:-366,ha:z?-.1:.06,g:z?.7:.12};L.f(g,P,2,z?.05:null)}else premier0(g)","premier0(g)")
    bas=un(bas,"(k<6?GO.L[k].h*GO.L[k].s:300)","300")
    # les phrases du choix viennent des textes du jeu (70-texts.js)
    i=bas.index("const CHOIX=");j=bas.index("\n",i);import re as re_
    bas=bas[:i]+re_.sub(r"""\[('[^']*'|"[^"]*"),('[^']*'|"[^"]*"),""",'["","",',bas[i:j])+bas[j:]
    # cuit pièce par pièce, une par image, dans le noir
    bas+="\nconst initF_=[()=>PO.init(),()=>PR.init(),()=>{ARM.init();K6.R.nuit=NB},()=>US_.init()];"
    bas+="\nconst FINAL={A:[A1,A2,A3,A4,A5,A6,A7,A8],A9,DIRECT,CHOIX,choc,scene:(A,m)=>P3.scene(A,m),sons:F=>IMP_.sons(F)},initF=initF_;"
    # l'éclat de la cloche couvre aussi les bords d'un écran large, quand la vue recule
    e_="g.addColorStop(1,'rgba(226,232,255,0)');c.fillStyle=g;c.fillRect(-170,-140,1300,680)"
    haut=haut.replace(e_,e_.replace('-170,-140,1300,680','-420,-300,1900,1100'));bas=bas.replace(e_,e_.replace('-170,-140,1300,680','-420,-300,1900,1100'))
    for t_ in ("*Math.sin(t*7))})`;c.fillRect(",):
        haut=haut.replace(t_+'-170,-140,1300,680',t_+'-420,-300,1900,1100');bas=bas.replace(t_+'-170,-140,1300,680',t_+'-420,-300,1900,1100')
    haut=haut.replace('fillRect(-190,-160,1340,740)','fillRect(-420,-300,1900,1100)');bas=bas.replace('fillRect(-190,-160,1340,740)','fillRect(-420,-300,1900,1100)')
    haut=haut.replace('fillRect(-300,-300,1600,1100)','fillRect(-420,-300,1900,1100)');bas=bas.replace('fillRect(-300,-300,1600,1100)','fillRect(-420,-300,1900,1100)')
    # les cailloux qui dérivent (un quart des traits de l'image) : chacun est gardé en image et ne se repeint que quand il a tourné, une dizaine de fois par seconde ; il se déplace à chaque image
    r='function roc(c,x,y,z,a,i,som){';ou='haut' if r in haut else 'bas';src=un(haut if ou=='haut' else bas,r,'''const ROC={};function roc(c,x,y,z,a,i,som){const m=c.getTransform(),q=Math.min(3,Math.hypot(m.a,m.b)),n=i+(som?'s':'')+(z>6?'g':'p'),R=1.9*z+2,W=Math.ceil(2*R*q),o=ROC[n]||(ROC[n]={e:document.createElement('canvas')});
  if(o.a==null||o.e.width<o.W||Math.abs(a-o.a)>(z>9?.1:.2)||Math.abs(z-o.z)>.05*z||o.q!==q||Math.abs(x-o.x)>40){if(o.e.width<W)o.e.width=o.e.height=W;const g=o.e.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,o.e.width,o.e.width);g.setTransform(q,0,0,q,R*q-x*q,R*q-y*q);roc_(g,x,y,z,a,i,som);Object.assign(o,{a,z,q,x,R,W})}
  const k=z/o.z,r=o.R*k;c.drawImage(o.e,0,0,o.W,o.W,x-r,y-r,2*r*o.W/(2*o.R*q),2*r*o.W/(2*o.R*q))}
function roc_(c,x,y,z,a,i,som){''')
    if ou=='haut':haut=src
    else:bas=src
    (T/'b.js').write_text(bas,encoding='utf-8')
    subprocess.run(['node',R/'tools/c7_arbre.js','--bloc',T/'b.js',T/'b2.js',','.join(RACINES)],check=True)
    js="const P_={};\n"+haut+"{\n"+(T/'b2.js').read_text(encoding='utf-8')+"\nObject.assign(P_,{"+','.join(RACINES)+"});}\n"
    out=T/'brut.js';out.write_text(js,encoding='utf-8');print('réuni :',len(js))
    S=C7/'src/js/14-umbryn-final.js'
    subprocess.run(['node',R/'tools/c7_arbre.js','--objet','C7F','--titre',"l'Umbryn, troisième partie : les huit attaques, puis le choix",'--source','tools/c7_umbryn3.py','--planche','docs/planches/src-c7-p3',out,S,'P_'],check=True)
    # un exemplaire par partie jouée : une fabrique, et chaque calque passe par la liste TOILES
    s=S.read_text(encoding='utf-8');s=un(s,"const C7F=(()=>{'use strict';","const C7F_=TOILES=>{'use strict';const toile_=garde=>{const e=document.createElement('canvas');e.width=e.height=1;e.__g=garde;TOILES.push(e);return e},calque_=(w,h,f,o)=>{const e=LB.cacheLayer(w,h,f,Object.assign({},o,{jet:true}));e.__g=o&&o.garde;TOILES.push(e);return e},rogne_=(e,x,y,w,h)=>{/* une grande image posée en x, y, w, h : on n'en garde que la partie peinte */const n=8,a=Math.ceil(e.width/n),b=Math.ceil(e.height/n),q=document.createElement('canvas');q.width=a;q.height=b;const g=q.getContext('2d',{willReadFrequently:true});g.drawImage(e,0,0,a,b);const D=g.getImageData(0,0,a,b).data;let l=a,t=b,r=-1,d=-1;for(let j=0;j<b;j++)for(let i=0;i<a;i++)if(D[(j*a+i)*4+3]){l=Math.min(l,i);r=Math.max(r,i);t=Math.min(t,j);d=Math.max(d,j)}LB.mem.zero(q);l=Math.max(0,l-2)*n;t=Math.max(0,t-2)*n;r=Math.min(e.width,(r+3)*n);d=Math.min(e.height,(d+3)*n);const o=toile_(),k=w/e.width,m=h/e.height;o.width=Math.max(1,r-l);o.height=Math.max(1,d-t);o.getContext('2d').drawImage(e,-l,-t);LB.mem.zero(e);o.__r=[x+l*k,y+t*m,o.width*k,o.height*m];return o},vu_=e=>{if(!e.width){TOILES.perdues=(TOILES.perdues||0)+1;e.width=e.height=1}e.__k=TOILES.k;return e};")
    assert s.endswith("\nreturn P_})();\n"),s[-40:]
    s=s[:-len("})();\n")]+"};\n";i=s.index("calque_=(w,h,f,o)");i=s.index("e.__k=TOILES.k;return e};",i)+25
    s=s[:i]+s[i:].replace("document.createElement('canvas')","toile_()").replace("LB.cacheLayer(","calque_(").replace("'#ffe066'","LB.WATCHER_T.lantern.idle");# les gardiens au fond (FOND7) et leurs corps gardés en image (GA7) reviennent plus tard : jamais rendus en route
    s=un(s,"GA7[k]={e:toile_()}","GA7[k]={e:toile_(1)}");a='if(L[i])return L[i];const e=toile_()';s=un(s,a,a[:-1]+'1)')
    # leurs corps nus, cuits à deux points par unité au lieu de trois : la matière les recouvre
    s=un(s,"c.translate(115,145);f(c)},{k:3})","c.translate(115,145);f(c)},{k:2,garde:1})")
    s=s.replace('{k:kM(k)});L._b=','{k:kM(k),garde:1});L._b=')
    # les grandes images qu'une attaque garde pour elle se repeignent si une autre les redemande
    for a,b in (("return c=>{L=L||fais();c.drawImage(L,-170,-140,1300,880)}","return c=>{L=L&&L.width?L:rogne_(fais(),-170,-140,1300,880);c.drawImage(L,...L.__r)}"),("return c=>{L=L||FIN.avec(","return c=>{L=L&&L.width?L:rogne_(FIN.avec("),("return e});c.drawImage(L,-370,-140,1700,880)}","return e}),-370,-140,1700,880);c.drawImage(L,...L.__r)}"),("if(L[n])return L[n];const S=n?PANS","if(L[n]&&L[n].width)return L[n];const S=n?PANS"),("if(IM[n])return IM[n];const L={B:","if(IM[n]&&IM[n].e.width)return IM[n];const L={B:"),("return()=>L||(L=FIN.avec(","return()=>L&&L.width?L:(L=FIN.avec("),("return()=>I||(I=FIN.avec(","return()=>I&&I.width?I:(I=FIN.avec(")):s=un(s,a,b)
    s=un(s,"ESP.guide(","(f=>{P_.guide=f})(");S.write_text(s,encoding='utf-8')
    # vu_ note l'attaque où une image a servi : 53-final.js rend celles des attaques passées ; perdues compte celles qu'on redemande à tort (tests/ch7-p3-final.js)
    subprocess.run(['node',R/'tools/c7_vues.js',S],check=True)
    print(S.stat().st_size)
if __name__=='__main__':main()
