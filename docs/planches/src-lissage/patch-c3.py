# C3 : accroches (aucune forme redessinée). Après (LIS3.on) : mass() (aplat, ombre propre, liseré) traite une forme faite de plusieurs
# morceaux (bras de la souche : os, coude, avant-bras, poing ; bois du cerf : merrain et andouillers) comme UNE seule forme. Aujourd'hui l'ombre
# et le liseré sont découpés en pair-impair : là où deux morceaux se recouvrent, l'ombre s'inverse et un liseré passe en travers de la jointure.
rep("function mass(c,p,box,l,P,o){","""const LIS3=window.LIS3={on:true,rs(){},T:null,
  tmp(c){const cv=c.canvas;if(!LIS3.T)LIS3.T=document.createElement('canvas');const e=LIS3.T;if(e.width<cv.width||e.height<cv.height){e.width=Math.max(e.width,cv.width);e.height=Math.max(e.height,cv.height)}
    const x=e.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,e.width,e.height);x.setTransform(c.getTransform());return x},
  put(c){c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(LIS3.T,0,0);c.restore()},
  mass(c,p,box,l,P,o){o=o||{};const d1=o.d1||5,d2=o.d2||30,[bx,by,bw,bh]=box,big=[bx-300,by-300,bw+600,bh+600];
    c.save();c.clip(p);
    c.fillStyle=P.lit;c.fillRect(bx-4,by-4,bw+8,bh+8);
    c.save();c.translate(-l[0]*d1,-l[1]*d1);c.fillStyle=P.base;c.fill(p);c.restore();
    let x=LIS3.tmp(c);x.fillStyle=P.sh;x.fillRect(...big);x.globalCompositeOperation='destination-out';x.fillStyle='#000';x.translate(l[0]*d2,l[1]*d2);x.fill(p);LIS3.put(c);
    if(o.brush!==false){const a=o.ang==null?-1.57:o.ang;brush(c,box,o.n||Math.round(bw*bh/200),P.tch,o.seed||1,a,o.len||18,o.w||2.4);brush(c,box,o.n2||Math.round(bw*bh/420),P.dk,(o.seed||1)+7,a,o.len||16,o.w||2.4)}
    if(o.paint)o.paint(c);
    const rw=o.rw||2.4;x=LIS3.tmp(c);x.fillStyle=RIM(o.ra||.55);x.fill(p);x.globalCompositeOperation='destination-out';x.fillStyle='#000';x.translate(-l[0]*rw,-l[1]*rw);x.fill(p);LIS3.put(c);
    c.restore()}};
function mass(c,p,box,l,P,o){if(LIS3.on)return LIS3.mass(c,p,box,l,P,o);""")
rep("let SP=null;","let SP=null;LIS3.rs=()=>{SP=null};")
# un seul sens de tracé pour tous les morceaux d'une forme : sinon (règle non nulle) le coude et le poing de la souche se trouent (on voit le fond au travers)
rep("  mass(c,p,box,l,P,o){o=o||{};","  cw(P){if(!LIS3.on)return P;let a=0;for(let i=0;i<P.length;i++){const q=P[i],r=P[(i+1)%P.length];a+=q[0]*r[1]-r[0]*q[1]}return a<0?P.slice().reverse():P},\n  mass(c,p,box,l,P,o){o=o||{};")
rep("path.addPath(polyP(strip(Q1,58,40,1)));path.addPath(polyP(strip(Q2,40,24,1)));","path.addPath(polyP(LIS3.cw(strip(Q1,58,40,1))));path.addPath(polyP(LIS3.cw(strip(Q2,40,24,1))));")
rep("for(const sg of G.segs)addPts(p,strip(sg.P,sg.w0,sg.w1,.8));","for(const sg of G.segs)addPts(p,LIS3.cw(strip(sg.P,sg.w0,sg.w1,.8)));")
# Plus clair (retour de Kevin, 20 déc.) : l'écorce sombre (souche, cerf) remonte vers un gris-vert de lune, pour se lire sur le décor ; l'os ne bouge pas
rep("  mass(c,p,box,l,P,o){o=o||{};","""  clair:{ton:[169,174,146],sh:.14,base:.25,lit:.28,rim:.15,seuil:70},
  pal(P){const K=LIS3.clair,h=s=>{const m=/^#([0-9a-f]{6})$/i.exec(s);return m?[0,2,4].map(i=>parseInt(m[1].substr(i,2),16)):null},b=h(P.base);
    if(!b||b[0]+b[1]+b[2]>3*K.seuil)return P;const mx=(s,k)=>{const v=h(s);return v?'rgb('+v.map((x,i)=>Math.round(x+(K.ton[i]-x)*k)).join(',')+')':s};
    return Object.assign({},P,{sh:mx(P.sh,K.sh),base:mx(P.base,K.base),lit:mx(P.lit,K.lit),_r:K.rim})},
  mass(c,p,box,l,P,o){o=o||{};P=LIS3.pal(P);if(P._r)o=Object.assign({},o,{ra:(o.ra||.55)+P._r});""")
