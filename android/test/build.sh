#!/usr/bin/env bash
# Builds the stand-in launcher that the tests use.
set -euo pipefail
cd "$(dirname "$0")"
B=$(mktemp -d); mkdir -p "$B/classes"
FRAME=/usr/share/android-framework-res/framework-res.apk
javac -nowarn -Xlint:-options -source 8 -target 8 -bootclasspath /usr/lib/android-sdk/platforms/android-23/android.jar -d "$B/classes" src/host/Host.java
dalvik-exchange --dex --min-sdk-version=26 --output="$B/classes.dex" "$B/classes"
aapt package -f -M AndroidManifest.xml -I $FRAME -F "$B/raw.apk"
(cd "$B" && aapt add raw.apk classes.dex > /dev/null)
zipalign -f -p 4 "$B/raw.apk" "$B/aligned.apk"
apksigner sign --ks ../build/test.jks --ks-key-alias test --ks-pass pass:testtest --min-sdk-version 26 --out ../build/host.apk "$B/aligned.apk"
