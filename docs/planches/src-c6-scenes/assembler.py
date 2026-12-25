#!/usr/bin/env python3
"""Réunit les plans filmés par filmer.js en films avec musique et bruits, et écrit la page à regarder au téléphone.
Un film doit rester sous 32 Mo, plafond de publication : débit limité à 4 Mbit/s. Usage : python3 assembler.py page.html dossier_des_plans dossier_de_sortie [film ...]"""
import sys,json,subprocess,pathlib,numpy as np
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2];page,src,out=map(pathlib.Path,sys.argv[1:4]);seuls=sys.argv[4:];out.mkdir(parents=True,exist_ok=True);SR=48000;IPS=30
js="""const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.addInitScript(()=>window.__arret=1);await p.goto('file://'+process.argv[1]);await p.waitForFunction(()=>window.etat,null,{timeout:90000,polling:200});console.log(JSON.stringify(await p.evaluate(()=>({f:PL.films.map(({g,lab,d,fr,en,v,ve,carte,des})=>({g,lab,d,fr,en,v,ve,carte,des})),a:PL.films.map((f,i)=>PL.sons(i,false)),b:PL.films.map((f,i)=>PL.sons(i,true))}))));await b.close()})()"""
D=json.loads(subprocess.check_output(['node','-e',js,str(page.resolve())]))
FIN=[20,21,22,23];FILMS={'intro':[0,1,2,3,4,5],'intro-en':[0,1,2,3,4,'5en'],'p1':[6,7],'p2':[24,8,9,10],'p3':[11,12,13,14],'sacrifier':[15,16,17]+FIN,'sceller':[15,18,19]+FIN}
cache={}
def son(n):
    if n not in cache:
        f=R/'tools/son/ch6/jeu'/('musique-c6-cine-'+n[2:]+'.mp3') if n.startswith('m-') else R/'shared/sounds'/(n+'.mp3')
        cache[n]=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',str(f),'-f','f32le','-ac','2','-ar',str(SR),'-']),np.float32).reshape(-1,2)
    return cache[n]
num=lambda q:int(str(q).replace('en',''));duree=lambda q:round(D['f'][num(q)]['d']*IPS)/IPS
def bande(nom,L):
    tot=sum(map(duree,L));M=np.zeros((round(tot*SR)+1,2),np.float32);t0=0;S=D['b' if nom=='sceller' else 'a']
    for k,q in enumerate(L):
        d=duree(q);apres=[z[0] for z in S[num(L[k+1])]] if k+1<len(L) else []
        for n,a,v in S[num(q)]:
            x=son(n);i0=max(0,round(-a*SR));deb=t0+max(a,0)
            # un morceau s'arrête au plan suivant s'il n'y joue plus, avec un fondu ; un bruit finit de sonner
            fin=t0+d if n.startswith('m-') else tot;seg=x[i0:i0+max(0,round((fin-deb)*SR))].copy()*v
            if n.startswith('m-') and n not in apres:
                f=round(.9*SR);j=round((t0+d-deb)*SR);g=np.clip((j-np.arange(len(seg)))/f,0,1).astype(np.float32);seg*=g[:,None]
            o=round(deb*SR);seg=seg[:len(M)-o];M[o:o+len(seg)]+=seg
        t0+=d
    p=np.abs(M).max();return M*(min(1,.97/p) if p else 1)
for nom,L in FILMS.items():
    if seuls and nom not in seuls:continue
    if not all((src/f'p{q}.mp4').exists() for q in L):print(nom,'incomplet');continue
    l=out/(nom+'.txt');l.write_text(''.join(f"file '{(src/f'p{q}.mp4').resolve()}'\n" for q in L));a=out/(nom+'.f32');a.write_bytes(bande(nom,L).tobytes())
    subprocess.check_call(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',str(l),'-f','f32le','-ar',str(SR),'-ac','2','-i',str(a),'-map','0:v','-map','1:a','-c:v','libx264','-preset','medium','-tune','animation','-crf','25','-maxrate','4M','-bufsize','8M','-g','30','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',str(out/(nom+'.mp4'))]);l.unlink();a.unlink()
    print(nom,round((out/(nom+'.mp4')).stat().st_size/1e6,1),'Mo')
F={n:[[num(q),duree(q)] for q in L] for n,L in FILMS.items()}
(out/'index.html').write_text((H/'video.html').read_text().replace('/*FONTS*/',(R/'build/fonts.css').read_text()).replace('/*PLANS*/[]',json.dumps(D['f'],ensure_ascii=False)).replace('/*FILMS*/{}',json.dumps(F)))
