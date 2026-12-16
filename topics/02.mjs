const INK = "#1E2A40", WHITE = "#FFFFFF";
export default [
  { id: "login-words", t: "6 ways to stay logged in", p: 36, idea: "Who remembers you: the server or your pocket?",
    lanes: [["Session: server remembers", "blue", "server"], ["Token: you carry proof", "amber", "ticket"], ["SSO: one login for all", "green", "key"]],
    draw: g => {
      g.box(0, 0, 346, 304, "#F7E7DA", 14); g.text("What is in your wallet?", 173, 20, 300, 17, "Bold", "#6B4526", "c", 1);
      const card = (x, y, w, c, t, what, ink = INK) => { g.box(x, y, w, 110, c, 10); g.text(t, x + 12, y + 17, w - 20, 15, "SemiBold", ink, "l", 1); g.text(what, x + 12, y + 38, w - 16, 13, "Medium", ink, "l", 1); };
      card(30, 42, 136, "#8FB3DC", "Session", "a cloak number"); card(180, 42, 136, "#DCA23A", "Token", "a signed pass"); card(20, 94, 146, "#B7A8D6", "JWT", "a readable pass"); card(180, 94, 146, "#8CBF9F", "OAuth 2.0", "key to 1 room");
      g.box(6, 146, 334, 150, "#6B4526", 16); g.box(170, 146, 6, 150, "#1F2A3A", 0); g.frame(14, 154, 148, 134, "#DCA23A", 10, 1.4, [5, 5]); g.frame(184, 154, 148, 134, "#DCA23A", 10, 1.4, [5, 5]);
      g.icon("key", 58, 190, 56); g.text("SSO", 122, 184, 60, 15, "SemiBold", WHITE, "c", 1); g.text("one key, many doors", 88, 246, 130, 13, "Medium", WHITE, "c", 2);
      g.icon("phone", 222, 194, 60); g.text("QR code", 286, 184, 72, 15, "SemiBold", WHITE, "c", 1); g.text("your phone vouches for you", 258, 246, 130, 13, "Medium", WHITE, "c", 2);
    },
    read: ["HTTP forgets you after every request. So each site needs a way to know that you are still you. The words for this get mixed up all the time. Here is a simple test: who keeps the memory?",
      "# The server keeps it: sessions", "You log in and the server writes down who you are. Your browser gets a cookie with a number, like a ticket from a cloakroom. The number means nothing by itself. The server looks it up each time.", "The good part: the server can end a session at once. The hard part: with many servers they all need to share that list.",
      "# You carry it: tokens", "With a token, the proof travels with you. The server checks it and needs no list. A JWT is the common format: a header, some facts about you and a signature. It's signed, not hidden, so anyone who holds it can read the facts.", "The hard part is the reverse of sessions: a token that is out there stays good until it ends. So keep its life short.",
      "# One login for many sites: SSO", "Single sign-on gives the job to one central service. You log in there once, and the other sites ask it about you.",
      "# A key for one room: OAuth 2.0", "A print shop wants your photos. You don't want to hand over your password. OAuth lets you give it a limited key: photos only, for a while. It's about permission. OpenID Connect adds the part that says who you are.",
      "# Let the phone vouch: QR codes", "The screen shows a random code. Your phone, already logged in, scans it and says \"that's me\". Be careful here: scan a code that a stranger sent and you log the stranger in.",
      "# They mix", "These aren't rivals. A company login can use SSO, built on OAuth and OpenID Connect, carrying JWTs, and end in a plain session cookie in your browser."],
    ask: ["Q: Session or token?", "Sessions are easy to end and need shared storage. Tokens need no lookup and are hard to take back.", "Q: How do you log out a JWT?", "Keep access tokens short, and cancel the refresh token. A deny list also works, but then you have state again.", "Q: Is OAuth a login protocol?", "No, it grants access. OpenID Connect adds identity on top.", "Say this: first ask who keeps the memory, then how fast we must be able to lock someone out."] },

  { id: "monorepo", t: "A repo with 200,000 files", p: 28, idea: "Only fetch the part that you work on.",
    lanes: [["One repo for all teams", "blue", "folder"], ["Git gets slow", "pink", "snail"], ["Fetch only your part", "green", "rocket"]],
    draw: g => {
      g.box(0, 0, 346, 304, "#E4F0FF", 14); g.text("TikTok's big repo, before and after Sparo", 173, 18, 336, 15, "Bold", "#1F459E", "c", 1);
      [["Clone", "40 min", 1, "2 min", 0.05], ["Checkout", "90 s", 1, "30 s", 0.333], ["Status", "7 s", 1, "1 s", 0.143], ["Commit", "15 s", 1, "11 s", 0.733]].forEach(([t, a, av, b, bv], i) => { const y = 36 + i * 54; g.text(t, 12, y + 24, 70, 13, "Bold", INK, "l", 1); g.box(82, y + 2, 190 * av, 20, "#8B98AD", 6); g.text(a, 280, y + 12, 62, 13, "SemiBold", INK, "l", 1); g.box(82, y + 26, Math.max(8, 190 * bv), 20, "#12A594", 6); g.text(b, 280, y + 36, 62, 13, "Bold", "#0B5743", "l", 1); });
      g.box(0, 254, 346, 50, "#C9E0FF", 14); g.icon("snail", 40, 278, 38); g.text("grey: plain Git, green: Sparo", 173, 279, 200, 13, "SemiBold", INK, "c", 1); g.icon("rocket", 306, 278, 36);
    },
    read: ["A monorepo puts many projects in one repository. Web app, shared buttons, tools: all side by side. Some of the biggest companies work this way.",
      "# Why anyone does it", "Sharing is easy, because the shared code is right there. One change can update a button and every page that uses it, in a single commit. Everybody uses the same versions. And you can search the whole code base at once.",
      "# Then it grows", "Git was made for repos where you want everything. A clone brings the full history. Status looks at every file to see what changed. With a few thousand files you don't notice.",
      "TikTok's TypeScript monorepo reached 200,000 files. A clone took 40 minutes. Status took 7 seconds, and people run status all day long.",
      "# The fix: fetch less", "TikTok built a tool named Sparo. It wraps features that Git already has and makes them easy to use.", "Sparse checkout puts only the folders that you need on your disk. Partial clone skips old file contents until you ask for them. You say which project you work on, and Sparo works out which folders that project needs.",
      "# What it brought", "Clones went from 40 minutes to 2. Checkout went from 90 seconds to 30, and status from 7 seconds to 1. Commits barely moved, from 15 to 11, so this is no magic: what gained most was the work that had touched files nobody needed.",
      "# One repo or many?", "Many small repos keep teams apart and simple. The price comes later, when a shared library changes and twenty repos must follow.", "A monorepo moves that pain into tools. You need a build that only tests what changed, clear owners for each folder, and some care for Git speed. Small company: either works. Pick one and be consistent."],
    ask: ["Q: What are the gains of a monorepo?", "Easy sharing, one commit across projects, one set of versions, and one place to search.", "Q: What breaks first as it grows?", "Git operations and build times. Both need tools that look only at what changed.", "Q: How does sparse checkout help?", "Only chosen folders land on disk, so status and checkout have far fewer files to look at.", "Say this: a monorepo trades problems between repos for problems with tools."] },

  { id: "web-app-parts", t: "10 parts of a web app", p: 34, idea: "Like a restaurant: each part has one job.",
    lanes: [["The door: CDN, balancer", "blue", "split"], ["The kitchen: app and data", "amber", "cook"], ["The alarm: monitoring", "pink", "bell"]],
    draw: g => {
      g.box(0, 0, 346, 304, "#FFF1DC", 14); g.box(0, 0, 346, 40, "#C7303B", 14); g.box(0, 22, 346, 18, "#C7303B", 0); for (let i = 0; i < 9; i++) g.dot(19 + i * 38.5, 42, 19, i % 2 ? "#FFFFFF" : "#C7303B"); g.text("The web app restaurant", 173, 14, 300, 15, "Bold", WHITE, "c", 1);
      const room = (x, y, w, h, c, t, deep) => { g.box(x, y, w, h, c, 10); g.text(t, x + w / 2, y + 13, w - 8, 13, "Bold", deep, "c", 1); };
      const thing = (icon, t, x, y, w = 76) => { g.icon(icon, x, y, 34); g.text(t, x, y + 27, w, 12, "SemiBold", INK, "c", 1); };
      room(6, 66, 164, 94, "#D5E2FF", "Front door", "#1F459E"); thing("globe", "CDN", 46, 106); thing("split", "Balancer", 126, 106);
      room(176, 66, 164, 94, "#FFE0B8", "Kitchen", "#7A4700"); thing("cook", "App", 216, 106); thing("queue", "Jobs", 298, 106);
      room(6, 166, 226, 94, "#D3F3E3", "Pantry", "#0E5C3C"); thing("db", "Database", 44, 206); thing("bolt", "Cache", 119, 206); thing("search", "Search", 194, 206);
      room(238, 166, 102, 94, "#FFD6DB", "Alarm", "#96253A"); thing("bell", "Monitoring", 289, 206, 90);
      g.icon("truck", 30, 282, 32); g.text("CI/CD brings new recipes every day", 54, 283, 280, 13, "Bold", "#7A4700", "l", 1);
    },
    read: ["A real web app is more than code and a database. Ten parts show up again and again. Think of a restaurant and they fall into place.",
      "# Getting in the door", "A guest types your name, and DNS finds the address. A CDN hands out pictures and files from a spot near the guest, like a snack bar on the corner. A load balancer or reverse proxy, such as Nginx or HAProxy, stands at the door and picks a free table.",
      "# The kitchen", "The web app takes the order and talks to backend services through APIs. Each service cooks one kind of dish.", "Slow work goes on a queue. Job workers pick it up later: send the mail, resize the picture, write the report. The guest doesn't have to stand and wait.",
      "# The pantry", "The database is where the truth lives. A cache keeps popular things within reach. A search service, such as Elasticsearch, finds words in text much better than a plain database does.",
      "# The smoke alarm", "Monitoring shows what is going on: errors, speed, load. Sentry, Grafana and Prometheus are common names. Alerting wakes a person when it matters. If the first report comes from a customer, the alarm has failed.",
      "# New recipes", "A CI/CD pipeline tests each change and brings it to the servers. Without it, every release is a small adventure.",
      "# Don't build all ten on day one", "Start with an app, a database, backups and simple monitoring. Add a cache when reads hurt. Add a queue when requests take too long. Add search when people can't find things. Every part that you add is one more part that can break."],
    ask: ["Q: What do you add first when it gets slow?", "Measure first. Often it is a missing index or a cache. Then take slow work out of the request with a queue.", "Q: CDN or cache, what's the difference?", "A CDN keeps files near the user. A cache such as Redis keeps data near the app.", "Q: Why a job queue?", "The user gets an answer at once, peaks are smoothed out, and failed work can be tried again.", "Say this: draw the path of one request, then name what breaks at each step."] },

  { id: "deepseek-r1", t: "DeepSeek R1 on one page", p: 38, idea: "A huge model that wakes only a small part.",
    lanes: [["671 billion parameters", "blue", "brain"], ["37 billion awake", "amber", "bolt"], ["Learns by trial and score", "green", "seal"]],
    draw: g => {
      g.box(0, 0, 346, 304, "#1F2A3A", 14); g.dot(304, 36, 18, "#F6E7B4"); g.dot(296, 31, 16, "#1F2A3A"); [[22, 24], [64, 44], [112, 20], [236, 26], [334, 78]].forEach(([x, y]) => g.dot(x, y, 1.8, "#BFD3FF"));
      g.text("671 billion parameters", 150, 46, 240, 15, "Bold", WHITE, "c", 1);
      g.box(40, 66, 266, 168, "#2A5298", 6); for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) { const on = (r === 1 && c === 6) || (r === 2 && c === 2); g.box(50 + c * 28, 76 + r * 39, 20, 28, on ? "#F6BE37" : "#1F2A3A", 3); }
      g.box(0, 234, 346, 70, "#1F2A3A", 14); g.box(0, 234, 346, 16, "#1F2A3A", 0);
      g.text("Only 37 billion work on each word", 173, 256, 320, 15, "Bold", "#F6D37A", "c", 1); g.text("2 of 36 windows are lit: about 1 in 18", 173, 281, 320, 13, "SemiBold", "#DCE7FF", "c", 1);
    },
    read: ["In January 2025 a Chinese lab released DeepSeek R1, and its app went to the top of the download charts. The surprise wasn't only that it reasoned well. It was the price that people quoted: about 6 million dollars for the final training run.",
      "# A city that sleeps", "The model has 671 billion parameters, but only about 37 billion work on any one token. This is called mixture of experts. Think of a city at night where only a few windows are lit. A small router decides which experts to wake.", "You get the knowledge of a big model at the running cost of a much smaller one. All of it must still fit in memory, though.",
      "# Learning by trying", "Many models learn by copying examples that people wrote. R1 leans on reinforcement learning. The method is called GRPO, for group relative policy optimization.", "The model writes several answers to one question. Each gets a score. Answers that beat the average of the group are made more likely, weaker ones less likely. With maths and code, a program can check the result, so no human has to grade it.",
      "# The facts, with care", "The PDF gives these numbers: 14.8 trillion tokens of training text, about 2,000 Nvidia GPUs, an MIT license, and 85 to 90 percent more cost-effective than rivals.", "Treat the money figure with care. It covers one final run of the base model. It leaves out staff, failed tries and earlier research. The comparison with GPT-4 rests on outside estimates.",
      "# Why it mattered", "It showed that clever training can save a lot of hardware, and that strong reasoning models can be open for others to run. Smaller versions, taught by the big one, even run on a good home computer.", "Models move fast. Newer ones have come since, so take this as history and as a lesson in design, not as a ranking of today."],
    ask: ["Q: What is mixture of experts?", "Many sub-networks, of which a router wakes a few for each token. High capacity, lower compute.", "Q: What does GRPO change?", "It compares a group of answers with each other, so it needs no separate critic model.", "Q: Where is MoE harder?", "Memory, since all experts must be loaded, and training, since the router has to spread the work.", "Say this: total parameters set the memory, active parameters set the compute."] },

  { id: "ai-agent", t: "What is an AI agent?", p: 42, idea: "A model with tools, memory and a goal.",
    lanes: [["Sees what is going on", "blue", "eye"], ["Thinks and remembers", "pink", "brain"], ["Acts with tools", "amber", "gear"]],
    draw: g => {
      g.box(0, 0, 346, 304, "#E8F6E4", 14); g.text("Build your own agent", 173, 18, 300, 17, "Bold", "#27500A", "c", 1);
      g.box(123, 56, 100, 76, "#8A5CF0", 18); g.box(168, 38, 10, 20, "#8B98AD", 2); g.dot(173, 38, 8, "#F2803A"); g.box(135, 74, 76, 30, "#25324B", 14); g.dot(155, 89, 7, "#F6BE37"); g.dot(191, 89, 7, "#F6BE37"); g.box(155, 114, 36, 5, WHITE, 2);
      g.box(113, 138, 120, 100, "#A98AF5", 16); g.box(134, 154, 78, 50, "#F3EDFF", 8); g.icon("book", 173, 178, 40); g.box(78, 150, 32, 18, "#8B98AD", 8); g.box(236, 150, 32, 18, "#8B98AD", 8); g.box(134, 240, 28, 26, "#25324B", 4); g.box(184, 240, 28, 26, "#25324B", 4);
      g.icon("search", 62, 158, 42); g.icon("term", 286, 158, 46);
      const tag = (t, what, x, y, c) => { g.text(t, x, y, 104, 15, "Bold", c, "c", 1); g.text(what, x, y + 24, 104, 13, "Medium", INK, "c", 2); };
      tag("Eyes", "read the world", 58, 62, "#1F459E"); tag("Brain", "an LLM plans", 290, 62, "#47248F"); tag("Hands", "search the web", 56, 200, "#7A4700"); tag("More hands", "run code, call APIs", 288, 200, "#7A4700"); g.text("Memory in its chest, a human at the off switch", 173, 285, 330, 13, "Bold", "#27500A", "c", 1);
    },
    read: ["A chatbot answers. An agent does. You ask a chatbot how to book a train. You ask an agent to book it, and it looks up times, compares prices and fills in the form.",
      "# The four parts", "It perceives: it reads your request, a web page, a file or the reply of an API.", "It thinks: a language model splits the goal into steps and picks the next one.", "It remembers: short-term notes on the task at hand, and sometimes long-term facts such as your seat preference.", "It acts: it calls tools. Search, a code runner, your calendar.",
      "# The loop", "Then it starts again. Look, think, act, look at the result. The loop ends when the goal is met, or when a limit says stop. This loop is the real difference from a single question and answer.",
      "# Old and new kinds", "Textbooks list simple reflex agents, which just follow rules, then model-based, goal-based, utility-based and learning agents. A thermostat is a reflex agent. Today's LLM agents mostly chase a goal.",
      "# One, many, or with you", "A single agent is easiest to build and to debug. Several agents can split a job: one researches, one writes, one checks. They also multiply cost and confusion. In the third setup a person stays in the loop and approves the steps that matter.",
      "# Where it goes wrong", "Small errors add up. If each step is right 95 times in 100, a job of 20 steps works out only about 36 times in 100. A web page can also hide text that tries to give your agent orders.", "So give it few tools, low rights and a step limit, log what it does, and ask a human before money moves or data goes away."],
    ask: ["Q: Agent or workflow?", "In a workflow the code fixes the steps. In an agent the model picks them. Use a workflow if you know the steps.", "Q: How do you keep an agent safe?", "Least rights, a limit on steps and money, approval for risky acts, and logs.", "Q: Why do long tasks fail?", "Errors multiply. Check results between steps and keep tasks short.", "Say this: an agent is a model in a loop with tools, and the loop is where both the power and the risk sit."] },

  { id: "git-github", t: "Git or GitHub?", p: 44, idea: "One is the tool, the other a place to meet.",
    lanes: [["Git: on your machine", "amber", "laptop"], ["GitHub: in the cloud", "blue", "cloud"], ["Push and pull between", "green", "truck"]],
    draw: g => {
      g.box(0, 0, 346, 304, "#FFF3D6", 14); g.box(0, 0, 346, 120, "#CFE4FF", 14); g.box(0, 100, 346, 30, "#CFE4FF", 0);
      g.shape([[70, 76], [78, 50], [106, 36], [134, 44], [160, 22], [200, 22], [222, 42], [252, 38], [274, 56], [278, 82], [262, 98], [86, 98]], WHITE); g.text("GitHub", 174, 54, 160, 17, "Bold", "#1F459E", "c", 1); g.text("a place: reviews, issues, team", 174, 80, 196, 13, "SemiBold", INK, "c", 1);
      g.arrow(128, 176, 128, 108, "#12A594", 5); g.text("push", 92, 144, 56, 15, "Bold", "#0B5743", "c", 1); g.arrow(218, 108, 218, 176, "#F2803A", 5); g.text("pull", 254, 144, 56, 15, "Bold", "#8C3B0A", "c", 1);
      g.box(50, 184, 246, 88, "#25324B", 10); g.box(60, 193, 226, 70, "#FFE7BD", 5); g.shape([[34, 284], [312, 284], [296, 272], [50, 272]], "#8B98AD");
      g.text("Git", 100, 212, 70, 17, "Bold", "#7A4700", "c", 1); g.text("on your machine", 112, 242, 92, 13, "SemiBold", INK, "c", 2);
      g.line([[166, 240], [272, 240]], "#F2803A", 4); g.line([[190, 240], [206, 214], [238, 214], [254, 240]], "#12A594", 4); [[166, 240], [190, 240], [222, 240], [254, 240], [272, 240]].forEach(([x, y]) => g.dot(x, y, 6, "#F2803A")); [[206, 214], [238, 214]].forEach(([x, y]) => g.dot(x, y, 6, "#12A594"));
    },
    read: ["People say \"put it on Git\" and mean GitHub. The names are close, but one is a tool and the other is a place.",
      "# Git is the tool", "Git runs on your own computer. It records snapshots of your files, called commits. You can go back to any of them, try an idea on a branch and merge it later.", "It needs no internet and no account. Every copy of the repository holds the whole history, so every clone is also a kind of backup. It's free, open source, and was first written by Linus Torvalds in 2005 for work on the Linux kernel.",
      "# GitHub is the place", "GitHub is a website, owned by Microsoft, that stores Git repositories online. What it adds is the work between people: pull requests, code review, issues, automatic tests and a marketplace of add-ons.", "The PDF calls it pay-for-use. These days the basic plan is free, also for private repositories. You pay for larger teams and extra features.",
      "# Push, pull, meet", "You commit on your laptop. You push to send commits up. Your colleague pulls to bring them down. Git does the moving. GitHub is the meeting point.",
      "# Can you have one without the other?", "Git works fine alone, or with other hosts such as GitLab and Bitbucket, or with a server in your own cellar. GitHub without Git makes little sense, since Git repositories are what it stores. You can edit a file on the website, but behind the curtain that is a Git commit too.",
      "# Two habits worth having", "Commit small and often, with a message that says why. And never commit a password. Deleting it in the next commit doesn't help, because the history remembers. Change the password instead."],
    ask: ["Q: What's the difference in one line?", "Git tracks versions on your machine. GitHub hosts Git repositories and adds teamwork.", "Q: What is a pull request?", "A feature of the host, not of Git: a request to merge a branch, with room for review and tests.", "Q: You pushed a secret. Now what?", "Cancel and replace the secret first. Cleaning the history comes second, since others may have a copy.", "Say this: Git is distributed, so every clone has the full history, and GitHub is one convenient copy."] },
];
