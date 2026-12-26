"""La cour accordée à sa lumière (lune pêche, crépuscule violet) et trois appuis corrigés. Une ligne par matière : (avant, après, nombre de places).
Rien ici : la bannière (un autre lot), le bleu du novice et du mannequin, Vharos, la pierre, le ciel et la citadelle."""
P=lambda t:','.join("'#"+x+"'" for x in t.split())
TEINTES=[
 # feuilles d'automne : du orange vif au rose rouille
 (P('1d1527 3a2230 6b3431 a5553a d98d52 ffd596'),P('1d1429 392036 62323f 91504b c08069 ffd3ab'),1),
 # lierre, mousse, touffes d'herbe : du vert-gris au brun mauve
 (P('17141f 272431 3f3d3d 646048 99905c e2cf94'),P('181223 2a2036 443642 675250 9b7c69 e8c4a0'),1),
 # bottes de paille, botte qui roule
 (P('1e1420 3e2b2f 664c3e 9a7650 cfa66e ffe2ac'),P('1e1224 402939 6b4a4b 9e705d d4a07d ffdab4'),2),
 (P('33242e 7a5c48 b99060 f0cd90'),P('332130 7a544f b98a6e f2c6a2'),1),
 ("'rgba(226,186,126,.5)'","'rgba(232,184,150,.5)'",1),
 # paille du mannequin : encore dorée, c'est lui qu'on regarde
 (P('1f1720 453538 7a6349 b0935d dcc07c f8e8b4'),P('1f1523 47323b 7e5d4d b48a65 e2b98a fbe2bc'),1),
 ("'#d9b277','#fff0c0'","'#d9a985','#ffe9cb'",1),("'#6a5434','#c69a52'","'#6c4d42','#c8946a'",1),("'#5c4a34','#c69a52'","'#5e4440','#c8946a'",2),
 # cordes, tambour du treuil, sac, boule
 (P('2a1c18 6e553a b2925e'),P('2a1920 6e4e44 b88a6c'),1),("'#8d7148'","'#8f6955'",1),("'#a98858'","'#b08468'",1),
 (P('171018 3b2c2a 6b5444 9a7d5c c8aa7c ecd6a6'),P('171021 3b2932 6b4e4c 9b7565 cba087 f0cfb1'),1),
 (P('1a1016 3c2422 6b4230 9c6a42 cd9d68 f0d3a0'),P('1a101b 3c2229 6b3f3a 9c654e cf9877 f2cfab'),1),
 # rafale : feuilles, tourbillon de paille
 (P('3a2422 7a4a34 b5764a'),P('3a2130 78443f b3725c'),1),(P('2f2a2e 5f5146 9c8562'),P('30263a 614e50 9e7d6c'),1),(P('3c2126 7c3c34 bb6a4c'),P('3c1f30 793a43 b9685b'),1),
 (P('3a2a22 8a6e44 c9a868 f4dfa4'),P('3a2630 8a6352 cba07c f6d9b4'),1),
 # cloche de la cour : bronze au lieu d'orange
 ("'#8a5434'","'#7c4a42'",1),("'#5a3230'","'#4f2b38'",1),("'#c98a4c'","'#b97f62'",1),("poly(c,[[9,4],[20,4],[22,40],[15,40],[11,20]],'#ffd596')","poly(c,[[9,4],[20,4],[22,40],[15,40],[11,20]],'#ffd2a8')",1),("'#e0a05a'","'#d39a74'",1),
 # grand chat : toujours gris-brun, l'ombre passe au mauve
 ("N='#927a69',n1='#66514a',ra='#33232a',cr='#ecd8c0'","N='#8d716d',n1='#5f4850',ra='#321f2d',cr='#ecd0bf'",1),("'#a38a76'","'#9f817a'",1),
 # pot du chaton, sa plante, la feuille qu'il pousse
 ("'#7a4030'","'#6d3a3d'",2),("'#b8694a'","'#a2625a'",1),("'#d88f64'","'#d0967d'",1),("'#c97c56'","'#b97864'",1),("'#6d7748'","'#5c5050'",2),("'#a9b070'","'#a5886d'",2),
 ("'#d9783a'","'#b5654f'",1),("'#ffc07a'","'#f0b590'",1)]
APPUIS=[
 # la troisième botte flottait au-dessus du vide entre les deux autres : posée sur celle du fond
 ("botte(c,1106,560,0,.86,5);botte(c,1112,430,0,.9,8);botte(c,1108,500,38,.84,3);","botte(c,1106,560,0,.86,5);botte(c,1108,561,36,.82,3);botte(c,1112,430,0,.9,8);"),
 # la botte du chat et les poteaux n'avaient pas d'ombre : elle part de la lune, comme les bandes de lumière du sol
 ("botte(c,1106,560,0,.86,5);","""const OL=(x,z,w,d,k)=>{const a=P(x-w,z),b=P(x+w,z),e=P(x+w,z+d),l=p=>[L[0]+(p[0]-L[0])*k,HZ+(p[1]-HZ)*k],A=l(a),B2=l(b),E2=l(e);c.fillStyle=lg(c,0,a[1],0,A[1],[[0,'rgba(14,6,26,.62)'],[.5,'rgba(14,6,26,.4)'],[1,'rgba(14,6,26,0)']]);T(c,[a,A,B2,E2,e,b]);c.fill()};
  for(const z of GZ)OL(GX0,z-12,12,24,1.45);OL(CHAT_B[0],CHAT_B[1],46.4,44,1.3);botte(c,1106,560,0,.86,5);"""),
 # la lune est droit derrière le mannequin : l'ombre de la meule vient vers nous, pas de côté
 ("c.ellipse(-14,5,74,13,0,0,TAU)","c.ellipse(0,6,62,14,0,0,TAU)"),
 # le pan tombé où le chaton s'assoit : le lierre part plus bas, on voit le dessus de la pierre, son bout cassé et son arête claire
 ("lierre(c,[P(556,ZR,104),P(540,ZR,84),P(548,ZR,60),P(530,ZR,34)],15,46,5,2.5);","lierre(c,[P(572,ZR,80),P(554,ZR,66),P(556,ZR,44),P(536,ZR,20)],13,46,5,2.5);{const [a,b,h]=MER[3],e=b-30;poly(c,w(a,e,ZR2,h,ZR,h),css(ramp(PI_,.86)));trait(c,[P(a,ZR,h),P(e,ZR,h)],RIM+'.95)',1.5)}"),
 # les touffes grandissent en approchant
 ("touffe(c,p[0],p[1],s,d)}","touffe(c,p[0],p[1],(s*.3+.7)*F(z),d)}")]
def accorde(s):
    a=s.index('const CHATON=(()=>');fin=s.index('</script>',a);t=s[a:fin]
    for x,y,n in TEINTES+[(x,y,1) for x,y in APPUIS]:
        assert t.count(x)==n,(t.count(x),n,x[:80]);t=t.replace(x,y)
    return s[:a]+t+s[fin:]
