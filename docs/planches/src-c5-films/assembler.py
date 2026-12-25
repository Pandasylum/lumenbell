#!/usr/bin/env python3
"""Réunit les plans filmés (src-c6-scenes/filmer.js) avec leurs musiques et leurs bruits, et écrit la page à regarder au téléphone.
Usage : python3 pages.py D ; node ../src-c6-scenes/filmer.js D/cines.html D/c 0,1,2,3,4,5,6 ; … D/intro.html D/i 0,…,10,4en,10en ; python3 assembler.py cines|intro D/page.html D/plans sortie
--son : les images n'ont pas changé, seul le son est refait dans les films déjà montés dans sortie.
Un film doit rester sous 32 Mo, plafond de publication."""
import sys,json,subprocess,pathlib,numpy as np
H=pathlib.Path(__file__).resolve().parent;P=H.parent;R=H.parents[2];SON='--son' in sys.argv;quoi,*A=[a for a in sys.argv[1:] if a!='--son'];page,src,out=map(pathlib.Path,A[:3]);out.mkdir(parents=True,exist_ok=True);SR=48000;IPS=30
C={'cines':dict(titre='Chapitre V · les cinématiques',quoi="Les cinématiques animées du chapitre V en haute définition, avec musique et bruits : entrée et fin de chaque phase. On enchaîne les scènes, on en choisit une, on met en pause, au ralenti ou en plein écran.",sons='src-c5-cines/son',films={'p1':[0,1],'p2':[2,3],'p3':[4,5],'p4':[6]}),
 'intro':dict(titre='Chapitre V · intro et outro',quoi="L'intro et l'outro animées du chapitre V en haute définition, avec musique et sous-titres français ou anglais. On enchaîne les plans, on en choisit un, on met en pause, au ralenti ou en plein écran.",sons='src-c5-intro/son',films={'intro':[0,1,2,3,4],'intro-en':[0,1,2,3,'4en'],'outro':[5,6,7,8,9,10],'outro-en':[5,6,7,8,9,'10en']})}[quoi]
js="""const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.addInitScript(()=>window.__arret=1);await p.goto('file://'+process.argv[1]);await p.waitForFunction(()=>window.etat,null,{timeout:90000,polling:200});console.log(JSON.stringify(await p.evaluate(()=>PL.films.map(({g,lab,d,fr,en,son})=>({g,lab,d,fr,en,son})))));await b.close()})()"""
D=json.loads(subprocess.check_output(['node','-e',js,str(page.resolve())]));cache={}
def son(n):
    if n not in cache:
        f=P/C['sons']/(n+'.mp3');f=f if f.exists() else R/'shared/sounds'/(n+'.mp3')
        cache[n]=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',str(f),'-f','f32le','-ac','2','-ar',str(SR),'-']),np.float32).reshape(-1,2)
    return cache[n]
num=lambda q:int(str(q).replace('en',''));duree=lambda q:round(D[num(q)]['d']*IPS)/IPS
def bande(nom,L):
    tot=sum(map(duree,L));M=np.zeros((round(tot*SR)+1,2),np.float32);t0=0
    def pose(x,deb,fin,v,fondu):
        o=round(deb*SR);seg=x[:max(0,round((fin-deb)*SR))].copy()*v
        if fondu:seg*=np.clip((round((fin-deb)*SR)-np.arange(len(seg)))/(.9*SR),0,1).astype(np.float32)[:,None]
        seg=seg[:len(M)-o];M[o:o+len(seg)]+=seg
    if quoi=='intro':pose(son(nom.replace('-en','')),0,tot,1,False)
    else:
        for q in L:# comme la page d'origine : chaque scène finit ses sons en 0,9 s
            for n,a,v in D[num(q)]['son']:pose(son(n),t0+max(a,0),t0+duree(q),v,True)
            t0+=duree(q)
    p=np.abs(M).max();return M*(min(1,.97/p) if p else 1)
for nom,L in C['films'].items():
    l=out/(nom+'.txt');l.write_text(''.join(f"file '{(src/f'p{q}.mp4').resolve()}'\n" for q in L));a=out/(nom+'.f32');a.write_bytes(bande(nom,L).tobytes())
    if SON:
        v=out/(nom+'.mp4');w=out/(nom+'.neuf.mp4');subprocess.check_call(['ffmpeg','-y','-loglevel','error','-i',str(v),'-f','f32le','-ar',str(SR),'-ac','2','-i',str(a),'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',str(w)]);w.replace(v)
    else:subprocess.check_call(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',str(l),'-f','f32le','-ar',str(SR),'-ac','2','-i',str(a),'-map','0:v','-map','1:a','-c:v','libx264','-preset','medium','-tune','animation','-crf','24','-maxrate','4M','-bufsize','8M','-g','30','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',str(out/(nom+'.mp4'))]);l.unlink();a.unlink()
    print(nom,round((out/(nom+'.mp4')).stat().st_size/1e6,1),'Mo',flush=True)
s=(H/'page.html').read_text(encoding='utf-8')
for a,b in {'/*FONTS*/':(R/'build/fonts.css').read_text(),'/*TITRE*/':C['titre'],'/*QUOI*/':C['quoi'],'/*PLANS*/[]':json.dumps([{k:v for k,v in f.items() if k!='son'} for f in D],ensure_ascii=False),'/*FILMS*/{}':json.dumps({n:[[num(q),duree(q)] for q in L] for n,L in C['films'].items()}),'/*DEUX*/0':'1' if quoi=='intro' else '0'}.items():s=s.replace(a,b)
(out/'index.html').write_text(s,encoding='utf-8')
