#!/bin/bash
# Télécharge dans dl/ et moteur/ ce qui n'est pas versionné : voix, bibliothèques, SDK, texte source.
set -euo pipefail; cd "$(dirname "$0")/.."; mkdir -p dl/voix dl/sa moteur/espeak-ng-data/lang/{roa,gmw}
G=https://github.com/k2-fsa/sherpa-onnx/releases/download; V=1.12.20
curl -fsSL -o dl/android34.jar https://raw.githubusercontent.com/Sable/android-platforms/master/android-34/android.jar
curl -fsSL -o dl/sherpa.jar $G/v$V/sherpa-onnx-v$V.jar
curl -fsSL -o dl/lsg.json https://raw.githubusercontent.com/midvash/bible-data/main/versions/fr/lsg/lsg.json
curl -fsSL $G/v$V/sherpa-onnx-v$V-android.tar.bz2 | tar xj -C dl/sa
curl -fsSL $G/tts-models/vits-piper-fr_FR-siwis-medium-int8.tar.bz2 | tar xj -C dl/voix --strip-components=1
E=dl/voix/espeak-ng-data; D=moteur/espeak-ng-data
cp $E/{fr_dict,en_dict,phondata,phonindex,phontab,intonations} $D/; cp $E/lang/roa/fr $D/lang/roa/; cp $E/lang/gmw/en* $D/lang/gmw/
cp dl/voix/fr_FR-siwis-medium.onnx moteur/voix.onnx; cp dl/voix/tokens.txt moteur/
echo "Téléchargements terminés."
