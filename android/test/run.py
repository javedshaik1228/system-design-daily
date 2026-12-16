"""Walks through the app and the widget on a running emulator. Saves pictures to the folder given."""
import re, subprocess, sys, time, pathlib, glob
out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
APP = "io.github.javedshaik1228.systemdesigndaily"; faults = []
def adb(*a, raw=False):
    r = subprocess.run(["adb", *a], capture_output=True, timeout=120)
    return r.stdout if raw else (r.stdout + r.stderr).decode(errors="replace")
def sh(c): return adb("shell", c)
def shot(name): time.sleep(1); (out / (name + ".png")).write_bytes(adb("exec-out", "screencap", "-p", raw=True))
def tree():
    for _ in range(5):
        sh("uiautomator dump /sdcard/t.xml"); t = sh("cat /sdcard/t.xml")
        if "<node" in t: return t
        time.sleep(1)
    return ""
def find(words):
    for node in re.findall(r"<node [^>]*>", tree()):
        if re.search(r'(text|content-desc)="[^"]*' + re.escape(words), node):
            a, b, c, d = map(int, re.search(r'bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]', node).groups()); return (a + c) // 2, (b + d) // 2
def want(words, why):
    ok = find(words); print(("ok    " if ok else "FAULT ") + why, flush=True)
    if not ok: faults.append(why)
    return ok
def tap(words):
    p = find(words)
    if not p: faults.append("no " + words); print("FAULT no " + words, flush=True); return
    sh(f"input tap {p[0]} {p[1]}"); time.sleep(2)
print(adb("install", "-r", "android/build/old.apk")) # lacks the last 5 blogs
sh(f"pm clear {APP}"); sh(f"am start -W -n {APP}/.MainActivity"); time.sleep(12); tap("Search"); sh("input text constellations"); time.sleep(3); want("A star map of AI words", "a missing blog is fetched from the repo")
print(adb("install", "-r", glob.glob("android/build/system-design-daily-*.apk")[0])); print(adb("install", "-r", "android/build/host.apk"))
sh("settings put global window_animation_scale 0; settings put global transition_animation_scale 0; settings put global animator_duration_scale 0")
sh("settings put global hide_error_dialogs 1"); sh("logcat -c"); sh(f"am start -W -n {APP}/.MainActivity"); time.sleep(4)
want("Today", "the home page opens"); shot("1-home")
tap("Add the widget"); shot("2-pin"); sh("input keyevent 4"); time.sleep(1)
sh(f"am start -W -n {APP}/.MainActivity"); time.sleep(1)
sh("input swipe 500 1500 500 500 300"); time.sleep(1); shot("3-list")
tap("Search"); sh("input text kafka"); time.sleep(2); want("Kafka or RabbitMQ", "the search finds Kafka"); shot("4-search")
sh("input keyevent 4"); time.sleep(1); tap("Kafka or RabbitMQ"); want("Next blog", "a blog opens from the list"); shot("5-read")
tap("Next blog"); shot("6-next"); sh("input swipe 500 1500 500 500 300"); time.sleep(1); [sh("input swipe 500 500 500 1500 150") for _ in range(4)]; tap("Interview"); sh("input swipe 500 1500 500 900 300"); want("Q:", "the interview view shows"); shot("7-interview")
sh("input keyevent 4"); time.sleep(1); want("All blogs", "back leads to the home page")
sh(f"am force-stop {APP}"); sh(f"am start -W -n {APP}/.MainActivity"); time.sleep(2)
for _ in range(45): sh("input swipe 500 1600 500 600 150")
time.sleep(2); tap("Check for new blogs"); time.sleep(6); want("You have all", "new blogs can be looked for"); shot("8-foot")
print(sh("appwidget grantbind --package test.host --user 0"))
for i, (w, h) in enumerate([(360, 420), (340, 560), (170, 190), (350, 190), (170, 400), (280, 300), (350, 110), (130, 160)]):
    sh(f"am start -W -n test.host/host.Host --ei w {w} --ei h {h}"); time.sleep(3)
    if i == 0: want("Next blog", "the widget shows")
    shot(f"w{i}-{w}x{h}")
sh("am start -W -n test.host/host.Host --ei w 360 --ei h 420"); time.sleep(2)
for k in range(4): tap("Next blog")
shot("x1-after-4-taps"); tap("Previous blog"); shot("x2-after-back"); tap("Read the blog"); time.sleep(2); want("Interview", "a tap on the widget opens its blog"); shot("x3-opened")
sh("input keyevent 3"); adb("root"); time.sleep(4)
sh("settings put global auto_time 0"); print(sh("date -u $(date -u -d @$(($(date +%s)+86400)) +%m%d%H%M%Y.%S); am broadcast -a android.intent.action.TIME_SET")); time.sleep(3)
sh("am start -n test.host/host.Host --ei w 360 --ei h 420"); time.sleep(3); shot("y-next-day")
log = sh("logcat -d"); (out / "log.txt").write_text("\n".join(l for l in log.splitlines() if re.search(r"systemdesign|AndroidRuntime|AppWidget|DailyWidget|Painter|Blogs|SyncJob|HOST", l))[-200000:])
if "FATAL EXCEPTION" in log: faults.append("a crash")
(out / "result.txt").write_text("\n".join(faults) or "no faults"); print("FAULTS:", faults)
