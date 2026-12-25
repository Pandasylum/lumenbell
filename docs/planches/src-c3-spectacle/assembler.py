#!/usr/bin/env python3
"""Pose musiques et bruits du jeu (shared/sounds) sur les scènes filmées par filmer.js et écrit la page à regarder au téléphone.
Usage : python3 assembler.py dossier_des_scenes sortie [scène ...]. Une liste de sons = [seconde, fichier, force, vitesse, début dans le fichier]. Avant = les sons du jeu d'aujourd'hui, relevés sur 84-sfx.js."""
import sys,json,subprocess,pathlib,numpy as np
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2];src,out=map(pathlib.Path,sys.argv[1:3]);seules=sys.argv[3:];out.mkdir(parents=True,exist_ok=True);SR=48000
V=.8  # force générale des bruits, sous la musique
m=lambda n,t=0,v=.7,d=0:[t,'musique-c3-'+n,v,1,d]
PAS=lambda a,b,e=.55:[[a+i*e,'pas-feuilles-c3',.2,.9+.1*(i%3)] for i in range(int((b-a)/e))]
CHUTES=[[t,'egare-tombe',.4,r] for t,r in[(3.05,.97),(3.2,.96),(3.4,.92),(3.75,1.08),(4.05,1.09),(4.2,.88),(5,1.05)]]
COUP=[[0,'renvoi-dore',.4],[.1,'riposte',.35],[.7,'charge',.35,.8],[2.1,'explosion',.6],[2.1,'egare-touche',.5],[2.25,'racines-brisees',.5]]
BRAME=[m('p3-1',0,.6),[0,'ambiance-p3',.3],[6.1,'cerf-brame',.5],[6.2,'veilleur-blocage',.4],[6.45,'charge',.35],[7.3,'relache',.45],[7.55,'riposte',.4],[8.1,'liane-fouet-c3',.4],[8.4,'explosion',.45,.8],[8.4,'ecorce-eclat',.4]]
FUS=[m('s-p2in')]+[[t,'egare-tombe',.2+.02*i,1.2] for i,t in enumerate([.5,1.1,1.7,2.3,2.95,3.6])]+[[t,'racines',.1,1.2] for t in(.5,1.7,2.95)]+[[4.65,'chef-rugit',.55],[5.4,'chef-effort-2',.45],[6,'baton-plante',.6],[6,'grondement',.35,1.2],[6.5,'egares-rales',.4],[7,'fusion-egares',.5],[7.35,'masse-effort',.35],[8.05,'masse-effort',.35],[9,'racines',.5],[10.3,'racines-brisees',.6],[10.35,'chef-effort-2',.45],[11.4,'chef-rugit',.55],[11.45,'egares-rage',.6],[11.45,'grondement',.3]]
CHEF=[m('s-p2out'),[0,'chef-souffre',.5],[.05,'riposte',.4],[1.25,'ecorce-eclat',.45],[1.25,'racines-brisees',.6],[1.4,'baton-plante',.5],[2.2,'chef-rugit',.55],[3.25,'chef-effort-1',.45],[3.75,'racines-brisees',.6],[3.85,'masse-dechire',.5],[4.55,'poing-sol',.5],[4.6,'egare-tombe',.4],[5.3,'chef-effort-2',.45],[6.1,'baton-plante',.5],[6.95,'chef-appel',.5],[7.65,'chef-gemit',.45],[8.15,'chef-genoux',.45],[9.8,'baton-plante',.4]]
NAIS=[m('s-p3trans'),[0,'explosion',.5],[.05,'riposte',.4],[.35,'allumage',.4],[.9,'souche-fend',.55]]
S={
'foret':('Le décor','La forêt se referme de phase en phase',14.5,
  [m('p1',0,.55),[0,'foret-vent',.4]],
  [m('p1',0,.55),[0,'foret-vent',.4],[4.7,'racines',.45],[5.1,'bois-craque-c3',.5],[5.9,'souche-craque-c3',.4],[6.6,'liane-sol',.3],[9.5,'grondement',.45],[9.6,'racines',.6],[10,'bois-craque-c3',.6],[10.7,'souche-craque-c3',.5],[11.4,'bois-craque-c3',.5,.85],[12.3,'foret-vent',.5]]),
'dur':('La forêt en Difficile','Un arbre de plus à chaque rage',20.9,
  [m('p1',0,.55),[0,'foret-vent',.4]],
  [m('p1',0,.55),[0,'foret-vent',.4],[2.2,'racines',.45],[2.2+.3,'bois-craque-c3',.5],[2.2+1,'souche-craque-c3',.35],[7.9,'racines',.45],[7.9+.3,'bois-craque-c3',.5],[7.9+1,'souche-craque-c3',.35],[9.9,'racines',.45],[9.9+.3,'bois-craque-c3',.5],[9.9+1,'souche-craque-c3',.35],[12.9,'racines',.45],[12.9+.3,'bois-craque-c3',.5],[12.9+1,'souche-craque-c3',.35],[14.8,'racines',.45],[14.8+.3,'bois-craque-c3',.5],[14.8+1,'souche-craque-c3',.35],[17.5,'cerf-brame',.45]]),
'perdu':('Intro','Le perdu, pris par les racines',7,
  [m('intro',0,.7,20.4),[1.05,'foret-vent',.4],[1.35,'bougie-eteinte',.45],[2.25,'villageois-tombe',.5],[2.95,'transformation',.5],[5.1,'yeux',.35],[5.5,'yeux',.35,1.1],[5.9,'yeux',.35,.9]],
  [m('intro',0,.7,20.4),[1.05,'foret-vent',.4],[1.35,'bougie-eteinte',.45],[2.25,'villageois-tombe',.5],[2.7,'grondement',.4],[2.95,'souche-jaillit',.5],[2.98,'racines',.6],[3.3,'liane-claque-c3',.6],[3.4,'racines',.6,.85],[4.5,'coup-sourd',.6],[5.15,'yeux',.5],[5.75,'yeux',.4,1.1],[6.0,'yeux',.4,.9],[6.2,'egares-gemissent',.35]]),
'tour':('Outro','La tour rallumée',6,
  [m('outro',0,.7,17.4),[.4,'tour-lumiere',.5],[2.4,'bougie-allume',.4],[2.9,'bougie-allume',.4,1.1],[3.4,'bougie-allume',.4,.95],[4.2,'anneau-tinte',.4]],
  [m('outro',0,.7,17.4),[.2,'tour-lumiere',.55],[1.7,'embrasement',.45],[1.75,'grosse-cloche',.6],[2.0,'bougie-allume',.4],[2.4,'bougie-allume',.4,1.1],[2.8,'bougie-allume',.4,.95],[2.3,'foret-vent',.5],[3.4,'carillon',.35]]),
'fusion':('Le chef se dresse','Les Égarés le prennent, il monte devant la lune',13.6,FUS,
  FUS+[[6.95,'liane-claque-c3',.6],[7.3,'chef-saisit',.5],[7.62,'liane-claque-c3',.55,.9],[7.95,'chef-saisit',.5,1.05],[8.26,'liane-claque-c3',.6,1.1],[8.5,'chef-souffre',.4],[8.76,'souche-jaillit',.55]]),
'chef':('La chute du chef','Son dernier bond, puis les racines chargent',14,CHEF,
  CHEF+[[8.95,'chef-part',.45],[10.62,'grondement',.6],[10.75,'racines',.7],[10.9,'roche-arrache',.5],[11.3,'racines-brisees',.5],[11.7,'roche-arrache',.5,.9],[11.95,'souche-jaillit',.6],[12.3,'lanterne-vibre',.4],[13.05,'poing-sol',.6],[13.1,'liane-sol',.5]]),
'naiss':('La naissance du Cerf','Deux yeux dans la fente, la souche éclate',11.4,
  NAIS+[[1.6,'souche-fend',.5],[1.75,'racines-brisees',.5],[1.9,'poing-sol',.4],[2.4,'poing-sol',.4],[2.9,'poing-sol',.45],[3.2,'poing-sol',.5],[3.45,'souche-fend',.5],[3.95,'racines-brisees',.5]],
  NAIS[1:]+[m('s-p3trans',0,.7),[3.95,'yeux',.6],[4.5,'yeux',.3,.9],[4.75,'souche-craque-c3',.5],[4.8,'grondement',.55],[5.55,'souche-jaillit',.8],[5.6,'explosion',.6,.8],[5.65,'ecorce-eclat',.5],[5.7,'racines-brisees',.6],[7.0,'cerf-brame',.8],[8.62,'poing-sol',.8],[8.63,'impact',.6],[8.9,'cerf-souffle',.4],[10.4,'cerf-souffle',.35,.9]]),
'cerf':('Le Cerf en combat','Il respire, gratte le sol, encaisse de tout son corps',11.9,BRAME,
  BRAME+[[1.2,'cerf-souffle',.4],[2.5,'cerf-pietine',.45],[3.1,'cerf-pietine',.4,1.05],[4.0,'cerf-souffle',.4,.95],[8.37,'cerf-brame',.4,1.1],[8.6,'racines',.4,1.2],[8.95,'poing-sol',.55],[9.75,'cerf-souffle',.45,.9],[10.3,'cerf-pietine',.4]]),
'egares':('La fin des Égarés','Le dernier tend la main vers la lanterne',14.2,
  [m('s-p1out')]+COUP+CHUTES+[[6.35,'egare-tombe',.4],[6.35,'egares-soupirent',.4],[7.55,'glas-court',.5],[7.55,'clochette',.2,.8]],
  [m('s-p1out')]+COUP+CHUTES+[[6.1,'egare-souffre',.35,.85],[8.1,'egares-soupirent',.45],[8.6,'bougie-eteinte',.35],[9.75,'egare-tombe',.5,.9],[10.35,'glas-court',.75],[11.5,'glas-court',.65],[12.65,'glas-court',.6]]),
}
# barre des temps sous l'image, pour la scène de combat : les mêmes temps avant et après
AVANT={'naiss':9.4,'egares':10.8,'chef':12.8}  # les scènes d'aujourd'hui s'arrêtent là
BAR={'cerf':[[0,5,'Au repos'],[5,6.2,'Il annonce son brame'],[6.2,7.25,'On tient'],[7.25,7.5,'On relâche'],[7.5,8.37,'Le contre part'],[8.37,9.67,'Il encaisse'],[9.67,11.9,'Il se relève']]}
cache={}
def son(n):
    if n not in cache:cache[n]=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',str(R/'shared/sounds'/(n+'.mp3')),'-f','f32le','-ac','2','-ar',str(SR),'-']),np.float32).reshape(-1,2)
    return cache[n]
def bande(L,d):
    M=np.zeros((round(d*SR),2),np.float32)
    for t,n,v,*z in L:
        r=z[0] if z else 1;x=son(n)[round((z[1] if len(z)>1 else 0)*SR):];mus=n.startswith('musique')
        if r!=1:i=np.arange(0,len(x)-1,r);k=i.astype(int);f=(i-k)[:,None].astype(np.float32);x=x[k]*(1-f)+x[k+1]*f
        o=round(t*SR);x=x[:len(M)-o].copy()*(v if mus else v*V)
        if len(z)>1 and z[1]:x[:SR//4]*=np.linspace(0,1,SR//4)[:,None]
        M[o:o+len(x)]+=x
    M[-SR//2:]*=np.linspace(1,0,SR//2)[:,None];p=np.abs(M).max();return M*min(1,.95/p)
for k,(g,lab,d,av,ap) in S.items():
    if seules and k not in seules:continue
    for pre,L in(('_',av),('',ap)):
        v=src/(pre+k+'.mp4')
        if not v.exists():print(pre+k,'manque');continue
        dd=AVANT.get(k,d) if pre else d;a=out/'son.f32';a.write_bytes(bande(L,dd).astype(np.float32).tobytes());f=out/(('avant-' if pre else '')+k+'.mp4')
        subprocess.check_call(['ffmpeg','-y','-loglevel','error','-i',str(v),'-f','f32le','-ar',str(SR),'-ac','2','-i',str(a),'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','160k','-t',str(dd),'-movflags','+faststart',str(f)]);a.unlink();print(f.name,round(f.stat().st_size/1e6,1),'Mo')
ordre=['perdu','foret','dur','egares','fusion','chef','naiss','cerf','tour']
D=[dict(k=k,g=S[k][0],lab=S[k][1],d=S[k][2],da=AVANT.get(k,S[k][2]),bar=BAR.get(k)) for k in ordre]
(out/'index.html').write_text((H/'page.html').read_text(encoding='utf-8').replace('/*FONTS*/',(R/'build/fonts.css').read_text()).replace('/*SCENES*/[]',json.dumps(D,ensure_ascii=False)),encoding='utf-8')
