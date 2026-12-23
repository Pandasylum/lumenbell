#!/bin/sh
# construit les planches données et les copie dans le dossier du projet
cd "$(dirname "$0")"; P=/mnt/project-files/planches; mkdir -p $P/src-c7-premier
for q in "$@"; do python3 build.py $q && cp ../c7-$q.html $P/; done
cp *.js *.py *.html $P/src-c7-premier/
