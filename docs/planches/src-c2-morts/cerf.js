/* Le cerf du chapitre III à contre-jour. C'est le vrai dessin du boss (45-p3-corps.js), gardé dans l'ombre : la clairière l'éclaire par derrière, un fil de lumière court sur son dos et ses bois. */
const CONTRE=(()=>{const mk=()=>document.createElement('canvas');let E=null,F=null,PA=[];const BX=[-215,-318,360,334];   // boîte autour des sabots, en unités de l'écran
  /* o : place des sabots, échelle, jour (0 noir, 1 plein contre-jour), pose du boss */
  return(c,t,o)=>{if(!E){E=mk();F=mk()}const M=c.getTransform(),k=Math.min(3,Math.abs(M.a)),w=Math.ceil(BX[2]*k),h=Math.ceil(BX[3]*k);if(E.width!==w||E.height!==h){E.width=F.width=w;E.height=F.height=h}
    const x=E.getContext('2d'),y=F.getContext('2d');for(const q of[x,y]){q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.globalAlpha=1;q.clearRect(0,0,w,h)}
    x.setTransform(k,0,0,k,-BX[0]*k,-BX[1]*k);x.lineCap=x.lineJoin='round';CERF3.drawStag(x,CERF3.pose(Object.assign({t:t+3,x:0,y:0,sc:o.s,vole:1},o.p)));
    /* fil de lumière : la silhouette moins elle-même, décalée vers le bas */
    const d=1.25*k;y.drawImage(E,0,0);y.globalCompositeOperation='source-in';const g=y.createLinearGradient(0,0,0,h);g.addColorStop(0,'#f1ffc0');g.addColorStop(.5,'#c4e07c');g.addColorStop(1,'#6f9440');y.fillStyle=g;y.fillRect(0,0,w,h);y.globalCompositeOperation='destination-out';y.drawImage(E,d*.45,d);
    /* l'ombre : le dessin reste lisible dedans, de moins en moins vers le sol */
    x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-atop';const a=1-.42*o.jour,q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,'rgba(9,20,10,'+(a-.10)+')');q.addColorStop(.5,'rgba(7,17,9,'+a+')');q.addColorStop(1,'rgba(6,16,8,'+Math.min(1,a+.22)+')');x.fillStyle=q;x.fillRect(0,0,w,h);
    c.save();c.translate(o.x,o.y);const al=c.globalAlpha;c.drawImage(E,BX[0],BX[1],BX[2],BX[3]);c.globalAlpha=al*o.jour;c.drawImage(F,BX[0],BX[1],BX[2],BX[3]);c.globalAlpha=al;
    /* les yeux, seuls à donner leur propre lumière */
    const Y=CERF3.yeux();if(Y&&Y[1]>.02){const m=Y[0];c.transform(m.a/k,m.b/k,m.c/k,m.d/k,m.e/k+BX[0],m.f/k+BX[1]);c.scale(1.12,1.12);c.translate(4,-1);CERF3.oeil(c,-37,15,1,Y[1],false,0);c.globalAlpha=1;CERF3.oeil(c,-50,-1,.55,Y[1]*.85,false,0)}
    c.restore();return Y}})();
