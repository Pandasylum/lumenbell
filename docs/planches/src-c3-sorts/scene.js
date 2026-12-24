/* le vrai jeu : un sort lancé seul par la vraie planification, chaque coup réussi à l'instant exact ; v = secondes depuis le départ du sort */
const T0=60;try{LB.feats.unlock=LB.feats.award=LB.feats.won=LB.feats.lost=LB.feats.phase=LB.feats.hit=LB.feats.perfect=()=>{}}catch(e){}LB.scene.touche=()=>false;
let NEUF=true,CUR='',SER=null,FIN=6,CT_=null,DER=0;
const DEB={1:()=>{for(let i=0;i<9;i++){S.arr[i]=-50;S.fall[i]=-9}S.ga=3},2:()=>{},3:()=>{S.part=1;S.wd={crown:1}},4:()=>{S.part=2;S.wd={crown:1,armR:1};S.p2T=T0-60}};
const DKS={ves:'hard',luc:'hard',ronde:'easy'};
function pose(ph,nm){const k=ph+nm+NEUF;if(CUR===k)return;CUR=k;
  /* Difficile : le tenir de la fin arrive un temps plus tard (0,45 s), pour laisser la fumée ou l'essaim faire le tour */
  SP.p3a.ves.hard.G=NEUF?[1,3.6,4.95,4.05]:[1,3.6,4.5];SP.p3b.luc.hard.E=NEUF?[4.5,5.4]:[4.05,4.95];
  D3.GES.on=CTN.on=NEUF;gt=T0;enterPhase(Math.min(ph,3),{first:true});LB.menu.hide();LB.card.hide();LB.mem.enter('p'+Math.min(ph,3));S.dk=DKS[nm]||'normal';S.mode='play';S.g0=T0-30;S.learnDone=true;S.hp=99;S.hurtT=-99;S.shake=0;S.sps=[];S.th=[];if(S.arrN!=null)S.arrN=9;DEB[ph]();
  const R=Math.random;let q=7;Math.random=()=>{q=(q*16807)%2147483647;return q/2147483647};S.cnt=null;S.cfx=null;SER=plan([nm],T0-.2);Math.random=R;S.nextAt=1e9;
  /* le contre : la vraie fin de série du jeu, au dernier coup réussi */
  const der=Math.max(...SER.th.map(x=>x.ti));for(const x of SER.th){x.res='ok';x.okT=x.ti}SER.fail=false;gt=der+.02;S.ser=SER;const cuts=S.sps.map(q=>q.cut);S.brk=Object.assign({},S.brk);endSeries();CT_={c:S.cnt,f:S.cfx,u:gt,cut:S.sps.map(q=>q.cut),c0:cuts};S.cnt=S.cfx=null;FIN=CT_.f.t0-T0+(CT_.f.len||CT_.c.dur)+.4;DER=der-T0}
const at=(c,v)=>{const m=ctxMain.canvas;if(m.width!==c.canvas.width){m.width=c.canvas.width;m.height=c.canvas.height}gt=T0+v;S.pressT=-9;S.held=false;S.fb=null;S.pl.s='ready';
  for(const x of SER.th){const ok=gt>=x.ti;x.res=ok?'ok':null;x.okT=ok?x.ti:null;if(x.vtx)x.vx=gt>=(x.hs!=null?x.hs:x.ti-1)?(x.hs!=null?x.hs:x.ti-1)+.1:null;if(x.g==='tap'&&gt>=x.ti-.06&&gt<x.ti+.36){S.pressT=x.ti-.06;S.pl.s='act'}{const h=x.vtx&&x.hs!=null?Math.min(x.hs-.1,x.ti-1):x.ti-1;if(x.g==='rel'&&gt>=h&&gt<x.ti){S.held=true;S.pressT=h}}if(x.g==='pass'&&gt>=x.ti-x.w-.1&&gt<x.ti+(NEUF&&SER.th.every(y=>y.g!=='rel')?.16:0)){S.held=true;S.pressT=x.ti-x.w-.1}}
  {const k=gt>=CT_.u;S.cnt=k?CT_.c:null;S.cfx=k?CT_.f:null;S.sps.forEach((q,i)=>q.cut=k?CT_.cut[i]:CT_.c0[i]);const z=gt-CT_.c.t0-CT_.c.hitAt;CT_.c.hit=z>=0;S.flashHit=z>=0?Math.max(0,1-z*2.2):0;S.shake=z>=0?Math.max(0,13-z*40):0}
  D3.GES.on=CTN.on=NEUF;S.tired=false;drawScene(c,gt)};
