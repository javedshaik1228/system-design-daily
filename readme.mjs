// Writes README.md, with the list of blogs from cards/index.json.  node readme.mjs
import fs from "node:fs";
const list = JSON.parse(fs.readFileSync("cards/index.json", "utf8"));
const rows = list.map(([id, title], i) => { const c = JSON.parse(fs.readFileSync(`cards/${id}.json`, "utf8")); return `| ${i + 1} | ${title} | ${c.p} |`; });
fs.writeFileSync("README.md", `# System Design Daily

An Android Home Screen widget for the Claude app. It shows one system design blog a day as a drawing, with a "Next blog" button. Tap the drawing for a long read or an interview view.

The widget loads the blogs from the \`cards\` folder of this repo and keeps the next few on the phone. A blog that is added here shows up in the widget by itself, with no new version of the widget.

## Folders

| Path | What it holds |
| --- | --- |
| \`topics\` | The source of the newer blogs: text and drawing side by side |
| \`widgets/1\`, \`widgets/2\` | The source of the first 20 blogs, which are also 2 offline widgets |
| \`cards\` | Built. \`index.json\` is the list, then one file per blog. The widget reads these |
| \`online\` | The widget that loads the blogs |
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

The code runs only inside the Claude app. It is not an Android Studio project.

## The blogs: ${list.length} so far

The topics and page numbers come from the PDF "Big Archive System Design 2025" by ByteByteGo. The wording and the drawings are new, not copied from it. Some gaps are filled from general knowledge, and a few slips in the PDF are corrected. The PDF is not in this repo.

| No. | Blog | PDF page |
| --- | --- | --- |
${rows.join("\n")}
`);
