/* ---------- flux (squelette) : menu puis arène vide ; le combat arrive avec les lots P1 à P3 ---------- */
function showMenu(){S.mode='menu';LB.pause.hide();LB.menu.show(false)}
function hideMenu(){LB.menu.hide()}
function startRun(dk){S={dk,d:DIFFS[dk],mode:'play',paused:false};hideMenu();hud()}
function hud(){const b=S.d.bd;LB.hud.player(S.d.hp,S.d.hp);LB.hud.boss(b.hp,b.hp,[])}
/* fond provisoire : un ciel sombre et un sol ; le décor vivant vient de la planche DA */
function draw(){
  const c=$('c'),x=c.getContext('2d'),k=c.width/W;
  x.setTransform(k,0,0,k,0,0);
  const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#16301f');g.addColorStop(1,'#050905');
  x.fillStyle=g;x.fillRect(0,0,W,H);
  x.fillStyle='#0c1a0a';x.fillRect(0,GY,W,H-GY);
}
