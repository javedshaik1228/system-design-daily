export default [
  { id: "hashmap", t: "How a Java HashMap works", p: 413, idea: "Pigeonholes, and a formula for the right one",
    lanes: [["Key to number", "amber", "gear"], ["Number to pigeonhole", "blue", "letter"], ["Two in one hole? A chain", "pink", "ticket"]],
    draw: g => { g.paper("cream"); g.head("The post room with 16 pigeonholes", "brown"); g.box(134, 38, 204, 204, "brown", 4);
      for (let i = 0; i < 16; i++) { const x = 140 + (i % 4) * 49, y = 44 + Math.floor(i / 4) * 49; g.box(x, y, 45, 45, i === 6 ? "ochre" : "cream2", 2); g.t(i + "", x + 12, y + 10, 24, "ink", 12); }
      [["1", 0, 0], ["6", 2, 1], ["11", 3, 2], ["12", 0, 3]].forEach(([n, a, b]) => g.icon("letter", 140 + a * 49 + 26, 44 + b * 49 + 30, 24)); g.icon("letter", 278, 120, 24); 
      g.icon("user", 48, 78, 54); g.t("\"Ravi\"", 48, 116, 90, "red", 15); g.arrow(48, 130, 48, 156, "red", 4); g.icon("gear", 48, 182, 42); g.t("hash: hole 6", 60, 218, 110, "red"); g.arrow(106, 196, 232, 122, "red", 4);
      g.foot("Too full at 12? Build a wall twice as big", "brown"); },
    read: ["A HashMap finds a value among a million in about the time it needs for ten. The secret: it doesn't search. It works out where the thing must be.",
      "# From key to pigeonhole", "Each key has a number, its hashCode. The map mixes the bits a little and takes the last ones to choose a pigeonhole. At the start there are 16. \"Ravi\" always gives the same number, so you always look into the same hole.",
      "# Two in one hole", "With so few holes, two names sometimes land together. That's a collision, and it's normal. The hole then holds a small chain. You walk along it and compare with equals until it fits. Since Java 8, a chain with more than 8 entries turns into a tree, if the table has at least 64 holes. Then even a crowded hole stays quick.",
      "# When it gets full", "At three quarters, so at 12 entries out of 16, the map doubles its wall and sorts everything again. That's work. If you know that 10,000 entries are coming, say so at the start and save it ten moves.",
      "# The rule about equals and hashCode", "If two keys are equal, they must have the same hashCode. If you write one, write both. Otherwise you put a letter in hole 6 and look for it in hole 11. It's there, and you'll never find it.",
      "The same happens if a key changes after you've put it in. Use keys that don't change: strings, numbers, records.",
      "# Not for several threads", "If two threads write at once, entries get lost. Take the concurrent version of HashMap from the same toolbox. It locks only a single hole and not the whole wall.",
      "And the order? There's none. LinkedHashMap keeps the order in which you put things in, TreeMap sorts by key."],
    ask: ["Q: How fast is get?", "O(1) on average. With a bad hash O(log n), since crowded holes become trees.", "Q: Why powers of two?", "Then the hole comes from a quick bit operation and not a slow division.", "Q: Can a key be null?", "One, in HashMap. None in the concurrent version.", "Say this: hash to a bucket, compare with equals, resize at 75 percent."] },

  { id: "db-kinds", t: "Which kind of database?", p: 417, idea: "Furniture for very different things",
    lanes: [["Relational: the start", "blue", "db"], ["Document: free form", "amber", "folder"], ["Graph: who knows whom", "pink", "wifi"]],
    draw: g => { g.paper("sage"); g.head("Six ways to put things away", "green");
      const cell = (i, t) => { const x = 8 + (i % 3) * 112, y = 38 + Math.floor(i / 3) * 114; g.box(x, y, 106, 108, "white", 10); g.t(t, x + 53, y + 94, 100, "green"); return [x, y]; };
      let [x, y] = cell(0, "Relational"); for (let i = 0; i < 9; i++) g.box(x + 17 + (i % 3) * 25, y + 12 + Math.floor(i / 3) * 22, 22, 19, i < 3 ? "blue" : "sky", 2);
      [x, y] = cell(1, "Document"); g.icon("folder", x + 53, y + 46, 64);
      [x, y] = cell(2, "Key-value"); g.icon("key", x + 30, y + 46, 38); g.box(x + 56, y + 28, 36, 36, "ochre", 4);
      [x, y] = cell(3, "Graph"); [[24, 26, 76, 20], [24, 26, 52, 64], [76, 20, 52, 64], [76, 20, 86, 60]].forEach(([a, b, c, d]) => g.line([[x + a, y + b], [x + c, y + d]], "grey", 3)); [[24, 26, "coral"], [76, 20, "sky"], [52, 64, "ochre"], [86, 60, "leaf"]].forEach(([a, b, c]) => g.dot(x + a, y + b, 10, c));
      [x, y] = cell(4, "Time series"); g.line([[x + 12, y + 60], [x + 28, y + 36], [x + 42, y + 50], [x + 58, y + 22], [x + 74, y + 44], [x + 94, y + 16]], "red", 4); g.line([[x + 12, y + 74], [x + 94, y + 74]], "grey", 2);
      [x, y] = cell(5, "Vector"); [[22, 24], [32, 34], [20, 40], [72, 52], [84, 60], [74, 70]].forEach(([a, b], k) => g.dot(x + a, y + b, 6, k < 3 ? "plum" : "green")); g.frame(x + 10, y + 12, 36, 40, "plum", 18, 2, [3, 4]);
      g.foot("Not sure? Take the first one", "green"); },
    read: ["There are hundreds of databases, but only a handful of kinds. Think of furniture: a chest of drawers, a coat rack and a wine shelf are all good, but not for the same things.",
      "# Relational", "Tables with fixed columns, linked to each other. Strong rules, safe transactions, and SQL for any question. PostgreSQL and MySQL. It's the right start for orders, money, users, and for everything you aren't sure about.",
      "# Document", "Each record is a folder with whatever belongs in it, and not all look the same. Handy if you always read the whole folder: a product, an article. MongoDB is the known one.",
      "# Key-value", "Give a key, get a value. Extremely quick, and it can't do much else. Sessions, carts, caches. Redis and DynamoDB.",
      "# Graph", "Here the connections are the main thing. \"Friends of friends who bought this too\" takes many joins in tables, and is just a walk here. Useful for fraud, networks and shopping tips. Neo4j.",
      "# Time series", "Measurements with a time stamp: sensors, servers, prices. They're written in order, hardly ever changed, and old ones get thinned out. TimescaleDB, InfluxDB.",
      "# Vector", "It finds what's similar and not what's equal. Texts and pictures are stored as points, and it looks for neighbors. It's the memory behind many AI searches.",
      "# And more", "Wide-column stores like Cassandra take huge amounts of writes. Search engines like Elasticsearch find words in text. Column stores like ClickHouse add up billions of rows for reports.",
      "# The practical advice", "Start with PostgreSQL. With add-ons it does documents, vectors and time series well enough for a long time. A second database means a second backup, a second alarm, and the question of which one is right. Bring it in only when you can measure the need."],
    ask: ["Q: SQL or NoSQL?", "SQL for relations and safe transactions. NoSQL for one clear access pattern at great scale.", "Q: When is a graph database worth it?", "When questions run across many hops of connections.", "Q: Row or column store?", "Rows for single records, columns for sums over many.", "Say this: I choose by how the data is read, and I start with Postgres."] },

  { id: "kafka-rabbit", t: "Kafka or RabbitMQ?", p: 419, idea: "A diary or a letter box",
    lanes: [["Kafka: a diary to reread", "blue", "book"], ["RabbitMQ: tasks to do", "amber", "letter"], ["Replay? Then Kafka", "green", "play"]],
    draw: g => { g.paper("mist"); g.box(176, 0, 170, 304, "blush", 14); g.t("Kafka", 86, 22, 140, "blue", 18); g.t("RabbitMQ", 261, 22, 150, "red", 18);
      g.box(14, 48, 146, 124, "white", 6); g.box(84, 48, 4, 124, "mist2", 0); [64, 84, 104, 124, 144].forEach((y, i) => { g.l((i + 1) + " sold", 24, y, 56, "ink", 12); g.l((i + 6) + " sold", 98, y, 58, "ink", 12); }); g.box(24, 170, 12, 26, "red", 0); g.box(112, 170, 12, 26, "green", 0); g.t("Readers keep their own bookmark", 86, 222, 150);
      g.box(214, 62, 94, 76, "red", 8); g.box(226, 78, 70, 7, "ink", 3); g.icon("letter", 261, 60, 36); g.t("post", 261, 114, 70, "white", 15); g.box(254, 138, 14, 40, "brown", 0); g.icon("user", 212, 182, 38); g.icon("user", 310, 182, 38); g.t("Each letter goes to one, then it's gone", 261, 226, 150);
      g.t("history stays", 86, 272, 150, "blue"); g.t("work gets done", 261, 272, 150, "red"); },
    read: ["Both stand between services and carry messages. People compare them as if they were two brands of the same thing. Their basic idea is quite different.",
      "# Kafka is a diary", "Every event is written at the end, with a number. It stays there for days or for good, whether someone has read it or not. Each reader has a bookmark of its own. The billing team is on page 900, the statistics team on page 300, and neither bothers the other. A new team can start on page 1 and read the whole history.",
      "It's built for huge amounts, since it only ever writes at the end and reads in order. Order is kept within one partition.",
      "# RabbitMQ is a letter box", "A message is a job: make this PDF, send this mail. The broker hands it to one worker. When the worker says \"done\", the message is deleted. If he collapses, somebody else gets it.",
      "It's good at sorting. Rules decide which letter goes into which box, by name, by pattern, or to all. There are priorities, waiting times, and a special box for letters that fail again and again.",
      "# Push and pull", "RabbitMQ brings work to the workers as long as they have a hand free. Kafka's readers fetch as much as they can manage, in their own time.",
      "# Choose by one question", "Is the message a fact or a job? \"An order was placed\" is a fact, and many want to know it, perhaps even next year. Kafka. \"Resize this picture\" is a job for one. RabbitMQ.",
      "# The line gets blurred", "RabbitMQ now has streams that can be read again, and Kafka is adding queues. But the center of each is still where it was.",
      "And if you only have some hundred jobs a day, a table in your database does it, too."],
    ask: ["Q: What happens after a read?", "Kafka keeps the event until its time is up. RabbitMQ deletes it after the ack.", "Q: How do you scale readers in Kafka?", "More partitions. In one group, each partition has only one reader.", "Q: Exactly once?", "Plan for twice. Make the worker safe to repeat.", "Say this: facts that many reread go to Kafka, jobs for one worker go to RabbitMQ."] },

  { id: "realtime", t: "How does news get to you?", p: 425, idea: "Are we there yet? Four ways to wait",
    lanes: [["Polling: ask again", "pink", "clock"], ["SSE: the radio", "amber", "horn"], ["WebSocket: a phone call", "green", "phone"]],
    draw: g => { g.paper("sage2"); g.head("\"Are we there yet?\"", "green");
      [["Polling", "Now? No. Now? No. Now? Yes!", "clock", "coral"], ["Long polling", "Now? ... (the driver waits) ... Yes!", "hourglass", "ochre"], ["SSE", "Kids listen, the driver tells all", "horn", "sky"], ["WebSocket", "Everyone talks whenever they like", "phone", "leaf"]].forEach(([t, w, i, c], k) => { const y = 40 + k * 55; g.box(8, y, 330, 49, "white", 10); g.box(8, y, 54, 49, c, 10); g.icon(i, 35, y + 25, 36); g.l(t, 74, y + 14, 200, "ink", 15); g.l(w, 74, y + 34, 258, "ink", 13); });
      g.foot("Only one way? SSE. Both ways? WebSocket", "green"); },
    read: ["HTTP works like this: you ask, the server answers. It can't just call you. But chat, prices and \"your driver is near\" should show up by themselves. There are four ways, and a car with children explains them all.",
      "# Polling: \"Are we there yet?\"", "The page asks every few seconds. Nearly always the answer is no. It's simple and works everywhere, but it costs many useless requests, and news is late by up to one interval. For a status that changes every few minutes, that's quite all right.",
      "# Long polling: the patient driver", "You ask, and the server simply doesn't answer until there's something to say, or until half a minute is over. Then you ask again at once. The news comes promptly. The server has to hold many open questions.",
      "# Server-sent events: the radio", "You tune in once, and the server sends whenever it likes. One way only. It's plain HTTP, and the browser connects again by itself if the line drops. Good for news tickers, progress bars, and answers of a language model that appear word by word.",
      "# WebSocket: the phone call", "The connection begins as HTTP and is then turned into a line that stays open in both directions. Both can talk at any time, with very little overhead. Right for chat, games, and drawing together.",
      "The price: you must handle reconnects yourself. And as each user hangs on a certain server, you need something behind it, such as Redis, so that a message reaches users on other servers.",
      "# And when the app is closed?", "Then only push messages from Apple or Google help. And between servers you use a webhook: one calls the other when something happens.",
      "Choose the simplest that will do. Many live pages would be fine with polling every ten seconds."],
    ask: ["Q: SSE or WebSocket?", "SSE if only the server talks. WebSocket if both do.", "Q: How do you scale WebSockets?", "Many servers, plus a pub/sub layer that passes messages between them.", "Q: What is a webhook?", "An HTTP call that one server makes to another when an event happens.", "Say this: I pick by direction and by how fresh the news must be."] },

  { id: "metrics", t: "4 numbers for performance", p: 429, idea: "A coffee bar on Monday morning",
    lanes: [["QPS: orders a second", "blue", "bell"], ["Latency: time to the cup", "amber", "clock"], ["Throughput: cups out", "green", "cup"]],
    draw: g => { g.paper("blush"); g.box(0, 196, 346, 108, "brown", 0); g.box(0, 186, 346, 12, "ochre", 0); g.head("Monday, 8 in the morning", "red");
      [18, 56, 94, 132].forEach(x => g.icon("user", x + 8, 160, 46)); g.icon("bell", 180, 168, 32); g.icon("cook", 226, 140, 78); [276, 300, 324].forEach(x => g.icon("cup", x, 172, 28));
      g.t("4 in line at once: concurrency", 82, 112, 146); g.t("3 minutes from order to cup: latency", 258, 68, 160, "red");
      g.t("80 orders an hour: request rate", 173, 222, 320, "white"); g.t("80 cups an hour: throughput", 173, 248, 320, "white"); g.t("If orders outrun cups, the line grows", 173, 282, 330, "ochre"); },
    read: ["\"Is the system fast?\" Nobody can answer that. Four numbers make the question clear. Watch a coffee bar, and you've understood them.",
      "# Request rate", "How many orders come in per second. It's called QPS or requests per second. Think of the peak and not the average. A shop with a million orders a day has about 12 per second on average, but at eight in the evening it may be 50.",
      "# Throughput", "How many get finished. As long as the bar keeps up, it's the same as the rate. If more orders come than cups go out, the line grows, and it grows without end.",
      "# Latency", "How long one customer waits. An average hides the worst. Look at percentiles: p50 is the usual guest, p99 is the unluckiest out of a hundred. If a page makes 50 calls, then four in ten visitors meet at least one of those slow ones.",
      "# Concurrency", "How many are in there at the same moment, waiting or being served.",
      "# One formula ties them together", "Little's law: people in the shop = arrivals per minute times minutes of stay. At 200 requests per second and half a second each, 100 are in progress. So you need about 100 places: threads, connections, whatever is used up by one request. If the time doubles, you need twice as many, though not a single customer more came.",
      "# The bend in the curve", "Up to about 70 percent load, waiting times hardly rise. Beyond that they shoot up. That's why you leave room.",
      "# Quick or much?", "The two goals can fight. If the barista makes six cups at once, more cups come out per hour, but the first guest waits longer. Batches raise throughput and cost latency.",
      "So name your target in full: \"2,000 requests per second with p99 under 300 ms\"."],
    ask: ["Q: Why not the average latency?", "A few very slow requests disappear in it. Percentiles show them.", "Q: State Little's law.", "Concurrency = rate x time. 200 per second x 0.5 seconds = 100.", "Q: More throughput, same latency?", "Add workers, or remove the slowest station.", "Say this: I state the load and the percentile together, and I mean the peak hour."] },

  { id: "nginx", t: "Why is Nginx so popular?", p: 431, idea: "One waiter for a hundred tables",
    lanes: [["Never waits at a table", "green", "bolt"], ["Hands out files", "amber", "folder"], ["Guards the back office", "blue", "shield"]],
    draw: g => { g.paper("cream"); g.head("One waiter, many tables", "brown"); 
      [[44, 66], [128, 54], [214, 58], [302, 72], [44, 152], [302, 160], [44, 232], [128, 244], [214, 240], [302, 238]].forEach(([x, y], i) => { g.dot(x, y, 23, "ochre"); g.dot(x, y, 15, "white"); g.icon(["cup", "cup", "bell", "cup", "clock", "cup", "cup", "clock", "cup", "cup"][i], x, y, 20); });
      g.box(132, 102, 82, 92, "green", 16); g.icon("user", 173, 138, 60); g.t("Nginx", 173, 180, 78, "white"); [[128, 118, 80, 92], [218, 118, 270, 90], [128, 172, 80, 208], [218, 172, 270, 212]].forEach(([a, b, c, d]) => g.arrow(a, b, c, d, "brown", 3));
      g.foot("He takes the order, walks on, and comes back later", "brown"); },
    read: ["Around 2002, Igor Sysoev had a problem: how can one machine look after ten thousand connections at once? The servers of that time gave each visitor a waiter of his own. With ten thousand waiters, nobody can move in the kitchen. His answer was Nginx, first released in 2004.",
      "# The waiter who never stands still", "Nginx has few workers, usually one for each processor core. Each looks after thousands of connections. He takes an order, passes it on and goes to the next table. When the dish is ready, a bell rings, and he brings it. Nobody stands around waiting. That's called event-driven, and it needs very little memory.",
      "# What it's used for", "Web server: it hands out pictures, scripts and pages from disk, very quickly.",
      "Reverse proxy: it stands in front of your app, takes in the crowd and only passes on what's needed. Slow phones then hang on Nginx and don't block your app.",
      "Load balancer: it shares requests among several servers and leaves out sick ones.",
      "Cache: it keeps ready answers for a while. And it takes care of HTTPS for everything behind it.",
      "# Changes without a break", "A new configuration is loaded while it runs. New workers start with the new rules, the old ones finish serving their guests and go home. Nobody notices.",
      "# Where it's less good", "The configuration has its traps. A single slash too many at the end of an address changes the meaning. Long computing inside Nginx would block a worker, and with him all his tables. And a few comforts, such as active health checks, are only in the paid version.",
      "# Others in the same trade", "Caddy gets its HTTPS certificates by itself. HAProxy is a strong load balancer. Envoy and Traefik fit well where services come and go all day, as in Kubernetes."],
    ask: ["Q: How does it differ from classic Apache?", "Classic Apache ties up a process or thread per connection. Nginx uses an event loop.", "Q: Why put it in front of Node or Python?", "TLS, files, buffering for slow clients, balancing, limits.", "Q: What's the C10K problem?", "Serving ten thousand connections at once on one machine.", "Say this: few workers, an event loop, and no waiting."] },

  { id: "net-debug", t: "Debug a network, in order", p: 433, idea: "The plumber's round: from the tap to the main",
    lanes: [["ping: is it there?", "green", "bell"], ["dig: is the name right?", "amber", "book"], ["curl: does it answer?", "blue", "browser"]],
    draw: g => { g.paper("mist"); g.head("Where is the pipe blocked?", "blue");
      const p = [[24, 66], [322, 66], [322, 148], [24, 148], [24, 230], [322, 230]]; g.line(p, "grey", 22); g.line(p, "sky", 12);
      [["dig", "does the name lead to an address?", 80, 66, "ochre"], ["ping", "does anyone answer?", 250, 66, "leaf"], ["traceroute", "at which bend does it stop?", 250, 148, "lilac"], ["nc", "is this door open?", 80, 148, "coral"], ["curl -v", "what does the app say?", 80, 230, "white"], ["tcpdump", "look into the pipe itself", 250, 230, "ochre"]].forEach(([t, w, x, y, c]) => { g.tag(t, x - 44, y - 15, 88, 30, c, "ink", 14, 6); g.t(w, x > 173 ? 242 : 104, y + 34, 126, "ink", 12); });
      g.foot("Stop at the first step that fails", "blue"); },
    read: ["\"It doesn't work\" can mean anything between a pulled plug and a typo. Don't jump around. Go along the pipe in a fixed order, and stop where the water stops.",
      "# 1. The name: dig", "Does the name turn into the right address? \"dig example.com\" tells you. Many riddles end here: a wrong or old entry. On Windows, use nslookup.",
      "# 2. The machine: ping", "Does anyone answer, and how quickly? Careful: many servers ignore ping on purpose. No answer doesn't prove anything. An answer does.",
      "# 3. The way: traceroute", "It shows each stop on the path. You see where things get slow or end. mtr does the same over and over and is better at showing lost packets. Stars in the middle are often harmless, as long as the end is reached.",
      "# 4. The door: nc", "\"nc -vz host 443\" knocks at one port. There are two kinds of failure, and they tell you a lot. \"Refused\": the machine is there, but nobody's listening. \"Timed out\": something swallows the packet, mostly a firewall.",
      "# 5. The app: curl", "\"curl -v\" shows the whole talk: connection, certificate, headers, status. If curl gets a good answer and your program doesn't, the network is innocent.",
      "# 6. On the server: ss", "\"ss -tlnp\" lists which programs listen on which ports. The classic: your program listens on 127.0.0.1 only, so it works on the server itself and nowhere else.",
      "# 7. Inside the pipe: tcpdump", "The last resort. It records the packets themselves. Wireshark makes them readable. Use it when two sides tell different stories. Remember that real user data is in there.",
      "Write down what you've ruled out. At step five you'll be glad of it, and so will the colleague who takes over."],
    ask: ["Q: \"Refused\" or \"timed out\"?", "Refused: host is there, port closed. Timeout: packets are dropped, often by a firewall.", "Q: Ping works, the website doesn't. Next?", "Check the port, then the HTTP answer, then the app's own log.", "Q: How do you see what listens on a port?", "ss -tlnp on Linux.", "Say this: name, host, path, port, app, packets. In that order."] },

  { id: "microservice-tips", t: "9 habits for small services", p: 441, idea: "Rules for nine food trucks on one square",
    lanes: [["Own kitchen, own fridge", "amber", "truck"], ["Same rules for all", "blue", "pencil"], ["One fails, others sell", "green", "shield"]],
    draw: g => { g.paper("sage"); g.box(0, 236, 346, 68, "grey", 0); g.head("Food trucks on the market square", "green");
      const tr = (x, y, c, i, n) => { g.shape([[x - 4, y], [x + 4, y - 14], [x + 90, y - 14], [x + 98, y]], "white"); g.shape([[x + 18, y], [x + 23, y - 14], [x + 41, y - 14], [x + 41, y]], c); g.shape([[x + 59, y], [x + 59, y - 14], [x + 75, y - 14], [x + 78, y]], c); g.box(x, y, 94, 56, c, 6); g.box(x + 10, y + 8, 46, 26, "white", 3); g.icon(i, x + 33, y + 21, 24); g.icon("fridge", x + 76, y + 24, 30); g.dot(x + 20, y + 58, 9, "ink"); g.dot(x + 74, y + 58, 9, "ink"); };
      tr(14, 66, "coral", "cup"); tr(126, 66, "ochre", "cook"); tr(238, 66, "sky", "cart"); tr(70, 162, "lilac", "letter"); tr(182, 162, "leaf", "parcel");
      g.t("No truck opens another's fridge", 173, 258, 320, "white"); g.t("One is out of gas? The rest sell on", 173, 284, 320, "white"); },
    read: ["Microservices can be a blessing or a swamp. Nine habits make most of the difference. Picture a market square with food trucks: each on its own, all on one square.",
      "# Cut well", "1. One job each. The coffee truck sells coffee. If two services always change together, they belong together.",
      "2. Own data. Each truck has its own fridge, and nobody reaches into another's. If you need something, ask through the API. Shared tables are the most common way to ruin it all.",
      "3. Cut along the business, not along technology: orders, payments, delivery. Not \"the database service\".",
      "# Build alike", "4. Each has its own build and can go live alone. If you must ship five together, you've got one big program with extra cables.",
      "5. Pack them in containers, so that each runs the same everywhere.",
      "6. Keep them stateless. What matters is in a store, so any copy can go at any time.",
      "7. Let a platform run them, such as Kubernetes or a simpler container service. Starting and restarting by hand doesn't work with thirty.",
      "# Expect trouble", "8. The network will fail. Use timeouts, retries with growing waits, and a circuit breaker that stops asking a sick service. Where nobody needs an answer at once, send an event.",
      "9. See everything. One trace number runs through all services, logs are in one place, and there's an alarm on what customers feel.",
      "# The tenth habit", "Ask now and then whether you need this many. Each truck needs fuel, a license and a driver. A rule of thumb: if there are more services than people on the team, some should move back in together."],
    ask: ["Q: Why a database per service?", "Otherwise a table change in one breaks others, and they can't ship alone.", "Q: How do you change data across services?", "A saga: small steps, and for each one a step that undoes it.", "Q: What is a circuit breaker?", "After several failures it stops calling, then tests now and then.", "Say this: split by business, own your data, plan for failure, trace everything."] },

  { id: "rest-graphql", t: "REST or GraphQL?", p: 234, idea: "Set menus or a free buffet",
    lanes: [["REST: fixed menus", "blue", "book"], ["GraphQL: pick your plate", "pink", "cook"], ["Caching: REST is easier", "amber", "fridge"]],
    draw: g => { g.paper("cream"); g.box(176, 0, 170, 264, "blush", 14); g.t("REST", 86, 22, 140, "blue", 18); g.t("GraphQL", 261, 22, 150, "red", 18);
      [["Menu 1", 48], ["Menu 2", 108], ["Menu 3", 168]].forEach(([t, y], i) => { g.box(14, y, 146, 50, "white", 8); g.l(t, 24, y + 25, 56, "blue"); [["coral", "ochre", "leaf"], ["sky", "ochre", "coral"], ["leaf", "lilac", "ochre"]][i].forEach((c, k) => g.dot(92 + k * 24, y + 25, 9, c)); });
      g.dot(261, 122, 66, "white"); g.dot(261, 122, 50, "cream2"); g.dot(244, 106, 14, "coral"); g.dot(280, 112, 12, "leaf"); g.dot(260, 142, 15, "ochre"); g.t("name, price, photo. No more", 261, 216, 150, "red"); g.t("three trips, and some of it you leave", 86, 242, 150, "blue");
      g.foot("Who pays for the buffet? The kitchen"); },
    read: ["With REST, the server decides what's on the plate. With GraphQL, the guest does. Both have their price.",
      "# REST: set menus", "Every thing has its own address: /users/7, /users/7/orders. You get what the kitchen planned. Sometimes too much: you wanted the name and got 40 fields. Sometimes too little, so you go three times. In return it's simple, known by everybody, and works with all tools.",
      "It uses what the web already has. An address can be cached by the browser and the CDN without any effort. Status codes say what happened.",
      "# GraphQL: the buffet", "There's one address. You send a wish list: this user, only the name, the last three orders with their price. You get exactly that, in one trip. It has a typed schema, so tools can fill in names and find mistakes early. Facebook built it in 2012 for its phone app and published it in 2015.",
      "It shines when many different screens need different pieces of connected data: phone, web, watch.",
      "# What the kitchen pays", "The work moves to the server. A harmless-looking wish can set off hundreds of queries, the N+1 problem. You need loaders that bundle them. Someone can also ask for friends of friends of friends, until everything stands still. So limit depth and cost.",
      "Caching is harder since all goes to one address by POST. And errors often come with status 200, so your alarms must look inside.",
      "# Choose", "Public API, simple data, files, much caching: REST. Many clients, connected data, quickly changing screens: GraphQL. Between your own services: maybe gRPC.",
      "You can also combine: REST inside, and one GraphQL layer in front for the apps."],
    ask: ["Q: What is over-fetching?", "Getting more fields than you need. Under-fetching means extra trips.", "Q: How do you stop expensive queries?", "Limits on depth and cost, timeouts, or a list of allowed queries.", "Q: How do you solve N+1 in GraphQL?", "A data loader that gathers IDs and asks once.", "Say this: GraphQL gives clients freedom and moves the cost to the server."] },

  { id: "virtualization", t: "From bare metal to containers", p: 390, idea: "A house, flats, or a shared house",
    lanes: [["Bare metal: own house", "amber", "house"], ["VM: own flat", "blue", "key"], ["Container: own room", "green", "parcel"]],
    draw: g => { g.paper("mist"); g.floor(238, "leaf"); g.head("Four ways to live on one plot", "blue");
      g.shape([[6, 150], [46, 112], [86, 150]], "red"); g.box(12, 150, 68, 88, "ochre", 0); g.icon("user", 46, 204, 38); 
      const flats = (x, c, host) => { g.box(x, 92, 72, 146, c, 2); if (host) { g.box(x, 208, 72, 30, "brown", 0); g.icon("gear", x + 36, 223, 22); } [0, 1, 2].forEach(k => { const y = 98 + k * (host ? 36 : 46); g.box(x + 6, y, 60, host ? 32 : 42, "white", 2); g.icon("user", x + 22, y + (host ? 17 : 22), 22); g.icon("plug", x + 48, y + (host ? 17 : 22), 18); }); };
      flats(94, "blue", false); flats(178, "sky", true); g.box(262, 92, 76, 146, "green", 2); for (let k = 0; k < 6; k++) { const x = 267 + (k % 2) * 34, y = 98 + Math.floor(k / 2) * 34; g.box(x, y, 32, 30, "white", 2); g.icon("user", x + 16, y + 15, 20); } g.box(267, 202, 66, 30, "ochre", 2); g.icon("plug", 300, 217, 22);
      [["bare metal", 46], ["type 1", 130], ["type 2", 214], ["container", 300]].forEach(([t, x]) => g.t(t, x, 258, 84)); g.foot("Plug = own operating system. Containers share one"); },
    read: ["One strong computer, and many programs that shouldn't get in each other's way. How do you divide it? There are four answers, from very separate to very light.",
      "# Bare metal: your own house", "One operating system right on the machine, for you alone. Full power, no neighbors. But much of it stands empty, and a new one takes days and not seconds. Good for big databases and for work that needs every bit of speed.",
      "# Type 1: a block of flats", "A thin layer, the hypervisor, sits directly on the machine and splits it. Each virtual machine has its own full operating system, like a flat with its own kitchen and front door. Neighbors can't look in. ESXi, Hyper-V and KVM work like this, and the cloud is built on it.",
      "# Type 2: flats inside a house", "Here the hypervisor is an ordinary program on an ordinary system. VirtualBox on your laptop. Everything goes through one more layer, so it's slower. Good for trying things out.",
      "# Containers: a shared house", "Each has a room of their own, but all share one kitchen: the kernel of the host. There's no operating system per room, so a container starts in less than a second and needs little space. Hundreds fit on one machine.",
      "The walls are thinner. A hole in the shared kernel concerns everyone. And a Linux container needs a Linux kernel. On a Mac or Windows, a small VM runs quietly in the background.",
      "# Both at once", "In practice they're stacked: in the cloud you rent a VM and run containers in it. In between there are tiny VMs such as Firecracker, which start in a fraction of a second. AWS Lambda uses them, so strangers' code is kept well apart.",
      "# Choose", "Strangers side by side, or different systems: VMs. Your own services, many and often changing: containers. Top speed without neighbors: bare metal."],
    ask: ["Q: VM or container, in one sentence?", "A VM brings its own kernel, a container shares the host's.", "Q: Type 1 or type 2?", "Type 1 runs on the hardware, type 2 on top of a normal system.", "Q: Why are containers less isolated?", "All share one kernel, so a kernel bug can open the door.", "Say this: VMs isolate machines, containers isolate processes, and clouds use both."] },

  { id: "modem-router", t: "Modem, router and Wi-Fi", p: 409, idea: "Interpreter, postman and loudspeaker",
    lanes: [["Modem: translates", "amber", "globe"], ["Router: sorts", "blue", "letter"], ["Access point: radio", "green", "wifi"]],
    draw: g => { g.paper("cream"); g.floor(232, "ochre"); g.head("What's in the box in the hall", "brown"); g.icon("globe", 34, 92, 50); g.line([[34, 120], [34, 180], [62, 180]], "ink", 4); 
      g.box(62, 152, 66, 52, "ink", 8); [76, 90, 104].forEach((x, i) => g.dot(x, 192, 3, ["leaf", "leaf", "ochre"][i])); g.t("Modem", 95, 172, 62, "white"); g.line([[128, 180], [156, 180]], "blue", 5);
      g.box(156, 152, 70, 52, "blue", 8); g.box(164, 118, 5, 34, "blue", 2); g.box(213, 118, 5, 34, "blue", 2); g.t("Router", 191, 178, 64, "white"); g.icon("wifi", 191, 96, 46); 
      g.icon("laptop", 290, 76, 44); g.icon("phone", 290, 134, 40); g.icon("bell", 290, 192, 36); g.l(".12", 314, 76, 30, "brown", 12); g.l(".13", 314, 134, 30, "brown", 12); g.l(".14", 314, 192, 30, "brown", 12); [[226, 84, 262, 78], [226, 104, 264, 128], [230, 168, 264, 186]].forEach(([a, b, c, d]) => g.line([[a, b], [c, d]], "green", 3, [4, 5]));
      g.t("one outside address", 84, 216, 150, "brown"); g.t("Many providers put all of it in one case", 173, 256, 320); g.foot("Slow in the bedroom? That's the radio, not the line"); },
    read: ["Behind the sofa stands a box with blinking lights, and everyone calls it \"the Wi-Fi\". In truth it has three jobs. If you know them, you'll find faults much sooner.",
      "# The modem: an interpreter", "The line from outside, whether phone wire, cable or glass fiber, speaks its own language. Your devices speak Ethernet. The modem translates between the two. With fiber the box is called an ONT, but its job is the same. Plug one laptop into it, and that one laptop is online. No more than that.",
      "# The router: the postman", "Now ten devices want to go online, but the provider gave you just one address. The router hands each device a private number at home and remembers who asked for what. If an answer comes back, it goes to the right one. That's NAT. It also keeps out strangers who come without being asked, and often it answers name questions.",
      "# The access point: the loudspeaker", "It turns the cable into radio. 2.4 GHz goes further and through walls, but it's crowded. 5 and 6 GHz are quicker, with a shorter reach.",
      "# And the switch", "The row of sockets on the back. It connects devices with cables among each other.",
      "# So what's broken?", "Put a cable into the router. Is it quick there and slow in the bedroom? Then it's the radio: move the box, or add a second access point. Is it slow by cable as well? Then look at the modem or the line. Can you reach your printer, but nothing outside? Then the trouble is at the modem or the provider.",
      "# A second router by mistake", "If you put your own router behind the provider's box, you often get NAT twice. Surfing works, but games and video calls complain. Set the first box to bridge mode, and it's only a modem."],
    ask: ["Q: Modem or router?", "The modem translates the line's signal. The router connects networks and shares the address.", "Q: Switch or router?", "A switch connects devices in one network by MAC address. A router connects networks by IP.", "Q: What is double NAT?", "Two routers in a row both translate. It breaks incoming connections.", "Say this: signal, addresses, radio. Three jobs, often in one box."] },

  { id: "net-helpers", t: "The quiet helpers of a network", p: 378, idea: "The night shift that nobody thanks",
    lanes: [["DNS: the phone book", "blue", "book"], ["DHCP: hands out keys", "amber", "key"], ["NTP: one clock for all", "green", "clock"]],
    draw: g => { g.paper("ink"); g.t("The night shift", 173, 18, 300, "ochre", 15); 
      [["DNS", "which number has this name?", "book", "sky"], ["DHCP", "your room key, sir", "key", "white"], ["NTP", "it's 02:14:07, for all", "clock", "leaf"], ["LDAP", "yes, she works here", "idcard", "lilac"], ["SMTP", "carries the mail", "letter", "coral"], ["SSH", "the caretaker's door", "lock", "cream2"]].forEach(([t, w, i, c], k) => { const x = 8 + (k % 3) * 112, y = 40 + Math.floor(k / 3) * 114; g.box(x, y, 106, 106, c, 8); g.icon(i, x + 53, y + 32, 42); g.t(t, x + 53, y + 64, 96, "ink", 15); g.t(w, x + 53, y + 88, 98, "ink", 12); });
      g.t("You only notice them when one is missing", 173, 284, 334, "white"); },
    read: ["You open your laptop in the office and it just works. In the first two seconds, half a dozen services have helped you. Nobody talks about them until one is missing.",
      "# DHCP: the room key", "Your laptop arrives and shouts, \"Does anyone have an address for me?\" The DHCP server lends it one for some hours, and tells it where the exit is and whom to ask for names. If it fails, people who are already in hardly notice. Newcomers get nothing.",
      "# DNS: the phone book", "It turns names into addresses. If it's down, \"the whole internet\" seems to be down, though every line works. It's such a frequent cause that admins have jokes about it.",
      "# NTP: the clock", "It keeps the clocks of all machines together, to a few milliseconds. That sounds like a small thing. But if a clock is five minutes off, logins fail, certificates seem invalid, and logs from two servers tell a story in the wrong order.",
      "# LDAP: the staff list", "Who works here, in which group, and may they open this folder? Active Directory answers such questions with LDAP and Kerberos.",
      "# SMTP: the postman", "It carries mail from server to server. Reading mail is another job, done by IMAP.",
      "# SSH: the caretaker's door", "An encrypted way into a server for those who look after it. Use keys and not passwords, and don't leave it open to the whole world.",
      "# What this means for you", "These helpers are small, cheap, and hold up everything. So have two of each. Watch them as closely as your own app. And when something odd breaks in many places at once, look here first: name, address, time."],
    ask: ["Q: How does a device get its address?", "DHCP in four steps: discover, offer, request, acknowledge.", "Q: Why does clock drift matter?", "Tokens, certificates and Kerberos check the time, and logs need a common order.", "Q: One DNS server is down. What happens?", "Clients try the second one. With only one, names stop working.", "Say this: DNS, DHCP and time are dependencies of everything, so I make them redundant."] },
];
