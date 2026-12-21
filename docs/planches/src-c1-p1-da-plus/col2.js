  /* ===== PLANCHE : pièces du Colosse reprises (cuites une fois) ===== */
  const SPS={};
  /* liseré : rose de lune en haut, braise en bas, au lieu d'un seul orange */
  const lisere=(x,e)=>{const g=x.createLinearGradient(0,0,e.width*.25,e.height);g.addColorStop(0,'rgba(255,214,168,.95)');g.addColorStop(.4,'rgba(255,160,98,.92)');g.addColorStop(1,'rgba(236,104,56,.9)');return g};
  function build2(){const S3=[0,3];
    /* poing : quatre phalanges griffues et un pouce, taillés comme le reste de la pierre */
    SP.fist=bake([-30,-34,74,68],x=>{pc(x,'M-26 -23Q-18 0 -26 23L-8 22Q0 0 -8 -22Z',FER,[['M-26 -23L-8 -22L-6 -12L-23 -12Z',FER_C]],6);
      pc(x,'M-8 -19C-2 -24 8 -24 14 -21L18 18C10 22 0 22 -8 18Q-3 0 -8 -19Z','#33163a',[['M-8 -19C-2 -24 8 -24 14 -21L14 -9L-5 -9Z',CL],['M-6 8L18 7L18 22L-8 20Z',OM]],6);
      [[7,.92],[-4,1],[-15,.94]].forEach(([y,k],i)=>{const X=q=>(9+q*k).toFixed(1),Y=q=>(y+q).toFixed(1);   /* trois doigts massifs repliés : phalange, dessus clair, ongle court */
        pc(x,'M'+X(19)+' '+Y(1)+'L'+X(27)+' '+Y(6)+'L'+X(18)+' '+Y(10)+'Z','#c9a58f',[],2);
        pc(x,'M'+X(0)+' '+Y(0)+'L'+X(12)+' '+Y(-1)+'L'+X(21)+' '+Y(1.5)+'L'+X(21)+' '+Y(9)+'L'+X(11)+' '+Y(11)+'L'+X(0)+' '+Y(10.5)+'Z',i?'#46224c':'#3a1b40',[['M'+X(0)+' '+Y(0)+'L'+X(12)+' '+Y(-1)+'L'+X(21)+' '+Y(1.5)+'L'+X(11)+' '+Y(3)+'L'+X(0)+' '+Y(3.4)+'Z','rgba(222,130,120,.42)']],4)});
      pc(x,'M-3 -20L8 -27L19 -25L22 -19L12 -16L4 -12Z','#4c2650',[['M-3 -20L8 -27L19 -25L6 -20Z',CL]],4);
      feu(x,'M2 -8L9 -1L5 6L12 13',1.8,1)},null,S3);
    /* coudière : plaque forgée à trois faces et sa pointe (repère : pointe vers x) */
    SP.coude=bake([-22,-22,60,44],x=>{pc(x,'M-14 -10L-4 -17L12 -13L36 0L12 13L-4 17L-14 10L-17 0Z',FER,[['M-14 -10L-4 -17L12 -13L36 0L4 -3Z',FER_C],['M-17 0L4 3L36 0L12 13L-4 17L-14 10Z',OM]],6);
      x.fillStyle='#b98a86';[[-6,-8],[-6,8]].forEach(([a,b])=>{x.beginPath();x.arc(a,b,1.9,0,TAU);x.fill()});tr(x,'M-13 -10L-4 -16.4L12 -12.4L35 0','rgba(255,206,176,.6)',1.2)},null,S3);
    /* veine du bras : cuite dans le segment, effilée, plus de gros trait à chaque image */
    SP.upV=bakeCrack(SP.up[0],x=>{feu(x,'M26 -13L34 -4L31 4L44 9L58 4',2.6,1);feu(x,'M34 -4L46 -7',1.6,1)});
    SP.foreV=bakeCrack(SP.fore[0],x=>{feu(x,'M10 -6L22 2L30 -4L42 5',2.4,1);feu(x,'M22 2L20 10',1.5,1)});
  }
  function coude(c,S,E,W,n,far){const a1=Math.atan2(E[1]-S[1],E[0]-S[0]),a2=Math.atan2(W[1]-E[1],W[0]-E[0]),im=(s,A,a)=>{c.save();c.translate(A[0],A[1]);c.rotate(a);c.drawImage(s.e,s.box[0],s.box[1],s.box[2],s.box[3]);c.restore()};
    im(SP.upV,S,a1);im(SP.foreV,E,a2);c.save();c.translate(E[0],E[1]);c.scale(.8,.8);im(SP.coude,[0,0],Math.atan2(n[1],n[0]));c.restore();im(SP.fist,W,a2)}
  /* aile : la lune passe à travers la membrane (rose brun près du corps, nuit au bout), nervures et bord usé */
  function aile2(loin,ronge){const R=Math.min(2.4,SP.R),e=mk(420*R,280*R),c=e.getContext('2d');c.setTransform(R,0,0,R,20*R,200*R);aileBase(c,loin);
    c.save();c.globalCompositeOperation='source-atop';
    c.fillStyle=lg(c,40,0,300,-120,loin?[[0,'rgba(216,120,104,.52)'],[.5,'rgba(150,72,92,.34)'],[1,'rgba(40,20,60,.3)']]:[[0,'rgba(170,84,92,.4)'],[.5,'rgba(110,52,84,.26)'],[1,'rgba(30,16,54,.34)']]);c.fillRect(-20,-200,420,280);
    [[[148,-148],[322,-84]],[[148,-148],[250,-46]],[[148,-148],[176,-24]],[[148,-148],[106,-6]],[[120,-120],[44,12]]].forEach(([A,B],i)=>{const r=LB.fx.rnd(40+i);for(let j=0;j<6;j++){const u=.1+r()*.75,x=A[0]+(B[0]-A[0])*u,y=A[1]+(B[1]-A[1])*u,s=(r()<.5?-1:1);c.strokeStyle=j%3?'rgba(14,4,30,.24)':'rgba(255,178,146,.2)';c.lineWidth=5+r()*7;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+s*8+6,y+14,x+s*(14+r()*14),y+24+r()*22);c.stroke()}});
    c.restore();
    tr(c,'M322 -84C292 -96 262 -84 250 -46C228 -70 192 -66 176 -24C158 -48 122 -46 106 -6C90 -22 60 -20 44 12','rgba(255,176,140,'+(loin?.6:.34)+')',1.8);
    aileOs(c,loin);tr(c,'M4 -10L72 -99L148 -151L330 -181','rgba(255,210,176,'+(loin?.6:.5)+')',2);return e}
  /* couronne : sept langues de feu souples en trois tons, et des flammèches qui s'en détachent */
  function couronne2(c,ph,warm,fz){const T=ph*TAU,q=Math.min(1.5,.75+.25*warm)*fz,lang=(x,y,w,h,l,k)=>{const s1=Math.sin(T*2+k*1.7),s2=Math.sin(T*3.1+k*2.3),e=h*(1+.13*s2)*q;
      [[1,'#b93a1a'],[.68,'#f07a26'],[.34,'#ffd27a']].forEach(([s,col])=>{const ww=w*s,hh=e*(s*.8+.2),tx=x+(l+s1*7)*s*1.1,ty=y-hh,b=s2*5*s;c.fillStyle=col;c.beginPath();c.moveTo(x-ww,y+2);
        c.bezierCurveTo(x-ww*1.35,y-hh*.3,x-ww*.1+b,y-hh*.5,tx,ty);c.bezierCurveTo(x+ww*.55+l*.5+b,y-hh*.66,x+ww*.5+b,y-hh*.5,x+ww*.85+l*.24,y-hh*.42);c.bezierCurveTo(x+ww*.75,y-hh*.28,x+ww*1.2,y-hh*.16,x+ww,y+2);c.closePath();c.fill()})};
    [[-66,-333,11,44,-20,1],[-54,-337,14,70,-24,2],[-10,-338,14,56,-10,5],[-36,-339,18,92,-24,3],[-50,-332,12,38,-18,7]].forEach(a=>lang(...a));
    for(let i=0;i<4;i++){const v=(ph*1.3+i/4)%1,x=-34+(i%3-1)*22-v*34+Math.sin(T*2+i)*6,y=-392-v*70,z=(7-v*6)*fz;if(z<.8)continue;c.fillStyle=v<.4?'#ffb347':v<.7?'#ef6a24':'#a93418';c.beginPath();c.moveTo(x,y-z*1.7);c.quadraticCurveTo(x+z,y,x,y+z);c.quadraticCurveTo(x-z,y,x,y-z*1.7);c.fill()}}
