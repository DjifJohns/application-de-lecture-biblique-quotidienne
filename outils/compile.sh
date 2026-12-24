#!/bin/bash
# Compile et signe sortie/Lampe-Bible.apk.
# LAMPE_CLE : chemin du fichier .jks (alias « lampe »). LAMPE_MDP : son mot de passe. Ne jamais les versionner.
set -euo pipefail; cd "$(dirname "$0")/.."
: "${LAMPE_CLE:?Indique le chemin de la clé de signature}" "${LAMPE_MDP:?Indique le mot de passe de la clé}"; export LAMPE_MDP
J=$PWD/dl/android34.jar; O=$PWD/construction; rm -rf "$O"; mkdir -p "$O"/{cls,gen,pkg/assets/www,pkg/lib/arm64-v8a} sortie
cp -r app/. "$O/pkg/assets/www/"; cp -rL moteur "$O/pkg/assets/"; cp -r licences "$O/pkg/assets/www/"
cp dl/sa/jniLibs/arm64-v8a/{libonnxruntime,libsherpa-onnx-jni}.so "$O/pkg/lib/arm64-v8a/"
aapt package -f -m -J "$O/gen" -M android/AndroidManifest.xml -S android/res -I "$J" -F "$O/u.apk"
javac -nowarn -source 8 -target 8 -encoding UTF-8 -bootclasspath "$J" -cp dl/sherpa.jar -d "$O/cls" $(find android/src "$O/gen" -name '*.java')
(cd "$O/pkg" && dalvik-exchange --dex --min-sdk-version=26 --output=classes.dex ../cls ../../dl/sherpa.jar && zip -q -D -r -9 ../u.apk classes.dex assets lib)
zipalign -f -p 4 "$O/u.apk" "$O/a.apk"
apksigner sign --ks "$LAMPE_CLE" --ks-pass env:LAMPE_MDP --out sortie/Lampe-Bible.apk "$O/a.apk"
apksigner verify sortie/Lampe-Bible.apk && echo "OK : sortie/Lampe-Bible.apk"
