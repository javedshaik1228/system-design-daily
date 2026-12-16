const INK = "#1E2A40", WHITE = "#FFFFFF";
export default [
  { id: "api-security", t: "12 tips for API security", p: 65, idea: "A castle has more than one wall.",
    lanes: [["Walls: HTTPS and gateway", "blue", "wall"], ["Guards: who may do what", "pink", "shield"], ["Check every parcel", "green", "search"]],
    draw: g => {
      g.box(0, 0, 346, 304, "#CBE6F7", 14); g.box(0, 226, 346, 78, "#4E9DC9", 14); g.box(0, 218, 346, 20, "#4E9DC9", 0);
      const tower = (x, c) => { g.box(x, 76, 62, 142, c, 2); [0, 24, 48].forEach(q => g.box(x + q, 62, 14, 16, c, 0)); }; tower(34, "#A9B4C6"); tower(250, "#A9B4C6"); g.box(96, 116, 154, 102, "#C3CDDD", 0); [0, 28, 56, 84, 112, 140].forEach(q => g.box(96 + q, 104, 14, 14, "#C3CDDD", 0));
      g.line([[65, 62], [65, 34]], "#8A5A2B", 3); g.shape([[65, 34], [94, 42], [65, 50]], "#E5484D"); g.line([[281, 62], [281, 34]], "#8A5A2B", 3); g.shape([[281, 34], [310, 42], [281, 50]], "#E5484D");
      g.box(146, 152, 54, 66, "#6B4420", 10); [160, 173, 186].forEach(x => g.line([[x, 156], [x, 214]], "#C79A4B", 3)); g.icon("db", 173, 78, 44); g.text("your data", 173, 44, 100, 13, "Bold", INK, "c", 1);
      g.icon("shield", 65, 118, 36); g.text("Who are you?", 65, 156, 62, 13, "Bold", INK, "c", 2); g.icon("idcard", 281, 118, 36); g.text("May you do it?", 281, 156, 62, 13, "Bold", INK, "c", 2);
      g.text("API gateway", 173, 136, 130, 13, "Bold", INK, "c", 1); g.icon("spy", 40, 262, 46); g.text("The moat: HTTPS, rate limits, input checks", 200, 264, 264, 13, "Bold", "#0B2E42", "c", 2);
    },
    read: ["No single wall stops everybody. Castles had a moat, a wall, a gate and guards, so that a hole in one wasn't the end. A safe API works the same way. The PDF lists twelve tips, and they fall into four rings.",
      "# The moat: the road in", "Use HTTPS everywhere, so nobody reads or changes traffic on the way. Limit how many calls one client can make, which slows down guessing and floods. An API gateway gives you one gate for these rules, instead of forty.", "Allow lists help where you know your callers: only these addresses may reach the admin API.",
      "# The gate: who are you?", "Use OAuth 2.0 to hand out limited access, not your own invention. WebAuthn gives people passkeys, which can't be typed into a fake page. Give API keys levels: a key that only reads can't delete.",
      "# The guards inside: may you do it?", "This is the one that people forget. Being logged in doesn't mean that order 1002 is yours. Check it on every request.", "Broken object level authorization sits at the top of the OWASP list for APIs. Change a number in the address, see a stranger's data: it's that simple, and that common.",
      "# The parcel check: what comes in and out", "Check each input on the server: type, length, range. Use prepared statements, so input can't turn into SQL.", "Keep error messages dull for outsiders. \"Something went wrong, number 4711\" is enough. The full story goes in your own log.",
      "# The long run", "Version your API, so you can fix a weak spot without breaking everyone. Switch old versions off, since forgotten ones are a favorite way in. And go through the OWASP API Security Top 10 once or twice a year.",
      "If you only do three things this week: check ownership on each object, add rate limits to login, and look for secrets in your code."],
    ask: ["Q: Authentication or authorization?", "The first asks who you are. The second asks whether you may do this. You need both, on each request.", "Q: What is BOLA?", "Broken object level authorization: the API trusts an ID from the client and doesn't check who owns it.", "Q: Where do you put rate limits?", "At the gateway for all, and tighter ones on login and other costly calls, by user and by address.", "Say this: defense in depth, and every object is checked against the caller."] },

  { id: "aws-messaging", t: "SQS, SNS and friends", p: 69, idea: "A queue, a speaker, a sorter and a river.",
    lanes: [["SQS: one worker takes it", "blue", "queue"], ["SNS: tell everyone", "amber", "horn"], ["Kinesis: a steady river", "green", "wifi"]],
    draw: g => {
      g.box(0, 0, 346, 304, "#E5ECF3", 14); g.text("One post office, four desks", 173, 20, 320, 15, "Bold", "#2A5298", "c", 1);
      g.text("SQS", 12, 48, 60, 15, "SemiBold", "#2A5298", "l", 1); g.text("one line, one worker", 12, 68, 150, 13, "Medium", INK, "l", 1); [30, 62, 94].forEach(x => g.icon("letter", x, 104, 28)); g.arrow(112, 104, 126, 104, "#2A5298", 3); g.icon("user", 148, 100, 38); g.box(8, 122, 160, 7, "#6B4526", 3);
      g.text("SNS", 184, 48, 60, 15, "SemiBold", "#A83426", "l", 1); g.text("a call to everyone", 184, 68, 150, 13, "Medium", INK, "l", 1); g.icon("horn", 204, 102, 38); [[90, 84], [102, 102], [114, 120]].forEach(([a, b]) => g.line([[230, a], [246, b]], "#A83426", 3)); ["phone", "laptop", "server"].forEach((t, i) => g.icon(t, 264 + i * 31, 102, 26)); g.box(178, 122, 160, 7, "#6B4526", 3);
      g.text("EventBridge", 12, 148, 120, 15, "SemiBold", "#5E4389", "l", 1); g.text("sorts by rules", 12, 168, 150, 13, "Medium", INK, "l", 1); [["paid", "#8CBF9F"], ["new", "#DCA23A"], ["error", "#E08E76"]].forEach(([t, c], i) => { g.box(10 + i * 53, 184, 49, 38, "#6B4526", 4); g.box(14 + i * 53, 188, 41, 24, c, 2); g.text(t, 34 + i * 53, 200, 42, 12, "Medium", INK, "c", 1); });
      g.text("Kinesis", 184, 148, 120, 15, "SemiBold", "#256B56", "l", 1); g.text("a river you can replay", 184, 168, 154, 13, "Medium", INK, "l", 1);
      g.box(190, 182, 148, 62, "#2A5298", 10); g.box(0, 236, 346, 68, "#2A5298", 14); g.box(0, 236, 346, 20, "#2A5298", 0); for (let i = 0; i < 18; i++) g.dot(i < 8 ? 206 + (i % 4) * 38 : 22 + (i - 8) * 34, i < 4 ? 196 : i < 8 ? 218 : 244 + (i % 2) * 8, 4, "#8FB3DC");
      g.text("The river keeps each record for a day or more", 186, 278, 306, 13, "Medium", WHITE, "c", 1);
    },
    read: ["AWS has four services that all seem to pass messages around. They look alike on the price page and behave very differently. One picture for each clears it up.",
      "# SQS: the line at the counter", "Messages wait in a queue. A worker takes one, does the job and deletes it. If the worker dies, the message shows up again after a while and another one takes it.", "Use it when each job should be done once by somebody: resize this picture, send that invoice. If work comes faster than you can do it, the line gets longer but nothing is lost.",
      "# SNS: the loudspeaker", "You publish one message to a topic, and every subscriber gets a copy: a Lambda, an email address, a phone, an SQS queue. SNS doesn't keep it for later. Whoever isn't listening may miss it.",
      "# EventBridge: the sorting office", "Events arrive and rules look at their content. \"Payment above 1,000\" goes to the fraud check. \"New user\" goes to the welcome mail and to analytics. It's a good fit for events from AWS itself and from other software.",
      "# Kinesis: the river", "Data Streams is for a flood of small records: clicks, sensor values, logs. They flow in order within a shard and stay for a day by default, longer if you like. Several readers can read the same river at their own pace, and go back to read again.",
      "# The trick: combine them", "The classic pair is SNS in front of several SQS queues. One event, many teams, and each team has its own safe line. People call it fan-out.",
      "# One thing to expect", "Standard queues can deliver a message twice, and not always in order. So make your work safe to repeat: check the order number before you charge the card again. FIFO queues keep the order and filter repeats, for less throughput."],
    ask: ["Q: SQS or SNS?", "SQS keeps a message until one worker has done it. SNS pushes a copy to every subscriber.", "Q: SQS or Kinesis?", "Kinesis for ordered, high-volume streams with several readers and replay. SQS for single jobs.", "Q: How do you handle double delivery?", "Make the handler idempotent, for example with a stored ID for each message done.", "Say this: one worker, SQS. Many listeners, SNS. Rules, EventBridge. A stream, Kinesis."] },

  { id: "fast-api", t: "5 ways to a faster API", p: 71, idea: "Send less, wait less, repeat less.",
    lanes: [["Send less: pages, gzip", "blue", "parcel"], ["Wait less: log later", "amber", "hourglass"], ["Repeat less: cache, pool", "green", "bolt"]],
    draw: g => {
      g.box(0, 0, 346, 304, "#EAF6DC", 14); g.text("Response time, one trick after another", 173, 18, 330, 15, "Bold", "#27500A", "c", 1);
      [["At the start", 800, "#8B98AD"], ["+ connection pool", 650, "#5B8DF6"], ["+ pages", 380, "#8A5CF0"], ["+ gzip", 280, "#F2803A"], ["+ log later", 240, "#E5636E"], ["+ cache", 60, "#12A594"]].forEach(([t, v, c], i) => { const y = 36 + i * 38; g.text(t, 12, y + 15, 118, 13, "Bold", INK, "l", 1); g.box(130, y, 160 * v / 800, 30, c, 6); g.text(v + " ms", 134 + 160 * v / 800, y + 15, 56, 13, "Bold", INK, "l", 1); });
      g.box(0, 266, 346, 38, "#CDE8B0", 14); g.text("Made-up numbers. Measure your own.", 173, 285, 320, 13, "Bold", "#27500A", "c", 1);
    },
    read: ["An API call that takes 800 milliseconds feels broken. Most of the time it isn't the code that is slow. It's waiting, sending too much, or doing the same thing again. Five fixes cover most of it.",
      "# 1. Keep connections open", "Opening a database connection takes several round trips. If each request opens its own, you pay every time. A pool keeps a few open and lends them out.", "Bigger isn't better. A pool of 500 can drown the database. Start small and measure.",
      "# 2. Send pages, not the whole book", "Nobody reads 10,000 orders at once. Return 50 and a way to get the next 50. For large lists use a cursor, such as \"after order 8812\". Page numbers with OFFSET get slower the deeper you go, because the database counts past everything before.",
      "# 3. Compress", "JSON repeats itself, so gzip or Brotli often shrinks it by 70 percent or more. It costs a bit of processor time. Skip it for tiny answers and for pictures, which are already compressed.",
      "# 4. Write the log later", "Writing to disk on each call makes the user wait for your diary. Put log lines in a memory buffer and write them in batches. The price: if the process crashes, the last lines are gone. For an audit log that isn't acceptable, so write those right away.",
      "# 5. Cache what people ask for again", "Popular, slow and rarely changing: that is the perfect thing to cache. Redis is the usual choice. Decide how old an answer may be before you start, as that is the whole art of it.",
      "# First of all, measure", "The numbers in the drawing are invented to show the idea. Yours will differ. Trace one slow request and see where the time goes. Look at the slow ones, p95 and p99, not only the average, because averages hide the unhappy users.", "And check for a missing index first. No trick on this page beats that one."],
    ask: ["Q: Offset or cursor paging?", "Cursor for large or changing lists: it stays fast and doesn't skip rows. Offset is simple and allows jumps.", "Q: What is the risk of async logging?", "You can lose the last lines in a crash. Keep audit logs synchronous.", "Q: Your p99 is bad, the average fine. Why?", "Some calls hit a cold cache, a lock, a pause or a big customer. Trace those calls alone.", "Say this: I profile first, then fix queries, then cut data, then cache."] },

  { id: "http-versions", t: "HTTP/1, HTTP/2, HTTP/3", p: 79, idea: "From one lane, to many, to a new road.",
    lanes: [["1.1: one after another", "pink", "snail"], ["2: many on one line", "amber", "split"], ["3: QUIC over UDP", "green", "rocket"]],
    draw: g => {
      g.box(0, 0, 346, 304, "#EFF3FA", 14);
      const row = (y, year, name, tint, deep, what) => { g.box(0, y, 346, 96, tint, 14); g.text(name, 12, y + 18, 84, 17, "Bold", deep, "l", 1); g.text(what, 12, y + 56, 88, 13, "Medium", INK, "l", 2); };
      const belt = (x, y, w) => { g.box(x, y, w, 8, "#5A6478", 4); }; const item = (x, y, c, t) => { g.box(x, y, 26, 20, c, 4); g.text(t, x + 13, y + 10, 24, 12, "Bold", INK, "c", 1); };
      row(0, "", "HTTP/1.1", "#FFDDE1", "#96253A", "1997: one by one"); belt(110, 60, 226); ["A", "B", "C"].forEach((t, i) => item(292 - i * 74, 38, ["#F6BE37", "#7FA3F2", "#8FD6A8"][i], t)); g.text("one belt, one thing at a time", 223, 82, 226, 13, "SemiBold", "#96253A", "c", 1);
      row(104, "", "HTTP/2", "#FFE9C4", "#7A4700", "2015: all mixed"); belt(110, 164, 226); ["A", "B", "C", "A", "B"].forEach((t, i) => item(302 - i * 46, 142, ["#F6BE37", "#7FA3F2", "#8FD6A8"][i % 3], t)); g.text("1 lost packet stops all of it", 223, 186, 226, 13, "SemiBold", "#7A4700", "c", 1);
      row(208, "", "HTTP/3", "#D3F3E3", "#0B5743", "2022: a belt for each"); [0, 1, 2].forEach(r => { belt(110, 230 + r * 22, 226); [0, 1, 2].forEach(i => g.box(284 - i * 66 - r * 12, 216 + r * 22, 18, 14, ["#F6BE37", "#7FA3F2", "#8FD6A8"][r], 3)); }); g.text("a loss slows only its own belt", 223, 292, 226, 13, "SemiBold", "#0B5743", "c", 1);
    },
    read: ["A web page is made of many small files. The history of HTTP is the story of fetching them without standing in line.",
      "# HTTP/1: one at a time", "HTTP/1.0 opened a new connection for every file. HTTP/1.1 came a year later and kept the connection open. But answers still came one after another. If the first is slow, all others wait behind it. That is head-of-line blocking.", "Browsers worked around it by opening about six connections per site, and developers glued small files into big ones.",
      "# HTTP/2: mix them", "In 2015 HTTP/2 cut each answer into small frames and mixed them on a single connection. Ten files travel at once. It also shrinks headers, which repeat a lot.", "It had a feature called server push, to send files before they were asked for. It rarely helped, and Chrome later dropped it.",
      "# The catch", "HTTP/2 runs on TCP, and TCP insists on order. If one packet gets lost, everything behind it waits, even files that had nothing to do with that packet. On a shaky phone network you feel it.",
      "# HTTP/3: a new road", "HTTP/3 leaves TCP and uses QUIC, which runs on UDP. Each file has its own stream. A lost packet holds up only its own stream.", "QUIC also joins the connection setup and the encryption, so it starts with fewer round trips. And when your phone moves from Wi-Fi to mobile data, the connection can survive.", "The PDF puts HTTP/3 in 2019, when browsers began to support it. The standard itself was finished in 2022.",
      "# What should you do?", "Mostly: switch it on. Your CDN or web server does the work, and browsers fall back to an older version by themselves. Then stop gluing files together just for speed, since many small files are fine now.", "HTTP/1.1 is far from dead. It's simple and still common between servers."],
    ask: ["Q: What is head-of-line blocking?", "One slow or lost item holds up all behind it. HTTP/2 fixed it for requests, HTTP/3 also for lost packets.", "Q: Why does HTTP/3 use UDP?", "TCP is baked into every system and hard to change. QUIC builds reliable streams on top of UDP instead.", "Q: When does HTTP/3 help most?", "On mobile and lossy networks, and for short visits where setup time counts.", "Say this: 1.1 waits, 2 mixes on one TCP connection, 3 gives each stream its own lane."] },

  { id: "url-parts", t: "The parts of a URL", p: 81, idea: "Read it like a postal address.",
    lanes: [["How: https", "blue", "lock"], ["Where: host and port", "green", "house"], ["What: path and query", "amber", "folder"]],
    draw: g => {
      g.box(0, 0, 346, 304, "#DCEBFF", 14); g.text("A URL on an envelope", 173, 18, 320, 15, "Bold", "#1F459E", "c", 1);
      g.box(14, 38, 318, 168, "#FFF6E0", 8); g.line([[14, 40], [173, 92], [332, 40]], "#E6CF9A", 3); g.box(278, 50, 44, 50, WHITE, 2); g.frame(281, 53, 38, 44, "#C7303B", 1, 2, [4, 3]); g.icon("lock", 300, 75, 26);
      const seg = (t, x, y, w, c) => { g.box(x, y, w, 30, c, 6); g.text(t, x + w / 2, y + 15, w, 15, "Bold", INK, "c", 1); };
      seg("https://", 26, 108, 74, "#8FB3DC"); seg("shop.com", 104, 108, 92, "#8CBF9F"); seg(":443", 200, 108, 50, "#B7A8D6");
      seg("/shoes/red", 26, 150, 96, "#DCA23A"); seg("?size=42", 126, 150, 88, "#E08E76"); seg("#reviews", 218, 150, 90, "#CFDCE9");
      [["how", "#8FB3DC"], ["which house", "#8CBF9F"], ["which door", "#B7A8D6"], ["which shelf", "#DCA23A"], ["what exactly", "#E08E76"], ["which spot", "#CFDCE9"]].forEach(([t, c], i) => { const x = 22 + (i % 3) * 108, y = 230 + Math.floor(i / 3) * 34; g.dot(x, y, 7, c); g.text(t, x + 13, y, 90, 13, "SemiBold", INK, "l", 1); });
    },
    read: ["You see dozens of these each day and rarely read one properly. A URL is an address with six parts. Take this one: https://shop.com:443/shoes/red?size=42#reviews",
      "# How: the scheme", "https says how to travel: web, encrypted. Others are http, ftp and mailto.",
      "# Which house: the host", "shop.com is the host. Read it from right to left: com is the top level, shop is the name, and anything before it, like www, is a subdomain. DNS turns this into an IP address.", "Reading from the right protects you from tricks. In bank.com.login-help.net the owner is login-help.net, not the bank.",
      "# Which door: the port", "After the host and a colon comes the port. You seldom see it, because https means 443 and http means 80 by default.",
      "# Which shelf: the path", "/shoes/red leads to the thing itself. It looks like folders, but the server decides what it means. In most systems upper and lower case count in the path, but not in the host.",
      "# What exactly: the query", "Behind the question mark come pairs: size=42. More pairs are joined with &. Good for filters, sorting and paging.", "Don't put secrets here. URLs end up in logs, in the history and in messages to other sites.",
      "# Which spot: the fragment", "#reviews makes the browser jump to a place on the page. The server never gets to see this part. It stays in your browser.",
      "# The odd signs", "Spaces and special signs have to be encoded: a space becomes %20. Let your language's URL functions do it. Building URLs by gluing strings is a classic source of bugs, and of security holes.",
      "# A tip for design", "Good URLs are short, readable and last for years. People save them, share them and link to them. If you have to change one, leave a redirect behind."],
    ask: ["Q: Does the server see the fragment?", "No. The browser keeps the part after # to itself.", "Q: Path or query parameter?", "Path for what the thing is: /users/7. Query for how you want it: ?sort=name.", "Q: URL or URI?", "A URI names a thing. A URL is a URI that also says how to reach it.", "Say this: scheme, host, port, path, query, fragment. Only the last one stays at home."] },

  { id: "instagram", t: "Design a photo app", p: 89, idea: "Photos here, facts there, slow work later.",
    lanes: [["Photos in object storage", "amber", "camera"], ["Facts in a database", "blue", "db"], ["Slow work in a queue", "green", "queue"]],
    draw: g => {
      g.box(0, 0, 346, 304, "#FBE4F0", 14); g.text("Where one photo goes", 173, 18, 300, 15, "Bold", "#7C1F5A", "c", 1);
      g.box(10, 36, 108, 258, "#25324B", 16); g.box(16, 46, 96, 238, WHITE, 8); g.icon("user", 30, 62, 20); g.box(46, 58, 50, 7, "#C3CDDD", 3); g.box(16, 78, 96, 98, "#9ED3F7", 0); g.box(16, 146, 96, 30, "#E9C88F", 0); g.dot(92, 98, 11, "#F6BE37"); g.shape([[24, 150], [50, 112], [76, 150]], "#5DA27A"); g.icon("flame", 30, 194, 22); g.text("24 likes", 78, 194, 62, 13, "Bold", INK, "c", 1); g.box(24, 214, 78, 7, "#DDE3EC", 3); g.box(24, 228, 54, 7, "#DDE3EC", 3); g.box(24, 250, 80, 24, "#C7303B", 8); g.text("Post", 64, 262, 70, 13, "Bold", WHITE, "c", 1);
      const stop = (y, icon, t, what, c, deep) => { g.box(146, y, 192, 58, c, 12); g.icon(icon, 172, y + 29, 38); g.text(t, 198, y + 18, 136, 13, "Bold", deep, "l", 1); g.text(what, 198, y + 39, 138, 13, "Medium", INK, "l", 1); g.line([[120, y + 29], [144, y + 29]], "#C77BA6", 3, [4, 5]); };
      stop(38, "bucket", "Object storage", "the picture itself", "#FFE5B0", "#7A4700"); stop(103, "db", "Database", "who, when, likes", "#D5E2FF", "#1F459E"); stop(168, "bolt", "Cache", "ready-made feeds", "#E9DDFF", "#47248F"); stop(233, "queue", "Queue", "thumbnails, alerts", "#C9EDD8", "#0E5C3C");
    },
    read: ["\"Design Instagram\" is a classic interview question. The trick is to follow one photo and see that its parts go to different places.",
      "# Tap: post", "The phone uploads a photo and a caption. The request passes a gateway, which checks who you are, and lands at a backend service.",
      "# The picture itself", "Photos are big and never change. They go into object storage such as S3, and a CDN serves them from a place near the viewer. A good design lets the phone upload straight to storage with a signed link, so that your servers never carry the heavy bytes.",
      "# The facts about it", "Who posted, when, the caption, who follows whom: small and structured. A relational database such as PostgreSQL does this well. For huge write volumes, such as feeds and activity logs, a store like Cassandra fits, if a short delay is fine.",
      "# The slow work", "Making thumbnails, sending alerts, updating feeds: none of it has to be done before you see \"posted\". It goes in a queue, and workers pick it up.",
      "# The hard part: the feed", "There are two ways. Push: when you post, write the post into the feed of each follower. Reading is then very fast. Pull: build the feed when someone opens the app. Writing is then cheap.",
      "Push breaks down for a star with 100 million followers, since one post means 100 million writes. So real systems mix: push for normal people, pull for stars, and merge the two when you open the app.",
      "# Likes", "A like is tiny, but a popular post gets thousands a second. Count them in a cache or in several partial counters and write the total now and then. Nobody minds if it says 10,412 and not 10,415.",
      "# In the interview", "Say the numbers out loud first: how many users, how many posts, how many views per post. Reads beat writes by far here, and that one fact explains nearly every choice."],
    ask: ["Q: Push or pull for the feed?", "Push for normal users, pull for accounts with huge followings, merged at read time.", "Q: Why not keep photos in the database?", "They're large and never change. Object storage is cheaper and a CDN can serve it.", "Q: How do you count likes at scale?", "Split the counter, add up later, and accept a small delay.", "Say this: the system is read-heavy, so I precompute feeds and cache them."] },
];
