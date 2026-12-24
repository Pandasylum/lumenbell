#!/bin/sh
# Encode un maître (filme.js) avec sa musique : H.264 1440 x 598, 60 images par seconde, une image clé par seconde ; AAC mono.
# Usage : encode.sh <chN> <scène> <dossier des maîtres> [largeur hauteur sortie]   -> shared/videos/video-cN-<scène>.mp4
# Musique : cinematiques/cN/sons.txt, une ligne par morceau : scène, fichier (sons/), départ (s depuis le début de la vidéo), volume (celui du jeu) et, facultatif, l'instant où il s'éteint en 0,25 s.
set -e
R=$(cd "$(dirname "$0")/../.." && pwd); n=c${1#ch}; D=$R/cinematiques/$n; L=${4:-1440}; H=${5:-598}; O=${6:-$R/shared/videos/video-$n-$2.mp4}
set -- "$1" "$2" "$3"; E=""; F=""; M=""; i=0
while read -r s f t v z; do
  [ "$s" = "$2" ] || continue
  i=$((i+1)); E="$E -i $D/sons/$f.mp3"; ms=$(awk "BEGIN{printf \"%d\",$t*1000}"); F="$F[$i:a]volume=$v,adelay=$ms${z:+,afade=t=out:st=$z:d=0.25}[a$i];"; M="$M[a$i]"
done < "$D/sons.txt"
[ $i -gt 0 ] || { echo "aucune musique pour $2 dans $D/sons.txt"; exit 1; }
d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$3/$2.mkv")
# shellcheck disable=SC2086
ffmpeg -y -loglevel error -i "$3/$2.mkv" $E -filter_complex "[0:v]scale=$L:$H:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv420p[v];$F${M}amix=inputs=$i:normalize=0,apad,atrim=0:$d[a]" \
  -map '[v]' -map '[a]' -c:v libx264 -profile:v high -level 3.2 -refs 4 -preset medium -tune animation -crf 24 -g 60 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv \
  -c:a aac -b:a 96k -ac 1 -map_metadata -1 -fflags +bitexact -flags:v +bitexact -flags:a +bitexact -movflags +faststart "$O"
echo "$O $(wc -c < "$O") octets"
