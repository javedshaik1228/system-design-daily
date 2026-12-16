const K = { ground: "#FFFFFF", ink: "#1C1C1E", text: "#2C2C30", soft: "#6C6C70", accent: "#0A62D6", onAccent: "#FFFFFF", track: "#E8E8ED", group: "#EDEDF2", line: "#D6D6DB" };
const LANE = { blue: 1, amber: 1, green: 1, pink: 1 }; // the names a row may have
const folio = (card, m = M) => card.p ? say("Page " + card.p, 13, K.soft, m) : null;
// A switch with 2 halves: the chosen one is a white key on a grey track.
const tabKey = (text, act, on, weight) => Box((on ? M.weight(weight).height(32).background(K.ground, RoundedCornerShape(8)) : M.weight(weight).height(32)).selectable(on, act), { contentAlignment: Alignment.Center }, say(text, weight < 1 ? 13 : 15, on ? K.ink : K.soft));
