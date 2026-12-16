// Writes README.md, with the list of blogs from cards/index.json.  node readme.mjs
import fs from "node:fs";
const list = JSON.parse(fs.readFileSync("cards/index.json", "utf8"));
const rows = list.map(([id, title], i) => { const c = JSON.parse(fs.readFileSync(`cards/${id}.json`, "utf8")); return `| ${i + 1} | ${title} | ${c.p} |`; });
fs.writeFileSync("README.md", `# System Design Daily

One system design blog a day, as a drawing on your Android Home Screen. Tap it for the long read or an interview view. "Next blog" brings the next one at once.

![The home page, a blog and the widget](drawings/app.png)

## Install

1. On your Android phone, open the [latest release](https://github.com/javedshaik1228/system-design-daily/releases/latest) and download the \`.apk\` file.
2. Open the file. Android asks once if your browser may install apps: allow it.
3. Open the app and tap "Add the widget to the Home Screen".

It needs Android 8 or later. There is no account, no ads and no tracking. All blogs come with the app, so it works offline. Twice a day it looks in the \`cards\` folder of this repo for new ones.

The same blogs also run as a widget inside the Claude app (folder \`online\`).

## Folders

| Path | What it holds |
| --- | --- |
| \`topics\` | The source of the newer blogs: text and drawing side by side |
| \`widgets/1\`, \`widgets/2\` | The source of the first 20 blogs, which are also 2 offline widgets |
| \`cards\` | Built. \`index.json\` is the list, then one file per blog. The widget reads these |
| \`android\` | The Android app: its code, its build script and its tests |
| \`online\` | The widget for the Claude app |
| \`engine\` | Drawing helpers, colors, icons and layouts |
| \`dist\` | Built. \`online\` is the widget with all blogs, \`1\` and \`2\` are the offline ones |
| \`drawings\` | Pictures of the first 20 cards |

## Build

Needs Node 18 or later, and no packages.

\`\`\`
node build-online.mjs   # test all blogs, then write cards and dist/online
node build.mjs          # write the 2 offline widgets
node readme.mjs         # write this file
\`\`\`

## Add a blog

1. Add an entry to a file in \`topics\`. The comment at the top of \`topics/01.mjs\` explains each field.
2. Run \`node build-online.mjs\`. It stops if a text doesn't fit the drawing, an icon is missing or a blog is too short.
3. Commit and push, with the \`cards\` folder.

Keep the order of the old entries. The widget counts the days from blog 1, so new blogs belong at the end.

## Build the app

\`android/build.sh\` makes the APK on Ubuntu 24.04 with packages from its own archive, listed at the top of the file. It is not an Android Studio project. Each change to \`android\` is tested on emulators with Android 8, 12 and 15.

To release a new version, raise \`android/version.txt\` and build with the same signing key. Phones refuse an update that is signed with another key. The key is not in this repo.

## The blogs: ${list.length} so far

The topics and page numbers come from the PDF "Big Archive System Design 2025" by ByteByteGo. The wording and the drawings are new, not copied from it. Some gaps are filled from general knowledge, and a few slips in the PDF are corrected. The PDF is not in this repo.

| No. | Blog | PDF page |
| --- | --- | --- |
${rows.join("\n")}
`);
