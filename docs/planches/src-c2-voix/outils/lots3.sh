cd /tmp/voix; F=0,0,960,540
one(){ node sheet.js cap.html shots/$1.jpg "$2" $3 $4 $5 ${6:-$F} ${7:-.65} $8 & }
C(){ echo "S.bossHp=9;S.cnt={t:gt,dmg:1,dur:$2,hitAt:$3,k:2,spell:'$1',side:0,ri:0,rage:0}"; }
FR="[0,1,2,3].forEach(i=>S.threats.push({k:'x',done:1,t0:0,tl:0,ti:gt}));S.threats=[];S.frzOff=null;"
one cvol "$FR S.frz=[0,1,2,3,4].map(i=>({t:gt-1.6+i*.3,i,kd:'p'}));$(C volley 1.3 .55)" .02 .06 12
one cplu "$FR S.frz=[0,1,2,3].map(i=>({t:gt-1.6+i*.42,i,kd:'s'}));$(C rain 1.3 .55)" .02 .06 12
one cwail "$FR $(C wail 1.3 .55)" .22 .05 12
wait
one cecho "$FR $(C echo 2.2 1.25)" .1 .13 15 "$F" .6
one cdanse "$FR $(C dance 2.2 1.25)" .1 .13 15 "$F" .6
one ccri "$FR $(C cri 2.2 1.25)" .1 .13 15 "$F" .6
wait
