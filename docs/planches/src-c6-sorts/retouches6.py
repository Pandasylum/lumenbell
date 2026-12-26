"""Retouches des boss (src-c6-persos) et des décors (decors6.js) décidées sur les planches de sorts, sans toucher à leurs sources. poser(js) : js assemblé. Commun aux sorts et aux cinématiques.
Les outils cités (fenteCiel, creuxCiel, coudeB, T6, RU6) viennent de src-c6-sorts."""
def poser(js):
  # les deux lueurs du museau du dragon : creusées comme le reste (fente6.js), au lieu de deux traits clairs
  MUSEAU="{brise(c,L,T('lum',.2,.6),3.400);brise(c,L,T('lum',.62),1.200)}"
  assert MUSEAU in js;js=js.replace(MUSEAU,'BL.fente(c,L,3)')
  # la déchirure du ciel (decors6.js) : ses six zigzags tracés deviennent des lambeaux ouverts, noirs dedans, éclairés sur un bord (Kevin, 25 déc., 13 h 13 : fissures « mal intégrées »)
  CIEL="for(const L of FI){brise(c,L,T('lum',.3,.6),7);brise(c,L,T('lum',.75),2.200)}";assert CIEL in js;js=js.replace(CIEL,"for(const L of FI)fenteCiel(c,L,t);")
  # ailes refermées devant le Monstre : la toile s'assombrit en se fermant, elle se détache du ciel violet
  VT="v=far?.2:.32,a=o.a,pt=";assert js.count(VT)==1;js=js.replace(VT,"v=o.vt!=null?o.vt:far?.2:.32,a=o.a,pt=")
  # le trou de la déchirure : une vraie épaisseur de nuée tout autour et un fond qui a de la profondeur, au lieu d'un aplat noir cerné de blanc
  i=js.index("for(const [k,v,a] of [[1.220,.2,.45]");j=js.index("c.fill();c.clip();",i)+len("c.fill();c.clip();");js=js[:i]+"creuxCiel(c,DE,t,p,o.sf);/* ce save répond au premier restore plus bas : sans lui, la caméra se perdait et les personnages ne suivaient plus les zooms */c.save();c.beginPath();DE.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.clip();"+js[j:]
  # ce qui remue au fond est dessiné par creuxCiel : le pied sous le rouleau de nuée, la pointe libre
  FO='/* au fond, des formes qui remuent */for(let i=0;i<6;i++)tent(c,-60+i*24,190,-1.570+.12*(i-2.500),210+i%3*40,15,{t:t*.6,amp:.4,ph:i*1.300,curl:i%2?.7:-.7,v:.2,suc:i%2?1:-1,n:20});';assert js.count(FO)==1;js=js.replace(FO,"")
  # la rue du Doyen : de vrais toits (toits6.js)
  RU="\n  village(c,arr);";assert js.count(RU)==1;js=js.replace(RU,"\n  T6.rue(c,arr);")
  for A,G in (("B6.rempart(c,[[418,70],","1"),("B6.rempart(c,[[880,70],","-1")):
    i=js.index(A);k=js.index(",{r:10})",i);js=js[:i]+"T6.rempart"+js[i+len("B6.rempart"):k]+","+G+js[k+len(",{r:10}"):]
  # les pierres qui tournent devant la brèche : une seule lumière, la sienne (ruines6.js)
  i=js.index("c.save();c.translate(BX+Math.cos(a)*R*1.300,");k=js.index("c.restore()}}",i);js=js[:i]+"const X=BX+Math.cos(a)*R*1.3,Y=BY-20+z*R*.32+(r()-.5)*150,w=t*.3*(r()-.5)+i;c.save();c.translate(X,Y);RU6.volante(c,s,w,i,X,Y,av?.42:.58,i%5?'pierre':'obs');"+js[k:]
  # phase II : le nuage passe derrière la grande tour ; phase I : les oiseaux volent devant la lune, jamais devant la pierre
  RA="met(c,F.rA,Math.sin(t*.05)*34);";assert js.count(";"+RA)==1;js=js.replace(";"+RA,";"+RA+"if(F.rT)met(c,F.rT);")
  # le réverbère est plus près de nous que l'abri de la cloche : sa lanterne reste devant le toit
  PO="battant6(c,-a*46,56);pose(c,F.cl,0,0);c.restore()}\n  brume(c,440";assert js.count(PO)==1;js=js.replace(PO,PO.replace("\n","\n  if(F.rv)pose(c,F.rv,150,424);"))
  OI="vols(c,t,300,150,5,1);";assert js.count(OI)==1;js=js.replace(OI,"vols(c,t,226,84,5,.6);")
  # chaque merlon a sa propre joue, selon sa place (volumeD6.js)
  MER="pose(c,F.cr,x+dx,371+dy,a)";assert MER in js;js=js.replace(MER,"pose(c,F.crV?F.crV[i]:F.cr,x+dx,371+dy,a)")
  # la main qui tire la chaîne se referme dessus (p3.js, « Il lève la bête »)
  TIR="if(o.h)main(c,H[0],H[1],a,1,{v:.54,m:'acier',k:1.400,L:1.450,G:13,f:.4,";assert TIR in js;js=js.replace(TIR,TIR.replace('f:.4,','f:o.f1==null?.4:o.f1,'))
  # le Roi en selle ou debout sur la bête : la même borne des coudes que partout (volume6.js)
  for A,B in (("E=coude(S,H,56,58,o.pli||-1)","E=coudeB(S,H,56,58,1)"),("E=coude(S,H,52,54,-1)","E=coudeB(S,H,52,54)")):
    assert js.count(A)==1,A;js=js.replace(A,B)
  return js
