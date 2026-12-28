/* ---------- la montée : l'image. Tout est dessiné par C7M.palier (les planches) ; ici, ce que le jeu y ajoute : le geste du Veilleur, les secousses, le noir au premier instant, l'aide ---------- */
const borne=v=>v<0?0:v>1?1:v,doux=v=>{v=borne(v);return v*v*(3-2*v)};
/* les dômes du Veilleur : un dôme levé est un geste à lui, distinct du sort qu'il arrête */
function domes7(){const M=S.m,D=S.dome,T=heureM();let l=M.leve;
  if(D.t0!=null&&!l){const g=suivant7(),h=g&&TENU(g)?g:null;l=M.leve={k:'tenir',t:D.t0-M.t0,t1:LOIN,vif:1,g:h,ca:h?h.ca:-.35};M.L=M.L.filter(x=>x.k!=='bloquer');M.L.push(l)}
  else if(D.t0==null&&l){if(D.brise!=null&&gt-D.brise<.05){l.casse=T;l.amb=!D.bleu}else{l.t1=T;if(l.g&&l.g.k==='relâcher'&&l.g.res==='ok')l.k='relâcher'}l.vif=0;M.leve=null}
  M.L=M.L.filter(l=>l.vif||T-(l.casse||(l.t1<LOIN?l.t1:l.t!=null?l.t:l.ap))<1.3)}
/* ce que valent les sorts tenus à cette image : g.kv le dôme (1 levé, 0 rien ne l'arrête), g.re ce qui l'entoure se referme sur lui */
function tenusM(){const M=S.m,p=M.p,m=p.m,s=heureM()-p.t,e=borne((gt-(M.kt||0))/M7T.kv),x=suivant7();M.kt=gt;let kd=null;
  for(const g of m.g){if(!TENU(g))continue;const h=g.h;
    if(g.casse!=null)g.kv=1-borne((s-g.casse)/M7T.kv);else{const v=g.res==='ok'||!g.nu&&(h&&h.pris!=null||S.dome.t0!=null&&x===g)?1:0;g.kv=s<g.a0-1?v:v>g.kv?Math.min(v,g.kv+e):Math.max(v,g.kv-e)}
    if(g.k==='relâcher'){const T=g.a0+LB.TENIR_T.grace;g.re=g.res||h&&h.pris!=null?0:Math.pow(borne((s-T+.24)/.24),1.6)*(1-g.kv)}
    if(g.k==='tenir'&&(kd==null||s>g.a0-1))kd=g.kv}
  return kd}
function peintM(c,t){lanternes7();const M=S.m,k=c.canvas.width/W,calme=LB.motion.reduced(),fixe=calme||!LB.access.get('shake'),sh=fixe?0:S.shake,Q=M.Q;c.setTransform(k,0,0,k,0,0);
  LB.mem.use('montee');if(M.film){peintFilm(c);return}if(M.pas){peintPas(c,t+3);return}if(!Q||!IMAGES.pret(M.k+1)){c.fillStyle='#04050f';c.fillRect(0,0,W,H);return}
  const T=heureM();let kd=null;
  if(M.p){domes7();kd=tenusM();const p=M.p,g=M.leve&&M.leve.g,L=M.L.map(l=>{const o=Object.assign({},l);for(const n of ['t','t1','ap','casse','tp'])if(o[n]!=null&&o[n]<LOIN)o[n]-=p.t;if(o.k==='bloquer')o.t=o.ap+.11;if(l.g)o.tc=l.g.tc;return o});p.m.gv=p.m.g.concat(L)}
  C7M.direct({kd,chute:S.hp<=0,secoue:fixe?0:1,lampe:S.hp>0&&(S.pl.deny>0||S.pl.s==='recover')?LB.watcherLanternCol(S.pl):null});
  c.save();c.translate(Math.sin(t*71)*sh*.5,Math.cos(t*57)*sh*.35);TF.cam(c,480,300,calme);C7M.palier(c,T,t+3,Q,{long:1,nl:M.k});TF.braises(c);LB.parfait.draw(c);c.restore();LB.fx.touche(c,gt-S.hurtT);
  /* du noir à la salle, de la salle au noir */const F=M7T.fondu;C7M.noir(c,Math.max(1-(gt-M.noir)/F,calme&&M.fin<LOIN?1-(M.fin-T)/F:0));
  if(S.mode==='play'){friseM(c);if(LB.help.on()&&!M.gagne)LB.drawRecoveryBar(c,C7M.HX,C7M.ZV,S.pl)}
  if(M.reste)resteFilm(c);else if(S.mode==='intro'&&!M.nomme){const X=TXT[1];LB.nomPhase(c,gt-S.t0,X.eye(),X.boss(),CHAPTER.color)}}
/* aide visuelle : la frise commune */
function friseM(c){const M=S.m,p=M.p;if(!LB.help.on()||!p||M.gagne)return;const s=heureM()-p.t,m=[],un=(a,g,w)=>m.push({a,b:a,g,w});
  for(const g of p.m.g){if(g.res)continue;
    if(g.k==='bloquer')un(g.t-s,'tap');else if(g.k==='sauter')un(g.imp-s,'dodge');else if(g.k==='ne rien faire')un((g.fe||p.m.fe)-s,'still');
    else if(g.k==='tenir')m.push({a:g.a0-s,b:g.t1-s,g:'hold'});else if(g.k==='relâcher')m.push({a:g.a0-s,b:g.pl-s,g:'rel'});
    else if(g.k==='marteler'){const n=Math.max(1,Math.ceil(g.nb*(1-g.but)));for(let i=0;i<n;i++)un(Math.max(0,g.a.f-s)+i/M7M.cad,'tap')}
    else if(g.op<LOIN)un(g.op+.12-s,'tap',MO.FEN[C7M.ET.n])}
  LB.cue.track(c,C7M.HX,C7M.ZV-LB.CUE_T.y,m,LB.hero.dur('block').act,S.held)}
LB.mem.set('montee',{uses:['p1'],free(){IMAGES.garde([])}/* au retour du menu, la salle attend son image puis reprend où elle en était */});
