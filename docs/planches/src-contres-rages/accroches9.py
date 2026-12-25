[("return{lx,ly,shake:rm?0:(A.shake||0)*ZR*sc}","{const h=g.hand||[46,-66];LB.prise=[G.X+h[0]*G.SX*cr-h[1]*G.SY*sr,G.Y+h[0]*G.SX*sr+h[1]*G.SY*cr,cr,sr,G.SX,G.SY,G.X,G.Y,G.R]}return{lx,ly,shake:rm?0:(A.shake||0)*ZR*sc}"),
("function scene(c,sg,t,T0){","function scene(c,sg,t,T0){if(sg.plus&&sg.th!=null&&t>=sg.th)chute(c,sg.plus,t-sg.th,sampleS(sg.keys,sg.th-.001,sg.th),sg.th);"),
("b[sg.gain]=1;W_.bl=b};","b[sg.gain]=1;if(sg.plus&&sg.th!=null&&BLT>=sg.th)b[sg.plus]=1;W_.bl=b};"),
("function sPt(S,T,u,v){","window.__sPt=sPt;window.__SC=()=>SC();function sPt(S,T,u,v){"),
("const X={T,S:Rq,R:H,wo:","if(window.__finDos&&__finDos())CFK.fin.derriere(c,GC4.u);{const B_=CFK.on&&CFK[CFK.k];if(B_&&B_.derriere&&/^blanc/.test(CFK.k))B_.derriere(c,CFK.u)}const X={T,S:Rq,R:H,wo:"),
("if(k==='foudre'){const P=arch","if(k==='foudre'&&CFK.on)CFK[CFK.k].devant(c,t-C.t,[wo.lx,wo.ly],(o,u,fixe)=>{const p=sPt(Rq,T,...o.b);if(fixe){if(u>=1.5&&t-C.t>=1.5){return o.P0||p}o.P0=p}return p},T);else if(k==='foudre'){const P=arch"),
("GC4.requin(Rq,sg,t,()=>NV.encaisse(Rq,sg,t))}","GC4.requin(Rq,sg,t,()=>NV.encaisse(Rq,sg,t));{const B_=CFK.on&&CFK[CFK.k];if(B_&&B_.charge)B_.charge(Rq,t-sg.contre.t)}}"),
# il encaisse de tout son corps ; les rayonnages du décor sont ceux qui tombent
(":NV.dessine(c,Rq,T)}",":CFK.on&&CFK[CFK.k]&&CFK[CFK.k].corps_?CFK[CFK.k].corps_(c,g=>NV.dessine(g,Rq,T),CFK.u):NV.dessine(c,Rq,T)}"),
("[790,4,1.0]].forEach(([x,i,s])=>{","[790,4,1.0]].forEach(([x,i,s])=>{CFK.V4=V4;if(CFK.bib&&CFK.bib(i,T))return;"),
# le dernier coup : il plonge et ressort de la mer, elle se creuse derrière le ponton, le ciel se dore peu à peu, tout retombe en pluie sur sa mort
("*o,T,touche&&t>Th)}","*o,T,touche&&t>Th);const or_=CFK.finOr();if(or_>0&&t<=Th){c.save();c.globalAlpha*=or_;couvercle(c,(.16*ez(S01(t,.3,1.2))+.84*p)*o,T,true);c.restore()}}"),
("if(!arch){isle4(c,T);snow(c,T,.35)}","if(__finDos())CFK.fin.mer(c);if(!arch){isle4(c,T);snow(c,T,.35)}"),
("GC4.on?GC4[GC4.k].corps(c,g=>NV.dessine(g,Rq,T),GC4.u,Rq,T)","GC4.on?(__finDos()?CFK.fin.eau(c,CFK.u,()=>GC4.fin.corps(c,g=>NV.dessine(g,Rq,T),GC4.u,Rq,T)):GC4[GC4.k].corps(c,g=>NV.dessine(g,Rq,T),GC4.u,Rq,T))"),
("c.translate(0,dy);\n  isle4(c,T);","c.translate(0,dy);\n  CFK.finMer(c,CFK.finTH+e);isle4(c,T);"),
("lumen(c,e);c.restore();","lumen(c,e);c.restore();CFK.finPluie(c,e);"),
("Math.min(540-my,SC5.FCY(e))));","Math.min(540-my,SC5.FCY(e))));CFK.finCam=c.getTransform();"),
# la lune mordue : des éclats lui manquent au bord de la morsure, au lieu des fissures
("if(W_.crack>0){q.globalCompositeOperation","if(W_.crack>0&&!CFK.on){q.globalCompositeOperation"),
("0,TAU);q.fill()});\n    q.globalCompositeOperation='source-atop';q.fillStyle='#5f93b6'","0,TAU);q.fill()});\n    if(CFK.on&&W_.crack>0)CFK.lunEcl(q,W_.crack);\n    q.globalCompositeOperation='source-atop';q.fillStyle='#5f93b6'"),
# les fentes de son ventre : la peau s'écarte, avec son bord et sa tranche (elles étaient des traits clairs posés dessus)
("const f=cl(q*1.5-.14*j);FX.brisure(g,P,f,[7,5,8,5][j],'#c9601c',.3);FX.brisure(g,P,f,[3.4,2.4,4,2.4][j],'#fff2c4',.3)","const f=cl(q*1.5-.14*j),l=[3.6,2.7,4,2.7][j],PC=P.slice(0,4);g.save();g.lineCap='round';for(const[r,a]of[[24,.09],[13,.15]]){g.globalAlpha=a*f;g.strokeStyle='#ffb04a';g.lineWidth=r;g.beginPath();PC.forEach((z,i)=>i?g.lineTo(z[0],z[1]):g.moveTo(z[0],z[1]));g.stroke()}g.restore();/* une boutonnière : pointue aux deux bouts, large au milieu */for(const B of[[PC[1],PC[0]],PC.slice(1)]){EL.fente(g,B.map(z=>[z[0]+1.2,z[1]+1.6]),f,l*1.5,['#0c0f1c','#0c0f1c','rgba(120,140,168,.5)'],j*7+5,1);EL.fente(g,B,f,l,['#ffc870','#7a2e12','#d98a3c'],j*7+5,1);EL.fente(g,B,f,l*.4,['#fff3c8','#ffdc90','#fff3c8'],j*7+9,1)}"),
# la lune et les nuées : derrière elles au ciel (dorée comprise), une seule déchirure à la chute
("if(h<1)H1();if(W_.moon>0)moonAt(c,W_.mx,W_.my,W_.mr,W_.moon,W_.ms);if(h>0){c.globalAlpha=g0*h;H1();c.globalAlpha=g0}","if(CFK.on&&CFK.k==='lune'){if(W_.moon>0)moonAt(c,W_.mx,W_.my,W_.mr,W_.moon,W_.ms);CFK.nuees(c,H1,LM,W_.my-LM.y,W_.moon)}else{if(h<1)H1();if(W_.moon>0)moonAt(c,W_.mx,W_.my,W_.mr,W_.moon,W_.ms);if(h>0){c.globalAlpha=g0*h;H1();c.globalAlpha=g0}}"),
("const o=luneOr(),R=140*W_.ms,","const R=140*W_.ms,o=CFK.on&&CFK.k==='lune'?CFK.sousNuees(luneOr(),W_.mx,W_.my,R,V4):luneOr(),"),
]
