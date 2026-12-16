// System design blogs with a drawing each, a long read and an interview view. The first stand here, the others come from the repo.
// Topics and page numbers come from the person's PDF; words and drawings are new.
const M = Modifier, { Normal, Medium, SemiBold, Bold } = FontWeight;
const LIST = [["caches","How caches go wrong","c16df7"],["https","How HTTPS works","ef3002"],["rag","What is RAG?","e5ba4d"]];
const STARTERS = {
  "caches.c16df7": {"t":"How caches go wrong","p":246,"idea":"Plan for the day the cache can't answer","lanes":[["Many keys expire together","blue","clock"],["The key doesn't exist","amber","ghost"],["The cache is down","pink","broken"]],"draw":[["box",0,0,169,148,"#E5ECF3",14],["text","All expire at once",84,17,156,13,"Medium","#2A5298","c",1],["box",10,115,149,25,"#FFFDF7",12],["text","Random expiry",84,127.5,140,13,"Medium","#1F2A3A","c",1],["line",[[40,52],[112,72]],"#A83426",2,[5,5]],["icon","clock",26,52,30],["line",[[70,72],[112,72]],"#A83426",2,[5,5]],["icon","clock",56,72,30],["line",[[40,92],[112,72]],"#A83426",2,[5,5]],["icon","clock",26,92,30],["icon","db",134,72,48],["box",177,0,169,148,"#E5ECF3",14],["text","The key isn't there",261,17,156,13,"Medium","#5E4389","c",1],["box",187,115,149,25,"#FFFDF7",12],["text","Cache the miss",261,127.5,140,13,"Medium","#1F2A3A","c",1],["icon","ghost",226,70,60],["text","?",264,56,30,28,"Bold","#5E4389","c",1],["icon","db",310,72,48],["box",0,156,169,148,"#EFD6C5",14],["text","One key is too hot",84,173,156,13,"Medium","#6B4526","c",1],["box",10,271,149,25,"#FFFDF7",12],["text","Refresh it early",84,283.5,140,13,"Medium","#1F2A3A","c",1],["icon","flame",84,212,44],["icon","key",84,246,44],["arrow",18,206,44,214.4,"#A83426",2],["arrow",14,230,40,230,"#A83426",2],["arrow",22,252,48,244.3,"#A83426",2],["arrow",150,206,124,214.4,"#A83426",2],["arrow",155,230,129,230,"#A83426",2],["arrow",146,252,120,244.3,"#A83426",2],["box",177,156,169,148,"#F7E7DA",14],["text","The cache is down",261,173,156,13,"Medium","#A83426","c",1],["box",187,271,149,25,"#FFFDF7",12],["text","Circuit breaker",261,283.5,140,13,"Medium","#1F2A3A","c",1],["icon","broken",222,229,56],["arrow",256,229,280,229,"#A83426",3],["icon","db",310,229,48]],"read":[["A cache sits in front of the database and answers the easy questions.","Most reads never reach the database, so people size the database for the few that do.","That is the trap: when the cache stops helping, the full load arrives at once."],["There are four classic ways for this to happen.","The drawing shows all four, each with its usual fix."],"1. Many keys expire together",["Say you fill the cache at midnight and give every key one hour.","At one o'clock they all vanish together.","Every request misses, and all of them go to the database.","This is the thundering herd."],["The simple fix is jitter: add a random few minutes to each expiry, so that keys leave one by one.","If the database is already struggling, let only the most important requests through until the cache is warm again."],"2. The key doesn't exist",["Someone asks for user 999999999, who was never there.","The cache misses, the database finds nothing, and so nothing is cached.","The next request does the same work again.","A bot that invents ids can keep the database busy like this.","It is called cache penetration."],["One fix is to cache the empty answer for a short time.","Another is a Bloom filter, a small structure that can say \"definitely not here\" or \"maybe here\".","If it says no, you skip the database."],"3. One hot key expires",["This is the herd again, but for one key: the home page, or a product on sale.","Thousands of requests miss in the same moment, and each one tries to rebuild the same value.","It is called cache breakdown."],["You can give hot keys no expiry and refresh them in the background.","Or let one request rebuild the value while the others wait a moment, or get the old value."],"4. The cache is down",["If the whole cache fails, all reads go to the database, and it may fail too.","Then one outage has become two."],["Run the cache as a cluster, so that one lost node is not the end.","Add a circuit breaker, so that the app stops calling a system that can't answer and fails fast or shows a simpler page."],"What ties them together",["In all four cases the cache hid how much the database could really take.","Know that number.","Test what happens with a cold cache before a real outage does the test for you."]],"ask":["Say it in 20 seconds",["A cache fails in four ways: many keys expire together, keys don't exist, one hot key expires, or the cache itself goes down.","Each one sends a flood to the database.","The fixes are jitter, caching empty answers or a Bloom filter, guarding hot keys, and a cluster with a circuit breaker."],"Trade-offs",["Jitter makes the age of data less predictable."],["Cached empty answers can hide a record that was just created, so keep their expiry short."],["Hot keys with no expiry go stale unless something refreshes them."],"Likely questions",["How would you stop 10,000 requests from rebuilding one key?","Use a short lock for that key, or serve the old value while one request refreshes it."],["What if the Bloom filter is wrong?","It can only give a false maybe.","You do one extra lookup."],["How do you know the database can survive a cold cache?","Load test with the cache empty, and limit the traffic to what it can take."]]},
  "https.ef3002": {"t":"How HTTPS works","p":256,"idea":"Slow keys to agree, fast keys to talk","lanes":[["Connect","blue","laptop"],["Prove and agree","amber","key"],["Talk in private","green","lock"]],"draw":[["box",0,0,346,118,"#F7E7DA",14],["text","HTTP is a postcard",12,16,220,15,"Bold","#A83426","l",1],["icon","laptop",38,66,52],["icon","server",308,66,46],["line",[[68,62],[280,62]],"#E08E76",2,[4,6]],["box",118,40,110,44,"#FFFDF7",5],["frame",118,40,110,44,"#E08E76",5,1.5],["text","Meet me at 6",173,62,100,13,"Medium","#1F2A3A","c",1],["icon","spy",138,100,30],["text","reads it all",206,102,100,13,"Normal","#A83426","c",1],["box",0,126,346,178,"#D3E1D1",14],["text","HTTPS is a sealed tunnel",12,142,260,15,"Medium","#256B56","l",1],["icon","laptop",38,196,52],["icon","server",308,196,46],["box",70,176,206,40,"#256B56",20],["box",78,183,190,26,"#256B56",13],["text","x9$  k2#  7f!  q0&",173,196,170,13,"Medium","#FFFDF7","c",1],["icon","lock",244,166,34],["line",[[58,250],[288,250]],"#256B56",3],["dot",58,250,12,"#256B56"],["text","1",58,250,22,13,"Medium","#FFFDF7","c",1],["text","Say hello",58,278,104,13,"Medium","#256B56","c",1],["dot",173,250,12,"#256B56"],["text","2",173,250,22,13,"Medium","#FFFDF7","c",1],["text","Show ID",173,278,104,13,"Medium","#256B56","c",1],["dot",288,250,12,"#256B56"],["text","3",288,250,22,13,"Medium","#FFFDF7","c",1],["text","Agree a key",288,278,104,13,"Medium","#256B56","c",1]],"read":[["Plain HTTP is a postcard: anyone who carries it can read it or change it.","HTTPS puts the same message into a sealed envelope, and first checks who you are writing to.","The sealing is done by TLS, a layer between HTTP and TCP."],"1. Connect",["The browser and the server open a normal TCP connection with three short messages: can we talk, yes we can, good.","Nothing is encrypted yet."],"2. Say hello and show a certificate",["The browser sends a hello with the TLS versions and ciphers that it knows.","The server picks from that list and sends back its certificate."],["The certificate holds the site's name and its public key, and it is signed by a certificate authority.","Your device already trusts a list of these authorities.","The browser checks the signature, the name and the dates.","If one is wrong, you see the warning page."],"3. Agree on a session key",["Now both sides need a shared secret, with strangers listening.","In the older way, which the PDF describes, the browser makes a secret and encrypts it with the server's public key.","Only the server's private key can open it."],["TLS 1.3 dropped that way.","Both sides now mix their own private number with the other's public one and reach the same secret, which never travels.","This is a Diffie-Hellman exchange."],["It brings forward secrecy: if somebody steals the server's private key next year, they still can't read the traffic that they recorded today."],"4. Talk with fast keys",["Public-key math is slow.","So it is used only to agree on the key.","After that, both sides switch to symmetric encryption, where one shared key locks and unlocks.","Modern processors do this so fast that you hardly notice it."],["Each message also carries a tag that shows whether it was changed on the way.","So HTTPS gives you three things: privacy, proof that nothing was altered, and proof of who is on the other end."],"What it doesn't do",["The lock in the browser says that the connection is private and that the name matches.","It does not say that the site is honest.","A fake shop can have a valid certificate for its own fake name."],"What it costs",["The handshake adds round trips before the first byte.","TLS 1.3 needs one, the older 1.2 needs two.","Kept-open connections and session resumption avoid paying that price again."]],"ask":["Say it in 20 seconds",["The client opens a TCP connection, checks the server's certificate against an authority that it trusts, and both sides agree on a session key.","From then on they use fast symmetric encryption with that key."],"Trade-offs",["The handshake costs round trips, so reuse connections and use TLS 1.3."],["Ending TLS at the load balancer is simple, but then the inner network is open unless you encrypt that too."],"Likely questions",["Why not use public-key encryption for everything?","It is far slower, so it only protects the key agreement."],["What is forward secrecy?","Each session has its own short-lived key, so a stolen private key doesn't open old traffic."],["What happens when a certificate expires?","Clients refuse to connect.","Renew it by machine, and alert well before the date."]]},
  "rag.e5ba4d": {"t":"What is RAG?","p":102,"idea":"Look it up first, then let the model write","lanes":[["Ask","blue","user"],["Find the page","amber","book"],["Answer from it","green","robot"]],"draw":[["box",0,0,346,304,"#F6EEDD",14],["box",0,196,346,108,"#DCA23A",14],["box",0,190,346,30,"#DCA23A",0],["box",12,12,132,176,"#6B4526",6],["box",18,18,120,48,"#6B4526",2],["box",18,76,120,48,"#6B4526",2],["box",18,134,120,48,"#6B4526",2],["box",21,32,12,34,"#8FB3DC",1.5],["box",35.5,25,12,41,"#A83426",1.5],["box",50,27,12,39,"#256B56",1.5],["box",64.5,29,12,37,"#E08E76",1.5],["box",79,31,12,35,"#5E4389",1.5],["box",93.5,24,12,42,"#1F2A3A",1.5],["box",108,26,12,40,"#8FB3DC",1.5],["box",122.5,28,12,38,"#256B56",1.5],["box",21,85,12,39,"#E08E76",1.5],["box",35.5,87,12,37,"#5E4389",1.5],["box",50,89,12,35,"#1F2A3A",1.5],["box",64.5,82,12,42,"#8FB3DC",1.5],["box",79,84,12,40,"#256B56",1.5],["box",108,88,12,36,"#A83426",1.5],["box",122.5,90,12,34,"#256B56",1.5],["box",21,147,12,35,"#8FB3DC",1.5],["box",35.5,140,12,42,"#256B56",1.5],["box",50,142,12,40,"#8FB3DC",1.5],["box",64.5,144,12,38,"#A83426",1.5],["box",79,146,12,36,"#256B56",1.5],["box",93.5,148,12,34,"#E08E76",1.5],["box",108,141,12,41,"#5E4389",1.5],["box",122.5,143,12,39,"#1F2A3A",1.5],["box",93,82,13,42,"#DCA23A",1.5],["line",[[150,104],[172,104]],"#6B4526",3,[6,6]],["arrow",172,104,206,172,"#6B4526",3,[6,6]],["icon","robot",254,130,92],["icon","book",254,194,80],["box",160,12,176,46,"#FFFDF7",12],["shape",[[236,56],[262,56],[252,72]],"#FFFDF7"],["text","24 days, says page 12",248,35,160,13,"Bold","#1F2A3A","c",2],["icon","user",36,262,54],["box",70,238,150,46,"#FFFDF7",12],["shape",[[72,254],[72,272],[60,266]],"#FFFDF7"],["text","How many days off?",145,261,138,13,"Medium","#1F2A3A","c",2],["text","Look it up, then answer",284,261,112,13,"Medium","#1F2A3A","c",2]],"read":[["A language model knows what was in its training data, up to some date.","It has never seen your company's wiki.","Ask about it, and the model may guess, and the guess sounds just as sure as a fact."],["RAG stands for retrieval-augmented generation.","The idea is an open-book exam: find the right pages first, hand them to the model with the question, and ask it to answer from them.","The model itself is not retrained."],"Before the first question",["Your documents are cut into chunks, often a few hundred words each.","An embedding model turns each chunk into a list of numbers, a vector, so that texts with a similar meaning get similar vectors.","They go into an index that can find near neighbors fast."],"1. Turn the question into a vector",["The user's question goes through the same embedding model.","Now question and documents live in the same space and can be compared."],"2. Search",["The system fetches the chunks that lie closest to the question.","Good systems also run a keyword search, as vectors are weak on names, codes and error numbers.","A second model can then sort the results again by how well they fit."],"3. Add what you found",["The best chunks are put into the prompt, along with the question and a rule such as: answer only from these sources, and say so if they don't hold the answer."],"4. Let the model write",["The model reads it all and writes the answer, ideally with links to the sources, so that a person can check."],"Where it goes wrong",["Most bad answers start in the search, not in the model.","If the right chunk was not fetched, the model can't use it."],["And access rights count: the search must return only what this user is allowed to see.","Checking that after the model has read it is too late."],"RAG or fine-tuning?",["Use RAG for facts that change or that need a source.","Use fine-tuning to teach a style, a format or a narrow skill.","Many teams use both."],["Start simple: a small set of real questions with known answers, and a count of how often the right chunk is among the results.","Improve that number first."]],"ask":["Say it in 20 seconds",["RAG fetches relevant text at question time and gives it to the model as context.","The model answers from that text, so you get fresh facts and sources without training it again."],"Trade-offs",["More chunks find more facts, but cost more tokens and add noise."],["A reranker improves the order and adds delay."],["RAG lowers the number of made-up answers.","It does not end them."],"Likely questions",["How do you measure it?","Test search and answer apart: was the right chunk found, and does the answer stick to it?"],["How do you keep it fresh?","Index again when a document changes, and delete chunks when it is deleted."],["Why add keyword search?","Vectors miss exact terms such as part numbers."]]}
};
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });
const today = now => { const d = new Date(now); return dayAt(d.getFullYear(), d.getMonth() + 1, d.getDate()); };

// ICONS, flat and drawn here, in a field of 48 x 48. B, T, O, P, Y, R, G, D: the colors.
const B = "#8FB3DC", T = "#256B56", O = "#E08E76", P = "#5E4389", Y = "#DCA23A", R = "#A83426", G = "#8A94A3", D = "#1F2A3A", W1 = "#FFFDF7", L = "#FFFDF7";
const box = (d, x, y, w, h, color, r = 3) => d.drawRoundRect({ color, topLeft: Offset(x, y), size: Size(w, h), cornerRadius: CornerRadius(r) });
const dot = (d, x, y, radius, color) => d.drawCircle({ color, radius, center: Offset(x, y) });
const fill = (d, path, color) => d.drawPath({ path: Path(path), color });
const pen = (d, path, color, width = 3) => d.drawPath({ path: Path(path), color, style: Stroke({ width, cap: StrokeCap.Round }) });
const rack = (d, a, b) => [5, 18, 31].forEach((y, i) => { box(d, 6, y, 36, 11, a, 3); dot(d, 13, y + 5.5, 2, W1); box(d, 24, y + 4, 12, 3, b, 1.5); });
const house = (d, roof) => { box(d, 9, 21, 30, 24, W1, 2); fill(d, "M24 4L46 23L2 23Z", roof); box(d, 20, 31, 9, 14, D, 1.5); box(d, 12.5, 27, 5, 6, Y, 1); box(d, 31, 27, 5, 6, Y, 1); };
const ICONS = {
  server: d => rack(d, B, L),
  broken: d => { rack(d, G, "#CFDCE9"); fill(d, "M33 22L46 45L20 45Z", R); box(d, 31.5, 30, 3, 8, W1, 1.5); dot(d, 33, 41.5, 1.7, W1); },
  db: d => { box(d, 8, 10, 32, 30, P, 2); d.drawOval({ color: P, topLeft: Offset(8, 33), size: Size(32, 12) }); pen(d, "M9 20Q24 29 39 20", "#B7A8D6"); pen(d, "M9 30Q24 39 39 30", "#B7A8D6"); d.drawOval({ color: "#B7A8D6", topLeft: Offset(8, 4), size: Size(32, 12) }); },
  browser: d => { box(d, 3, 7, 42, 34, W1, 4); box(d, 3, 7, 42, 10, B, 4); box(d, 3, 13, 42, 4, B, 0); [9, 15, 21].forEach((x, i) => dot(d, x, 12, 2, [R, Y, W1][i])); box(d, 9, 22, 14, 13, T, 2); box(d, 27, 22, 12, 3, B, 1.5); box(d, 27, 28, 12, 3, B, 1.5); },
  phone: d => { box(d, 12, 3, 24, 42, D, 5); box(d, 15, 8, 18, 29, L, 2); box(d, 18, 12, 12, 8, O, 2); box(d, 18, 24, 12, 3, B, 1.5); box(d, 18, 30, 8, 3, B, 1.5); dot(d, 24, 41, 1.8, W1); },
  user: d => { fill(d, "M6 44C6 32 14 27 24 27C34 27 42 32 42 44Z", B); dot(d, 24, 15, 10, "#E08E76"); fill(d, "M14 15C13 7 18 4 24 4C30 4 35 7 34 15C30 10 20 10 14 15Z", D); },
  clock: d => { dot(d, 24, 25, 19, O); dot(d, 24, 25, 14.5, W1); pen(d, "M24 16L24 25L31 29", D); box(d, 20, 2, 8, 5, O, 2); },
  search: d => { pen(d, "M31 31L42 42", D, 7); dot(d, 20, 20, 16, B); dot(d, 20, 20, 11, L); pen(d, "M14 19Q15 13 21 13", W1); },
  bolt: d => { dot(d, 24, 24, 20, Y); fill(d, "M27 7L13 27L22 27L20 41L35 20L26 20Z", D); },
  key: d => { pen(d, "M22 24L43 24L43 32M35 24L35 30", Y, 5); dot(d, 15, 24, 12, Y); dot(d, 13, 24, 4.5, D); },
  lock: d => { pen(d, "M14 23L14 15Q14 5 24 5Q34 5 34 15L34 23", G, 5); box(d, 8, 21, 32, 23, T, 5); dot(d, 24, 31, 3.5, W1); box(d, 22.5, 31, 3, 8, W1, 1.5); },
  letter: d => { box(d, 3, 10, 42, 29, T, 4); pen(d, "M6 14L24 28L42 14", W1); },
  queue: d => { [4, 15, 26, 37].forEach((x, i) => box(d, x, 14, 9, 20, [P, P, P, Y][i], 2.5)); pen(d, "M6 41L40 41M36 37.5L40 41L36 44.5", G, 2.4); },
  shield: d => { fill(d, "M24 3L42 9L42 23C42 34 34 42 24 46C14 42 6 34 6 23L6 9Z", T); pen(d, "M15 24L22 31L34 17", W1, 4.4); },
  split: d => { pen(d, "M10 24L22 24M22 24L36 10M22 24L36 24M22 24L36 38", G, 3); dot(d, 10, 24, 7, O); [10, 24, 38].forEach(y => dot(d, 38, y, 6, B)); dot(d, 22, 24, 3.4, D); },
  robot: d => { box(d, 22.5, 4, 3, 9, G, 1.5); dot(d, 24, 5, 3.5, O); box(d, 7, 12, 34, 26, P, 8); box(d, 12, 18, 24, 12, D, 6); dot(d, 19, 24, 2.8, Y); dot(d, 29, 24, 2.8, Y); box(d, 18, 33, 12, 2.4, W1, 1.2); box(d, 2, 20, 4, 10, G, 2); box(d, 42, 20, 4, 10, G, 2); },
  folder: d => { box(d, 4, 8, 20, 12, "#DCA23A", 3); box(d, 4, 13, 40, 28, Y, 4); box(d, 10, 31, 16, 3, W1, 1.5); },
  cloud: d => { fill(d, "M14 38C6 38 3 33 3 28C3 23 7 19 12 19C13 12 18 8 25 8C32 8 37 13 38 20C43 20 46 24 46 29C46 34 42 38 37 38Z", B); pen(d, "M17 28L22 28M27 28L32 28", W1); },
  seal: d => { fill(d, "M15 27L11 45L24 38L37 45L33 27Z", B); dot(d, 24, 19, 15, R); dot(d, 24, 19, 10, "#EFD6C5"); pen(d, "M19 19L23 23L30 15", R); },
  ghost: d => { fill(d, "M8 42L8 22Q8 5 24 5Q40 5 40 22L40 42L34.5 37L29.5 42L24 37L18.5 42L13.5 37Z", "#B7A8D6"); dot(d, 18, 21, 3, D); dot(d, 30, 21, 3, D); pen(d, "M19 29Q24 33 29 29", D, 2.4); },
  flame: d => { fill(d, "M25 2C27 13 40 17 40 30C40 39 33 46 24 46C15 46 8 39 8 30C8 23 12 19 15 15C16 19 18 21 20 22C19 14 21 7 25 2Z", R); fill(d, "M25 22C26 28 32 30 32 36C32 41 28 44 24 44C20 44 16 41 16 36C16 31 21 29 25 22Z", Y); },
  laptop: d => { box(d, 7, 8, 34, 25, D, 4); box(d, 10, 11, 28, 19, "#CFDCE9", 2); box(d, 14, 15, 13, 3, B, 1.5); box(d, 14, 21, 19, 3, W1, 1.5); fill(d, "M2 35L46 35L43 41L5 41Z", G); },
  spy: d => { fill(d, "M6 46C6 35 14 31 24 31C34 31 42 35 42 46Z", D); dot(d, 24, 22, 11, "#E08E76"); box(d, 5, 12, 38, 5, D, 2.5); fill(d, "M13 13L16 3L32 3L35 13Z", D); dot(d, 19, 22, 4.4, D); dot(d, 29, 22, 4.4, D); box(d, 19, 21, 10, 2, D, 1); },
  book: d => { fill(d, "M24 14Q14 8 3 11L3 38Q14 35 24 41Z", "#FFFDF7"); fill(d, "M24 14Q34 8 45 11L45 38Q34 35 24 41Z", "#FFFDF7"); pen(d, "M8 18Q14 17 19 20M8 25Q14 24 19 27", G, 2); box(d, 29, 19, 12, 5, Y, 1.5); pen(d, "M30 29Q35 27 40 28", G, 2); pen(d, "M24 14L24 41", D, 2); },
  house: d => house(d, O), house2: d => house(d, T), house3: d => house(d, P),
  pencil: d => { fill(d, "M10 30L31 9L39 17L18 38Z", Y); fill(d, "M31 9L35 5Q37 3 39 5L43 9Q45 11 43 13L39 17Z", R); fill(d, "M10 30L18 38L6 42Z", "#DCA23A"); fill(d, "M8 36L12 40L6 42Z", D); },
  idcard: d => { box(d, 3, 9, 42, 30, W1, 4); box(d, 3, 9, 42, 8, P, 4); box(d, 3, 13, 42, 4, P, 0); dot(d, 14, 25, 4.6, "#E08E76"); fill(d, "M7 36C7 31 10 30 14 30C18 30 21 31 21 36Z", B); box(d, 26, 22, 15, 3, G, 1.5); box(d, 26, 29, 10, 3, G, 1.5); },
  eye: d => { fill(d, "M2 24Q12 9 24 9Q36 9 46 24Q36 39 24 39Q12 39 2 24Z", W1); dot(d, 24, 24, 10, B); dot(d, 24, 24, 5, D); dot(d, 27.5, 20.5, 2, W1); },
  mask: d => { fill(d, "M3 16Q14 11 24 17Q34 11 45 16Q45 35 34 35Q27 35 24 28Q21 35 14 35Q3 35 3 16Z", D); fill(d, "M9 22Q14 18 19 23Q14 28 9 22Z", W1); fill(d, "M39 22Q34 18 29 23Q34 28 39 22Z", W1); },
  cart: d => { pen(d, "M4 8L10 8L16 30L38 30", D, 3.4); fill(d, "M12 13L44 13L39 26L16 26Z", O); dot(d, 19, 38, 4, D); dot(d, 35, 38, 4, D); },
  pc: d => { box(d, 4, 6, 40, 28, D, 4); box(d, 8, 10, 32, 20, "#CFDCE9", 2); box(d, 12, 14, 12, 3, B, 1.5); box(d, 12, 20, 20, 3, W1, 1.5); box(d, 20, 34, 8, 6, G, 0); box(d, 12, 39, 24, 4, G, 2); },
  signpost: d => { box(d, 22, 4, 4, 41, "#6B4526", 2); fill(d, "M8 8L34 8L41 14L34 20L8 20Z", B); fill(d, "M40 24L14 24L7 30L14 36L40 36Z", O); },
  bars: d => { box(d, 5, 24, 10, 20, T, 2); box(d, 19, 6, 10, 38, O, 2); box(d, 33, 16, 10, 28, P, 2); },
  horn: d => { fill(d, "M6 18L18 18L38 6L38 42L18 30L6 30Z", R); box(d, 36, 4, 5, 40, "#A83426", 2.5); fill(d, "M11 30L19 30L22 43L14 43Z", D); },
  globe: d => { dot(d, 24, 24, 20, B); pen(d, "M4 24L44 24M24 4L24 44M24 4Q8 24 24 44M24 4Q40 24 24 44M8 13Q24 20 40 13M8 35Q24 28 40 35", "#CFDCE9", 2); },
  gear: d => { for (let i = 0; i < 8; i++) dot(d, 24 + 17 * Math.cos(i * 0.785), 24 + 17 * Math.sin(i * 0.785), 5, G); dot(d, 24, 24, 16, G); dot(d, 24, 24, 7, D); },
  parcel: d => { box(d, 5, 13, 38, 30, "#DCA23A", 3); fill(d, "M5 15L11 5L37 5L43 15Z", "#6B4526"); box(d, 20, 5, 8, 17, Y, 1); },
  rocket: d => { fill(d, "M24 2Q35 12 34 31L14 31Q13 12 24 2Z", L); fill(d, "M24 2Q30 8 32 15L16 15Q18 8 24 2Z", R); dot(d, 24, 21, 4.5, B); fill(d, "M14 22L5 35L14 33Z", R); fill(d, "M34 22L43 35L34 33Z", R); fill(d, "M18 33L30 33L24 47Z", Y); },
  fridge: d => { box(d, 10, 2, 28, 43, "#FFFDF7", 4); box(d, 10, 17, 28, 2, G, 0); box(d, 14, 8, 3, 7, G, 1.5); box(d, 14, 22, 3, 10, G, 1.5); box(d, 24, 23, 9, 7, Y, 1); box(d, 24, 33, 9, 5, T, 1); },
  cook: d => { fill(d, "M8 46C8 35 15 31 24 31C33 31 40 35 40 46Z", W1); box(d, 18, 36, 12, 10, O, 2); dot(d, 24, 23, 9, "#E08E76"); dot(d, 16, 9, 6, W1); dot(d, 24, 7, 7, W1); dot(d, 32, 9, 6, W1); box(d, 15, 9, 18, 9, W1, 1); box(d, 15, 15, 18, 2, G, 1); dot(d, 21, 23, 1.4, D); dot(d, 27, 23, 1.4, D); },
  chip: d => { [14, 22, 30].forEach(q => { box(d, q, 2, 4, 44, G, 1); box(d, 2, q, 44, 4, G, 1); }); box(d, 8, 8, 32, 32, D, 4); box(d, 16, 16, 16, 16, T, 3); },
  brain: d => { [[16, 14, 9], [32, 14, 9], [12, 25, 9], [36, 25, 9], [17, 35, 9], [31, 35, 9], [24, 24, 12]].forEach(([x, y, r]) => dot(d, x, y, r, "#E08E76")); pen(d, "M24 7L24 42M16 16Q22 18 18 24M32 16Q26 18 30 24M14 31Q20 30 19 36M34 31Q28 30 29 36", "#A83426", 2.2); },
  term: d => { box(d, 3, 6, 42, 36, D, 5); pen(d, "M10 17L17 23L10 29", "#8CBF9F", 3); box(d, 21, 28, 14, 3, W1, 1.5); },
  bug: d => { pen(d, "M6 16L16 22M42 16L32 22M4 28L14 28M44 28L34 28M7 41L16 34M41 41L32 34M18 8L21 13M30 8L27 13", D, 2.6); d.drawOval({ color: R, topLeft: Offset(12, 14), size: Size(24, 30) }); dot(d, 24, 14, 7, D); box(d, 23, 18, 2, 25, "#A83426", 1); dot(d, 18, 26, 2.4, D); dot(d, 30, 26, 2.4, D); dot(d, 18, 35, 2.4, D); dot(d, 30, 35, 2.4, D); },
  scale: d => { box(d, 22, 6, 4, 34, G, 1); box(d, 12, 40, 24, 5, D, 2); box(d, 5, 9, 38, 4, D, 2); pen(d, "M9 12L3 28M9 12L15 28M39 12L33 28M39 12L45 28", G, 1.6); fill(d, "M1 28L17 28Q15 36 9 36Q3 36 1 28Z", O); fill(d, "M31 28L47 28Q45 36 39 36Q33 36 31 28Z", B); },
  puzzle: d => { box(d, 5, 14, 30, 30, T, 4); dot(d, 20, 12, 6.5, T); dot(d, 37, 29, 6.5, T); dot(d, 20, 42, 5, "#256B56"); dot(d, 7, 29, 5, "#256B56"); },
  calendar: d => { box(d, 5, 8, 38, 36, W1, 5); box(d, 5, 8, 38, 11, R, 5); box(d, 5, 14, 38, 5, R, 0); box(d, 13, 3, 4, 9, D, 2); box(d, 31, 3, 4, 9, D, 2); [0, 1, 2, 3, 4, 5].forEach(i => box(d, 11 + (i % 3) * 10, 24 + Math.floor(i / 3) * 9, 6, 5, i === 4 ? O : "#CFDCE9", 1)); },
  layers: d => { fill(d, "M24 20L45 31L24 42L3 31Z", P); fill(d, "M24 13L45 24L24 35L3 24Z", T); fill(d, "M24 5L45 16L24 27L3 16Z", B); },
  hourglass: d => { box(d, 9, 3, 30, 5, D, 2); box(d, 9, 40, 30, 5, D, 2); fill(d, "M13 8L35 8Q35 18 26 24Q35 30 35 40L13 40Q13 30 22 24Q13 18 13 8Z", "#FFFDF7"); fill(d, "M16 13L32 13Q31 18 24 23Q17 18 16 13Z", Y); fill(d, "M15 39Q17 32 24 31Q31 32 33 39Z", Y); },
  bucket: d => { pen(d, "M8 16Q24 -6 40 16", G, 3); fill(d, "M6 15L42 15L37 45L11 45Z", B); d.drawOval({ color: "#8FB3DC", topLeft: Offset(6, 10), size: Size(36, 10) }); },
  wall: d => { box(d, 3, 7, 42, 35, "#E08E76", 2); [0, 1, 2, 3].forEach(r => (r % 2 ? [[3, 9], [14, 19], [35, 10]] : [[3, 20], [25, 20]]).forEach(([x, w]) => box(d, x, 8 + r * 8.6, w, 7, "#A83426", 1))); },
  wifi: d => { pen(d, "M5 19Q24 3 43 19", B, 4.6); pen(d, "M12 27Q24 16 36 27", B, 4.6); pen(d, "M18 34Q24 29 30 34", B, 4.6); dot(d, 24, 41, 3.8, O); },
  cup: d => { pen(d, "M35 22Q45 22 43 30Q41 36 33 35", O, 4); fill(d, "M8 18L37 18L34 40Q33 44 29 44L16 44Q12 44 11 40Z", O); pen(d, "M17 4Q13 8 17 13M27 4Q23 8 27 13", G, 2.6); },
  plug: d => { box(d, 14, 3, 5, 13, G, 1.5); box(d, 29, 3, 5, 13, G, 1.5); fill(d, "M9 14L39 14L39 22Q39 33 24 33Q9 33 9 22Z", D); pen(d, "M24 33L24 39Q24 44 31 44L42 44", D, 4); },
  bell: d => { dot(d, 24, 40, 5, O); fill(d, "M24 4C34 4 37 12 37 21C37 30 40 32 43 37L5 37C8 32 11 30 11 21C11 12 14 4 24 4Z", Y); },
  flag: d => { box(d, 9, 3, 4, 43, "#6B4526", 2); fill(d, "M13 6Q21 2 28 7Q35 11 43 7L43 26Q35 30 28 26Q21 22 13 26Z", R); },
  tree: d => { box(d, 21, 30, 6, 16, "#6B4526", 1); dot(d, 24, 15, 12, T); dot(d, 14, 24, 10, T); dot(d, 34, 24, 10, T); },
  truck: d => { box(d, 2, 12, 27, 22, B, 2); fill(d, "M30 18L39 18L46 27L46 34L30 34Z", O); fill(d, "M33 21L38 21L42 27L33 27Z", "#FFFDF7"); dot(d, 12, 36, 5.5, D); dot(d, 37, 36, 5.5, D); dot(d, 12, 36, 2, W1); dot(d, 37, 36, 2, W1); },
  play: d => { box(d, 3, 8, 42, 32, R, 8); fill(d, "M19 16L33 24L19 32Z", W1); },
  camera: d => { box(d, 15, 6, 18, 10, D, 3); box(d, 3, 12, 42, 30, P, 6); dot(d, 24, 27, 11, W1); dot(d, 24, 27, 7.5, D); dot(d, 27, 24, 2, W1); },
  crown: d => { fill(d, "M5 38L3 13L14 23L24 7L34 23L45 13L43 38Z", Y); box(d, 5, 37, 38, 6, O, 2); dot(d, 24, 30, 3, R); },
  sprout: d => { pen(d, "M24 44L24 22", T, 4); fill(d, "M24 26Q6 26 5 9Q23 8 24 26Z", T); fill(d, "M24 22Q25 6 43 6Q42 22 24 22Z", "#8CBF9F"); },
  snail: d => { fill(d, "M3 42Q3 35 12 35L36 35Q40 35 40 28L40 20L45 20L45 32Q45 42 34 42Z", "#DCA23A"); dot(d, 20, 25, 14, O); dot(d, 20, 25, 8.5, "#DCA23A"); dot(d, 20, 25, 4, O); pen(d, "M41 20L39 12M44 20L46 12", "#DCA23A", 2); },
  ticket: d => { box(d, 3, 12, 42, 24, Y, 4); dot(d, 3, 24, 4.5, "#FFFDF7"); dot(d, 45, 24, 4.5, "#FFFDF7"); pen(d, "M31 14L31 34", "#DCA23A", 2); box(d, 10, 19, 15, 3, "#6B4526", 1); box(d, 10, 26, 10, 3, "#6B4526", 1); },
  wheel: d => { dot(d, 24, 24, 21, B); dot(d, 24, 24, 15, W1); pen(d, "M24 4L24 44M4 24L44 24M10 10L38 38M38 10L10 38", B, 3.4); dot(d, 24, 24, 6, D); },
  magnet: d => { pen(d, "M11 8L11 24Q11 37 24 37Q37 37 37 24L37 8", R, 10); box(d, 6, 4, 10, 9, "#CFDCE9", 0); box(d, 32, 4, 10, 9, "#CFDCE9", 0); },
};
const picture = (name, size) => Canvas(M.size(size), { viewport: [48, 48] }, ICONS[name]);

// COLORS: a light card in light and in dark mode, as asked. Each lane has its own pale ground and deep ink.
const K = { ground: "#FFFFFF", ink: "#1C1C1E", soft: "#6C6C70", accent: "#0A62D6", onAccent: "#FFFFFF", track: "#E8E8ED", group: "#EDEDF2", line: "#D6D6DB" };
const LANE = { blue: ["#D5E2FF", "#1F459E"], amber: ["#FFE5B0", "#7A4700"], green: ["#C9EDD8", "#0E5C3C"], pink: ["#FFD6DB", "#96253A"] };
const say = (text, size, weight, color, m = M, more) => Text(String(text), m, { fontSize: size, fontWeight: weight, color, letterSpacing: 0, lineHeight: Math.round(size * 1.3), maxLines: 1, overflow: TextOverflow.Ellipsis, ...more });
const linesOf = (text, size, room, wide = 0.57) => { const most = Math.floor(room / (size * wide)); let n = 1, at = 0; for (const w of text.split(" ")) { if (at && at + 1 + w.length > most) { n++; at = w.length; } else at += (at ? 1 : 0) + w.length; } return n; };
const high = (text, size, room, F) => linesOf(text, size, room) * Math.round(size * 1.3) * F;
const fitSize = (text, room, most, F, sizes) => sizes.find(s => Math.max(...text.split(" ").map(w => w.length)) * 0.62 * s <= room && high(text, s, room, F) <= most) ?? 13;
const mid = { verticalAlignment: Alignment.CenterVertically };
const disc = (icon, says, act, size, on = true) => FilledIconButton(M.size(size), { onClick: act, enabled: on, colors: IconButtonDefaults.filledIconButtonColors({ containerColor: K.track, contentColor: K.ink }) }, Icon(icon, M.size(20), { bold: true, contentDescription: says }));
const pill = (text, act, m, size, lit = true) => Button(m.height(size), { onClick: act, shape: CircleShape, colors: ButtonDefaults.buttonColors({ containerColor: lit ? K.accent : K.track, contentColor: lit ? K.onAccent : K.ink }), contentPadding: PaddingValues({ horizontal: 6 }) }, say(text, 15, SemiBold));

const folio = (card, m = M) => card.p ? say("Page " + card.p, 13, Normal, K.soft, m) : null;
// A switch with 2 halves: the chosen one is a white key on a grey track.
const tabKey = (text, act, on, weight) => Box((on ? M.weight(weight).height(32).background(K.ground, RoundedCornerShape(8)) : M.weight(weight).height(32)).selectable(on, act), { contentAlignment: Alignment.Center }, say(text, 15, on ? SemiBold : Normal, K.ink));

// SCENES. Each card has a picture of its own kind, on a field of 346 x 304. Places stretch with the cell, sizes keep their shape.
// g: box, line, dot, shape (a path given as steps), icon, text. Words and icons lie over the drawing.
function stage(w, h, F, draw) {
  const sx = w / 346, sy = h / 304, s = Math.min(sx, sy), under = [], over = [];
  const g = {
    s, sx, sy,
    box: (x, y, bw, bh, color, r = 8) => under.push(d => box(d, x * sx, y * sy, bw * sx, bh * sy, color, r * s)),
    frame: (x, y, bw, bh, color, r = 8, width = 2, dash) => under.push(d => d.drawRoundRect({ color, topLeft: Offset(x * sx, y * sy), size: Size(bw * sx, bh * sy), cornerRadius: CornerRadius(r * s), style: Stroke({ width, ...(dash ? { pathEffect: PathEffect.dashPathEffect(dash) } : {}) }) })),
    // 2 circles that overlap. keep: which circles are filled ("", "a", "b" or "ab"). The overlap is always filled.
    venn: (x, y, keep) => under.push(d => { const r = 31 * s, cy = y * sy, a = x * sx - 19 * s, b = x * sx + 19 * s, ring = cx => Path().addOval(Rect(cx - r, cy - r, cx + r, cy + r)), at = cx => Offset(cx, cy);
      d.drawCircle({ color: keep === "a" || keep === "ab" ? "#8FB3DC" : "#FFFDF7", radius: r, center: at(a) }); d.drawCircle({ color: keep === "b" || keep === "ab" ? "#E08E76" : "#FFFDF7", radius: r, center: at(b) });
      d.clipPath(ring(a), q => q.drawCircle({ color: "#256B56", radius: r, center: at(b) })); [a, b].forEach(c => d.drawCircle({ color: K.ink, radius: r, center: at(c), style: Stroke({ width: 2 }) })); }),
    dot: (x, y, r, color) => under.push(d => dot(d, x * sx, y * sy, r * s, color)),
    line: (points, color, width = 2.4, dash) => under.push(d => d.drawPath({ path: Path(points.map(([x, y], i) => (i ? "L" : "M") + x * sx + " " + y * sy).join("")), color, style: Stroke({ width, cap: StrokeCap.Round, ...(dash ? { pathEffect: PathEffect.dashPathEffect(dash) } : {}) }) })),
    shape: (points, color) => under.push(d => d.drawPath({ path: Path(points.map(([x, y], i) => (i ? "L" : "M") + x * sx + " " + y * sy).join("") + "Z"), color })),
    icon: (name, x, y, size) => { const z = Math.round(size * s); over.push(Box(M.absoluteOffset(x * sx - z / 2, y * sy - z / 2), picture(name, z))); },
    text: (words, x, y, width, size = 13, weight = SemiBold, color = K.ink, align = "c", lines = 2) => { const tw = width * sx, th = lines * size * 1.3 * F; over.push(Box(M.absoluteOffset((align === "c" ? x * sx - tw / 2 : x * sx), y * sy - th / 2).size(tw, th), { contentAlignment: align === "c" ? Alignment.Center : Alignment.CenterStart }, say(words, size, weight, color, M, { maxLines: lines, lineHeight: Math.round(size * 1.22), textAlign: align === "c" ? TextAlign.Center : TextAlign.Start }))); },
    arrow: (x1, y1, x2, y2, color, width = 2.6, dash) => { g.line([[x1, y1], [x2, y2]], color, width, dash); under.push(d => { const a = Math.atan2((y2 - y1) * sy, (x2 - x1) * sx), X = x2 * sx, Y = y2 * sy, q = 7 * s; d.drawPath({ path: Path(`M${X - q * Math.cos(a - 0.55)} ${Y - q * Math.sin(a - 0.55)}L${X} ${Y}L${X - q * Math.cos(a + 0.55)} ${Y - q * Math.sin(a + 0.55)}`), color, style: Stroke({ width, cap: StrokeCap.Round }) }); }); },
  };
  draw(g);
  return CompositionLocalProvider(LocalLayoutDirection.provides(LayoutDirection.Ltr), Box(M.size(w, h), Canvas(M.size(w, h), d => under.forEach(f => f(d))), over));
}
const INK = "#1E2A40", RED = "#C7303B", BLUE = "#1F4FC4", GREEN = "#0D7A5F";
// The widget, part 2: it shows blogs that stand as data files in the cards folder of the repo.
const START = 20803, HOME = "https://raw.githubusercontent.com/javedshaik1228/system-design-daily/main/cards/"; // START: Dec 16, 2026, the day of blog 1
const AHEAD = 4, ROOM = 44000; // how many blogs to keep ready, and the most characters for them
const placeOf = ctx => Math.max(0, today(ctx.now) - START) + ctx.state.turn;
const listOf = ctx => ctx.state.list ?? LIST, keyOf = entry => entry[0] + "." + entry[2];
const cardAt = (ctx, place) => { const list = listOf(ctx), entry = list[place % list.length]; return ctx.state.cards[keyOf(entry)] ?? STARTERS[keyOf(entry)]; };
const get = async path => { const r = await fetch(HOME + path); if (!r.ok) throw new Error("status " + r.status); return r.json(); };
const good = c => c && typeof c.t === "string" && typeof c.idea === "string" && [c.draw, c.read, c.ask, c.lanes].every(x => Array.isArray(x) && x.length) && c.lanes.length === 3 && c.lanes.every(l => LANE[l[1]] && ICONS[l[2]]);
// Keeps the blog before, this one and the next few. Drops what is far away.
async function keep(ctx, ahead) {
  const list = listOf(ctx), place = placeOf(ctx), kept = {};
  let room = ROOM;
  for (const step of [0, 1, -1, 2, 3, 4].filter(x => x <= AHEAD && place + x >= 0)) {
    const entry = list[(place + step) % list.length], key = keyOf(entry);
    if (STARTERS[key] || kept[key]) continue;
    let card = ctx.state.cards[key];
    if (!card && step <= ahead) {
      try { card = await get(entry[0] + ".json"); } catch (e) { if (step === 0) throw e; continue; }
      if (!good(card)) { if (step === 0) throw new Error("blog " + entry[0]); continue; }
    }
    const size = card ? JSON.stringify(card).length : 0;
    if (card && size <= room) { kept[key] = card; room -= size; }
  }
  ctx.state.cards = kept;
}
// A drawing is a list of steps: the name of a step of g, then its values.
const STEPS = ["box", "frame", "dot", "line", "shape", "icon", "text", "arrow", "venn"];
const play = steps => g => steps.forEach(([name, ...a]) => {
  if (!STEPS.includes(name) || (name === "icon" && !ICONS[a[0]])) return;
  if (name === "text") a[5] = FontWeight[a[5]] ?? SemiBold;
  g[name](...a.map(x => x ?? undefined));
});
// Shown while a blog has not reached the phone yet.
const waiting = title => ({ t: title, p: 0, idea: "This blog loads when you are online.", lanes: [["Not on the phone yet", "blue", "cloud"], ["Loads when you are online", "green", "wifi"], ["Next blog still works", "amber", "book"]],
  draw: [["box", 0, 0, 346, 304, "#F6EEDD", 14], ["icon", "cloud", 173, 120, 110], ["text", "This blog loads when you are online", 173, 220, 290, 15, "Bold", "#1F2A3A", "c", 2]], read: [["This blog has not reached your phone yet.", "It loads when you are online."]], ask: [["This blog has not reached your phone yet.", "It loads when you are online."]] });
// The idea in 3 short rows, as one inset list, where a drawing has no room.
const inset = (card, size, room, F, m) => Column(m.background(K.group, RoundedCornerShape(16)), card.lanes.map(([name, , icon], l) => {
  const words = room >= size + 36 + 72 * F;
  return [l ? HorizontalDivider(M.padding({ start: words ? size + 24 : 12 }), { thickness: 1, color: K.line }) : null,
    Row(M.fillMaxWidth().weight(1).padding({ horizontal: 12 }), { ...mid, horizontalArrangement: words ? Arrangement.spacedBy(12) : Arrangement.Center }, Box(M.size(size), { contentAlignment: Alignment.Center }, picture(icon, size)), words ? say(name, 13, Medium, K.ink, M.weight(1), { maxLines: 4, lineHeight: 16 }) : null)];
}));

// Sentences of a paragraph, joined to rows that fit the cell. A sentence is never cut.
const joined = (sentences, most) => sentences.reduce((all, x) => { const last = all[all.length - 1]; if (last && last.length + x.length + 1 <= Math.min(most, 170)) all[all.length - 1] = last + " " + x; else all.push(x); return all; }, []);

widget = {
  initialState: { turn: 0, view: null, list: null, cards: {} },
  refreshMinutes: 360,
  leftOut: { small: ["back", "show", "open", "close", "refresh"], wide: ["show", "open", "close", "refresh"], tall: ["refresh"] },
  async load(ctx) {
    const list = await get("index.json");
    if (!Array.isArray(list) || !list.length || !list.every(x => Array.isArray(x) && x.length === 3)) throw new Error("index");
    ctx.state.list = list.slice(0, 400);
    await keep(ctx, AHEAD);
  },
  timeline(ctx) { return midnights(ctx.now); },
  actions: {
    async next(ctx) { ctx.state.turn += 1; ctx.state.view = null; await keep(ctx, 2); },
    async back(ctx) { if (placeOf(ctx) > 0) ctx.state.turn -= 1; ctx.state.view = null; await keep(ctx, 0); },
    async refresh(ctx) { await widget.load(ctx); },
    show(ctx) { ctx.state.view = "read"; },
    open(ctx, a) { ctx.state.view = a?.view === "ask" ? "ask" : "read"; },
    close(ctx) { ctx.state.view = null; },
  },
  render(ctx) {
    const W = ctx.width, H = ctx.height, F = ctx.fontScale, f = ctx.size, place = placeOf(ctx), list = listOf(ctx), N = list.length, i = place % N, card = cardAt(ctx, place) ?? waiting(list[i][1]), next = list[(place + 1) % N][1];
    const E = 16, R = W - 2 * E, root = child => MaterialTheme({ colorScheme: { primary: K.accent, onPrimary: K.onAccent } }, Surface({ color: K.ground, contentColor: K.ink }, child));
    const foot = (room, size, back = true) => Row(M.fillMaxWidth(), { ...mid, horizontalArrangement: Arrangement.spacedBy(8) }, back ? disc("arrowLeft", "Previous blog", action("back"), size, place > 0) : null, pill(room >= (back ? 150 : 104) * F ? "Next blog" : "Next", action("next"), M.weight(1), size));
    const title = (size, m = M, lines = 5) => say(card.t, size, SemiBold, K.ink, m, { maxLines: lines });

    if (f === "small") {
      const btn = H < 190 ? 36 : 40, size = fitSize(card.t, R, 66 * F, F, [17, 15]), left = H - 2 * E - btn - high(card.t, size, R, F) - 12 - 20 * F, s = Math.min(52, left);
      return root(Column(M.fillMaxSize().padding(E), s >= 24 ? Row({ horizontalArrangement: Arrangement.spacedBy(12) }, card.lanes.slice(0, R >= 3 * s + 24 ? 3 : R >= 2 * s + 12 ? 2 : 1).map(l => picture(l[2], s))) : null, Spacer(M.height(4)), title(size), left >= 0 ? folio(card) : null, Spacer(M.weight(1)), foot(R, btn, false)));
    }
    if (f === "wide") {
      const low = H < 130, half = low ? 96 : Math.min(230, (R - 12) * 0.5), room = R - half - 12, btn = low ? 34 : 40, size = fitSize(card.t, room, H - 2 * (low ? 8 : E) - btn - 8 - (H < 190 ? 0 : 20 * F), F, [20, 17, 15]), left = H - 2 * E - btn - high(card.t, size, room, F) - 12;
      return root(Row(M.fillMaxSize().padding({ horizontal: E, vertical: low ? 8 : E }), { ...mid, horizontalArrangement: Arrangement.spacedBy(12) },
        Column(M.weight(1).fillMaxHeight(), title(size), H < 190 ? null : folio(card), Spacer(M.weight(1)), foot(room, btn)),
        low ? Row(M.width(half), { horizontalArrangement: Arrangement.spacedBy(8) }, card.lanes.slice(0, 2).map(l => picture(l[2], 44)))
          : inset(card, H < 190 ? 24 : 32, half, F, M.width(half).fillMaxHeight())));
    }
    const large = f === "large", btn = 40, open = ctx.state.view;
    // THE TEXT: 2 tabs, the long read and the interview view, in 1 list.
    if (open) {
      const body = R < 200 ? 13 : W >= 500 ? 17 : 15, listHigh = H - 2 * E - 2 * 36 - btn - 28, most = Math.max(24, Math.floor(Math.max(2, Math.floor(listHigh * (large ? 0.45 : R < 130 ? 0.8 : 0.34) / (body * 1.3 * F))) * R / (0.54 * body) * 0.86));
      const rows = card[open].flatMap(x => Array.isArray(x) ? joined(x, most).map(text => ["p", text]) : [["h", String(x)]]), tabs = R < 200 ? ["Read", "Q&A"] : ["Read", "Interview"];
      return root(Column(M.fillMaxSize().padding(E),
        Row(M.fillMaxWidth().heightIn({ min: 36 }), { ...mid, horizontalArrangement: Arrangement.spacedBy(R < 200 ? 4 : 8) }, Row(M.weight(1).background(K.track, RoundedCornerShape(10)).padding(2), tabKey(tabs[0], action("open", { view: "read" }), open === "read", 1), tabKey(tabs[1], action("open", { view: "ask" }), open === "ask", 1)), R < 130 ? null : disc("x", "Close the text", action("close"), 36)),
        Spacer(M.height(12)),
        LazyColumn(M.weight(1).fillMaxWidth(), item({ key: open + i + "t" }, Column(M.padding({ bottom: 16 }), { verticalArrangement: Arrangement.spacedBy(4) }, title(R < 200 ? 17 : 20), say((card.p ? "PDF page " + card.p + " · " : "") + (i + 1) + " of " + N, 13, Normal, K.soft, M, { maxLines: 3 }))),
          itemsIndexed(rows, { key: k => open + i + "r" + k }, (k, [kind, text]) => Box(M.fillMaxWidth().padding({ top: kind === "h" && k ? 8 : 0, bottom: kind === "h" ? 4 : 12 }), say(text, body, kind === "h" ? SemiBold : Normal, K.ink, M, { maxLines: 30, lineHeight: Math.round(body * 1.36) })))),
        Spacer(M.height(8)), R < 130 ? Row(M.fillMaxWidth(), { ...mid, horizontalArrangement: Arrangement.spacedBy(8) }, disc("x", "Close the text", action("close"), btn), pill("Next", action("next"), M.weight(1), btn)) : foot(R, btn)));
    }
    // THE DRAWING. A tap on it opens the text.
    const tap = action("show"), full = large && R >= 310 * F && H >= 375 * F, size = full ? fitSize(card.t, R - 44, 28 * F, F, [20, 17, 15]) : fitSize(card.t, R, 62 * F, F, large ? [20, 17] : [20, 17, 15]);
    const extra = H >= 500, area = H - 2 * E - btn - 8 - 8 - (full ? 44 * F : high(card.t, size, R, F) + 20 * F) - (extra ? 72 * F : 0), laneH = (area - 16) / 3;
    const drawing = full ? stage(R, Math.floor(area), F, play(card.draw))
      : inset(card, Math.max(24, Math.min(R < 200 ? 28 : 36, laneH - 12)), R, F, M.fillMaxSize());
    return root(Column(M.fillMaxSize().padding(E),
      full ? Row(M.fillMaxWidth().height(44 * F), mid, Column(M.weight(1), title(size, M, 1), folio(card)), Box(M.size(32).background(K.track, CircleShape).clickable(action("refresh")).semantics({ contentDescription: "Refresh" }), { contentAlignment: Alignment.Center }, Icon("arrowClockwise", M.size(16), { tint: K.ink, bold: true }))) : [title(size), folio(card)], Spacer(M.height(8)),
      Column(M.fillMaxWidth().weight(1).clickable(tap).semantics({ contentDescription: "Read the blog" }), drawing),
      extra ? Column(M.padding({ top: 12 }), { verticalArrangement: Arrangement.spacedBy(4) }, say(card.idea, 15, Medium, K.ink, M, { maxLines: 5 }), large ? say("Next: " + next, 13, Normal, K.soft, M, { maxLines: 2 }) : null) : null,
      Spacer(M.height(8)), foot(R, btn)));
  },
};
