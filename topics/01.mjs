// One entry per blog. t: title. p: page in the PDF. idea: the one-line takeaway.
// lanes: [words, tint, icon], for the smaller sizes. draw: the picture, on a field of 346 x 304.
// read: the long read ("# " starts a heading). ask: the interview view.
const INK = "#1E2A40", WHITE = "#FFFFFF";
export default [
  { id: "algorithms", t: "9 algorithms all around you", p: 8, idea: "Old ideas run your phone, all day long.",
    lanes: [["Find: sorting and links", "blue", "search"], ["Protect: RSA and hashing", "pink", "lock"], ["Shrink and see: Huffman, CNN", "green", "eye"]],
    draw: g => {
      g.box(0, 0, 346, 304, "#E9E4FF", 14); g.text("A day on your phone", 173, 18, 300, 15, "Bold", "#47248F", "c", 1);
      g.box(113, 36, 120, 254, "#25324B", 18); g.box(120, 48, 106, 230, "#F7F9FF", 10); g.box(155, 41, 36, 4, "#8B98AD", 2);
      [["search", "Search"], ["flag", "Maps"], ["robot", "Chat"], ["lock", "Bank"], ["folder", "Zip"], ["camera", "Photos"]].forEach(([icon, t], i) => { const x = 147 + (i % 2) * 52, y = 76 + Math.floor(i / 2) * 74; g.icon(icon, x, y, 36); g.text(t, x, y + 28, 52, 12, "SemiBold", INK, "c", 1); });
      [[14, 60, "Sorting, link analysis", "#1F459E", "l", 120], [14, 134, "Transformers", "#47248F", "l", 120], [14, 208, "Huffman coding", "#7A4700", "l", 120]].forEach(([x, y, t, c]) => { g.text(t, x, y, 92, 13, "Bold", c, "l", 2); });
      [["Dijkstra", 60, "#0E5C3C"], ["RSA, factoring, SHA", 134, "#96253A"], ["Neural nets", 208, "#1F459E"]].forEach(([t, y, c]) => g.text(t, 244, y, 94, 13, "Bold", c, "l", 2));
    },
    read: ["Open your phone for five minutes and you have already used most of computer science's greatest hits. Nine ideas do a surprising amount of the work.",
      "# Finding things", "Sorting is the quiet one. Feeds, inboxes and search results are all sorted, and a sorted list can be searched by halving it again and again.", "Link analysis looks at who points to whom. A page with many links from trusted pages is probably worth reading. That thought made web search useful.", "Dijkstra's algorithm finds the shortest path through a network. Maps use faster descendants of it, and network routers use it to pick a path for your packets.",
      "# Keeping secrets", "RSA lets two strangers talk in private, with one key to lock and another to unlock. It is safe because integer factorization is hard: multiplying two huge primes is easy, but getting them back from the product is not.", "Secure hash algorithms turn any data into a short fingerprint. Change one letter and the whole fingerprint changes. Downloads, signatures and Git commits all lean on this.",
      "# Shrinking and seeing", "Huffman coding gives short codes to common symbols and long codes to rare ones. It sits inside ZIP files, JPEG pictures and MP3 sound.", "Convolutional neural networks slide small filters over a picture to spot edges, then shapes, then faces. Transformers let each word look at every other word, and they power today's chat models.",
      "# Why it's worth knowing", "You will rarely write these yourself. But each one is a pattern: halve the search, follow the links, spend few bits on common things. Those patterns show up in system design again and again."],
    ask: ["Q: Why does RSA depend on factoring?", "The public key contains the product of two large primes. Whoever can split it can work out the private key. With today's computers and large keys that takes far too long.", "Q: When does Dijkstra fail?", "With negative edge weights. It assumes that a settled node can't get cheaper later. Use Bellman-Ford there.", "Q: Is Huffman coding lossy?", "No. You get back exactly what went in. JPEG loses detail in an earlier step, then uses Huffman on what is left.", "Say this: each of these trades a bit of preparation for a lot of speed, space or safety."] },

  { id: "grpc", t: "How gRPC works", p: 12, idea: "Call another server as if it were a local function.",
    lanes: [["Looks like a local call", "blue", "laptop"], ["Packed into binary", "amber", "parcel"], ["Sent over HTTP/2", "green", "truck"]],
    draw: g => {
      g.box(0, 0, 346, 304, "#DFF3F0", 14); g.box(0, 226, 346, 78, "#7CC4BA", 14); g.box(0, 218, 346, 20, "#7CC4BA", 0);
      const desk = (x, name, says, c, deep) => { g.box(x, 22, 132, 92, WHITE, 12); g.box(x, 22, 132, 26, c, 12); g.box(x, 38, 132, 10, c, 0); g.text(name, x + 66, 35, 128, 13, "Bold", WHITE, "c", 1); g.text(says, x + 66, 80, 120, 13, "SemiBold", deep, "c", 2); g.icon("server", x + 66, 142, 48); };
      desk(10, "Order service", "pay(order 42)", "#1F4FC4", "#1F459E"); desk(204, "Payment service", "paid: true", "#8A4B1F", "#7A4700");
      g.box(60, 168, 32, 60, "#25324B", 2); g.box(254, 168, 32, 60, "#25324B", 2);
      g.box(66, 190, 214, 30, "#25324B", 15); [96, 140, 184, 228].forEach((x, i) => { g.box(x, 196, 30, 18, i % 2 ? "#F2803A" : "#F6BE37", 4); g.text(["01", "10", "11", "00"][i], x + 15, 205, 30, 12, "Bold", INK, "c", 1); });
      g.text("One tube: HTTP/2", 173, 252, 300, 15, "Bold", "#0B3B35", "c", 1); g.text("Small binary parcels, both ways at once", 173, 278, 320, 13, "SemiBold", "#0B3B35", "c", 1);
    },
    read: ["Your order service needs the payment service. With REST you build a URL, write JSON, send it, then parse what comes back. With gRPC you write pay(order) and get an answer. The network is still there, but you don't see it.",
      "That is the idea of RPC, a remote procedure call: a function that runs on another machine and looks local.",
      "# The contract comes first", "You describe the service in a small .proto file: which methods exist, what goes in, what comes out. From that file gRPC generates code for both sides, in Go, Java, Python and many more. If the two sides don't match, you often find out when you build, not at 3 a.m.",
      "# What happens in a call", "The order service calls a generated stub. The stub packs the arguments with Protocol Buffers, a binary format. Field names are not sent, only small numbers, so messages are short.", "The bytes travel over HTTP/2. One connection carries many calls at once, and either side can stream.", "On the other side the bytes are unpacked, the real function runs, and the result goes back the same way.",
      "# Why teams like it", "It is fast. The PDF quotes a figure of 5 times faster than JSON. Take that as a hint, not a law: your own gain depends on message size and on what the service does with it.", "It also gives you deadlines, cancelling and streaming without extra libraries.",
      "# Where it hurts", "Browsers can't speak plain gRPC, so web pages need a proxy such as gRPC-Web. You can't read the traffic with your eyes either. And a load balancer that only counts connections will send every call on one connection to the same server.",
      "A common setup: REST or GraphQL for the outside world, gRPC between your own services."],
    ask: ["Q: Why is gRPC faster than REST with JSON?", "Binary messages are smaller and cheaper to parse, and HTTP/2 carries many calls over one connection.", "Q: When would you not use it?", "For public APIs and browsers. JSON is easier for strangers to read, test and cache.", "Q: How do you change a message safely?", "Add new fields with new numbers. Never reuse an old number. Old clients skip what they don't know.", "Say this: gRPC for service to service, REST at the edge, and the .proto file is the contract."] },

  { id: "docker-k8s", t: "Docker or Kubernetes?", p: 14, idea: "One packs the box, the other runs the port.",
    lanes: [["Docker packs one app", "blue", "parcel"], ["Kubernetes runs the fleet", "green", "wheel"], ["Most teams use both", "amber", "layers"]],
    draw: g => {
      g.box(0, 0, 346, 304, "#D9EEFF", 14); g.box(0, 236, 346, 68, "#2C66A3", 14); g.box(0, 228, 346, 22, "#2C66A3", 0);
      g.text("Docker", 66, 18, 120, 17, "Bold", "#1F459E", "c", 1); g.text("packs 1 box", 66, 40, 120, 13, "SemiBold", INK, "c", 1);
      g.box(12, 178, 112, 50, "#8B98AD", 4); g.box(34, 126, 68, 52, "#F2803A", 4); [44, 56, 68, 80, 92].forEach(x => g.line([[x, 132], [x, 172]], "#B3541E", 3)); g.text("your app", 68, 203, 100, 13, "Bold", INK, "c", 1); g.icon("gear", 68, 88, 46);
      g.text("Kubernetes", 246, 18, 180, 17, "Bold", "#0B5743", "c", 1); g.text("runs the whole port", 246, 40, 180, 13, "SemiBold", INK, "c", 1);
      g.shape([[146, 206], [340, 206], [322, 250], [166, 250]], "#25324B"); [[164, 172, "#E5484D"], [206, 172, "#F6BE37"], [248, 172, "#12A594"], [290, 172, "#F2803A"], [185, 138, "#8A5CF0"], [227, 138, "#F2803A"], [269, 138, "#3B6FF5"]].forEach(([x, y, c]) => { g.box(x, y, 38, 32, c, 3); g.line([[x + 12, y + 6], [x + 12, y + 26]], "#FFFFFF", 2); g.line([[x + 26, y + 6], [x + 26, y + 26]], "#FFFFFF", 2); });
      g.icon("wheel", 246, 94, 58); g.text("3 copies of this, 2 of that, replace what sinks", 173, 280, 330, 13, "Bold", WHITE, "c", 1);
    },
    read: ["\"Docker or Kubernetes?\" sounds like a choice between two rivals. It's more like asking \"suitcase or airport?\" They do different jobs, and you often want both.",
      "# Docker packs one thing well", "Docker puts your app and all it needs into an image: code, libraries, settings. Run the image and you get a container. It behaves the same on your laptop and on the server, which ends most \"works on my machine\" talk.", "Docker works on one machine at a time. With three containers that is lovely. Docker Compose can start them together from one file.",
      "# Then you get 50 containers", "Now there are questions. Which machine has room? What if a machine dies at night? How do containers find each other? How do you swap versions with nobody noticing? Doing this by hand doesn't scale.",
      "# Kubernetes runs many", "Kubernetes looks after containers across a group of machines. You don't give it steps. You describe the end state: three copies of this app, reachable under this name.", "It then compares the wish with reality, over and over, and fixes the difference. A container crashes, it starts another. A machine disappears, its work moves. This loop is the heart of Kubernetes.",
      "# What it costs", "Kubernetes brings many new ideas: pods, services, ingress, volumes. Somebody has to learn them, upgrade the cluster and watch it. For one small app that is a lot of airport for one suitcase.",
      "# How to choose", "One server and a few containers: Docker with Compose is fine. A cloud service that runs containers for you is a good middle step. Many services, many machines and real uptime goals: Kubernetes earns its keep.", "One detail: Kubernetes no longer needs Docker itself to run containers. It still runs the images that Docker builds, because both follow the same open standard."],
    ask: ["Q: Are they competitors?", "No. Docker builds and runs containers on one host. Kubernetes schedules them across many.", "Q: What does Kubernetes add?", "Self-healing, scaling, service discovery, load balancing and rolling updates, all from a description of the state you want.", "Q: When is Kubernetes too much?", "With few services, a small team and no need to scale. Use Compose or a managed container service.", "Say this: Docker answers \"how do I package it?\", Kubernetes answers \"how do I keep 100 of them running?\""] },

  { id: "browser-url", t: "You type a URL. Then what?", p: 18, idea: "A name becomes a number, then a page.",
    lanes: [["Find the number: DNS", "blue", "search"], ["Connect and ask: TCP, HTTP", "amber", "phone"], ["Draw the page", "green", "pencil"]],
    draw: g => {
      g.box(0, 0, 346, 304, "#FFF1DC", 14); g.text("The life of 1 page, as a strip of film", 173, 18, 330, 15, "Bold", "#7A4700", "c", 1);
      const strip = (y, cells) => { g.box(6, y, 334, 122, "#25324B", 6); for (let i = 0; i < 16; i++) { g.box(14 + i * 20.4, y + 5, 10, 7, "#FFF1DC", 2); g.box(14 + i * 20.4, y + 110, 10, 7, "#FFF1DC", 2); } cells.forEach(([icon, t, c], i) => { const x = 14 + i * 108; g.box(x, y + 18, 102, 86, c, 4); g.icon(icon, x + 51, y + 48, 44); g.text(t, x + 51, y + 88, 100, 13, "Bold", INK, "c", 1); }); };
      strip(36, [["laptop", "1. Type it", "#D5E2FF"], ["book", "2. Find the IP", "#FFE5B0"], ["phone", "3. Connect", "#C9EDD8"]]);
      strip(172, [["letter", "4. Ask", "#FFD6DB"], ["parcel", "5. Get files", "#E9DDFF"], ["browser", "6. Draw it", "#D3F3E3"]]);
    },
    read: ["You type an address and press Enter. Less than a second later a page is there. A lot of machines helped, and this is a favorite interview question because you can go as deep as you like.",
      "# 1. Look at home first", "The browser checks whether it has the page or the address from an earlier visit. If so, it can skip ahead.",
      "# 2. Turn the name into a number", "Computers find each other by IP address, not by name. So a DNS lookup starts. A resolver asks the root servers, then the servers for .com, then the site's own name server, and gets the number. The answer is kept for next time.",
      "# 3. Connect", "The browser opens a TCP connection with three short messages: SYN, SYN-ACK, ACK. For https there is also a TLS handshake, so both sides agree on secret keys. The PDF leaves that step out, but nearly every site has it now. With HTTP/3, QUIC does both in one go.",
      "# 4. Ask", "Now the HTTP request goes out: GET this page, please. On the other end it often meets a load balancer, then an app server, then a database. A CDN near you may answer instead, which is faster.",
      "# 5. Receive", "The first reply is HTML. While reading it the browser finds links to CSS, scripts and pictures, and fetches those too, many at once.",
      "# 6. Draw", "HTML becomes a tree called the DOM. CSS becomes a second tree. Together they form the render tree. The browser works out where each box goes, which is layout, then paints it.", "Scripts can change the trees, so part of this happens again and again. That is why one heavy script can make a page feel stuck.",
      "# Where time goes", "Distance and round trips cost more than most people think. Each handshake needs trips back and forth. That is why caches, CDNs and newer HTTP versions matter so much."],
    ask: ["Q: What happens first, DNS or TCP?", "Caches, then DNS, then TCP and TLS, then HTTP. TCP needs an IP address, so DNS has to come first.", "Q: Is DNS always UDP?", "Mostly, on port 53. It falls back to TCP for large answers, and it can also run over HTTPS or TLS.", "Q: How would you make it faster?", "Fewer round trips, a CDN near the user, caching, smaller files, and no scripts that block drawing.", "Say this: offer the six steps first, then ask which one they want to go deep on."] },

  { id: "iac", t: "Servers built from a file", p: 20, idea: "Write the servers down. Let a tool build them.",
    lanes: [["Write what you want", "blue", "pencil"], ["A tool builds it", "green", "gear"], ["Git keeps the history", "amber", "book"]],
    draw: g => {
      g.box(0, 0, 346, 304, "#1F4F8F", 14); for (let x = 22; x < 346; x += 24) g.line([[x, 0], [x, 304]], "#8FB3DC", 0.4); for (let y = 22; y < 304; y += 24) g.line([[0, y], [346, y]], "#8FB3DC", 0.4);
      g.text("The plan", 80, 22, 140, 17, "Bold", WHITE, "c", 1); g.text("The real thing", 262, 22, 150, 17, "Bold", WHITE, "c", 1);
      g.frame(26, 54, 108, 66, "#BFE0FF", 4, 2, [6, 5]); g.text("2 servers", 80, 87, 104, 13, "Bold", WHITE, "c", 1); g.frame(26, 140, 108, 66, "#BFE0FF", 4, 2, [6, 5]); g.text("1 database", 80, 173, 104, 13, "Bold", WHITE, "c", 1);
      g.line([[80, 120], [80, 140]], "#BFE0FF", 2, [4, 4]);
      g.arrow(146, 130, 196, 130, "#F6BE37", 5); g.icon("gear", 171, 92, 42);
      g.box(206, 54, 114, 66, "#EAF1FF", 8); g.icon("server", 238, 87, 46); g.icon("server", 288, 87, 46); g.box(206, 140, 114, 66, "#EAF1FF", 8); g.icon("db", 263, 173, 48); g.line([[263, 120], [263, 140]], "#EAF1FF", 4);
      g.box(26, 232, 294, 52, "#FFF6E0", 8); g.text("Lost it all? Run the plan again.", 173, 258, 280, 15, "Bold", "#7A4700", "c", 1);
    },
    read: ["Picture a server set up by hand two years ago. It works. Nobody dares to touch it, because nobody remembers which buttons were pressed. People call that a snowflake: there is no second one like it.",
      "Infrastructure as code, or IaC, ends this. You write down what you want in files: two servers, one database, this network. A tool reads the files and builds it.",
      "# What changes", "Files can go in Git. So you see who changed the firewall, when and why, and you can go back. You can review a change before it happens. And you can build a test setup that really matches production, because both come from the same files.",
      "# The pieces on the map", "Containers come first. Docker packs an app so that it runs the same anywhere. An orchestrator such as Kubernetes then runs many containers.", "Provisioning tools make the things underneath: machines, networks, databases. Terraform and AWS CloudFormation are the known names.", "Configuration tools such as Ansible set up what is inside a machine: packages, users, settings. The two kinds overlap, but the question \"make it or set it up?\" helps.",
      "# Say what, not how", "Most of these tools are declarative. You don't write \"create a server\". You write \"there are two servers\". Run it twice and nothing happens the second time, since the wish is already true. That property is called idempotence, and it makes re-runs safe.",
      "# GitOps", "GitOps goes one step further. Git holds the truth, and a robot in the cluster keeps pulling reality towards it. To deploy, you merge.",
      "# Watch out for drift", "Someone fixes a thing by hand at 2 a.m. Now the file and the world disagree. That is drift. The cure is a rule: change the file, not the server. Also keep the state file safe, as it can hold secrets."],
    ask: ["Q: Terraform or Ansible?", "Terraform creates infrastructure. Ansible configures machines. Many teams use both, one after the other.", "Q: What does idempotent mean here?", "Running the same code again leaves the same result. You describe the end state, so nothing is made twice.", "Q: What is drift?", "Reality no longer matches the code, mostly after a manual fix. Detect it with a plan run, and stop hand edits.", "Say this: servers become cattle, not pets. If one is lost, you rebuild it from the file."] },

  { id: "open-ai-stack", t: "The open source AI stack", p: 24, idea: "Five layers, and a free choice for each.",
    lanes: [["Screen and backend", "blue", "browser"], ["Search in your data", "green", "db"], ["An open model", "amber", "brain"]],
    draw: g => {
      g.box(0, 0, 346, 304, "#FFE9D2", 14); g.text("An AI app, as a burger", 173, 18, 320, 15, "Bold", "#7A3A06", "c", 1);
      g.shape([[60, 84], [66, 58], [92, 42], [134, 34], [212, 34], [254, 42], [280, 58], [286, 84]], "#D98A3D"); [[110, 56], [150, 48], [190, 56], [232, 50]].forEach(([x, y]) => g.box(x, y, 8, 4, "#FFE9C4", 2));
      g.text("Frontend", 173, 76, 200, 13, "Bold", INK, "c", 1);
      g.box(50, 90, 246, 30, "#5DB75E", 12); g.text("Embeddings and RAG tools", 173, 105, 240, 13, "Bold", INK, "c", 1);
      g.box(56, 124, 234, 30, "#F6C945", 4); g.text("Backend and model access", 173, 139, 230, 13, "Bold", INK, "c", 1);
      g.box(50, 158, 246, 30, "#E98A8F", 12); g.text("Data and vector search", 173, 173, 240, 13, "Bold", INK, "c", 1);
      g.box(46, 192, 254, 38, "#7A4322", 14); g.text("The language model", 173, 211, 240, 15, "Bold", WHITE, "c", 1);
      g.box(60, 234, 226, 32, "#D98A3D", 14); g.box(60, 234, 226, 14, "#D98A3D", 0); g.text("Your own hardware", 173, 250, 220, 13, "Bold", INK, "c", 1);
      g.text("Swap any layer. The rest stays.", 173, 286, 320, 13, "Bold", "#7A3A06", "c", 1);
    },
    read: ["You can build a real AI app without paying for a closed model or a closed platform. For each layer there is an open tool that does the job. It helps to see the layers first and the names second, because the names change every few months.",
      "# Layer 1: the screen", "Streamlit is the quick way when you know Python and want a demo today. Next.js is for a real web app.",
      "# Layer 2: embeddings and RAG", "An embedding turns text into a list of numbers, so that texts with a similar meaning land close together. Nomic and Jina offer models for this, and LLMWare helps build search over your documents.",
      "# Layer 3: the backend", "Something must take a question, call the model and return the answer. FastAPI is a popular start. LangChain helps to chain steps, and Metaflow runs bigger workflows. Ollama and Hugging Face give you the models themselves; with Ollama one command gets a model running on your laptop.",
      "# Layer 4: data", "Your documents and their embeddings live here. If you already run Postgres, the pgvector add-on is often enough. Milvus and Weaviate are databases built for vectors, and FAISS is a library for fast search in memory.",
      "# Layer 5: the model", "Llama, Mistral, Qwen, Phi and Gemma are well-known families. Smaller ones run on a good laptop. Bigger ones want a serious graphics card.",
      "# Is it really free?", "The software is. The hardware and your time are not. Licenses differ too: some models are fully open, others only share the weights and add rules. Read the license before you sell something built on it.",
      "# When it makes sense", "Pick open tools when data must stay in your house, when you need to tune the model, or when volume makes paid calls expensive. For a first test, a paid API is often quicker. Build so that you can swap the model later."],
    ask: ["Q: Why run an open model yourself?", "Data stays in-house, you can fine-tune it, and cost per call falls at high volume. You pay with operations work and hardware.", "Q: Do you need a vector database?", "Not at first. pgvector in Postgres covers many apps. Move when size or speed forces you.", "Q: Open source or open weights?", "Open weights means that you can download and run the model. The training data and code are often not shared.", "Say this: I choose per layer, and keep the model behind one interface so that it can be replaced."] },
];
