# Planche décors élargis : captures Avant (v4, arène 16:9 seule) / Après (décor prolongé jusqu'aux bords), 873 × 393 (téléphone paysage), ×2.
import base64,sys,pathlib
D=pathlib.Path(sys.argv[1]);O=pathlib.Path(sys.argv[2])
N={1:('Chapitre I',['Le pont','La Fonderie','Le Clocher']),2:('Chapitre II',['La Voix Creuse','L\'Ancien de Rouille','Le Phare Noyé']),3:('Chapitre III',['Les Égarés','La Ramure','Le Bois-Sourd'])}
im=lambda f:'data:image/jpeg;base64,'+base64.b64encode((D/f).read_bytes()).decode()
h=['<!DOCTYPE html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Planche décors élargis (paysage mobile)</title>',
'<style>body{margin:0;background:#15121c;color:#e8e2d4;font:16px/1.45 Georgia,serif;padding:18px}h1{font-size:22px;margin:0 0 6px}h2{font-size:19px;margin:26px 0 8px;color:#f0b070}p.i{color:#b9b0a0;margin:0 0 14px;max-width:900px}figure{margin:0 0 18px}figure img{width:100%;max-width:873px;display:block;border-radius:14px;border:3px solid #2d2838}figcaption{max-width:873px;margin-top:4px}.ab{display:flex;gap:6px;margin:0 0 6px}.ab button{font:inherit;padding:6px 14px;border-radius:6px;border:1px solid #554;background:#221d2c;color:#ddd}.ab button.on{background:#e8e2d4;color:#111}</style>',
'<h1>Paysage mobile : le décor jusqu\'aux bords de l\'écran</h1>',
'<p class="i">v2, sans miroir. Avant : l\'arène 16:9 entière, bandes sombres sur les côtés (v4). Après : l\'arène ne bouge pas (mêmes positions, même toucher) ; le décor de chaque phase est vraiment dessiné à gauche et à droite jusqu\'au bord du téléphone, dans sa continuité : pont, parapet et arches (C1-I), mur de la chaîne, quai et passerelle de la Fonderie (C1-II), parapet, dalles et pics (C1-III), mur et quai de la salle, muraille et plafond de la cale, pont de l\'épave et mer (C2), bois, colline du village, voûte et parvis (C3). Rien n\'est recopié en miroir : le Phare, la lune, la tour restent uniques. Les pièces de premier plan des coins (souches, membrures, fougères) partent au bord de l\'écran. Rien n\'est rogné ; le boss peut déborder de l\'arène. Sur ordinateur et en portrait, rien ne change.</p>']
for c,(t,ps) in N.items():
  h.append('<h2>'+t+'</h2>')
  for p,n in enumerate(ps,1):
    k=f'f{c}{p}'
    h.append(f'<figure><div class="ab"><button class="on" data-s="a">Après</button><button data-s="b">Avant</button></div><img data-a="{im(k+"-a.jpg")}" data-b="{im(k+"-b.jpg")}" src="{im(k+"-a.jpg")}" alt="{t}, phase {p}"><figcaption>Phase {"I"*p if p<4 else p} · {n}</figcaption></figure>')
h.append('<script>document.querySelectorAll("figure").forEach(f=>f.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{f.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));const i=f.querySelector("img");i.src=i.dataset[b.dataset.s]})))</script>')
O.write_text('\n'.join(h),encoding='utf-8');print(O,O.stat().st_size)
