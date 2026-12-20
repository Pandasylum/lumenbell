# Accroches de la planche « La Sans-Fond » : tout passe par SFP (apres.js) et seulement si SFP.fix (bouton Après).
# Les fichiers 42-p3-da.js (forme I) et 45-p3-form2-da.js (forme II) ont des fonctions jumelles (sansFond, tentacule, chair) : n=2.
rep("function sansFond(c,x,y,r,t,a=1,ouvert=1,Q={}){","function sansFond(c,x,y,r,t,a=1,ouvert=1,Q={}){if(SFP.fix)return SFP.corps(c,x,y,r,t,a,ouvert,Q);",2)
rep("function tentacule(c,p0,p1,p2,p3,w,a,crocs){","function tentacule(c,p0,p1,p2,p3,w,a,crocs){if(SFP.fix)return SFP.tent(c,[p0,p1,p2,p3],w,a,crocs?1:0,.12,false);",2)
rep("function chair(c,p,w,fin=.1,al=1,tour=false){","function chair(c,p,w,fin=.1,al=1,tour=false){if(SFP.fix)return SFP.tent(c,p,w,al,0,fin,tour);",2)
# forme II : la liaison de chaque pièce en orbite (corps derrière la pièce, puis l'enroulement devant)
rep("const lien=n=>{const q=pose[n];if(tent<=0||SOUCHE.has(n))return;","const lien=n=>{const q=pose[n];if(tent<=0||SOUCHE.has(n))return;if(SFP.fix)return SFP.lien(c,n,q,med,tent,0,t);")
rep("const une=n=>{","const une=n=>{une0(n);if(SFP.fix&&tent>0&&!SOUCHE.has(n)&&pose[n])SFP.lien(c,n,pose[n],med,tent,1,t)};const une0=n=>{")
# planche seulement : forcer un sort de la forme II (bouton), sans toucher aux temps du jeu
rep("if(rage){(rage>1?bellWaves:gulf)();T.spell=sp;T.rage=rage;return T}",
    "if(SFP.sort){const m={ring:()=>ring(Q.ring[1]),moon,trap,cross:()=>cross(),shard:burstOut,reform,storm,gulf,rain:bellRain,glas};m[SFP.sort]();T.spell=sp;if(SFP.sort==='gulf')T.rage=1;if(SFP.sort==='rain')T.rage=2;return T}\n  if(rage){(rage>1?bellWaves:gulf)();T.spell=sp;T.rage=rage;return T}")
# le Gouffre (rage 1) et les cloches recrachées : la gueule de la Sans-Fond elle-même, distendue (plus de disque à couronnes de dents)
rep("function gueule(c,t,r,a){if(a<=0||r<3)return;","function gueule(c,t,r,a){if(a<=0||r<3)return;if(SFP.fix)return SFP.gouffre(c,t,r,a,IM_());")
# forme I : les tentacules qui ceinturent la tour passent par-dessus ses fenêtres (sauf pendant la Nuit, où l'ordre du jeu reste)
rep("TOURS.forEach((w,i)=>{if(s.sansTour===i&&t>s.tw[0]&&t<s.tw[1])return;brin(c,wrapPts(w,t,i),w.e)});",
    "const brins=()=>TOURS.forEach((w,i)=>{if(s.sansTour===i&&t>s.tw[0]&&t<s.tw[1])return;brin(c,wrapPts(w,t,i),w.e)});const brinsApres=SFP.fix&&!nuit;if(!brinsApres)brins();")
rep("poseRogne(c,FENS,(1-nuit)*(1-bas));","poseRogne(c,FENS,(1-nuit)*(1-bas));if(brinsApres)brins();")
