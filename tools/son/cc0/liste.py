# Sons à remplacer par de vrais enregistrements CC0 (Freesound) : nom -> (recherche, genre). genre : one = coup court, loop = boucle.
# La durée visée est celle de l'ancien fichier (Earshot). Musiques (musique-*) : inchangées.
L = {
 # --- Veilleur / combat commun
 'veilleur-blocage':('shield hit|wooden shield block','one'),'veilleur-chute':('body fall ground','one'),'veilleur-esquive':('cloth whoosh','one'),'veilleur-touche':('punch hit body','one'),
 
 'charge':('whoosh rising slow|wind rising whoosh','one'),'riposte':('sword swing whoosh','one'),
 'grand-elan':('big whoosh swing','one'),'descente':('whoosh down','one'),'lancer':('throw whoosh','one'),
 'impact':('punch impact','one'),'coup-sourd':('heavy thud','one'),'frappe':('anvil hit','one'),'atterrit':('landing thud','one'),'pas':('footstep stone','one'),
 'pas-sable':('footsteps sand|footsteps gravel','one'),'epee':('sword slash','one'),
 'cri-entree':('monster roar','one'),'cri-rage':('monster roar angry','one'),'cri-chute':('monster death roar','one'),
 'feu-preparation':('fire ignite|torch ignite','one'),'feu-jet':('flamethrower burst','one'),'feu-annonce':('fire whoosh|fire burst','one'),'orbe':('energy crackle|magic crackle|electric crackle','one'),
 'bombe':('explosion small','one'),'pont-brise':('wood crash|wood break','one'),'plongeon':('splash big','one'),'explosion':('explosion','one'),
 'tonnerre':('thunder rumble','one'),'grondement':('earth rumble|earthquake rumble','one'),'sourd-profond':('deep rumble boom','one'),
 'bouclier-brise':('glass shield shatter','one'),'pluie-verre':('glass shards falling','one'),'glace':('ice crack','one'),
 'eclat':('crystal shatter','one'),'chute-bloc':('rock impact','one'),'chute-siffle':('falling debris whoosh|whoosh fall','one'),'planches':('wood crack|plank break','one'),
 'montee':('rising whoosh','one'),'accroche':('impact boom hit','one'),'contre-leger':('light impact hit','one'),'surcharge':('crackle long|thunder crackle','one'),
 'decharge':('thunder strike close','one'),'rayon':('fire whoosh roar','one'),'recharge':('blow torch|lantern ignite','one'),'etoiles':('bonfire hiss crackle|embers crackle','one'),'scintille':('glasses tinkling|glass clink','one'),
 'etincelle':('spark crackle','one'),'allumage':('match ignite fire','one'),'braises':('embers crackle','one'),'flamme-baisse':('fire extinguish','one'),
 'dissolution':('sand sliding|sand pour','one'),'masse-molle':('squelch','one'),
 'gerbe':('water splash big','one'),'trainee-eau':('water swoosh','one'),'renvoi-dore':('metal resonant impact','one'),'coeur':('heart beat|heartbeat','one'),'victoire':('bell chime','one'),
 'chaine-c1':('heavy chain|metal chain crash','one'),
 # --- 21 déc. (accord à l'image) : gestes du Colosse qui n'avaient pas de son propre (enclume ou épée par défaut)
 'chaine-arme':('chain rattling','one'),'chaine-lance':('chains whip','one'),'embrasement':('fireball','one'),'pas-colosse':('giant step','one'),
 'ailes':('wing flap','one'),'roche-arrache':('rock crumble','one'),
 # --- cloches
 'cloche':('bell hit','one'),'clochette':('small bell','one'),'carillon':('bell bronze','one'),'cascade-cloches':('church bells ringing','one'),'grosse-cloche':('large bell','one'),
 'cloche-felee':('old bell|bell clank','one'),'cloche-fendue':('broken bell','one'),'cloche-resonance':('church bell strike','one'),'cloche-allume':('bell ding','one'),
 'cloche-sourde-c1':('church bell distant','one'),'cloche-sourde-c2':('distant tolling bell','one'),'cloche-sourde-c3':('bell distant|church bell far','one'),
 'glas':('church bell toll','one'),'glas-court':('church bell','one'),'anneau-tinte':('ring drop metal','one'),'haut-fait':('church bell single','one'),
 # --- C2 : Voix, Ancien, Phare, cale, mer
 'voix-cri':('woman scream','one'),'voix-dernier':('woman wail','one'),'voix-inspire':('woman gasp','one'),'voix-pleur':('woman crying','one'),
 'voix-pleurs-loin':('woman weeping','one'),'voix-rage':('woman scream angry','one'),'cri':('scream','one'),'creature':('creature growl','one'),
 'ancien-rage':('metal creature roar','one'),'phare-rage':('foghorn','one'),'sansfond-rage':('sea monster roar','one'),'corne-brume':('foghorn','one'),
 'bateaux':('wooden boat creak','one'),'cale':('ship creak','one'),'trappe':('trapdoor|creaky door','one'),'maree':('waves sea','one'),
 'lanterne-eau':('object splash water','one'),'lanterne-coule':('underwater bubbles','one'),'lanterne-vibre':('lantern rattle','one'),'lampe-eteinte':('candle blow out','one'),
 'garde-claque':('stick crack','one'),'murmure':('whisper','one'),
 # --- C3 : égarés, chef, masse, souche, cerf, forêt
 'egare-effort-1':('man grunt effort','one'),'egare-effort-2':('grunt effort','one'),'egare-souffre':('man pain groan','one'),'egare-tombe':('body fall','one'),
 'egare-touche':('grunt hit','one'),'egares-gemissent':('zombie groans','one'),'egares-grogne':('zombie groan','one'),'egares-grogne-2':('zombie growl','one'),
 'egares-rage':('zombies roar','one'),'egares-rales':('zombie moan','one'),'egares-soupirent':('sigh','one'),'villageois-tombe':('body fall dirt','one'),
 'chef-appel':('monster call','one'),'chef-arrache':('beast roar|giant roar','one'),'chef-effort-1':('monster grunt','one'),'chef-effort-2':('creature grunt','one'),
 'chef-gemit':('monster moan','one'),'chef-genoux':('monster groan','one'),'chef-hurle':('monster scream','one'),'chef-invoque':('monster chant','one'),
 'chef-part':('monster breath','one'),'chef-rugit':('monster roar','one'),'chef-saisit':('creature growl','one'),'chef-souffre':('monster pain','one'),
 'masse-dechire':('flesh tear','one'),'masse-effort':('creature grunt','one'),'masse-grogne':('creature growl low','one'),'masse-souffre':('creature pain','one'),
 'fusion-egares':('monster transformation','one'),'souche-fend':('tree crack split','one'),'souche-jaillit':('tree falling crack','one'),'souche-rugit':('monster roar deep','one'),
 'cerf-brame':('elk bugle|deer call|stag','one'),'cerf-pietine':('hooves|horse hooves','one'),'cerf-souffle':('horse snort','one'),'baton-plante':('stick hit ground','one'),
 'racines':('branch creak|roots','one'),'racines-brisees':('branch break snap','one'),'cercle-racines':('wood creak','one'),'liane-sol':('rope whip','one'),
 'ecorce-eclat':('wood break','one'),'ecorce-lance':('stick swish','one'),'epine-lance':('swish','one'),'epine-plante':('wood stab','one'),'rose-eclat':('bush rustle|leaves burst','one'),
 'rose-lance':('leaves swoosh','one'),'contre-onde':('heavy fall ground|ground impact boom','one'),'contre-petales':('leaves rustle','one'),'graine':('seed pods','one'),'gerbe-pose':('straw|hay','one'),
 'vesse-eclat':('air puff|puff','one'),'vesse-geante':('gas burst','one'),'essaim':('insects swarm','one'),'ronde-tourne':('whirl whoosh','one'),'porteur-marche':('heavy footsteps','one'),
 'poing-sol':('ground punch','one'),'relache':('release whoosh','one'),'endormi':('snore','one'),'yeux':('monster breathing','one'),'transformation':('wood creaks','one'),
 'tour-lumiere':('torch ignite flame','one'),'livre-glace':('book close','one'),'bougie-allume':('match strike','one'),'bougie-eteinte':('candle blow','one'),
 'foret-vent':('forest wind','loop'),'vent-froid':('cold wind','loop'),'matin':('birds morning','loop'),
 'ambiance-p1':('forest ambience night','loop'),'ambiance-p2':('dark forest ambience','loop'),'ambiance-p3':('forest wind ambience','loop'),
}
# 22 déc. (contrôle de tous les sons) : genre fond = plan d'ambiance joué une fois (fondus longs aux deux bouts, jamais de coupe nette)
L.update({'grondement-c1':('metal rumble','one'),'souffle-c1':('fire whoosh','one'),'tintement-c1':('ship bell single','one'),'corne-c1':('war horn','one'),
 'verre-brise-c23':('glass break','one'),'souche-craque-c3':('splitting tree trunk','one'),'fredonne':('male hum','one'),
 'bourdon-c2':('singing wine glass','loop'),'ambiance-c2-voix':('wind whistling door','loop'),'ambiance-c2-ancien':('sailboat cabin','loop'),'ambiance-c2-phare':('storm sea','loop'),
 'foret-vent':('forest wind','fond'),'vent-froid':('cold wind','fond'),'matin':('dawn chorus','fond')})
# sons nés après la PR 407 (pas d'ancien fichier Earshot) : l'ancien d'un son voisin donne le volume de référence
REF = {'givre-court-c4':'glace','glace-lance-c4':'lancer','glace-dresse-c4':'glace','neige-roule-c4':'glace','pas-neige-c4':'pas','pages-c4':'glace','souffle-givre-c4':'feu-annonce',
 'dalle-c4':'chute-bloc','porte-pierre-c4':'grondement','ambiance-c4-p1':'ambiance-p1',
 'chaine-arme':'chaine-c1','chaine-lance':'grand-elan','embrasement':'feu-jet','pas-colosse':'coup-sourd','ailes':'grand-elan','roche-arrache':'chute-bloc',
 'grondement-c1':'grondement','souffle-c1':'feu-annonce','tintement-c1':'cloche','corne-c1':'corne-brume','verre-brise-c23':'verre-brise','souche-craque-c3':'souche-craque','fredonne':'murmure',
 'bourdon-c2':'ambiance-p1','ambiance-c2-voix':'ambiance-p1','ambiance-c2-ancien':'ambiance-p1','ambiance-c2-phare':'ambiance-p1'}
# 22 déc. (Chapitre IV, phase I) : givre, neige, pages et pierre
L.update({'givre-court-c4':('ice cracking|frozen lake crack','one'),'glace-lance-c4':('icicle|ice swish','one'),'glace-dresse-c4':('ice breaking|ice block','one'),
 'neige-roule-c4':('snow sliding|snow crunch','one'),'pas-neige-c4':('footstep snow','one'),'pages-c4':('flipping pages|paper flutter','one'),
 'souffle-givre-c4':('cold wind gust|wind gust short','one'),'dalle-c4':('stone collapse|rocks falling','one'),'porte-pierre-c4':('stone door|stone sliding','one'),
 'ambiance-c4-p1':('winter wind|snow storm wind','loop')})
# 22 déc. (retours de Kevin) : foudre = claquement puis roulement ; le sol du pont qui casse = pierre, à l'instant du coup
L.update({'foudre-c1':('thunder strike close|electric discharge','one'),'pont-brise':('stone impact|rocks falling','one')})
# 27 déc. (Chapitre VII, entrée de la phase I) : le portail de bois qu'il pousse
L.update({'portail-c7':('heavy wooden door open|castle door open|old church door open','one')})
REF['portail-c7'] = 'trappe'
HUB = {'bouton':('wood tap|wood click','one'),'cloche':('church bell','one'),'souffle':('breath whoosh','one'),'vent':('wind','loop')}
