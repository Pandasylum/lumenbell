/* ===== PLANCHE : touches de pinceau cuites dans chaque pièce du Colosse (portée de COLOSSE). Rien de plus à chaque image. ===== */
const rnd=LB.fx.rnd;
const PB=d=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const m of d.matchAll(/([MLCQHVA])([^MLCQHVAZ]*)/g)){const n=(m[2].match(/-?\d*\.?\d+/g)||[]).map(Number);if(m[1]==='H'||m[1]==='V'||m[1]==='A')continue;for(let i=0;i+1<n.length;i+=2){x0=Math.min(x0,n[i]);x1=Math.max(x1,n[i]);y0=Math.min(y0,n[i+1]);y1=Math.max(y1,n[i+1])}}return[x0,y0,x1-x0,y1-y0]};
function touches(c,p,d){const b=PB(d),S=b[2]*b[3];if(!(S>500))return;const w=Math.min(b[2],b[3]),r=rnd(Math.round(Math.abs(b[0]*7+b[1]*3+S))%9973+2),B=LB.da.brush,s=()=>Math.floor(r()*9000)+1,
  n=Math.min(15,Math.round(S/300)),an=b[3]>b[2]*1.3?1.35:b[2]>b[3]*1.3?.12:.8;
  B(c,p,[b[0],b[1],b[2]*.62,b[3]*.6],n,'rgba(224,128,116,.15)',s(),an,w*.6,Math.max(3,w*.13));        /* côté lune : rose chaud */
  B(c,p,[b[0]+b[2]*.4,b[1]+b[3]*.3,b[2]*.6,b[3]*.7],n,'rgba(8,2,26,.2)',s(),an,w*.66,Math.max(3.4,w*.15)); /* côté ombre */
  B(c,p,[b[0]+b[2]*.45,b[1]+b[3]*.55,b[2]*.5,b[3]*.42],Math.round(n*.4),'rgba(104,92,168,.17)',s(),an,w*.5,Math.max(2.4,w*.09)); /* reflet froid du ciel dans l'ombre */
  B(c,p,[b[0],b[1],b[2]*.5,b[3]*.35],Math.round(n*.3),'rgba(255,206,170,.16)',s(),an,w*.24,Math.max(1,w*.026))}
