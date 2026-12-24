#!/bin/bash
# Télécharge dans dl/ et moteur/ ce qui n'est pas versionné : voix, bibliothèques, SDK, texte source.
set -euo pipefail; cd "$(dirname "$0")/.."; mkdir -p dl/sa moteur
G=https://github.com/k2-fsa/sherpa-onnx/releases/download; V=2.0.4
curl -fsSL -o dl/android34.jar https://raw.githubusercontent.com/Sable/android-platforms/master/android-34/android.jar
curl -fsSL -o dl/sherpa.jar $G/v$V/sherpa-onnx-jvm-$V.jar
zip -qd dl/sherpa.jar com/k2fsa/sherpa/onnx/OfflineTts.class # remplacée par android/src/com/k2fsa
curl -fsSL -o dl/lsg.json https://raw.githubusercontent.com/midvash/bible-data/main/versions/fr/lsg/lsg.json
curl -fsSL $G/v$V/sherpa-onnx-v$V-android.tar.bz2 | tar xj -C dl/sa
curl -fsSL $G/tts-models/sherpa-onnx-supertonic-3-tts-int8-2026-05-11.tar.bz2 | tar xj -C moteur --strip-components=1
rm moteur/README.md moteur/LICENSE # licence du modèle : licences/Supertonic-3-OpenRAIL-M.txt
echo "Téléchargements terminés."
