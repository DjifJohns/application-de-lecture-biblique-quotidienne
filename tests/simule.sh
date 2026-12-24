#!/bin/bash
# Exécute le vrai Lecture.java avec la vraie voix sur un Android simulé (Linux x64).
# Prérequis : outils/telecharge.sh, et sudo apt install libandroid-json-java
set -euo pipefail; cd "$(dirname "$0")/.."; V=2.0.4; N=dl/sl/sherpa-onnx-v$V-linux-x64-jni/lib
[ -d $N ] || { mkdir -p dl/sl; curl -fsSL https://github.com/k2-fsa/sherpa-onnx/releases/download/v$V/sherpa-onnx-v$V-linux-x64-jni.tar.bz2 | tar xj -C dl/sl; }
O=$(mktemp -d); CP=dl/sherpa.jar:/usr/share/java/com.android.json.jar
javac -nowarn -encoding UTF-8 -cp $CP -d $O $(find tests/simulateur -name '*.java') android/src/app/lampe/bible/Lecture.java android/src/com/k2fsa/sherpa/onnx/OfflineTts.java
LD_LIBRARY_PATH=$N java -Dstdout.encoding=UTF-8 -Dsherpa_onnx.native.path=$N -cp $O:$CP app.lampe.bible.Simulation "$PWD"
