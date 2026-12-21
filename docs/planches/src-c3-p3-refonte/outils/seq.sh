# seq.sh id times cols crop scale [only b]
cd /tmp/w; O=shots/q-$1; rm -f $O-*
(node cap.js /tmp/w/apres.html $O-b "__pl.set(true);__pl.jouer('$1')" "$2" 2>&1| grep -v FILE_NOT) &
[ "$6" = b ] || (node cap.js /tmp/w/apres.html $O-a "__pl.set(false);__pl.jouer('$1')" "$2" 2>&1| grep -v FILE_NOT) &
wait; python3 sheet.py $O-S.jpg $3 $5 "$4" $( [ "$6" = b ] || ls $O-a-*.jpg) $(ls $O-b-*.jpg)
