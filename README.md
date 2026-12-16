# System Design Daily

One system design blog a day, as a drawing on your Android Home Screen. Tap it for the long read or an interview view. "Next blog" brings the next one at once.

![The home page, a blog and the widget](drawings/app.png)

## Install

1. On your Android phone, open the [latest release](https://github.com/javedshaik1228/system-design-daily/releases/latest) and download the `.apk` file.
2. Open the file. Android asks once if your browser may install apps: allow it.
3. Open the app and tap "Add the widget to the Home Screen".

It needs Android 8 or later. There is no account, no ads and no tracking. All blogs come with the app, so it works offline. Twice a day it looks in the `cards` folder of this repo for new ones.

The same blogs also run as a widget inside the Claude app (folder `online`).

## Folders

| Path | What it holds |
| --- | --- |
| `topics` | The source of the newer blogs: text and drawing side by side |
| `widgets/1`, `widgets/2` | The source of the first 20 blogs, which are also 2 offline widgets |
| `cards` | Built. `index.json` is the list, then one file per blog. The widget reads these |
| `android` | The Android app: its code, its build script and its tests |
| `online` | The widget for the Claude app |
| `engine` | Drawing helpers, colors, icons and layouts |
| `dist` | Built. `online` is the widget with all blogs, `1` and `2` are the offline ones |
| `drawings` | Pictures of the first 20 cards |

## Build

Needs Node 18 or later, and no packages.

```
node build-online.mjs   # test all blogs, then write cards and dist/online
node build.mjs          # write the 2 offline widgets
node readme.mjs         # write this file
```

## Add a blog

1. Add an entry to a file in `topics`. The comment at the top of `topics/01.mjs` explains each field.
2. Run `node build-online.mjs`. It stops if a text doesn't fit the drawing, an icon is missing or a blog is too short.
3. Commit and push, with the `cards` folder.

Keep the order of the old entries. The widget counts the days from blog 1, so new blogs belong at the end.

## Build the app

`android/build.sh` makes the APK on Ubuntu 24.04 with packages from its own archive, listed at the top of the file. It is not an Android Studio project. Each change to `android` is tested on emulators with Android 8, 12 and 15.

To release a new version, raise `android/version.txt` and build with the same signing key. Phones refuse an update that is signed with another key. The key is not in this repo.

## The blogs: 167 so far

The topics and page numbers come from the PDF "Big Archive System Design 2025" by ByteByteGo. The wording and the drawings are new, not copied from it. Some gaps are filled from general knowledge, and a few slips in the PDF are corrected. The PDF is not in this repo.

| No. | Blog | PDF page |
| --- | --- | --- |
| 1 | How caches go wrong | 246 |
| 2 | How HTTPS works | 256 |
| 3 | What is RAG? | 102 |
| 4 | How a database index works | 226 |
| 5 | How Kafka works | 310 |
| 6 | What an API gateway does | 10 |
| 7 | What is MCP? | 87 |
| 8 | JWT in three parts | 51 |
| 9 | Balancer, gateway or proxy? | 312 |
| 10 | A crash course on scaling | 22 |
| 11 | 8 network protocols | 439 |
| 12 | How an LLM picks words | 266 |
| 13 | The 4 SQL joins | 151 |
| 14 | How DNS finds a site | 423 |
| 15 | Hub, switch and router | 435 |
| 16 | VMs or containers? | 112 |
| 17 | How two-factor login works | 104 |
| 18 | Latency or throughput? | 358 |
| 19 | The CI/CD pipeline | 290 |
| 20 | Process or thread? | 355 |
| 21 | 9 algorithms all around you | 8 |
| 22 | How gRPC works | 12 |
| 23 | Docker or Kubernetes? | 14 |
| 24 | You type a URL. Then what? | 18 |
| 25 | Servers built from a file | 20 |
| 26 | The open source AI stack | 24 |
| 27 | 6 ways to stay logged in | 36 |
| 28 | A repo with 200,000 files | 28 |
| 29 | 10 parts of a web app | 34 |
| 30 | DeepSeek R1 on one page | 38 |
| 31 | What is an AI agent? | 42 |
| 32 | Git or GitHub? | 44 |
| 33 | 5 cures for a slow database | 46 |
| 34 | Port numbers to know | 48 |
| 35 | A GAN is a forger and a cop | 50 |
| 36 | 12 algorithms for designs | 59 |
| 37 | Inside Kubernetes | 61 |
| 38 | PostgreSQL from the inside | 63 |
| 39 | 12 tips for API security | 65 |
| 40 | SQS, SNS and friends | 69 |
| 41 | 5 ways to a faster API | 71 |
| 42 | HTTP/1, HTTP/2, HTTP/3 | 79 |
| 43 | The parts of a URL | 81 |
| 44 | Design a photo app | 89 |
| 45 | 8 tips for a fast website | 91 |
| 46 | How single sign-on works | 93 |
| 47 | Java's virtual threads | 95 |
| 48 | Memcached or Redis? | 97 |
| 49 | How Amazon S3 works | 106 |
| 50 | The 4 places in Git | 110 |
| 51 | What version numbers mean | 128 |
| 52 | How a transformer reads | 130 |
| 53 | Counting at Netflix scale | 114 |
| 54 | 5 pillars of API design | 168 |
| 55 | The memory pyramid | 170 |
| 56 | 4 ways to scale Kubernetes | 172 |
| 57 | From idea to production | 184 |
| 58 | What is event sourcing? | 186 |
| 59 | How a data lake works | 188 |
| 60 | How RabbitMQ works | 206 |
| 61 | 6 space-saving structures | 212 |
| 62 | 5 normal forms, plainly | 214 |
| 63 | How CQRS works | 218 |
| 64 | How MongoDB works | 220 |
| 65 | How Netflix outgrew itself | 258 |
| 66 | Airbnb leaves its monolith | 57 |
| 67 | Which key-value store? | 83 |
| 68 | 18 design patterns, sorted | 122 |
| 69 | 9 OOP patterns to know | 139 |
| 70 | The 4 pillars of OOP | 141 |
| 71 | REST APIs done well | 143 |
| 72 | AWS services on one map | 145 |
| 73 | LLM words, explained | 147 |
| 74 | 9 rules for clean code | 149 |
| 75 | 4 ways to deploy | 160 |
| 76 | A map of system design | 162 |
| 77 | 6 kinds of servers | 180 |
| 78 | AI, ML, deep or generative? | 200 |
| 79 | What a SQL query goes through | 202 |
| 80 | RAG or agentic RAG? | 208 |
| 81 | 20 words about AI agents | 204 |
| 82 | Token or API key? | 236 |
| 83 | 5 structures behind fast SQL | 240 |
| 84 | MCP and A2A, side by side | 244 |
| 85 | 8 goals beyond features | 248 |
| 86 | 16 patterns for coding tests | 250 |
| 87 | HTTP status codes | 262 |
| 88 | Clean architecture | 264 |
| 89 | How Docker works | 265 |
| 90 | The words of domain design | 272 |
| 91 | Which agent framework? | 274 |
| 92 | Inside an open GPT model | 276 |
| 93 | JWT or PASETO? | 282 |
| 94 | Reading a cron line | 284 |
| 95 | An agent isn't an MCP server | 286 |
| 96 | The life of a pod | 288 |
| 97 | SemVer or CalVer? | 293 |
| 98 | The testing pyramid | 294 |
| 99 | 9 good Docker habits | 295 |
| 100 | n8n or LangGraph? | 299 |
| 101 | Where do we cache data? | 301 |
| 102 | Python or Java? | 303 |
| 103 | How Java runs your code | 314 |
| 104 | How Gitflow works | 316 |
| 105 | How Redis keeps your data | 318 |
| 106 | Who may open which door? | 324 |
| 107 | Fine-tune, LoRA or RAG? | 326 |
| 108 | git reset, three strengths | 328 |
| 109 | TCP or UDP? | 334 |
| 110 | 5 kinds of AI agents | 343 |
| 111 | SQL injection | 341 |
| 112 | Cross-site scripting | 347 |
| 113 | Batch or stream? | 351 |
| 114 | The modular monolith | 353 |
| 115 | How to debug a slow API | 362 |
| 116 | Cookies vs sessions | 322 |
| 117 | Six steps to an AI model | 320 |
| 118 | API vs SDK | 339 |
| 119 | How an agent gets it done | 356 |
| 120 | How an LLM reads text | 364 |
| 121 | SOLID in a kitchen | 260 |
| 122 | Concurrent or parallel? | 280 |
| 123 | IP addresses, decoded | 369 |
| 124 | Forward or reverse proxy? | 397 |
| 125 | 5 ways to log in to an API | 403 |
| 126 | How AirTags are found | 405 |
| 127 | What is a firewall? | 407 |
| 128 | How a Java HashMap works | 413 |
| 129 | Which kind of database? | 417 |
| 130 | Kafka or RabbitMQ? | 419 |
| 131 | How does news get to you? | 425 |
| 132 | 4 numbers for performance | 429 |
| 133 | Why is Nginx so popular? | 431 |
| 134 | Debug a network, in order | 433 |
| 135 | 9 habits for small services | 441 |
| 136 | REST or GraphQL? | 234 |
| 137 | From bare metal to containers | 390 |
| 138 | Modem, router and Wi-Fi | 409 |
| 139 | The quiet helpers of a network | 378 |
| 140 | The modern stack, 9 layers | 278 |
| 141 | Build a small RAG app | 388 |
| 142 | What an AI agent is made of | 386 |
| 143 | Reading text as a picture | 373 |
| 144 | One thing, three cloud names | 392 |
| 145 | A data pipeline in the cloud | 382 |
| 146 | Grok 3 on one page | 73 |
| 147 | Amazon Key: the garage opens | 182 |
| 148 | How Shopify handles the rush | 198 |
| 149 | 20 words for system design | 134 |
| 150 | Six ways to test a system | 216 |
| 151 | Git commands you'll need | 136 |
| 152 | How to learn APIs | 30 |
| 153 | How to learn backend | 108 |
| 154 | How to learn GenAI | 77 |
| 155 | How to learn AI agents | 228 |
| 156 | Kubernetes in ten words | 210 |
| 157 | The cloud, as a pizza | 153 |
| 158 | How to learn databases | 252 |
| 159 | What a data engineer learns | 124 |
| 160 | What an architect must know | 100 |
| 161 | AI tools for coding | 120 |
| 162 | Which protocol needs which? | 118 |
| 163 | The parts of a network | 376 |
| 164 | What makes a good API | 380 |
| 165 | Everything around HTTP | 421 |
| 166 | CI/CD in plain words | 308 |
| 167 | A star map of AI words | 194 |
