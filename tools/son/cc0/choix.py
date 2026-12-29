# 20 déc. (fonte) : 23 sons hors sujet ou trop cristallins rechoisis sur mesures (centroïde, queue, téléchargements) et titres, à juger sur APK.
# Enregistrement retenu pour chaque son (id Freesound, CC0 vérifié à la fabrication), ou (id, début en s). Choix sur titres et durées, à juger sur APK.
# 20 déc. soir (cohérence avec l'image) : chaîne = vraie grosse chaîne, grave ; haut fait = un seul coup de cloche (celui du carillon du hub), plus de carillon de 10 s.
C = {
 'veilleur-blocage':370203,'veilleur-chute':504626,'veilleur-esquive':391448,'veilleur-touche':276600,'charge':558736,'riposte':507466,'grand-elan':523230,'lancer':346373,'impact':841274,'frappe':270588,'atterrit':669714,
# cri-chute : découpe validée par Kevin, faite hors cc0.py (voir credits.json) ; ne pas la régénérer
 'pas':390764,'pas-sable':778568,'epee':441666,'cri-entree':476083,'cri-chute':618192,'feu-preparation':186374,
 'feu-annonce':260555,'bombe':315826,'plongeon':442773,'tonnerre':234736,'grondement':719551,
 'sourd-profond':539968,'bouclier-brise':721363,'glace':262635,'eclat':541601,'chute-bloc':843547,
 'montee':403003,'accroche':718005,'contre-leger':321477,'decharge':840628,'rayon':260554,'recharge':668375,
 'etoiles':86342,'etincelle':232841,'flamme-baisse':155660,'dissolution':467301,
 'masse-molle':649982,'gerbe':320330,'trainee-eau':321489,'renvoi-dore':697758,
 'clochette':452379,'carillon':536731,'cascade-cloches':259191,'cloche-felee':76405,'cloche-fendue':78971,
 'cloche-allume':611113,'cloche-sourde-c1':(805156,0,2.7),'cloche-sourde-c3':802078,'glas':(329324,7.5,5.0),
 'anneau-tinte':767613,
 'voix-cri':618193,'voix-inspire':826714,'voix-pleur':238501,'voix-pleurs-loin':172738,'voix-rage':319258,'cri':402861,
 'creature':699932,'ancien-rage':665881,'phare-rage':616350,'sansfond-rage':837799,'corne-brume':371290,'bateaux':113362,'cale':113361,'trappe':590950,
 'maree':222468,'lanterne-eau':451126,'lanterne-coule':539823,'lanterne-vibre':516739,'lampe-eteinte':242867,'garde-claque':319230,'murmure':193811,
 'egare-effort-1':714591,'egare-effort-2':661242,'egare-souffre':387153,'egare-tombe':417994,'egare-touche':163447,'egares-gemissent':764141,
 'egares-grogne':754438,'egares-grogne-2':555417,'egares-rage':144003,'egares-rales':445995,'egares-soupirent':764106,'villageois-tombe':438311,
 'chef-appel':743078,'chef-arrache':687315,'chef-effort-2':580772,'chef-gemit':643766,'chef-hurle':259281,
 'chef-invoque':669797,'chef-part':813270,'chef-rugit':489901,'chef-saisit':389653,'chef-souffre':567998,
 'masse-grogne':171178,'fusion-egares':428115,'souche-fend':354104,'souche-jaillit':869103,'souche-rugit':469123,
 'cerf-pietine':708542,'cerf-souffle':475483,'baton-plante':319216,'racines':594401,'racines-brisees':452109,'cercle-racines':95263,
 'liane-sol':802697,'ecorce-lance':850166,'epine-lance':614170,'epine-plante':684856,'rose-eclat':178615,'rose-lance':459999,
 'contre-onde':457531,'contre-petales':489940,'graine':610143,'vesse-eclat':714257,'vesse-geante':411887,
 'ronde-tourne':434875,'porteur-marche':383724,'relache':60013,'endormi':121801,'yeux':567723,'transformation':481882,
 'tour-lumiere':386385,'bougie-allume':256804,'bougie-eteinte':656818,
 'ambiance-p1':662095,'ambiance-p3':563572,
 'chaine-c1':(199282,7.04,1.3),
 # 21 déc. (accord à l'image, durée du geste) : chaîne qui s'arme = cliquetis 0,7 s (T.windup .75) ; chaîne lancée = sifflement 0,55 s (T.strike .5) ; rage de la Forge :
 # rugissement de dragon (médiums : il s'entend au téléphone) 1,5 s, embrasement = boule de feu 1,1 s ; pas du Colosse = pas de géant ; ailes ; débris arrachés ;
 # orbe, jet de flamme, allumette coupés à la durée de leur image.
 'chaine-arme':(593458,0,.7),'chaine-lance':(733608,.3,.55),'embrasement':(683179,0,1.1),'ailes':(389634,0,.6),'roche-arrache':(262118,0,.9),
 'cri-rage':(442964,0,1.6),'orbe':(568438,0,1.0),'feu-jet':(395038,0,1.2),'allumage':(524306,0,.8),
 # 22 déc. (contrôle de tous les sons) : sources fabriquées au synthé remplacées par de vraies prises (explosion, battement de cœur, essaim, braises, gerbe posée, coup au sol,
 # chute, grondement du C1, corne, bourdon du dôme, décharge), un seul coup par son là où la coupe en gardait deux, départ calé sur l'attaque, ambiances des cinés de phase du C2.
 'cloche':(554655,.49,1.5),'haut-fait':(554655,.49,3.0),'cloche-resonance':(29671,0,1.45),'cloche-sourde-c2':(824588,.16,1.7),'grosse-cloche':(147913,13.69,2.6),
 'glas-court':(329324,7.62,1.8),'pas-colosse':(457531,.16,.6),'coup-sourd':(342535,.2,.29),'planches':(183451,.45,1.05),'souche-craque-c3':(354104,2.33,1.5),
 'livre-glace':(399669,1.49,.6),'chef-effort-1':(255516,0,.55),'chef-genoux':(345734,0,.85),'masse-souffre':(673811,0,1.0),'masse-effort':(175224,.14,.8),
 'masse-dechire':(762900,0,.95),'ecorce-eclat':(520720,0,.45),'scintille':(377989,0,.9),'pluie-verre':(336425,0,.78),'victoire':(534263,0,1.8),
 'cerf-brame':(407631,0,1.55),'explosion':(251401,.04,1.6),'grondement-c1':(51097,.45,2.2),'poing-sol':(392008,21.28,.38),'coeur':(249716,5.08,.8),
 'chute-siffle':(459981,2.95,1.2),'descente':(475134,0,.9),'surcharge':(415962,1.9,1.14),'essaim':(788025,19.0,1.76),'gerbe-pose':(542690,2.0,.52),
 'braises':(852107,1.0,1.15),'corne-c1':(539956,0,1.3),'fredonne':(368817,0,2.6),'tintement-c1':(353233,.12,1.5),'souffle-c1':(244926,.33,1.25),
 'verre-brise-c23':(221528,.32,.65),'matin':(632039,2.0,7.0),'foret-vent':(606960,2.0,7.0),'vent-froid':(454365,2.0,7.0),'ambiance-p2':(344975,0,24.0),
 'bourdon-c2':(396293,3.0,4.0),'ambiance-c2-voix':(331892,2.0,12.0),'ambiance-c2-ancien':(851577,2.0,12.0),'ambiance-c2-phare':(616222,2.0,12.0),
 'givre-court-c4':(377484,.5,1.3),'glace-lance-c4':(264420,3.75,.6),'glace-dresse-c4':(723875,1.25,1.6),'neige-roule-c4':(751706,0,1.6),'pas-neige-c4':(384424,0,.4),
 'pages-c4':(533743,5.1,1.4),'souffle-givre-c4':(569109,.5,1.9),'dalle-c4':(567249,0,2.0),'porte-pierre-c4':(352829,.2,4.0),'ambiance-c4-p1':(546871,3.75,24.0),
 'hub:bouton':704935,'hub:cloche':(554655,.49),'hub:souffle':349698,'hub:vent':438886,
 # 22 déc. (retours de Kevin), couches (id, début s, durée s, gain dB, retard s) : la foudre = décharge sèche puis tonnerre proche ; le pont = choc de pierre et béton, puis les pierres qui tombent
 'foudre-c1':[(840628,0,3.0,0,.03),(415962,5.75,.4,-2,0)],
 'pont-brise':[(105287,0,1.0,0,0),(522098,0,.8,-2,0),(567249,.1,2.1,-5,.12)],
 # 27 déc. : le portail du C7, le loquet puis les gonds, le temps qu'il pousse
 'portail-c7':(191814,2.1,3.6)}
