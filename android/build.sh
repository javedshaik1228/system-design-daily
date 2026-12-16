#!/usr/bin/env bash
# Builds the app with the Android tools of Ubuntu 24.04:
#   sudo apt-get install aapt apksigner zipalign dalvik-exchange libandroid-23-java android-framework-res default-jdk-headless
# Usage: android/build.sh [keystore alias]     with the keystore's password in the variable KEY_PASS
# With no keystore it makes a throwaway one, for tests only.
set -euo pipefail
cd "$(dirname "$0")"
VERSION=$(cat version.txt) CODE=$(awk -F. '{print $1*10000+$2*100+$3}' version.txt)
CLASSES=/usr/lib/android-sdk/platforms/android-23/android.jar
FRAME=/usr/share/android-framework-res/framework-res.apk
B=$(mktemp -d) OUT=$PWD/build/system-design-daily-$VERSION.apk
mkdir -p build "$B/gen" "$B/classes"
if [ $# -ge 2 ]; then KEY=$1 ALIAS=$2; : "${KEY_PASS:?set KEY_PASS}"; else
  KEY=build/test.jks ALIAS=test KEY_PASS=testtest
  [ -f $KEY ] || keytool -genkeypair -keystore $KEY -alias $ALIAS -storepass $KEY_PASS -keypass $KEY_PASS -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Test"
fi
export KEY_PASS
node assets.mjs
package() { aapt package -f -M AndroidManifest.xml -S res -I $FRAME --version-name "$VERSION" --version-code "$CODE" "$@"; }
package -m -J "$B/gen"
javac -nowarn -Xlint:-options -source 8 -target 8 -bootclasspath $CLASSES -encoding UTF-8 -d "$B/classes" $(find src "$B/gen" -name '*.java')
dalvik-exchange --dex --min-sdk-version=26 --output="$B/classes.dex" "$B/classes"
package -A assets -F "$B/raw.apk"
(cd "$B" && aapt add raw.apk classes.dex > /dev/null)
zipalign -f -p 4 "$B/raw.apk" "$B/aligned.apk"
apksigner sign --ks "$KEY" --ks-key-alias "$ALIAS" --ks-pass env:KEY_PASS --min-sdk-version 26 --out "$OUT" "$B/aligned.apk"
apksigner verify --min-sdk-version 26 "$OUT"
ls -l "$OUT"
