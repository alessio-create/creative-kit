// src/index.tsx
import { renderToStaticMarkup } from "react-dom/server";

// src/brand.ts
var rgb = (hex) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));
var luminance = (hex) => {
  const [r, g, b] = rgb(hex).map((c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
var contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
var mix = (a, b, amount) => {
  const [from, to] = [rgb(a), rgb(b)];
  return `#${from.map((c, i) => Math.round(c * amount + to[i] * (1 - amount)).toString(16).padStart(2, "0")).join("")}`;
};
function makeBrand(id, name, bg, ink, accent, font) {
  const onAccent = contrast("#14151a", accent) >= contrast("#ffffff", accent) ? "#14151a" : "#ffffff";
  return { id, name, bg, ink, accent, font, onAccent, statInk: contrast(accent, bg) >= 3 ? accent : ink, muted: mix(ink, bg, 0.72), bubble: mix(ink, bg, 0.14) };
}
var BUILT_IN = [
  makeBrand("dark", "Dark", "#121212", "#ffffff", "#edf25f", "space-grotesk"),
  makeBrand("light", "Light", "#f8f7f4", "#14151a", "#edf25f", "space-grotesk"),
  // Styles to start a client from, before their own brand kit exists.
  makeBrand("style-editorial", "Editorial", "#f4efe4", "#14233c", "#c8a165", "fraunces"),
  makeBrand("style-midnight", "Midnight", "#0f1b2d", "#f4efe4", "#c8a165", "lora"),
  makeBrand("style-paper", "Paper", "#ffffff", "#111111", "#ff5a1f", "inter"),
  makeBrand("style-forest", "Forest", "#16261d", "#f1ede2", "#a6e3a1", "newsreader"),
  makeBrand("style-bordeaux", "Bordeaux", "#3a1220", "#f6ead9", "#e8b04a", "playfair-display"),
  makeBrand("style-terminal", "Terminal", "#0e0e12", "#f3ecd9", "#ff5a1f", "jetbrains-mono")
];

// src/concept-kit.tsx
import { jsx } from "react/jsx-runtime";
var fill = { position: "absolute", inset: 0, boxSizing: "border-box", display: "flex", flexDirection: "column" };
var PAD = 78;
var tight = { lineHeight: 1.04, letterSpacing: "-.025em", fontWeight: 700 };
var fit = (text2, base, max) => Math.round(text2.length <= base ? max : max * Math.sqrt(base / text2.length));
var SYSTEM = "Geist, system-ui, sans-serif";
var marked = (text2, b) => text2.split(/\*(.+?)\*/).map((part, i) => i % 2 ? /* @__PURE__ */ jsx("span", { style: { background: b.accent, color: b.onAccent, padding: "0 .16em", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }, children: part }, i) : /* @__PURE__ */ jsx("span", { children: part }, i));
var fillType = (text2, w, h, max, lineHeight = 1.1) => Math.round(Math.min(max, Math.sqrt(w * h / (Math.max(text2.length, 1) * 0.62 * lineHeight))));

// src/concepts-more.tsx
import { jsx as jsx2, jsxs } from "react/jsx-runtime";
var PAPER = { background: "#fff", color: "#14151a", fontFamily: SYSTEM, borderRadius: 36, boxShadow: "0 30px 90px rgba(0,0,0,.28)" };
var kicker = (b) => ({ fontSize: 34, fontWeight: 700, letterSpacing: ".09em", textTransform: "uppercase", color: b.statInk });
var initials = (name) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((word) => word[0]?.toUpperCase() ?? "").join("");
var lines = (v, keys) => keys.map((key) => v[key]).filter((text2) => text2?.trim());
var center = { ...fill, padding: PAD, justifyContent: "center" };
var spread = { ...fill, padding: PAD, justifyContent: "space-between" };
var text = (key, label, max, value, required = false) => ({ key, label, max, value, ...required ? { required: true } : {} });
var MORE_CONCEPTS = [
  {
    id: "CN-042",
    name: "Note on the phone",
    goal: "Attention",
    note: "looks like a note, not an ad",
    slots: [text("title", "Title", 40, "Things a client won\u2019t tell you", true), text("l1", "Line 1", 52, "They asked for three quotes.", true), text("l2", "Line 2", 52, "They pick whoever replies first."), text("l3", "Line 3", 52, "Price comes second.")],
    render: ({ v }) => /* @__PURE__ */ jsx2("div", { style: center, children: /* @__PURE__ */ jsxs("div", { style: { ...PAPER, padding: "54px 60px 70px" }, children: [
      /* @__PURE__ */ jsxs("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 34, color: "#d99a00", fontWeight: 600 }, children: [
        /* @__PURE__ */ jsx2("span", { children: "\u2039 Note" }),
        /* @__PURE__ */ jsx2("span", { children: "Done" })
      ] }),
      /* @__PURE__ */ jsx2("div", { style: { ...tight, fontSize: fit(v.title, 26, 76), marginTop: 44 }, children: v.title }),
      lines(v, ["l1", "l2", "l3"]).map((line, i) => /* @__PURE__ */ jsx2("div", { style: { fontSize: 46, lineHeight: 1.3, marginTop: 30 }, children: line }, i))
    ] }) })
  },
  {
    id: "CN-043",
    name: "Post on the feed",
    goal: "Attention",
    note: "an opinion of yours, not a client\u2019s",
    slots: [text("name", "Name", 28, "Alex Morgan", true), text("handle", "Handle", 28, "@alexmorgan"), text("post", "Post", 150, "A quote without an expiry date isn\u2019t a quote. It\u2019s a hope.", true)],
    render: ({ b, v }) => /* @__PURE__ */ jsx2("div", { style: center, children: /* @__PURE__ */ jsxs("div", { style: { ...PAPER, padding: 60 }, children: [
      /* @__PURE__ */ jsxs("div", { style: { display: "flex", alignItems: "center", gap: 26 }, children: [
        /* @__PURE__ */ jsx2("span", { style: { width: 104, height: 104, borderRadius: "50%", background: b.accent, color: b.onAccent, display: "grid", placeItems: "center", fontSize: 40, fontWeight: 700 }, children: initials(v.name) }),
        /* @__PURE__ */ jsxs("span", { children: [
          /* @__PURE__ */ jsx2("div", { style: { fontSize: 42, fontWeight: 700 }, children: v.name }),
          /* @__PURE__ */ jsx2("div", { style: { fontSize: 34, color: "#6b7280" }, children: v.handle })
        ] })
      ] }),
      /* @__PURE__ */ jsx2("div", { style: { fontSize: fit(v.post, 70, 64), lineHeight: 1.28, marginTop: 40 }, children: v.post }),
      /* @__PURE__ */ jsxs("div", { style: { display: "flex", gap: 90, marginTop: 46, fontSize: 40, color: "#9aa0aa" }, children: [
        /* @__PURE__ */ jsx2("span", { children: "\u2661" }),
        /* @__PURE__ */ jsx2("span", { children: "\u21BB" }),
        /* @__PURE__ */ jsx2("span", { children: "\u2197" })
      ] })
    ] }) })
  },
  {
    id: "CN-044",
    name: "Stop doing this",
    goal: "Attention",
    slots: [text("stop", "Stop doing", 60, "Stop sending quotes as PDFs.", true), text("instead", "Do this instead", 80, "Send a page they can sign from their phone.", true)],
    render: ({ b, v }) => /* @__PURE__ */ jsxs("div", { style: spread, children: [
      /* @__PURE__ */ jsx2("span", { style: { alignSelf: "flex-start", width: 250, height: 250, display: "grid", placeItems: "center", background: "#d92d20", color: "#fff", fontSize: 78, fontWeight: 800, letterSpacing: ".04em", clipPath: "polygon(30% 0,70% 0,100% 30%,100% 70%,70% 100%,30% 100%,0 70%,0 30%)" }, children: "STOP" }),
      /* @__PURE__ */ jsx2("div", { style: { ...tight, fontSize: fit(v.stop, 30, 118), lineHeight: 1.08 }, children: v.stop }),
      /* @__PURE__ */ jsx2("div", { style: { fontSize: fit(v.instead, 40, 54), lineHeight: 1.25, color: b.statInk, fontWeight: 700 }, children: v.instead })
    ] })
  },
  {
    id: "CN-045",
    name: "Unpopular opinion",
    goal: "Attention",
    slots: [text("label", "Label", 26, "Unpopular opinion", true), text("opinion", "Opinion", 110, "The prettiest website doesn\u2019t sell. The one that answers does.", true)],
    render: ({ b, v }) => /* @__PURE__ */ jsxs("div", { style: spread, children: [
      /* @__PURE__ */ jsx2("span", { style: { alignSelf: "flex-start", border: `5px solid ${b.statInk}`, borderRadius: 999, padding: "14px 34px", ...kicker(b) }, children: v.label }),
      /* @__PURE__ */ jsx2("div", { style: { ...tight, fontSize: fit(v.opinion, 50, 120), lineHeight: 1.1 }, children: v.opinion }),
      /* @__PURE__ */ jsx2("span", { style: { fontSize: 38, fontWeight: 700 }, children: b.name })
    ] })
  },
  {
    id: "CN-046",
    name: "The one thing",
    goal: "Attention",
    slots: [text("label", "Label", 26, "Just one thing", true), text("thing", "The thing", 110, "Fix only this and the rest improves: reply before everyone else.", true)],
    render: ({ b, v }) => /* @__PURE__ */ jsxs("div", { style: spread, children: [
      /* @__PURE__ */ jsx2("span", { style: kicker(b), children: v.label }),
      /* @__PURE__ */ jsx2("div", { style: { ...tight, fontSize: 620, lineHeight: 0.78, color: b.statInk }, children: "1" }),
      /* @__PURE__ */ jsx2("div", { style: { fontSize: fit(v.thing, 60, 66), lineHeight: 1.2, fontWeight: 700 }, children: v.thing })
    ] })
  },
  {
    id: "CN-047",
    name: "Receipt",
    goal: "Attention",
    note: "what a problem costs, in words",
    slots: [text("title", "Title", 30, "Receipt for a Monday", true), text("i1", "Item 1", 34, "Quote redone from scratch", true), text("i2", "Item 2", 34, "Client calling back"), text("i3", "Item 3", 34, "File nobody can find"), text("i4", "Item 4", 34, "Invoice fixed by hand"), text("total", "Total", 34, "Total: half a day", true)],
    render: ({ v }) => /* @__PURE__ */ jsx2("div", { style: { ...center, alignItems: "center" }, children: /* @__PURE__ */ jsxs("div", { style: { ...PAPER, borderRadius: 6, width: 700, padding: "56px 50px", fontFamily: "ui-monospace, Consolas, monospace", transform: "rotate(-2deg)" }, children: [
      /* @__PURE__ */ jsx2("div", { style: { fontSize: 44, fontWeight: 700, textAlign: "center", textTransform: "uppercase" }, children: v.title }),
      /* @__PURE__ */ jsx2("div", { style: { borderTop: "4px dashed #14151a", margin: "34px 0" } }),
      lines(v, ["i1", "i2", "i3", "i4"]).map((item, i) => /* @__PURE__ */ jsxs("div", { style: { display: "flex", justifyContent: "space-between", gap: 20, fontSize: 34, lineHeight: 1.7 }, children: [
        /* @__PURE__ */ jsx2("span", { children: item }),
        /* @__PURE__ */ jsx2("span", { children: "x1" })
      ] }, i)),
      /* @__PURE__ */ jsx2("div", { style: { borderTop: "4px dashed #14151a", margin: "34px 0" } }),
      /* @__PURE__ */ jsx2("div", { style: { fontSize: 42, fontWeight: 700 }, children: v.total })
    ] }) })
  },
  {
    id: "CN-048",
    name: "Whiteboard",
    goal: "Attention",
    note: "star to underline",
    slots: [text("sentence", "Sentence, *underlined words*", 70, "Whoever replies *first*, wins.", true)],
    render: ({ b, v }) => /* @__PURE__ */ jsxs("div", { style: { ...fill, padding: 60 }, children: [
      /* @__PURE__ */ jsx2("div", { style: { flex: 1, background: "#fbfbf8", color: "#1c2430", border: "18px solid #c9ccd3", borderRadius: 28, padding: 70, display: "flex", flexDirection: "column", justifyContent: "center", boxShadow: "inset 0 0 0 2px #fff, 0 30px 80px rgba(0,0,0,.25)" }, children: /* @__PURE__ */ jsx2("div", { style: { ...tight, fontSize: fit(v.sentence, 28, 150), lineHeight: 1.2 }, children: v.sentence.split(/\*(.+?)\*/).map((part, i) => i % 2 ? /* @__PURE__ */ jsx2("span", { style: { textDecoration: "underline", textDecorationColor: b.accent, textDecorationThickness: 14, textUnderlineOffset: 16 }, children: part }, i) : /* @__PURE__ */ jsx2("span", { children: part }, i)) }) }),
      /* @__PURE__ */ jsx2("div", { style: { display: "flex", gap: 18, justifyContent: "flex-end", marginTop: 18 }, children: ["#1c2430", b.accent, "#2f6fed"].map((color) => /* @__PURE__ */ jsx2("span", { style: { width: 120, height: 22, borderRadius: 11, background: color } }, color)) })
    ] })
  },
  {
    id: "CN-049",
    name: "Road sign",
    goal: "Attention",
    slots: [text("top", "Top line", 22, "Warning", true), text("sign", "Sign", 60, "Website under construction. For three years.", true)],
    render: ({ v }) => /* @__PURE__ */ jsxs("div", { style: { ...fill, alignItems: "center", justifyContent: "flex-end" }, children: [
      /* @__PURE__ */ jsxs("div", { style: { width: 860, background: "#f6c453", color: "#14151a", border: "14px solid #14151a", borderRadius: 34, padding: "60px 56px", textAlign: "center", marginTop: PAD }, children: [
        /* @__PURE__ */ jsx2("div", { style: { fontSize: 46, fontWeight: 800, letterSpacing: ".14em", textTransform: "uppercase" }, children: v.top }),
        /* @__PURE__ */ jsx2("div", { style: { ...tight, fontSize: fit(v.sign, 30, 104), lineHeight: 1.1, marginTop: 26 }, children: v.sign })
      ] }),
      /* @__PURE__ */ jsx2("div", { style: { display: "flex", gap: 420, flex: 1, minHeight: 120 }, children: [0, 1].map((i) => /* @__PURE__ */ jsx2("span", { style: { width: 34, background: "#8a8f99" } }, i)) })
    ] })
  },
  {
    id: "CN-050",
    name: "Loading bar",
    goal: "Attention",
    slots: [text("label", "What is loading", 40, "Loading your quote\u2026", true), text("line", "Meanwhile", 70, "The client already wrote to someone else.", true)],
    render: ({ b, v }) => /* @__PURE__ */ jsxs("div", { style: center, children: [
      /* @__PURE__ */ jsx2("div", { style: { fontSize: 44, color: b.muted }, children: v.label }),
      /* @__PURE__ */ jsx2("div", { style: { height: 46, borderRadius: 23, background: b.bubble, marginTop: 30, overflow: "hidden" }, children: /* @__PURE__ */ jsx2("div", { style: { width: "82%", height: "100%", background: b.accent, borderRadius: 23 } }) }),
      /* @__PURE__ */ jsx2("div", { style: { ...tight, fontSize: fit(v.line, 34, 112), lineHeight: 1.1, marginTop: 90 }, children: v.line })
    ] })
  },
  {
    id: "CN-051",
    name: "Error dialog",
    goal: "Attention",
    note: "looks like a system message",
    slots: [text("title", "Title", 40, "Can\u2019t find the file", true), text("message", "Message", 110, "The latest version is on someone\u2019s laptop. Nobody knows whose.", true), text("button", "Button", 18, "Try again", true)],
    render: ({ b, v }) => /* @__PURE__ */ jsx2("div", { style: center, children: /* @__PURE__ */ jsxs("div", { style: { ...PAPER, padding: "64px 60px", textAlign: "center" }, children: [
      /* @__PURE__ */ jsx2("span", { style: { display: "inline-grid", placeItems: "center", width: 120, height: 120, borderRadius: "50%", background: "#fdecea", color: "#d92d20", fontSize: 76, fontWeight: 800 }, children: "!" }),
      /* @__PURE__ */ jsx2("div", { style: { fontSize: fit(v.title, 26, 60), fontWeight: 700, marginTop: 34 }, children: v.title }),
      /* @__PURE__ */ jsx2("div", { style: { fontSize: 42, lineHeight: 1.35, color: "#4b5563", marginTop: 22 }, children: v.message }),
      /* @__PURE__ */ jsxs("div", { style: { display: "flex", gap: 24, marginTop: 50 }, children: [
        /* @__PURE__ */ jsx2("span", { style: { flex: 1, border: "4px solid #d1d5db", borderRadius: 22, padding: "26px 0", fontSize: 40, fontWeight: 600 }, children: "Cancel" }),
        /* @__PURE__ */ jsx2("span", { style: { flex: 1, background: b.accent, color: b.onAccent, borderRadius: 22, padding: "30px 0", fontSize: 40, fontWeight: 700 }, children: v.button })
      ] })
    ] }) })
  },
  {
    id: "CN-052",
    name: "Calendar invite",
    goal: "Attention",
    slots: [text("title", "Event", 44, "A call you could have skipped", true), text("when", "When", 28, "Today, 6:30 PM", true), text("note", "Note", 80, "One page of answers would have done it.", true)],
    render: ({ b, v }) => /* @__PURE__ */ jsxs("div", { style: center, children: [
      /* @__PURE__ */ jsxs("div", { style: { ...PAPER, display: "flex", overflow: "hidden" }, children: [
        /* @__PURE__ */ jsx2("span", { style: { width: 34, background: b.accent, flex: "none" } }),
        /* @__PURE__ */ jsxs("div", { style: { padding: "56px 54px" }, children: [
          /* @__PURE__ */ jsx2("div", { style: { fontSize: 34, color: "#6b7280", fontWeight: 600, textTransform: "uppercase", letterSpacing: ".08em" }, children: "Invite" }),
          /* @__PURE__ */ jsx2("div", { style: { ...tight, fontSize: fit(v.title, 26, 80), marginTop: 18 }, children: v.title }),
          /* @__PURE__ */ jsx2("div", { style: { fontSize: 44, marginTop: 26 }, children: v.when })
        ] })
      ] }),
      /* @__PURE__ */ jsx2("div", { style: { fontSize: fit(v.note, 40, 70), lineHeight: 1.2, fontWeight: 700, marginTop: 70 }, children: v.note })
    ] })
  },
  {
    id: "CN-053",
    name: "Arrow to the small print",
    goal: "Attention",
    slots: [text("big", "Headline", 40, "Read the last line.", true), text("small", "The last line", 90, "It\u2019s the one your clients read first: the price.", true)],
    render: ({ b, v }) => /* @__PURE__ */ jsxs("div", { style: spread, children: [
      /* @__PURE__ */ jsx2("div", { style: { ...tight, fontSize: fit(v.big, 20, 170), lineHeight: 1.02 }, children: v.big }),
      /* @__PURE__ */ jsx2("svg", { viewBox: "0 0 200 300", style: { flex: 1, minHeight: 0, maxHeight: 520, alignSelf: "flex-start", marginLeft: 40 }, children: /* @__PURE__ */ jsx2("path", { d: "M40 10 C 150 60, 150 180, 70 262 M70 262 l10 -62 M70 262 l62 -8", fill: "none", stroke: b.statInk, strokeWidth: "14", strokeLinecap: "round", strokeLinejoin: "round" }) }),
      /* @__PURE__ */ jsx2("div", { style: { fontSize: fit(v.small, 60, 50), lineHeight: 1.3 }, children: v.small })
    ] })
  },
  {
    id: "CN-054",
    name: "Polaroid",
    goal: "Attention",
    note: "your own photo",
    slots: [text("caption", "Caption", 70, "The day we stopped living in spreadsheets.", true), { key: "photo", label: "Photo", max: 0, value: "", image: true }],
    render: ({ b, v }) => /* @__PURE__ */ jsx2("div", { style: { ...center, alignItems: "center" }, children: /* @__PURE__ */ jsxs("div", { style: { background: "#fff", color: "#14151a", padding: "44px 44px 60px", width: 800, transform: "rotate(-3deg)", boxShadow: "0 30px 90px rgba(0,0,0,.3)" }, children: [
      /* @__PURE__ */ jsx2("div", { style: { aspectRatio: "1 / 1", background: b.bubble, display: "grid", placeItems: "center", overflow: "hidden" }, children: v.photo ? /* @__PURE__ */ jsx2("img", { src: v.photo, alt: "", style: { width: "100%", height: "100%", objectFit: "cover" } }) : /* @__PURE__ */ jsx2("span", { style: { fontSize: 40, color: b.muted }, children: "Your photo" }) }),
      /* @__PURE__ */ jsx2("div", { style: { fontFamily: "'Segoe Print', 'Bradley Hand', cursive", fontSize: fit(v.caption, 40, 52), lineHeight: 1.25, marginTop: 40 }, children: v.caption })
    ] }) })
  },
  {
    id: "CN-055",
    name: "Three voices",
    goal: "Trust",
    note: "real words only, with their OK",
    slots: [text("q1", "Words 1", 90, "Put a client\u2019s own words here.", true), text("n1", "Who 1", 40, "Name, company", true), text("q2", "Words 2", 90, "Put another client\u2019s words here."), text("n2", "Who 2", 40, "Name, company"), text("q3", "Words 3", 90, ""), text("n3", "Who 3", 40, "")],
    render: ({ b, v }) => /* @__PURE__ */ jsx2("div", { style: { ...center, gap: 34 }, children: [["q1", "n1"], ["q2", "n2"], ["q3", "n3"]].filter(([q]) => v[q]?.trim()).map(([q, n], i) => /* @__PURE__ */ jsxs("div", { style: { background: b.bubble, borderRadius: 34, padding: "40px 46px", marginLeft: i % 2 ? 90 : 0, marginRight: i % 2 ? 0 : 90 }, children: [
      /* @__PURE__ */ jsxs("div", { style: { fontSize: fit(v[q], 50, 62), lineHeight: 1.28 }, children: [
        "\u201C",
        v[q],
        "\u201D"
      ] }),
      /* @__PURE__ */ jsx2("div", { style: { fontSize: 34, color: b.muted, marginTop: 16, fontWeight: 600 }, children: v[n] })
    ] }, q)) })
  },
  {
    id: "CN-056",
    name: "A case in three lines",
    goal: "Trust",
    note: "a real case only",
    slots: [text("who", "Who", 40, "A client, in one line", true), text("problem", "The problem", 90, "The problem, in one line.", true), text("did", "What you did", 90, "What you did, in one line.", true), text("after", "How it went", 90, "What changed, in their words.", true)],
    render: ({ b, v }) => /* @__PURE__ */ jsxs("div", { style: spread, children: [
      /* @__PURE__ */ jsx2("div", { style: { ...tight, fontSize: fit(v.who, 26, 78) }, children: v.who }),
      /* @__PURE__ */ jsx2("div", { style: { display: "flex", flexDirection: "column", gap: 40 }, children: [["Problem", v.problem], ["What we did", v.did], ["How it went", v.after]].map(([label, line], i) => /* @__PURE__ */ jsxs("div", { style: { borderLeft: `10px solid ${i === 2 ? b.accent : b.bubble}`, paddingLeft: 34 }, children: [
        /* @__PURE__ */ jsx2("div", { style: { ...kicker(b), fontSize: 28, color: b.muted }, children: label }),
        /* @__PURE__ */ jsx2("div", { style: { fontSize: fit(line, 50, 62), lineHeight: 1.25, marginTop: 8, fontWeight: i === 2 ? 700 : 400 }, children: line })
      ] }, label)) }),
      /* @__PURE__ */ jsx2("span", { style: { fontSize: 36, fontWeight: 700 }, children: b.name })
    ] })
  },
  {
    id: "CN-057",
    name: "Letter from the founder",
    goal: "Trust",
    slots: [text("hello", "Greeting", 24, "Hi,", true), text("body", "Letter", 260, "I started this business because I was tired of waiting for answers that never came. Here we reply ourselves, by name, and tell you right away whether we can help or not.", true), text("sign", "Signature", 40, "Alex, founder", true)],
    render: ({ v }) => /* @__PURE__ */ jsx2("div", { style: center, children: /* @__PURE__ */ jsxs("div", { style: { ...PAPER, borderRadius: 10, padding: "80px 76px", fontFamily: "Georgia, serif" }, children: [
      /* @__PURE__ */ jsx2("div", { style: { fontSize: 50 }, children: v.hello }),
      /* @__PURE__ */ jsx2("div", { style: { fontSize: fit(v.body, 150, 50), lineHeight: 1.45, marginTop: 30 }, children: v.body }),
      /* @__PURE__ */ jsx2("div", { style: { fontFamily: "'Segoe Print', 'Bradley Hand', cursive", fontSize: 54, marginTop: 50 }, children: v.sign })
    ] }) })
  },
  {
    id: "CN-058",
    name: "Guarantee seal",
    goal: "Trust",
    note: "only what you really offer",
    slots: [text("seal", "On the seal", 30, "Money-back guarantee", true), text("promise", "The promise", 100, "If you\u2019re not convinced after the first delivery, you don\u2019t pay.", true), text("terms", "Terms", 60, "Valid for the first 30 days.")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs("div", { style: spread, children: [
      /* @__PURE__ */ jsx2("span", { style: { alignSelf: "flex-start", width: 440, height: 440, borderRadius: "50%", border: `14px solid ${b.statInk}`, outline: `5px solid ${b.statInk}`, outlineOffset: 14, display: "grid", placeItems: "center", textAlign: "center", padding: 40, boxSizing: "border-box", margin: 20, transform: "rotate(-8deg)", color: b.statInk, fontSize: fit(v.seal, 10, 50), fontWeight: 800, lineHeight: 1.1, textTransform: "uppercase" }, children: v.seal }),
      /* @__PURE__ */ jsx2("div", { style: { ...tight, fontSize: fit(v.promise, 50, 96), lineHeight: 1.12 }, children: v.promise }),
      /* @__PURE__ */ jsx2("div", { style: { fontSize: 38, color: b.muted }, children: v.terms })
    ] })
  },
  {
    id: "CN-059",
    name: "Who answers you",
    goal: "Trust",
    note: "real people",
    slots: [text("title", "Title", 30, "Who answers you", true), text("p1", "Person 1", 20, "Alex", true), text("r1", "Does", 24, "Quotes", true), text("p2", "Person 2", 20, "Sam"), text("r2", "Does", 24, "Delivery"), text("p3", "Person 3", 20, "Jordan"), text("r3", "Does", 24, "Support")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs("div", { style: center, children: [
      /* @__PURE__ */ jsx2("div", { style: { ...tight, fontSize: fit(v.title, 16, 130) }, children: v.title }),
      /* @__PURE__ */ jsx2("div", { style: { display: "flex", flexDirection: "column", gap: 40, marginTop: 70 }, children: [["p1", "r1"], ["p2", "r2"], ["p3", "r3"]].filter(([p]) => v[p]?.trim()).map(([p, r]) => /* @__PURE__ */ jsxs("div", { style: { display: "flex", alignItems: "center", gap: 36 }, children: [
        /* @__PURE__ */ jsx2("span", { style: { width: 150, height: 150, borderRadius: "50%", background: b.accent, color: b.onAccent, display: "grid", placeItems: "center", fontSize: 62, fontWeight: 700, flex: "none" }, children: initials(v[p]) }),
        /* @__PURE__ */ jsxs("span", { children: [
          /* @__PURE__ */ jsx2("div", { style: { fontSize: 62, fontWeight: 700 }, children: v[p] }),
          /* @__PURE__ */ jsx2("div", { style: { fontSize: 42, color: b.muted }, children: v[r] })
        ] })
      ] }, p)) })
    ] })
  },
  {
    id: "CN-060",
    name: "Clients by name",
    goal: "Trust",
    note: "only clients who agreed",
    slots: [text("title", "Title", 34, "They work with us", true), ...[1, 2, 3, 4, 5, 6].map((n) => text(`c${n}`, `Client ${n}`, 26, n < 5 ? `Client name ${n}` : "", n === 1))],
    render: ({ b, v }) => /* @__PURE__ */ jsxs("div", { style: center, children: [
      /* @__PURE__ */ jsx2("span", { style: kicker(b), children: v.title }),
      /* @__PURE__ */ jsx2("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28, marginTop: 50 }, children: lines(v, ["c1", "c2", "c3", "c4", "c5", "c6"]).map((name, i) => /* @__PURE__ */ jsx2("div", { style: { border: `4px solid ${b.bubble}`, borderRadius: 26, padding: "54px 30px", textAlign: "center", fontSize: fit(name, 14, 52), fontWeight: 700 }, children: name }, i)) })
    ] })
  },
  {
    id: "CN-061",
    name: "Certificate",
    goal: "Trust",
    note: "only real ones",
    slots: [text("label", "Label", 26, "Certification", true), text("what", "What", 60, "Certification name", true), text("by", "Issued by", 50, "Issuing body", true), text("year", "Year", 10, "Year")],
    render: ({ b, v }) => /* @__PURE__ */ jsx2("div", { style: { ...fill, padding: 56 }, children: /* @__PURE__ */ jsxs("div", { style: { flex: 1, border: `8px solid ${b.statInk}`, outline: `3px solid ${b.statInk}`, outlineOffset: -26, padding: 90, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", gap: 34 }, children: [
      /* @__PURE__ */ jsx2("span", { style: kicker(b), children: v.label }),
      /* @__PURE__ */ jsx2("div", { style: { ...tight, fontSize: fit(v.what, 24, 110), lineHeight: 1.1 }, children: v.what }),
      /* @__PURE__ */ jsxs("div", { style: { fontSize: 44, color: b.muted }, children: [
        v.by,
        v.year ? ` \xB7 ${v.year}` : ""
      ] }),
      /* @__PURE__ */ jsx2("span", { style: { fontSize: 40, fontWeight: 700, marginTop: 30 }, children: b.name })
    ] }) })
  },
  {
    id: "CN-062",
    name: "One feature, shown",
    goal: "Product",
    note: "real screenshot",
    slots: [text("tag", "Tag", 20, "New", true), text("name", "Feature", 34, "Sign from your phone", true), text("line", "One line", 90, "The client opens it, reads it and signs. Nothing to print.", true), { key: "screen", label: "Screenshot", max: 0, value: "", image: true }],
    render: ({ b, v }) => /* @__PURE__ */ jsxs("div", { style: { ...fill, padding: `${PAD}px ${PAD}px 0` }, children: [
      /* @__PURE__ */ jsx2("span", { style: { alignSelf: "flex-start", background: b.accent, color: b.onAccent, borderRadius: 999, padding: "10px 30px", fontSize: 34, fontWeight: 700 }, children: v.tag }),
      /* @__PURE__ */ jsx2("div", { style: { ...tight, fontSize: fit(v.name, 18, 120), marginTop: 26 }, children: v.name }),
      /* @__PURE__ */ jsx2("div", { style: { fontSize: fit(v.line, 60, 48), lineHeight: 1.3, color: b.muted, marginTop: 20 }, children: v.line }),
      /* @__PURE__ */ jsx2("div", { style: { flex: 1, minHeight: 200, marginTop: 50, borderRadius: "34px 34px 0 0", background: "#fff", overflow: "hidden", boxShadow: "0 -20px 80px rgba(0,0,0,.25)", display: "grid", placeItems: "center" }, children: v.screen ? /* @__PURE__ */ jsx2("img", { src: v.screen, alt: "", style: { width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" } }) : /* @__PURE__ */ jsx2("span", { style: { fontSize: 40, color: "#9aa0aa", fontFamily: SYSTEM }, children: "Your screen here" }) })
    ] })
  },
  {
    id: "CN-063",
    name: "Two plans",
    goal: "Product",
    note: "your real prices",
    slots: [text("title", "Title", 40, "Two ways to start", true), text("a", "Plan 1", 18, "Basic", true), text("ap", "Price 1", 12, "\u20AC \u2014", true), text("al", "For whom 1", 50, "For getting started."), text("b", "Plan 2", 18, "Complete", true), text("bp", "Price 2", 12, "\u20AC \u2014", true), text("bl", "For whom 2", 50, "For full, hands-on support.")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs("div", { style: center, children: [
      /* @__PURE__ */ jsx2("div", { style: { ...tight, fontSize: fit(v.title, 22, 96) }, children: v.title }),
      /* @__PURE__ */ jsx2("div", { style: { display: "flex", gap: 30, marginTop: 60 }, children: [[v.a, v.ap, v.al, false], [v.b, v.bp, v.bl, true]].map(([name, price, line, on]) => /* @__PURE__ */ jsxs("div", { style: { flex: 1, borderRadius: 34, padding: "48px 40px", background: on ? b.accent : b.bubble, color: on ? b.onAccent : b.ink }, children: [
        /* @__PURE__ */ jsx2("div", { style: { fontSize: 44, fontWeight: 700 }, children: name }),
        /* @__PURE__ */ jsx2("div", { style: { ...tight, fontSize: fit(String(price), 6, 120), marginTop: 20 }, children: price }),
        /* @__PURE__ */ jsx2("div", { style: { fontSize: 36, lineHeight: 1.3, marginTop: 22, opacity: 0.85 }, children: line })
      ] }, String(name))) })
    ] })
  },
  {
    id: "CN-064",
    name: "How it works, in a line",
    goal: "Product",
    slots: [text("title", "Title", 30, "How it works", true), text("s1", "Step 1", 22, "You write to us", true), text("s2", "Step 2", 22, "We call you", true), text("s3", "Step 3", 22, "You start", true)],
    render: ({ b, v }) => /* @__PURE__ */ jsxs("div", { style: center, children: [
      /* @__PURE__ */ jsx2("span", { style: kicker(b), children: v.title }),
      /* @__PURE__ */ jsx2("div", { style: { display: "flex", flexDirection: "column", gap: 18, marginTop: 50 }, children: [v.s1, v.s2, v.s3].map((step, i) => /* @__PURE__ */ jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 18 }, children: [
        /* @__PURE__ */ jsxs("div", { style: { display: "flex", alignItems: "center", gap: 34, background: i === 2 ? b.accent : b.bubble, color: i === 2 ? b.onAccent : b.ink, borderRadius: 34, padding: "40px 46px" }, children: [
          /* @__PURE__ */ jsx2("span", { style: { fontSize: 60, fontWeight: 800, opacity: 0.6 }, children: i + 1 }),
          /* @__PURE__ */ jsx2("span", { style: { ...tight, fontSize: fit(step, 14, 96) }, children: step })
        ] }),
        i < 2 && /* @__PURE__ */ jsx2("span", { style: { fontSize: 60, textAlign: "center", color: b.muted, lineHeight: 0.8 }, children: "\u2193" })
      ] }, i)) })
    ] })
  },
  {
    id: "CN-065",
    name: "Link card",
    goal: "Product",
    slots: [text("line", "Invitation", 34, "Try it now", true), text("url", "Address", 34, "yoursite.com/try", true), text("hint", "Under it", 50, "Two minutes, from your phone.")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs("div", { style: spread, children: [
      /* @__PURE__ */ jsx2("span", { style: { fontSize: 40, fontWeight: 700 }, children: b.name }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx2("div", { style: { fontSize: 56, color: b.muted }, children: v.line }),
        /* @__PURE__ */ jsx2("div", { style: { ...tight, fontSize: fit(v.url, 9, 130), color: b.statInk, marginTop: 14, wordBreak: "break-all" }, children: v.url })
      ] }),
      /* @__PURE__ */ jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 42 }, children: [
        /* @__PURE__ */ jsx2("span", { style: { color: b.muted }, children: v.hint }),
        /* @__PURE__ */ jsx2("span", { style: { fontSize: 110, lineHeight: 1, color: b.statInk }, children: "\u2197" })
      ] })
    ] })
  },
  {
    id: "CN-066",
    name: "Invitation to a call",
    goal: "Product",
    slots: [text("title", "Title", 34, "A short call", true), text("b1", "First", 50, "We look at how you work today", true), text("b2", "Then", 50, "We show you what would change"), text("b3", "Last", 50, "You decide whether to go ahead"), text("cta", "Button", 26, "Book the call", true)],
    render: ({ b, v }) => /* @__PURE__ */ jsxs("div", { style: spread, children: [
      /* @__PURE__ */ jsx2("div", { style: { ...tight, fontSize: fit(v.title, 18, 124) }, children: v.title }),
      /* @__PURE__ */ jsx2("div", { style: { display: "flex", flexDirection: "column", gap: 30 }, children: lines(v, ["b1", "b2", "b3"]).map((line, i) => /* @__PURE__ */ jsxs("div", { style: { display: "flex", gap: 28, alignItems: "baseline", fontSize: fit(line, 34, 54), lineHeight: 1.2 }, children: [
        /* @__PURE__ */ jsxs("span", { style: { color: b.statInk, fontWeight: 800 }, children: [
          i + 1,
          "."
        ] }),
        line
      ] }, i)) }),
      /* @__PURE__ */ jsxs("span", { style: { alignSelf: "flex-start", background: b.accent, color: b.onAccent, borderRadius: 999, padding: "30px 54px", fontSize: 46, fontWeight: 700 }, children: [
        v.cta,
        " \u2192"
      ] })
    ] })
  },
  {
    id: "CN-067",
    name: "What is new",
    goal: "Product",
    note: "for product updates",
    slots: [text("tag", "When", 30, "New in November", true), text("n1", "New 1", 50, "Quotes you can sign by phone", true), text("n2", "New 2", 50, "Reminders that send themselves"), text("n3", "New 3", 50, "One-click export")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs("div", { style: center, children: [
      /* @__PURE__ */ jsx2("span", { style: { alignSelf: "flex-start", background: b.accent, color: b.onAccent, borderRadius: 16, padding: "12px 30px", fontSize: 38, fontWeight: 700 }, children: v.tag }),
      /* @__PURE__ */ jsx2("div", { style: { display: "flex", flexDirection: "column", marginTop: 50 }, children: lines(v, ["n1", "n2", "n3"]).map((line, i) => /* @__PURE__ */ jsxs("div", { style: { display: "flex", gap: 30, alignItems: "center", padding: "38px 0", borderTop: `4px solid ${b.bubble}` }, children: [
        /* @__PURE__ */ jsx2("span", { style: { fontSize: 60, color: b.statInk, fontWeight: 800, lineHeight: 1 }, children: "+" }),
        /* @__PURE__ */ jsx2("span", { style: { fontSize: fit(line, 30, 62), fontWeight: 700, lineHeight: 1.15 }, children: line })
      ] }, i)) })
    ] })
  },
  {
    id: "CN-068",
    name: "What is coming",
    goal: "Product",
    slots: [text("title", "Title", 30, "What\u2019s coming", true), text("now", "Now", 40, "Sign from your phone", true), text("next", "Soon", 40, "Payments", true), text("later", "Later", 40, "Team app", true)],
    render: ({ b, v }) => /* @__PURE__ */ jsxs("div", { style: center, children: [
      /* @__PURE__ */ jsx2("div", { style: { ...tight, fontSize: fit(v.title, 14, 130) }, children: v.title }),
      /* @__PURE__ */ jsx2("div", { style: { display: "flex", flexDirection: "column", gap: 26, marginTop: 60 }, children: [["Now", v.now], ["Soon", v.next], ["Later", v.later]].map(([label, line], i) => /* @__PURE__ */ jsxs("div", { style: { display: "flex", alignItems: "center", gap: 34, borderRadius: 30, padding: "38px 42px", background: i === 0 ? b.accent : b.bubble, color: i === 0 ? b.onAccent : b.ink, opacity: 1 - i * 0.18 }, children: [
        /* @__PURE__ */ jsx2("span", { style: { width: 190, fontSize: 36, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".08em", flex: "none" }, children: label }),
        /* @__PURE__ */ jsx2("span", { style: { fontSize: fit(line, 22, 58), fontWeight: 700, lineHeight: 1.15 }, children: line })
      ] }, label)) })
    ] })
  },
  {
    id: "CN-069",
    name: "Works with what you use",
    goal: "Product",
    note: "kinds of tools, or names you may show",
    slots: [text("title", "Title", 50, "Works with the tools you already use", true), ...["Email", "Calendar", "Sheets", "Invoices", "Chat"].map((tool, i) => text(`t${i + 1}`, `Tool ${i + 1}`, 18, tool, i === 0))],
    render: ({ b, v }) => /* @__PURE__ */ jsxs("div", { style: spread, children: [
      /* @__PURE__ */ jsx2("div", { style: { ...tight, fontSize: fit(v.title, 26, 104), lineHeight: 1.08 }, children: v.title }),
      /* @__PURE__ */ jsx2("div", { style: { display: "flex", flexWrap: "wrap", gap: 24 }, children: lines(v, ["t1", "t2", "t3", "t4", "t5"]).map((tool, i) => /* @__PURE__ */ jsx2("span", { style: { border: `5px solid ${b.statInk}`, borderRadius: 999, padding: "26px 46px", fontSize: 50, fontWeight: 700 }, children: tool }, i)) }),
      /* @__PURE__ */ jsx2("span", { style: { fontSize: 38, fontWeight: 700 }, children: b.name })
    ] })
  },
  {
    id: "CN-070",
    name: "Who it is for",
    goal: "Product",
    slots: [text("who", "For whom", 40, "For anyone working solo", true), text("p1", "Sign 1", 50, "You do everything yourself", true), text("p2", "Sign 2", 50, "Clients message at all hours"), text("p3", "Sign 3", 50, "Invoices wait until evening")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs("div", { style: spread, children: [
      /* @__PURE__ */ jsx2("span", { style: kicker(b), children: "It\u2019s for you if" }),
      /* @__PURE__ */ jsx2("div", { style: { display: "flex", flexDirection: "column", gap: 34 }, children: lines(v, ["p1", "p2", "p3"]).map((line, i) => /* @__PURE__ */ jsxs("div", { style: { display: "flex", gap: 30, alignItems: "center", fontSize: fit(line, 30, 62), lineHeight: 1.15, fontWeight: 700 }, children: [
        /* @__PURE__ */ jsx2("span", { style: { width: 70, height: 70, borderRadius: 18, background: b.accent, color: b.onAccent, display: "grid", placeItems: "center", fontSize: 46, flex: "none" }, children: "\u2713" }),
        line
      ] }, i)) }),
      /* @__PURE__ */ jsx2("div", { style: { ...tight, fontSize: fit(v.who, 22, 96), color: b.statInk }, children: v.who })
    ] })
  },
  {
    id: "CN-071",
    name: "Expectation, reality",
    goal: "Contrast",
    slots: [text("e", "Expectation", 70, "I send the quote and they reply.", true), text("r", "Reality", 70, "Three follow-ups and an \u201CI\u2019ll get back to you.\u201D", true)],
    render: ({ b, v }) => /* @__PURE__ */ jsx2("div", { style: fill, children: [["Expectation", v.e, false], ["Reality", v.r, true]].map(([label, line, on]) => /* @__PURE__ */ jsxs("div", { style: { flex: 1, padding: PAD, display: "flex", flexDirection: "column", justifyContent: "center", background: on ? b.accent : "transparent", color: on ? b.onAccent : b.ink }, children: [
      /* @__PURE__ */ jsx2("span", { style: { fontSize: 34, fontWeight: 700, letterSpacing: ".09em", textTransform: "uppercase", opacity: 0.7 }, children: label }),
      /* @__PURE__ */ jsx2("div", { style: { ...tight, fontSize: fit(String(line), 34, 96), lineHeight: 1.1, marginTop: 18 }, children: line })
    ] }, String(label))) })
  },
  {
    id: "CN-072",
    name: "If you wait",
    goal: "Contrast",
    slots: [text("title", "Title", 26, "If you wait", true), text("a", "Today", 50, "Today: one enquiry left unanswered", true), text("b", "Then", 50, "In a month: it\u2019s the norm", true), text("c", "In the end", 50, "In a year: they stop writing", true)],
    render: ({ b, v }) => /* @__PURE__ */ jsxs("div", { style: center, children: [
      /* @__PURE__ */ jsx2("div", { style: { ...tight, fontSize: fit(v.title, 12, 150) }, children: v.title }),
      /* @__PURE__ */ jsx2("div", { style: { display: "flex", flexDirection: "column", marginTop: 60, borderLeft: `10px solid ${b.bubble}`, marginLeft: 20 }, children: [v.a, v.b, v.c].map((line, i) => /* @__PURE__ */ jsxs("div", { style: { position: "relative", padding: "30px 0 30px 54px", fontSize: fit(line, 30, 50 + i * 12), lineHeight: 1.15, fontWeight: i === 2 ? 800 : 500, color: i === 2 ? b.statInk : b.ink }, children: [
        /* @__PURE__ */ jsx2("span", { style: { position: "absolute", left: -26, top: "50%", width: 42, height: 42, marginTop: -21, borderRadius: "50%", background: i === 2 ? b.statInk : b.muted } }),
        line
      ] }, i)) })
    ] })
  },
  {
    id: "CN-073",
    name: "Costs you, leaves you",
    goal: "Contrast",
    slots: [text("l", "Left title", 20, "It costs you", true), text("l1", "Left 1", 40, "One hour of analysis", true), text("l2", "Left 2", 40, "A one-week trial"), text("r", "Right title", 20, "You keep", true), text("r1", "Right 1", 40, "Quotes that send themselves", true), text("r2", "Right 2", 40, "Your evenings back")],
    render: ({ b, v }) => /* @__PURE__ */ jsx2("div", { style: { ...fill, padding: PAD, gap: 30, justifyContent: "center" }, children: [[v.l, lines(v, ["l1", "l2"]), false], [v.r, lines(v, ["r1", "r2"]), true]].map(([title2, list3, on]) => /* @__PURE__ */ jsxs("div", { style: { borderRadius: 36, padding: "50px 50px", background: on ? b.accent : b.bubble, color: on ? b.onAccent : b.ink }, children: [
      /* @__PURE__ */ jsx2("div", { style: { fontSize: 40, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".09em", opacity: 0.75 }, children: title2 }),
      list3.map((line, i) => /* @__PURE__ */ jsx2("div", { style: { fontSize: fit(line, 26, on ? 70 : 54), fontWeight: 700, lineHeight: 1.15, marginTop: 22 }, children: line }, i))
    ] }, String(title2))) })
  },
  {
    id: "CN-074",
    name: "Meme",
    goal: "Contrast",
    note: "your own picture",
    slots: [text("top", "Top line", 50, "Me sending the quote", true), text("bottom", "Bottom line", 60, "The client opening it three weeks later", true), { key: "photo", label: "Picture", max: 0, value: "", image: true }],
    render: ({ b, v }) => /* @__PURE__ */ jsxs("div", { style: fill, children: [
      /* @__PURE__ */ jsx2("div", { style: { padding: `${PAD - 18}px ${PAD}px 34px`, ...tight, fontSize: fit(v.top, 26, 84), lineHeight: 1.1, textAlign: "center" }, children: v.top }),
      /* @__PURE__ */ jsx2("div", { style: { flex: 1, minHeight: 0, background: b.bubble, display: "grid", placeItems: "center", overflow: "hidden" }, children: v.photo ? /* @__PURE__ */ jsx2("img", { src: v.photo, alt: "", style: { width: "100%", height: "100%", objectFit: "cover" } }) : /* @__PURE__ */ jsx2("span", { style: { fontSize: 40, color: b.muted }, children: "Your picture" }) }),
      /* @__PURE__ */ jsx2("div", { style: { padding: `34px ${PAD}px ${PAD - 18}px`, ...tight, fontSize: fit(v.bottom, 26, 84), lineHeight: 1.1, textAlign: "center" }, children: v.bottom })
    ] })
  },
  {
    id: "CN-075",
    name: "Where we meet",
    goal: "Contrast",
    slots: [text("a", "Left circle", 30, "What you need", true), text("b", "Right circle", 30, "What we do best", true), text("mid", "In the middle", 14, "Us", true)],
    render: ({ b, v }) => /* @__PURE__ */ jsx2("div", { style: { ...center, alignItems: "center" }, children: /* @__PURE__ */ jsxs("div", { style: { position: "relative", width: 924, height: 600 }, children: [
      [[0, v.a, "left"], [364, v.b, "right"]].map(([left, label, side]) => /* @__PURE__ */ jsx2("div", { style: { position: "absolute", left: Number(left), top: 20, width: 560, height: 560, borderRadius: "50%", border: `8px solid ${b.statInk}`, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: side === "left" ? "flex-start" : "flex-end", padding: 50 }, children: /* @__PURE__ */ jsx2("span", { style: { width: 230, fontSize: fit(String(label), 16, 44), fontWeight: 700, lineHeight: 1.15, textAlign: side === "left" ? "left" : "right" }, children: label }) }, String(side))),
      /* @__PURE__ */ jsx2("span", { style: { position: "absolute", left: 364, top: 20, width: 196, height: 560, display: "grid", placeItems: "center", fontSize: fit(v.mid, 5, 76), fontWeight: 800, color: b.statInk }, children: v.mid })
    ] }) })
  },
  {
    id: "CN-076",
    name: "From here to there",
    goal: "Contrast",
    slots: [text("title", "Title", 24, "From here to there", true), text("s1", "Where you are", 44, "Today: all by hand", true), text("s2", "Step", 44, "One place for every enquiry", true), text("s3", "Step", 44, "Replies that send themselves"), text("s4", "Where you get", 44, "You choosing your clients", true)],
    render: ({ b, v }) => {
      const steps = lines(v, ["s1", "s2", "s3", "s4"]);
      return /* @__PURE__ */ jsxs("div", { style: center, children: [
        /* @__PURE__ */ jsx2("span", { style: kicker(b), children: v.title }),
        /* @__PURE__ */ jsx2("div", { style: { display: "flex", flexDirection: "column-reverse", gap: 22, marginTop: 50 }, children: steps.map((step, i) => /* @__PURE__ */ jsx2("div", { style: { marginLeft: i * 70, borderRadius: 26, padding: "34px 40px", background: i === steps.length - 1 ? b.accent : b.bubble, color: i === steps.length - 1 ? b.onAccent : b.ink, fontSize: fit(step, 26, 54), fontWeight: 700, lineHeight: 1.15 }, children: step }, i)) })
      ] });
    }
  },
  {
    id: "CN-077",
    name: "Where we stand",
    goal: "Contrast",
    slots: [text("left", "One end", 22, "Off the shelf", true), text("right", "Other end", 22, "Custom-built", true), text("mark", "The mark", 26, "We are here", true), text("where", "Position, 0 to 100", 3, "72", true), text("line", "Under it", 80, "Start from a ready base. We adapt it to how you work.")],
    render: ({ b, v }) => {
      const at = Math.min(100, Math.max(0, Number(v.where) || 0));
      return /* @__PURE__ */ jsxs("div", { style: center, children: [
        /* @__PURE__ */ jsxs("div", { style: { position: "relative", height: 190 }, children: [
          /* @__PURE__ */ jsx2("span", { style: { position: "absolute", left: `${at}%`, top: 0, transform: `translateX(-${at}%)`, background: b.accent, color: b.onAccent, borderRadius: 20, padding: "18px 34px", fontSize: 44, fontWeight: 700, whiteSpace: "nowrap" }, children: v.mark }),
          /* @__PURE__ */ jsx2("span", { style: { position: "absolute", left: 0, right: 0, bottom: 20, height: 18, borderRadius: 9, background: b.bubble } }),
          /* @__PURE__ */ jsx2("span", { style: { position: "absolute", left: `${at}%`, bottom: 0, width: 58, height: 58, marginLeft: -29, borderRadius: "50%", background: b.statInk, border: `8px solid ${b.bg}`, boxSizing: "border-box" } })
        ] }),
        /* @__PURE__ */ jsxs("div", { style: { display: "flex", justifyContent: "space-between", gap: 30, fontSize: 44, fontWeight: 700, marginTop: 26 }, children: [
          /* @__PURE__ */ jsx2("span", { children: v.left }),
          /* @__PURE__ */ jsx2("span", { style: { textAlign: "right" }, children: v.right })
        ] }),
        /* @__PURE__ */ jsx2("div", { style: { fontSize: fit(v.line, 50, 56), lineHeight: 1.25, color: b.muted, marginTop: 80 }, children: v.line })
      ] });
    }
  }
];

// src/concepts-extra.tsx
import { jsx as jsx3, jsxs as jsxs2 } from "react/jsx-runtime";
var MONO = "ui-monospace, Consolas, monospace";
var chip = (b) => ({ alignSelf: "flex-start", background: b.accent, color: b.onAccent, borderRadius: 999, padding: "14px 34px", fontSize: 34, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase" });
var button = (b) => ({ display: "inline-block", background: b.accent, color: b.onAccent, borderRadius: 22, padding: "28px 48px", fontSize: 44, fontWeight: 700 });
var box = (b, on = false) => ({ background: on ? b.accent : b.bubble, color: on ? b.onAccent : b.ink, borderRadius: 26, boxSizing: "border-box" });
var column = { display: "flex", flexDirection: "column" };
var WAVE = [30, 60, 90, 50, 110, 70, 40, 95, 120, 60, 35, 80, 100, 55, 30, 70, 90, 45, 65, 30];
var EXTRA_CONCEPTS = [
  // Offer
  {
    id: "CN-078",
    name: "Countdown",
    goal: "Offer",
    note: "only with a real closing date",
    slots: [text("label", "Label", 30, "Sign-ups close in", true), text("d", "Days", 3, "\u2014", true), text("h", "Hours", 3, "\u2014", true), text("m", "Minutes", 3, "\u2014", true), text("line", "Line", 70, "Then we start again with the next group.")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: spread, children: [
      /* @__PURE__ */ jsx3("span", { style: kicker(b), children: v.label }),
      /* @__PURE__ */ jsx3("div", { style: { display: "flex", gap: 28 }, children: [{ n: v.d, unit: "days" }, { n: v.h, unit: "hours" }, { n: v.m, unit: "minutes" }].map((each) => /* @__PURE__ */ jsxs2("div", { style: { ...box(b), flex: 1, padding: "50px 0 40px", textAlign: "center" }, children: [
        /* @__PURE__ */ jsx3("div", { style: { ...tight, fontSize: 190, fontFamily: MONO, color: b.statInk }, children: each.n }),
        /* @__PURE__ */ jsx3("div", { style: { fontSize: 36, color: b.muted, marginTop: 10 }, children: each.unit })
      ] }, each.unit)) }),
      /* @__PURE__ */ jsx3("div", { style: { fontSize: fit(v.line, 40, 56), lineHeight: 1.25, fontWeight: 700 }, children: v.line })
    ] })
  },
  {
    id: "CN-079",
    name: "Bundle",
    goal: "Offer",
    note: "your real price",
    slots: [text("title", "Title", 24, "All in one", true), text("i1", "Item 1", 26, "The website", true), text("i2", "Item 2", 26, "The copy", true), text("i3", "Item 3", 26, "The photos"), text("price", "Price", 10, "\u20AC \u2014", true), text("line", "Line", 60, "One quote, one delivery.")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: spread, children: [
      /* @__PURE__ */ jsx3("span", { style: kicker(b), children: v.title }),
      /* @__PURE__ */ jsx3("div", { style: { ...column, gap: 18 }, children: lines(v, ["i1", "i2", "i3"]).map((item, i) => /* @__PURE__ */ jsxs2("div", { style: { display: "flex", alignItems: "center", gap: 28 }, children: [
        /* @__PURE__ */ jsx3("span", { style: { width: 70, fontSize: 70, fontWeight: 700, color: b.statInk, textAlign: "center" }, children: i ? "+" : "" }),
        /* @__PURE__ */ jsx3("span", { style: { ...box(b), flex: 1, padding: "34px 40px", fontSize: fit(item, 22, 62), fontWeight: 700 }, children: item })
      ] }, i)) }),
      /* @__PURE__ */ jsxs2("div", { style: { display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 30, borderTop: `6px solid ${b.ink}`, paddingTop: 34 }, children: [
        /* @__PURE__ */ jsx3("span", { style: { fontSize: fit(v.line, 30, 44), lineHeight: 1.25, color: b.muted }, children: v.line }),
        /* @__PURE__ */ jsx3("span", { style: { ...tight, fontSize: 120, color: b.statInk, whiteSpace: "nowrap" }, children: v.price })
      ] })
    ] })
  },
  {
    id: "CN-080",
    name: "Early price",
    goal: "Offer",
    note: "real prices and a real date",
    slots: [text("label", "Label", 26, "Launch price", true), text("until", "Until", 22, "Until [date]", true), text("early", "Early price", 10, "\u20AC \u2014", true), text("after", "After", 14, "After", true), text("full", "Full price", 10, "\u20AC \u2014", true), text("line", "Line", 60, "Same programme, same support.")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: spread, children: [
      /* @__PURE__ */ jsx3("span", { style: kicker(b), children: v.label }),
      /* @__PURE__ */ jsxs2("div", { style: { ...column, gap: 24 }, children: [
        /* @__PURE__ */ jsxs2("div", { style: { ...box(b, true), borderRadius: 32, padding: "48px 50px", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 24 }, children: [
          /* @__PURE__ */ jsx3("span", { style: { fontSize: fit(v.until, 16, 54), fontWeight: 700 }, children: v.until }),
          /* @__PURE__ */ jsx3("span", { style: { ...tight, fontSize: 150, whiteSpace: "nowrap" }, children: v.early })
        ] }),
        /* @__PURE__ */ jsxs2("div", { style: { border: `5px solid ${b.bubble}`, borderRadius: 32, padding: "40px 50px", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 24, color: b.muted }, children: [
          /* @__PURE__ */ jsx3("span", { style: { fontSize: 50, fontWeight: 600 }, children: v.after }),
          /* @__PURE__ */ jsx3("span", { style: { ...tight, fontSize: 100, whiteSpace: "nowrap" }, children: v.full })
        ] })
      ] }),
      /* @__PURE__ */ jsx3("div", { style: { fontSize: fit(v.line, 40, 52), lineHeight: 1.25, fontWeight: 700 }, children: v.line })
    ] })
  },
  {
    id: "CN-081",
    name: "Places left",
    goal: "Offer",
    note: "only the real number",
    slots: [text("label", "Label", 24, "Places left", true), text("number", "Number", 3, "\u2014", true), text("line", "Line", 80, "We work with every client in person, so places are few."), text("cta", "Button", 22, "Book yours")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: { ...spread, alignItems: "center", textAlign: "center" }, children: [
      /* @__PURE__ */ jsx3("span", { style: kicker(b), children: v.label }),
      /* @__PURE__ */ jsx3("span", { style: { ...tight, width: 500, height: 500, boxSizing: "border-box", borderRadius: "50%", border: `26px solid ${b.accent}`, display: "grid", placeItems: "center", fontSize: fit(v.number, 2, 290) }, children: v.number }),
      /* @__PURE__ */ jsxs2("div", { children: [
        /* @__PURE__ */ jsx3("div", { style: { fontSize: fit(v.line, 44, 50), lineHeight: 1.25 }, children: v.line }),
        v.cta && /* @__PURE__ */ jsx3("div", { style: { ...button(b), marginTop: 34 }, children: v.cta })
      ] })
    ] })
  },
  {
    id: "CN-082",
    name: "Free trial",
    goal: "Offer",
    note: "say only what your trial really includes",
    slots: [text("label", "Label", 24, "Free trial", true), text("title", "Title", 60, "Try it with your real clients.", true), text("l1", "Line 1", 34, "No card required"), text("l2", "Line 2", 34, "Cancel anytime"), text("l3", "Line 3", 34, "Your data stays yours"), text("cta", "Button", 22, "Start your trial", true)],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: spread, children: [
      /* @__PURE__ */ jsx3("span", { style: chip(b), children: v.label }),
      /* @__PURE__ */ jsx3("div", { style: { ...tight, fontSize: fit(v.title, 30, 124), lineHeight: 1.06 }, children: v.title }),
      /* @__PURE__ */ jsx3("div", { style: { ...column, gap: 20 }, children: lines(v, ["l1", "l2", "l3"]).map((line, i) => /* @__PURE__ */ jsxs2("div", { style: { display: "flex", alignItems: "center", gap: 24, fontSize: 46 }, children: [
        /* @__PURE__ */ jsx3("span", { style: { color: b.statInk, fontWeight: 800 }, children: "\u2713" }),
        line
      ] }, i)) }),
      /* @__PURE__ */ jsx3("div", { children: /* @__PURE__ */ jsx3("span", { style: button(b), children: v.cta }) })
    ] })
  },
  {
    id: "CN-083",
    name: "What is inside",
    goal: "Offer",
    note: "only what is really included",
    slots: [text("title", "Title", 28, "What\u2019s inside", true), text("i1", "Item 1", 40, "Recorded lessons", true), text("i2", "Item 2", 40, "Templates to copy", true), text("i3", "Item 3", 40, "One group call a month"), text("i4", "Item 4", 40, "Answers to your questions"), text("foot", "Last line", 50, "All included in the price.")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: spread, children: [
      /* @__PURE__ */ jsx3("div", { style: { ...tight, fontSize: fit(v.title, 18, 110) }, children: v.title }),
      /* @__PURE__ */ jsx3("div", { style: { ...column, gap: 16 }, children: lines(v, ["i1", "i2", "i3", "i4"]).map((item, i) => /* @__PURE__ */ jsxs2("div", { style: { ...box(b), display: "flex", alignItems: "center", gap: 28, padding: "28px 34px" }, children: [
        /* @__PURE__ */ jsx3("span", { style: { width: 70, height: 70, flex: "none", borderRadius: "50%", background: b.accent, color: b.onAccent, display: "grid", placeItems: "center", fontSize: 50, fontWeight: 800 }, children: "+" }),
        /* @__PURE__ */ jsx3("span", { style: { fontSize: fit(item, 26, 48), fontWeight: 600, lineHeight: 1.15 }, children: item })
      ] }, i)) }),
      /* @__PURE__ */ jsx3("div", { style: { fontSize: 46, fontWeight: 700, color: b.statInk }, children: v.foot })
    ] })
  },
  {
    id: "CN-084",
    name: "Waiting list",
    goal: "Offer",
    slots: [text("label", "Label", 24, "Waiting list", true), text("title", "Title", 80, "We open to a few at a time. Want to be first in line?", true), text("field", "In the field", 28, "you@email.com", true), text("button", "Button", 16, "Notify me", true)],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: spread, children: [
      /* @__PURE__ */ jsx3("span", { style: kicker(b), children: v.label }),
      /* @__PURE__ */ jsx3("div", { style: { ...tight, fontSize: fit(v.title, 40, 118), lineHeight: 1.08 }, children: v.title }),
      /* @__PURE__ */ jsxs2("div", { style: { display: "flex", background: "#fff", borderRadius: 26, padding: 14, gap: 14, boxShadow: "0 20px 60px rgba(0,0,0,.2)" }, children: [
        /* @__PURE__ */ jsx3("span", { style: { flex: 1, minWidth: 0, padding: "26px 26px", fontSize: 42, color: "#9aa0aa", overflow: "hidden", whiteSpace: "nowrap" }, children: v.field }),
        /* @__PURE__ */ jsx3("span", { style: { background: b.accent, color: b.onAccent, borderRadius: 18, padding: "26px 40px", fontSize: 42, fontWeight: 700, whiteSpace: "nowrap" }, children: v.button })
      ] })
    ] })
  },
  {
    id: "CN-085",
    name: "Free guide",
    goal: "Offer",
    slots: [text("tag", "Tag", 14, "Free", true), text("kind", "On the cover", 22, "Guide", true), text("title", "Title of the guide", 60, "The quote clients sign from their phone", true), text("line", "Line", 50, "A coffee-break read."), text("cta", "Call to action", 30, "Get it from the link")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: { ...spread, alignItems: "center" }, children: [
      /* @__PURE__ */ jsx3("span", { style: { ...chip(b), alignSelf: "flex-end" }, children: v.tag }),
      /* @__PURE__ */ jsxs2("div", { style: { ...column, width: 500, minHeight: 540, background: b.ink, color: b.bg, borderRadius: "10px 26px 26px 10px", borderLeft: `34px solid ${b.accent}`, padding: "54px 46px", boxSizing: "border-box", transform: "rotate(-4deg)", boxShadow: "0 40px 90px rgba(0,0,0,.35)", justifyContent: "space-between" }, children: [
        /* @__PURE__ */ jsx3("span", { style: { fontSize: 32, letterSpacing: ".12em", textTransform: "uppercase", fontWeight: 700 }, children: v.kind }),
        /* @__PURE__ */ jsx3("span", { style: { ...tight, fontSize: fit(v.title, 30, 80), lineHeight: 1.08 }, children: v.title }),
        /* @__PURE__ */ jsx3("span", { style: { fontSize: 32 }, children: b.name })
      ] }),
      /* @__PURE__ */ jsxs2("div", { style: { textAlign: "center" }, children: [
        /* @__PURE__ */ jsx3("div", { style: { fontSize: fit(v.line, 36, 44), color: b.muted }, children: v.line }),
        /* @__PURE__ */ jsx3("div", { style: { fontSize: 50, fontWeight: 700, marginTop: 14 }, children: v.cta })
      ] })
    ] })
  },
  {
    id: "CN-086",
    name: "Ticket",
    goal: "Offer",
    note: "the real date and time",
    slots: [text("kind", "Kind of event", 26, "Online workshop", true), text("title", "Title", 50, "Quotes that get signed", true), text("date", "Date", 12, "[date]", true), text("time", "Time", 10, "[time]"), text("cta", "Call to action", 34, "Sign up via the link")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: center, children: [
      /* @__PURE__ */ jsxs2("div", { style: { display: "flex", background: b.accent, color: b.onAccent, borderRadius: 36, position: "relative", minHeight: 460 }, children: [
        /* @__PURE__ */ jsxs2("div", { style: { ...column, flex: 1, minWidth: 0, padding: "56px 50px", justifyContent: "space-between", gap: 30 }, children: [
          /* @__PURE__ */ jsx3("span", { style: { fontSize: 34, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase" }, children: v.kind }),
          /* @__PURE__ */ jsx3("span", { style: { ...tight, fontSize: fit(v.title, 22, 96), lineHeight: 1.06 }, children: v.title })
        ] }),
        /* @__PURE__ */ jsxs2("div", { style: { ...column, width: 290, flex: "none", boxSizing: "border-box", borderLeft: `6px dashed ${b.onAccent}`, padding: "56px 30px", justifyContent: "center", gap: 18, textAlign: "center" }, children: [
          /* @__PURE__ */ jsx3("span", { style: { fontSize: fit(v.date, 7, 62), fontWeight: 800 }, children: v.date }),
          /* @__PURE__ */ jsx3("span", { style: { fontSize: 44 }, children: v.time })
        ] }),
        ["top", "bottom"].map((side) => /* @__PURE__ */ jsx3("span", { style: { position: "absolute", right: 259, [side]: -34, width: 68, height: 68, borderRadius: "50%", background: b.bg } }, side))
      ] }),
      /* @__PURE__ */ jsx3("div", { style: { fontSize: 50, fontWeight: 700, marginTop: 60 }, children: v.cta })
    ] })
  },
  {
    id: "CN-087",
    name: "Bring a colleague",
    goal: "Offer",
    note: "what each one really gets",
    slots: [text("title", "Title", 30, "Refer a colleague", true), text("you", "For you", 44, "You get: [your reward]", true), text("them", "For them", 44, "They get: [their reward]", true), text("line", "Line", 50, "All it takes is your personal link.")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: spread, children: [
      /* @__PURE__ */ jsx3("div", { style: { ...tight, fontSize: fit(v.title, 18, 120) }, children: v.title }),
      /* @__PURE__ */ jsxs2("div", { style: { display: "flex", alignItems: "center" }, children: [
        /* @__PURE__ */ jsx3("span", { style: { width: 190, height: 190, flex: "none", borderRadius: "50%", background: b.accent, color: b.onAccent, display: "grid", placeItems: "center", fontSize: 64, fontWeight: 800 }, children: "You" }),
        /* @__PURE__ */ jsx3("span", { style: { flex: 1, borderTop: `8px dashed ${b.muted}`, margin: "0 24px" } }),
        /* @__PURE__ */ jsx3("span", { style: { width: 190, height: 190, flex: "none", boxSizing: "border-box", borderRadius: "50%", border: `8px solid ${b.accent}`, display: "grid", placeItems: "center", fontSize: 64, fontWeight: 800 }, children: "+1" })
      ] }),
      /* @__PURE__ */ jsxs2("div", { style: { ...column, gap: 18 }, children: [
        lines(v, ["you", "them"]).map((line, i) => /* @__PURE__ */ jsx3("div", { style: { ...box(b), padding: "30px 36px", fontSize: fit(line, 28, 46), fontWeight: 600 }, children: line }, i)),
        /* @__PURE__ */ jsx3("div", { style: { fontSize: 40, color: b.muted, marginTop: 8 }, children: v.line })
      ] })
    ] })
  },
  // Teach
  {
    id: "CN-088",
    name: "Tip",
    goal: "Teach",
    slots: [text("label", "Label", 20, "Tip", true), text("tip", "The tip", 70, "Put the price on the first screen.", true), text("why", "Why", 90, "If they can\u2019t find it, they don\u2019t ask. They leave.")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: spread, children: [
      /* @__PURE__ */ jsx3("span", { style: chip(b), children: v.label }),
      /* @__PURE__ */ jsx3("div", { style: { ...tight, fontSize: fit(v.tip, 34, 124), lineHeight: 1.08 }, children: v.tip }),
      /* @__PURE__ */ jsx3("div", { style: { borderLeft: `12px solid ${b.accent}`, paddingLeft: 34, fontSize: fit(v.why, 44, 54), lineHeight: 1.3, color: b.muted }, children: v.why })
    ] })
  },
  {
    id: "CN-089",
    name: "Cheat sheet",
    goal: "Teach",
    slots: [text("title", "Title", 40, "Quote words, explained", true), text("t1", "Word 1", 16, "Deposit", true), text("d1", "Meaning 1", 44, "What you pay to get started", true), text("t2", "Word 2", 16, "Balance", true), text("d2", "Meaning 2", 44, "What you pay on delivery", true), text("t3", "Word 3", 16, "Validity"), text("d3", "Meaning 3", 44, "How long the price holds"), text("t4", "Word 4", 16, "Revisions"), text("d4", "Meaning 4", 44, "How many changes are included")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: { ...center, gap: 44 }, children: [
      /* @__PURE__ */ jsx3("div", { style: { ...tight, fontSize: fit(v.title, 24, 92) }, children: v.title }),
      /* @__PURE__ */ jsx3("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }, children: [1, 2, 3, 4].filter((n) => v[`t${n}`]?.trim()).map((n) => /* @__PURE__ */ jsxs2("div", { style: { ...box(b), padding: "36px 34px", minHeight: 230 }, children: [
        /* @__PURE__ */ jsx3("div", { style: { fontSize: fit(v[`t${n}`], 10, 56), fontWeight: 800, color: b.statInk }, children: v[`t${n}`] }),
        /* @__PURE__ */ jsx3("div", { style: { fontSize: 38, lineHeight: 1.25, marginTop: 14 }, children: v[`d${n}`] })
      ] }, n)) })
    ] })
  },
  {
    id: "CN-090",
    name: "Formula",
    goal: "Teach",
    slots: [text("one", "First", 26, "Fast reply", true), text("two", "Second", 26, "Clear price", true), text("sum", "Result", 26, "Signed client", true), text("line", "Line", 50, "Everything else is extra.")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: center, children: [
      [{ sign: "", label: v.one, on: false }, { sign: "+", label: v.two, on: false }, { sign: "=", label: v.sum, on: true }].map((each, i) => /* @__PURE__ */ jsxs2("div", { style: { display: "flex", alignItems: "center", gap: 28, marginTop: i ? 20 : 0 }, children: [
        /* @__PURE__ */ jsx3("span", { style: { width: 80, flex: "none", fontSize: 96, fontWeight: 700, color: b.statInk, textAlign: "center", lineHeight: 1 }, children: each.sign }),
        /* @__PURE__ */ jsx3("span", { style: { ...box(b, each.on), flex: 1, padding: "44px 44px", fontSize: fit(each.label, 16, 70), fontWeight: 700 }, children: each.label })
      ] }, i)),
      v.line && /* @__PURE__ */ jsx3("div", { style: { fontSize: 46, color: b.muted, marginTop: 56, paddingLeft: 108 }, children: v.line })
    ] })
  },
  {
    id: "CN-091",
    name: "Pyramid",
    goal: "Teach",
    note: "the base comes first",
    slots: [text("title", "Title", 28, "Basics first", true), text("top", "Top", 18, "Selling", true), text("mid", "Middle", 24, "Being found", true), text("base", "Base", 30, "Knowing who you serve", true)],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: spread, children: [
      /* @__PURE__ */ jsx3("span", { style: kicker(b), children: v.title }),
      /* @__PURE__ */ jsx3("div", { style: { ...column, alignItems: "center", gap: 16 }, children: [{ label: v.top, width: "46%", on: true }, { label: v.mid, width: "72%", on: false }, { label: v.base, width: "100%", on: false }].map((each, i) => /* @__PURE__ */ jsx3("div", { style: { ...box(b, each.on), width: each.width, borderRadius: 22, padding: "54px 24px", textAlign: "center", fontSize: fit(each.label, 12, 58), fontWeight: 700 }, children: each.label }, i)) }),
      /* @__PURE__ */ jsx3("span", { style: { fontSize: 38, fontWeight: 700 }, children: b.name })
    ] })
  },
  {
    id: "CN-092",
    name: "Yes or no",
    goal: "Teach",
    slots: [text("q", "Question", 60, "Did the client reply within two days?", true), text("yes", "If yes", 40, "Send the contract.", true), text("no", "If no", 40, "Call them yourself, today.", true)],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: center, children: [
      /* @__PURE__ */ jsx3("div", { style: { ...box(b, true), ...tight, borderRadius: 30, padding: "50px 46px", textAlign: "center", fontSize: fit(v.q, 28, 84), lineHeight: 1.12 }, children: v.q }),
      /* @__PURE__ */ jsx3("div", { style: { display: "flex", justifyContent: "space-around", height: 90 }, children: [0, 1].map((i) => /* @__PURE__ */ jsx3("span", { style: { width: 8, background: b.muted } }, i)) }),
      /* @__PURE__ */ jsx3("div", { style: { display: "flex", gap: 24 }, children: [{ tag: "Yes", say: v.yes }, { tag: "No", say: v.no }].map((each) => /* @__PURE__ */ jsxs2("div", { style: { ...box(b), flex: 1, padding: "36px 34px" }, children: [
        /* @__PURE__ */ jsx3("div", { style: { fontSize: 40, fontWeight: 800, color: b.statInk }, children: each.tag }),
        /* @__PURE__ */ jsx3("div", { style: { fontSize: fit(each.say, 22, 52), lineHeight: 1.2, fontWeight: 600, marginTop: 12 }, children: each.say })
      ] }, each.tag)) })
    ] })
  },
  {
    id: "CN-093",
    name: "Two by two",
    goal: "Teach",
    slots: [text("title", "Title", 34, "Where to spend your time", true), text("y", "Up", 16, "Impact", true), text("x", "Across", 16, "Effort", true), text("a", "High, low", 20, "Do it now", true), text("b2", "High, high", 20, "Plan it", true), text("c", "Low, low", 20, "Delegate", true), text("d", "Low, high", 20, "Drop it", true)],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: { ...center, gap: 36 }, children: [
      /* @__PURE__ */ jsx3("div", { style: { ...tight, fontSize: fit(v.title, 22, 92) }, children: v.title }),
      /* @__PURE__ */ jsxs2("div", { style: { display: "flex", gap: 20 }, children: [
        /* @__PURE__ */ jsxs2("span", { style: { writingMode: "vertical-rl", transform: "rotate(180deg)", textAlign: "center", fontSize: 34, color: b.muted, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase" }, children: [
          v.y,
          " \u2192"
        ] }),
        /* @__PURE__ */ jsxs2("div", { style: { flex: 1 }, children: [
          /* @__PURE__ */ jsx3("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }, children: [v.a, v.b2, v.c, v.d].map((cell, i) => /* @__PURE__ */ jsx3("div", { style: { ...box(b, i === 0), minHeight: 240, padding: 30, display: "grid", placeItems: "center", textAlign: "center", fontSize: fit(cell, 10, 54), fontWeight: 700 }, children: cell }, i)) }),
          /* @__PURE__ */ jsxs2("div", { style: { textAlign: "center", marginTop: 20, fontSize: 34, color: b.muted, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase" }, children: [
            v.x,
            " \u2192"
          ] })
        ] })
      ] })
    ] })
  },
  {
    id: "CN-094",
    name: "Message to copy",
    goal: "Teach",
    slots: [text("title", "Title", 30, "Copy this message", true), text("body", "The message", 170, "Hi [name], here\u2019s the quote. It\u2019s valid until [date]. Any doubts? Reply here and I\u2019ll call you.", true), text("cta", "Call to action", 40, "Save this post for later")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: spread, children: [
      /* @__PURE__ */ jsx3("div", { style: { ...tight, fontSize: fit(v.title, 20, 96) }, children: v.title }),
      /* @__PURE__ */ jsx3("div", { style: { border: `6px dashed ${b.muted}`, borderRadius: 30, padding: "50px 46px", fontFamily: MONO, fontSize: fit(v.body, 100, 46), lineHeight: 1.45 }, children: v.body }),
      /* @__PURE__ */ jsx3("div", { style: { fontSize: 42, fontWeight: 700, color: b.statInk }, children: v.cta })
    ] })
  },
  {
    id: "CN-095",
    name: "Cover of a guide",
    goal: "Teach",
    note: "the first page of a carousel",
    slots: [text("label", "Label", 18, "Guide", true), text("title", "Title", 70, "How to write a quote that gets signed", true), text("sub", "Under the title", 60, "Step by step, with examples."), text("swipe", "Swipe", 12, "Swipe")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: spread, children: [
      /* @__PURE__ */ jsx3("span", { style: chip(b), children: v.label }),
      /* @__PURE__ */ jsxs2("div", { children: [
        /* @__PURE__ */ jsx3("div", { style: { ...tight, fontSize: fit(v.title, 28, 136), lineHeight: 1.04 }, children: v.title }),
        /* @__PURE__ */ jsx3("div", { style: { fontSize: 48, color: b.muted, marginTop: 30, lineHeight: 1.25 }, children: v.sub })
      ] }),
      /* @__PURE__ */ jsxs2("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
        /* @__PURE__ */ jsx3("span", { style: { fontSize: 38, fontWeight: 700 }, children: b.name }),
        /* @__PURE__ */ jsxs2("span", { style: { display: "flex", alignItems: "center", gap: 22, fontSize: 42, fontWeight: 700 }, children: [
          v.swipe,
          /* @__PURE__ */ jsx3("span", { style: { width: 96, height: 96, borderRadius: "50%", background: b.accent, color: b.onAccent, display: "grid", placeItems: "center", fontSize: 56 }, children: "\u2192" })
        ] })
      ] })
    ] })
  },
  {
    id: "CN-096",
    name: "One step",
    goal: "Teach",
    note: "a page inside a guide",
    slots: [text("n", "Number", 2, "1", true), text("title", "Title", 40, "Put the price at the top", true), text("body", "Text", 120, "It\u2019s the first thing people look for. If it\u2019s missing, they assume the worst.", true), text("next", "What comes next", 34, "Next: the deadline")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: spread, children: [
      /* @__PURE__ */ jsx3("div", { style: { ...tight, fontSize: 420, lineHeight: 0.8, color: "transparent", WebkitTextStroke: `10px ${b.statInk}` }, children: v.n }),
      /* @__PURE__ */ jsxs2("div", { children: [
        /* @__PURE__ */ jsx3("div", { style: { ...tight, fontSize: fit(v.title, 20, 104) }, children: v.title }),
        /* @__PURE__ */ jsx3("div", { style: { fontSize: fit(v.body, 70, 50), lineHeight: 1.3, marginTop: 28, color: b.muted }, children: v.body })
      ] }),
      /* @__PURE__ */ jsxs2("div", { style: { fontSize: 40, fontWeight: 700, textAlign: "right" }, children: [
        v.next,
        v.next && " \u2192"
      ] })
    ] })
  },
  {
    id: "CN-097",
    name: "Save this post",
    goal: "Teach",
    slots: [text("title", "Title", 24, "Remember this", true), text("p1", "Point 1", 44, "Reply within a day.", true), text("p2", "Point 2", 44, "Write down the price and the deadline.", true), text("p3", "Point 3", 44, "Follow up. Don\u2019t wait."), text("cta", "Call to action", 24, "Save this post")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: spread, children: [
      /* @__PURE__ */ jsxs2("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start" }, children: [
        /* @__PURE__ */ jsx3("div", { style: { ...tight, fontSize: fit(v.title, 14, 120) }, children: v.title }),
        /* @__PURE__ */ jsx3("span", { style: { width: 110, height: 150, flex: "none", marginTop: -PAD, background: b.accent, clipPath: "polygon(0 0,100% 0,100% 100%,50% 76%,0 100%)" } })
      ] }),
      /* @__PURE__ */ jsx3("div", { style: { ...column, gap: 30 }, children: lines(v, ["p1", "p2", "p3"]).map((point, i) => /* @__PURE__ */ jsxs2("div", { style: { display: "flex", gap: 30, alignItems: "baseline" }, children: [
        /* @__PURE__ */ jsx3("span", { style: { ...tight, fontSize: 80, color: b.statInk, width: 60, flex: "none" }, children: i + 1 }),
        /* @__PURE__ */ jsx3("span", { style: { fontSize: fit(point, 28, 56), lineHeight: 1.2, fontWeight: 600 }, children: point })
      ] }, i)) }),
      /* @__PURE__ */ jsx3("div", { style: { fontSize: 42, fontWeight: 700 }, children: v.cta })
    ] })
  },
  // Trust
  {
    id: "CN-098",
    name: "The team",
    goal: "Trust",
    note: "real names and roles",
    slots: [text("title", "Title", 36, "Who works on your project", true), text("n1", "Name 1", 26, "Alex Morgan", true), text("r1", "Role 1", 24, "Strategy", true), text("n2", "Name 2", 26, "Sam Lee"), text("r2", "Role 2", 24, "Design"), text("n3", "Name 3", 26, "Jordan Reed"), text("r3", "Role 3", 24, "Development")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: { ...center, gap: 50 }, children: [
      /* @__PURE__ */ jsx3("div", { style: { ...tight, fontSize: fit(v.title, 22, 96) }, children: v.title }),
      /* @__PURE__ */ jsx3("div", { style: { ...column, gap: 26 }, children: [1, 2, 3].filter((n) => v[`n${n}`]?.trim()).map((n) => /* @__PURE__ */ jsxs2("div", { style: { ...box(b), display: "flex", alignItems: "center", gap: 34, padding: "30px 36px" }, children: [
        /* @__PURE__ */ jsx3("span", { style: { width: 130, height: 130, flex: "none", borderRadius: "50%", background: b.accent, color: b.onAccent, display: "grid", placeItems: "center", fontSize: 50, fontWeight: 700 }, children: initials(v[`n${n}`]) }),
        /* @__PURE__ */ jsxs2("span", { children: [
          /* @__PURE__ */ jsx3("div", { style: { fontSize: 52, fontWeight: 700 }, children: v[`n${n}`] }),
          /* @__PURE__ */ jsx3("div", { style: { fontSize: 40, color: b.muted, marginTop: 4 }, children: v[`r${n}`] })
        ] })
      ] }, n)) })
    ] })
  },
  {
    id: "CN-099",
    name: "In the press",
    goal: "Trust",
    note: "only real mentions, with the link",
    slots: [text("label", "Label", 26, "As featured in", true), text("o1", "Outlet 1", 24, "Publication name", true), text("o2", "Outlet 2", 24, "Publication name"), text("o3", "Outlet 3", 24, "Publication name"), text("line", "Line", 60, "Read the articles on our website.")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: spread, children: [
      /* @__PURE__ */ jsx3("span", { style: kicker(b), children: v.label }),
      /* @__PURE__ */ jsx3("div", { style: column, children: lines(v, ["o1", "o2", "o3"]).map((outlet, i) => /* @__PURE__ */ jsx3("div", { style: { borderTop: i ? `4px solid ${b.bubble}` : "none", padding: "44px 0", fontFamily: 'Georgia, "Times New Roman", serif', fontStyle: "italic", fontSize: fit(outlet, 14, 104), fontWeight: 700, textAlign: "center" }, children: outlet }, i)) }),
      /* @__PURE__ */ jsx3("div", { style: { fontSize: 42, color: b.muted, textAlign: "center" }, children: v.line })
    ] })
  },
  {
    id: "CN-100",
    name: "Three answers",
    goal: "Trust",
    note: "the questions clients really ask",
    slots: [text("title", "Title", 30, "Before you ask", true), text("q1", "Question 1", 30, "How long does it take?", true), text("a1", "Answer 1", 60, "It\u2019s in the quote, with the date.", true), text("q2", "Question 2", 30, "What if I change my mind?"), text("a2", "Answer 2", 60, "Included changes are agreed in writing before we start."), text("q3", "Question 3", 30, "Who looks after me?"), text("a3", "Answer 3", 60, "One person, from start to finish.")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: { ...center, gap: 46 }, children: [
      /* @__PURE__ */ jsx3("span", { style: kicker(b), children: v.title }),
      [1, 2, 3].filter((n) => v[`q${n}`]?.trim()).map((n) => /* @__PURE__ */ jsxs2("div", { children: [
        /* @__PURE__ */ jsx3("div", { style: { ...tight, fontSize: fit(v[`q${n}`], 18, 78) }, children: v[`q${n}`] }),
        /* @__PURE__ */ jsx3("div", { style: { fontSize: fit(v[`a${n}`], 40, 46), lineHeight: 1.25, color: b.muted, marginTop: 12 }, children: v[`a${n}`] })
      ] }, n))
    ] })
  },
  {
    id: "CN-101",
    name: "Where the price goes",
    goal: "Trust",
    note: "the real items of your quote",
    slots: [text("title", "Title", 28, "Where your money goes", true), text("i1", "Item 1", 34, "Research and strategy", true), text("i2", "Item 2", 34, "Design and copy", true), text("i3", "Item 3", 34, "Build and launch"), text("i4", "Item 4", 34, "Support after delivery"), text("line", "Line", 50, "Every item is listed in the quote.")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: spread, children: [
      /* @__PURE__ */ jsx3("div", { style: { ...tight, fontSize: fit(v.title, 16, 116) }, children: v.title }),
      /* @__PURE__ */ jsx3("div", { style: column, children: lines(v, ["i1", "i2", "i3", "i4"]).map((item, i) => /* @__PURE__ */ jsxs2("div", { style: { display: "flex", alignItems: "center", gap: 30, padding: "30px 0", borderBottom: `4px solid ${b.bubble}` }, children: [
        /* @__PURE__ */ jsx3("span", { style: { width: 44, height: 44, flex: "none", borderRadius: 10, background: b.accent, opacity: 1 - i * 0.2 } }),
        /* @__PURE__ */ jsx3("span", { style: { fontSize: fit(item, 24, 52), fontWeight: 600 }, children: item })
      ] }, i)) }),
      /* @__PURE__ */ jsx3("div", { style: { fontSize: 42, color: b.muted }, children: v.line })
    ] })
  },
  {
    id: "CN-102",
    name: "Reply time",
    goal: "Trust",
    note: "only the time you really keep",
    slots: [text("label", "Label", 24, "We reply within", true), text("time", "Time", 12, "[time]", true), text("line", "Line", 60, "On working days, from a real person.")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: spread, children: [
      /* @__PURE__ */ jsxs2("span", { style: { position: "relative", width: 240, height: 240, boxSizing: "border-box", borderRadius: "50%", border: `16px solid ${b.ink}` }, children: [
        /* @__PURE__ */ jsx3("span", { style: { position: "absolute", left: "50%", bottom: "50%", width: 12, height: 82, marginLeft: -6, background: b.ink, borderRadius: 6 } }),
        /* @__PURE__ */ jsx3("span", { style: { position: "absolute", left: "50%", bottom: "50%", width: 12, height: 60, marginLeft: -6, background: b.statInk, borderRadius: 6, transformOrigin: "50% 100%", transform: "rotate(110deg)" } })
      ] }),
      /* @__PURE__ */ jsxs2("div", { children: [
        /* @__PURE__ */ jsx3("div", { style: kicker(b), children: v.label }),
        /* @__PURE__ */ jsx3("div", { style: { ...tight, fontSize: fit(v.time, 6, 200), marginTop: 10 }, children: v.time })
      ] }),
      /* @__PURE__ */ jsx3("div", { style: { fontSize: fit(v.line, 40, 50), lineHeight: 1.25, color: b.muted }, children: v.line })
    ] })
  },
  // Attention
  {
    id: "CN-103",
    name: "Command line",
    goal: "Attention",
    note: "looks like a terminal",
    slots: [text("cmd", "Command", 44, "open quote_v7_FINAL.pdf", true), text("o1", "Answer 1", 44, "Error: six other versions exist.", true), text("o2", "Answer 2", 44, "Which one did the client sign?"), text("punch", "Line under", 60, "One version, always online.", true)],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: center, children: [
      /* @__PURE__ */ jsxs2("div", { style: { background: "#101319", color: "#e6e9ef", borderRadius: 30, overflow: "hidden", fontFamily: MONO, boxShadow: "0 30px 90px rgba(0,0,0,.35)" }, children: [
        /* @__PURE__ */ jsx3("div", { style: { display: "flex", gap: 16, padding: "26px 30px", background: "#1b202a" }, children: ["#ff5f57", "#febc2e", "#28c840"].map((color) => /* @__PURE__ */ jsx3("span", { style: { width: 28, height: 28, borderRadius: "50%", background: color } }, color)) }),
        /* @__PURE__ */ jsxs2("div", { style: { padding: "44px 40px 54px", fontSize: fit(v.cmd, 30, 40), lineHeight: 1.6 }, children: [
          /* @__PURE__ */ jsxs2("div", { children: [
            /* @__PURE__ */ jsx3("span", { style: { color: "#28c840" }, children: "$ " }),
            v.cmd
          ] }),
          lines(v, ["o1", "o2"]).map((line, i) => /* @__PURE__ */ jsx3("div", { style: { color: i ? "#e6e9ef" : "#ff8a80" }, children: line }, i)),
          /* @__PURE__ */ jsxs2("div", { children: [
            /* @__PURE__ */ jsx3("span", { style: { color: "#28c840" }, children: "$ " }),
            /* @__PURE__ */ jsx3("span", { style: { background: "#e6e9ef", color: "#101319" }, children: "\xA0" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx3("div", { style: { ...tight, fontSize: fit(v.punch, 28, 96), lineHeight: 1.1, marginTop: 70, color: b.ink }, children: v.punch })
    ] })
  },
  {
    id: "CN-104",
    name: "Voice message",
    goal: "Attention",
    slots: [text("length", "Length", 6, "3:42", true), text("line", "Line", 80, "A three-minute voice note to ask how much it costs.", true), text("punch", "Line under", 60, "Put it on the first screen.")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: center, children: [
      /* @__PURE__ */ jsxs2("div", { style: { ...PAPER, alignSelf: "flex-start", display: "flex", alignItems: "center", gap: 30, padding: "40px 46px", borderRadius: "36px 36px 36px 8px", maxWidth: "100%", boxSizing: "border-box" }, children: [
        /* @__PURE__ */ jsx3("span", { style: { width: 0, height: 0, flex: "none", borderTop: "38px solid transparent", borderBottom: "38px solid transparent", borderLeft: "60px solid #14151a" } }),
        /* @__PURE__ */ jsx3("span", { style: { display: "flex", alignItems: "center", gap: 8, minWidth: 0, overflow: "hidden" }, children: WAVE.map((height, i) => /* @__PURE__ */ jsx3("span", { style: { width: 12, height, flex: "none", borderRadius: 6, background: i < 6 ? b.accent : "#c9ccd3" } }, i)) }),
        /* @__PURE__ */ jsx3("span", { style: { fontSize: 38, color: "#6b7280", fontFamily: MONO }, children: v.length })
      ] }),
      /* @__PURE__ */ jsx3("div", { style: { ...tight, fontSize: fit(v.line, 40, 110), lineHeight: 1.1, marginTop: 80 }, children: v.line }),
      /* @__PURE__ */ jsx3("div", { style: { fontSize: 50, fontWeight: 700, color: b.statInk, marginTop: 34 }, children: v.punch })
    ] })
  },
  {
    id: "CN-105",
    name: "Front page",
    goal: "Attention",
    note: "your headline, not a real newspaper",
    slots: [text("masthead", "Masthead", 28, "Special edition", true), text("headline", "Headline", 90, "Freelancer replies to client in ten minutes. Client signs.", true), text("sub", "Under the headline", 70, "The news that shouldn\u2019t be news.")],
    render: ({ v }) => /* @__PURE__ */ jsx3("div", { style: center, children: /* @__PURE__ */ jsxs2("div", { style: { ...PAPER, borderRadius: 6, background: "#f6f1e6", padding: "50px 56px 56px", fontFamily: 'Georgia, "Times New Roman", serif' }, children: [
      /* @__PURE__ */ jsx3("div", { style: { textAlign: "center", fontSize: fit(v.masthead, 18, 52), fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", borderTop: "10px solid #14151a", borderBottom: "4px double #14151a", padding: "22px 0" }, children: v.masthead }),
      /* @__PURE__ */ jsx3("div", { style: { fontSize: fit(v.headline, 50, 88), lineHeight: 1.06, fontWeight: 700, marginTop: 44 }, children: v.headline }),
      /* @__PURE__ */ jsx3("div", { style: { fontSize: 44, lineHeight: 1.3, fontStyle: "italic", marginTop: 34, color: "#4b5563" }, children: v.sub }),
      /* @__PURE__ */ jsx3("div", { style: { display: "flex", gap: 30, marginTop: 44 }, children: [0, 1, 2].map((i) => /* @__PURE__ */ jsx3("span", { style: { ...column, flex: 1, gap: 14 }, children: [100, 92, 96, 70].map((width, at) => /* @__PURE__ */ jsx3("span", { style: { width: `${width}%`, height: 10, background: "#cfc8b8" } }, at)) }, i)) })
    ] }) })
  },
  {
    id: "CN-106",
    name: "Spreadsheet",
    goal: "Attention",
    slots: [text("cell", "Formula", 50, '=IF(replies_fast, "signs", "vanishes")', true), text("result", "In the cell", 12, "signs", true), text("line", "Line under", 60, "You already know the formula.", true)],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: center, children: [
      /* @__PURE__ */ jsxs2("div", { style: { ...PAPER, borderRadius: 22, overflow: "hidden", fontFamily: MONO }, children: [
        /* @__PURE__ */ jsxs2("div", { style: { display: "flex", gap: 24, alignItems: "center", padding: "28px 34px", borderBottom: "3px solid #d1d5db", fontSize: fit(v.cell, 30, 40) }, children: [
          /* @__PURE__ */ jsx3("span", { style: { color: "#6b7280", fontStyle: "italic", fontWeight: 700 }, children: "fx" }),
          /* @__PURE__ */ jsx3("span", { children: v.cell })
        ] }),
        /* @__PURE__ */ jsxs2("div", { style: { display: "grid", gridTemplateColumns: "90px repeat(3, 1fr)" }, children: [
          ["", "A", "B", "C"].map((head2) => /* @__PURE__ */ jsx3("span", { style: { height: 70, display: "grid", placeItems: "center", background: "#f1f3f5", borderRight: "2px solid #e5e7eb", borderBottom: "2px solid #e5e7eb", fontSize: 30, color: "#6b7280" }, children: head2 }, head2)),
          [1, 2, 3, 4].flatMap((row) => [
            /* @__PURE__ */ jsx3("span", { style: { height: 96, display: "grid", placeItems: "center", background: "#f1f3f5", borderRight: "2px solid #e5e7eb", borderBottom: "2px solid #e5e7eb", fontSize: 30, color: "#6b7280" }, children: row }, `r${row}`),
            ...[0, 1, 2].map((col3) => /* @__PURE__ */ jsx3("span", { style: { height: 96, display: "grid", placeItems: "center", borderRight: "2px solid #e5e7eb", borderBottom: "2px solid #e5e7eb", fontSize: 38, fontWeight: 700, ...row === 2 && col3 === 1 ? { outline: "6px solid #1a73e8", outlineOffset: -6 } : {} }, children: row === 2 && col3 === 1 ? v.result : "" }, `${row}-${col3}`))
          ])
        ] })
      ] }),
      /* @__PURE__ */ jsx3("div", { style: { ...tight, fontSize: fit(v.line, 26, 100), marginTop: 70, color: b.ink }, children: v.line })
    ] })
  },
  {
    id: "CN-107",
    name: "Out of office",
    goal: "Attention",
    note: "looks like an automatic reply",
    slots: [text("subject", "Subject", 34, "Automatic reply", true), text("body", "Message", 120, "I\u2019m out of office. Like every time a new client writes to me.", true), text("punch", "Line under", 60, "Let your website answer for you.", true)],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: center, children: [
      /* @__PURE__ */ jsxs2("div", { style: { ...PAPER, padding: "50px 54px 60px" }, children: [
        /* @__PURE__ */ jsxs2("div", { style: { display: "flex", alignItems: "center", gap: 24, paddingBottom: 30, borderBottom: "3px solid #e5e7eb" }, children: [
          /* @__PURE__ */ jsx3("span", { style: { width: 90, height: 90, flex: "none", borderRadius: "50%", background: "#e5e7eb", display: "grid", placeItems: "center", fontSize: 44 }, children: "\u2709" }),
          /* @__PURE__ */ jsxs2("span", { children: [
            /* @__PURE__ */ jsx3("div", { style: { fontSize: 32, color: "#6b7280" }, children: "Subject" }),
            /* @__PURE__ */ jsx3("div", { style: { fontSize: fit(v.subject, 22, 50), fontWeight: 700 }, children: v.subject })
          ] })
        ] }),
        /* @__PURE__ */ jsx3("div", { style: { fontSize: fit(v.body, 70, 54), lineHeight: 1.35, marginTop: 36 }, children: v.body })
      ] }),
      /* @__PURE__ */ jsx3("div", { style: { ...tight, fontSize: fit(v.punch, 30, 96), lineHeight: 1.1, marginTop: 70, color: b.ink }, children: v.punch })
    ] })
  },
  // Product
  {
    id: "CN-108",
    name: "Dashboard",
    goal: "Product",
    note: "the screen, without figures",
    slots: [text("title", "Title", 40, "Everything on one screen", true), text("m1", "Tile 1", 22, "Open quotes", true), text("m2", "Tile 2", 22, "To be paid", true), text("m3", "Tile 3", 22, "Active clients"), text("line", "Line", 60, "Your numbers, updated by themselves.")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: spread, children: [
      /* @__PURE__ */ jsx3("div", { style: { ...tight, fontSize: fit(v.title, 22, 110) }, children: v.title }),
      /* @__PURE__ */ jsxs2("div", { style: { ...PAPER, padding: 34 }, children: [
        /* @__PURE__ */ jsx3("div", { style: { display: "flex", gap: 22 }, children: lines(v, ["m1", "m2", "m3"]).map((tile, i) => /* @__PURE__ */ jsxs2("div", { style: { flex: 1, minWidth: 0, border: "3px solid #e5e7eb", borderRadius: 22, padding: "26px 24px" }, children: [
          /* @__PURE__ */ jsx3("div", { style: { fontSize: 28, color: "#6b7280", lineHeight: 1.2, minHeight: 68 }, children: tile }),
          /* @__PURE__ */ jsx3("div", { style: { width: "62%", height: 54, borderRadius: 12, background: "#e5e7eb", marginTop: 14 } })
        ] }, i)) }),
        /* @__PURE__ */ jsx3("div", { style: { display: "flex", alignItems: "flex-end", gap: 16, height: 220, marginTop: 30, padding: "0 6px" }, children: [40, 55, 48, 70, 62, 85, 78, 100].map((height, i) => /* @__PURE__ */ jsx3("span", { style: { flex: 1, height: `${height}%`, borderRadius: "10px 10px 0 0", background: i === 7 ? b.accent : "#e5e7eb" } }, i)) })
      ] }),
      /* @__PURE__ */ jsx3("div", { style: { fontSize: fit(v.line, 36, 50), fontWeight: 700 }, children: v.line })
    ] })
  },
  {
    id: "CN-109",
    name: "Command bar",
    goal: "Product",
    slots: [text("query", "In the bar", 30, "What do you want to do?", true), text("a1", "Action 1", 30, "New quote", true), text("a2", "Action 2", 30, "Chase a payment", true), text("a3", "Action 3", 30, "Open a client record"), text("line", "Line under", 60, "Everything two keystrokes away.", true)],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: center, children: [
      /* @__PURE__ */ jsxs2("div", { style: { ...PAPER, overflow: "hidden" }, children: [
        /* @__PURE__ */ jsxs2("div", { style: { display: "flex", alignItems: "center", gap: 24, padding: "40px 44px", borderBottom: "3px solid #e5e7eb", fontSize: 46, color: "#9aa0aa" }, children: [
          /* @__PURE__ */ jsx3("span", { style: { fontSize: 54 }, children: "\u2315" }),
          v.query
        ] }),
        /* @__PURE__ */ jsx3("div", { style: { padding: 20 }, children: lines(v, ["a1", "a2", "a3"]).map((action, i) => /* @__PURE__ */ jsxs2("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", borderRadius: 18, padding: "30px 30px", fontSize: 46, fontWeight: 600, ...i ? {} : { background: b.accent, color: b.onAccent } }, children: [
          /* @__PURE__ */ jsx3("span", { children: action }),
          !i && /* @__PURE__ */ jsx3("span", { style: { fontSize: 40 }, children: "\u21B5" })
        ] }, i)) })
      ] }),
      /* @__PURE__ */ jsx3("div", { style: { ...tight, fontSize: fit(v.line, 28, 96), marginTop: 70, color: b.ink }, children: v.line })
    ] })
  },
  {
    id: "CN-110",
    name: "Switches",
    goal: "Product",
    slots: [text("title", "Title", 40, "Switch on what you need", true), text("s1", "Switch 1", 30, "Client reminders", true), text("s2", "Switch 2", 30, "Invoice on signature", true), text("s3", "Switch 3", 30, "Monday report"), text("line", "Line", 50, "Everything else stays off.")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: spread, children: [
      /* @__PURE__ */ jsx3("div", { style: { ...tight, fontSize: fit(v.title, 22, 104) }, children: v.title }),
      /* @__PURE__ */ jsx3("div", { style: { ...column, gap: 20 }, children: lines(v, ["s1", "s2", "s3"]).map((label, i, all) => {
        const on = i < all.length - 1 || all.length === 1;
        return /* @__PURE__ */ jsxs2("div", { style: { ...box(b), display: "flex", alignItems: "center", justifyContent: "space-between", gap: 30, padding: "34px 40px" }, children: [
          /* @__PURE__ */ jsx3("span", { style: { fontSize: fit(label, 22, 52), fontWeight: 600 }, children: label }),
          /* @__PURE__ */ jsx3("span", { style: { width: 150, height: 84, flex: "none", borderRadius: 42, background: on ? b.accent : b.muted, position: "relative" }, children: /* @__PURE__ */ jsx3("span", { style: { position: "absolute", top: 10, [on ? "right" : "left"]: 10, width: 64, height: 64, borderRadius: "50%", background: "#fff" } }) })
        ] }, i);
      }) }),
      /* @__PURE__ */ jsx3("div", { style: { fontSize: 44, color: b.muted }, children: v.line })
    ] })
  },
  {
    id: "CN-111",
    name: "Board",
    goal: "Product",
    slots: [text("c1", "Column 1", 14, "To do", true), text("c2", "Column 2", 14, "Doing", true), text("c3", "Column 3", 14, "Done", true), text("k1", "Card 1", 28, "New website quote", true), text("k2", "Card 2", 28, "Homepage copy", true), text("k3", "Card 3", 28, "Logo approved", true), text("line", "Line under", 60, "Every job has a place. And it shows.", true)],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: center, children: [
      /* @__PURE__ */ jsx3("div", { style: { display: "flex", gap: 18 }, children: [{ head: v.c1, card: v.k1, more: 2 }, { head: v.c2, card: v.k2, more: 1 }, { head: v.c3, card: v.k3, more: 0 }].map((each, i) => /* @__PURE__ */ jsxs2("div", { style: { ...box(b), flex: 1, minWidth: 0, padding: 20, minHeight: 520 }, children: [
        /* @__PURE__ */ jsx3("div", { style: { fontSize: 32, fontWeight: 700, letterSpacing: ".04em", textTransform: "uppercase", color: b.muted, padding: "6px 8px 18px" }, children: each.head }),
        /* @__PURE__ */ jsx3("div", { style: { background: "#fff", color: "#14151a", borderRadius: 16, padding: "24px 22px", fontSize: 34, fontWeight: 600, lineHeight: 1.2, borderLeft: `10px solid ${b.accent}` }, children: each.card }),
        Array.from({ length: each.more }, (_, at) => /* @__PURE__ */ jsxs2("div", { style: { background: "#fff", opacity: 0.55, borderRadius: 16, padding: "24px 22px", marginTop: 14 }, children: [
          /* @__PURE__ */ jsx3("div", { style: { width: "80%", height: 18, borderRadius: 9, background: "#d1d5db" } }),
          /* @__PURE__ */ jsx3("div", { style: { width: "50%", height: 18, borderRadius: 9, background: "#d1d5db", marginTop: 14 } })
        ] }, at))
      ] }, i)) }),
      /* @__PURE__ */ jsx3("div", { style: { ...tight, fontSize: fit(v.line, 30, 92), lineHeight: 1.1, marginTop: 64 }, children: v.line })
    ] })
  },
  {
    id: "CN-112",
    name: "Video frame",
    goal: "Product",
    note: "the real length of the video",
    slots: [text("title", "Title", 34, "See how it works", true), text("length", "Length", 10, "[length]"), text("line", "Line", 60, "From first login to first quote.")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: spread, children: [
      /* @__PURE__ */ jsx3("div", { style: { ...tight, fontSize: fit(v.title, 20, 96) }, children: v.title }),
      /* @__PURE__ */ jsxs2("div", { style: { position: "relative", aspectRatio: "16 / 9", background: "#101319", borderRadius: 30, overflow: "hidden", boxShadow: "0 30px 90px rgba(0,0,0,.35)" }, children: [
        /* @__PURE__ */ jsx3("span", { style: { position: "absolute", left: "50%", top: "46%", width: 190, height: 190, margin: "-95px 0 0 -95px", borderRadius: "50%", background: b.accent, display: "grid", placeItems: "center" }, children: /* @__PURE__ */ jsx3("span", { style: { width: 0, height: 0, marginLeft: 16, borderTop: "42px solid transparent", borderBottom: "42px solid transparent", borderLeft: `68px solid ${b.onAccent}` } }) }),
        /* @__PURE__ */ jsxs2("div", { style: { position: "absolute", left: 34, right: 34, bottom: 30, display: "flex", alignItems: "center", gap: 22 }, children: [
          /* @__PURE__ */ jsx3("span", { style: { flex: 1, height: 12, borderRadius: 6, background: "#3a404c" }, children: /* @__PURE__ */ jsx3("span", { style: { display: "block", width: "18%", height: "100%", borderRadius: 6, background: b.accent } }) }),
          /* @__PURE__ */ jsx3("span", { style: { fontSize: 32, color: "#e6e9ef", fontFamily: MONO }, children: v.length })
        ] })
      ] }),
      /* @__PURE__ */ jsx3("div", { style: { fontSize: fit(v.line, 38, 50), lineHeight: 1.25, fontWeight: 700 }, children: v.line })
    ] })
  },
  // Contrast
  {
    id: "CN-113",
    name: "Scale",
    goal: "Contrast",
    note: "the right side weighs more",
    slots: [text("left", "Light side", 30, "Looking busy", true), text("right", "Heavy side", 30, "Getting results", true), text("line", "Line under", 40, "They don\u2019t weigh the same.", true)],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: spread, children: [
      /* @__PURE__ */ jsx3("span", { style: kicker(b), children: b.name }),
      /* @__PURE__ */ jsxs2("div", { style: { position: "relative", height: 560 }, children: [
        /* @__PURE__ */ jsx3("div", { style: { position: "absolute", left: 0, right: 0, top: 250, height: 16, background: b.ink, borderRadius: 8, transform: "rotate(7deg)" } }),
        /* @__PURE__ */ jsx3("div", { style: { position: "absolute", left: "50%", top: 262, marginLeft: -70, width: 0, height: 0, borderLeft: "70px solid transparent", borderRight: "70px solid transparent", borderBottom: `240px solid ${b.muted}` } }),
        /* @__PURE__ */ jsx3("div", { style: { ...box(b), position: "absolute", left: 0, bottom: 362, width: 400, padding: "34px 30px", textAlign: "center", fontSize: fit(v.left, 14, 50), fontWeight: 700 }, children: v.left }),
        /* @__PURE__ */ jsx3("div", { style: { ...box(b, true), position: "absolute", right: 0, bottom: 252, width: 400, padding: "34px 30px", textAlign: "center", fontSize: fit(v.right, 14, 50), fontWeight: 700 }, children: v.right })
      ] }),
      /* @__PURE__ */ jsx3("div", { style: { ...tight, fontSize: fit(v.line, 16, 116) }, children: v.line })
    ] })
  },
  {
    id: "CN-114",
    name: "Iceberg",
    goal: "Contrast",
    slots: [text("top", "Above the water", 34, "What the client sees", true), text("tip", "The tip", 18, "The site", true), text("u1", "Under 1", 30, "The strategy", true), text("u2", "Under 2", 30, "Rewritten copy"), text("u3", "Under 3", 30, "Testing on phones"), text("line", "Line under", 40, "The work is underneath.", true)],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: fill, children: [
      /* @__PURE__ */ jsxs2("div", { style: { ...column, flex: "0 0 30%", boxSizing: "border-box", padding: `${PAD}px ${PAD}px 0`, justifyContent: "space-between" }, children: [
        /* @__PURE__ */ jsx3("span", { style: kicker(b), children: v.top }),
        /* @__PURE__ */ jsx3("div", { style: { position: "relative", alignSelf: "center", width: 0, height: 0, borderLeft: "180px solid transparent", borderRight: "180px solid transparent", borderBottom: `170px solid ${b.ink}` }, children: /* @__PURE__ */ jsx3("span", { style: { position: "absolute", left: 170, top: 60, fontSize: 48, fontWeight: 700, whiteSpace: "nowrap" }, children: v.tip }) })
      ] }),
      /* @__PURE__ */ jsxs2("div", { style: { ...column, flex: 1, minHeight: 0, background: b.bubble, borderTop: `10px solid ${b.accent}`, padding: `0 ${PAD}px ${PAD}px`, alignItems: "center" }, children: [
        /* @__PURE__ */ jsx3("div", { style: { ...column, width: 620, flex: 1, minHeight: 300, boxSizing: "border-box", background: b.ink, color: b.bg, clipPath: "polygon(21% 0, 79% 0, 100% 55%, 62% 100%, 30% 100%, 0 50%)", justifyContent: "center", alignItems: "center", gap: 22, padding: "40px 100px", textAlign: "center" }, children: lines(v, ["u1", "u2", "u3"]).map((line, i) => /* @__PURE__ */ jsx3("span", { style: { fontSize: fit(line, 16, 46), fontWeight: 700, lineHeight: 1.15 }, children: line }, i)) }),
        /* @__PURE__ */ jsx3("div", { style: { ...tight, fontSize: fit(v.line, 20, 84), marginTop: 36 }, children: v.line })
      ] })
    ] })
  },
  {
    id: "CN-115",
    name: "Says, means",
    goal: "Contrast",
    note: "what clients tend to say, not a quote of one",
    slots: [text("l", "Left column", 12, "They say", true), text("r", "Right column", 14, "They mean", true), text("s1", "Says 1", 28, "\u201CI\u2019ll think about it\u201D", true), text("m1", "Means 1", 34, "I didn\u2019t get the price", true), text("s2", "Says 2", 28, "\u201CLet\u2019s talk later on\u201D"), text("m2", "Means 2", 34, "It wasn\u2019t the right time"), text("s3", "Says 3", 28, "\u201CSend me an email\u201D"), text("m3", "Means 3", 34, "You didn\u2019t convince me")],
    render: ({ b, v }) => /* @__PURE__ */ jsx3("div", { style: center, children: /* @__PURE__ */ jsxs2("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 34 }, children: [
      /* @__PURE__ */ jsx3("span", { style: { ...kicker(b), color: b.muted, paddingBottom: 24 }, children: v.l }),
      /* @__PURE__ */ jsx3("span", { style: { ...kicker(b), paddingBottom: 24 }, children: v.r }),
      [1, 2, 3].filter((n) => v[`s${n}`]?.trim()).flatMap((n) => [
        /* @__PURE__ */ jsx3("span", { style: { borderTop: `4px solid ${b.bubble}`, padding: "44px 0", fontSize: fit(v[`s${n}`], 16, 54), fontStyle: "italic", lineHeight: 1.2, color: b.muted }, children: v[`s${n}`] }, `s${n}`),
        /* @__PURE__ */ jsx3("span", { style: { borderTop: `4px solid ${b.bubble}`, padding: "44px 0", fontSize: fit(v[`m${n}`], 16, 56), fontWeight: 700, lineHeight: 1.2 }, children: v[`m${n}`] }, `m${n}`)
      ])
    ] }) })
  },
  {
    id: "CN-116",
    name: "Three levels",
    goal: "Contrast",
    slots: [text("title", "Title", 60, "Three ways to answer \u201Cit\u2019s too expensive\u201D", true), text("l1", "Level 1", 40, "Lower the price", true), text("l2", "Level 2", 40, "Explain the price", true), text("l3", "Level 3", 40, "Offer a choice of two options", true)],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: spread, children: [
      /* @__PURE__ */ jsx3("div", { style: { ...tight, fontSize: fit(v.title, 30, 96), lineHeight: 1.08 }, children: v.title }),
      /* @__PURE__ */ jsx3("div", { style: { ...column, gap: 20 }, children: [v.l1, v.l2, v.l3].map((level, i) => /* @__PURE__ */ jsxs2("div", { style: { ...box(b, i === 2), marginLeft: i * 70, display: "flex", alignItems: "center", gap: 30, padding: "36px 36px" }, children: [
        /* @__PURE__ */ jsx3("span", { style: { ...tight, fontSize: 84, opacity: i === 2 ? 1 : 0.5 }, children: i + 1 }),
        /* @__PURE__ */ jsx3("span", { style: { fontSize: fit(level, 20, 50), fontWeight: 700, lineHeight: 1.15 }, children: level })
      ] }, i)) }),
      /* @__PURE__ */ jsx3("span", { style: { fontSize: 38, fontWeight: 700 }, children: b.name })
    ] })
  },
  {
    id: "CN-117",
    name: "More, less",
    goal: "Contrast",
    slots: [text("title", "Title", 30, "Starting this year", true), text("more", "More", 10, "More", true), text("m1", "More 1", 26, "Same-day replies", true), text("m2", "More 2", 26, "Written prices"), text("m3", "More 3", 26, "Returning clients"), text("less", "Less", 10, "Less", true), text("l1", "Less 1", 26, "Verbal quotes", true), text("l2", "Less 2", 26, "Scattered files"), text("l3", "Less 3", 26, "Chasing payments")],
    render: ({ b, v }) => /* @__PURE__ */ jsxs2("div", { style: { ...center, gap: 50 }, children: [
      /* @__PURE__ */ jsx3("span", { style: kicker(b), children: v.title }),
      /* @__PURE__ */ jsx3("div", { style: { display: "flex", gap: 28 }, children: [{ head: v.more, arrow: "\u2191", keys: ["m1", "m2", "m3"], on: true }, { head: v.less, arrow: "\u2193", keys: ["l1", "l2", "l3"], on: false }].map((each) => /* @__PURE__ */ jsxs2("div", { style: { flex: 1, minWidth: 0 }, children: [
        /* @__PURE__ */ jsxs2("div", { style: { ...tight, fontSize: 120, color: each.on ? b.statInk : b.muted }, children: [
          each.arrow,
          " ",
          each.head
        ] }),
        /* @__PURE__ */ jsx3("div", { style: { ...column, gap: 18, marginTop: 30 }, children: lines(v, each.keys).map((line, i) => /* @__PURE__ */ jsx3("div", { style: { ...box(b, each.on), padding: "30px 30px", fontSize: fit(line, 16, 44), fontWeight: 600, lineHeight: 1.2, ...each.on ? {} : { textDecoration: "line-through", color: b.muted } }, children: line }, i)) })
      ] }, each.arrow)) })
    ] })
  }
];

// src/concepts-best.tsx
import { Fragment, jsx as jsx4, jsxs as jsxs3 } from "react/jsx-runtime";
var W = 1080;
var M = 72;
var DARK = "#14151a";
var GREY = "#6b7280";
var HAND = "Kalam, 'Segoe Print', cursive";
var SERIF = "Lora, Georgia, serif";
var col = { display: "flex", flexDirection: "column" };
var pic = (key, label) => ({ key, label, max: 0, value: "", image: true });
var studio = (b) => `radial-gradient(ellipse at 50% 35%, ${soft(b, 10)}, ${soft(b, 3)} 70%)`;
var soft = (b, pct2) => `color-mix(in srgb, ${b.ink} ${pct2}%, ${b.bg})`;
var clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
var num = (s) => {
  const t = (s ?? "").replace(/[^\d.,]/g, "");
  return /^\d+([.,]\d{1,2})?$/.test(t) ? Number(t.replace(",", ".")) : NaN;
};
var perDay = (price, days) => (Math.ceil(price / days * 100 - 1e-9) / 100).toFixed(2);
var OBJECTS = [
  (f, d) => /* @__PURE__ */ jsxs3("g", { children: [
    /* @__PURE__ */ jsx4("rect", { x: "118", y: "92", width: "64", height: "106", rx: "20", fill: f }),
    /* @__PURE__ */ jsx4("rect", { x: "136", y: "64", width: "28", height: "32", fill: f }),
    /* @__PURE__ */ jsx4("rect", { x: "130", y: "48", width: "40", height: "20", rx: "5", fill: d }),
    /* @__PURE__ */ jsx4("rect", { x: "118", y: "128", width: "64", height: "36", fill: d })
  ] }),
  (f, d) => /* @__PURE__ */ jsxs3("g", { children: [
    /* @__PURE__ */ jsx4("path", { d: "M92 118 L150 92 L208 118 L150 144 Z", fill: f }),
    /* @__PURE__ */ jsx4("path", { d: "M92 118 L150 144 L150 198 L92 172 Z", fill: f }),
    /* @__PURE__ */ jsx4("path", { d: "M150 144 L208 118 L208 172 L150 198 Z", fill: d }),
    /* @__PURE__ */ jsx4("path", { d: "M121 105 L179 131 L179 185", fill: "none" })
  ] }),
  (f, d) => /* @__PURE__ */ jsxs3("g", { children: [
    /* @__PURE__ */ jsx4("path", { d: "M200 120 C236 120 236 176 200 176", fill: "none", strokeWidth: "12", stroke: d }),
    /* @__PURE__ */ jsx4("path", { d: "M104 104 V190 A46 10 0 0 0 196 190 V104 Z", fill: f }),
    /* @__PURE__ */ jsx4("ellipse", { cx: "150", cy: "104", rx: "46", ry: "12", fill: d })
  ] }),
  (f, d) => /* @__PURE__ */ jsxs3("g", { children: [
    /* @__PURE__ */ jsx4("circle", { cx: "150", cy: "144", r: "54", fill: f }),
    /* @__PURE__ */ jsx4("path", { d: "M96 144 A54 20 0 0 0 204 144", fill: "none", stroke: d, strokeWidth: "10" })
  ] })
];
var Stage = ({ b, label, dim, place = "center" }) => {
  const draw = OBJECTS[[...label].reduce((a, c) => a + c.charCodeAt(0), 0) % OBJECTS.length];
  const body = dim ? soft(b, 30) : b.bg, detail = dim ? soft(b, 55) : b.accent;
  return /* @__PURE__ */ jsxs3("div", { style: { ...col, width: "100%", height: "100%", alignItems: "center", justifyContent: place, gap: 16 }, children: [
    /* @__PURE__ */ jsxs3("svg", { viewBox: "0 0 300 262", style: { flex: "1 1 0", minHeight: 0, width: "100%", maxHeight: 620 }, children: [
      /* @__PURE__ */ jsx4("circle", { cx: "150", cy: "118", r: "100", fill: dim ? soft(b, 16) : b.accent }),
      !dim && /* @__PURE__ */ jsx4("circle", { cx: "150", cy: "118", r: "116", fill: "none", stroke: b.ink, strokeWidth: "2.4", strokeDasharray: "1 10", strokeLinecap: "round", opacity: ".6" }),
      /* @__PURE__ */ jsx4("path", { d: "M50 206 V242 A100 16 0 0 0 250 242 V206 Z", fill: soft(b, 14), stroke: b.ink, strokeWidth: "4", strokeLinejoin: "round" }),
      /* @__PURE__ */ jsx4("ellipse", { cx: "150", cy: "206", rx: "100", ry: "16", fill: soft(b, 24), stroke: b.ink, strokeWidth: "4" }),
      /* @__PURE__ */ jsx4("ellipse", { cx: "150", cy: "204", rx: "62", ry: "8", fill: b.ink, opacity: ".28" }),
      /* @__PURE__ */ jsx4("g", { stroke: b.ink, strokeWidth: "4", strokeLinejoin: "round", transform: dim ? "rotate(-14 150 198)" : void 0, children: draw(body, detail) })
    ] }),
    /* @__PURE__ */ jsxs3("span", { style: { flex: "none", display: "flex", alignItems: "center", gap: 12, background: b.bg, color: b.ink, border: `2px dashed ${b.muted}`, borderRadius: 999, padding: "8px 22px", fontSize: 24, fontWeight: 600, fontFamily: SYSTEM, whiteSpace: "nowrap" }, children: [
      /* @__PURE__ */ jsxs3("svg", { width: "28", height: "28", viewBox: "0 0 24 24", fill: "none", stroke: b.ink, strokeWidth: "2", strokeLinejoin: "round", children: [
        /* @__PURE__ */ jsx4("path", { d: "M3 8h4l2-3h6l2 3h4v12H3z" }),
        /* @__PURE__ */ jsx4("circle", { cx: "12", cy: "13.5", r: "3.6" })
      ] }),
      label
    ] })
  ] });
};
var Pic = ({ src, b, label, style, contain, place = "center", dim }) => /* @__PURE__ */ jsx4("div", { style: { overflow: "hidden", background: studio(b), display: "flex", boxSizing: "border-box", padding: 32, ...style, ...src ? { padding: 0, paddingTop: 0, paddingBottom: 0 } : {} }, children: src ? /* @__PURE__ */ jsx4("img", { src, alt: "", style: { width: "100%", height: "100%", objectFit: contain ? "contain" : "cover", display: "block" } }) : /* @__PURE__ */ jsx4(Stage, { b, label, dim, place }) });
var STAR = "M12 2.2l2.9 6.5 7.1.7-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.4l7.1-.7z";
var Stars = ({ n, size: size2, color, gap = 8 }) => /* @__PURE__ */ jsx4("div", { style: { display: "flex", gap }, children: [0, 1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxs3("span", { style: { position: "relative", width: size2, height: size2, flex: "none" }, children: [
  /* @__PURE__ */ jsx4("svg", { width: size2, height: size2, viewBox: "0 0 24 24", style: { position: "absolute", inset: 0 }, children: /* @__PURE__ */ jsx4("path", { d: STAR, fill: "none", stroke: color, strokeWidth: "1.6", strokeLinejoin: "round" }) }),
  /* @__PURE__ */ jsx4("span", { style: { position: "absolute", left: 0, top: 0, bottom: 0, width: size2 * clamp(n - i, 0, 1), overflow: "hidden" }, children: /* @__PURE__ */ jsx4("svg", { width: size2, height: size2, viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx4("path", { d: STAR, fill: color }) }) })
] }, i)) });
var Lens = ({ size: size2, color }) => /* @__PURE__ */ jsxs3("svg", { width: size2, height: size2, viewBox: "0 0 24 24", style: { flex: "none" }, children: [
  /* @__PURE__ */ jsx4("circle", { cx: "10", cy: "10", r: "6.5", fill: "none", stroke: color, strokeWidth: "2.4" }),
  /* @__PURE__ */ jsx4("path", { d: "M15 15l6 6", stroke: color, strokeWidth: "2.4", strokeLinecap: "round" })
] });
var HANDSET = "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z";
var underlined = (t, b) => t.split(/\*(.+?)\*/).map((part, i) => i % 2 ? /* @__PURE__ */ jsx4("span", { style: { textDecoration: "underline", textDecorationColor: b.statInk, textDecorationThickness: ".14em", textUnderlineOffset: ".14em", textDecorationSkipInk: "none" }, children: part }, i) : /* @__PURE__ */ jsx4("span", { children: part }, i));
var scribble = (cx, cy, rx, ry) => {
  const pts = [];
  for (let t = -0.25; t <= Math.PI * 2 + 0.45; t += 0.09) {
    const r = 1 + 0.045 * Math.sin(3 * t + 1) + 0.018 * t;
    pts.push(`${(cx + rx * r * Math.cos(t)).toFixed(1)} ${(cy + ry * r * Math.sin(t)).toFixed(1)}`);
  }
  return `M${pts.join(" L")}`;
};
var button2 = (b) => ({ background: b.accent, color: b.onAccent, borderRadius: 999, padding: "24px 46px", fontSize: 40, fontWeight: 700, alignSelf: "flex-start" });
var BEST_CONCEPTS = [
  {
    id: "CN-118",
    name: "Offer banner on the product",
    goal: "Offer",
    note: "real offer, end date and terms",
    slots: [pic("photo", "Product photo"), text("offer", "The offer, big", 14, "[X]% off", true), text("qualifier", "On what", 32, "your first order", true), text("headline", "Headline", 40, "The desk lamp that dims itself"), text("cta", "Button", 20, "Shop now"), text("terms", "Terms", 70, "Ends [date]. Full terms on our site.", true)],
    render: ({ b, v, h }) => /* @__PURE__ */ jsxs3("div", { style: fill, children: [
      /* @__PURE__ */ jsx4(Pic, { src: v.photo, b, label: "Your product photo", style: { position: "absolute", inset: 0, paddingTop: h > 1200 ? 250 : 170, paddingBottom: h > 1200 ? 470 : 400 } }),
      v.headline && /* @__PURE__ */ jsx4("div", { style: { position: "absolute", left: M, top: h > 1200 ? 72 : 50, maxWidth: 620, background: "#fff", color: DARK, padding: "18px 30px", borderRadius: 18, fontSize: fit(v.headline, 26, 56), fontWeight: 700, lineHeight: 1.12 }, children: v.headline }),
      /* @__PURE__ */ jsxs3("div", { style: { position: "absolute", left: 0, right: 0, bottom: 0, ...col }, children: [
        /* @__PURE__ */ jsxs3("div", { style: { background: b.accent, color: b.onAccent, padding: `${h > 1200 ? 40 : 30}px ${M}px` }, children: [
          /* @__PURE__ */ jsx4("div", { style: { ...tight, fontSize: fit(v.offer, 8, h > 1e3 ? 150 : 130), lineHeight: 0.95 }, children: v.offer }),
          /* @__PURE__ */ jsx4("div", { style: { fontSize: 40, fontWeight: 600, marginTop: 12 }, children: v.qualifier })
        ] }),
        /* @__PURE__ */ jsxs3("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 30, padding: `20px ${M}px`, background: "rgba(20,21,26,.82)", color: "#fff" }, children: [
          /* @__PURE__ */ jsx4("span", { style: { fontSize: 26, lineHeight: 1.3 }, children: v.terms }),
          v.cta && /* @__PURE__ */ jsx4("span", { style: { flex: "none", background: "#fff", color: DARK, borderRadius: 999, padding: "20px 40px", fontSize: 36, fontWeight: 700 }, children: v.cta })
        ] })
      ] })
    ] })
  },
  {
    id: "CN-119",
    name: "Product photo + headline",
    goal: "Product",
    note: "a photo of the real product",
    slots: [pic("photo", "Product photo"), text("eyebrow", "Small line on top", 24, "NEW IN THE KITCHEN"), text("headline", "Headline, *marked words*", 50, "Coffee that stays hot *to the last sip*", true), text("sub", "Line under", 70, "Double wall, one hand, no spills.")],
    render: ({ b, v, h }) => {
      const side = h > 1e3 && h < 1200;
      const words = /* @__PURE__ */ jsxs3("div", { style: { ...col, gap: 18 }, children: [
        v.eyebrow && /* @__PURE__ */ jsx4("span", { style: { fontSize: 28, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: b.statInk }, children: v.eyebrow }),
        /* @__PURE__ */ jsx4("div", { style: { ...tight, fontSize: side ? fit(v.headline, 24, 72) : fit(v.headline, 30, h > 1200 ? 96 : 84), lineHeight: 1.12 }, children: marked(v.headline, b) }),
        v.sub && /* @__PURE__ */ jsx4("div", { style: { fontSize: 36, lineHeight: 1.3, color: b.muted }, children: v.sub })
      ] });
      const mark = /* @__PURE__ */ jsx4("span", { style: { fontSize: 30, fontWeight: 700 }, children: b.name });
      return side ? /* @__PURE__ */ jsxs3("div", { style: { ...fill, flexDirection: "row" }, children: [
        /* @__PURE__ */ jsxs3("div", { style: { ...col, width: 540, boxSizing: "border-box", padding: `${M}px 36px ${M}px ${M}px`, justifyContent: "space-between" }, children: [
          mark,
          words,
          /* @__PURE__ */ jsx4("span", {})
        ] }),
        /* @__PURE__ */ jsx4(Pic, { src: v.photo, b, label: "Your product photo", style: { flex: 1 } })
      ] }) : /* @__PURE__ */ jsxs3("div", { style: fill, children: [
        /* @__PURE__ */ jsxs3("div", { style: { ...col, padding: `${h > 1200 ? 72 : 44}px ${M}px ${h > 1200 ? 40 : 30}px`, gap: 10 }, children: [
          /* @__PURE__ */ jsx4("div", { style: { alignSelf: "flex-end" }, children: mark }),
          words
        ] }),
        /* @__PURE__ */ jsx4(Pic, { src: v.photo, b, label: "Your product photo", style: { flex: 1 } })
      ] });
    }
  },
  {
    id: "CN-120",
    name: "Feature callouts",
    goal: "Product",
    note: "real features, lines on the right parts",
    slots: [
      text("headline", "Headline", 40, "Built for the daily commute", true),
      pic("photo", "Product photo"),
      text("f1", "Feature 1", 22, "Laptop sleeve", true),
      text("d1", "Detail 1", 34, "Padded, fits most 16-inch laptops"),
      text("f2", "Feature 2", 22, "Hidden pocket", true),
      text("d2", "Detail 2", 34, "Keys and cards stay out of sight"),
      text("f3", "Feature 3", 22, "Water-resistant base"),
      text("d3", "Detail 3", 34, "Set it down on wet ground"),
      text("f4", "Feature 4", 22, "Padded straps"),
      text("d4", "Detail 4", 34, "Spread the weight"),
      text("a1", "Point 1 (x,y in %)", 7, "30,28"),
      text("a2", "Point 2 (x,y in %)", 7, "70,22"),
      text("a3", "Point 3 (x,y in %)", 7, "50,90"),
      text("a4", "Point 4 (x,y in %)", 7, "76,62"),
      text("cta", "Line under", 40, "See it on our site")
    ],
    render: ({ b, v, h }) => {
      const tall = h > 1200, S = 440, LW = (W - 2 * M - S) / 2 - 14;
      const rowTop = tall ? 250 : h > 1e3 ? 200 : 170;
      const R = h - rowTop - (v.cta ? tall ? 150 : 100 : 50);
      const imgH = R, imgTop = rowTop + (R - imgH) / 2, imgLeft = (W - S) / 2;
      const DEF = [[28, 28], [72, 28], [28, 72], [72, 72]];
      const labels = [1, 2, 3, 4].map((n, i) => {
        const m = /^\s*(\d{1,3})\s*,\s*(\d{1,3})\s*$/.exec(v[`a${n}`] ?? "");
        const [ax, ay] = m ? [clamp(+m[1], 0, 100), clamp(+m[2], 0, 100)] : DEF[i];
        const left = i % 2 === 0, top = i < 2 ? imgTop : imgTop + imgH / 2 + 30;
        return { f: v[`f${n}`], d: v[`d${n}`], left, top, x: left ? M + LW : W - M - LW, dot: [imgLeft + ax * S / 100, imgTop + ay * imgH / 100] };
      }).filter((l) => l.f?.trim());
      return /* @__PURE__ */ jsxs3("div", { style: fill, children: [
        /* @__PURE__ */ jsx4("div", { style: { ...tight, position: "absolute", left: M, right: M, top: tall ? 80 : 54, textAlign: "center", fontSize: fit(v.headline, 24, 64), lineHeight: 1.1 }, children: v.headline }),
        /* @__PURE__ */ jsx4(Pic, { src: v.photo, b, label: "Your product photo", style: { position: "absolute", left: imgLeft, top: imgTop, width: S, height: imgH, borderRadius: 32 } }),
        labels.map((l, i) => /* @__PURE__ */ jsxs3("div", { style: { position: "absolute", top: l.top, width: LW, [l.left ? "left" : "right"]: M, textAlign: l.left ? "right" : "left" }, children: [
          /* @__PURE__ */ jsx4("div", { style: { fontSize: fit(l.f, 14, 34), fontWeight: 700, lineHeight: 1.15 }, children: l.f }),
          l.d && /* @__PURE__ */ jsx4("div", { style: { fontSize: 26, lineHeight: 1.3, color: b.muted, marginTop: 8 }, children: l.d })
        ] }, i)),
        /* @__PURE__ */ jsx4("svg", { width: W, height: h, style: { position: "absolute", inset: 0 }, children: labels.map((l, i) => /* @__PURE__ */ jsxs3("g", { children: [
          /* @__PURE__ */ jsx4("path", { d: `M${l.x + (l.left ? 8 : -8)} ${l.top + 20} L${l.dot[0]} ${l.dot[1]}`, stroke: b.bg, strokeWidth: "8", strokeLinecap: "round" }),
          /* @__PURE__ */ jsx4("path", { d: `M${l.x + (l.left ? 8 : -8)} ${l.top + 20} L${l.dot[0]} ${l.dot[1]}`, stroke: b.statInk, strokeWidth: "3" }),
          /* @__PURE__ */ jsx4("circle", { cx: l.dot[0], cy: l.dot[1], r: "10", fill: b.accent, stroke: DARK, strokeWidth: "3" })
        ] }, i)) }),
        v.cta && /* @__PURE__ */ jsx4("div", { style: { position: "absolute", left: M, right: M, bottom: tall ? 70 : 40, textAlign: "center", fontSize: 36, fontWeight: 700 }, children: v.cta })
      ] });
    }
  },
  {
    id: "CN-121",
    name: "Collage",
    goal: "Product",
    note: "your own photos, with rights",
    slots: [pic("img1", "Main picture"), pic("img2", "Second picture"), pic("img3", "Third picture"), text("c1", "Caption 1", 24, "The new box"), text("c2", "Caption 2", 24, "How to use it"), text("c3", "Caption 3", 24, "The full colour range"), text("headline", "Headline", 44, "Everything that\u2019s new this season", true)],
    render: ({ b, v, h }) => {
      const tall = h > 1200, chipH = tall ? 190 : h > 1e3 ? 160 : 140;
      const top = tall ? 80 : 54, bottom = h - chipH - (tall ? 90 : 60), Ah = bottom - top, Bh = (Ah - 40) / 2;
      const frames = [{ src: v.img1, c: v.c1, x: 60, y: top, w: 600, hh: Ah, r: -2, label: "Main picture" }, { src: v.img2, c: v.c2, x: 650, y: top - 14, w: 370, hh: Bh, r: 3, label: "Second picture" }, { src: v.img3, c: v.c3, x: 640, y: top + Bh + 34, w: 370, hh: Bh, r: -3, label: "Third picture" }];
      const tape = (side) => ({ position: "absolute", top: -16, [side]: -34, width: 130, height: 40, background: b.accent, opacity: 0.55, transform: `rotate(${side === "left" ? -35 : 35}deg)` });
      return /* @__PURE__ */ jsxs3("div", { style: fill, children: [
        frames.map((f, i) => /* @__PURE__ */ jsxs3("div", { style: { position: "absolute", left: f.x, top: f.y, width: f.w, height: f.hh, boxSizing: "border-box", background: "#fff", padding: `16px 16px ${f.c ? 60 : 16}px`, boxShadow: "0 20px 50px rgba(0,0,0,.3)", transform: `rotate(${f.r}deg)`, ...col }, children: [
          /* @__PURE__ */ jsx4(Pic, { src: f.src, b, label: f.label, style: { flex: 1 } }),
          f.c && /* @__PURE__ */ jsx4("div", { style: { position: "absolute", left: 20, right: 20, bottom: 10, fontFamily: HAND, fontSize: 28, color: DARK, whiteSpace: "nowrap", overflow: "hidden" }, children: f.c }),
          /* @__PURE__ */ jsx4("span", { style: tape("left") }),
          /* @__PURE__ */ jsx4("span", { style: tape("right") })
        ] }, i)),
        /* @__PURE__ */ jsx4("div", { style: { position: "absolute", left: M, right: M, bottom: tall ? 60 : 36, height: chipH, boxSizing: "border-box", background: "#fff", color: DARK, borderRadius: 22, padding: "0 40px", display: "flex", alignItems: "center", boxShadow: "0 20px 50px rgba(0,0,0,.25)" }, children: /* @__PURE__ */ jsx4("span", { style: { ...tight, fontSize: fit(v.headline, 26, tall ? 56 : 48), lineHeight: 1.25, textDecoration: "underline", textDecorationColor: b.accent, textDecorationThickness: 6, textUnderlineOffset: 10 }, children: v.headline }) })
      ] });
    }
  },
  {
    id: "CN-122",
    name: "Photo before / after",
    goal: "Contrast",
    note: "same subject, unretouched",
    slots: [pic("before", "Before photo"), pic("after", "After photo"), text("beforeLabel", "Before label", 12, "Before", true), text("afterLabel", "After label", 12, "After", true), text("headline", "Headline", 60, "Same garage. One weekend.", true), text("note", "Small print", 60, "Unretouched photos from a real project.")],
    render: ({ b, v, h }) => {
      const chip3 = (on) => ({ position: "absolute", top: h > 1200 ? 72 : 44, background: on ? b.accent : DARK, color: on ? b.onAccent : "#fff", borderRadius: 999, padding: "12px 30px", fontSize: 32, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase" });
      return /* @__PURE__ */ jsxs3("div", { style: fill, children: [
        /* @__PURE__ */ jsxs3("div", { style: { position: "absolute", inset: 0, display: "flex", gap: 6, background: "#fff" }, children: [
          /* @__PURE__ */ jsx4(Pic, { src: v.before, b, label: "Before photo", dim: true, style: { flex: 1, padding: "130px 24px 230px" } }),
          /* @__PURE__ */ jsx4(Pic, { src: v.after, b, label: "After photo", style: { flex: 1, padding: "130px 24px 230px" } })
        ] }),
        /* @__PURE__ */ jsx4("span", { style: { ...chip3(false), left: M }, children: v.beforeLabel }),
        /* @__PURE__ */ jsx4("span", { style: { ...chip3(true), left: 540 + M }, children: v.afterLabel }),
        /* @__PURE__ */ jsxs3("div", { style: { position: "absolute", left: 0, right: 0, bottom: 0, background: `color-mix(in srgb, ${b.bg} 92%, transparent)`, padding: `${h > 1200 ? 50 : 36}px ${M}px`, textAlign: "center" }, children: [
          /* @__PURE__ */ jsx4("div", { style: { ...tight, fontSize: fit(v.headline, 30, 60), lineHeight: 1.12 }, children: v.headline }),
          v.note && /* @__PURE__ */ jsx4("div", { style: { fontSize: 26, color: b.muted, marginTop: 14 }, children: v.note })
        ] })
      ] });
    }
  },
  {
    id: "CN-123",
    name: "Price per day",
    goal: "Offer",
    note: "your real price, billed as shown",
    slots: [text("label", "Label", 30, "WHAT IT REALLY COSTS"), text("price", "Full price (number)", 10, "[price]", true), text("currency", "Currency", 3, "\u20AC", true), text("period", "Billing period (year or month)", 5, "year", true), text("compare", "Everyday comparison", 50, "Less than a coffee on the way to work"), text("included", "What it includes", 60, "Every feature, unlimited projects"), text("cta", "Button", 22, "Start today")],
    render: ({ b, v, h }) => {
      const tall = h > 1200, days = /^m/i.test(v.period.trim()) ? 30 : 365, unit = days === 30 ? "month" : "year";
      const p = num(v.price), day = `${v.currency} ${Number.isFinite(p) ? perDay(p, days) : "[X.XX]"}`;
      return /* @__PURE__ */ jsxs3("div", { style: { ...fill, padding: `${tall ? 100 : 64}px ${M}px`, justifyContent: "space-between" }, children: [
        v.label && /* @__PURE__ */ jsx4("span", { style: { fontSize: 28, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: b.statInk }, children: v.label }),
        /* @__PURE__ */ jsxs3("div", { style: { ...col, gap: tall ? 26 : 16 }, children: [
          /* @__PURE__ */ jsxs3("div", { style: { display: "flex", alignItems: "baseline", gap: 18, flexWrap: "wrap" }, children: [
            /* @__PURE__ */ jsxs3("span", { style: { ...tight, fontSize: tall ? 88 : 72 }, children: [
              v.currency,
              " ",
              v.price
            ] }),
            /* @__PURE__ */ jsxs3("span", { style: { fontSize: 40, color: b.muted }, children: [
              "/ ",
              unit,
              tall ? "" : ` \xF7 ${days}`
            ] })
          ] }),
          /* @__PURE__ */ jsxs3("span", { style: { fontSize: 28, color: b.muted, marginTop: -8 }, children: [
            "billed ",
            unit,
            "ly"
          ] }),
          tall && /* @__PURE__ */ jsxs3("span", { style: { fontSize: 56, color: b.muted, fontWeight: 600 }, children: [
            "\xF7 ",
            days,
            " days"
          ] }),
          /* @__PURE__ */ jsx4("div", { style: { height: 4, background: b.ink, opacity: 0.25, margin: "10px 0" } }),
          /* @__PURE__ */ jsxs3("div", { style: { display: "flex", alignItems: "center", gap: 24 }, children: [
            /* @__PURE__ */ jsx4("span", { style: { fontSize: 80, fontWeight: 700, color: b.muted }, children: "=" }),
            /* @__PURE__ */ jsx4("span", { style: { ...tight, fontSize: fit(day, 6, tall ? 180 : 150), color: b.statInk, whiteSpace: "nowrap" }, children: day })
          ] }),
          /* @__PURE__ */ jsx4("span", { style: { fontSize: 48, fontWeight: 700, marginTop: -6 }, children: "a day" })
        ] }),
        /* @__PURE__ */ jsxs3("div", { style: { ...col, gap: 14 }, children: [
          v.compare && /* @__PURE__ */ jsx4("div", { style: { fontSize: 40, lineHeight: 1.25, fontWeight: 600 }, children: v.compare }),
          v.included && /* @__PURE__ */ jsx4("div", { style: { fontSize: 32, lineHeight: 1.3, color: b.muted }, children: v.included })
        ] }),
        v.cta && /* @__PURE__ */ jsx4("span", { style: button2(b), children: v.cta })
      ] });
    }
  },
  {
    id: "CN-124",
    name: "Reasons why, with the product",
    goal: "Product",
    note: "every reason true and checkable",
    slots: [text("headline", "Headline", 50, "Reasons people switch to our planner", true), pic("photo", "Product photo"), text("r1", "Reason 1", 36, "Lies flat on any desk", true), text("r2", "Reason 2", 36, "Paper that takes ink", true), text("r3", "Reason 3", 36, "Undated, start any week", true), text("r4", "Reason 4", 36, "Fits in a laptop bag"), text("r5", "Reason 5", 36, "Refills sold separately"), text("cta", "Button", 22, "Order yours")],
    render: ({ b, v, h }) => {
      const tall = h > 1200, items = lines(v, ["r1", "r2", "r3", "r4", "r5"]).slice(0, tall ? 5 : h > 1e3 ? 4 : 3);
      const head2 = /^reasons\b/i.test(v.headline) ? `${items.length} ${v.headline[0].toLowerCase()}${v.headline.slice(1)}` : v.headline;
      return /* @__PURE__ */ jsxs3("div", { style: { ...fill, padding: `${tall ? 72 : 50}px ${M}px`, gap: tall ? 40 : 28 }, children: [
        /* @__PURE__ */ jsx4("div", { style: { ...tight, fontSize: fit(head2, 30, tall ? 72 : 64), lineHeight: 1.08 }, children: head2 }),
        /* @__PURE__ */ jsxs3("div", { style: { flex: 1, minHeight: 0, display: "flex", gap: 40 }, children: [
          /* @__PURE__ */ jsx4(Pic, { src: v.photo, b, label: "Your product photo", style: { width: tall ? 440 : 400, flex: "none", borderRadius: 28 } }),
          /* @__PURE__ */ jsx4("div", { style: { ...col, flex: 1, justifyContent: "space-around" }, children: items.map((r, i) => /* @__PURE__ */ jsxs3("div", { style: { display: "flex", alignItems: "center", gap: 22 }, children: [
            /* @__PURE__ */ jsx4("span", { style: { flex: "none", width: 56, height: 56, borderRadius: "50%", background: b.accent, color: b.onAccent, display: "grid", placeItems: "center", fontSize: 30, fontWeight: 700 }, children: i + 1 }),
            /* @__PURE__ */ jsx4("span", { style: { fontSize: fit(r, 22, 34), fontWeight: 700, lineHeight: 1.2 }, children: r })
          ] }, i)) })
        ] }),
        v.cta && /* @__PURE__ */ jsx4("div", { style: { background: b.ink, color: b.bg, borderRadius: 20, padding: tall ? "30px 0" : "22px 0", textAlign: "center", fontSize: 40, fontWeight: 700 }, children: v.cta })
      ] });
    }
  },
  {
    id: "CN-125",
    name: "Checkerboard",
    goal: "Product",
    note: "real photos, true claims",
    slots: [text("headline", "Headline", 36, "A chair that fits small flats"), pic("img1", "Picture 1"), pic("img2", "Picture 2"), text("t1", "Text cell 1", 40, "Folds flat behind a door", true), text("t2", "Text cell 2", 40, "Opens with one hand", true), text("t3", "Text cell 3 (when there is no picture 2)", 40, "Holds its shape for years")],
    render: ({ b, v, h }) => {
      const sq = h > 1e3 && h < 1200, top = sq || !v.headline ? 0 : h > 1200 ? 270 : 150;
      const cell = (words, background, color, extra) => /* @__PURE__ */ jsxs3("div", { style: { ...col, background, color, justifyContent: "center", alignItems: "center", textAlign: "center", padding: 56, boxSizing: "border-box", gap: 18 }, children: [
        extra,
        /* @__PURE__ */ jsx4("span", { style: { ...tight, fontSize: fit(words, 18, 52), lineHeight: 1.12 }, children: words })
      ] });
      return /* @__PURE__ */ jsxs3("div", { style: fill, children: [
        top > 0 && /* @__PURE__ */ jsx4("div", { style: { height: top, flex: "none", display: "flex", alignItems: "center", justifyContent: "center", padding: `0 ${M}px`, textAlign: "center" }, children: /* @__PURE__ */ jsx4("span", { style: { ...tight, fontSize: fit(v.headline, 24, h > 1200 ? 64 : 52), lineHeight: 1.1 }, children: v.headline }) }),
        /* @__PURE__ */ jsxs3("div", { style: { flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr" }, children: [
          /* @__PURE__ */ jsx4(Pic, { src: v.img1, b, label: "Picture 1" }),
          cell(v.t1, b.accent, b.onAccent, sq && v.headline ? /* @__PURE__ */ jsx4("span", { style: { fontSize: 28, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase" }, children: v.headline }) : null),
          cell(v.t2, b.bubble, b.ink),
          v.img2 || !v.t3?.trim() ? /* @__PURE__ */ jsx4(Pic, { src: v.img2, b, label: "Picture 2" }) : cell(v.t3, b.ink, b.bg)
        ] })
      ] });
    }
  },
  {
    id: "CN-126",
    name: "Photo with story captions",
    goal: "Attention",
    note: "your photo; customer words only if real",
    slots: [pic("photo", "Photo"), text("l1", "Line 1", 34, "I stopped carrying three chargers", true), text("l2", "Line 2", 34, "this one does all of them"), text("l3", "Line 3", 34, "(even the laptop)"), text("sticker", "Sticker", 18, "real use"), text("handle", "Handle", 24, "@yourbrand")],
    render: ({ b, v, h }) => /* @__PURE__ */ jsxs3("div", { style: fill, children: [
      /* @__PURE__ */ jsx4(Pic, { src: v.photo, b, label: "Your photo", style: { position: "absolute", inset: 0, padding: "60px 60px 110px" } }),
      v.sticker && /* @__PURE__ */ jsx4("span", { style: { position: "absolute", left: M, top: h > 1200 ? 160 : 120, background: b.accent, color: b.onAccent, padding: "12px 26px", borderRadius: 14, fontSize: 30, fontWeight: 700, transform: "rotate(-6deg)" }, children: v.sticker }),
      /* @__PURE__ */ jsx4("div", { style: { position: "absolute", left: 60, right: 60, top: Math.round(h * 0.42), ...col, alignItems: "center", fontFamily: SYSTEM }, children: lines(v, ["l1", "l2", "l3"]).map((l, i) => /* @__PURE__ */ jsx4("span", { style: { background: "#fff", color: "#000", borderRadius: 10, padding: "14px 22px", fontSize: 44, fontWeight: 600, lineHeight: 1.2, textAlign: "center", marginTop: i ? -4 : 0 }, children: l }, i)) }),
      v.handle && /* @__PURE__ */ jsx4("span", { style: { position: "absolute", left: M, bottom: h > 1200 ? 70 : 44, background: "rgba(0,0,0,.6)", color: "#fff", borderRadius: 999, padding: "8px 20px", fontSize: 26, fontFamily: SYSTEM }, children: v.handle })
    ] })
  },
  {
    id: "CN-127",
    name: "Objection comment, answered",
    goal: "Trust",
    note: "a real comment, quoted exactly",
    slots: [text("commenter", "Who commented", 24, "A follower", true), text("comment", "The comment", 110, "Looks nice, but will it last more than a season?", true), text("answer", "Your answer, *marked*", 70, "Fair question. *Here\u2019s what\u2019s inside the seam.*", true), text("detail", "More", 140, "Double stitching and a replaceable zip, shown below."), pic("proof", "Proof picture")],
    render: ({ b, v, h }) => {
      const tall = h > 1200, proof = !!v.proof;
      return /* @__PURE__ */ jsxs3("div", { style: { ...fill, padding: `${tall ? 100 : 56}px ${M}px`, gap: tall ? 60 : 44, justifyContent: proof ? "flex-start" : "center" }, children: [
        /* @__PURE__ */ jsxs3("div", { style: { background: "#fff", color: DARK, borderRadius: 28, padding: "32px 40px", boxShadow: "0 24px 60px rgba(0,0,0,.28)", transform: "rotate(-1.5deg)", display: "flex", gap: 24, fontFamily: SYSTEM, margin: "0 18px" }, children: [
          /* @__PURE__ */ jsx4("span", { style: { flex: "none", width: 64, height: 64, borderRadius: "50%", background: b.accent, color: b.onAccent, display: "grid", placeItems: "center", fontSize: 30, fontWeight: 700 }, children: v.commenter.trim()[0]?.toUpperCase() }),
          /* @__PURE__ */ jsxs3("div", { style: { ...col, gap: 8, minWidth: 0 }, children: [
            /* @__PURE__ */ jsx4("span", { style: { fontSize: 28, fontWeight: 700 }, children: v.commenter }),
            /* @__PURE__ */ jsx4("span", { style: { fontSize: Math.max(30, fit(v.comment, 60, 36)), lineHeight: 1.3 }, children: v.comment }),
            /* @__PURE__ */ jsx4("span", { style: { fontSize: 24, color: GREY, fontWeight: 600 }, children: "Reply" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs3("div", { style: { ...col, gap: 24 }, children: [
          /* @__PURE__ */ jsx4("div", { style: { ...tight, fontSize: fit(v.answer, 34, 72), lineHeight: 1.14 }, children: underlined(v.answer, b) }),
          v.detail && !(proof && !tall) && /* @__PURE__ */ jsx4("div", { style: { fontSize: 36, lineHeight: 1.3, color: b.muted }, children: v.detail })
        ] }),
        proof && /* @__PURE__ */ jsx4(Pic, { src: v.proof, b, label: "", style: { flex: 1, minHeight: 200, borderRadius: 24 } })
      ] });
    }
  },
  {
    id: "CN-128",
    name: "Press quote",
    goal: "Trust",
    note: "real coverage, exact words, logo only with permission",
    slots: [text("outlet", "Outlet name", 30, "Name of the outlet", true), text("quote", "Their exact words", 140, "[The sentence from the article, word for word.]", true), text("article", "Article title", 70, "Title of the article", true), text("date", "Date", 20, "[date]", true), text("link", "Where to read it", 40, "Link in our bio"), pic("logo", "Outlet logo")],
    render: ({ b, v, h }) => {
      const tall = h > 1200;
      return /* @__PURE__ */ jsxs3("div", { style: { ...fill, padding: `${tall ? 110 : 64}px ${M}px`, justifyContent: "space-between" }, children: [
        /* @__PURE__ */ jsxs3("div", { style: { ...col, alignItems: "center", gap: 18 }, children: [
          v.logo ? /* @__PURE__ */ jsx4("img", { src: v.logo, alt: "", style: { height: 70, maxWidth: 500, objectFit: "contain" } }) : /* @__PURE__ */ jsx4("span", { style: { fontSize: 36, fontWeight: 700, letterSpacing: ".16em", textTransform: "uppercase", textAlign: "center" }, children: v.outlet }),
          /* @__PURE__ */ jsx4("span", { style: { width: 160, height: 2, background: b.ink } })
        ] }),
        /* @__PURE__ */ jsxs3("div", { children: [
          /* @__PURE__ */ jsx4("div", { style: { fontFamily: SERIF, fontSize: tall ? 220 : 180, lineHeight: 0.6, height: tall ? 110 : 90, color: b.statInk }, children: "\u201C" }),
          /* @__PURE__ */ jsx4("div", { style: { fontFamily: SERIF, fontSize: fit(v.quote, 70, tall ? 66 : 58), lineHeight: 1.28 }, children: v.quote })
        ] }),
        /* @__PURE__ */ jsxs3("div", { style: { ...col, gap: 10 }, children: [
          /* @__PURE__ */ jsx4("span", { style: { fontSize: 28, fontStyle: "italic", lineHeight: 1.3 }, children: v.article }),
          /* @__PURE__ */ jsxs3("span", { style: { fontSize: 26, color: b.muted }, children: [
            v.outlet,
            v.date ? ` \xB7 ${v.date}` : ""
          ] }),
          v.link && /* @__PURE__ */ jsx4("span", { style: { fontSize: 26, fontWeight: 700, marginTop: 10 }, children: v.link })
        ] })
      ] });
    }
  },
  {
    id: "CN-129",
    name: "Low-star review, answered",
    goal: "Trust",
    note: "a real public review, verbatim, and a real change",
    slots: [text("stars", "Stars given (1-5)", 1, "2", true), text("review", "The review, verbatim", 150, "[The review, word for word.]", true), text("reviewer", "Reviewer", 30, "First name, initial", true), text("where", "Where it was left", 24, "Review on our shop", true), text("answer", "Your answer", 120, "You were right: the sizing ran small.", true), text("changed", "What changed", 70, "We re-cut the pattern and the size guide now says so.")],
    render: ({ b, v, h }) => {
      const tall = h > 1200;
      return /* @__PURE__ */ jsxs3("div", { style: { ...fill, padding: `${tall ? 100 : 50}px ${M}px`, justifyContent: "center", gap: tall ? 70 : h > 1e3 ? 50 : 34 }, children: [
        /* @__PURE__ */ jsxs3("div", { style: { background: "#fff", color: DARK, border: `2px solid ${DARK}`, borderRadius: 24, padding: "36px 44px", ...col, gap: 22, fontFamily: SYSTEM }, children: [
          /* @__PURE__ */ jsx4(Stars, { n: clamp(parseInt(v.stars) || 0, 0, 5), size: 44, color: DARK }),
          /* @__PURE__ */ jsxs3("span", { style: { fontSize: Math.max(30, fit(v.review, 70, 42)), lineHeight: 1.3 }, children: [
            "\u201C",
            v.review,
            "\u201D"
          ] }),
          /* @__PURE__ */ jsxs3("span", { style: { fontSize: 26, color: GREY }, children: [
            v.reviewer,
            " \xB7 ",
            v.where
          ] })
        ] }),
        /* @__PURE__ */ jsxs3("div", { style: { ...col, gap: 18 }, children: [
          /* @__PURE__ */ jsx4("span", { style: { fontSize: 28, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: b.statInk }, children: "Our answer" }),
          /* @__PURE__ */ jsx4("div", { style: { borderLeft: `6px solid ${b.accent}`, paddingLeft: 30, fontSize: fit(v.answer, 40, tall ? 64 : 58), fontWeight: 700, lineHeight: 1.15 }, children: v.answer })
        ] }),
        v.changed && /* @__PURE__ */ jsx4("div", { style: { fontSize: 32, lineHeight: 1.3, color: b.muted }, children: v.changed })
      ] });
    }
  },
  {
    id: "CN-130",
    name: "Order summary",
    goal: "Offer",
    note: "real prices, sums that add up",
    slots: [
      text("title", "Title", 24, "Your order", true),
      text("i1", "Item 1", 30, "Starter kit", true),
      text("p1", "Price 1", 10, "\u20AC [price]", true),
      text("i2", "Item 2", 30, "Refill pack"),
      text("p2", "Price 2", 10, "\u20AC [price]"),
      text("i3", "Item 3", 30, "Shipping"),
      text("p3", "Price 3", 10, "Free"),
      text("discount", "Discount", 24, "First-order discount"),
      text("dp", "Discount amount", 10, "\u20AC [amount]"),
      text("total", "Total", 10, "\u20AC [price]", true),
      text("button", "Button", 22, "Complete order", true),
      text("terms", "Terms", 70, "Valid until [date]."),
      pic("thumb", "Product picture")
    ],
    render: ({ b, v, h }) => {
      const tall = h > 1200, small = h < 1e3;
      const items = [1, 2, 3].map((n) => [v[`i${n}`], v[`p${n}`]]).filter(([i]) => i?.trim());
      const val = (p) => /^\s*free\s*$/i.test(p) ? 0 : num(p);
      const sums = [...items.map(([, p]) => val(p)), num(v.dp), num(v.total)];
      const wrong = v.discount && v.dp ? sums.every(Number.isFinite) && Math.abs(sums.slice(0, -2).reduce((a, x) => a + x, 0) - sums[sums.length - 2] - sums[sums.length - 1]) > 5e-3 : [...sums.slice(0, -2), sums[sums.length - 1]].every(Number.isFinite) && Math.abs(sums.slice(0, -2).reduce((a, x) => a + x, 0) - sums[sums.length - 1]) > 5e-3;
      const row = { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24, fontSize: 34, fontVariantNumeric: "tabular-nums" };
      return /* @__PURE__ */ jsx4("div", { style: { ...fill, padding: `${tall ? 110 : small ? 30 : 56}px ${M}px` }, children: /* @__PURE__ */ jsxs3("div", { style: { flex: 1, background: "#fff", color: DARK, borderRadius: 28, padding: `${small ? 36 : 50}px 50px`, ...col, justifyContent: "space-between", fontFamily: SYSTEM, boxShadow: "0 30px 80px rgba(0,0,0,.25)" }, children: [
        /* @__PURE__ */ jsx4("span", { style: { fontSize: 40, fontWeight: 700 }, children: v.title }),
        /* @__PURE__ */ jsxs3("div", { style: { ...col, gap: tall ? 34 : small ? 14 : 22 }, children: [
          items.map(([i, p], n) => /* @__PURE__ */ jsxs3("div", { style: row, children: [
            /* @__PURE__ */ jsxs3("span", { style: { display: "flex", alignItems: "center", gap: 24 }, children: [
              n === 0 && v.thumb && /* @__PURE__ */ jsx4("img", { src: v.thumb, alt: "", style: { width: small ? 90 : 120, height: small ? 90 : 120, objectFit: "cover", borderRadius: 16 } }),
              i
            ] }),
            /* @__PURE__ */ jsx4("span", { style: { whiteSpace: "nowrap" }, children: p })
          ] }, n)),
          v.discount && /* @__PURE__ */ jsxs3("div", { style: { ...row, background: b.accent, color: b.onAccent, borderRadius: 14, padding: "12px 20px", margin: "0 -20px", fontWeight: 600 }, children: [
            /* @__PURE__ */ jsx4("span", { children: v.discount }),
            /* @__PURE__ */ jsx4("span", { style: { whiteSpace: "nowrap" }, children: /^[−-]/.test(v.dp.trim()) ? v.dp : `\u2212 ${v.dp}` })
          ] })
        ] }),
        /* @__PURE__ */ jsxs3("div", { style: { ...row, borderTop: "3px solid #e4e4e7", paddingTop: small ? 16 : 26 }, children: [
          /* @__PURE__ */ jsx4("span", { style: { fontSize: 40, fontWeight: 700 }, children: "Total" }),
          /* @__PURE__ */ jsx4("span", { style: { fontSize: 64, fontWeight: 800, whiteSpace: "nowrap" }, children: v.total })
        ] }),
        wrong && /* @__PURE__ */ jsx4("span", { style: { fontSize: 26, color: "#c62828", fontWeight: 700 }, children: "Check the sums: the lines don\u2019t add up to the total." }),
        /* @__PURE__ */ jsx4("div", { style: { background: b.accent, color: b.onAccent, borderRadius: 18, padding: small ? "22px 0" : "30px 0", textAlign: "center", fontSize: 36, fontWeight: 700 }, children: v.button }),
        v.terms && /* @__PURE__ */ jsx4("span", { style: { fontSize: 24, color: GREY, textAlign: "center" }, children: v.terms })
      ] }) });
    }
  },
  {
    id: "CN-131",
    name: "Annotated screenshot",
    goal: "Product",
    note: "your real screenshot, client data blurred",
    slots: [text("headline", "Headline", 44, "The button our clients use most", true), pic("screen", "Screenshot"), text("note", "Scribbled note", 40, "one tap and the invoice is sent", true), text("x", "Circle position across (0-100)", 3, "72", true), text("y", "Circle position down (0-100)", 3, "40", true), text("size", "Circle size S, M or L", 1, "M")],
    render: ({ b, v, h }) => {
      const tall = h > 1200, top = tall ? 300 : h > 1e3 ? 230 : 190, SW = W - 2 * M, SH = h - top - (tall ? 90 : 44);
      const r = { S: 90, L: 200 }[v.size?.trim().toUpperCase()] ?? 140, rx = r * 1.3, ry = r * 0.72;
      const cx = clamp(+v.x || 50, 0, 100) / 100 * SW, cy = clamp(+v.y || 50, 0, 100) / 100 * SH;
      const NW = 400, NH = Math.ceil(v.note.length / 16) * 52 + 36, above = cy > SH / 2;
      const nx = clamp(cx - NW / 2 + (cx > SW / 2 ? -150 : 150), 16, SW - NW - 16);
      const ny = clamp(above ? cy - ry - 70 - NH : cy + ry + 70, 16, SH - NH - 16);
      const sx = nx + NW / 2, sy = above ? ny + NH : ny;
      const dx = sx - cx, dy = sy - cy, k = 1.12 / Math.sqrt((dx / rx) ** 2 + (dy / ry) ** 2 || 1), ex = cx + dx * k, ey = cy + dy * k;
      const ang = Math.atan2(ey - sy, ex - sx), head2 = (a) => `M${ex} ${ey} L${ex - 34 * Math.cos(ang + a)} ${ey - 34 * Math.sin(ang + a)}`;
      const mx = (sx + ex) / 2 - (ey - sy) * 0.2, my = (sy + ey) / 2 + (ex - sx) * 0.2;
      return /* @__PURE__ */ jsxs3("div", { style: fill, children: [
        /* @__PURE__ */ jsx4("div", { style: { ...tight, position: "absolute", left: M, right: M, top: tall ? 80 : 50, fontSize: fit(v.headline, 24, 64), lineHeight: 1.1 }, children: v.headline }),
        /* @__PURE__ */ jsxs3("div", { style: { position: "absolute", left: M, top, width: SW, height: SH, borderRadius: 24, border: `2px solid ${b.muted}`, background: "#fff", overflow: "hidden", boxSizing: "border-box" }, children: [
          v.screen ? /* @__PURE__ */ jsx4("img", { src: v.screen, alt: "", style: { width: "100%", height: "100%", objectFit: "contain" } }) : /* @__PURE__ */ jsxs3("div", { style: { position: "absolute", inset: 0, fontFamily: SYSTEM, color: DARK }, children: [
            /* @__PURE__ */ jsxs3("div", { style: { height: 64, background: "#eef0f3", display: "flex", alignItems: "center", gap: 12, padding: "0 26px" }, children: [
              ["#ff6159", "#ffbd2e", "#28c941"].map((c) => /* @__PURE__ */ jsx4("span", { style: { width: 18, height: 18, borderRadius: "50%", background: c } }, c)),
              /* @__PURE__ */ jsx4("span", { style: { marginLeft: 20, background: "#fff", borderRadius: 999, padding: "4px 22px", fontSize: 24, color: GREY }, children: "your-app" })
            ] }),
            /* @__PURE__ */ jsxs3("div", { style: { padding: "40px 44px", ...col, gap: 12 }, children: [
              /* @__PURE__ */ jsx4("span", { style: { fontSize: 44, fontWeight: 700 }, children: "Your screenshot" }),
              /* @__PURE__ */ jsx4("span", { style: { fontSize: 28, color: GREY }, children: "Add it to the screen slot. Blur client data." })
            ] }),
            /* @__PURE__ */ jsx4("span", { style: { position: "absolute", left: `${clamp(+v.x || 50, 0, 100)}%`, top: `${clamp(+v.y || 50, 0, 100)}%`, transform: "translate(-50%,-50%)", background: b.accent, color: b.onAccent, borderRadius: 14, padding: "16px 34px", fontSize: 30, fontWeight: 700, whiteSpace: "nowrap" }, children: "Send" })
          ] }),
          /* @__PURE__ */ jsx4("svg", { width: SW, height: SH, style: { position: "absolute", inset: 0, overflow: "visible" }, fill: "none", strokeLinecap: "round", strokeLinejoin: "round", children: [[DARK, 14], [b.accent, 8]].map(([stroke, w]) => /* @__PURE__ */ jsxs3("g", { stroke: String(stroke), strokeWidth: w, children: [
            /* @__PURE__ */ jsx4("path", { d: scribble(cx, cy, rx, ry) }),
            /* @__PURE__ */ jsx4("path", { d: `M${sx} ${sy} Q${mx} ${my} ${ex} ${ey}` }),
            /* @__PURE__ */ jsx4("path", { d: `${head2(0.5)} ${head2(-0.5)}` })
          ] }, stroke)) }),
          /* @__PURE__ */ jsx4("div", { style: { position: "absolute", left: nx, top: ny, width: NW, boxSizing: "border-box", background: "#fffbe8", color: DARK, borderRadius: 10, padding: "14px 24px", fontFamily: HAND, fontSize: 40, lineHeight: 1.25, transform: "rotate(-3deg)", boxShadow: "0 10px 30px rgba(0,0,0,.22)" }, children: v.note })
        ] })
      ] });
    }
  },
  {
    id: "CN-132",
    name: "Search suggestions",
    goal: "Attention",
    note: "real searches, or say it is an illustration",
    slots: [text("typed", "What they type", 30, "why do my plants keep", true), text("s1", "Suggestion 1", 40, "why do my plants keep dying", true), text("s2", "Suggestion 2", 40, "why do my plants keep drooping"), text("punch", "Highlighted suggestion", 40, "why do my plants keep dying indoors", true), text("headline", "Headline", 60, "Usually it\u2019s the light, not you.", true)],
    render: ({ b, v, h }) => {
      const tall = h > 1200, rowH = h < 1e3 ? 84 : 96;
      const done = (s) => s.toLowerCase().startsWith(v.typed.toLowerCase()) ? /* @__PURE__ */ jsxs3(Fragment, { children: [
        s.slice(0, v.typed.length),
        /* @__PURE__ */ jsx4("b", { children: s.slice(v.typed.length) })
      ] }) : s;
      return /* @__PURE__ */ jsxs3("div", { style: { ...fill, padding: `${tall ? 200 : h < 1e3 ? 50 : 90}px ${M}px ${tall ? 110 : 60}px`, justifyContent: "space-between" }, children: [
        /* @__PURE__ */ jsxs3("div", { style: { background: "#fff", color: DARK, borderRadius: 40, boxShadow: "0 30px 80px rgba(0,0,0,.28)", fontFamily: SYSTEM, paddingBottom: 14, overflow: "hidden" }, children: [
          /* @__PURE__ */ jsxs3("div", { style: { display: "flex", alignItems: "center", gap: 24, height: 110, padding: "0 40px", borderBottom: "2px solid #ececef", fontSize: 40 }, children: [
            /* @__PURE__ */ jsx4(Lens, { size: 40, color: GREY }),
            /* @__PURE__ */ jsx4("span", { style: { whiteSpace: "nowrap", overflow: "hidden" }, children: v.typed }),
            /* @__PURE__ */ jsx4("span", { style: { width: 3, height: 48, background: DARK, marginLeft: -16 } })
          ] }),
          [v.s1, v.s2, v.punch].filter((s) => s?.trim()).map((s, i, all) => {
            const on = i === all.length - 1;
            return /* @__PURE__ */ jsxs3("div", { style: { display: "flex", alignItems: "center", gap: 24, height: rowH, padding: "0 26px", margin: "6px 14px 0", borderRadius: 18, fontSize: fit(s, 34, 34), background: on ? b.accent : "transparent", color: on ? b.onAccent : DARK, fontWeight: 400 }, children: [
              /* @__PURE__ */ jsx4(Lens, { size: 28, color: on ? b.onAccent : GREY }),
              /* @__PURE__ */ jsx4("span", { style: { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: done(s) })
            ] }, i);
          })
        ] }),
        /* @__PURE__ */ jsx4("div", { style: { ...tight, fontSize: fit(v.headline, 30, tall ? 72 : 64), lineHeight: 1.1 }, children: v.headline })
      ] });
    }
  },
  {
    id: "CN-133",
    name: "Incoming call",
    goal: "Attention",
    note: "the caller is you, neutral design",
    slots: [text("caller", "Who is calling", 24, "Your accountant", true), text("status", "Status line", 30, "calling about your tax return"), text("headline", "Headline", 60, "Better we call now than the tax office later.", true), text("decline", "Left button", 14, "Later"), text("accept", "Right button", 14, "Answer"), pic("avatar", "Picture")],
    render: ({ b, v, h }) => {
      const tall = h > 1200, PW = tall ? 600 : 480, PH = tall ? h - 330 : h - 90;
      const key = (on, label) => /* @__PURE__ */ jsxs3("div", { style: { ...col, alignItems: "center", gap: 16 }, children: [
        /* @__PURE__ */ jsx4("span", { style: { width: 128, height: 128, borderRadius: "50%", background: on ? b.accent : "#4a505e", display: "grid", placeItems: "center" }, children: /* @__PURE__ */ jsx4("svg", { width: "56", height: "56", viewBox: "0 0 24 24", style: { transform: on ? "none" : "rotate(135deg)" }, children: /* @__PURE__ */ jsx4("path", { d: HANDSET, fill: on ? b.onAccent : "#fff" }) }) }),
        /* @__PURE__ */ jsx4("span", { style: { fontSize: 26 }, children: label })
      ] });
      const phone = /* @__PURE__ */ jsxs3("div", { style: { width: PW, height: PH, flex: "none", boxSizing: "border-box", borderRadius: 64, border: "10px solid #2a2e38", background: "linear-gradient(180deg,#2b3244,#0d1017)", color: "#fff", fontFamily: SYSTEM, ...col, alignItems: "center", justifyContent: "space-between", padding: "64px 36px 50px", textAlign: "center" }, children: [
        /* @__PURE__ */ jsxs3("div", { style: { ...col, gap: 12 }, children: [
          /* @__PURE__ */ jsx4("span", { style: { fontSize: fit(v.caller, 16, 52), fontWeight: 600 }, children: v.caller }),
          v.status && /* @__PURE__ */ jsx4("span", { style: { fontSize: 28, color: "#c9cdd6", lineHeight: 1.25 }, children: v.status })
        ] }),
        /* @__PURE__ */ jsx4("span", { style: { width: 190, height: 190, borderRadius: "50%", overflow: "hidden", background: b.accent, color: b.onAccent, display: "grid", placeItems: "center", fontSize: 90, fontWeight: 700 }, children: v.avatar ? /* @__PURE__ */ jsx4("img", { src: v.avatar, alt: "", style: { width: "100%", height: "100%", objectFit: "cover" } }) : v.caller.trim()[0]?.toUpperCase() }),
        /* @__PURE__ */ jsxs3("div", { style: { display: "flex", justifyContent: "space-between", alignSelf: "stretch", padding: "0 20px" }, children: [
          key(false, v.decline || "Decline"),
          key(true, v.accept || "Accept")
        ] })
      ] });
      return tall ? /* @__PURE__ */ jsxs3("div", { style: { ...fill, alignItems: "center", padding: `80px ${M}px 60px`, gap: 50 }, children: [
        /* @__PURE__ */ jsx4("div", { style: { ...tight, fontSize: fit(v.headline, 30, 60), lineHeight: 1.1, textAlign: "center" }, children: v.headline }),
        phone
      ] }) : /* @__PURE__ */ jsxs3("div", { style: { ...fill, flexDirection: "row", alignItems: "center", padding: `0 ${M}px`, gap: 50 }, children: [
        /* @__PURE__ */ jsx4("div", { style: { ...tight, flex: 1, fontSize: fit(v.headline, 24, 72), lineHeight: 1.1 }, children: v.headline }),
        phone
      ] });
    }
  },
  {
    id: "CN-134",
    name: "Bar chart",
    goal: "Trust",
    note: "real data, named source",
    slots: [text("title", "Title", 50, "Average wait for a first reply", true), text("unit", "Unit", 10, "hours"), text("l1", "Label 1", 20, "Email", true), text("v1", "Value 1 (number)", 8, "[number]", true), text("l2", "Label 2", 20, "Phone", true), text("v2", "Value 2 (number)", 8, "[number]", true), text("l3", "Label 3", 20, "Our live chat"), text("v3", "Value 3 (number)", 8, "[number]"), text("l4", "Label 4", 20, ""), text("v4", "Value 4 (number)", 8, ""), text("highlight", "Which bar (1-4)", 1, "3", true), text("source", "Source", 80, "Source: [who measured it, when]", true)],
    render: ({ b, v, h }) => {
      const tall = h > 1200, barH = tall ? 100 : h > 1e3 ? 80 : 66, TRACK = 600;
      const val = (s) => /^\s*\d+([.,]\d+)?\s*$/.test(s ?? "") ? Number(s.trim().replace(",", ".")) : NaN;
      const rows = [1, 2, 3, 4].map((n) => ({ n, l: v[`l${n}`], raw: v[`v${n}`] ?? "", x: val(v[`v${n}`]) })).filter((r) => r.l?.trim());
      const real = rows.every((r) => Number.isFinite(r.x)), top = Math.max(...rows.map((r) => r.x), 0) || 1;
      const DEMO = [0.85, 0.6, 0.3, 0.45];
      return /* @__PURE__ */ jsxs3("div", { style: { ...fill, padding: `${tall ? 100 : 60}px ${M}px ${tall ? 80 : 50}px`, justifyContent: "space-between" }, children: [
        /* @__PURE__ */ jsx4("div", { style: { ...tight, fontSize: fit(v.title, 26, 64), lineHeight: 1.1 }, children: v.title }),
        /* @__PURE__ */ jsx4("div", { style: { ...col, gap: tall ? 44 : h > 1e3 ? 30 : 20 }, children: rows.map((r, i) => {
          const on = +v.highlight === r.n, c = on ? b.statInk : soft(b, 25), len = Math.max(real ? r.x / top : DEMO[i], 0.02) * TRACK;
          return /* @__PURE__ */ jsxs3("div", { children: [
            /* @__PURE__ */ jsx4("div", { style: { fontSize: 32, fontWeight: on ? 700 : 500, marginBottom: 10 }, children: r.l }),
            /* @__PURE__ */ jsxs3("div", { style: { display: "flex", alignItems: "center", gap: 24 }, children: [
              /* @__PURE__ */ jsx4("span", { style: { width: len, height: barH, borderRadius: 12, boxSizing: "border-box", background: real ? c : `color-mix(in srgb, ${c} 45%, transparent)`, border: real ? "none" : `4px dashed ${c}` } }),
              /* @__PURE__ */ jsxs3("span", { style: { fontSize: 40, fontWeight: 700, whiteSpace: "nowrap" }, children: [
                r.raw,
                v.unit ? ` ${v.unit}` : ""
              ] })
            ] })
          ] }, r.n);
        }) }),
        /* @__PURE__ */ jsx4("span", { style: { fontSize: 24, color: b.muted }, children: v.source })
      ] });
    }
  },
  {
    id: "CN-135",
    name: "Rating summary",
    goal: "Trust",
    note: "figures copied from the platform, dated",
    slots: [text("rating", "Average rating", 3, "\u2014", true), text("count", "Number of reviews", 8, "[number]", true), text("platform", "Where", 24, "our shop page", true), text("n5", "5-star reviews", 7, "\u2014"), text("n4", "4-star reviews", 7, "\u2014"), text("n3", "3-star reviews", 7, "\u2014"), text("n2", "2-star reviews", 7, "\u2014"), text("n1", "1-star reviews", 7, "\u2014"), text("quote", "One short review", 90, "[A real review, word for word.]"), text("asof", "As of", 20, "As of [date]", true)],
    render: ({ b, v, h }) => {
      const tall = h > 1200, rating = num(v.rating), counts = [5, 4, 3, 2, 1].map((s) => ({ s, raw: v[`n${s}`] ?? "", x: num((v[`n${s}`] ?? "").replace(/[,.](?=\d{3}\b)/g, "")) }));
      const shown = counts.some((c) => c.raw.trim()), real = counts.every((c) => Number.isFinite(c.x)), total = counts.reduce((a, c) => a + (c.x || 0), 0) || 1;
      const DEMO = [0.8, 0.5, 0.3, 0.2, 0.1];
      return /* @__PURE__ */ jsxs3("div", { style: { ...fill, padding: `${tall ? 100 : 56}px ${M}px ${tall ? 80 : 44}px`, justifyContent: "space-between" }, children: [
        /* @__PURE__ */ jsxs3("div", { style: { display: "flex", alignItems: "center", gap: 44 }, children: [
          /* @__PURE__ */ jsx4("span", { style: { ...tight, fontSize: tall ? 200 : 170, lineHeight: 0.9 }, children: v.rating }),
          /* @__PURE__ */ jsxs3("div", { style: { ...col, gap: 16 }, children: [
            /* @__PURE__ */ jsx4(Stars, { n: Number.isFinite(rating) ? rating : 0, size: 56, color: b.statInk }),
            /* @__PURE__ */ jsxs3("span", { style: { fontSize: 30, lineHeight: 1.3 }, children: [
              "from ",
              v.count,
              " reviews on ",
              v.platform
            ] })
          ] })
        ] }),
        shown && /* @__PURE__ */ jsx4("div", { style: { ...col, gap: tall ? 22 : h > 1e3 ? 16 : 10 }, children: counts.map((c, i) => {
          const color = c.s === 5 ? b.statInk : soft(b, 25), w = (real ? c.x / total : DEMO[i]) * 640;
          return /* @__PURE__ */ jsxs3("div", { style: { display: "flex", alignItems: "center", gap: 22 }, children: [
            /* @__PURE__ */ jsxs3("span", { style: { width: 70, fontSize: 28, fontWeight: 600 }, children: [
              c.s,
              " \u2605"
            ] }),
            /* @__PURE__ */ jsx4("span", { style: { width: 640, height: tall ? 44 : 36, borderRadius: 10, background: soft(b, 8), position: "relative" }, children: /* @__PURE__ */ jsx4("span", { style: { position: "absolute", left: 0, top: 0, bottom: 0, width: Math.max(w, 6), borderRadius: 10, boxSizing: "border-box", background: real ? color : `color-mix(in srgb, ${color} 45%, transparent)`, border: real ? "none" : `3px dashed ${color}` } }) }),
            /* @__PURE__ */ jsx4("span", { style: { fontSize: 28, color: b.muted }, children: real ? `${Math.round(c.x / total * 100)}%` : "[%]" })
          ] }, c.s);
        }) }),
        tall && v.quote && /* @__PURE__ */ jsxs3("div", { style: { fontSize: 36, fontStyle: "italic", lineHeight: 1.3 }, children: [
          "\u201C",
          v.quote,
          "\u201D"
        ] }),
        /* @__PURE__ */ jsx4("span", { style: { fontSize: 24, color: b.muted }, children: v.asof })
      ] });
    }
  },
  {
    id: "CN-136",
    name: "News lower third",
    goal: "Attention",
    note: "your own news, no real broadcaster",
    slots: [pic("photo", "Photo"), text("tag", "Tag", 12, "UPDATE", true), text("channel", "Channel (your brand)", 20, "Your brand", true), text("headline", "Headline", 70, "Our second workshop opens downtown", true), text("ticker", "Ticker", 80, "Doors open [date] \xB7 Free coffee on day one")],
    render: ({ b, v, h }) => {
      const tall = h > 1200, bottom = tall ? 110 : h > 1e3 ? 80 : 40;
      return /* @__PURE__ */ jsxs3("div", { style: fill, children: [
        /* @__PURE__ */ jsx4(Pic, { src: v.photo, b, label: "Your photo", style: { position: "absolute", inset: 0, paddingTop: tall ? 200 : 130, paddingBottom: tall ? 400 : 300 } }),
        /* @__PURE__ */ jsx4("span", { style: { position: "absolute", left: M, top: tall ? 100 : 50, background: b.accent, color: b.onAccent, padding: "10px 24px", fontSize: 30, fontWeight: 800, letterSpacing: ".08em", textTransform: "uppercase" }, children: v.tag }),
        /* @__PURE__ */ jsx4("span", { style: { position: "absolute", right: M, top: tall ? 100 : 50, background: "#fff", color: DARK, padding: "10px 20px", fontSize: 26, fontWeight: 700 }, children: v.channel }),
        /* @__PURE__ */ jsxs3("div", { style: { position: "absolute", left: 0, right: 0, bottom, ...col }, children: [
          /* @__PURE__ */ jsx4("div", { style: { background: "#fff", color: DARK, borderLeft: `14px solid ${b.accent}`, margin: `0 ${M - 20}px`, padding: "26px 36px", fontSize: fit(v.headline, 34, 50), fontWeight: 800, lineHeight: 1.12, textTransform: "uppercase" }, children: v.headline }),
          v.ticker && /* @__PURE__ */ jsx4("div", { style: { background: DARK, color: "#fff", margin: `0 ${M - 20}px`, padding: "14px 36px", fontSize: 28, whiteSpace: "nowrap", overflow: "hidden" }, children: v.ticker })
        ] })
      ] });
    }
  },
  {
    id: "CN-137",
    name: "Billboard",
    goal: "Attention",
    note: "an illustration, not a real campaign",
    slots: [text("headline", "On the billboard", 60, "Your website is open on Sundays. Are you?", true), text("brand", "Brand line", 24, "yourbrand.com", true), text("caption", "Line under", 70, "If we had a billboard, this is what it would say."), pic("sky", "Background photo")],
    render: ({ b, v, h }) => {
      const ground = Math.round(h * 0.68), pTop = Math.round(h * 0.12), pH = ground - pTop - Math.round(h * 0.11);
      return /* @__PURE__ */ jsxs3("div", { style: fill, children: [
        /* @__PURE__ */ jsx4("div", { style: { position: "absolute", left: 0, right: 0, top: 0, height: ground, background: "linear-gradient(180deg,#7fb6e6,#d6ebfa)" }, children: v.sky && /* @__PURE__ */ jsx4("img", { src: v.sky, alt: "", style: { width: "100%", height: "100%", objectFit: "cover" } }) }),
        [260, 820].map((x) => /* @__PURE__ */ jsx4("span", { style: { position: "absolute", left: x - 14, top: pTop + pH, width: 28, height: ground - pTop - pH + 50, background: "#3a3f4b" } }, x)),
        [300, 780].map((x) => /* @__PURE__ */ jsx4("span", { style: { position: "absolute", left: x - 30, top: pTop - 34, width: 60, height: 22, borderRadius: "6px 6px 0 0", background: "#3a3f4b" } }, x)),
        /* @__PURE__ */ jsxs3("div", { style: { position: "absolute", left: 90, top: pTop, width: 900, height: pH, boxSizing: "border-box", border: "10px solid #3a3f4b", background: b.accent, color: b.onAccent, padding: "30px 50px", ...col, justifyContent: "center" }, children: [
          /* @__PURE__ */ jsx4("span", { style: { ...tight, fontSize: fit(v.headline, 26, h > 1200 ? 84 : 72), lineHeight: 1.08 }, children: v.headline }),
          /* @__PURE__ */ jsx4("span", { style: { position: "absolute", right: 30, bottom: 18, fontSize: 28, fontWeight: 700 }, children: v.brand })
        ] }),
        /* @__PURE__ */ jsx4("div", { style: { position: "absolute", left: 0, right: 0, top: ground, bottom: 0, background: b.bg, borderTop: `8px solid ${soft(b, 25)}`, display: "flex", alignItems: "center", padding: `0 ${M}px` }, children: v.caption && /* @__PURE__ */ jsx4("span", { style: { fontSize: fit(v.caption, 50, 40), lineHeight: 1.3, color: b.muted, marginTop: 30 }, children: v.caption }) })
      ] });
    }
  },
  {
    id: "CN-138",
    name: "Don\u2019t buy this if\u2026",
    goal: "Attention",
    note: "disqualifiers you really mean",
    slots: [text("headline", "Headline", 40, "Don\u2019t hire us if\u2026", true), text("n1", "Reason 1", 50, "you want the cheapest quote in town", true), text("n2", "Reason 2", 50, "you\u2019d rather not hear what\u2019s wrong with your site"), text("n3", "Reason 3", 50, "you need it live by tomorrow"), text("but", "The turn", 70, "But if you want a site that brings calls, let\u2019s talk.", true), text("cta", "Line", 22, "Book a call")],
    render: ({ b, v, h }) => {
      const tall = h > 1200, m = /^(.*?)(\s+if\b.*)$/i.exec(v.headline);
      return /* @__PURE__ */ jsxs3("div", { style: { ...fill, padding: `${tall ? 100 : 56}px ${M}px ${tall ? 90 : 50}px`, justifyContent: "space-between" }, children: [
        /* @__PURE__ */ jsx4("div", { style: { ...tight, fontSize: fit(v.headline, 18, tall ? 96 : 84) }, children: m ? /* @__PURE__ */ jsxs3(Fragment, { children: [
          /* @__PURE__ */ jsx4("span", { style: { color: b.statInk }, children: m[1] }),
          m[2]
        ] }) : v.headline }),
        /* @__PURE__ */ jsx4("div", { style: { ...col, gap: tall ? 40 : h > 1e3 ? 26 : 18 }, children: lines(v, ["n1", "n2", "n3"]).map((n, i) => /* @__PURE__ */ jsxs3("div", { style: { display: "flex", gap: 26, alignItems: "baseline" }, children: [
          /* @__PURE__ */ jsx4("span", { style: { fontSize: 44, fontWeight: 700, color: b.muted, flex: "none" }, children: "\u2715" }),
          /* @__PURE__ */ jsx4("span", { style: { fontSize: 38, lineHeight: 1.25 }, children: n })
        ] }, i)) }),
        /* @__PURE__ */ jsxs3("div", { style: { borderTop: `3px solid ${soft(b, 25)}`, paddingTop: tall ? 44 : 28, display: "flex", gap: 26, alignItems: "baseline" }, children: [
          /* @__PURE__ */ jsx4("span", { style: { fontSize: 48, fontWeight: 800, color: b.statInk, flex: "none" }, children: "\u2713" }),
          /* @__PURE__ */ jsx4("span", { style: { fontSize: fit(v.but, 50, 44), fontWeight: 700, lineHeight: 1.22 }, children: v.but })
        ] }),
        v.cta && /* @__PURE__ */ jsxs3("span", { style: { fontSize: 30, fontWeight: 700, color: b.muted }, children: [
          v.cta,
          " \u2192"
        ] })
      ] });
    }
  },
  {
    id: "CN-139",
    name: "Comic strip",
    goal: "Attention",
    note: "your own pictures, no real people drawn",
    slots: [text("title", "Title", 30, "Monday at the studio"), text("c1", "Caption 1", 24, "9:00"), text("c2", "Caption 2", 24, "9:05"), text("c3", "Caption 3", 24, "9:06"), text("b1", "Bubble 1", 60, "Where\u2019s the final version of the logo?", true), text("b2", "Bubble 2", 60, "Check final_final_v3\u2026 or v4?", true), text("b3", "Bubble 3", 60, "Or open the project page. It\u2019s the only one there.", true), pic("img1", "Panel picture 1"), pic("img2", "Panel picture 2"), pic("img3", "Panel picture 3")],
    render: ({ b, v, h }) => {
      const stacked = h > 1200, G = 24;
      const panel = (i, w, hh) => {
        const last = i === 3, src = v[`img${i}`], cap = v[`c${i}`];
        return /* @__PURE__ */ jsxs3("div", { style: { position: "relative", width: w, height: hh, boxSizing: "border-box", border: `6px solid ${last ? b.accent : b.ink}`, background: src ? "#000" : b.bubble, overflow: "hidden" }, children: [
          src && /* @__PURE__ */ jsx4("img", { src, alt: "", style: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" } }),
          /* @__PURE__ */ jsx4("span", { style: { position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(0,0,0,.15) 22%, transparent 25%)", backgroundSize: "14px 14px" } }),
          cap && /* @__PURE__ */ jsx4("span", { style: { position: "absolute", left: 0, top: 0, background: last ? b.accent : "#fff3a8", color: last ? b.onAccent : DARK, borderRight: `3px solid ${DARK}`, borderBottom: `3px solid ${DARK}`, padding: "6px 16px", fontSize: 26, fontWeight: 800, textTransform: "uppercase" }, children: cap }),
          /* @__PURE__ */ jsxs3("div", { style: { position: "absolute", ...stacked ? { right: 36, top: 70, width: Math.min(620, w - 120) } : { left: 22, right: 22, top: 76 }, background: "#fff", color: DARK, border: `4px solid ${DARK}`, borderRadius: 40, padding: "20px 28px", fontSize: fit(v[`b${i}`], 34, stacked ? 36 : 32), lineHeight: 1.22, fontWeight: 600, boxSizing: "border-box" }, children: [
            v[`b${i}`],
            /* @__PURE__ */ jsxs3("svg", { width: "44", height: "50", style: { position: "absolute", left: 50, top: "100%", marginTop: -4, overflow: "visible" }, children: [
              /* @__PURE__ */ jsx4("path", { d: "M0 0 L40 0 L8 46 Z", fill: "#fff" }),
              /* @__PURE__ */ jsx4("path", { d: "M0 0 L8 46 L40 0", fill: "none", stroke: DARK, strokeWidth: "4", strokeLinejoin: "round" })
            ] })
          ] })
        ] }, i);
      };
      if (stacked) {
        const titleH = v.title ? 110 : 0, ph = (h - 80 - titleH - 2 * G) / 3;
        return /* @__PURE__ */ jsxs3("div", { style: { ...fill, alignItems: "center", padding: "40px 0", gap: G }, children: [
          v.title && /* @__PURE__ */ jsx4("div", { style: { height: titleH - G, display: "flex", alignItems: "center", fontSize: 44, fontWeight: 800, letterSpacing: ".06em", textTransform: "uppercase" }, children: v.title }),
          [1, 2, 3].map((i) => panel(i, W - 2 * M, ph))
        ] });
      }
      const cw = (W - 3 * G) / 2, ch = (h - 3 * G) / 2;
      return /* @__PURE__ */ jsxs3("div", { style: { ...fill, display: "grid", gridTemplateColumns: `${cw}px ${cw}px`, gridTemplateRows: `${ch}px ${ch}px`, gap: G, padding: G }, children: [
        /* @__PURE__ */ jsx4("div", { style: { boxSizing: "border-box", border: `6px solid ${b.ink}`, display: "flex", alignItems: "center", justifyContent: "center", padding: 36, textAlign: "center" }, children: /* @__PURE__ */ jsx4("span", { style: { ...tight, fontSize: fit(v.title || b.name, 14, 72), textTransform: "uppercase", lineHeight: 1.05 }, children: v.title || b.name }) }),
        [1, 2, 3].map((i) => panel(i, cw, ch))
      ] });
    }
  },
  {
    id: "CN-140",
    name: "Article excerpt",
    goal: "Teach",
    note: "your own published article, exact opening",
    slots: [text("site", "Site name", 24, "Your studio journal", true), text("tag", "Category", 16, "GUIDE"), text("title", "Article title", 80, "How to write a quote a client can sign the same day", true), text("byline", "Author", 30, "By Alex Morgan", true), text("date", "Date", 16, "[date]"), text("lead", "First lines", 260, "Most quotes die in the inbox. Not because of the price, but because the client has to print, sign, scan and send them back. Every step is a reason to put it off until tomorrow, and tomorrow the competitor who made it easy has already started the work.", true), pic("hero", "Article picture"), text("button", "Button", 26, "Read the full article")],
    render: ({ b, v, h }) => {
      const tall = h > 1200, small = h < 1e3;
      return /* @__PURE__ */ jsx4("div", { style: { ...fill, padding: small ? "24px 40px" : 40 }, children: /* @__PURE__ */ jsxs3("div", { style: { flex: 1, minHeight: 0, background: "#fbfaf6", color: DARK, borderRadius: 24, padding: `${small ? 36 : 52}px 56px`, ...col, gap: small ? 16 : 22, boxShadow: "0 30px 80px rgba(0,0,0,.25)" }, children: [
        /* @__PURE__ */ jsx4("div", { style: { fontSize: 28, fontWeight: 700, paddingBottom: 14, borderBottom: "1px solid #d4d2cc", fontFamily: SYSTEM }, children: v.site }),
        v.tag && /* @__PURE__ */ jsx4("span", { style: { alignSelf: "flex-start", background: b.accent, color: b.onAccent, borderRadius: 8, padding: "6px 16px", fontSize: 24, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", fontFamily: SYSTEM }, children: v.tag }),
        /* @__PURE__ */ jsx4("div", { style: { fontFamily: SERIF, fontSize: fit(v.title, 50, small ? 54 : 64), fontWeight: 700, lineHeight: 1.12 }, children: v.title }),
        /* @__PURE__ */ jsxs3("div", { style: { fontSize: 26, color: GREY, fontFamily: SYSTEM }, children: [
          v.byline,
          v.date ? ` \xB7 ${v.date}` : ""
        ] }),
        tall && v.hero && /* @__PURE__ */ jsx4("img", { src: v.hero, alt: "", style: { width: "100%", height: 400, objectFit: "cover", borderRadius: 14, flex: "none" } }),
        /* @__PURE__ */ jsx4("div", { style: { flex: "0 1 auto", minHeight: 0, overflow: "hidden", fontFamily: SERIF, fontSize: tall ? 38 : 34, lineHeight: 1.5, WebkitMaskImage: "linear-gradient(to bottom, #000 calc(100% - 3em), transparent)", maskImage: "linear-gradient(to bottom, #000 calc(100% - 3em), transparent)" }, children: v.lead }),
        /* @__PURE__ */ jsx4("span", { style: { flex: 1 } }),
        v.button && /* @__PURE__ */ jsx4("span", { style: { ...button2(b), padding: "20px 40px", fontSize: 32, fontFamily: SYSTEM }, children: v.button })
      ] }) });
    }
  },
  {
    id: "CN-141",
    name: "Laurel award",
    goal: "Trust",
    note: "a real award; their logo only with permission",
    slots: [text("headline", "Headline", 40, "Thank you to everyone who voted"), text("award", "Award name", 30, "Best new local business", true), text("year", "Year", 4, "20XX", true), text("by", "Given by", 40, "Name of the awarding body", true), text("line", "Line", 70, "We\u2019ll keep earning it."), pic("logo", "Awarding body\u2019s logo")],
    render: ({ b, v, h }) => {
      const tall = h > 1200, size2 = tall ? 760 : h > 1e3 ? 680 : 620, R = 250;
      const leaves = Array.from({ length: 11 }, (_, i) => {
        const a = (100 + i * 13.5) * Math.PI / 180, out = i % 2 ? 30 : 6;
        return { x: (R + out) * Math.cos(a), y: (R + out) * Math.sin(a), deg: a * 180 / Math.PI + 90 + (i % 2 ? 30 : -30) };
      });
      const branch = /* @__PURE__ */ jsxs3("g", { children: [
        /* @__PURE__ */ jsx4("path", { d: `M${R * Math.cos(1.745)} ${R * Math.sin(1.745)} A${R} ${R} 0 0 1 ${R * Math.cos(4.1)} ${R * Math.sin(4.1)}`, fill: "none", stroke: b.ink, strokeWidth: "6" }),
        leaves.map((l, i) => /* @__PURE__ */ jsx4("ellipse", { cx: l.x, cy: l.y, rx: "38", ry: "15", transform: `rotate(${l.deg} ${l.x} ${l.y})`, fill: b.ink }, i))
      ] });
      return /* @__PURE__ */ jsxs3("div", { style: { ...fill, alignItems: "center", justifyContent: "space-between", padding: `${tall ? 90 : 40}px ${M}px ${tall ? 90 : 40}px`, textAlign: "center" }, children: [
        v.headline ? /* @__PURE__ */ jsx4("div", { style: { ...tight, fontSize: fit(v.headline, 26, 56), lineHeight: 1.1 }, children: v.headline }) : /* @__PURE__ */ jsx4("span", {}),
        /* @__PURE__ */ jsxs3("div", { style: { position: "relative", width: size2, height: size2 * 0.9, flex: "none" }, children: [
          /* @__PURE__ */ jsxs3("svg", { width: size2, height: size2 * 0.9, viewBox: "-320 -300 640 576", style: { position: "absolute", inset: 0 }, children: [
            branch,
            /* @__PURE__ */ jsx4("g", { transform: "scale(-1 1)", children: branch })
          ] }),
          /* @__PURE__ */ jsxs3("div", { style: { position: "absolute", inset: 0, ...col, alignItems: "center", justifyContent: "center", padding: `0 ${size2 * 0.24}px`, gap: 10 }, children: [
            v.logo && /* @__PURE__ */ jsx4("img", { src: v.logo, alt: "", style: { height: 64, maxWidth: "100%", objectFit: "contain" } }),
            /* @__PURE__ */ jsx4("span", { style: { fontSize: fit(v.award, 18, 34), fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", lineHeight: 1.2 }, children: v.award }),
            /* @__PURE__ */ jsx4("span", { style: { ...tight, fontSize: 96, color: b.statInk }, children: v.year }),
            /* @__PURE__ */ jsx4("span", { style: { fontSize: 28, color: b.muted, lineHeight: 1.25 }, children: v.by })
          ] })
        ] }),
        v.line ? /* @__PURE__ */ jsx4("div", { style: { fontSize: 36, lineHeight: 1.3, fontWeight: 600 }, children: v.line }) : /* @__PURE__ */ jsx4("span", {})
      ] });
    }
  },
  {
    id: "CN-142",
    name: "Giveaway",
    goal: "Offer",
    note: "real prize, date and published rules",
    slots: [text("label", "Label", 14, "GIVEAWAY", true), text("prize", "The prize", 50, "A year of free coffee beans", true), pic("photo", "Prize picture"), text("s1", "Step 1", 36, "Follow us", true), text("s2", "Step 2", 36, "Comment with your favourite roast", true), text("s3", "Step 3", 36, "Tag a friend", true), text("ends", "Closing date", 30, "Closes [date]", true), text("rules", "Rules line", 90, "Full rules at [link]. Not sponsored by the platform.", true)],
    render: ({ b, v, h }) => {
      const tall = h > 1200, steps = lines(v, ["s1", "s2", "s3"]);
      return /* @__PURE__ */ jsxs3("div", { style: { ...fill, padding: `${tall ? 80 : 44}px ${M}px ${tall ? 60 : 36}px`, gap: tall ? 30 : 20 }, children: [
        /* @__PURE__ */ jsx4("span", { style: { alignSelf: "flex-start", background: b.accent, color: b.onAccent, borderRadius: 999, padding: "10px 28px", fontSize: 30, fontWeight: 800, letterSpacing: ".08em", textTransform: "uppercase" }, children: v.label }),
        /* @__PURE__ */ jsx4("div", { style: { ...tight, fontSize: fit(v.prize, 26, tall ? 80 : 68), lineHeight: 1.08 }, children: v.prize }),
        /* @__PURE__ */ jsx4("div", { style: { flex: 1, minHeight: 0, borderRadius: 24, overflow: "hidden", background: studio(b), display: "flex", alignItems: "center", justifyContent: "center" }, children: v.photo ? /* @__PURE__ */ jsx4("img", { src: v.photo, alt: "", style: { width: "100%", height: "100%", objectFit: "cover" } }) : /* @__PURE__ */ jsx4("svg", { viewBox: "0 0 200 200", style: { height: "78%" }, children: /* @__PURE__ */ jsxs3("g", { stroke: b.ink, strokeWidth: "6", strokeLinejoin: "round", children: [
          /* @__PURE__ */ jsx4("rect", { x: "34", y: "92", width: "132", height: "96", fill: b.bg }),
          /* @__PURE__ */ jsx4("rect", { x: "22", y: "64", width: "156", height: "32", fill: b.bg }),
          /* @__PURE__ */ jsx4("rect", { x: "90", y: "64", width: "20", height: "124", fill: b.accent }),
          /* @__PURE__ */ jsx4("path", { d: "M100 64 C 70 20, 40 40, 66 64 Z M100 64 C 130 20, 160 40, 134 64 Z", fill: b.accent })
        ] }) }) }),
        /* @__PURE__ */ jsx4("div", { style: { display: "flex", flexDirection: tall ? "column" : "row", gap: tall ? 18 : 26 }, children: steps.map((s, i) => /* @__PURE__ */ jsxs3("div", { style: { flex: 1, display: "flex", alignItems: "center", gap: 18 }, children: [
          /* @__PURE__ */ jsx4("span", { style: { flex: "none", width: 56, height: 56, borderRadius: "50%", background: b.accent, color: b.onAccent, display: "grid", placeItems: "center", fontSize: 30, fontWeight: 800 }, children: i + 1 }),
          /* @__PURE__ */ jsx4("span", { style: { fontSize: tall ? 34 : 28, fontWeight: 600, lineHeight: 1.2 }, children: s })
        ] }, i)) }),
        /* @__PURE__ */ jsxs3("div", { style: { ...col, gap: 8 }, children: [
          /* @__PURE__ */ jsx4("span", { style: { fontSize: 30, fontWeight: 800 }, children: v.ends }),
          /* @__PURE__ */ jsx4("span", { style: { fontSize: 24, color: b.muted, lineHeight: 1.3 }, children: v.rules })
        ] })
      ] });
    }
  },
  {
    id: "CN-143",
    name: "Music player",
    goal: "Attention",
    note: "no real songs, artists or app design",
    slots: [text("title", "Track title (headline)", 40, "Songs to send invoices to", true), text("artist", "Artist line", 30, "Your brand", true), pic("art", "Cover picture"), text("progress", "Progress (0-100)", 3, "35"), text("tStart", "Time played", 5, "1:12"), text("tEnd", "Track length", 5, "3:40")],
    render: ({ b, v, h }) => {
      const tall = h > 1200, cover = tall ? 720 : h > 1e3 ? 520 : 480, p = clamp(parseInt(v.progress) || 0, 0, 100);
      const art = /* @__PURE__ */ jsx4("div", { style: { width: cover, height: cover, flex: "none", borderRadius: 28, overflow: "hidden", background: b.accent, color: b.onAccent, display: "flex", alignItems: "flex-end", padding: v.art ? 0 : 50, boxSizing: "border-box", boxShadow: "0 30px 80px rgba(0,0,0,.3)" }, children: v.art ? /* @__PURE__ */ jsx4("img", { src: v.art, alt: "", style: { width: "100%", height: "100%", objectFit: "cover" } }) : /* @__PURE__ */ jsx4("span", { style: { ...tight, fontSize: fit(v.title, 14, cover / 6.5), lineHeight: 1.02 }, children: v.title }) });
      const tri = (flip) => /* @__PURE__ */ jsx4("svg", { width: "70", height: "70", viewBox: "0 0 24 24", style: { transform: flip ? "scaleX(-1)" : "none" }, children: /* @__PURE__ */ jsx4("path", { d: "M5 5v14M19 5L8 12l11 7z", fill: b.ink, stroke: b.ink, strokeWidth: "2.4", strokeLinejoin: "round" }) });
      const info = /* @__PURE__ */ jsxs3("div", { style: { ...col, gap: 14, flex: 1, minWidth: 0 }, children: [
        /* @__PURE__ */ jsx4("span", { style: { ...tight, fontSize: fit(v.title, 24, 56), lineHeight: 1.1 }, children: v.title }),
        /* @__PURE__ */ jsx4("span", { style: { fontSize: 32, color: b.muted }, children: v.artist }),
        /* @__PURE__ */ jsxs3("div", { style: { marginTop: tall ? 30 : 36, height: 8, borderRadius: 4, background: soft(b, 20), position: "relative" }, children: [
          /* @__PURE__ */ jsx4("span", { style: { position: "absolute", left: 0, top: 0, bottom: 0, width: `${p}%`, background: b.accent, borderRadius: 4 } }),
          /* @__PURE__ */ jsx4("span", { style: { position: "absolute", left: `${p}%`, top: -8, width: 24, height: 24, marginLeft: -12, borderRadius: "50%", background: b.accent } })
        ] }),
        /* @__PURE__ */ jsxs3("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 24, color: b.muted }, children: [
          /* @__PURE__ */ jsx4("span", { children: v.tStart }),
          /* @__PURE__ */ jsx4("span", { children: v.tEnd })
        ] }),
        /* @__PURE__ */ jsxs3("div", { style: { display: "flex", justifyContent: "center", alignItems: "center", gap: 50, marginTop: 10 }, children: [
          tri(false),
          /* @__PURE__ */ jsx4("span", { style: { width: 120, height: 120, borderRadius: "50%", background: b.accent, display: "grid", placeItems: "center" }, children: /* @__PURE__ */ jsx4("svg", { width: "54", height: "54", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx4("path", { d: "M7 4l14 8-14 8z", fill: b.onAccent }) }) }),
          tri(true)
        ] })
      ] });
      return tall ? /* @__PURE__ */ jsxs3("div", { style: { ...fill, alignItems: "center", padding: `90px ${M}px 60px`, gap: 50 }, children: [
        art,
        /* @__PURE__ */ jsx4("div", { style: { alignSelf: "stretch", display: "flex" }, children: info })
      ] }) : /* @__PURE__ */ jsxs3("div", { style: { ...fill, flexDirection: "row", alignItems: "center", padding: `0 ${M}px`, gap: 56 }, children: [
        art,
        info
      ] });
    }
  },
  {
    id: "CN-144",
    name: "Weather forecast",
    goal: "Attention",
    note: "no real weather data or app design",
    slots: [
      text("place", "Place line", 24, "Your inbox, Monday", true),
      text("condition", "Condition: sun, cloud, rain or storm", 5, "storm", true),
      text("big", "Big word", 8, "Stormy", true),
      text("line", "Line", 50, "Chance of unanswered quotes: high", true),
      text("d1", "Day 1 (today)", 3, "Mon"),
      text("w1", "Day 1 word", 10, "Stormy"),
      text("d2", "Day 2", 3, "Tue"),
      text("w2", "Day 2 word", 10, "Cloudy"),
      text("d3", "Day 3", 3, "Wed"),
      text("w3", "Day 3 word", 10, "Showers"),
      text("d4", "Day 4", 3, "Thu"),
      text("w4", "Day 4 word", 10, "Sunny"),
      text("d5", "Day 5", 3, "Fri"),
      text("w5", "Day 5 word", 10, "Clear"),
      text("headline", "Headline", 60, "Clear skies start with one reply a day.", true)
    ],
    render: ({ b, v, h }) => {
      const tall = h > 1200, kind = (s) => /storm|thunder/i.test(s) ? "storm" : /rain|shower|drizzle/i.test(s) ? "rain" : /sun|clear|bright/i.test(s) ? "sun" : "cloud";
      const now = kind(v.condition), SKY = { sun: "#2a6db0,#4a8fd4", cloud: "#4d5b6b,#7c8a99", rain: "#364256,#5c6b82", storm: "#1b2030,#3b4560" }[now];
      const icon = (k, size2, accent) => {
        const a = accent ? b.accent : "#fff", cloud = /* @__PURE__ */ jsx4("path", { d: "M7 18h10a4 4 0 0 0 .6-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18z", fill: k === "cloud" ? a : "#fff" });
        return /* @__PURE__ */ jsx4("svg", { width: size2, height: size2, viewBox: "0 0 24 24", style: { flex: "none" }, children: k === "sun" ? /* @__PURE__ */ jsxs3("g", { fill: a, stroke: a, strokeWidth: "1.6", strokeLinecap: "round", children: [
          /* @__PURE__ */ jsx4("circle", { cx: "12", cy: "12", r: "4.6" }),
          [0, 45, 90, 135, 180, 225, 270, 315].map((d) => /* @__PURE__ */ jsx4("path", { d: "M12 2.5v2.6", transform: `rotate(${d} 12 12)` }, d))
        ] }) : /* @__PURE__ */ jsxs3("g", { transform: "translate(0 -2)", children: [
          cloud,
          k === "rain" && /* @__PURE__ */ jsx4("path", { d: "M9 19.5l-1 3M13 19.5l-1 3M17 19.5l-1 3", stroke: a, strokeWidth: "1.6", strokeLinecap: "round" }),
          k === "storm" && /* @__PURE__ */ jsx4("path", { d: "M13 16l-3 4.5h3l-2 4", fill: "none", stroke: a, strokeWidth: "1.8", strokeLinejoin: "round", strokeLinecap: "round" })
        ] }) });
      };
      const days = [1, 2, 3, 4, 5].map((n) => ({ d: v[`d${n}`], w: v[`w${n}`] })).filter((x) => x.d?.trim()).slice(0, tall ? 5 : 4);
      return /* @__PURE__ */ jsxs3("div", { style: { ...fill, background: `linear-gradient(180deg,${SKY})`, color: "#fff", padding: `${tall ? 80 : 44}px ${M}px ${tall ? 70 : 40}px`, justifyContent: "space-between", fontFamily: SYSTEM }, children: [
        /* @__PURE__ */ jsx4("span", { style: { fontSize: 32, fontWeight: 600 }, children: v.place }),
        /* @__PURE__ */ jsxs3("div", { style: { display: "flex", flexDirection: tall ? "column" : "row", alignItems: tall ? "flex-start" : "center", gap: tall ? 10 : 40 }, children: [
          icon(now, tall ? 240 : 200, true),
          /* @__PURE__ */ jsxs3("div", { style: { ...col, gap: 8 }, children: [
            /* @__PURE__ */ jsx4("span", { style: { fontSize: fit(v.big, 6, tall ? 160 : 140), fontWeight: 300, lineHeight: 1, letterSpacing: "-.03em" }, children: v.big }),
            /* @__PURE__ */ jsx4("span", { style: { fontSize: 40, lineHeight: 1.2 }, children: v.line })
          ] })
        ] }),
        days.length > 0 && /* @__PURE__ */ jsx4("div", { style: { display: "flex", gap: 14 }, children: days.map((x, i) => /* @__PURE__ */ jsxs3("div", { style: { flex: 1, ...col, alignItems: "center", gap: 6, padding: "16px 0", borderRadius: 20, background: i === 0 ? "rgba(255,255,255,.18)" : "transparent", border: i === 0 ? `3px solid ${b.accent}` : "3px solid transparent" }, children: [
          /* @__PURE__ */ jsx4("span", { style: { fontSize: 26, fontWeight: 700 }, children: x.d }),
          icon(kind(x.w ?? ""), 60, i === 0),
          /* @__PURE__ */ jsx4("span", { style: { fontSize: 26 }, children: x.w })
        ] }, i)) }),
        /* @__PURE__ */ jsx4("div", { style: { background: "rgba(255,255,255,.16)", borderRadius: 24, padding: "26px 34px", fontSize: fit(v.headline, 40, 48), fontWeight: 700, lineHeight: 1.18 }, children: v.headline })
      ] });
    }
  },
  {
    id: "CN-145",
    name: "Tier list",
    goal: "Teach",
    note: "your own opinion, careful with named rivals",
    slots: [
      text("title", "Title", 50, "Ways to send a quote, ranked", true),
      text("t1", "Tier 1 label", 3, "S"),
      text("t2", "Tier 2 label", 3, "A"),
      text("t3", "Tier 3 label", 3, "B"),
      text("t4", "Tier 4 label", 3, "C"),
      text("r1", "Tier 1 items, split by ;", 80, "Signable link; Shared page", true),
      text("r2", "Tier 2 items, split by ;", 80, "PDF by email", true),
      text("r3", "Tier 3 items, split by ;", 80, "Spreadsheet"),
      text("r4", "Tier 4 items, split by ;", 80, "Voice message"),
      text("cta", "Line", 40, "Agree? Tell us in the comments.")
    ],
    render: ({ b, v, h }) => {
      const tall = h > 1200, rows = [1, 2, 3, 4].map((n) => ({ t: v[`t${n}`] || "SABC"[n - 1], items: (v[`r${n}`] ?? "").split(";").map((s) => s.trim()).filter(Boolean) }));
      const shade = (i) => i === 0 ? b.accent : `color-mix(in srgb, ${b.accent} ${[0, 55, 25, 0][i]}%, ${soft(b, 20)})`;
      return /* @__PURE__ */ jsxs3("div", { style: { ...fill, padding: `${tall ? 80 : 44}px ${M}px ${tall ? 70 : 40}px`, gap: tall ? 26 : 16 }, children: [
        /* @__PURE__ */ jsx4("div", { style: { ...tight, fontSize: fit(v.title, 26, 60), lineHeight: 1.1, marginBottom: 10 }, children: v.title }),
        rows.map((r, i) => /* @__PURE__ */ jsxs3("div", { style: { flex: 1, display: "flex", gap: 16, minHeight: 0 }, children: [
          /* @__PURE__ */ jsx4("span", { style: { width: 140, flex: "none", borderRadius: 18, background: shade(i), color: i ? b.ink : b.onAccent, display: "grid", placeItems: "center", fontSize: 80, fontWeight: 800 }, children: r.t }),
          /* @__PURE__ */ jsx4("div", { style: { flex: 1, borderRadius: 18, background: soft(b, 6), display: "flex", flexWrap: "wrap", alignContent: "center", gap: 12, padding: "12px 20px" }, children: r.items.map((it, k) => /* @__PURE__ */ jsx4("span", { style: { background: b.bubble, borderRadius: 999, padding: "12px 24px", fontSize: 28, fontWeight: 600 }, children: it }, k)) })
        ] }, i)),
        v.cta && /* @__PURE__ */ jsx4("span", { style: { fontSize: 30, fontWeight: 600, color: b.muted, marginTop: 8 }, children: v.cta })
      ] });
    }
  },
  {
    id: "CN-146",
    name: "Bingo card",
    goal: "Attention",
    note: "situations, never identifiable clients",
    slots: [
      text("title", "Title", 36, "Freelancer bingo", true),
      text("c1", "Square 1", 28, "The quick call that ran long", true),
      text("c2", "Square 2", 28, "Invoice paid late", true),
      text("c3", "Square 3", 28, "Logo \u201Ca bit bigger\u201D", true),
      text("c4", "Square 4", 28, "Scope creep by email", true),
      text("c5", "Square 5", 28, "\u201CCan you just\u2026\u201D", true),
      text("c6", "Square 6", 28, "Feedback at 11 pm", true),
      text("c7", "Square 7", 28, "Unpaid \u201Ctest\u201D project", true),
      text("c8", "Square 8", 28, "Asked to work for exposure", true),
      text("free", "Centre square", 12, "FREE"),
      text("cta", "Line", 40, "How many did you get?")
    ],
    render: ({ b, v, h }) => {
      const tall = h > 1200, G = Math.min(W - 2 * M, h - (tall ? 300 : 230)), cells = ["c1", "c2", "c3", "c4", "free", "c5", "c6", "c7", "c8"];
      return /* @__PURE__ */ jsxs3("div", { style: { ...fill, alignItems: "center", justifyContent: "space-between", padding: `${tall ? 80 : 40}px ${M}px ${tall ? 70 : 36}px` }, children: [
        /* @__PURE__ */ jsx4("div", { style: { ...tight, fontSize: fit(v.title, 20, 64), textAlign: "center" }, children: v.title }),
        /* @__PURE__ */ jsx4("div", { style: { width: G, height: G, display: "grid", gridTemplateColumns: "repeat(3,1fr)", gridTemplateRows: "repeat(3,1fr)", border: `3px solid ${b.ink}`, boxSizing: "border-box" }, children: cells.map((k, i) => {
          const mid = i === 4;
          return /* @__PURE__ */ jsx4("div", { style: { display: "grid", placeItems: "center", textAlign: "center", padding: 16, boxSizing: "border-box", borderRight: i % 3 < 2 ? `3px solid ${b.ink}` : "none", borderBottom: i < 6 ? `3px solid ${b.ink}` : "none", background: mid ? b.accent : "transparent", color: mid ? b.onAccent : b.ink, fontSize: mid ? 40 : G < 800 ? 26 : 28, fontWeight: mid ? 800 : 600, lineHeight: 1.2 }, children: v[k] || (mid ? "FREE" : "") }, k);
        }) }),
        v.cta ? /* @__PURE__ */ jsx4("span", { style: { fontSize: 34, fontWeight: 700 }, children: v.cta }) : /* @__PURE__ */ jsx4("span", {})
      ] });
    }
  },
  {
    id: "CN-147",
    name: "Alarm screen",
    goal: "Attention",
    note: "neutral design, no phone-system copy",
    slots: [text("time", "Time", 5, "06:30", true), text("label", "Alarm label", 36, "Send the quote you promised Friday", true), text("a2", "Second alarm time", 5, "07:00"), text("l2", "Second alarm label", 30, "Reply to yesterday\u2019s enquiry"), text("a3", "Third alarm time", 5, "07:15"), text("l3", "Third alarm label", 30, "Chase the unpaid invoice"), text("stop", "Stop button", 12, "Done"), text("headline", "Headline", 60, "Or let the reminders send themselves.", true)],
    render: ({ b, v, h }) => {
      const tall = h > 1200, small = h < 1e3, more = [["a2", "l2"], ["a3", "l3"]].filter(([a]) => v[a]?.trim()).slice(0, tall ? 2 : 1);
      const toggle = (on) => /* @__PURE__ */ jsx4("span", { style: { flex: "none", width: 96, height: 54, borderRadius: 27, background: on ? b.accent : "#3a3f4b", position: "relative" }, children: /* @__PURE__ */ jsx4("span", { style: { position: "absolute", top: 5, left: on ? 47 : 5, width: 44, height: 44, borderRadius: "50%", background: "#fff" } }) });
      return /* @__PURE__ */ jsxs3("div", { style: { ...fill, padding: `${tall ? 70 : small ? 24 : 44}px ${M}px ${tall ? 70 : small ? 24 : 40}px`, gap: tall ? 44 : 26 }, children: [
        /* @__PURE__ */ jsxs3("div", { style: { flex: 1, minHeight: 0, background: "#0d0f14", color: "#fff", borderRadius: 44, fontFamily: SYSTEM, ...col, justifyContent: "space-between", padding: `${small ? 26 : 40}px 50px`, boxShadow: "0 30px 80px rgba(0,0,0,.3)" }, children: [
          /* @__PURE__ */ jsxs3("div", { style: { ...col, alignItems: "center", textAlign: "center" }, children: [
            /* @__PURE__ */ jsx4("span", { style: { fontSize: tall ? 220 : small ? 150 : 170, fontWeight: 300, lineHeight: 1, letterSpacing: "-.03em" }, children: v.time }),
            /* @__PURE__ */ jsx4("span", { style: { fontSize: 36, color: "#c9cdd6", marginTop: 10, lineHeight: 1.25 }, children: v.label })
          ] }),
          /* @__PURE__ */ jsx4("div", { style: { ...col }, children: more.map(([a, l], i) => /* @__PURE__ */ jsxs3("div", { style: { display: "flex", alignItems: "center", gap: 26, padding: `${small ? 10 : 16}px 0`, borderTop: "2px solid #2a2e38" }, children: [
            /* @__PURE__ */ jsx4("span", { style: { fontSize: 56, fontWeight: 300 }, children: v[a] }),
            /* @__PURE__ */ jsx4("span", { style: { flex: 1, fontSize: 28, color: "#c9cdd6", lineHeight: 1.2 }, children: v[l] }),
            toggle(i === 0)
          ] }, a)) }),
          /* @__PURE__ */ jsxs3("div", { style: { display: "flex", gap: 24 }, children: [
            /* @__PURE__ */ jsx4("span", { style: { flex: 1, height: tall ? 120 : small ? 84 : 100, borderRadius: 60, background: "#2a2e38", display: "grid", placeItems: "center", fontSize: 38, fontWeight: 600 }, children: "Snooze" }),
            /* @__PURE__ */ jsx4("span", { style: { flex: 1, height: tall ? 120 : small ? 84 : 100, borderRadius: 60, background: b.accent, color: b.onAccent, display: "grid", placeItems: "center", fontSize: 38, fontWeight: 700 }, children: v.stop || "Stop" })
          ] })
        ] }),
        /* @__PURE__ */ jsx4("div", { style: { ...tight, fontSize: fit(v.headline, 34, 56), lineHeight: 1.1 }, children: v.headline })
      ] });
    }
  },
  {
    id: "CN-148",
    name: "Advent calendar",
    goal: "Offer",
    note: "real daily offers, dates and terms",
    slots: [text("title", "Title", 30, "Twelve days, twelve gifts", true), text("days", "Doors (12 or 24)", 2, "12", true), text("open", "Open door number", 2, "5", true), text("offer", "Today\u2019s offer", 30, "Free gift wrap", true), text("terms", "Terms", 70, "One offer a day, until [date].", true)],
    render: ({ b, v, h }) => {
      const tall = h > 1200, sq = h > 1e3 && h < 1200, n = !sq && +v.days === 24 ? 24 : 12, open = parseInt(v.open);
      const [cols, rows] = tall ? n === 24 ? [4, 6] : [3, 4] : n === 24 ? [6, 4] : [4, 3];
      return /* @__PURE__ */ jsxs3("div", { style: { ...fill, padding: `${tall ? 80 : 44}px ${M}px ${tall ? 60 : 36}px`, gap: tall ? 34 : 22 }, children: [
        /* @__PURE__ */ jsx4("div", { style: { ...tight, fontSize: fit(v.title, 20, 60), lineHeight: 1.1 }, children: v.title }),
        /* @__PURE__ */ jsx4("div", { style: { flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: `repeat(${cols},1fr)`, gridTemplateRows: `repeat(${rows},1fr)`, gap: 12 }, children: Array.from({ length: n }, (_, i) => i + 1).map((d) => d === open ? /* @__PURE__ */ jsxs3("div", { style: { position: "relative", borderRadius: 16, background: b.accent, color: b.onAccent, overflow: "visible", display: "flex", alignItems: "center", padding: "10px 14px 10px 30%", boxSizing: "border-box", boxShadow: `inset 0 0 0 4px ${b.ink}` }, children: [
          /* @__PURE__ */ jsx4("span", { style: { position: "absolute", left: -10, top: -8, bottom: -8, width: "27%", background: b.bubble, color: b.ink, clipPath: "polygon(0 0, 100% 9%, 100% 91%, 0 100%)", display: "grid", placeItems: "center", fontSize: 34, fontWeight: 800, boxShadow: "8px 0 20px rgba(0,0,0,.25)" }, children: d }),
          /* @__PURE__ */ jsx4("span", { style: { fontSize: Math.max(24, fit(v.offer, 14, n === 24 ? 26 : 32)), fontWeight: 800, lineHeight: 1.12 }, children: v.offer })
        ] }, d) : /* @__PURE__ */ jsx4("div", { style: { borderRadius: 16, background: b.bubble, display: "grid", placeItems: "center", fontSize: 40, fontWeight: 700 }, children: d }, d)) }),
        /* @__PURE__ */ jsx4("span", { style: { fontSize: 24, color: b.muted }, children: v.terms })
      ] });
    }
  },
  {
    id: "CN-149",
    name: "Scratch card",
    goal: "Offer",
    note: "the same offer for everyone",
    slots: [text("top", "Top line", 24, "SCRATCH TO REVEAL", true), text("offer", "The offer", 16, "Free delivery", true), text("headline", "Headline", 60, "Everyone who orders this week gets it."), text("terms", "Terms", 70, "Until [date], on every order.", true)],
    render: ({ b, v, h }) => {
      const tall = h > 1200, CH = tall ? 560 : h > 1e3 ? 520 : 470, PW = 720, PH = CH - 190;
      const blob = Array.from({ length: 96 }, (_, i) => {
        const t = i / 96 * Math.PI * 2, r = 1 + 0.06 * Math.sin(3 * t) + 0.04 * Math.sin(7 * t + 1) + 0.025 * Math.sin(17 * t + 2);
        return `${(PW / 2 + PW * 0.41 * r * Math.cos(t)).toFixed(1)} ${(PH / 2 + PH * 0.4 * r * Math.sin(t)).toFixed(1)}`;
      });
      return /* @__PURE__ */ jsxs3("div", { style: { ...fill, alignItems: "center", justifyContent: "space-between", padding: `${tall ? 120 : 50}px ${M}px ${tall ? 80 : 40}px` }, children: [
        /* @__PURE__ */ jsxs3("div", { style: { width: 900, height: CH, flex: "none", boxSizing: "border-box", background: "#fff", color: DARK, border: `8px solid ${b.accent}`, borderRadius: 32, transform: "rotate(-2deg)", ...col, alignItems: "center", justifyContent: "center", gap: 30, boxShadow: "0 30px 80px rgba(0,0,0,.3)", position: "relative", fontFamily: SYSTEM }, children: [
          /* @__PURE__ */ jsx4("span", { style: { fontSize: 30, fontWeight: 800, letterSpacing: ".12em", textTransform: "uppercase" }, children: v.top }),
          /* @__PURE__ */ jsxs3("div", { style: { position: "relative", width: PW, height: PH, borderRadius: 18, overflow: "hidden", background: DARK, display: "grid", placeItems: "center" }, children: [
            /* @__PURE__ */ jsx4("span", { style: { ...tight, fontSize: fit(v.offer, 10, 80), color: b.accent, textAlign: "center", padding: "0 120px", lineHeight: 1.05 }, children: v.offer }),
            /* @__PURE__ */ jsxs3("svg", { width: PW, height: PH, style: { position: "absolute", inset: 0 }, children: [
              /* @__PURE__ */ jsx4("defs", { children: /* @__PURE__ */ jsxs3("linearGradient", { id: "cn149-silver", x1: "0", y1: "0", x2: "1", y2: "1", children: [
                /* @__PURE__ */ jsx4("stop", { offset: "0", stopColor: "#e6e8ec" }),
                /* @__PURE__ */ jsx4("stop", { offset: ".5", stopColor: "#b7bcc5" }),
                /* @__PURE__ */ jsx4("stop", { offset: "1", stopColor: "#dfe2e7" })
              ] }) }),
              /* @__PURE__ */ jsx4("path", { d: `M0 0H${PW}V${PH}H0Z M${blob.join(" L")}Z`, fill: "url(#cn149-silver)", fillRule: "evenodd" })
            ] })
          ] }),
          /* @__PURE__ */ jsx4("span", { style: { position: "absolute", right: -30, bottom: -30, width: 120, height: 120, borderRadius: "50%", background: "radial-gradient(circle at 35% 35%, #fbe58a, #c9a227)", border: "6px solid #a8861a", boxShadow: "0 10px 24px rgba(0,0,0,.3), inset 0 0 0 10px rgba(255,255,255,.25)", transform: "rotate(2deg)" } })
        ] }),
        v.headline ? /* @__PURE__ */ jsx4("div", { style: { ...tight, fontSize: fit(v.headline, 34, 56), lineHeight: 1.12, textAlign: "center", textWrap: "balance" }, children: v.headline }) : /* @__PURE__ */ jsx4("span", {}),
        /* @__PURE__ */ jsx4("span", { style: { fontSize: 24, color: b.muted }, children: v.terms })
      ] });
    }
  }
];

// src/concepts-more2.tsx
import { Fragment as Fragment2, jsx as jsx5, jsxs as jsxs4 } from "react/jsx-runtime";
var W2 = 1080;
var M2 = 72;
var DARK2 = "#14151a";
var GREY2 = "#6b7280";
var col2 = { display: "flex", flexDirection: "column" };
var soft2 = (b, pct2) => `color-mix(in srgb, ${b.ink} ${pct2}%, ${b.bg})`;
var list = (s) => (s ?? "").split(";").map((x) => x.trim()).filter(Boolean);
var clamp2 = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
var caps = (b) => ({ fontSize: 28, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: b.statInk });
var chip2 = (b) => ({ alignSelf: "flex-start", background: b.accent, color: b.onAccent, borderRadius: 999, padding: "12px 30px", fontSize: 28, fontWeight: 700, letterSpacing: ".07em", textTransform: "uppercase" });
var button3 = (b) => ({ alignSelf: "flex-start", background: b.accent, color: b.onAccent, borderRadius: 18, padding: "24px 46px", fontSize: 36, fontWeight: 700 });
var size = (h) => ({ tall: h > 1200, small: h < 1e3 });
var pad = (h) => h > 1200 ? `76px ${M2}px 70px` : h < 1e3 ? `40px ${M2}px 36px` : `56px ${M2}px 50px`;
var Tick = ({ color, s = 30 }) => /* @__PURE__ */ jsx5("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: color, strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round", style: { flex: "none" }, children: /* @__PURE__ */ jsx5("path", { d: "M4 12.5l5 5L20 6.5" }) });
var Arrow = ({ color, s = 36 }) => /* @__PURE__ */ jsx5("svg", { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: color, strokeWidth: "2.6", strokeLinecap: "round", strokeLinejoin: "round", style: { flex: "none" }, children: /* @__PURE__ */ jsx5("path", { d: "M4 12h15M13 6l6 6-6 6" }) });
var series = (raw, shape) => {
  const vals = raw.map(num), sample = !vals.length || vals.some((x) => !Number.isFinite(x));
  return { sample, vals: sample ? raw.map((_, i) => shape[Math.round(i * (shape.length - 1) / Math.max(raw.length - 1, 1))]) : vals };
};
var head = (t, b, max, style) => /* @__PURE__ */ jsx5("div", { style: { ...tight, fontSize: fit(t, 26, max), lineHeight: 1.08, ...style }, children: t });
var pct = (s) => /%$/.test(s.trim()) ? s.trim() : `${s.trim()}%`;
var MORE2_CONCEPTS = [
  {
    id: "CN-150",
    name: "Funnel",
    goal: "Teach",
    note: "values from your own data, period stated; no values, no numbers",
    slots: [
      text("title", "Title", 50, "Where enquiries get lost", true),
      text("s1", "Stage 1", 20, "Visits", true),
      text("v1", "Value 1", 8, "[number]"),
      text("s2", "Stage 2", 20, "Enquiries", true),
      text("v2", "Value 2", 8, "[number]"),
      text("s3", "Stage 3", 20, "Calls", true),
      text("v3", "Value 3", 8, "[number]"),
      text("s4", "Stage 4", 20, "Quotes"),
      text("v4", "Value 4", 8, "[number]"),
      text("s5", "Stage 5", 20, "Signed"),
      text("v5", "Value 5", 8, "[number]"),
      text("highlight", "Band to mark", 1, "3"),
      text("line", "Line under", 70, "Most are lost between the call and the quote."),
      text("source", "Source", 60, "Source: your CRM, [month, year]")
    ],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), st = [1, 2, 3, 4, 5].map((n2) => ({ s: v[`s${n2}`], v: v[`v${n2}`] ?? "" })).filter((x) => x.s?.trim()), n = st.length;
      const hi = clamp2(parseInt(v.highlight) || 0, 0, n), top = tall ? 250 : small ? 150 : 190;
      const foot2 = (v.line ? tall ? 100 : 76 : 0) + (v.source ? 46 : 0) + (tall ? 70 : 40);
      const gap = 12, bh = (h - top - foot2 - gap * (n - 1)) / n, cx = 450, wide = 760, narrow = 300;
      const wAt = (i) => wide - (wide - narrow) * i / n;
      const fills = [34, 27, 21, 16, 12];
      return /* @__PURE__ */ jsxs4("div", { style: fill, children: [
        head(v.title, b, tall ? 72 : 62, { position: "absolute", left: M2, right: M2, top: tall ? 76 : small ? 40 : 56 }),
        /* @__PURE__ */ jsx5("svg", { width: W2, height: h, style: { position: "absolute", inset: 0 }, children: st.map((_, i) => {
          const y = top + i * (bh + gap), a = wAt(i) / 2, c = wAt(i + 1) / 2;
          return /* @__PURE__ */ jsx5("path", { d: `M${cx - a} ${y} H${cx + a} L${cx + c} ${y + bh} H${cx - c} Z`, fill: i + 1 === hi ? b.accent : soft2(b, fills[i]) }, i);
        }) }),
        st.map((x, i) => {
          const y = top + i * (bh + gap), w = wAt(i + 1), on = i + 1 === hi, stack = w < 470;
          return /* @__PURE__ */ jsxs4("div", { style: { position: "absolute", left: cx - w / 2 + 24, width: w - 48, top: y, height: bh, display: "flex", flexDirection: stack ? "column" : "row", alignItems: "center", justifyContent: stack ? "center" : "space-between", gap: stack ? 2 : 20, color: on ? b.onAccent : b.ink }, children: [
            /* @__PURE__ */ jsx5("span", { style: { fontSize: stack ? 30 : 36, fontWeight: 700 }, children: x.s }),
            x.v && /* @__PURE__ */ jsx5("span", { style: { fontSize: stack ? 34 : 44, fontWeight: 700, fontVariantNumeric: "tabular-nums" }, children: x.v })
          ] }, i);
        }),
        st.slice(1).map((x, i) => {
          const a = num(st[i].v), c = num(x.v), drop = Number.isFinite(a) && Number.isFinite(c) && a > 0 ? `\u2212${Math.round((1 - c / a) * 100)}%` : "XX%";
          return /* @__PURE__ */ jsxs4("div", { style: { position: "absolute", left: 870, right: M2, top: top + (i + 1) * (bh + gap) - gap / 2 - 22, display: "flex", alignItems: "center", gap: 8, fontSize: 28, fontWeight: 600, color: b.muted }, children: [
            /* @__PURE__ */ jsx5("svg", { width: "22", height: "22", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx5("path", { d: "M12 4v15M6 13l6 6 6-6", fill: "none", stroke: b.muted, strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round" }) }),
            drop
          ] }, i);
        }),
        /* @__PURE__ */ jsxs4("div", { style: { position: "absolute", left: M2, right: M2, bottom: tall ? 70 : 40, ...col2, gap: 14 }, children: [
          v.line && /* @__PURE__ */ jsx5("span", { style: { fontSize: tall ? 38 : 34, fontWeight: 700, lineHeight: 1.25 }, children: v.line }),
          v.source && /* @__PURE__ */ jsx5("span", { style: { fontSize: 24, color: b.muted }, children: v.source })
        ] })
      ] });
    }
  },
  {
    id: "CN-151",
    name: "Cycle",
    goal: "Teach",
    note: "the last step really feeds the first",
    slots: [
      text("title", "Title", 50, "Why good clients bring more", true),
      text("core", "Centre", 24, "Happy clients"),
      text("n1", "Stage 1", 18, "Great work", true),
      text("d1", "Detail 1", 30, "Delivered as agreed"),
      text("n2", "Stage 2", 18, "Reviews", true),
      text("d2", "Detail 2", 30, "They tell two friends"),
      text("n3", "Stage 3", 18, "New enquiries", true),
      text("d3", "Detail 3", 30, "Warmer, from referrals"),
      text("n4", "Stage 4", 18, "Better fit"),
      text("d4", "Detail 4", 30, "Clients who value the work"),
      text("n5", "Stage 5", 18, ""),
      text("d5", "Detail 5", 30, ""),
      text("line", "Line under", 70, "Every turn gets easier.")
    ],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), nodes = [1, 2, 3, 4, 5].map((n) => ({ n: v[`n${n}`], d: v[`d${n}`] })).filter((x) => x.n?.trim()), k = nodes.length;
      const top = tall ? 220 : small ? 120 : 160, bottom = v.line && tall ? 150 : 30, cy = top + (h - top - bottom) / 2;
      const R = Math.min(tall ? 340 : 300, (h - top - bottom) / 2 - (small ? 60 : 80)), CW = small ? 240 : 270, core = small ? 92 : 116;
      const ang = (i) => -Math.PI / 2 + i * 2 * Math.PI / k, gapA = (CW / 2 + 26) / R;
      const pt = (a, r = R) => [540 + r * Math.cos(a), cy + r * Math.sin(a)];
      const line = b.statInk;
      return /* @__PURE__ */ jsxs4("div", { style: fill, children: [
        head(v.title, b, tall ? 72 : 60, { position: "absolute", left: M2, right: M2, top: tall ? 76 : small ? 36 : 52 }),
        /* @__PURE__ */ jsxs4("svg", { width: W2, height: h, style: { position: "absolute", inset: 0 }, children: [
          /* @__PURE__ */ jsx5("defs", { children: /* @__PURE__ */ jsx5("marker", { id: "cyc", viewBox: "0 0 10 10", refX: "6", refY: "5", markerWidth: "4", markerHeight: "4", orient: "auto", children: /* @__PURE__ */ jsx5("path", { d: "M0 0L10 5L0 10z", fill: line }) }) }),
          /* @__PURE__ */ jsx5("circle", { cx: "540", cy, r: R, fill: "none", stroke: soft2(b, 12), strokeWidth: "2", strokeDasharray: "2 12" }),
          nodes.map((_, i) => {
            const a0 = ang(i) + gapA, a1 = ang(i + 1) - gapA, [x0, y0] = pt(a0), [x1, y1] = pt(a1);
            return /* @__PURE__ */ jsx5("path", { d: `M${x0} ${y0} A${R} ${R} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1} ${y1}`, fill: "none", stroke: line, strokeWidth: "7", strokeLinecap: "round", markerEnd: "url(#cyc)" }, i);
          }),
          /* @__PURE__ */ jsx5("circle", { cx: "540", cy, r: core + 22, fill: "none", stroke: b.accent, strokeWidth: "2", opacity: ".5" }),
          /* @__PURE__ */ jsx5("circle", { cx: "540", cy, r: core, fill: b.accent })
        ] }),
        v.core && /* @__PURE__ */ jsx5("div", { style: { position: "absolute", left: 540 - core, top: cy - core, width: core * 2, height: core * 2, display: "grid", placeItems: "center", textAlign: "center", padding: 24, boxSizing: "border-box", color: b.onAccent, fontSize: fit(v.core, 10, small ? 34 : 40), fontWeight: 700, lineHeight: 1.1 }, children: v.core }),
        nodes.map((x, i) => {
          const [px, py] = pt(ang(i));
          return /* @__PURE__ */ jsxs4("div", { style: { position: "absolute", left: px - CW / 2, top: py, width: CW, transform: "translateY(-50%)", boxSizing: "border-box", background: b.bg, border: `3px solid ${soft2(b, 30)}`, borderRadius: 26, padding: small ? "14px 18px" : "20px 22px", textAlign: "center", ...col2, gap: 6 }, children: [
            /* @__PURE__ */ jsx5("span", { style: { fontSize: fit(x.n, 11, small ? 30 : 36), fontWeight: 700, lineHeight: 1.1 }, children: x.n }),
            x.d && /* @__PURE__ */ jsx5("span", { style: { fontSize: small ? 24 : 26, color: b.muted, lineHeight: 1.2 }, children: x.d })
          ] }, i);
        }),
        v.line && tall && /* @__PURE__ */ jsx5("div", { style: { position: "absolute", left: M2, right: M2, bottom: 70, textAlign: "center", fontSize: 38, fontWeight: 700 }, children: v.line })
      ] });
    }
  },
  {
    id: "CN-152",
    name: "Line chart",
    goal: "Teach",
    note: "real data, unit, period and source; with placeholders it draws a sample shape",
    slots: [
      text("title", "Title", 60, "Average reply time to new enquiries", true),
      text("unit", "Unit", 20, "hours"),
      text("labels", "X labels, split by ;", 80, "Jan;Feb;Mar;Apr;May;Jun", true),
      text("values", "Values, split by ;", 80, "[number];[number];[number];[number];[number];[number]", true),
      text("mark", "Point to annotate (1 = first)", 2, "4"),
      text("note", "Note on that point", 50, "We added the reply template here"),
      text("source", "Source", 80, "Source: [who measured it, when]", true)
    ],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), labels = list(v.labels), n = Math.max(labels.length, 2);
      const { sample, vals } = series(list(v.values).slice(0, n).concat(Array(Math.max(0, n - list(v.values).length)).fill("x")), [62, 58, 55, 30, 24, 20]);
      const top = tall ? 330 : small ? 210 : 260, bottom = h - (tall ? 160 : small ? 110 : 130), L = 150, Rt = W2 - M2;
      const max = Math.max(...vals) * 1.15 || 1, step = max / 3;
      const X = (i) => L + (Rt - L) * i / (n - 1), Y = (val) => bottom - (bottom - top) * val / max;
      const pts = vals.map((val, i) => [X(i), Y(val)]), d = `M${pts.map((p) => p.join(" ")).join(" L")}`;
      const mk = clamp2(parseInt(v.mark) || 0, 0, n) - 1, line = b.statInk;
      const showX = (i) => n <= 6 || i === 0 || i === n - 1 || i === Math.floor((n - 1) / 2);
      const NW = 380, [mx, my] = mk >= 0 ? pts[mk] : [0, 0], nx = clamp2(mx - NW / 2, L, Rt - NW), ny = Math.max(top - 40, my - (small ? 190 : 230));
      return /* @__PURE__ */ jsxs4("div", { style: fill, children: [
        /* @__PURE__ */ jsxs4("div", { style: { position: "absolute", left: M2, right: M2, top: tall ? 76 : small ? 36 : 52, ...col2, gap: 12 }, children: [
          head(v.title, b, tall ? 64 : 56),
          v.unit && /* @__PURE__ */ jsxs4("span", { style: { fontSize: 26, color: b.muted }, children: [
            "in ",
            v.unit,
            sample ? " \xB7 sample shape until you add your numbers" : ""
          ] })
        ] }),
        /* @__PURE__ */ jsxs4("svg", { width: W2, height: h, style: { position: "absolute", inset: 0 }, children: [
          /* @__PURE__ */ jsx5("defs", { children: /* @__PURE__ */ jsxs4("linearGradient", { id: "area", x1: "0", y1: "0", x2: "0", y2: "1", children: [
            /* @__PURE__ */ jsx5("stop", { offset: "0", stopColor: b.accent, stopOpacity: ".38" }),
            /* @__PURE__ */ jsx5("stop", { offset: "1", stopColor: b.accent, stopOpacity: "0" })
          ] }) }),
          [0, 1, 2, 3].map((g) => /* @__PURE__ */ jsxs4("g", { children: [
            /* @__PURE__ */ jsx5("line", { x1: L, x2: Rt, y1: Y(g * step), y2: Y(g * step), stroke: soft2(b, g ? 14 : 40), strokeWidth: g ? 2 : 3 }),
            /* @__PURE__ */ jsx5("text", { x: L - 18, y: Y(g * step) + 9, textAnchor: "end", fontSize: "24", fill: b.muted, children: sample ? g ? `[n]` : "0" : Math.round(g * step) })
          ] }, g)),
          /* @__PURE__ */ jsx5("path", { d: `${d} L${X(n - 1)} ${bottom} L${L} ${bottom} Z`, fill: "url(#area)" }),
          /* @__PURE__ */ jsx5("path", { d, fill: "none", stroke: line, strokeWidth: "7", strokeLinejoin: "round", strokeLinecap: "round" }),
          n <= 12 && pts.map(([x, y], i) => /* @__PURE__ */ jsx5("circle", { cx: x, cy: y, r: i === mk ? 16 : 9, fill: i === mk ? b.accent : b.bg, stroke: line, strokeWidth: "5" }, i)),
          labels.map((l, i) => showX(i) && /* @__PURE__ */ jsx5("text", { x: X(i), y: bottom + 44, textAnchor: "middle", fontSize: "26", fill: b.muted, children: l }, i)),
          mk >= 0 && v.note && /* @__PURE__ */ jsx5("line", { x1: mx, y1: my - 18, x2: mx, y2: ny + 60, stroke: b.ink, strokeWidth: "2", strokeDasharray: "4 6" })
        ] }),
        mk >= 0 && v.note && /* @__PURE__ */ jsx5("div", { style: { position: "absolute", left: nx, top: ny, width: NW, boxSizing: "border-box", background: b.ink, color: b.bg, borderRadius: 18, padding: "18px 24px", fontSize: 30, fontWeight: 600, lineHeight: 1.22 }, children: v.note }),
        /* @__PURE__ */ jsx5("span", { style: { position: "absolute", left: M2, right: M2, bottom: tall ? 66 : 32, fontSize: 24, color: b.muted }, children: v.source })
      ] });
    }
  },
  {
    id: "CN-153",
    name: "Part of the whole",
    goal: "Teach",
    note: "shares from real data that add up to 100, and the source; up to 4 parts",
    slots: [
      text("title", "Title", 60, "Where a project\u2019s hours go", true),
      text("l1", "Label 1", 24, "Revisions", true),
      text("p1", "Share 1 in %", 3, "XX", true),
      text("l2", "Label 2", 24, "Design", true),
      text("p2", "Share 2 in %", 3, "XX", true),
      text("l3", "Label 3", 24, "Build"),
      text("p3", "Share 3 in %", 3, "XX"),
      text("l4", "Label 4", 24, "Calls"),
      text("p4", "Share 4 in %", 3, "XX"),
      text("big", "Centre figure", 6, "XX%"),
      text("bigLabel", "Centre label", 24, "on revisions"),
      text("source", "Source", 80, "Source: [your time tracking, period]", true)
    ],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), parts = [1, 2, 3, 4].map((n) => ({ l: v[`l${n}`], p: v[`p${n}`] ?? "" })).filter((x) => x.l?.trim());
      const { sample, vals } = series(parts.map((x) => x.p), [45, 25, 20, 10]), total = vals.reduce((a, c) => a + c, 0) || 1;
      const colors = [b.accent, soft2(b, 60), soft2(b, 35), soft2(b, 16)];
      const Ro = tall ? 300 : small ? 200 : 240, Ri = Ro * 0.63, r = (Ro + Ri) / 2, C = 2 * Math.PI * r, side = !tall;
      let at = 0;
      const donut = /* @__PURE__ */ jsxs4("div", { style: { position: "relative", width: Ro * 2, height: Ro * 2, flex: "none" }, children: [
        /* @__PURE__ */ jsx5("svg", { width: Ro * 2, height: Ro * 2, style: { transform: "rotate(-90deg)" }, children: vals.map((val, i) => {
          const len = val / total * C, el = /* @__PURE__ */ jsx5("circle", { cx: Ro, cy: Ro, r, fill: "none", stroke: colors[i], strokeWidth: Ro - Ri, strokeDasharray: `${Math.max(len - 6, 1)} ${C}`, strokeDashoffset: -at }, i);
          at += len;
          return el;
        }) }),
        /* @__PURE__ */ jsxs4("div", { style: { position: "absolute", inset: 0, ...col2, alignItems: "center", justifyContent: "center", textAlign: "center", padding: Ro - Ri + 10 }, children: [
          v.big && /* @__PURE__ */ jsx5("span", { style: { ...tight, fontSize: small ? 72 : 96, color: b.statInk }, children: v.big }),
          v.bigLabel && /* @__PURE__ */ jsx5("span", { style: { fontSize: 28, color: b.muted, marginTop: 6 }, children: v.bigLabel })
        ] })
      ] });
      const off = !sample && Math.round(total) !== 100;
      const legend = /* @__PURE__ */ jsxs4("div", { style: { ...col2, flex: 1, gap: small ? 18 : 26, justifyContent: "center" }, children: [
        parts.map((x, i) => /* @__PURE__ */ jsxs4("div", { style: { display: "flex", alignItems: "center", gap: 20, paddingBottom: small ? 14 : 20, borderBottom: `2px solid ${soft2(b, 12)}` }, children: [
          /* @__PURE__ */ jsx5("span", { style: { width: 30, height: 30, borderRadius: 8, background: colors[i], flex: "none" } }),
          /* @__PURE__ */ jsx5("span", { style: { fontSize: 34, flex: 1 }, children: x.l }),
          /* @__PURE__ */ jsx5("span", { style: { fontSize: 34, fontWeight: 700, fontVariantNumeric: "tabular-nums" }, children: pct(x.p) })
        ] }, i)),
        off && /* @__PURE__ */ jsxs4("span", { style: { fontSize: 26, fontWeight: 700, color: b.statInk }, children: [
          "Check: the shares add up to ",
          Math.round(total),
          "%, not 100%"
        ] })
      ] });
      return /* @__PURE__ */ jsxs4("div", { style: { ...fill, padding: pad(h), gap: tall ? 50 : small ? 20 : 36 }, children: [
        head(v.title, b, tall ? 68 : 58),
        /* @__PURE__ */ jsxs4("div", { style: { flex: 1, minHeight: 0, display: "flex", flexDirection: side ? "row" : "column", alignItems: side ? "center" : "stretch", gap: side ? 56 : 50 }, children: [
          /* @__PURE__ */ jsx5("div", { style: { alignSelf: "center" }, children: donut }),
          legend
        ] }),
        /* @__PURE__ */ jsxs4("span", { style: { fontSize: 24, color: b.muted }, children: [
          v.source,
          sample ? " \xB7 sample shares until you add yours" : ""
        ] })
      ] });
    }
  },
  {
    id: "CN-154",
    name: "Decision tree",
    goal: "Teach",
    note: "two levels; an empty follow-up question sends its branch straight to one outcome",
    slots: [
      text("title", "Title", 40, "Should you lower the price?"),
      text("q", "First question", 60, "Did they ask for a lower price?", true),
      text("qy", "If yes, ask", 50, "Is their budget fixed?"),
      text("qn", "If no, ask", 50, "Have they gone quiet?"),
      text("yy", "Yes, then yes", 40, "Cut scope, not price", true),
      text("yn", "Yes, then no", 40, "Hold the price"),
      text("ny", "No, then yes", 40, "Follow up once"),
      text("nn", "No, then no", 40, "Wait for their reply", true)
    ],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), top = v.title ? tall ? 230 : small ? 130 : 170 : 60, bottom = tall ? 70 : 40;
      const rootH = tall ? 160 : 120, midH = tall ? 180 : 130, leafH = tall ? 260 : small ? 170 : 210;
      const g = (h - top - bottom - rootH - midH - leafH) / 2, midY = top + rootH + g, leafY = midY + midH + g;
      const LW = (W2 - 2 * M2 - 3 * 16) / 4, leafX = (i) => M2 + i * (LW + 16), stroke = soft2(b, 40);
      const card = (x, y, w, hh, words, fs, leaf = false) => /* @__PURE__ */ jsx5("div", { style: { position: "absolute", left: x, top: y, width: w, height: hh, boxSizing: "border-box", borderRadius: 24, background: leaf ? b.accent : b.bg, color: leaf ? b.onAccent : b.ink, border: leaf ? "none" : `3px solid ${b.ink}`, display: "grid", placeItems: "center", textAlign: "center", padding: "10px 22px", fontSize: fs, fontWeight: 700, lineHeight: 1.18 }, children: words });
      const sides = [{ q: v.qy, a: v.yy, b2: v.yn, cx: M2 + LW + 8, yes: true }, { q: v.qn, a: v.ny, b2: v.nn, cx: W2 - M2 - LW - 8, yes: false }];
      const tag = (x, y, yes) => /* @__PURE__ */ jsx5("span", { style: { position: "absolute", left: x, top: y, transform: "translate(-50%,-50%)", background: yes ? b.accent : b.ink, color: yes ? b.onAccent : b.bg, borderRadius: 999, padding: "6px 20px", fontSize: 26, fontWeight: 700 }, children: yes ? "Yes" : "No" });
      const paths = [], tags = [];
      sides.forEach((s, k) => {
        const join = midY - g / 2;
        paths.push(`M540 ${top + rootH} V${join} H${s.cx} V${midY}`);
        tags.push(/* @__PURE__ */ jsx5("span", { children: tag(s.cx, join + g / 4, s.yes) }, `t${k}`));
        const ends = s.q ? [[leafX(k * 2) + LW / 2, true], [leafX(k * 2 + 1) + LW / 2, false]] : [[s.cx, true]];
        ends.forEach(([x, yes], j) => {
          const j2 = leafY - g / 2;
          paths.push(`M${s.cx} ${midY + midH} V${j2} H${x} V${leafY}`);
          if (s.q) tags.push(/* @__PURE__ */ jsx5("span", { children: tag(x, j2 + g / 4, yes) }, `l${k}${j}`));
        });
      });
      return /* @__PURE__ */ jsxs4("div", { style: fill, children: [
        v.title && head(v.title, b, tall ? 68 : 58, { position: "absolute", left: M2, right: M2, top: tall ? 76 : small ? 36 : 52 }),
        /* @__PURE__ */ jsx5("svg", { width: W2, height: h, style: { position: "absolute", inset: 0 }, children: paths.map((d, i) => /* @__PURE__ */ jsx5("path", { d, fill: "none", stroke, strokeWidth: "4", strokeLinejoin: "round" }, i)) }),
        card(540 - 330, top, 660, rootH, v.q, tall ? 40 : 34),
        sides.map((s, k) => s.q ? /* @__PURE__ */ jsxs4("span", { children: [
          card(k ? W2 / 2 + 12 : M2, midY, W2 / 2 - M2 - 12, midH, s.q, tall ? 34 : 30),
          card(leafX(k * 2), leafY, LW, leafH, s.a, small ? 26 : 30, true),
          card(leafX(k * 2 + 1), leafY, LW, leafH, s.b2, small ? 26 : 30, true)
        ] }, k) : /* @__PURE__ */ jsx5("span", { children: card(leafX(k * 2), midY, LW * 2 + 16, midH + g + leafH, s.yes ? s.a : s.b2, tall ? 36 : 32, true) }, k)),
        tags
      ] });
    }
  },
  {
    id: "CN-155",
    name: "Hub and spokes",
    goal: "Teach",
    note: "everything that touches one idea; 4 to 8 spokes",
    slots: [
      text("title", "Title", 50, "Everything your price touches", true),
      text("hub", "Centre", 20, "Your price", true),
      text("s1", "Spoke 1", 18, "Who enquires", true),
      text("s2", "Spoke 2", 18, "Your margin", true),
      text("s3", "Spoke 3", 18, "Scope", true),
      text("s4", "Spoke 4", 18, "Speed", true),
      text("s5", "Spoke 5", 18, "Reviews"),
      text("s6", "Spoke 6", 18, "Your hours"),
      text("s7", "Spoke 7", 18, ""),
      text("s8", "Spoke 8", 18, ""),
      text("line", "Line under", 70, "Change one, and the others move.")
    ],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), sp = lines(v, ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"]), k = sp.length;
      const top = tall ? 230 : small ? 120 : 170, bottom = v.line ? tall ? 150 : small ? 90 : 110 : 40, cy = top + (h - top - bottom) / 2;
      const ry = (h - top - bottom) / 2 - 46, rx = 330, R = tall ? 150 : small ? 100 : 120;
      const at = (i) => {
        const a = -Math.PI / 2 + i * 2 * Math.PI / k;
        return [540 + rx * Math.cos(a), cy + ry * Math.sin(a)];
      };
      return /* @__PURE__ */ jsxs4("div", { style: fill, children: [
        head(v.title, b, tall ? 68 : 58, { position: "absolute", left: M2, right: M2, top: tall ? 76 : small ? 36 : 52 }),
        /* @__PURE__ */ jsxs4("svg", { width: W2, height: h, style: { position: "absolute", inset: 0 }, children: [
          sp.map((_, i) => {
            const [x, y] = at(i);
            return /* @__PURE__ */ jsx5("line", { x1: "540", y1: cy, x2: x, y2: y, stroke: soft2(b, 32), strokeWidth: "4" }, i);
          }),
          /* @__PURE__ */ jsx5("circle", { cx: "540", cy, r: R + 26, fill: b.bg, stroke: b.accent, strokeWidth: "3", strokeDasharray: "3 10", strokeLinecap: "round" }),
          /* @__PURE__ */ jsx5("circle", { cx: "540", cy, r: R, fill: b.accent })
        ] }),
        /* @__PURE__ */ jsx5("div", { style: { position: "absolute", left: 540 - R, top: cy - R, width: 2 * R, height: 2 * R, display: "grid", placeItems: "center", textAlign: "center", padding: 20, boxSizing: "border-box", color: b.onAccent, fontSize: fit(v.hub, 10, small ? 34 : 42), fontWeight: 700, lineHeight: 1.1 }, children: v.hub }),
        sp.map((s, i) => {
          const [x, y] = at(i);
          return /* @__PURE__ */ jsx5("span", { style: { position: "absolute", left: x, top: y, transform: "translate(-50%,-50%)", maxWidth: 300, background: b.bg, border: `3px solid ${b.ink}`, borderRadius: 999, padding: small ? "12px 26px" : "16px 30px", fontSize: fit(s, 12, small ? 30 : 34), fontWeight: 700, whiteSpace: "nowrap" }, children: s }, i);
        }),
        v.line && /* @__PURE__ */ jsx5("div", { style: { position: "absolute", left: M2, right: M2, bottom: tall ? 70 : 40, textAlign: "center", fontSize: tall ? 38 : 34, fontWeight: 700 }, children: v.line })
      ] });
    }
  },
  {
    id: "CN-156",
    name: "Anatomy of an example",
    goal: "Teach",
    note: "your own text; someone else\u2019s needs permission and credit, never a real company\u2019s ad",
    slots: [
      text("title", "Title", 50, "Anatomy of a follow-up that gets a reply", true),
      text("example", "Example, with [[n:marked parts]]", 240, "Hi Sam, [[1:the quote holds until Friday]]. [[2:Shall I keep the June slot for you?]] [[3:A yes or no is fine.]]", true),
      text("n1", "Note 1", 70, "A real deadline, not pressure", true),
      text("n2", "Note 2", 70, "One easy question to answer", true),
      text("n3", "Note 3", 70, "Permission to say no"),
      text("n4", "Note 4", 70, "")
    ],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), notes = lines(v, ["n1", "n2", "n3", "n4"]).slice(0, tall ? 4 : 3);
      const fs = tall ? 54 : small ? 40 : 48;
      const dot = (n, s, inText = false) => /* @__PURE__ */ jsx5("span", { style: { display: "inline-grid", placeItems: "center", width: s, height: s, borderRadius: "50%", background: b.accent, color: b.onAccent, border: inText ? `2px solid ${DARK2}` : "none", fontSize: s * 0.55, fontWeight: 800, verticalAlign: inText ? "super" : "middle", lineHeight: 1, fontFamily: SYSTEM, flex: "none", boxSizing: "border-box" }, children: n });
      const parts = v.example.split(/\[\[(\d):(.+?)\]\]/);
      const body = [];
      for (let i = 0; i < parts.length; i += 3) {
        if (parts[i]) body.push(/* @__PURE__ */ jsx5("span", { children: parts[i] }, i));
        if (parts[i + 2]) {
          const [first, ...rest] = parts[i + 2].split(" "), mark = { backgroundImage: `linear-gradient(transparent 55%, color-mix(in srgb, ${b.accent} 75%, transparent) 55%)`, boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" };
          body.push(/* @__PURE__ */ jsxs4("span", { children: [
            /* @__PURE__ */ jsxs4("span", { style: { whiteSpace: "nowrap" }, children: [
              dot(parts[i + 1], 34, true),
              " ",
              /* @__PURE__ */ jsx5("span", { style: mark, children: first })
            ] }),
            rest.length ? /* @__PURE__ */ jsxs4("span", { style: mark, children: [
              " ",
              rest.join(" ")
            ] }) : null
          ] }, `m${i}`));
        }
      }
      return /* @__PURE__ */ jsxs4("div", { style: { ...fill, padding: pad(h), gap: tall ? 44 : small ? 20 : 30 }, children: [
        head(v.title, b, tall ? 64 : 54),
        /* @__PURE__ */ jsxs4("div", { style: { flex: "none", boxSizing: "border-box", background: "#fff", color: DARK2, borderRadius: 26, padding: small ? "28px 40px" : "36px 46px", boxShadow: "0 24px 70px rgba(0,0,0,.25)", ...col2, gap: 16, fontFamily: SYSTEM }, children: [
          /* @__PURE__ */ jsx5("span", { style: { fontSize: 24, fontWeight: 700, letterSpacing: ".1em", color: GREY2, textTransform: "uppercase" }, children: "The example" }),
          /* @__PURE__ */ jsx5("div", { style: { fontSize: fs, lineHeight: 1.5 }, children: body })
        ] }),
        /* @__PURE__ */ jsx5("div", { style: { flex: 1, ...col2, justifyContent: "space-evenly" }, children: notes.map((n, i) => /* @__PURE__ */ jsxs4("div", { style: { display: "flex", alignItems: "center", gap: 24 }, children: [
          dot(String(i + 1), small ? 48 : 60),
          /* @__PURE__ */ jsx5("span", { style: { fontSize: small ? 34 : tall ? 42 : 38, fontWeight: 600, lineHeight: 1.25 }, children: n })
        ] }, i)) })
      ] });
    }
  },
  {
    id: "CN-157",
    name: "Acronym",
    goal: "Teach",
    note: "the first letters spell the word",
    slots: [
      text("title", "Title", 40, "A quote that gets signed is CLEAR"),
      text("l1", "Letter 1", 1, "C", true),
      text("w1", "Word 1", 18, "Concise", true),
      text("d1", "Detail 1", 50, "One page, no jargon"),
      text("l2", "Letter 2", 1, "L", true),
      text("w2", "Word 2", 18, "Line items", true),
      text("d2", "Detail 2", 50, "Every price on its own line"),
      text("l3", "Letter 3", 1, "E", true),
      text("w3", "Word 3", 18, "End date", true),
      text("d3", "Detail 3", 50, "The offer holds until a set day"),
      text("l4", "Letter 4", 1, "A"),
      text("w4", "Word 4", 18, "Ask"),
      text("d4", "Detail 4", 50, "One clear next step"),
      text("l5", "Letter 5", 1, "R"),
      text("w5", "Word 5", 18, "Reply fast"),
      text("d5", "Detail 5", 50, "Answer questions the same day")
    ],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), rows = [1, 2, 3, 4, 5].map((n) => ({ l: v[`l${n}`], w: v[`w${n}`], d: v[`d${n}`] })).filter((r) => r.l?.trim() && r.w?.trim());
      const word = rows.map((r) => r.l.toUpperCase()).join(""), top = v.title ? tall ? 190 : small ? 110 : 150 : 60;
      const rowH = (h - top - (tall ? 70 : 40)) / rows.length, tile = Math.min(tall ? 190 : 170, rowH - (small ? 14 : 20));
      const t = v.title ?? "", at = word.length > 1 ? t.indexOf(word) : -1;
      return /* @__PURE__ */ jsxs4("div", { style: fill, children: [
        t && /* @__PURE__ */ jsx5("div", { style: { ...tight, position: "absolute", left: M2, right: M2, top: tall ? 70 : small ? 34 : 50, fontSize: fit(t, 30, tall ? 56 : 48), lineHeight: 1.1 }, children: at >= 0 ? /* @__PURE__ */ jsxs4(Fragment2, { children: [
          t.slice(0, at),
          /* @__PURE__ */ jsx5("span", { style: { color: b.statInk }, children: word }),
          t.slice(at + word.length)
        ] }) : t }),
        rows.map((r, i) => /* @__PURE__ */ jsxs4("div", { style: { position: "absolute", left: M2, right: M2, top: top + i * rowH, height: rowH, display: "flex", alignItems: "center", gap: small ? 32 : 44 }, children: [
          /* @__PURE__ */ jsx5("span", { style: { width: tile, height: tile, flex: "none", borderRadius: tile * 0.18, background: i % 2 ? soft2(b, 10) : b.accent, color: i % 2 ? b.ink : b.onAccent, display: "grid", placeItems: "center", fontSize: tile * 0.78, fontWeight: 800, lineHeight: 1 }, children: r.l.toUpperCase() }),
          /* @__PURE__ */ jsxs4("div", { style: { ...col2, gap: 8, minWidth: 0 }, children: [
            /* @__PURE__ */ jsx5("span", { style: { fontSize: small ? 44 : 54, fontWeight: 700, lineHeight: 1.05 }, children: r.w }),
            r.d && /* @__PURE__ */ jsx5("span", { style: { fontSize: small ? 28 : 32, color: b.muted, lineHeight: 1.25 }, children: r.d })
          ] })
        ] }, i))
      ] });
    }
  },
  {
    id: "CN-158",
    name: "Lessons list",
    goal: "Teach",
    note: "the years and counts in the kicker are real",
    slots: [
      text("kicker", "Experience line", 32, "[n] years, [n] clients"),
      text("title", "Title", 40, "Seven things I\u2019d tell my first-year self", true),
      text("l1", "Lesson 1", 70, "Put the price in writing, always.", true),
      text("l2", "Lesson 2", 70, "Send the quote the same day you talk.", true),
      text("l3", "Lesson 3", 70, "One clear deadline beats three soft ones.", true),
      text("l4", "Lesson 4", 70, "Say no to work you can\u2019t do well.", true),
      text("l5", "Lesson 5", 70, "Raise prices for new clients first.", true),
      text("l6", "Lesson 6", 70, "Follow up once. Then let it go."),
      text("l7", "Lesson 7", 70, "Write down what every job taught you."),
      text("byline", "Name", 30, "Alex Morgan")
    ],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), ls = lines(v, ["l1", "l2", "l3", "l4", "l5", "l6", "l7"]).slice(0, tall ? 7 : 5);
      return /* @__PURE__ */ jsxs4("div", { style: { ...fill, padding: pad(h) }, children: [
        v.kicker && /* @__PURE__ */ jsx5("span", { style: caps(b), children: v.kicker }),
        head(v.title, b, tall ? 68 : 56, { marginTop: 14 }),
        /* @__PURE__ */ jsx5("div", { style: { flex: 1, ...col2, marginTop: tall ? 36 : 22 }, children: ls.map((l, i) => /* @__PURE__ */ jsxs4("div", { style: { flex: 1, display: "flex", alignItems: "center", gap: 24, borderTop: `2px solid ${soft2(b, 14)}` }, children: [
          /* @__PURE__ */ jsx5("span", { style: { width: 76, flex: "none", fontSize: small ? 40 : 46, fontWeight: 800, color: b.statInk, fontVariantNumeric: "tabular-nums" }, children: String(i + 1).padStart(2, "0") }),
          /* @__PURE__ */ jsx5("span", { style: { fontSize: small ? 34 : 38, fontWeight: 600, lineHeight: 1.22 }, children: l })
        ] }, i)) }),
        v.byline && /* @__PURE__ */ jsxs4("div", { style: { display: "flex", alignItems: "center", gap: 16, fontSize: 28, fontWeight: 600, paddingTop: 18, borderTop: `2px solid ${soft2(b, 14)}` }, children: [
          /* @__PURE__ */ jsx5("span", { style: { width: 40, height: 6, borderRadius: 3, background: b.accent } }),
          v.byline
        ] })
      ] });
    }
  },
  {
    id: "CN-159",
    name: "Score yourself",
    goal: "Teach",
    note: "no medical, legal or financial diagnosis",
    slots: [
      text("title", "Title", 50, "Is your quote process costing you clients?", true),
      text("instruction", "Instruction", 50, "Tick each one that\u2019s true. Count them."),
      text("q1", "Statement 1", 60, "I reply to enquiries the next day or later.", true),
      text("q2", "Statement 2", 60, "My quotes have no end date.", true),
      text("q3", "Statement 3", 60, "The price is on the last page.", true),
      text("q4", "Statement 4", 60, "Clients must print, sign and scan it.", true),
      text("q5", "Statement 5", 60, "I don\u2019t follow up after sending.", true),
      text("q6", "Statement 6", 60, "I write every quote from scratch."),
      text("q7", "Statement 7", 60, "I can\u2019t say how many quotes I win."),
      text("r1", "Range 1", 5, "0-2", true),
      text("k1", "Verdict 1", 40, "You\u2019re fine", true),
      text("r2", "Range 2", 5, "3-4", true),
      text("k2", "Verdict 2", 40, "Fix one thing", true),
      text("r3", "Range 3", 5, "5-7", true),
      text("k3", "Verdict 3", 40, "Time for a new routine", true)
    ],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), qs = lines(v, ["q1", "q2", "q3", "q4", "q5", "q6", "q7"]).slice(0, tall ? 7 : 5);
      return /* @__PURE__ */ jsxs4("div", { style: { ...fill, padding: pad(h), gap: small ? 12 : 18 }, children: [
        head(v.title, b, tall ? 68 : 56),
        v.instruction && /* @__PURE__ */ jsx5("span", { style: { fontSize: 28, color: b.muted }, children: v.instruction }),
        /* @__PURE__ */ jsx5("div", { style: { flex: 1, ...col2, justifyContent: "space-evenly", margin: `${small ? 4 : 14}px 0` }, children: qs.map((q, i) => /* @__PURE__ */ jsxs4("div", { style: { display: "flex", alignItems: "center", gap: 26 }, children: [
          /* @__PURE__ */ jsx5("span", { style: { width: small ? 44 : 50, height: small ? 44 : 50, flex: "none", boxSizing: "border-box", border: `4px solid ${b.ink}`, borderRadius: 10 } }),
          /* @__PURE__ */ jsx5("span", { style: { fontSize: small ? 32 : 36, lineHeight: 1.22 }, children: q })
        ] }, i)) }),
        /* @__PURE__ */ jsx5("div", { style: { display: "flex", gap: 16 }, children: [1, 2, 3].map((n) => /* @__PURE__ */ jsxs4("div", { style: { flex: 1, borderRadius: 22, background: n === 3 ? b.accent : soft2(b, 8), color: n === 3 ? b.onAccent : b.ink, padding: small ? "16px 22px" : "24px 26px", ...col2, gap: 8 }, children: [
          /* @__PURE__ */ jsx5("span", { style: { fontSize: small ? 34 : 40, fontWeight: 800, fontVariantNumeric: "tabular-nums" }, children: v[`r${n}`] }),
          /* @__PURE__ */ jsx5("span", { style: { fontSize: small ? 26 : 28, fontWeight: 600, lineHeight: 1.2 }, children: v[`k${n}`] })
        ] }, n)) })
      ] });
    }
  },
  {
    id: "CN-160",
    name: "Options compared",
    goal: "Teach",
    note: "generic options; claims about named products must be verifiable",
    slots: [
      text("title", "Title", 50, "Three ways to send a quote", true),
      text("o1", "Option 1", 14, "PDF", true),
      text("o2", "Option 2", 14, "Shared page", true),
      text("o3", "Option 3", 14, "Signable link", true),
      text("a1", "Attribute 1", 18, "Speed to sign", true),
      text("c1", "Cells 1, split by ;", 45, "Slow;Fast;Fastest", true),
      text("a2", "Attribute 2", 18, "Tracks opens", true),
      text("c2", "Cells 2, split by ;", 45, "\u2013;\u2713;\u2713", true),
      text("a3", "Attribute 3", 18, "Edit after sending", true),
      text("c3", "Cells 3, split by ;", 45, "\u2013;\u2713;\u2013", true),
      text("a4", "Attribute 4", 18, "Signed in one step"),
      text("c4", "Cells 4, split by ;", 45, "\u2013;\u2013;\u2713"),
      text("a5", "Attribute 5", 18, ""),
      text("c5", "Cells 5, split by ;", 45, ""),
      text("best", "Best for, split by ;", 60, "Formal tenders;Small jobs;Repeat clients"),
      text("pick", "Column to highlight", 1, "3"),
      text("line", "Line under", 60, "Pick by client, not by habit.")
    ],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), opts = [v.o1, v.o2, v.o3], pick = clamp2(parseInt(v.pick) || 0, 0, 3);
      const rows = [1, 2, 3, 4, 5].map((n) => ({ a: v[`a${n}`], c: list(v[`c${n}`]) })).filter((r) => r.a?.trim()).slice(0, tall ? 5 : 4), best = list(v.best);
      const LC = 290, CW = (W2 - 2 * M2 - LC) / 3, line = b.statInk;
      const cell = (c, i) => c === "\u2713" ? /* @__PURE__ */ jsx5(Tick, { color: i + 1 === pick ? line : b.ink, s: 44 }) : c === "\u2013" || c === "-" || !c ? /* @__PURE__ */ jsx5("span", { style: { fontSize: 34, color: b.muted }, children: "\u2013" }) : /* @__PURE__ */ jsx5("span", { style: { fontSize: fit(c, 9, 30), fontWeight: 600 }, children: c });
      return /* @__PURE__ */ jsxs4("div", { style: { ...fill, padding: pad(h), gap: tall ? 40 : 24 }, children: [
        head(v.title, b, tall ? 68 : 56),
        /* @__PURE__ */ jsxs4("div", { style: { flex: 1, minHeight: 0, position: "relative", display: "grid", gridTemplateColumns: `${LC}px repeat(3, 1fr)`, gridTemplateRows: `${small ? 76 : 90}px repeat(${rows.length}, 1fr)${best.length ? " auto" : ""}` }, children: [
          pick > 0 && /* @__PURE__ */ jsx5("span", { style: { position: "absolute", left: LC + (pick - 1) * CW, width: CW, top: 0, bottom: 0, boxSizing: "border-box", border: `4px solid ${line}`, borderRadius: 22, pointerEvents: "none" } }),
          /* @__PURE__ */ jsx5("span", {}),
          opts.map((o, i) => /* @__PURE__ */ jsx5("div", { style: { display: "grid", placeItems: "center", textAlign: "center", margin: i + 1 === pick ? 4 : 0, borderRadius: "18px 18px 0 0", background: i + 1 === pick ? b.accent : "transparent", color: i + 1 === pick ? b.onAccent : b.ink, fontSize: fit(o, 10, 32), fontWeight: 800, padding: "0 10px" }, children: o }, i)),
          rows.map((r, k) => [
            /* @__PURE__ */ jsx5("div", { style: { display: "flex", alignItems: "center", borderTop: `2px solid ${soft2(b, 14)}`, fontSize: 30, fontWeight: 600, paddingRight: 16 }, children: r.a }, `a${k}`),
            ...[0, 1, 2].map((i) => /* @__PURE__ */ jsx5("div", { style: { display: "grid", placeItems: "center", textAlign: "center", borderTop: `2px solid ${soft2(b, 14)}`, padding: "0 10px" }, children: cell(r.c[i], i) }, `c${k}${i}`))
          ]),
          best.length > 0 && [
            /* @__PURE__ */ jsx5("div", { style: { display: "flex", alignItems: "center", borderTop: `2px solid ${soft2(b, 30)}`, fontSize: 28, fontWeight: 700, color: b.statInk, textTransform: "uppercase", letterSpacing: ".06em", padding: "20px 0" }, children: "Best for" }, "bl"),
            ...[0, 1, 2].map((i) => /* @__PURE__ */ jsx5("div", { style: { display: "grid", placeItems: "center", textAlign: "center", borderTop: `2px solid ${soft2(b, 30)}`, fontSize: 28, fontWeight: 600, lineHeight: 1.2, padding: "20px 12px" }, children: best[i] }, `b${i}`))
          ]
        ] }),
        v.line && /* @__PURE__ */ jsx5("span", { style: { fontSize: 30, fontWeight: 700 }, children: v.line })
      ] });
    }
  },
  {
    id: "CN-161",
    name: "Three plans",
    goal: "Offer",
    note: 'real prices; "most chosen" only if your sales data shows it',
    slots: [
      text("title", "Title", 40, "Pick the plan that fits", true),
      text("n1", "Plan 1", 14, "Solo", true),
      text("p1", "Price 1", 9, "\u20AC [price]", true),
      text("f1", "Features 1, split by ;", 80, "1 user;Unlimited quotes;Email support"),
      text("n2", "Plan 2", 14, "Studio", true),
      text("p2", "Price 2", 9, "\u20AC [price]", true),
      text("f2", "Features 2, split by ;", 80, "3 users;Shared templates;Priority support"),
      text("n3", "Plan 3", 14, "Team", true),
      text("p3", "Price 3", 9, "\u20AC [price]", true),
      text("f3", "Features 3, split by ;", 80, "10 users;Approval flow;Onboarding call"),
      text("per", "Period", 12, "/month"),
      text("badge", "Middle badge", 16, "Most chosen"),
      text("note", "Small print", 70, "Prices excl. VAT. Cancel any month.")
    ],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), MID = 324, SIDE = (W2 - 2 * M2 - MID - 36) / 2, nf = tall ? 3 : 2;
      const card = (i) => {
        const mid = i === 2, w = mid ? MID : SIDE, p = v[`p${i}`] ?? "", ps = Math.min(tall ? 76 : 64, Math.round((w - 52) / (Math.max(p.length, 3) * 0.58)));
        return /* @__PURE__ */ jsxs4("div", { style: { width: w, flex: "none", alignSelf: mid ? "stretch" : "center", height: mid ? "auto" : "90%", boxSizing: "border-box", position: "relative", borderRadius: 28, background: mid ? soft2(b, 9) : soft2(b, 5), border: mid ? `4px solid ${b.statInk === b.accent ? b.accent : b.ink}` : `2px solid ${soft2(b, 18)}`, padding: `${mid ? small ? 50 : 64 : small ? 26 : 36}px 26px ${small ? 22 : 30}px`, ...col2, gap: small ? 8 : 12 }, children: [
          mid && v.badge && /* @__PURE__ */ jsx5("span", { style: { position: "absolute", top: -26, left: "50%", transform: "translateX(-50%)", whiteSpace: "nowrap", background: b.accent, color: b.onAccent, borderRadius: 999, padding: "10px 26px", fontSize: 26, fontWeight: 800 }, children: v.badge }),
          /* @__PURE__ */ jsx5("span", { style: { fontSize: small ? 30 : 36, fontWeight: 700 }, children: v[`n${i}`] }),
          /* @__PURE__ */ jsx5("span", { style: { ...tight, fontSize: ps, whiteSpace: "nowrap", color: mid ? b.statInk : b.ink }, children: p }),
          v.per && /* @__PURE__ */ jsx5("span", { style: { fontSize: 26, color: b.muted, marginTop: -4 }, children: v.per }),
          /* @__PURE__ */ jsx5("span", { style: { height: 2, background: soft2(b, 18), margin: `${small ? 6 : 12}px 0` } }),
          /* @__PURE__ */ jsx5("div", { style: { ...col2, gap: small ? 12 : 20, flex: 1 }, children: list(v[`f${i}`]).slice(0, nf).map((f, k) => /* @__PURE__ */ jsxs4("div", { style: { display: "flex", gap: 10, alignItems: "flex-start", fontSize: small ? 26 : 30, lineHeight: 1.22 }, children: [
            /* @__PURE__ */ jsx5(Tick, { color: b.statInk, s: 30 }),
            f
          ] }, k)) }),
          /* @__PURE__ */ jsxs4("span", { style: { textAlign: "center", borderRadius: 14, padding: small ? "12px 0" : "18px 0", fontSize: 28, fontWeight: 700, background: mid ? b.accent : "transparent", color: mid ? b.onAccent : b.ink, border: mid ? "none" : `2px solid ${soft2(b, 30)}` }, children: [
            "Choose ",
            v[`n${i}`]
          ] })
        ] }, i);
      };
      return /* @__PURE__ */ jsxs4("div", { style: { ...fill, padding: pad(h), gap: tall ? 70 : small ? 36 : 54 }, children: [
        head(v.title, b, tall ? 76 : 64, { textAlign: "center" }),
        /* @__PURE__ */ jsx5("div", { style: { flex: 1, minHeight: 0, display: "flex", gap: 18, alignItems: "stretch" }, children: [1, 2, 3].map(card) }),
        v.note && /* @__PURE__ */ jsx5("span", { style: { fontSize: 24, color: b.muted, textAlign: "center" }, children: v.note })
      ] });
    }
  },
  {
    id: "CN-162",
    name: "Case study result",
    goal: "Offer",
    note: "a real client who agreed, before and after measured the same way, quote verbatim; logo only with permission",
    slots: [
      text("client", "Client name", 30, "Client name", true),
      { key: "logo", label: "Client logo", max: 0, value: "", image: true },
      text("kind", "Chip", 14, "Case study"),
      text("metric", "What was measured", 40, "Days from enquiry to signed quote", true),
      text("before", "Before", 8, "[number]", true),
      text("after", "After", 8, "[number]", true),
      text("period", "Period", 40, "over [n] months, [year]"),
      text("quote", "Client\u2019s words", 140, "[The client\u2019s words, exactly as they said them.]"),
      text("name", "Name, role", 40, "Name, role, company"),
      text("cta", "Link line", 30, "Read the full case")
    ],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), lb = Math.max(v.before.length, 2), la = Math.max(v.after.length, 2);
      const sa = Math.min(tall ? 230 : small ? 150 : 190, Math.round(900 / (0.6 * la))), sb = Math.min(small ? 64 : 80, Math.round(700 / (0.6 * lb)));
      const nb = num(v.before), na = num(v.after), real = Number.isFinite(nb) && Number.isFinite(na) && Math.max(nb, na) > 0;
      const [wb, wa] = real ? [nb / Math.max(nb, na), na / Math.max(nb, na)] : [1, 0.42];
      const bar = (label, w, on) => /* @__PURE__ */ jsxs4("div", { style: { display: "flex", alignItems: "center", gap: 18 }, children: [
        /* @__PURE__ */ jsx5("span", { style: { width: 110, fontSize: 24, fontWeight: 700, color: b.muted, textTransform: "uppercase", letterSpacing: ".06em" }, children: label }),
        /* @__PURE__ */ jsx5("span", { style: { flex: 1, height: small ? 16 : 22, borderRadius: 11, background: soft2(b, 8) }, children: /* @__PURE__ */ jsx5("span", { style: { display: "block", width: `${Math.max(w, 0.04) * 100}%`, height: "100%", borderRadius: 11, background: on ? b.accent : soft2(b, 40) } }) })
      ] });
      return /* @__PURE__ */ jsxs4("div", { style: { ...fill, padding: pad(h), gap: tall ? 34 : small ? 14 : 22 }, children: [
        /* @__PURE__ */ jsxs4("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
          v.logo ? /* @__PURE__ */ jsx5("img", { src: v.logo, alt: "", style: { height: 64, maxWidth: 420, objectFit: "contain" } }) : /* @__PURE__ */ jsxs4("span", { style: { display: "flex", alignItems: "center", gap: 16, fontSize: 32, fontWeight: 700 }, children: [
            /* @__PURE__ */ jsx5("span", { style: { width: 56, height: 56, borderRadius: 14, background: b.ink, color: b.bg, display: "grid", placeItems: "center", fontSize: 24 }, children: initials(v.client) }),
            v.client
          ] }),
          v.kind && /* @__PURE__ */ jsx5("span", { style: { ...chip2(b), alignSelf: "center" }, children: v.kind })
        ] }),
        /* @__PURE__ */ jsxs4("div", { style: { ...col2, gap: small ? 8 : 14, flex: 1, justifyContent: "center" }, children: [
          /* @__PURE__ */ jsx5("span", { style: { fontSize: small ? 28 : 32, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", color: b.muted }, children: v.metric }),
          /* @__PURE__ */ jsxs4("div", { style: { display: "flex", alignItems: "center", gap: 20, whiteSpace: "nowrap" }, children: [
            /* @__PURE__ */ jsx5("span", { style: { ...tight, fontSize: sb, color: b.muted }, children: v.before }),
            /* @__PURE__ */ jsx5(Arrow, { color: b.statInk, s: Math.round(sb * 0.9) })
          ] }),
          /* @__PURE__ */ jsx5("span", { style: { ...tight, fontSize: sa, lineHeight: 0.95, color: b.statInk, whiteSpace: "nowrap" }, children: v.after }),
          /* @__PURE__ */ jsxs4("div", { style: { ...col2, gap: 10, maxWidth: 760, marginTop: 16 }, children: [
            bar("Before", wb, false),
            bar("After", wa, true)
          ] }),
          v.period && /* @__PURE__ */ jsx5("span", { style: { fontSize: 28, color: b.muted }, children: v.period })
        ] }),
        v.quote && /* @__PURE__ */ jsxs4("div", { style: { borderLeft: `8px solid ${b.accent}`, paddingLeft: 30, ...col2, gap: 12 }, children: [
          /* @__PURE__ */ jsx5("span", { style: { fontSize: fit(v.quote, 70, small ? 34 : 40), lineHeight: 1.3, fontWeight: 500 }, children: v.quote }),
          v.name && /* @__PURE__ */ jsx5("span", { style: { fontSize: 28, color: b.muted }, children: v.name })
        ] }),
        v.cta && /* @__PURE__ */ jsxs4("span", { style: { display: "flex", alignItems: "center", gap: 12, fontSize: 32, fontWeight: 700 }, children: [
          v.cta.replace(/\s*→\s*$/, ""),
          /* @__PURE__ */ jsx5(Arrow, { color: b.statInk, s: 36 })
        ] })
      ] });
    }
  },
  {
    id: "CN-163",
    name: "ROI result",
    goal: "Offer",
    note: "inputs labelled as an example, the result follows from them, the saving backed by evidence",
    slots: [
      text("title", "Title", 50, "What slow quotes cost a 5-person studio", true),
      text("i1", "Input 1", 30, "Quotes a month", true),
      text("v1", "Value 1", 12, "[number]", true),
      text("i2", "Input 2", 30, "Hours per quote", true),
      text("v2", "Value 2", 12, "[number]", true),
      text("i3", "Input 3", 30, "Hourly cost"),
      text("v3", "Value 3", 12, "\u20AC [number]"),
      text("resultLabel", "Result label", 30, "Hours back each year", true),
      text("result", "Result", 10, "[number]", true),
      text("assumptions", "Assumptions", 120, "Example inputs. Assumes [your assumption]. Your numbers will differ.", true),
      text("cta", "Button", 24, "Run your numbers")
    ],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), ins = [1, 2, 3].map((n) => ({ i: v[`i${n}`], v: v[`v${n}`] })).filter((x) => x.i?.trim()).slice(0, tall ? 3 : 2);
      return /* @__PURE__ */ jsxs4("div", { style: { ...fill, padding: pad(h), gap: tall ? 34 : small ? 14 : 22 }, children: [
        head(v.title, b, tall ? 64 : 54),
        /* @__PURE__ */ jsxs4("div", { style: { flex: 1, minHeight: 0, borderRadius: 30, background: soft2(b, 6), border: `2px solid ${soft2(b, 16)}`, padding: small ? "22px 32px" : "34px 40px", ...col2, gap: small ? 12 : 18 }, children: [
          /* @__PURE__ */ jsx5("span", { style: { fontSize: 24, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: b.muted }, children: "Example inputs" }),
          ins.map((x, k) => /* @__PURE__ */ jsxs4("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24 }, children: [
            /* @__PURE__ */ jsx5("span", { style: { fontSize: 30 }, children: x.i }),
            /* @__PURE__ */ jsx5("span", { style: { width: 300, height: small ? 70 : 84, flex: "none", boxSizing: "border-box", borderRadius: 16, background: b.bg, border: `2px solid ${soft2(b, 28)}`, display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 24px", fontSize: 36, fontWeight: 700, fontVariantNumeric: "tabular-nums" }, children: x.v })
          ] }, k)),
          /* @__PURE__ */ jsx5("span", { style: { height: 3, background: soft2(b, 22), margin: `${small ? 4 : 10}px 0` } }),
          /* @__PURE__ */ jsxs4("div", { style: { flex: 1, ...col2, justifyContent: "center", gap: 4 }, children: [
            /* @__PURE__ */ jsx5("span", { style: { fontSize: 30, fontWeight: 600 }, children: v.resultLabel }),
            /* @__PURE__ */ jsx5("span", { style: { ...tight, fontSize: Math.min(tall ? 140 : small ? 96 : 120, Math.round(820 / (Math.max(v.result.length, 3) * 0.6))), color: b.statInk, whiteSpace: "nowrap" }, children: v.result })
          ] })
        ] }),
        /* @__PURE__ */ jsx5("span", { style: { fontSize: 24, color: b.muted, lineHeight: 1.35 }, children: v.assumptions }),
        v.cta && /* @__PURE__ */ jsx5("span", { style: button3(b), children: v.cta })
      ] });
    }
  },
  {
    id: "CN-164",
    name: "Webinar with speakers",
    goal: "Offer",
    note: "real date and time zone, speakers who agreed, free or paid stated",
    slots: [
      text("kind", "Chip", 20, "Live webinar"),
      text("title", "Title", 70, "Quotes that get signed: a live teardown", true),
      text("when", "Date and time", 40, "[date] \xB7 [time] [time zone]", true),
      text("where", "Where and price", 30, "Online \xB7 Free"),
      text("a1", "Agenda 1", 50, "Three real quotes, rewritten live"),
      text("a2", "Agenda 2", 50, "The one-page template, step by step"),
      text("a3", "Agenda 3", 50, "Your questions, answered"),
      text("s1", "Speaker 1", 30, "Alex Morgan", true),
      text("r1", "Role 1", 40, "Founder, Your Studio"),
      { key: "h1", label: "Speaker 1 photo", max: 0, value: "", image: true },
      text("s2", "Speaker 2", 30, "Jordan Lee"),
      text("r2", "Role 2", 40, "Sales lead, Your Studio"),
      { key: "h2", label: "Speaker 2 photo", max: 0, value: "", image: true },
      text("s3", "Speaker 3", 30, ""),
      text("r3", "Role 3", 40, ""),
      { key: "h3", label: "Speaker 3 photo", max: 0, value: "", image: true },
      text("cta", "Button", 24, "Save your seat")
    ],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), agenda = lines(v, ["a1", "a2", "a3"]).slice(0, tall ? 3 : 2);
      const sp = [1, 2, 3].map((n) => ({ s: v[`s${n}`], r: v[`r${n}`], img: v[`h${n}`] })).filter((x) => x.s?.trim()), av = tall ? 190 : small ? 112 : 136;
      return /* @__PURE__ */ jsxs4("div", { style: { ...fill, padding: pad(h), gap: tall ? 30 : small ? 12 : 18 }, children: [
        v.kind && /* @__PURE__ */ jsx5("span", { style: chip2(b), children: v.kind }),
        /* @__PURE__ */ jsx5("div", { style: { ...tight, fontSize: fillType(v.title, 936, h * (tall ? 0.2 : 0.15), tall ? 104 : 80), lineHeight: 1.06 }, children: v.title }),
        /* @__PURE__ */ jsxs4("div", { style: { display: "flex", alignItems: "center", gap: 18, fontSize: small ? 30 : 34, fontWeight: 700, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ jsxs4("svg", { width: "44", height: "44", viewBox: "0 0 24 24", fill: "none", stroke: b.statInk, strokeWidth: "2", strokeLinejoin: "round", style: { flex: "none" }, children: [
            /* @__PURE__ */ jsx5("rect", { x: "3", y: "5", width: "18", height: "16", rx: "3" }),
            /* @__PURE__ */ jsx5("path", { d: "M3 10h18M8 3v4M16 3v4", strokeLinecap: "round" })
          ] }),
          /* @__PURE__ */ jsx5("span", { children: v.when }),
          v.where && /* @__PURE__ */ jsxs4("span", { style: { color: b.muted, fontWeight: 600 }, children: [
            "\xB7 ",
            v.where
          ] })
        ] }),
        /* @__PURE__ */ jsx5("div", { style: { ...col2, gap: small ? 8 : 14, borderTop: `2px solid ${soft2(b, 14)}`, paddingTop: small ? 12 : 20 }, children: agenda.map((a, i) => /* @__PURE__ */ jsxs4("div", { style: { display: "flex", alignItems: "center", gap: 18, fontSize: small ? 28 : tall ? 36 : 32 }, children: [
          /* @__PURE__ */ jsx5("span", { style: { width: 14, height: 14, borderRadius: 4, background: b.accent, flex: "none" } }),
          a
        ] }, i)) }),
        /* @__PURE__ */ jsx5("div", { style: { flex: 1, minHeight: 0, display: "flex", alignItems: "center", gap: 40 }, children: sp.map((x, i) => /* @__PURE__ */ jsxs4("div", { style: { display: "flex", flexDirection: tall ? "column" : "row", alignItems: tall ? "flex-start" : "center", gap: tall ? 16 : 20, flex: 1, minWidth: 0 }, children: [
          /* @__PURE__ */ jsx5("span", { style: { width: av, height: av, flex: "none", borderRadius: "50%", overflow: "hidden", background: i ? soft2(b, 14) : b.accent, color: i ? b.ink : b.onAccent, boxShadow: `0 0 0 6px ${b.bg}, 0 0 0 9px ${i ? soft2(b, 30) : b.accent}`, display: "grid", placeItems: "center", fontSize: av * 0.36, fontWeight: 800 }, children: x.img ? /* @__PURE__ */ jsx5("img", { src: x.img, alt: "", style: { width: "100%", height: "100%", objectFit: "cover" } }) : initials(x.s) }),
          /* @__PURE__ */ jsxs4("div", { style: { ...col2, gap: 4, minWidth: 0 }, children: [
            /* @__PURE__ */ jsx5("span", { style: { fontSize: 30, fontWeight: 700 }, children: x.s }),
            x.r && /* @__PURE__ */ jsx5("span", { style: { fontSize: 26, color: b.muted, lineHeight: 1.2 }, children: x.r })
          ] })
        ] }, i)) }),
        v.cta && /* @__PURE__ */ jsx5("span", { style: button3(b), children: v.cta })
      ] });
    }
  },
  {
    id: "CN-165",
    name: "Report preview",
    goal: "Offer",
    note: "the report exists, page count right, findings sourced, the inside page is real content",
    slots: [
      text("title", "Title", 50, "New: the [year] report on quoting"),
      text("reportTitle", "Report title", 50, "How small studios price their work", true),
      text("insideHeading", "Inside page heading", 40, "Chapter 2: what clients compare"),
      text("pages", "Pages and format", 16, "[n] pages \xB7 PDF"),
      { key: "cover", label: "Cover image", max: 0, value: "", image: true },
      text("cta", "Button", 24, "Get the full report")
    ],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), top = v.title ? tall ? 210 : small ? 120 : 160 : 60, fanH = h - top - (tall ? 260 : small ? 150 : 200);
      const s = Math.min(fanH / 640, 0.9), pw = Math.round(400 * s), ph = Math.round(560 * s), fy = top + (fanH - ph) / 2;
      const page = (x, deg, z, body, extra) => /* @__PURE__ */ jsx5("div", { style: { position: "absolute", left: x, top: fy, width: pw, height: ph, zIndex: z, transform: `rotate(${deg}deg)`, borderRadius: 14, overflow: "hidden", boxShadow: "0 26px 60px rgba(0,0,0,.35)", background: "#fff", color: DARK2, fontFamily: SYSTEM, boxSizing: "border-box", ...extra }, children: body });
      const inside = (blur) => /* @__PURE__ */ jsxs4("div", { style: { padding: 34 * s, ...col2, gap: 18 * s, height: "100%", boxSizing: "border-box", filter: blur ? "blur(6px)" : "none" }, children: [
        /* @__PURE__ */ jsx5("span", { style: { fontSize: Math.max(24, 30 * s), fontWeight: 700, lineHeight: 1.15 }, children: blur ? "Chapter 3: what they pay" : v.insideHeading }),
        /* @__PURE__ */ jsx5("span", { style: { fontSize: Math.max(48, 76 * s), fontWeight: 800, lineHeight: 1, letterSpacing: "-.03em" }, children: "XX%" }),
        /* @__PURE__ */ jsx5("span", { style: { fontSize: 24, color: GREY2, lineHeight: 1.25 }, children: "of [who] compare [what] first" }),
        /* @__PURE__ */ jsxs4("svg", { viewBox: "0 0 200 110", style: { marginTop: "auto", width: "100%" }, children: [
          [70, 46, 92, 30].map((bh, i) => /* @__PURE__ */ jsx5("rect", { x: 10 + i * 48, y: 100 - bh, width: "34", height: bh, rx: "4", fill: i === 2 ? b.accent : "#d9dbe0", stroke: DARK2, strokeWidth: "2" }, i)),
          /* @__PURE__ */ jsx5("line", { x1: "0", x2: "200", y1: "100", y2: "100", stroke: DARK2, strokeWidth: "2" })
        ] }),
        /* @__PURE__ */ jsx5("span", { style: { fontSize: 24, color: GREY2, alignSelf: "flex-end" }, children: blur ? 19 : 12 })
      ] });
      const cx = 540, x1 = cx - pw - 40 * s, x2 = cx - 60 * s, x3 = cx + 160 * s;
      return /* @__PURE__ */ jsxs4("div", { style: fill, children: [
        v.title && head(v.title, b, tall ? 64 : 54, { position: "absolute", left: M2, right: M2, top: tall ? 76 : small ? 36 : 52 }),
        page(x3, 7, 1, inside(true)),
        page(x2, 0, 2, inside(false)),
        page(x1, -6, 3, v.cover ? /* @__PURE__ */ jsx5("img", { src: v.cover, alt: "", style: { width: "100%", height: "100%", objectFit: "cover" } }) : /* @__PURE__ */ jsxs4("div", { style: { height: "100%", boxSizing: "border-box", background: b.accent, color: b.onAccent, padding: 36 * s, ...col2, justifyContent: "space-between", position: "relative", overflow: "hidden" }, children: [
          /* @__PURE__ */ jsx5("svg", { width: pw, height: pw, style: { position: "absolute", right: -pw * 0.35, top: -pw * 0.2, opacity: 0.18 }, children: [0.2, 0.32, 0.44].map((r) => /* @__PURE__ */ jsx5("circle", { cx: pw / 2, cy: pw / 2, r: pw * r, fill: "none", stroke: b.onAccent, strokeWidth: "10" }, r)) }),
          /* @__PURE__ */ jsx5("span", { style: { fontSize: 24, fontWeight: 800, letterSpacing: ".12em", textTransform: "uppercase" }, children: "Report" }),
          /* @__PURE__ */ jsx5("span", { style: { ...tight, fontSize: Math.max(30, fit(v.reportTitle, 24, 46 * s / 0.85)), lineHeight: 1.08 }, children: v.reportTitle }),
          /* @__PURE__ */ jsx5("span", { style: { fontSize: 24, fontWeight: 700 }, children: b.name })
        ] })),
        /* @__PURE__ */ jsx5("span", { style: { position: "absolute", zIndex: 4, left: (x2 + x3) / 2 + pw - 56, top: fy + ph / 2 - 56, width: 112, height: 112, borderRadius: "50%", background: b.ink, display: "grid", placeItems: "center", boxShadow: `0 0 0 8px ${b.bg}` }, children: /* @__PURE__ */ jsxs4("svg", { width: "52", height: "52", viewBox: "0 0 24 24", fill: "none", stroke: b.bg, strokeWidth: "2.4", strokeLinejoin: "round", children: [
          /* @__PURE__ */ jsx5("rect", { x: "5", y: "10.5", width: "14", height: "10", rx: "2" }),
          /* @__PURE__ */ jsx5("path", { d: "M8 10.5V7.5a4 4 0 0 1 8 0v3", strokeLinecap: "round" })
        ] }) }),
        /* @__PURE__ */ jsxs4("div", { style: { position: "absolute", left: M2, right: M2, bottom: tall ? 70 : small ? 34 : 48, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 30 }, children: [
          v.pages && /* @__PURE__ */ jsx5("span", { style: { fontSize: 30, fontWeight: 600, color: b.muted }, children: v.pages }),
          v.cta && /* @__PURE__ */ jsx5("span", { style: { ...button3(b), alignSelf: "center" }, children: v.cta })
        ] })
      ] });
    }
  },
  {
    id: "CN-166",
    name: "Audit score",
    goal: "Offer",
    note: "the score labelled as a sample; the audit really is free and checks what is listed",
    slots: [
      text("label", "Chip", 16, "Free audit"),
      text("title", "Title", 60, "How does your site score on speed, clarity and trust?", true),
      text("score", "Sample score (0-100)", 3, "[n]", true),
      text("sample", "Sample label", 24, "Sample result", true),
      text("c1", "Check 1", 40, "Loads in under [n] s", true),
      text("st1", "Status 1: good, ok or bad", 4, "good"),
      text("c2", "Check 2", 40, "Price visible"),
      text("st2", "Status 2", 4, "ok"),
      text("c3", "Check 3", 40, "Reviews shown"),
      text("st3", "Status 3", 4, "bad"),
      text("cta", "Button", 24, "Get your free audit")
    ],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), sc = num(v.score), f = Number.isFinite(sc) ? clamp2(sc, 0, 100) / 100 : 0.68;
      const R = tall ? 300 : small ? 190 : 230, SW = tall ? 44 : 36, gw = 2 * R + SW, gh = R + SW / 2;
      const arc = (t) => {
        const a = Math.PI * (1 - t);
        return `${R + SW / 2 + R * Math.cos(a)} ${R + SW / 2 - R * Math.sin(a)}`;
      };
      const checks = [1, 2, 3].map((n) => ({ c: v[`c${n}`], st: (v[`st${n}`] || "ok").trim().toLowerCase() })).filter((x) => x.c?.trim());
      const status = (st) => {
        const good = st === "good", bad = st === "bad";
        return /* @__PURE__ */ jsxs4("span", { style: { display: "flex", alignItems: "center", gap: 10, width: 150, flex: "none" }, children: [
          /* @__PURE__ */ jsxs4("svg", { width: "32", height: "32", viewBox: "0 0 32 32", children: [
            /* @__PURE__ */ jsx5("circle", { cx: "16", cy: "16", r: "13", fill: good ? b.accent : "none", stroke: b.ink, strokeWidth: "3" }),
            st === "ok" && /* @__PURE__ */ jsx5("path", { d: "M16 3a13 13 0 0 1 0 26z", fill: b.ink })
          ] }),
          /* @__PURE__ */ jsx5("span", { style: { fontSize: 26, fontWeight: 800, letterSpacing: ".04em" }, children: good ? "Good" : bad ? "Fix" : "OK" })
        ] });
      };
      return /* @__PURE__ */ jsxs4("div", { style: { ...fill, padding: pad(h), gap: tall ? 28 : small ? 10 : 16 }, children: [
        v.label && /* @__PURE__ */ jsx5("span", { style: chip2(b), children: v.label }),
        head(v.title, b, tall ? 66 : small ? 50 : 56),
        /* @__PURE__ */ jsxs4("div", { style: { flex: 1, minHeight: 0, ...col2, alignItems: "center", justifyContent: "center" }, children: [
          /* @__PURE__ */ jsxs4("div", { style: { position: "relative", width: gw, height: gh }, children: [
            /* @__PURE__ */ jsxs4("svg", { width: gw, height: gh, style: { position: "absolute", inset: 0, overflow: "visible" }, children: [
              /* @__PURE__ */ jsx5("path", { d: `M${arc(0)} A${R} ${R} 0 0 1 ${arc(1)}`, fill: "none", stroke: soft2(b, 14), strokeWidth: SW, strokeLinecap: "round" }),
              /* @__PURE__ */ jsx5("path", { d: `M${arc(0)} A${R} ${R} 0 0 1 ${arc(f)}`, fill: "none", stroke: b.accent, strokeWidth: SW, strokeLinecap: "round" })
            ] }),
            /* @__PURE__ */ jsx5("div", { style: { position: "absolute", left: 0, right: 0, bottom: 0, ...col2, alignItems: "center" }, children: /* @__PURE__ */ jsxs4("div", { style: { display: "flex", alignItems: "baseline", gap: 6 }, children: [
              /* @__PURE__ */ jsx5("span", { style: { ...tight, fontSize: Math.min(tall ? 150 : 110, Math.round(R * 1.3 / (Math.max(v.score.length, 2) * 0.6))), lineHeight: 0.9 }, children: v.score }),
              /* @__PURE__ */ jsx5("span", { style: { fontSize: 36, color: b.muted, fontWeight: 600 }, children: "/100" })
            ] }) })
          ] }),
          /* @__PURE__ */ jsx5("span", { style: { fontSize: 24, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: b.muted, marginTop: 18 }, children: v.sample })
        ] }),
        /* @__PURE__ */ jsx5("div", { style: { ...col2, gap: small ? 8 : 14 }, children: checks.map((x, i) => /* @__PURE__ */ jsxs4("div", { style: { display: "flex", alignItems: "center", gap: 18, paddingTop: small ? 8 : 12, borderTop: `2px solid ${soft2(b, 12)}` }, children: [
          status(x.st),
          /* @__PURE__ */ jsx5("span", { style: { fontSize: small ? 30 : 34 }, children: x.c })
        ] }, i)) }),
        v.cta && /* @__PURE__ */ jsx5("span", { style: { ...button3(b), marginTop: small ? 4 : 10 }, children: v.cta })
      ] });
    }
  },
  {
    id: "CN-167",
    name: "Pick a time",
    goal: "Offer",
    note: "slots from your real availability; never invent taken slots",
    slots: [
      text("title", "Title", 50, "See it on your own quotes", true),
      text("sub", "Line under", 60, "A [n]-minute demo with a person, not a deck"),
      text("days", "Days, split by ;", 40, "Mon;Tue;Wed;Thu;Fri", true),
      text("day", "Active day (1 = first)", 1, "2"),
      text("slots", "Times, split by ;", 80, "09:30;10:00;11:30;14:00;15:30;16:00;17:00;17:30", true),
      text("selected", "Selected time", 5, "11:30"),
      text("taken", "Taken times, split by ;", 40, "10:00;15:30"),
      text("duration", "Detail line", 50, "[n] min \xB7 video call \xB7 no slides"),
      text("cta", "Button", 24, "Book this slot")
    ],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), days = list(v.days).slice(0, 7), on = clamp2(parseInt(v.day) || 1, 1, days.length) - 1;
      const taken = new Set(list(v.taken)), slots = list(v.slots).slice(0, tall ? 8 : 6);
      return /* @__PURE__ */ jsxs4("div", { style: { ...fill, padding: pad(h), gap: tall ? 30 : small ? 12 : 18 }, children: [
        head(v.title, b, tall ? 72 : 60),
        v.sub && /* @__PURE__ */ jsx5("span", { style: { fontSize: small ? 28 : 32, color: b.muted, marginTop: -4 }, children: v.sub }),
        /* @__PURE__ */ jsxs4("div", { style: { flex: 1, minHeight: 0, borderRadius: 30, background: soft2(b, 6), border: `2px solid ${soft2(b, 14)}`, padding: small ? 20 : 28, ...col2, gap: small ? 14 : 22 }, children: [
          /* @__PURE__ */ jsx5("div", { style: { display: "flex", gap: 12 }, children: days.map((d, i) => /* @__PURE__ */ jsx5("span", { style: { flex: 1, textAlign: "center", padding: small ? "14px 0" : "22px 0", borderRadius: 18, fontSize: 30, fontWeight: 700, background: i === on ? b.accent : b.bg, color: i === on ? b.onAccent : b.ink, border: i === on ? "none" : `2px solid ${soft2(b, 18)}` }, children: d }, i)) }),
          /* @__PURE__ */ jsx5("div", { style: { flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gridAutoRows: "1fr", gap: small ? 10 : 14 }, children: slots.map((t, i) => {
            const sel = t === v.selected, off = taken.has(t);
            return /* @__PURE__ */ jsxs4("span", { style: { display: "flex", alignItems: "center", justifyContent: "center", gap: 12, borderRadius: 16, fontSize: 32, fontWeight: 700, fontVariantNumeric: "tabular-nums", background: sel ? b.accent : off ? "transparent" : b.bg, color: sel ? b.onAccent : off ? b.muted : b.ink, border: sel ? "none" : off ? `2px dashed ${soft2(b, 22)}` : `2px solid ${soft2(b, 22)}`, textDecoration: off ? "line-through" : "none" }, children: [
              sel && /* @__PURE__ */ jsx5(Tick, { color: b.onAccent, s: 30 }),
              t
            ] }, i);
          }) })
        ] }),
        /* @__PURE__ */ jsxs4("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24 }, children: [
          v.duration && /* @__PURE__ */ jsxs4("span", { style: { display: "flex", alignItems: "center", gap: 12, fontSize: 28, color: b.muted }, children: [
            /* @__PURE__ */ jsxs4("svg", { width: "30", height: "30", viewBox: "0 0 24 24", fill: "none", stroke: b.muted, strokeWidth: "2.2", strokeLinecap: "round", children: [
              /* @__PURE__ */ jsx5("circle", { cx: "12", cy: "12", r: "9" }),
              /* @__PURE__ */ jsx5("path", { d: "M12 7v5l3 2" })
            ] }),
            v.duration
          ] }),
          v.cta && /* @__PURE__ */ jsx5("span", { style: { ...button3(b), alignSelf: "center", flex: "none" }, children: v.cta })
        ] })
      ] });
    }
  },
  {
    id: "CN-168",
    name: "Partnership announcement",
    goal: "Offer",
    note: "a signed partnership, both logos with permission, wording both sides approved",
    slots: [
      text("kicker", "Chip", 20, "New partnership"),
      { key: "logoA", label: "Your logo", max: 0, value: "", image: true },
      text("nameA", "Your name", 24, "Your brand", true),
      { key: "logoB", label: "Partner logo", max: 0, value: "", image: true },
      text("nameB", "Partner name", 24, "Partner name", true),
      text("headline", "Headline", 60, "Your quotes now sync with your accounting", true),
      text("b1", "Point 1", 60, "Signed quotes become invoices by themselves", true),
      text("b2", "Point 2", 60, "One client list in both tools"),
      text("b3", "Point 3", 60, "Set up in a few minutes"),
      text("cta", "Link line", 30, "How to connect them")
    ],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), pts = lines(v, ["b1", "b2", "b3"]).slice(0, tall ? 3 : 2), BW = small ? 330 : 380, BH = tall ? 300 : small ? 170 : 220;
      const logo = (src, name, mine) => /* @__PURE__ */ jsx5("div", { style: { width: BW, height: BH, flex: "none", boxSizing: "border-box", borderRadius: 28, background: mine ? b.bg : soft2(b, 6), border: `3px solid ${mine ? b.ink : soft2(b, 22)}`, ...col2, alignItems: "center", justifyContent: "center", gap: small ? 8 : 14, padding: 20 }, children: src ? /* @__PURE__ */ jsx5("img", { src, alt: "", style: { maxWidth: "100%", maxHeight: "100%", objectFit: "contain" } }) : /* @__PURE__ */ jsxs4(Fragment2, { children: [
        /* @__PURE__ */ jsx5("span", { style: { width: tall ? 120 : small ? 64 : 88, height: tall ? 120 : small ? 64 : 88, borderRadius: mine ? "50%" : 22, background: mine ? b.accent : b.ink, color: mine ? b.onAccent : b.bg, display: "grid", placeItems: "center", fontSize: tall ? 48 : small ? 28 : 36, fontWeight: 800 }, children: initials(name) }),
        /* @__PURE__ */ jsx5("span", { style: { fontSize: fit(name, 12, tall ? 46 : small ? 32 : 40), fontWeight: 800, textAlign: "center", lineHeight: 1.1 }, children: name })
      ] }) });
      return /* @__PURE__ */ jsxs4("div", { style: { ...fill, padding: pad(h), gap: tall ? 34 : small ? 14 : 22 }, children: [
        v.kicker && /* @__PURE__ */ jsx5("span", { style: chip2(b), children: v.kicker }),
        /* @__PURE__ */ jsxs4("div", { style: { flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: small ? 26 : 40 }, children: [
          logo(v.logoA, v.nameA, true),
          /* @__PURE__ */ jsx5("span", { style: { fontSize: tall ? 120 : 96, fontWeight: 300, color: b.statInk, lineHeight: 1 }, children: "\xD7" }),
          logo(v.logoB, v.nameB, false)
        ] }),
        /* @__PURE__ */ jsx5("div", { style: { ...tight, fontSize: fillType(v.headline, 936, h * (tall ? 0.2 : 0.15), tall ? 96 : 76), lineHeight: 1.06 }, children: v.headline }),
        /* @__PURE__ */ jsx5("div", { style: { ...col2, gap: small ? 8 : 14 }, children: pts.map((p, i) => /* @__PURE__ */ jsxs4("div", { style: { display: "flex", gap: 16, alignItems: "center", fontSize: small ? 30 : tall ? 36 : 32 }, children: [
          /* @__PURE__ */ jsx5(Tick, { color: b.statInk, s: 36 }),
          p
        ] }, i)) }),
        v.cta && /* @__PURE__ */ jsxs4("span", { style: { display: "flex", alignItems: "center", gap: 12, fontSize: 32, fontWeight: 700, marginTop: 6 }, children: [
          v.cta.replace(/\s*→\s*$/, ""),
          /* @__PURE__ */ jsx5(Arrow, { color: b.statInk, s: 36 })
        ] })
      ] });
    }
  }
];

// src/concepts-200.tsx
import { Fragment as Fragment3, jsx as jsx6, jsxs as jsxs5 } from "react/jsx-runtime";
var W3 = 1080;
var M3 = 72;
var MARKER = "'Permanent Marker', Kalam, cursive";
var KRAFT = "#d6b585";
var KRAFT_DARK = "#b58d5a";
var CARD_INK = "#1d1a16";
var pic2 = (key, label) => ({ key, label, max: 0, value: "", image: true });
var PhotoChip = ({ b, label, style }) => /* @__PURE__ */ jsxs5("span", { style: { display: "flex", alignItems: "center", gap: 12, background: b.bg, color: b.ink, border: `2px dashed ${b.muted}`, borderRadius: 999, padding: "8px 22px", fontSize: 24, fontWeight: 600, fontFamily: SYSTEM, whiteSpace: "nowrap", ...style }, children: [
  /* @__PURE__ */ jsxs5("svg", { width: "28", height: "28", viewBox: "0 0 24 24", fill: "none", stroke: b.ink, strokeWidth: "2", strokeLinejoin: "round", children: [
    /* @__PURE__ */ jsx6("path", { d: "M3 8h4l2-3h6l2 3h4v12H3z" }),
    /* @__PURE__ */ jsx6("circle", { cx: "12", cy: "13.5", r: "3.6" })
  ] }),
  label
] });
var LAST_CONCEPTS = [
  {
    id: "CN-169",
    name: "Unboxing",
    goal: "Product",
    note: "your own box and everything that really ships in it",
    slots: [
      text("sticker", "Chip", 20, "Just arrived"),
      text("headline", "Headline", 60, "It arrived. Here\u2019s what\u2019s inside.", true),
      text("i1", "In the box 1", 28, "The bottle, 750 ml", true),
      text("i2", "In the box 2", 28, "A spare leak-proof lid", true),
      text("i3", "In the box 3", 28, "A cleaning brush"),
      text("i4", "In the box 4", 28, "A handwritten thank-you card"),
      text("note", "Line under", 60, "Free returns for [n] days"),
      pic2("photo", "Unboxing photo")
    ],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), items = lines(v, ["i1", "i2", "i3", "i4"]), side = !tall;
      const box3 = v.photo ? /* @__PURE__ */ jsx6(Pic, { src: v.photo, b, label: "", style: { flex: 1, minHeight: 0, minWidth: 0, borderRadius: 28 } }) : /* @__PURE__ */ jsxs5("div", { style: { flex: 1, minHeight: 0, minWidth: 0, position: "relative", ...col2, alignItems: "center", justifyContent: "flex-end" }, children: [
        /* @__PURE__ */ jsx6("svg", { viewBox: "0 0 400 380", style: { flex: 1, minHeight: 0, width: "100%" }, children: /* @__PURE__ */ jsxs5("g", { stroke: b.ink, strokeWidth: "4", strokeLinejoin: "round", children: [
          [0, 1, 2].map((i) => /* @__PURE__ */ jsx6("path", { d: `M${200 + (i - 1) * 70} 40 v-22 M${200 + (i - 1) * 90} 64 l${(i - 1) * 16} -16`, stroke: b.statInk, strokeWidth: "6", strokeLinecap: "round" }, i)),
          /* @__PURE__ */ jsx6("path", { d: "M80 200 L120 150 H280 L320 200 Z", fill: KRAFT_DARK }),
          /* @__PURE__ */ jsx6("g", { transform: "translate(70 -10) scale(1.1)", children: OBJECTS[0](b.bg, b.accent) }),
          /* @__PURE__ */ jsx6("path", { d: "M84 200 l30 -26 l26 20 l30 -28 l30 26 l30 -26 l30 28 l24 -20 l22 26 Z", fill: soft2(b, 16) }),
          /* @__PURE__ */ jsx6("path", { d: "M80 200 L20 250 L70 262 L120 210 Z", fill: KRAFT }),
          /* @__PURE__ */ jsx6("path", { d: "M320 200 L380 250 L330 262 L280 210 Z", fill: KRAFT }),
          /* @__PURE__ */ jsx6("rect", { x: "80", y: "200", width: "240", height: "160", fill: KRAFT }),
          /* @__PURE__ */ jsx6("rect", { x: "176", y: "200", width: "48", height: "160", fill: b.accent }),
          /* @__PURE__ */ jsx6("path", { d: "M100 330 h44 M100 342 h28", stroke: CARD_INK, strokeWidth: "5", strokeLinecap: "round" })
        ] }) }),
        /* @__PURE__ */ jsx6(PhotoChip, { b, label: "Your unboxing photo", style: { marginTop: 12 } })
      ] });
      const inBox = /* @__PURE__ */ jsxs5("div", { style: { ...col2, flex: side ? "0 0 380px" : "none", justifyContent: "center", gap: small ? 10 : 16 }, children: [
        /* @__PURE__ */ jsx6("span", { style: caps(b), children: "In the box" }),
        /* @__PURE__ */ jsx6("div", { style: { ...col2, display: tall ? "grid" : "flex", gridTemplateColumns: "1fr 1fr", columnGap: 30 }, children: items.map((t, i) => /* @__PURE__ */ jsxs5("div", { style: { display: "flex", alignItems: "center", gap: 16, padding: small ? "12px 0" : "16px 0", borderTop: `2px solid ${soft2(b, 14)}`, fontSize: small ? 30 : 34, fontWeight: 600, lineHeight: 1.2 }, children: [
          /* @__PURE__ */ jsx6(Tick, { color: b.statInk, s: 34 }),
          t
        ] }, i)) })
      ] });
      return /* @__PURE__ */ jsxs5("div", { style: { ...fill, padding: pad(h), gap: tall ? 30 : small ? 14 : 20 }, children: [
        v.sticker && /* @__PURE__ */ jsx6("span", { style: { ...chip2(b), transform: "rotate(-3deg)" }, children: v.sticker }),
        head(v.headline, b, tall ? 96 : small ? 72 : 84),
        /* @__PURE__ */ jsxs5("div", { style: { flex: 1, minHeight: 0, display: "flex", flexDirection: side ? "row" : "column", gap: side ? 40 : 28 }, children: [
          box3,
          inBox
        ] }),
        v.note && /* @__PURE__ */ jsx6("span", { style: { fontSize: small ? 28 : 32, color: b.muted }, children: v.note })
      ] });
    }
  },
  {
    id: "CN-170",
    name: "Flat lay",
    goal: "Product",
    note: "items you really use or sell; prices current",
    slots: [
      text("title", "Title", 50, "What\u2019s on my desk this month", true),
      text("i1", "Item 1", 22, "Dot-grid notebook", true),
      text("p1", "Detail 1", 14, "\u20AC [price]"),
      text("i2", "Item 2", 22, "Stoneware mug", true),
      text("p2", "Detail 2", 14, "\u20AC [price]"),
      text("i3", "Item 3", 22, "Phone stand", true),
      text("p3", "Detail 3", 14, "\u20AC [price]"),
      text("i4", "Item 4", 22, "Fineliner pen"),
      text("p4", "Detail 4", 14, "\u20AC [price]"),
      text("i5", "Item 5", 22, "Desk plant"),
      text("p5", "Detail 5", 14, "free cutting"),
      pic2("photo", "Flat lay photo, from above")
    ],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), items = [1, 2, 3, 4, 5].map((n) => ({ n: v[`i${n}`], p: v[`p${n}`] })).filter((x) => x.n?.trim());
      const rows = Math.ceil(items.length / 2), legendH = rows * (small ? 58 : 66), top = tall ? 210 : small ? 130 : 160;
      const pw = W3 - 2 * M3, ph = h - top - legendH - (tall ? 150 : small ? 80 : 110), s = Math.min(ph / 560, 1.25);
      const st = { stroke: b.ink, strokeWidth: 4, strokeLinejoin: "round" };
      const draw = [
        () => /* @__PURE__ */ jsxs5("g", { ...st, children: [
          /* @__PURE__ */ jsx6("rect", { x: "-75", y: "-95", width: "150", height: "190", rx: "10", fill: b.bg }),
          /* @__PURE__ */ jsx6("rect", { x: "-75", y: "-95", width: "26", height: "190", fill: b.accent }),
          /* @__PURE__ */ jsx6("path", { d: "M52 -95 v190", strokeWidth: "6" })
        ] }),
        () => /* @__PURE__ */ jsxs5("g", { ...st, children: [
          /* @__PURE__ */ jsx6("rect", { x: "40", y: "-16", width: "40", height: "32", rx: "14", fill: b.bg }),
          /* @__PURE__ */ jsx6("circle", { r: "58", fill: b.bg }),
          /* @__PURE__ */ jsx6("circle", { r: "42", fill: soft2(b, 45) })
        ] }),
        () => /* @__PURE__ */ jsxs5("g", { ...st, children: [
          /* @__PURE__ */ jsx6("rect", { x: "-50", y: "-98", width: "100", height: "196", rx: "18", fill: b.ink }),
          /* @__PURE__ */ jsx6("rect", { x: "-40", y: "-84", width: "80", height: "168", rx: "10", fill: b.accent }),
          /* @__PURE__ */ jsx6("circle", { cy: "-74", r: "4", fill: b.ink })
        ] }),
        () => /* @__PURE__ */ jsxs5("g", { ...st, children: [
          /* @__PURE__ */ jsx6("rect", { x: "-10", y: "-110", width: "20", height: "220", rx: "10", fill: b.bg }),
          /* @__PURE__ */ jsx6("rect", { x: "-10", y: "-110", width: "20", height: "70", rx: "10", fill: b.accent }),
          /* @__PURE__ */ jsx6("path", { d: "M-10 100 L0 124 L10 100", fill: b.ink })
        ] }),
        () => /* @__PURE__ */ jsxs5("g", { ...st, children: [
          [0, 1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsx6("ellipse", { cx: "0", cy: "-52", rx: "22", ry: "52", fill: b.accent, transform: `rotate(${i * 60})` }, i)),
          /* @__PURE__ */ jsx6("circle", { r: "34", fill: soft2(b, 25) })
        ] })
      ];
      const at = [[0.22, 0.42, -6], [0.56, 0.24, 0], [0.84, 0.56, 10], [0.52, 0.72, -62], [0.1, 0.86, 0]];
      return /* @__PURE__ */ jsxs5("div", { style: { ...fill, padding: pad(h), gap: tall ? 30 : small ? 14 : 22 }, children: [
        head(v.title, b, tall ? 76 : small ? 58 : 64),
        /* @__PURE__ */ jsxs5("div", { style: { flex: 1, minHeight: 0, position: "relative", borderRadius: 30, overflow: "hidden", background: `repeating-linear-gradient(90deg, ${soft2(b, 9)} 0 3px, ${soft2(b, 7)} 3px 46px)` }, children: [
          v.photo ? /* @__PURE__ */ jsx6("img", { src: v.photo, alt: "", style: { width: "100%", height: "100%", objectFit: "cover", display: "block" } }) : /* @__PURE__ */ jsxs5("svg", { width: pw, height: ph, viewBox: `0 0 ${pw} ${ph}`, style: { position: "absolute", inset: 0, width: "100%", height: "100%" }, children: [
            items.map((_, i) => {
              const [fx, fy, r] = at[i];
              return /* @__PURE__ */ jsxs5("g", { transform: `translate(${fx * pw} ${fy * ph}) rotate(${r}) scale(${s})`, children: [
                /* @__PURE__ */ jsx6("g", { transform: "translate(6 8)", opacity: ".18", children: draw[i](i) }),
                draw[i](i)
              ] }, i);
            }),
            items.map((_, i) => {
              const [fx, fy] = at[i];
              return /* @__PURE__ */ jsxs5("g", { transform: `translate(${fx * pw + 70 * s} ${fy * ph - 80 * s})`, children: [
                /* @__PURE__ */ jsx6("circle", { r: "26", fill: b.ink }),
                /* @__PURE__ */ jsx6("text", { y: "10", textAnchor: "middle", fontSize: "28", fontWeight: "800", fill: b.bg, fontFamily: SYSTEM, children: i + 1 })
              ] }, `d${i}`);
            })
          ] }),
          !v.photo && /* @__PURE__ */ jsx6(PhotoChip, { b, label: "Your flat lay photo", style: { position: "absolute", right: 20, bottom: 20 } })
        ] }),
        /* @__PURE__ */ jsx6("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 36 }, children: items.map((x, i) => /* @__PURE__ */ jsxs5("div", { style: { display: "flex", alignItems: "center", gap: 14, height: small ? 58 : 66, borderTop: `2px solid ${soft2(b, 14)}` }, children: [
          /* @__PURE__ */ jsx6("span", { style: { width: 40, height: 40, flex: "none", borderRadius: "50%", background: b.ink, color: b.bg, display: "grid", placeItems: "center", fontSize: 24, fontWeight: 800 }, children: i + 1 }),
          /* @__PURE__ */ jsx6("span", { style: { flex: 1, fontSize: small ? 28 : 30, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: x.n }),
          x.p && /* @__PURE__ */ jsx6("span", { style: { fontSize: 26, color: b.muted, whiteSpace: "nowrap" }, children: x.p })
        ] }, i)) })
      ] });
    }
  },
  {
    id: "CN-171",
    name: "Sign on a stick",
    goal: "Attention",
    note: "one claim you can prove; a photo of a real person holding it beats the drawing",
    slots: [text("sign", "Sign, *marked words*", 70, "We reply to every enquiry *within 2 hours*.", true), text("line", "Line under", 60, "Even on Fridays. Try us."), pic2("photo", "Photo behind")],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), sw = 880, sh = Math.round(h * (tall ? 0.5 : 0.56)), sy = Math.round(h * (tall ? 0.12 : 0.07)), sx = (W3 - sw) / 2;
      const words = v.sign.split(/\*(.+?)\*/).map((p, i) => i % 2 ? /* @__PURE__ */ jsx6("span", { style: { backgroundImage: `linear-gradient(${b.accent}, ${b.accent})`, backgroundRepeat: "no-repeat", backgroundSize: "100% .42em", backgroundPosition: "0 88%", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }, children: p }, i) : /* @__PURE__ */ jsx6("span", { children: p }, i));
      return /* @__PURE__ */ jsxs5("div", { style: fill, children: [
        v.photo ? /* @__PURE__ */ jsxs5(Fragment3, { children: [
          /* @__PURE__ */ jsx6("img", { src: v.photo, alt: "", style: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" } }),
          /* @__PURE__ */ jsx6("div", { style: { position: "absolute", inset: 0, background: "rgba(0,0,0,.35)" } })
        ] }) : /* @__PURE__ */ jsx6("div", { style: { position: "absolute", left: 0, right: 0, top: small ? -270 : 0, bottom: small ? -670 : 0, background: `radial-gradient(ellipse at 50% 30%, ${soft2(b, 12)}, ${b.bg} 70%)` } }),
        /* @__PURE__ */ jsx6("div", { style: { position: "absolute", left: 640, top: sy + sh - 30, width: 56, bottom: small ? -670 : 0, background: `linear-gradient(90deg, #8a5d33, #b07c48 45%, #8a5d33)`, boxShadow: "0 0 0 4px rgba(0,0,0,.25)" } }),
        /* @__PURE__ */ jsx6("div", { style: { position: "absolute", left: sx, top: sy, width: sw, height: sh, transform: "rotate(-2.5deg)", background: KRAFT, boxShadow: "0 30px 70px rgba(0,0,0,.35), inset 0 0 0 10px rgba(0,0,0,.04)", clipPath: "polygon(0 1%, 22% 0, 51% 1.5%, 79% 0, 100% 1%, 99.4% 34%, 100% 71%, 99.2% 100%, 63% 98.8%, 31% 100%, 0 99%, .6% 62%)", display: "grid", placeItems: "center", padding: "50px 60px", boxSizing: "border-box" }, children: /* @__PURE__ */ jsx6("div", { style: { fontFamily: MARKER, color: CARD_INK, fontSize: fillType(v.sign, sw - 120, sh - 100, 124, 1.2), lineHeight: 1.2, textAlign: "center" }, children: words }) }),
        v.line && /* @__PURE__ */ jsx6("div", { style: { position: "absolute", left: M3, width: 520, bottom: tall ? 90 : small ? 40 : 60, fontSize: small ? 36 : 40, fontWeight: 700, lineHeight: 1.2, color: v.photo ? "#fff" : b.ink }, children: v.line })
      ] });
    }
  },
  {
    id: "CN-172",
    name: "Word behind the product",
    goal: "Product",
    note: "a cut-out photo of the real product (transparent PNG)",
    slots: [text("word", "Big word", 10, "QUIET", true), text("headline", "Headline", 60, "The desk fan you forget is on.", true), text("cta", "Button", 20, "Shop the fan"), pic2("photo", "Cut-out product photo")],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), word = v.word.trim(), fs = Math.round(Math.min(h * 0.34, 980 / (Math.max(word.length, 3) * 0.64)));
      const wy = Math.round(h * (tall ? 0.14 : 0.06)), foot2 = tall ? 230 : small ? 180 : 180, py = wy + fs * 0.42;
      return /* @__PURE__ */ jsxs5("div", { style: fill, children: [
        /* @__PURE__ */ jsx6("div", { style: { ...tight, position: "absolute", left: 0, right: 0, top: wy, textAlign: "center", fontSize: fs, lineHeight: 0.9, letterSpacing: "-.04em", textTransform: "uppercase", whiteSpace: "nowrap" }, children: word }),
        /* @__PURE__ */ jsx6("div", { style: { position: "absolute", left: 140, right: 140, top: py, bottom: foot2, display: "flex", justifyContent: "center" }, children: v.photo ? /* @__PURE__ */ jsx6("img", { src: v.photo, alt: "", style: { width: "100%", height: "100%", objectFit: "contain", filter: "drop-shadow(0 30px 40px rgba(0,0,0,.35))" } }) : /* @__PURE__ */ jsx6(Stage, { b, label: "Your cut-out product", place: "flex-start" }) }),
        /* @__PURE__ */ jsxs5("div", { style: { position: "absolute", left: M3, right: M3, bottom: tall ? 80 : small ? 40 : 54, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 30 }, children: [
          /* @__PURE__ */ jsx6("span", { style: { ...tight, fontSize: fit(v.headline, 26, tall ? 66 : 54), lineHeight: 1.1 }, children: v.headline }),
          v.cta && /* @__PURE__ */ jsx6("span", { style: { ...button3(b), alignSelf: "center", flex: "none" }, children: v.cta })
        ] })
      ] });
    }
  },
  {
    id: "CN-173",
    name: "How-to card",
    goal: "Teach",
    note: "steps you have tested; time and level honest",
    slots: [
      text("title", "Title", 60, "How to write a quote in 20 minutes", true),
      text("time", "Time", 12, "20 min"),
      text("level", "Level", 12, "Easy"),
      text("need", "You need, split by ;", 90, "Your last quote;Your price list;The client\u2019s brief;A timer"),
      text("s1", "Step 1", 60, "Write the price on the first line", true),
      text("s2", "Step 2", 60, "List the scope in five lines or fewer", true),
      text("s3", "Step 3", 60, "Add one end date, in bold", true),
      text("s4", "Step 4", 60, "Close with one yes-or-no question"),
      text("s5", "Step 5", 60, ""),
      pic2("photo", "Result photo")
    ],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), need = list(v.need).slice(0, 5), steps = lines(v, ["s1", "s2", "s3", "s4", "s5"]).slice(0, tall ? 5 : 4);
      const ic = (d) => /* @__PURE__ */ jsx6("svg", { width: "34", height: "34", viewBox: "0 0 24 24", fill: "none", stroke: b.ink, strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", style: { flex: "none" }, children: /* @__PURE__ */ jsx6("path", { d }) });
      const meta = [[v.time, "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2"], [v.level, "M5 20v-5M12 20V10M19 20V4"], [need.length ? `${need.length} things` : "", "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"]].filter((m) => m[0]);
      return /* @__PURE__ */ jsxs5("div", { style: { ...fill, padding: pad(h), gap: tall ? 26 : small ? 12 : 18 }, children: [
        head(v.title, b, tall ? 74 : small ? 56 : 62),
        /* @__PURE__ */ jsx6("div", { style: { display: "flex", gap: 14 }, children: meta.map(([t, d], i) => /* @__PURE__ */ jsxs5("span", { style: { display: "flex", alignItems: "center", gap: 10, padding: "10px 22px", borderRadius: 999, border: `2px solid ${soft2(b, 25)}`, fontSize: 28, fontWeight: 700 }, children: [
          ic(d),
          t
        ] }, i)) }),
        /* @__PURE__ */ jsx6(Pic, { src: v.photo, b, label: "Your result photo", style: { flex: 1, minHeight: 0, borderRadius: 26, padding: 18 } }),
        /* @__PURE__ */ jsxs5("div", { style: { display: "flex", gap: 34, flex: "none", minHeight: 0 }, children: [
          need.length > 0 && /* @__PURE__ */ jsxs5("div", { style: { ...col2, width: 300, flex: "none", gap: small ? 8 : 10, background: soft2(b, 6), borderRadius: 22, padding: small ? "18px 22px" : "22px 26px", boxSizing: "border-box" }, children: [
            /* @__PURE__ */ jsx6("span", { style: { ...caps(b), fontSize: 26 }, children: "You need" }),
            need.map((n, i) => /* @__PURE__ */ jsxs5("span", { style: { display: "flex", gap: 10, alignItems: "flex-start", fontSize: 28, lineHeight: 1.2 }, children: [
              /* @__PURE__ */ jsx6("span", { style: { width: 12, height: 12, borderRadius: 3, background: b.accent, marginTop: 11, flex: "none" } }),
              n
            ] }, i))
          ] }),
          /* @__PURE__ */ jsx6("div", { style: { ...col2, flex: 1, justifyContent: "space-between", gap: small ? 8 : 12 }, children: steps.map((s, i) => /* @__PURE__ */ jsxs5("div", { style: { display: "flex", alignItems: "center", gap: 18 }, children: [
            /* @__PURE__ */ jsx6("span", { style: { width: 50, height: 50, flex: "none", borderRadius: "50%", background: b.accent, color: b.onAccent, display: "grid", placeItems: "center", fontSize: 28, fontWeight: 800 }, children: i + 1 }),
            /* @__PURE__ */ jsx6("span", { style: { fontSize: small ? 30 : 32, fontWeight: 600, lineHeight: 1.2 }, children: s })
          ] }, i)) })
        ] })
      ] });
    }
  },
  {
    id: "CN-174",
    name: "We\u2019re hiring",
    goal: "Trust",
    note: "a real opening; pay range stated (EU Pay Transparency Directive 2023/970, art. 5)",
    slots: [
      text("chip", "Chip", 20, "We\u2019re hiring"),
      text("role", "Role", 40, "Junior designer", true),
      text("meta", "Details, split by ;", 60, "Remote;Full-time;\u20AC [salary range]", true),
      text("y1", "You\u2019ll 1", 50, "Design quotes clients want to sign", true),
      text("y2", "You\u2019ll 2", 50, "Work with a team of [n]"),
      text("y3", "You\u2019ll 3", 50, "Sit in on real client calls"),
      text("seat", "Tag on the chair", 14, "Your seat?"),
      text("apply", "How to apply", 60, "Apply by [date] \xB7 link in bio", true)
    ],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), you = lines(v, ["y1", "y2", "y3"]), cw = tall ? 400 : small ? 250 : 300;
      return /* @__PURE__ */ jsxs5("div", { style: { ...fill, padding: pad(h), gap: tall ? 30 : small ? 12 : 20 }, children: [
        v.chip && /* @__PURE__ */ jsx6("span", { style: chip2(b), children: v.chip }),
        /* @__PURE__ */ jsx6("div", { style: { ...tight, fontSize: fillType(v.role, 936, h * (tall ? 0.2 : 0.16), tall ? 150 : 120), lineHeight: 1 }, children: v.role }),
        /* @__PURE__ */ jsx6("div", { style: { display: "flex", gap: 12, flexWrap: "wrap" }, children: list(v.meta).map((m, i) => /* @__PURE__ */ jsx6("span", { style: { padding: "10px 24px", borderRadius: 999, background: soft2(b, 8), border: `2px solid ${soft2(b, 20)}`, fontSize: 28, fontWeight: 700 }, children: m }, i)) }),
        /* @__PURE__ */ jsxs5("div", { style: { flex: 1, minHeight: 0, display: "flex", alignItems: "center", gap: 30 }, children: [
          /* @__PURE__ */ jsxs5("div", { style: { ...col2, flex: 1, gap: small ? 12 : 18 }, children: [
            /* @__PURE__ */ jsx6("span", { style: caps(b), children: "You\u2019ll" }),
            you.map((y, i) => /* @__PURE__ */ jsxs5("div", { style: { display: "flex", gap: 16, alignItems: "flex-start", fontSize: small ? 30 : tall ? 40 : 34, lineHeight: 1.22, fontWeight: 600 }, children: [
              /* @__PURE__ */ jsx6(Arrow, { color: b.statInk, s: 34 }),
              y
            ] }, i))
          ] }),
          /* @__PURE__ */ jsxs5("div", { style: { width: cw, flex: "none", position: "relative", ...col2, alignItems: "center" }, children: [
            v.seat && /* @__PURE__ */ jsx6("span", { style: { position: "relative", zIndex: 1, marginBottom: -6, background: b.bg, border: `3px solid ${b.ink}`, borderRadius: 12, padding: "8px 20px", fontSize: 28, fontWeight: 800, transform: "rotate(6deg)", whiteSpace: "nowrap" }, children: v.seat }),
            /* @__PURE__ */ jsx6("svg", { viewBox: "0 0 200 250", width: cw, height: cw * 1.25, children: /* @__PURE__ */ jsxs5("g", { stroke: b.ink, strokeWidth: "5", strokeLinejoin: "round", strokeLinecap: "round", children: [
              /* @__PURE__ */ jsx6("path", { d: "M100 4 V22" }),
              /* @__PURE__ */ jsx6("rect", { x: "48", y: "22", width: "104", height: "112", rx: "30", fill: b.accent }),
              /* @__PURE__ */ jsx6("path", { d: "M30 120 V150 M170 120 V150" }),
              /* @__PURE__ */ jsx6("rect", { x: "36", y: "140", width: "128", height: "30", rx: "14", fill: b.accent }),
              /* @__PURE__ */ jsx6("rect", { x: "94", y: "170", width: "12", height: "38", fill: b.ink }),
              /* @__PURE__ */ jsx6("path", { d: "M100 208 L40 226 M100 208 L160 226 M100 208 L100 232" }),
              [[40, 230], [160, 230], [100, 238]].map(([x, y], i) => /* @__PURE__ */ jsx6("circle", { cx: x, cy: y, r: "8", fill: b.bg }, i))
            ] }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs5("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, background: b.accent, color: b.onAccent, borderRadius: 22, padding: small ? "18px 30px" : "24px 34px", fontSize: small ? 32 : 36, fontWeight: 700 }, children: [
          /* @__PURE__ */ jsx6("span", { children: v.apply }),
          /* @__PURE__ */ jsx6(Arrow, { color: b.onAccent, s: 40 })
        ] })
      ] });
    }
  },
  {
    id: "CN-175",
    name: "Milestone",
    goal: "Trust",
    note: "the number is real and dated; thank the people, not yourself",
    slots: [
      text("number", "Number", 6, "[n]", true),
      text("unit", "What it counts", 20, "years", true),
      text("since", "Since", 20, "Since [year]"),
      text("headline", "Headline", 60, "Thank you for every quote you signed with us.", true),
      text("thanks", "Thank-you line", 90, "To [n] clients, and a team of [n] who answer every message.")
    ],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), n = v.number.trim(), ns = Math.round(Math.min(tall ? 460 : small ? 300 : 360, 900 / (Math.max(n.length, 2) * 0.62)));
      const rnd = (i) => {
        const t = Math.sin(i * 12.9898) * 43758.5453;
        return t - Math.floor(t);
      };
      const bits = Array.from({ length: 90 }, (_, i) => ({ x: 30 + rnd(i) * 1020, y: 20 + rnd(i + 99) * (h - 40), r: i * 47 % 180, w: 14 + i % 3 * 8, c: i % 3 === 0 ? b.accent : i % 3 === 1 ? soft2(b, 45) : b.statInk, round: i % 4 === 0 })).filter((p) => p.x < 190 || p.x > 890 || p.y < h * 0.1 || p.y > h * 0.9);
      return /* @__PURE__ */ jsxs5("div", { style: { ...fill, padding: pad(h), alignItems: "center", textAlign: "center", justifyContent: "center", gap: tall ? 30 : small ? 12 : 20 }, children: [
        /* @__PURE__ */ jsx6("svg", { width: W3, height: h, style: { position: "absolute", inset: 0 }, children: bits.map((p, i) => p.round ? /* @__PURE__ */ jsx6("circle", { cx: p.x, cy: p.y, r: p.w / 2, fill: p.c, opacity: ".8" }, i) : /* @__PURE__ */ jsx6("rect", { x: p.x, y: p.y, width: p.w, height: p.w * 0.45, rx: "2", fill: p.c, opacity: ".85", transform: `rotate(${p.r} ${p.x} ${p.y})` }, i)) }),
        v.since && /* @__PURE__ */ jsx6("span", { style: { ...caps(b), position: "relative" }, children: v.since }),
        /* @__PURE__ */ jsxs5("div", { style: { position: "relative", ...col2, alignItems: "center" }, children: [
          /* @__PURE__ */ jsx6("span", { style: { ...tight, fontSize: ns, lineHeight: 0.85, letterSpacing: "-.05em", color: b.statInk, background: b.bg, padding: "0 20px" }, children: n }),
          /* @__PURE__ */ jsx6("span", { style: { position: "relative", marginTop: small ? -10 : -20, background: b.accent, color: b.onAccent, fontSize: small ? 44 : 56, fontWeight: 800, padding: "10px 70px", clipPath: "polygon(0 0, 100% 0, 94% 50%, 100% 100%, 0 100%, 6% 50%)", textTransform: "uppercase", letterSpacing: ".06em" }, children: v.unit })
        ] }),
        /* @__PURE__ */ jsx6("div", { style: { ...tight, position: "relative", fontSize: fit(v.headline, 30, tall ? 76 : small ? 56 : 64), lineHeight: 1.1, maxWidth: 900, background: b.bg, padding: "6px 16px" }, children: v.headline }),
        v.thanks && /* @__PURE__ */ jsx6("span", { style: { position: "relative", fontSize: small ? 30 : 34, color: b.muted, lineHeight: 1.3, maxWidth: 820, background: b.bg, padding: "4px 16px" }, children: v.thanks })
      ] });
    }
  },
  {
    id: "CN-176",
    name: "Event recap",
    goal: "Trust",
    note: "your own photos, with consent of the people shown; counts from the sign-in list",
    slots: [
      text("kicker", "Small line", 30, "Recap \xB7 [event name]"),
      text("title", "Title", 60, "Thank you for coming. Here\u2019s the day in numbers.", true),
      pic2("img1", "Event photo 1"),
      pic2("img2", "Event photo 2"),
      pic2("img3", "Event photo 3"),
      text("n1", "Number 1", 6, "[n]", true),
      text("l1", "Label 1", 24, "people in the room", true),
      text("n2", "Number 2", 6, "[n]"),
      text("l2", "Label 2", 24, "talks"),
      text("n3", "Number 3", 6, "[n]"),
      text("l3", "Label 3", 24, "questions asked"),
      text("next", "Next line", 50, "Next one: [date]. Join the list.")
    ],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), stats = [1, 2, 3].map((k) => ({ n: v[`n${k}`], l: v[`l${k}`] })).filter((x) => x.n?.trim());
      return /* @__PURE__ */ jsxs5("div", { style: { ...fill, padding: pad(h), gap: tall ? 26 : small ? 12 : 18 }, children: [
        v.kicker && /* @__PURE__ */ jsx6("span", { style: caps(b), children: v.kicker }),
        head(v.title, b, tall ? 66 : small ? 50 : 56),
        /* @__PURE__ */ jsxs5("div", { style: { flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "1.4fr 1fr", gridTemplateRows: "1fr 1fr", gap: 14 }, children: [
          /* @__PURE__ */ jsx6(Pic, { src: v.img1, b, label: "Event photo 1", style: { gridRow: "span 2", borderRadius: 24, padding: 22 } }),
          /* @__PURE__ */ jsx6(Pic, { src: v.img2, b, label: "Photo 2", style: { borderRadius: 24, padding: 14 } }),
          /* @__PURE__ */ jsx6(Pic, { src: v.img3, b, label: "Photo 3", style: { borderRadius: 24, padding: 14 } })
        ] }),
        /* @__PURE__ */ jsx6("div", { style: { display: "flex", borderTop: `3px solid ${b.ink}`, paddingTop: small ? 10 : 18 }, children: stats.map((x, i) => /* @__PURE__ */ jsxs5("div", { style: { flex: 1, ...col2, gap: 4, paddingLeft: i ? 24 : 0, borderLeft: i ? `2px solid ${soft2(b, 16)}` : "none" }, children: [
          /* @__PURE__ */ jsx6("span", { style: { ...tight, fontSize: small ? 60 : tall ? 88 : 72, color: b.statInk, lineHeight: 1 }, children: x.n }),
          /* @__PURE__ */ jsx6("span", { style: { fontSize: small ? 26 : 28, color: b.muted, lineHeight: 1.2 }, children: x.l })
        ] }, i)) }),
        v.next && /* @__PURE__ */ jsxs5("span", { style: { display: "flex", alignItems: "center", gap: 12, fontSize: small ? 30 : 34, fontWeight: 700 }, children: [
          v.next,
          /* @__PURE__ */ jsx6(Arrow, { color: b.statInk, s: 36 })
        ] })
      ] });
    }
  },
  {
    id: "CN-177",
    name: "Gift guide",
    goal: "Offer",
    note: "real products in stock, prices current, the \u201Cunder\u201D price true for all",
    slots: [
      text("title", "Title", 50, "Gifts for the one who works from home", true),
      text("sub", "Line under", 40, "All under \u20AC [price]"),
      text("g1", "Gift 1", 24, "Desk lamp, small", true),
      text("p1", "Price 1", 10, "\u20AC [price]", true),
      pic2("img1", "Gift 1 photo"),
      text("g2", "Gift 2", 24, "Stoneware mug", true),
      text("p2", "Price 2", 10, "\u20AC [price]", true),
      pic2("img2", "Gift 2 photo"),
      text("g3", "Gift 3", 24, "Linen notebook", true),
      text("p3", "Price 3", 10, "\u20AC [price]", true),
      pic2("img3", "Gift 3 photo"),
      text("g4", "Gift 4", 24, "Wool desk mat", true),
      text("p4", "Price 4", 10, "\u20AC [price]", true),
      pic2("img4", "Gift 4 photo")
    ],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h);
      return /* @__PURE__ */ jsxs5("div", { style: { ...fill, padding: pad(h), gap: tall ? 28 : small ? 12 : 18 }, children: [
        /* @__PURE__ */ jsxs5("div", { style: { display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 24 }, children: [
          head(v.title, b, tall ? 72 : small ? 54 : 60, { flex: 1 }),
          /* @__PURE__ */ jsx6("svg", { width: small ? 80 : 100, height: small ? 80 : 100, viewBox: "0 0 200 200", style: { flex: "none" }, children: /* @__PURE__ */ jsxs5("g", { stroke: b.ink, strokeWidth: "8", strokeLinejoin: "round", children: [
            /* @__PURE__ */ jsx6("rect", { x: "34", y: "92", width: "132", height: "96", fill: b.bg }),
            /* @__PURE__ */ jsx6("rect", { x: "22", y: "64", width: "156", height: "32", fill: b.bg }),
            /* @__PURE__ */ jsx6("rect", { x: "90", y: "64", width: "20", height: "124", fill: b.accent }),
            /* @__PURE__ */ jsx6("path", { d: "M100 64 C 70 20, 40 40, 66 64 Z M100 64 C 130 20, 160 40, 134 64 Z", fill: b.accent })
          ] }) })
        ] }),
        v.sub && /* @__PURE__ */ jsx6("span", { style: { alignSelf: "flex-start", marginTop: -6, fontSize: small ? 30 : 34, fontWeight: 700, borderBottom: `6px solid ${b.accent}` }, children: v.sub }),
        /* @__PURE__ */ jsx6("div", { style: { flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr", gap: 16 }, children: [1, 2, 3, 4].map((k) => /* @__PURE__ */ jsxs5("div", { style: { position: "relative", ...col2, borderRadius: 24, background: soft2(b, 5), border: `2px solid ${soft2(b, 14)}`, overflow: "hidden", minHeight: 0 }, children: [
          /* @__PURE__ */ jsx6(Pic, { src: v[`img${k}`], b, label: `Gift ${k}`, style: { flex: 1, minHeight: 0, padding: "16px 16px 8px" } }),
          /* @__PURE__ */ jsx6("span", { style: { padding: small ? "8px 20px 12px" : "12px 22px 16px", fontSize: small ? 26 : 30, fontWeight: 700, lineHeight: 1.15, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: v[`g${k}`] }),
          v[`p${k}`] && /* @__PURE__ */ jsxs5("span", { style: { position: "absolute", top: 16, left: 16, display: "flex", alignItems: "center", gap: 10, background: b.accent, color: b.onAccent, borderRadius: "8px 22px 22px 8px", padding: "6px 18px 6px 12px", fontSize: 26, fontWeight: 800, transform: "rotate(-4deg)", boxShadow: "0 6px 14px rgba(0,0,0,.2)" }, children: [
            /* @__PURE__ */ jsx6("span", { style: { width: 10, height: 10, borderRadius: "50%", background: b.bg, flex: "none" } }),
            v[`p${k}`]
          ] })
        ] }, k)) })
      ] });
    }
  },
  {
    id: "CN-178",
    name: "A day behind the scenes",
    goal: "Trust",
    note: "a real day, real times; the marked hour is the work clients never see",
    slots: [
      text("title", "Title", 50, "A day at the studio, honestly", true),
      text("t1", "Time 1", 5, "08:30", true),
      text("a1", "What 1", 44, "Inbox and the first coffee", true),
      text("t2", "Time 2", 5, "10:00", true),
      text("a2", "What 2", 44, "Call with a new client", true),
      text("t3", "Time 3", 5, "12:30", true),
      text("a3", "What 3", 44, "Three sketches. Two go in the bin.", true),
      text("t4", "Time 4", 5, "15:00"),
      text("a4", "What 4", 44, "Rewriting the quote, line by line"),
      text("t5", "Time 5", 5, "17:30"),
      text("a5", "What 5", 44, "Sent. Then the follow-up note."),
      text("mark", "Hour to mark (1 = first)", 1, "4"),
      text("note", "Mark label", 30, "The part nobody sees"),
      pic2("photo", "Photo from the day")
    ],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), rows = [1, 2, 3, 4, 5].map((n) => ({ t: v[`t${n}`], a: v[`a${n}`] })).filter((r) => r.t?.trim() && r.a?.trim()), mk = (parseInt(v.mark) || 0) - 1;
      const pw = tall ? 380 : small ? 300 : 330;
      return /* @__PURE__ */ jsxs5("div", { style: { ...fill, padding: pad(h), gap: tall ? 34 : small ? 14 : 22 }, children: [
        head(v.title, b, tall ? 74 : small ? 56 : 62),
        /* @__PURE__ */ jsxs5("div", { style: { flex: 1, minHeight: 0, display: "flex", gap: 36 }, children: [
          /* @__PURE__ */ jsxs5("div", { style: { flex: 1, minWidth: 0, position: "relative", ...col2, justifyContent: "space-between" }, children: [
            /* @__PURE__ */ jsx6("span", { style: { position: "absolute", left: 113, top: 20, bottom: 20, width: 4, background: soft2(b, 20) } }),
            rows.map((r, i) => {
              const on = i === mk;
              return /* @__PURE__ */ jsxs5("div", { style: { display: "flex", alignItems: "center", gap: 22, position: "relative" }, children: [
                /* @__PURE__ */ jsx6("span", { style: { width: 92, flex: "none", fontSize: small ? 28 : 30, fontWeight: 700, fontVariantNumeric: "tabular-nums", color: on ? b.statInk : b.muted }, children: r.t }),
                /* @__PURE__ */ jsx6("span", { style: { width: on ? 26 : 18, height: on ? 26 : 18, flex: "none", marginLeft: on ? -4 : 0, borderRadius: "50%", background: on ? b.accent : b.bg, border: `4px solid ${on ? b.ink : soft2(b, 40)}`, boxSizing: "border-box" } }),
                /* @__PURE__ */ jsxs5("div", { style: { ...col2, gap: 6, flex: 1, minWidth: 0, background: on ? soft2(b, 8) : "transparent", border: on ? `3px solid ${b.statInk}` : "none", borderRadius: 18, padding: on ? small ? "10px 18px" : "14px 20px" : "0 0" }, children: [
                  on && v.note && /* @__PURE__ */ jsx6("span", { style: { ...caps(b), fontSize: 24 }, children: v.note }),
                  /* @__PURE__ */ jsx6("span", { style: { fontSize: small ? 30 : 32, fontWeight: on ? 700 : 500, lineHeight: 1.2 }, children: r.a })
                ] })
              ] }, i);
            })
          ] }),
          /* @__PURE__ */ jsxs5("div", { style: { width: pw, flex: "none", background: "#fff", padding: "16px 16px 0", boxSizing: "border-box", borderRadius: 8, transform: "rotate(2deg)", boxShadow: "0 24px 60px rgba(0,0,0,.28)", ...col2 }, children: [
            /* @__PURE__ */ jsx6(Pic, { src: v.photo, b, label: "Your photo", style: { flex: 1, minHeight: 0, borderRadius: 4, padding: 12 } }),
            /* @__PURE__ */ jsx6("span", { style: { fontFamily: "Kalam, 'Segoe Print', cursive", color: CARD_INK, fontSize: 30, textAlign: "center", padding: "12px 0 16px" }, children: rows[mk]?.t ?? rows[0]?.t })
          ] })
        ] })
      ] });
    }
  },
  {
    id: "CN-179",
    name: "Launch teaser",
    goal: "Offer",
    note: "a real launch date; the reveal post follows on that date",
    slots: [
      text("kicker", "Chip", 20, "Coming soon"),
      text("headline", "Headline", 60, "Smaller. Quieter. Yours on [date].", true),
      text("date", "Date on the tag", 14, "[date]", true),
      text("cta", "Button", 24, "Get notified"),
      text("line", "Line beside the button", 60, "Comment NOTIFY and we\u2019ll message you on the day.")
    ],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), vh = Math.round(h * (tall ? 0.46 : small ? 0.44 : 0.44)), k = vh / 360, vw = Math.round(400 * k);
      return /* @__PURE__ */ jsxs5("div", { style: { ...fill, padding: pad(h), gap: tall ? 30 : small ? 12 : 18 }, children: [
        v.kicker && /* @__PURE__ */ jsx6("span", { style: chip2(b), children: v.kicker }),
        /* @__PURE__ */ jsx6("div", { style: { flex: 1, minHeight: 0, display: "flex", alignItems: "center", justifyContent: "center" }, children: /* @__PURE__ */ jsxs5("div", { style: { position: "relative", width: vw, height: vh }, children: [
          /* @__PURE__ */ jsxs5("svg", { width: vw, height: vh, viewBox: "0 0 400 360", style: { position: "absolute", inset: 0, overflow: "visible" }, children: [
            /* @__PURE__ */ jsx6("path", { d: "M170 -40 H230 L350 330 H50 Z", fill: b.accent, opacity: ".14" }),
            /* @__PURE__ */ jsxs5("g", { stroke: b.ink, strokeWidth: "4", strokeLinejoin: "round", children: [
              /* @__PURE__ */ jsx6("path", { d: "M100 300 V330 A100 16 0 0 0 300 330 V300 Z", fill: soft2(b, 14) }),
              /* @__PURE__ */ jsx6("ellipse", { cx: "200", cy: "300", rx: "100", ry: "16", fill: soft2(b, 24) }),
              /* @__PURE__ */ jsx6("path", { d: "M150 300 q10 -8 22 0 z", fill: b.accent }),
              /* @__PURE__ */ jsx6("path", { d: "M118 300 C112 220 140 120 200 104 C260 120 288 220 282 300 Q262 292 246 302 Q226 290 208 303 Q188 292 170 303 Q150 292 136 302 Q126 294 118 300 Z", fill: soft2(b, 38) }),
              /* @__PURE__ */ jsx6("path", { d: "M200 112 C186 170 182 240 190 298 M224 120 C236 180 240 240 244 298 M176 128 C160 180 150 240 148 298", fill: "none", stroke: soft2(b, 70), strokeWidth: "3" }),
              /* @__PURE__ */ jsx6("circle", { cx: "200", cy: "100", r: "10", fill: b.accent }),
              /* @__PURE__ */ jsx6("path", { d: "M206 104 C250 120 290 120 320 104", fill: "none", strokeWidth: "3", strokeDasharray: "2 7", strokeLinecap: "round" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs5("span", { style: { position: "absolute", left: 300 * k, top: 70 * k, transform: "rotate(8deg)", background: b.bg, border: `3px solid ${b.ink}`, borderRadius: "10px 26px 26px 10px", padding: small ? "8px 20px 8px 34px" : "12px 26px 12px 40px", fontSize: small ? 30 : 36, fontWeight: 800, whiteSpace: "nowrap", boxShadow: "0 10px 24px rgba(0,0,0,.2)" }, children: [
            /* @__PURE__ */ jsx6("span", { style: { position: "absolute", left: 12, top: "50%", width: 12, height: 12, marginTop: -6, borderRadius: "50%", border: `3px solid ${b.ink}` } }),
            v.date
          ] })
        ] }) }),
        /* @__PURE__ */ jsx6("div", { style: { ...tight, fontSize: fillType(v.headline, 936, h * (tall ? 0.2 : 0.17), tall ? 104 : 84), lineHeight: 1.04 }, children: v.headline }),
        /* @__PURE__ */ jsxs5("div", { style: { display: "flex", alignItems: "center", gap: 28 }, children: [
          v.cta && /* @__PURE__ */ jsxs5("span", { style: { ...button3(b), display: "flex", alignItems: "center", gap: 14, flex: "none" }, children: [
            /* @__PURE__ */ jsx6("svg", { width: "34", height: "34", viewBox: "0 0 24 24", fill: "none", stroke: b.onAccent, strokeWidth: "2.4", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ jsx6("path", { d: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4" }) }),
            v.cta
          ] }),
          v.line && /* @__PURE__ */ jsx6("span", { style: { fontSize: small ? 26 : 28, color: b.muted, lineHeight: 1.3 }, children: v.line })
        ] })
      ] });
    }
  },
  {
    id: "CN-180",
    name: "Take the quiz",
    goal: "Attention",
    note: "the quiz exists and gives each of these results; no health or money diagnosis",
    slots: [
      text("title", "Title", 60, "Which kind of freelancer are you?", true),
      text("sub", "Line under", 40, "[n] questions \xB7 about a minute"),
      text("r1", "Result 1", 22, "The Perfectionist", true),
      text("d1", "Detail 1", 40, "Quotes late, but flawless"),
      text("r2", "Result 2", 22, "The Firefighter", true),
      text("d2", "Detail 2", 40, "Says yes, sorts it out later"),
      text("r3", "Result 3", 22, "The Planner", true),
      text("d3", "Detail 3", 40, "Has a template for everything"),
      text("r4", "Result 4", 22, "The Improviser", true),
      text("d4", "Detail 4", 40, "Never the same quote twice"),
      text("cta", "Button", 24, "Take the quiz")
    ],
    render: ({ b, v, h }) => {
      const { tall, small } = size(h), ic = small ? 56 : 70;
      const shapes = [/* @__PURE__ */ jsx6("circle", { cx: "12", cy: "12", r: "9" }, "c"), /* @__PURE__ */ jsx6("path", { d: "M12 3l9.5 17h-19z" }, "t"), /* @__PURE__ */ jsx6("rect", { x: "3.5", y: "3.5", width: "17", height: "17", rx: "2" }, "s"), /* @__PURE__ */ jsx6("path", { d: "M12 2l10 10-10 10L2 12z" }, "d")];
      return /* @__PURE__ */ jsxs5("div", { style: { ...fill, padding: pad(h), gap: tall ? 28 : small ? 12 : 18 }, children: [
        /* @__PURE__ */ jsx6("div", { style: { ...tight, fontSize: fillType(v.title, 936, h * (tall ? 0.22 : 0.17), tall ? 110 : 88), lineHeight: 1.04 }, children: v.title }),
        v.sub && /* @__PURE__ */ jsx6("span", { style: { fontSize: small ? 28 : 32, color: b.muted, marginTop: -4 }, children: v.sub }),
        /* @__PURE__ */ jsx6("div", { style: { flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr", gap: 16 }, children: [1, 2, 3, 4].map((n, i) => /* @__PURE__ */ jsxs5("div", { style: { position: "relative", borderRadius: 26, background: i === 0 ? b.accent : soft2(b, 7), color: i === 0 ? b.onAccent : b.ink, padding: small ? "20px 24px" : "28px 30px", ...col2, justifyContent: "space-between", gap: 10 }, children: [
          /* @__PURE__ */ jsx6("svg", { width: ic, height: ic, viewBox: "0 0 24 24", fill: i === 0 ? b.onAccent : b.accent, stroke: i === 0 ? b.onAccent : b.ink, strokeWidth: "1.8", strokeLinejoin: "round", children: shapes[i] }),
          /* @__PURE__ */ jsxs5("div", { style: { ...col2, gap: 6 }, children: [
            /* @__PURE__ */ jsx6("span", { style: { fontSize: fit(v[`r${n}`] ?? "", 14, small ? 34 : 40), fontWeight: 800, lineHeight: 1.1 }, children: v[`r${n}`] }),
            v[`d${n}`] && /* @__PURE__ */ jsx6("span", { style: { fontSize: small ? 24 : 28, lineHeight: 1.25, opacity: i === 0 ? 0.85 : 1, color: i === 0 ? b.onAccent : b.muted }, children: v[`d${n}`] })
          ] }),
          i === 0 && /* @__PURE__ */ jsx6("span", { style: { position: "absolute", top: 18, right: 18, background: b.bg, color: b.ink, borderRadius: 999, padding: "6px 18px", fontSize: 26, fontWeight: 800, transform: "rotate(6deg)" }, children: "You?" })
        ] }, n)) }),
        v.cta && /* @__PURE__ */ jsxs5("span", { style: { ...button3(b), display: "flex", alignItems: "center", gap: 14 }, children: [
          v.cta,
          /* @__PURE__ */ jsx6(Arrow, { color: b.onAccent, s: 38 })
        ] })
      ] });
    }
  }
];

// src/concepts.tsx
import { jsx as jsx7, jsxs as jsxs6 } from "react/jsx-runtime";
var SAMPLE_ROWS = [["Quote, new client", "Nov 14"], ["Logo delivery", "Nov 15"], ["November invoice", "Nov 18"]];
var CONCEPTS = [
  {
    id: "CN-001",
    name: "Giant stat + source",
    goal: "Trust",
    note: "source required",
    slots: [
      { key: "stat", label: "Number", max: 7, value: "XX%", required: true },
      { key: "claim", label: "Claim", max: 60, value: "of small businesses now use AI every week.", required: true },
      { key: "source", label: "Source", max: 80, value: "Source: publisher, year", required: true }
    ],
    render: ({ b, v }) => /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: PAD, justifyContent: "space-between" }, children: [
      /* @__PURE__ */ jsx7("span", { style: { fontSize: 40, fontWeight: 700 }, children: b.name }),
      /* @__PURE__ */ jsxs6("div", { children: [
        /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: Math.min(330, Math.round(924 / (Math.max(v.stat.length, 1) * 0.6))), lineHeight: 0.95, color: b.statInk }, children: v.stat }),
        /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: fit(v.claim, 38, 84), marginTop: 36 }, children: v.claim })
      ] }),
      /* @__PURE__ */ jsx7("span", { style: { fontSize: 34, color: b.muted }, children: v.source })
    ] })
  },
  {
    id: "CN-002",
    name: "Marked sentence",
    goal: "Attention",
    note: "star to mark",
    slots: [{ key: "sentence", label: "Sentence, *marked words*", max: 90, value: "Your site isn\u2019t *slow*. It\u2019s *silent*.", required: true }],
    render: ({ b, v }) => /* @__PURE__ */ jsx7("div", { style: { ...fill, padding: PAD, justifyContent: "center" }, children: /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: fit(v.sentence, 36, 142), lineHeight: 1.18 }, children: marked(v.sentence, b) }) })
  },
  {
    id: "CN-003",
    name: "App behind the headline",
    goal: "Product",
    note: "real screenshot",
    slots: [
      { key: "headline", label: "Headline", max: 40, value: "No more deadlines in your head.", required: true },
      { key: "screen", label: "Screenshot", max: 0, value: "", image: true }
    ],
    render: ({ v }) => /* @__PURE__ */ jsxs6("div", { style: fill, children: [
      /* @__PURE__ */ jsx7("div", { style: { position: "absolute", left: 170, top: 30, width: 1250, maxHeight: 450, transform: "rotate(-5deg)", transformOrigin: "0 0", background: "#fff", color: "#14151a", borderRadius: 32, overflow: "hidden", boxShadow: "0 40px 120px rgba(0,0,0,.35)", fontFamily: SYSTEM }, children: v.screen ? /* @__PURE__ */ jsx7("img", { src: v.screen, alt: "", style: { display: "block", width: "100%" } }) : /* @__PURE__ */ jsxs6("div", { style: { padding: "32px 48px", fontSize: 38 }, children: [
        /* @__PURE__ */ jsx7("div", { style: { fontWeight: 600, fontSize: 44, marginBottom: 18 }, children: "Upcoming deadlines" }),
        SAMPLE_ROWS.map(([what, when]) => /* @__PURE__ */ jsxs6("div", { style: { display: "flex", gap: 60, padding: "16px 0", borderTop: "3px solid #e6e4dd" }, children: [
          /* @__PURE__ */ jsx7("span", { children: what }),
          /* @__PURE__ */ jsx7("span", { children: when })
        ] }, what))
      ] }) }),
      /* @__PURE__ */ jsx7("div", { style: { ...tight, position: "absolute", left: PAD, right: PAD, bottom: PAD, fontSize: fit(v.headline, 18, 132) }, children: v.headline })
    ] })
  },
  {
    id: "CN-004",
    name: "Chat exchange",
    goal: "Trust",
    slots: [
      { key: "question", label: "Their message", max: 70, value: "How\u2019s my website going? Live on Monday?", required: true },
      { key: "answer", label: "Your reply", max: 70, value: "It\u2019s all on the project board, updated today.", required: true },
      { key: "caption", label: "Caption", max: 50, value: "The question you get every single day.", required: true }
    ],
    render: ({ b, v }) => /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: 70, justifyContent: "center", gap: 34 }, children: [
      /* @__PURE__ */ jsx7("div", { style: { alignSelf: "flex-start", maxWidth: "84%", background: b.bubble, padding: "38px 46px", borderRadius: "52px 52px 52px 12px", fontSize: 56, lineHeight: 1.24, fontFamily: SYSTEM }, children: v.question }),
      /* @__PURE__ */ jsx7("div", { style: { alignSelf: "flex-end", maxWidth: "84%", background: b.accent, color: b.onAccent, padding: "38px 46px", borderRadius: "52px 52px 12px 52px", fontSize: 56, lineHeight: 1.24, fontFamily: SYSTEM }, children: v.answer }),
      /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: fit(v.caption, 34, 94), marginTop: 44 }, children: v.caption })
    ] })
  },
  {
    id: "CN-005",
    name: "Notification stack",
    goal: "Product",
    slots: [
      { key: "one", label: "First notification", max: 44, value: "New enquiry from your website form", required: true },
      { key: "two", label: "Second notification", max: 44, value: "Quote accepted by [name]", required: true },
      { key: "three", label: "Third notification", max: 44, value: "Reminder: client call tomorrow", required: true },
      { key: "headline", label: "Headline", max: 60, value: "Your business keeps moving while you\u2019re in meetings.", required: true }
    ],
    render: ({ v }) => /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: 70, justifyContent: "space-between" }, children: [
      /* @__PURE__ */ jsx7("div", { style: { display: "flex", flexDirection: "column", gap: 26, fontFamily: SYSTEM, color: "#14151a", fontSize: 46, lineHeight: 1.2 }, children: [v.one, v.two, v.three].map((text2, i) => /* @__PURE__ */ jsx7("div", { style: { background: "#fff", borderRadius: 42, padding: "34px 42px", margin: `0 ${i * 26}px`, opacity: 1 - i * 0.08 }, children: text2 }, i)) }),
      /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: fit(v.headline, 44, 112) }, children: v.headline })
    ] })
  },
  {
    id: "CN-006",
    name: "Before / after split",
    goal: "Contrast",
    slots: [
      { key: "beforeLabel", label: "Before label", max: 12, value: "BEFORE", required: true },
      { key: "before", label: "Before", max: 40, value: "Spreadsheets, chats and sticky notes.", required: true },
      { key: "afterLabel", label: "After label", max: 12, value: "AFTER", required: true },
      { key: "after", label: "After", max: 40, value: "One single screen.", required: true }
    ],
    render: ({ b, v }) => /* @__PURE__ */ jsx7("div", { style: fill, children: [[v.beforeLabel, v.before, b.bubble, b.ink], [v.afterLabel, v.after, b.accent, b.onAccent]].map(([label, text2, background, color], i) => /* @__PURE__ */ jsxs6("div", { style: { flex: "1 1 0", boxSizing: "border-box", padding: `0 ${PAD}px`, background, color, display: "flex", flexDirection: "column", justifyContent: "center" }, children: [
      /* @__PURE__ */ jsx7("span", { style: { fontSize: 42, fontWeight: 700 }, children: label }),
      /* @__PURE__ */ jsx7("span", { style: { ...tight, fontSize: fit(text2, 26, 104), marginTop: 16 }, children: text2 })
    ] }, i)) })
  },
  {
    id: "CN-007",
    name: "Crossed-out list",
    goal: "Contrast",
    slots: [
      { key: "one", label: "Crossed out", max: 24, value: "The spreadsheet", required: true },
      { key: "two", label: "Crossed out", max: 24, value: "The address book", required: true },
      { key: "three", label: "Crossed out", max: 24, value: "The folders", required: true },
      { key: "final", label: "What stays", max: 30, value: "One place.", required: true }
    ],
    render: ({ b, v }) => /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: PAD, justifyContent: "center", fontSize: 128, ...tight, lineHeight: 1.18 }, children: [
      [v.one, v.two, v.three].map((text2, i) => /* @__PURE__ */ jsx7("div", { style: { fontSize: fit(text2, 15, 128), color: b.muted, textDecoration: "line-through", textDecorationColor: b.statInk, textDecorationThickness: 12 }, children: text2 }, i)),
      /* @__PURE__ */ jsx7("div", { style: { fontSize: fit(v.final, 15, 128), marginTop: 34 }, children: v.final })
    ] })
  },
  {
    id: "CN-008",
    name: "Stamp on the document",
    goal: "Attention",
    slots: [
      { key: "heading", label: "Document heading", max: 30, value: "INVOICE NO. 112", required: true },
      { key: "body", label: "Document text", max: 160, value: "Design and build of the new company website, as per the accepted quote. Payment by bank transfer, due 30 days from the invoice date.", required: true },
      { key: "stamp", label: "Stamp", max: 10, value: "OVERDUE", required: true },
      { key: "line", label: "Line", max: 40, value: "Waiting doesn\u2019t get you paid.", required: true }
    ],
    render: ({ b, v, h }) => /* @__PURE__ */ jsxs6("div", { style: fill, children: [
      /* @__PURE__ */ jsxs6("div", { style: { position: "absolute", left: 104, right: 104, top: 70, bottom: -60, background: "#f6f3ea", color: "#24242a", padding: 70, boxSizing: "border-box", fontFamily: "Georgia, serif", fontSize: 44, lineHeight: 1.5, transform: "rotate(1.5deg)" }, children: [
        /* @__PURE__ */ jsx7("div", { style: { textAlign: "center", fontWeight: 700, fontSize: 48, marginBottom: 34 }, children: v.heading }),
        v.body
      ] }),
      /* @__PURE__ */ jsx7("div", { style: { position: "absolute", left: 130, top: Math.round(h * 0.4), transform: "rotate(-11deg)", border: "16px solid #d3341c", color: "#d3341c", padding: "8px 44px", fontSize: Math.min(156, Math.round(1100 / Math.max(v.stamp.length, 1))), fontWeight: 700, background: "rgba(246,243,234,.72)", whiteSpace: "nowrap" }, children: v.stamp }),
      /* @__PURE__ */ jsx7("div", { style: { ...tight, position: "absolute", left: 60, right: 60, bottom: 52, background: b.accent, color: b.onAccent, padding: "34px 42px", fontSize: fit(v.line, 24, 78) }, children: v.line })
    ] })
  },
  {
    id: "CN-009",
    name: "Question on colour",
    goal: "Attention",
    slots: [
      { key: "question", label: "Question", max: 60, value: "Your site gets visits but zero enquiries?", required: true },
      { key: "answer", label: "Line under it", max: 70, value: "A 20-minute call shows where they drop off.", required: true }
    ],
    render: ({ b, v }) => /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: PAD, justifyContent: "space-between", background: b.accent, color: b.onAccent }, children: [
      /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: fit(v.question, 30, 128) }, children: v.question }),
      /* @__PURE__ */ jsxs6("div", { children: [
        /* @__PURE__ */ jsx7("div", { style: { fontSize: 50, lineHeight: 1.25 }, children: v.answer }),
        /* @__PURE__ */ jsx7("div", { style: { fontSize: 36, fontWeight: 700, marginTop: 40 }, children: b.name })
      ] })
    ] })
  },
  {
    id: "CN-010",
    name: "Checklist",
    goal: "Trust",
    slots: [
      { key: "title", label: "Title", max: 40, value: "What to bring to the first call", required: true },
      { key: "one", label: "First item", max: 36, value: "Your website and social channels", required: true },
      { key: "two", label: "Second item", max: 36, value: "Your latest sales numbers", required: true },
      { key: "three", label: "Third item", max: 36, value: "Who your best clients are", required: true }
    ],
    render: ({ b, v }) => /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: PAD, justifyContent: "center", gap: 40 }, children: [
      /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: fit(v.title, 24, 96), marginBottom: 20 }, children: v.title }),
      [v.one, v.two, v.three].map((text2, i) => /* @__PURE__ */ jsxs6("div", { style: { display: "flex", alignItems: "center", gap: 34 }, children: [
        /* @__PURE__ */ jsx7("span", { style: { flex: "none", width: 76, height: 76, borderRadius: 16, background: b.accent, color: b.onAccent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 52, fontWeight: 700, fontFamily: SYSTEM }, children: "\u2713" }),
        /* @__PURE__ */ jsx7("span", { style: { fontSize: fit(text2, 26, 60), lineHeight: 1.2 }, children: text2 })
      ] }, i))
    ] })
  },
  {
    id: "CN-011",
    name: "Three steps",
    goal: "Product",
    slots: [
      { key: "headline", label: "Headline", max: 40, value: "How it works", required: true },
      { key: "one", label: "Step one", max: 30, value: "Book a call", required: true },
      { key: "two", label: "Step two", max: 30, value: "Get the proposal", required: true },
      { key: "three", label: "Step three", max: 30, value: "We start within a week", required: true }
    ],
    render: ({ b, v }) => /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: PAD, justifyContent: "space-between" }, children: [
      /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: fit(v.headline, 16, 120) }, children: v.headline }),
      /* @__PURE__ */ jsx7("div", { children: [v.one, v.two, v.three].map((text2, i) => /* @__PURE__ */ jsxs6("div", { style: { display: "flex", alignItems: "baseline", gap: 40, padding: "34px 0", borderTop: `4px solid ${b.bubble}` }, children: [
        /* @__PURE__ */ jsxs6("span", { style: { flex: "none", fontSize: 52, fontWeight: 700, color: b.statInk }, children: [
          "0",
          i + 1
        ] }),
        /* @__PURE__ */ jsx7("span", { style: { ...tight, fontSize: fit(text2, 20, 76) }, children: text2 })
      ] }, i)) })
    ] })
  },
  {
    id: "CN-012",
    name: "Dictionary entry",
    goal: "Trust",
    note: "one word explained",
    slots: [
      { key: "word", label: "Word", max: 18, value: "margin", required: true },
      { key: "kind", label: "Kind of word", max: 20, value: "noun", required: true },
      { key: "meaning", label: "Meaning", max: 120, value: "How much of each sale you keep once the cost of making and selling it is paid.", required: true },
      { key: "line", label: "Closing line", max: 40, value: "Revenue makes noise. Margin pays.", required: true }
    ],
    render: ({ b, v }) => /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: PAD, justifyContent: "space-between" }, children: [
      /* @__PURE__ */ jsxs6("div", { children: [
        /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: Math.min(210, Math.round(924 / (Math.max(v.word.length, 1) * 0.56))) }, children: v.word }),
        /* @__PURE__ */ jsx7("div", { style: { fontSize: 42, fontStyle: "italic", color: b.muted, marginTop: 14 }, children: v.kind }),
        /* @__PURE__ */ jsx7("div", { style: { fontSize: fit(v.meaning, 70, 62), lineHeight: 1.3, marginTop: 44 }, children: v.meaning })
      ] }),
      /* @__PURE__ */ jsx7("div", { style: { borderLeft: `12px solid ${b.accent}`, paddingLeft: 30, fontSize: fit(v.line, 34, 50), fontWeight: 700 }, children: v.line })
    ] })
  },
  {
    id: "CN-013",
    name: "Myth and fact",
    goal: "Contrast",
    note: "source required",
    slots: [
      { key: "mythLabel", label: "Myth label", max: 10, value: "MYTH", required: true },
      { key: "myth", label: "Myth", max: 50, value: "\u201CNobody is really using AI yet.\u201D", required: true },
      { key: "factLabel", label: "Fact label", max: 10, value: "FACT", required: true },
      { key: "fact", label: "Fact", max: 60, value: "Business use of AI grew XX% in a single year.", required: true },
      { key: "source", label: "Source", max: 80, value: "Source: publisher, year", required: true }
    ],
    render: ({ b, v }) => /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: PAD, justifyContent: "center", gap: 70 }, children: [
      /* @__PURE__ */ jsxs6("div", { children: [
        /* @__PURE__ */ jsx7("span", { style: { fontSize: 38, fontWeight: 700, color: b.muted }, children: v.mythLabel }),
        /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: fit(v.myth, 28, 92), marginTop: 14, color: b.muted, textDecoration: "line-through", textDecorationThickness: 8 }, children: v.myth })
      ] }),
      /* @__PURE__ */ jsxs6("div", { children: [
        /* @__PURE__ */ jsx7("span", { style: { fontSize: 38, fontWeight: 700, background: b.accent, color: b.onAccent, padding: "6px 18px" }, children: v.factLabel }),
        /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: fit(v.fact, 28, 108), marginTop: 22 }, children: v.fact }),
        /* @__PURE__ */ jsx7("div", { style: { fontSize: 34, color: b.muted, marginTop: 30 }, children: v.source })
      ] })
    ] })
  },
  {
    id: "CN-014",
    name: "Deadline on the calendar",
    goal: "Attention",
    note: "source required",
    slots: [
      { key: "number", label: "Number", max: 3, value: "XX", required: true },
      { key: "unit", label: "Unit", max: 10, value: "DAYS", required: true },
      { key: "line", label: "Line", max: 50, value: "to send the invoice after the job is done.", required: true },
      { key: "source", label: "Source", max: 80, value: "Source: regulation, article", required: true }
    ],
    render: ({ b, v }) => /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: PAD, justifyContent: "space-between" }, children: [
      /* @__PURE__ */ jsxs6("div", { style: { width: 460, borderRadius: 44, overflow: "hidden", background: "#ffffff", color: "#14151a", boxShadow: "0 30px 90px rgba(0,0,0,.28)", transform: "rotate(-3deg)", fontFamily: SYSTEM, textAlign: "center" }, children: [
        /* @__PURE__ */ jsx7("div", { style: { background: b.accent, color: b.onAccent, fontSize: 54, fontWeight: 700, padding: "22px 0", letterSpacing: ".08em" }, children: v.unit }),
        /* @__PURE__ */ jsx7("div", { style: { fontSize: 270, fontWeight: 700, lineHeight: 1.06, letterSpacing: "-.04em" }, children: v.number })
      ] }),
      /* @__PURE__ */ jsxs6("div", { children: [
        /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: fit(v.line, 26, 96) }, children: v.line }),
        /* @__PURE__ */ jsx7("div", { style: { fontSize: 34, color: b.muted, marginTop: 26 }, children: v.source })
      ] })
    ] })
  },
  {
    id: "CN-015",
    name: "Search bar",
    goal: "Attention",
    slots: [
      { key: "query", label: "What they type", max: 40, value: "web design agency near me", required: true },
      { key: "headline", label: "Headline", max: 60, value: "This is where they look. Do they find you?", required: true }
    ],
    render: ({ b, v }) => /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: PAD, justifyContent: "center", gap: 80 }, children: [
      /* @__PURE__ */ jsxs6("div", { style: { display: "flex", alignItems: "center", gap: 30, background: "#ffffff", color: "#14151a", borderRadius: 999, padding: "38px 52px", fontFamily: SYSTEM, fontSize: fit(v.query, 24, 58), boxShadow: "0 24px 70px rgba(0,0,0,.25)" }, children: [
        /* @__PURE__ */ jsx7("span", { "aria-hidden": true, style: { flex: "none", position: "relative", width: 44, height: 44, border: "8px solid #14151a", borderRadius: "50%", boxSizing: "border-box" }, children: /* @__PURE__ */ jsx7("span", { style: { position: "absolute", right: -20, bottom: -14, width: 24, height: 8, background: "#14151a", transform: "rotate(45deg)", borderRadius: 4 } }) }),
        /* @__PURE__ */ jsx7("span", { style: { minWidth: 0, whiteSpace: "nowrap", overflow: "hidden" }, children: v.query }),
        /* @__PURE__ */ jsx7("span", { "aria-hidden": true, style: { flex: "none", width: 6, height: 62, background: b.statInk === b.ink ? "#14151a" : b.accent, marginLeft: -18 } })
      ] }),
      /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: fit(v.headline, 30, 116) }, children: v.headline })
    ] })
  },
  {
    id: "CN-016",
    name: "Plain offer",
    goal: "Product",
    slots: [
      { key: "eyebrow", label: "Small line on top", max: 30, value: "WEBSITES FOR B2B COMPANIES", required: true },
      { key: "headline", label: "Headline", max: 50, value: "A website that brings enquiries, not just visits.", required: true },
      { key: "button", label: "Button", max: 24, value: "Book a call", required: true }
    ],
    render: ({ b, v }) => /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: PAD, justifyContent: "space-between" }, children: [
      /* @__PURE__ */ jsx7("span", { style: { fontSize: 36, fontWeight: 700, letterSpacing: ".1em", color: b.statInk }, children: v.eyebrow }),
      /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: fit(v.headline, 28, 128) }, children: v.headline }),
      /* @__PURE__ */ jsx7("span", { style: { alignSelf: "flex-start", background: b.accent, color: b.onAccent, padding: "30px 54px", borderRadius: 20, fontSize: 54, fontWeight: 700 }, children: v.button })
    ] })
  },
  // From CN-017: 25 more, seven per goal (four for Contrast). Samples are examples to replace: reviews, prices and facts must be real.
  {
    id: "CN-017",
    name: "Client quote",
    goal: "Trust",
    note: "real client, with consent",
    slots: [
      { key: "quote", label: "What they said", max: 140, value: "[Your client\u2019s words, exactly as they wrote or said them.]", required: true },
      { key: "name", label: "Name", max: 30, value: "Alex Morgan", required: true },
      { key: "role", label: "Who they are", max: 40, value: "Founder, Your Company", required: true }
    ],
    render: ({ b, v }) => /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: PAD, justifyContent: "space-between" }, children: [
      /* @__PURE__ */ jsx7("div", { style: { fontSize: 300, lineHeight: 0.8, fontWeight: 700, color: b.statInk, fontFamily: "Georgia, serif", height: 170 }, children: "\u201C" }),
      /* @__PURE__ */ jsx7("div", { style: { fontSize: fit(v.quote, 70, 76), lineHeight: 1.22, fontWeight: 600, letterSpacing: "-.015em" }, children: v.quote }),
      /* @__PURE__ */ jsxs6("div", { children: [
        /* @__PURE__ */ jsx7("div", { style: { fontSize: 46, fontWeight: 700 }, children: v.name }),
        /* @__PURE__ */ jsx7("div", { style: { fontSize: 36, color: b.muted, marginTop: 8 }, children: v.role })
      ] })
    ] })
  },
  {
    id: "CN-018",
    name: "Star review",
    goal: "Trust",
    note: "real review, with consent",
    slots: [
      { key: "review", label: "Review", max: 130, value: "[The review, word for word.]", required: true },
      { key: "reviewer", label: "Reviewer", max: 30, value: "Alex Morgan", required: true },
      { key: "where", label: "Where it was left", max: 24, value: "Online review", required: true }
    ],
    render: ({ b, v }) => /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: PAD, justifyContent: "center", alignItems: "center", textAlign: "center" }, children: [
      /* @__PURE__ */ jsx7("div", { style: { fontSize: 120, letterSpacing: ".06em", color: b.statInk, fontFamily: SYSTEM, lineHeight: 1 }, children: "\u2605\u2605\u2605\u2605\u2605" }),
      /* @__PURE__ */ jsx7("div", { style: { fontSize: fit(v.review, 60, 74), lineHeight: 1.25, fontWeight: 600, marginTop: 56 }, children: v.review }),
      /* @__PURE__ */ jsx7("div", { style: { fontSize: 44, fontWeight: 700, marginTop: 56 }, children: v.reviewer }),
      /* @__PURE__ */ jsx7("div", { style: { fontSize: 34, color: b.muted, marginTop: 8 }, children: v.where })
    ] })
  },
  {
    id: "CN-019",
    name: "Three facts",
    goal: "Trust",
    note: "true facts only",
    slots: [
      { key: "title", label: "Title", max: 40, value: "Who looks after you", required: true },
      { key: "oneBig", label: "First fact, big", max: 6, value: "[year]", required: true },
      { key: "one", label: "First fact, words", max: 40, value: "the year the studio was founded", required: true },
      { key: "twoBig", label: "Second fact, big", max: 6, value: "[n]", required: true },
      { key: "two", label: "Second fact, words", max: 40, value: "websites delivered to small firms", required: true },
      { key: "threeBig", label: "Third fact, big", max: 6, value: "1", required: true },
      { key: "three", label: "Third fact, words", max: 40, value: "one point of contact, start to finish", required: true }
    ],
    render: ({ b, v }) => /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: PAD, justifyContent: "space-between" }, children: [
      /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: fit(v.title, 20, 104) }, children: v.title }),
      /* @__PURE__ */ jsx7("div", { children: [[v.oneBig, v.one], [v.twoBig, v.two], [v.threeBig, v.three]].map(([big, words], i) => /* @__PURE__ */ jsxs6("div", { style: { display: "flex", alignItems: "center", gap: 40, padding: "26px 0", borderTop: `4px solid ${b.bubble}` }, children: [
        /* @__PURE__ */ jsx7("span", { style: { ...tight, flex: "none", width: 300, fontSize: fit(big, 4, 120), color: b.statInk }, children: big }),
        /* @__PURE__ */ jsx7("span", { style: { fontSize: fit(words, 24, 50), lineHeight: 1.2 }, children: words })
      ] }, i)) })
    ] })
  },
  {
    id: "CN-020",
    name: "Portrait card",
    goal: "Trust",
    note: "real photo",
    slots: [
      { key: "photo", label: "Photo", max: 0, value: "", image: true },
      { key: "name", label: "Name", max: 30, value: "Laura B.", required: true },
      { key: "role", label: "Role", max: 40, value: "Freelance brand designer", required: true },
      { key: "line", label: "Line", max: 70, value: "I run your project myself, from first sketch to delivery.", required: true }
    ],
    render: ({ b, v, h }) => {
      const initials2 = v.name.replace(/^(avv|dott|ing|arch)\.?\s+/i, "").split(/\s+/).map((word) => word[0] ?? "").join("").slice(0, 2).toUpperCase();
      return /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: PAD, gap: 44 }, children: [
        /* @__PURE__ */ jsx7("div", { style: { flex: "none", height: Math.round(h * 0.5), borderRadius: 36, overflow: "hidden", background: b.bubble, display: "flex", alignItems: "center", justifyContent: "center" }, children: v.photo ? /* @__PURE__ */ jsx7("img", { src: v.photo, alt: "", style: { width: "100%", height: "100%", objectFit: "cover" } }) : /* @__PURE__ */ jsx7("span", { style: { fontSize: 200, fontWeight: 700, color: b.statInk }, children: initials2 }) }),
        /* @__PURE__ */ jsxs6("div", { children: [
          /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: fit(v.name, 20, 84) }, children: v.name }),
          /* @__PURE__ */ jsx7("div", { style: { fontSize: 38, color: b.statInk, fontWeight: 700, marginTop: 10 }, children: v.role }),
          /* @__PURE__ */ jsx7("div", { style: { fontSize: fit(v.line, 44, 48), lineHeight: 1.25, marginTop: 22 }, children: v.line })
        ] })
      ] });
    }
  },
  {
    id: "CN-021",
    name: "Question asked often",
    goal: "Trust",
    slots: [
      { key: "label", label: "Small label", max: 24, value: "FREQUENT QUESTION", required: true },
      { key: "question", label: "Question", max: 70, value: "Can I edit the site myself after launch?", required: true },
      { key: "answer", label: "Answer", max: 180, value: "Yes. You get a simple dashboard and an hour of training. For bigger changes, write to us and get a quote before any work starts.", required: true }
    ],
    render: ({ b, v }) => /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: PAD, justifyContent: "center", gap: 46 }, children: [
      /* @__PURE__ */ jsx7("span", { style: { alignSelf: "flex-start", fontSize: 34, fontWeight: 700, letterSpacing: ".08em", background: b.accent, color: b.onAccent, padding: "10px 22px" }, children: v.label }),
      /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: fit(v.question, 34, 96) }, children: v.question }),
      /* @__PURE__ */ jsx7("div", { style: { fontSize: fit(v.answer, 110, 50), lineHeight: 1.35, color: b.muted }, children: v.answer })
    ] })
  },
  {
    id: "CN-022",
    name: "Handwritten note",
    goal: "Trust",
    slots: [
      { key: "note", label: "Note", max: 120, value: "Thanks for trusting us with your project. We\u2019ll write every Friday, even when there\u2019s no news.", required: true },
      { key: "signature", label: "Signature", max: 30, value: "Laura", required: true },
      { key: "line", label: "Line under it", max: 50, value: "The little things get noticed.", required: true }
    ],
    render: ({ v, h }) => /* @__PURE__ */ jsxs6("div", { style: fill, children: [
      /* @__PURE__ */ jsxs6("div", { style: { position: "absolute", left: 100, right: 100, top: 70, height: Math.round(h * 0.6), boxSizing: "border-box", padding: "64px 70px", background: "#fbf8ef", color: "#23232a", transform: "rotate(-2deg)", boxShadow: "0 30px 80px rgba(0,0,0,.28)", fontFamily: "Georgia, serif", fontStyle: "italic", display: "flex", flexDirection: "column", justifyContent: "space-between" }, children: [
        /* @__PURE__ */ jsx7("div", { style: { fontSize: fit(v.note, 70, 60), lineHeight: 1.35 }, children: v.note }),
        /* @__PURE__ */ jsx7("div", { style: { alignSelf: "flex-end", fontSize: 64 }, children: v.signature })
      ] }),
      /* @__PURE__ */ jsx7("div", { style: { ...tight, position: "absolute", left: PAD, right: PAD, bottom: PAD, fontSize: fit(v.line, 26, 88) }, children: v.line })
    ] })
  },
  {
    id: "CN-023",
    name: "The source, word for word",
    goal: "Trust",
    note: "exact words, source required",
    slots: [
      { key: "quote", label: "The exact words", max: 200, value: "[Paste the exact sentence from the source here, word for word.]", required: true },
      { key: "source", label: "Source", max: 60, value: "Source: document, section", required: true },
      { key: "line", label: "Line", max: 40, value: "Quote it. Don\u2019t paraphrase.", required: true }
    ],
    render: ({ b, v }) => /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: PAD, justifyContent: "space-between" }, children: [
      /* @__PURE__ */ jsx7("div", { style: { fontSize: 34, fontWeight: 700, letterSpacing: ".08em", color: b.statInk }, children: v.source.toUpperCase() }),
      /* @__PURE__ */ jsxs6("div", { style: { fontFamily: "Georgia, serif", fontSize: fit(v.quote, 80, 82), lineHeight: 1.25 }, children: [
        "\u201C",
        v.quote,
        "\u201D"
      ] }),
      /* @__PURE__ */ jsx7("div", { style: { borderLeft: `12px solid ${b.accent}`, paddingLeft: 30, fontSize: fit(v.line, 20, 64), fontWeight: 700 }, children: v.line })
    ] })
  },
  {
    id: "CN-024",
    name: "Warning tape",
    goal: "Attention",
    slots: [
      { key: "tape", label: "Tape word", max: 14, value: "WARNING", required: true },
      { key: "headline", label: "Headline", max: 60, value: "Is your biggest client half your revenue?", required: true },
      { key: "line", label: "Line", max: 70, value: "If they leave, half your business leaves too. Plan for it today.", required: true }
    ],
    render: ({ b, v }) => {
      const tape = (angle, top) => /* @__PURE__ */ jsx7("div", { style: { position: "absolute", left: -120, right: -120, top, transform: `rotate(${angle}deg)`, background: b.accent, color: b.onAccent, borderTop: "18px dashed #14151a", borderBottom: "18px dashed #14151a", padding: "14px 0", fontSize: 64, fontWeight: 700, letterSpacing: ".12em", whiteSpace: "nowrap", overflow: "hidden", textAlign: "center" }, children: Array(6).fill(v.tape).join("  \xB7  ") });
      return /* @__PURE__ */ jsxs6("div", { style: fill, children: [
        tape(-7, 90),
        tape(5, 270),
        /* @__PURE__ */ jsxs6("div", { style: { position: "absolute", left: PAD, right: PAD, bottom: PAD }, children: [
          /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: fit(v.headline, 30, 108) }, children: v.headline }),
          /* @__PURE__ */ jsx7("div", { style: { fontSize: fit(v.line, 50, 48), lineHeight: 1.25, color: b.muted, marginTop: 26 }, children: v.line })
        ] })
      ] });
    }
  },
  {
    id: "CN-025",
    name: "Fill the blank",
    goal: "Attention",
    note: "___ is the blank",
    slots: [
      { key: "sentence", label: "Sentence with ___", max: 70, value: "A quote without ___ is just a promise.", required: true },
      { key: "answer", label: "The answer", max: 70, value: "The answer: a delivery date. Always add one.", required: true }
    ],
    render: ({ b, v }) => /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: PAD, justifyContent: "center", gap: 70 }, children: [
      /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: fit(v.sentence, 34, 116), lineHeight: 1.2 }, children: v.sentence.split("___").map((part, i) => /* @__PURE__ */ jsxs6("span", { children: [
        i > 0 && /* @__PURE__ */ jsx7("span", { style: { display: "inline-block", width: 260, borderBottom: `12px solid ${b.statInk}`, margin: "0 .15em", verticalAlign: "baseline" } }),
        part
      ] }, i)) }),
      /* @__PURE__ */ jsx7("div", { style: { fontSize: fit(v.answer, 40, 50), color: b.muted, lineHeight: 1.25 }, children: v.answer })
    ] })
  },
  {
    id: "CN-026",
    name: "Poll: A or B",
    goal: "Attention",
    slots: [
      { key: "question", label: "Question", max: 60, value: "A client asks for \u201Ca quick change\u201D. What do you do?", required: true },
      { key: "a", label: "Answer A", max: 30, value: "Just do it", required: true },
      { key: "b", label: "Answer B", max: 30, value: "Send a quote", required: true },
      { key: "line", label: "Line", max: 40, value: "Answer in the comments.", required: true }
    ],
    render: ({ b, v }) => /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: PAD, justifyContent: "space-between" }, children: [
      /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: fit(v.question, 30, 104) }, children: v.question }),
      /* @__PURE__ */ jsx7("div", { style: { display: "flex", flexDirection: "column", gap: 28 }, children: [["A", v.a], ["B", v.b]].map(([letter, text2]) => /* @__PURE__ */ jsxs6("div", { style: { display: "flex", alignItems: "center", gap: 34, background: b.bubble, borderRadius: 28, padding: "30px 36px" }, children: [
        /* @__PURE__ */ jsx7("span", { style: { flex: "none", width: 92, height: 92, borderRadius: "50%", background: b.accent, color: b.onAccent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 52, fontWeight: 700, fontFamily: SYSTEM }, children: letter }),
        /* @__PURE__ */ jsx7("span", { style: { fontSize: fit(text2, 20, 58), fontWeight: 600 }, children: text2 })
      ] }, letter)) }),
      /* @__PURE__ */ jsx7("div", { style: { fontSize: 40, color: b.muted }, children: v.line })
    ] })
  },
  {
    id: "CN-027",
    name: "Sticky note",
    goal: "Attention",
    slots: [
      { key: "note", label: "Note", max: 60, value: "Send the quote by Friday!", required: true },
      { key: "line", label: "Line", max: 60, value: "If sticky notes are your system, let\u2019s talk.", required: true }
    ],
    render: ({ v, h }) => {
      const side = Math.min(640, h - 330);
      return /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: PAD, alignItems: "center", justifyContent: "space-between" }, children: [
        /* @__PURE__ */ jsx7("div", { style: { width: side, height: side, flex: "none", boxSizing: "border-box", padding: 56, background: "#ffe066", color: "#1d1d1f", transform: "rotate(3deg)", boxShadow: "0 30px 70px rgba(0,0,0,.3)", display: "flex", alignItems: "center", fontFamily: "Georgia, serif", fontStyle: "italic", fontSize: fit(v.note, 30, Math.round(side / 7.5)), lineHeight: 1.2 }, children: v.note }),
        /* @__PURE__ */ jsx7("div", { style: { ...tight, alignSelf: "stretch", fontSize: fit(v.line, 34, 76) }, children: v.line })
      ] });
    }
  },
  {
    id: "CN-028",
    name: "One giant word",
    goal: "Attention",
    slots: [
      { key: "word", label: "Word", max: 12, value: "Unpaid.", required: true },
      { key: "line", label: "Line", max: 70, value: "The word nobody wants on the books. Avoid it by chasing early.", required: true }
    ],
    render: ({ b, v }) => /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: PAD, justifyContent: "space-between" }, children: [
      /* @__PURE__ */ jsx7("span", { style: { fontSize: 36, fontWeight: 700 }, children: b.name }),
      /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: Math.min(300, Math.round(1560 / Math.max(v.word.length, 1))), lineHeight: 0.95, color: b.statInk }, children: v.word }),
      /* @__PURE__ */ jsx7("div", { style: { fontSize: fit(v.line, 50, 54), lineHeight: 1.25 }, children: v.line })
    ] })
  },
  {
    id: "CN-029",
    name: "Clause under the highlighter",
    goal: "Attention",
    slots: [
      { key: "heading", label: "Clause heading", max: 30, value: "SECTION 7 \xB7 CANCELLATION", required: true },
      { key: "before", label: "Text before", max: 110, value: "The client may cancel the subscription by giving written notice.", required: true },
      { key: "marked", label: "Highlighted text", max: 90, value: "Notice must be given 90 days before the yearly renewal.", required: true },
      { key: "line", label: "Line", max: 40, value: "These are the lines that matter.", required: true }
    ],
    render: ({ b, v }) => /* @__PURE__ */ jsxs6("div", { style: fill, children: [
      /* @__PURE__ */ jsxs6("div", { style: { position: "absolute", left: 90, right: 90, top: 70, boxSizing: "border-box", padding: "60px 64px", background: "#f6f3ea", color: "#24242a", fontFamily: "Georgia, serif", fontSize: 44, lineHeight: 1.55, transform: "rotate(-1deg)", boxShadow: "0 30px 80px rgba(0,0,0,.25)" }, children: [
        /* @__PURE__ */ jsx7("div", { style: { fontWeight: 700, marginBottom: 26 }, children: v.heading }),
        v.before,
        " ",
        /* @__PURE__ */ jsx7("span", { style: { background: b.accent, color: b.onAccent, padding: "0 .12em", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }, children: v.marked })
      ] }),
      /* @__PURE__ */ jsx7("div", { style: { ...tight, position: "absolute", left: PAD, right: PAD, bottom: PAD, fontSize: fit(v.line, 24, 84) }, children: v.line })
    ] })
  },
  {
    id: "CN-030",
    name: "Comment the word",
    goal: "Attention",
    note: "keyword reply",
    slots: [
      { key: "lead", label: "Line on top", max: 60, value: "Want the first-call checklist?", required: true },
      { key: "keyword", label: "Keyword", max: 14, value: "CHECKLIST", required: true },
      { key: "line", label: "Line under it", max: 70, value: "Comment the word and we\u2019ll send it to you by DM.", required: true }
    ],
    render: ({ b, v }) => /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: PAD, justifyContent: "space-between" }, children: [
      /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: fit(v.lead, 30, 92) }, children: v.lead }),
      /* @__PURE__ */ jsxs6("div", { style: { display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 30 }, children: [
        /* @__PURE__ */ jsx7("span", { style: { fontSize: 120, lineHeight: 1, color: b.statInk, fontFamily: SYSTEM }, children: "\u2193" }),
        /* @__PURE__ */ jsx7("span", { style: { border: `12px solid ${b.accent}`, padding: "26px 46px", fontSize: Math.min(120, Math.round(960 / Math.max(v.keyword.length, 1))), fontWeight: 700, letterSpacing: ".04em", whiteSpace: "nowrap", maxWidth: "100%", boxSizing: "border-box" }, children: v.keyword })
      ] }),
      /* @__PURE__ */ jsx7("div", { style: { fontSize: fit(v.line, 50, 48), lineHeight: 1.25, color: b.muted }, children: v.line })
    ] })
  },
  {
    id: "CN-031",
    name: "Price card",
    goal: "Product",
    note: "real price",
    slots: [
      { key: "name", label: "What it is", max: 30, value: "Website audit", required: true },
      { key: "price", label: "Price", max: 10, value: "\u20AC \u2014", required: true },
      { key: "unit", label: "Next to the price", max: 20, value: "+ VAT", required: true },
      { key: "one", label: "Included", max: 34, value: "A one-hour call with us", required: true },
      { key: "two", label: "Included", max: 34, value: "Review of your site and ads", required: true },
      { key: "three", label: "Included", max: 34, value: "A written 5-point plan", required: true },
      { key: "button", label: "Button", max: 24, value: "Book now", required: true }
    ],
    render: ({ b, v }) => /* @__PURE__ */ jsx7("div", { style: { ...fill, padding: 70 }, children: /* @__PURE__ */ jsxs6("div", { style: { flex: 1, boxSizing: "border-box", background: b.bubble, borderRadius: 44, padding: 60, display: "flex", flexDirection: "column", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ jsxs6("div", { children: [
        /* @__PURE__ */ jsx7("div", { style: { fontSize: fit(v.name, 22, 56), fontWeight: 700 }, children: v.name }),
        /* @__PURE__ */ jsxs6("div", { style: { display: "flex", alignItems: "baseline", gap: 20, marginTop: 14 }, children: [
          /* @__PURE__ */ jsx7("span", { style: { ...tight, fontSize: fit(v.price, 6, 170), color: b.statInk }, children: v.price }),
          /* @__PURE__ */ jsx7("span", { style: { fontSize: 40, color: b.muted }, children: v.unit })
        ] })
      ] }),
      /* @__PURE__ */ jsx7("div", { style: { display: "flex", flexDirection: "column", gap: 18 }, children: [v.one, v.two, v.three].map((text2, i) => /* @__PURE__ */ jsxs6("div", { style: { fontSize: fit(text2, 26, 46) }, children: [
        /* @__PURE__ */ jsx7("span", { style: { color: b.statInk, fontWeight: 700, fontFamily: SYSTEM }, children: "\u2713 " }),
        text2
      ] }, i)) }),
      /* @__PURE__ */ jsx7("span", { style: { alignSelf: "stretch", textAlign: "center", background: b.accent, color: b.onAccent, padding: "26px 0", borderRadius: 20, fontSize: 50, fontWeight: 700 }, children: v.button })
    ] }) })
  },
  {
    id: "CN-032",
    name: "Four features",
    goal: "Product",
    slots: [
      { key: "headline", label: "Headline", max: 40, value: "What\u2019s on your board", required: true },
      { key: "one", label: "Feature", max: 26, value: "Project status", required: true },
      { key: "two", label: "Feature", max: 26, value: "Approved files", required: true },
      { key: "three", label: "Feature", max: 26, value: "Next deliveries", required: true },
      { key: "four", label: "Feature", max: 26, value: "Invoices", required: true }
    ],
    render: ({ b, v }) => /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: PAD, gap: 44 }, children: [
      /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: fit(v.headline, 22, 96) }, children: v.headline }),
      /* @__PURE__ */ jsx7("div", { style: { flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr", gap: 26 }, children: [v.one, v.two, v.three, v.four].map((text2, i) => /* @__PURE__ */ jsxs6("div", { style: { background: b.bubble, borderRadius: 30, padding: 40, display: "flex", flexDirection: "column", justifyContent: "space-between" }, children: [
        /* @__PURE__ */ jsxs6("span", { style: { fontSize: 40, fontWeight: 700, color: b.statInk }, children: [
          "0",
          i + 1
        ] }),
        /* @__PURE__ */ jsx7("span", { style: { ...tight, fontSize: fit(text2, 16, 54), fontWeight: 600 }, children: text2 })
      ] }, i)) })
    ] })
  },
  {
    id: "CN-033",
    name: "Browser window",
    goal: "Product",
    note: "real screenshot or the page line",
    slots: [
      { key: "url", label: "Address", max: 36, value: "example-studio.com", required: true },
      { key: "page", label: "Line on the page", max: 50, value: "Book a 20-minute call.", required: true },
      { key: "headline", label: "Headline", max: 60, value: "The new site does one thing: gets you calls.", required: true },
      { key: "screen", label: "Screenshot", max: 0, value: "", image: true }
    ],
    render: ({ b, v, h }) => /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: 70, gap: 50 }, children: [
      /* @__PURE__ */ jsxs6("div", { style: { flex: "none", height: Math.round(h * 0.56), borderRadius: 28, overflow: "hidden", background: "#ffffff", color: "#14151a", boxShadow: "0 30px 90px rgba(0,0,0,.3)", fontFamily: SYSTEM, display: "flex", flexDirection: "column" }, children: [
        /* @__PURE__ */ jsxs6("div", { style: { flex: "none", display: "flex", alignItems: "center", gap: 14, padding: "22px 28px", background: "#ecebe6" }, children: [
          ["#ff5f57", "#febc2e", "#28c840"].map((color) => /* @__PURE__ */ jsx7("span", { style: { width: 22, height: 22, borderRadius: "50%", background: color } }, color)),
          /* @__PURE__ */ jsx7("span", { style: { marginLeft: 20, flex: 1, background: "#ffffff", borderRadius: 999, padding: "8px 26px", fontSize: 30, color: "#55565c", whiteSpace: "nowrap", overflow: "hidden" }, children: v.url })
        ] }),
        v.screen ? /* @__PURE__ */ jsx7("img", { src: v.screen, alt: "", style: { display: "block", width: "100%", flex: 1, objectFit: "cover", objectPosition: "top" } }) : /* @__PURE__ */ jsxs6("div", { style: { flex: 1, padding: "0 60px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 34 }, children: [
          /* @__PURE__ */ jsx7("div", { style: { fontSize: fit(v.page, 26, 70), fontWeight: 700, letterSpacing: "-.02em", lineHeight: 1.1 }, children: v.page }),
          /* @__PURE__ */ jsx7("span", { style: { alignSelf: "flex-start", background: b.accent, color: b.onAccent, padding: "18px 34px", borderRadius: 14, fontSize: 34, fontWeight: 700 }, children: "Book the call" })
        ] })
      ] }),
      /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: fit(v.headline, 34, 84) }, children: v.headline })
    ] })
  },
  {
    id: "CN-034",
    name: "Phone with the app",
    goal: "Product",
    note: "real screenshot",
    slots: [
      { key: "headline", label: "Headline", max: 50, value: "Your project, in your pocket.", required: true },
      { key: "sub", label: "Line", max: 80, value: "Status, files and deadlines, up to date.", required: true },
      { key: "screen", label: "Screenshot", max: 0, value: "", image: true }
    ],
    render: ({ b, v, h }) => {
      const phoneH = Math.min(860, h - 120), phoneW = Math.round(phoneH * 0.48);
      return /* @__PURE__ */ jsxs6("div", { style: fill, children: [
        /* @__PURE__ */ jsxs6("div", { style: { position: "absolute", left: PAD, top: 0, bottom: 0, width: 1080 - phoneW - PAD - 140, display: "flex", flexDirection: "column", justifyContent: "center", gap: 30 }, children: [
          /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: fit(v.headline, 16, 96) }, children: v.headline }),
          /* @__PURE__ */ jsx7("div", { style: { fontSize: fit(v.sub, 40, 44), lineHeight: 1.3, color: b.muted }, children: v.sub })
        ] }),
        /* @__PURE__ */ jsx7("div", { style: { position: "absolute", right: 70, top: Math.round((h - phoneH) / 2), width: phoneW, height: phoneH, boxSizing: "border-box", border: "16px solid #121214", borderRadius: 64, overflow: "hidden", background: "#ffffff", color: "#14151a", boxShadow: "0 30px 90px rgba(0,0,0,.35)", fontFamily: SYSTEM }, children: v.screen ? /* @__PURE__ */ jsx7("img", { src: v.screen, alt: "", style: { width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" } }) : /* @__PURE__ */ jsxs6("div", { style: { padding: "70px 28px", fontSize: 26 }, children: [
          /* @__PURE__ */ jsx7("div", { style: { fontWeight: 700, fontSize: 34, marginBottom: 20 }, children: "Your project" }),
          SAMPLE_ROWS.map(([what, when]) => /* @__PURE__ */ jsxs6("div", { style: { padding: "16px 0", borderTop: "2px solid #e6e4dd" }, children: [
            /* @__PURE__ */ jsx7("div", { children: what }),
            /* @__PURE__ */ jsx7("div", { style: { color: "#77787d", marginTop: 4 }, children: when })
          ] }, what))
        ] }) })
      ] });
    }
  },
  {
    id: "CN-035",
    name: "Inbox",
    goal: "Product",
    slots: [
      { key: "one", label: "First email", max: 44, value: "October invoice", required: true },
      { key: "two", label: "Highlighted email", max: 44, value: "Your project: today\u2019s update", required: true },
      { key: "three", label: "Third email", max: 44, value: "Reminder: approve the drafts by Thursday", required: true },
      { key: "headline", label: "Headline", max: 60, value: "One email every Friday. No more \u201Cwhere are we at?\u201D", required: true }
    ],
    render: ({ b, v }) => /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: 70, justifyContent: "space-between" }, children: [
      /* @__PURE__ */ jsx7("div", { style: { background: "#ffffff", color: "#14151a", borderRadius: 34, overflow: "hidden", fontFamily: SYSTEM, boxShadow: "0 30px 90px rgba(0,0,0,.28)" }, children: [v.one, v.two, v.three].map((subject, i) => /* @__PURE__ */ jsxs6("div", { style: { display: "flex", alignItems: "center", gap: 26, padding: "34px 40px", borderTop: i ? "2px solid #ecebe6" : "none", borderLeft: `14px solid ${i === 1 ? b.accent : "transparent"}`, background: i === 1 ? "#fbfaf5" : "#ffffff" }, children: [
        /* @__PURE__ */ jsx7("span", { style: { flex: "none", width: 64, height: 64, borderRadius: "50%", background: i === 1 ? b.accent : "#e6e4dd", color: b.onAccent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, fontWeight: 700 }, children: i === 1 ? b.name.slice(0, 1) : "" }),
        /* @__PURE__ */ jsx7("span", { style: { minWidth: 0, fontSize: 40, fontWeight: i === 1 ? 700 : 400, color: i === 1 ? "#14151a" : "#6d6e73", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: subject })
      ] }, i)) }),
      /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: fit(v.headline, 36, 88) }, children: v.headline })
    ] })
  },
  {
    id: "CN-036",
    name: "Voucher",
    goal: "Product",
    note: "real offer and date",
    slots: [
      { key: "offer", label: "Offer", max: 40, value: "Free first call", required: true },
      { key: "detail", label: "Detail", max: 70, value: "Thirty minutes to find where your site loses clients.", required: true },
      { key: "code", label: "Code or word", max: 12, value: "FIRST", required: true },
      { key: "until", label: "Valid until", max: 30, value: "Valid until [date]", required: true }
    ],
    render: ({ b, v }) => /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: 70, justifyContent: "center", gap: 50 }, children: [
      /* @__PURE__ */ jsxs6("div", { style: { position: "relative", display: "flex", minHeight: 480, background: b.accent, color: b.onAccent, borderRadius: 30 }, children: [
        /* @__PURE__ */ jsxs6("div", { style: { flex: 1, padding: 54, display: "flex", flexDirection: "column", justifyContent: "space-between" }, children: [
          /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: fit(v.offer, 20, 84) }, children: v.offer }),
          /* @__PURE__ */ jsx7("div", { style: { fontSize: fit(v.detail, 40, 40), lineHeight: 1.3 }, children: v.detail })
        ] }),
        /* @__PURE__ */ jsx7("div", { style: { flex: "none", width: 220, borderLeft: `8px dashed ${b.onAccent}`, display: "flex", alignItems: "center", justifyContent: "center" }, children: /* @__PURE__ */ jsx7("span", { style: { transform: "rotate(-90deg)", whiteSpace: "nowrap", fontSize: Math.min(76, Math.round(700 / Math.max(v.code.length, 1))), fontWeight: 700, letterSpacing: ".1em", fontFamily: SYSTEM }, children: v.code }) }),
        [-36, null].map((top, i) => /* @__PURE__ */ jsx7("span", { style: { position: "absolute", right: 220 - 32, ...top === null ? { bottom: -36 } : { top }, width: 72, height: 72, borderRadius: "50%", background: b.bg } }, i))
      ] }),
      /* @__PURE__ */ jsx7("div", { style: { fontSize: 40, color: b.muted }, children: v.until })
    ] })
  },
  {
    id: "CN-037",
    name: "Timeline",
    goal: "Product",
    slots: [
      { key: "headline", label: "Headline", max: 40, value: "Your site, in four steps", required: true },
      { key: "d1", label: "When", max: 12, value: "Day 1", required: true },
      { key: "t1", label: "What happens", max: 34, value: "Kickoff call and materials", required: true },
      { key: "d2", label: "When", max: 12, value: "Week 1", required: true },
      { key: "t2", label: "What happens", max: 34, value: "Structure and first drafts", required: true },
      { key: "d3", label: "When", max: 12, value: "Week 3", required: true },
      { key: "t3", label: "What happens", max: 34, value: "Build and revisions", required: true },
      { key: "d4", label: "When", max: 12, value: "Month 1", required: true },
      { key: "t4", label: "What happens", max: 34, value: "Live, with a month of support", required: true }
    ],
    render: ({ b, v }) => /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: PAD, justifyContent: "space-between" }, children: [
      /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: fit(v.headline, 24, 92) }, children: v.headline }),
      /* @__PURE__ */ jsxs6("div", { style: { position: "relative", paddingLeft: 70 }, children: [
        /* @__PURE__ */ jsx7("span", { style: { position: "absolute", left: 17, top: 24, bottom: 24, width: 6, background: b.bubble } }),
        [[v.d1, v.t1], [v.d2, v.t2], [v.d3, v.t3], [v.d4, v.t4]].map(([when, what], i) => /* @__PURE__ */ jsxs6("div", { style: { position: "relative", padding: "20px 0" }, children: [
          /* @__PURE__ */ jsx7("span", { style: { position: "absolute", left: -70, top: 28, width: 40, height: 40, borderRadius: "50%", background: i === 0 ? b.accent : b.bg, border: `6px solid ${b.accent}`, boxSizing: "border-box" } }),
          /* @__PURE__ */ jsx7("div", { style: { fontSize: 34, fontWeight: 700, color: b.statInk }, children: when }),
          /* @__PURE__ */ jsx7("div", { style: { fontSize: fit(what, 24, 54), fontWeight: 600, marginTop: 4 }, children: what })
        ] }, i))
      ] })
    ] })
  },
  {
    id: "CN-038",
    name: "Us and the others",
    goal: "Contrast",
    note: "true claims only",
    slots: [
      { key: "headline", label: "Headline", max: 50, value: "Not every agency works like this.", required: true },
      { key: "them", label: "Their column", max: 12, value: "Usually", required: true },
      { key: "us", label: "Your column", max: 12, value: "With us", required: true },
      { key: "one", label: "Row", max: 30, value: "Written quote", required: true },
      { key: "two", label: "Row", max: 30, value: "Weekly updates", required: true },
      { key: "three", label: "Row", max: 30, value: "Files always online", required: true }
    ],
    render: ({ b, v }) => {
      const cell = { flex: "none", width: 190, textAlign: "center", fontFamily: SYSTEM };
      return /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: PAD, justifyContent: "space-between" }, children: [
        /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: fit(v.headline, 28, 96) }, children: v.headline }),
        /* @__PURE__ */ jsxs6("div", { children: [
          /* @__PURE__ */ jsxs6("div", { style: { display: "flex", alignItems: "center", paddingBottom: 18, fontSize: 34, fontWeight: 700 }, children: [
            /* @__PURE__ */ jsx7("span", { style: { flex: 1 } }),
            /* @__PURE__ */ jsx7("span", { style: { ...cell, color: b.muted }, children: v.them }),
            /* @__PURE__ */ jsx7("span", { style: { ...cell, color: b.statInk }, children: v.us })
          ] }),
          [v.one, v.two, v.three].map((row, i) => /* @__PURE__ */ jsxs6("div", { style: { display: "flex", alignItems: "center", padding: "30px 0", borderTop: `4px solid ${b.bubble}` }, children: [
            /* @__PURE__ */ jsx7("span", { style: { flex: 1, fontSize: fit(row, 22, 50), fontWeight: 600 }, children: row }),
            /* @__PURE__ */ jsx7("span", { style: { ...cell, fontSize: 70, color: b.muted }, children: "\u2717" }),
            /* @__PURE__ */ jsx7("span", { style: { ...cell, fontSize: 70, color: b.statInk, fontWeight: 700 }, children: "\u2713" })
          ] }, i))
        ] })
      ] });
    }
  },
  {
    id: "CN-039",
    name: "From chaos to order",
    goal: "Contrast",
    slots: [
      { key: "headline", label: "Headline", max: 60, value: "Where are your company\u2019s files today?", required: true },
      { key: "from", label: "Left end", max: 14, value: "CHAOS", required: true },
      { key: "to", label: "Right end", max: 14, value: "ORDER", required: true },
      { key: "now", label: "Marker, now", max: 20, value: "Today", required: true },
      { key: "then", label: "Marker, after", max: 20, value: "In a month", required: true }
    ],
    render: ({ b, v }) => {
      const marker = (at, label, on) => /* @__PURE__ */ jsxs6("div", { style: { position: "absolute", left: at, top: -34, transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center" }, children: [
        /* @__PURE__ */ jsx7("span", { style: { width: 96, height: 96, borderRadius: "50%", background: on ? b.accent : b.bg, border: `10px solid ${on ? b.accent : b.muted}`, boxSizing: "border-box" } }),
        /* @__PURE__ */ jsx7("span", { style: { marginTop: 20, fontSize: 40, fontWeight: 700, whiteSpace: "nowrap", color: on ? b.statInk : b.muted }, children: label })
      ] });
      return /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: PAD, justifyContent: "space-between" }, children: [
        /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: fit(v.headline, 30, 100) }, children: v.headline }),
        /* @__PURE__ */ jsxs6("div", { style: { paddingBottom: 110 }, children: [
          /* @__PURE__ */ jsxs6("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 38, fontWeight: 700, letterSpacing: ".08em", marginBottom: 60 }, children: [
            /* @__PURE__ */ jsx7("span", { style: { color: b.muted }, children: v.from }),
            /* @__PURE__ */ jsx7("span", { style: { color: b.statInk }, children: v.to })
          ] }),
          /* @__PURE__ */ jsxs6("div", { style: { position: "relative", height: 28, borderRadius: 14, background: `linear-gradient(90deg, ${b.bubble}, ${b.accent})` }, children: [
            marker("12%", v.now, false),
            marker("88%", v.then, true)
          ] })
        ] })
      ] });
    }
  },
  {
    id: "CN-040",
    name: "Wrong way, right way",
    goal: "Contrast",
    slots: [
      { key: "wrongLabel", label: "Wrong label", max: 14, value: "NOT LIKE THIS", required: true },
      { key: "wrong", label: "Wrong way", max: 60, value: "Starting work without a signed quote.", required: true },
      { key: "rightLabel", label: "Right label", max: 14, value: "LIKE THIS", required: true },
      { key: "right", label: "Right way", max: 60, value: "Putting what, when and how much in writing.", required: true }
    ],
    render: ({ b, v }) => /* @__PURE__ */ jsx7("div", { style: { ...fill, padding: PAD, justifyContent: "center", gap: 70 }, children: [[v.wrongLabel, v.wrong, false], [v.rightLabel, v.right, true]].map(([label, text2, good], i) => /* @__PURE__ */ jsxs6("div", { style: { display: "flex", gap: 40, alignItems: "flex-start" }, children: [
      /* @__PURE__ */ jsx7("span", { style: { flex: "none", width: 130, height: 130, borderRadius: "50%", background: good ? b.accent : b.bubble, color: good ? b.onAccent : b.muted, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 76, fontWeight: 700, fontFamily: SYSTEM }, children: good ? "\u2713" : "\u2717" }),
      /* @__PURE__ */ jsxs6("div", { style: { minWidth: 0 }, children: [
        /* @__PURE__ */ jsx7("div", { style: { fontSize: 36, fontWeight: 700, letterSpacing: ".08em", color: good ? b.statInk : b.muted }, children: label }),
        /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: fit(String(text2), 30, 70), marginTop: 12, color: good ? b.ink : b.muted }, children: text2 })
      ] })
    ] }, i)) })
  },
  {
    id: "CN-041",
    name: "Was, now",
    goal: "Contrast",
    note: "real prices only",
    slots: [
      { key: "what", label: "What it is", max: 40, value: "Company website redesign", required: true },
      { key: "was", label: "Price before", max: 10, value: "\u20AC \u2014", required: true },
      { key: "now", label: "Price now", max: 10, value: "\u20AC \u2014", required: true },
      { key: "why", label: "Why, until when", max: 60, value: "For bookings made by Friday.", required: true }
    ],
    render: ({ b, v }) => /* @__PURE__ */ jsxs6("div", { style: { ...fill, padding: PAD, justifyContent: "space-between" }, children: [
      /* @__PURE__ */ jsx7("div", { style: { fontSize: fit(v.what, 26, 64), fontWeight: 700, lineHeight: 1.15 }, children: v.what }),
      /* @__PURE__ */ jsxs6("div", { children: [
        /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: fit(v.was, 6, 130), color: b.muted, textDecoration: "line-through", textDecorationThickness: 12, textDecorationColor: b.statInk }, children: v.was }),
        /* @__PURE__ */ jsx7("div", { style: { ...tight, fontSize: fit(v.now, 6, 260), color: b.statInk, lineHeight: 0.95 }, children: v.now })
      ] }),
      /* @__PURE__ */ jsx7("div", { style: { fontSize: fit(v.why, 40, 46), lineHeight: 1.25 }, children: v.why })
    ] })
  },
  ...MORE_CONCEPTS,
  ...EXTRA_CONCEPTS,
  ...BEST_CONCEPTS,
  ...MORE2_CONCEPTS,
  ...LAST_CONCEPTS
];
var defaults = (concept) => Object.fromEntries(concept.slots.map((slot) => [slot.key, slot.value]));
var GOALS = ["Trust", "Attention", "Product", "Contrast", "Offer", "Teach"];

// src/slides.tsx
import { Fragment as Fragment4, jsx as jsx8, jsxs as jsxs7 } from "react/jsx-runtime";
var PAD2 = 84;
var whole = { position: "absolute", inset: 0 };
var box2 = { ...whole, boxSizing: "border-box", display: "flex", flexDirection: "column", padding: PAD2 };
var title = { lineHeight: 1.04, letterSpacing: "-.025em", fontWeight: 700 };
var grow = /* @__PURE__ */ jsx8("div", { style: { flex: 1 } });
var backdrop = (photo, b) => photo ? /* @__PURE__ */ jsxs7(Fragment4, { children: [
  /* @__PURE__ */ jsx8("img", { src: photo, alt: "", style: { ...whole, width: "100%", height: "100%", objectFit: "cover" } }),
  /* @__PURE__ */ jsx8("div", { style: { ...whole, background: b.bg, opacity: 0.62 } })
] }) : null;
var foot = (b, right, color = b.muted) => /* @__PURE__ */ jsxs7("div", { style: { display: "flex", justifyContent: "space-between", alignSelf: "stretch", fontSize: 30, color, marginTop: 48 }, children: [
  /* @__PURE__ */ jsx8("span", { children: b.name }),
  /* @__PURE__ */ jsx8("span", { children: right })
] });
var count = (page, pages) => page && pages ? `${page}/${pages}` : "";
var W4 = 1080;
var soft3 = (b, pct2) => `color-mix(in srgb, ${b.ink} ${pct2}%, ${b.bg})`;
var caps2 = { fontSize: 28, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase" };
var list2 = (s) => (s ?? "").split(";").map((x) => x.trim()).filter(Boolean);
var Arrow2 = ({ size: size2, color }) => /* @__PURE__ */ jsx8("svg", { width: size2, height: size2, viewBox: "0 0 24 24", fill: "none", stroke: color, strokeWidth: "2.6", strokeLinecap: "round", strokeLinejoin: "round", style: { flex: "none" }, children: /* @__PURE__ */ jsx8("path", { d: "M4 12h15M13 6l6 6-6 6" }) });
var underline = (t, b) => t.split(/\*(.+?)\*/).map((part, i) => i % 2 ? /* @__PURE__ */ jsx8("span", { style: { backgroundImage: `linear-gradient(${b.accent}, ${b.accent})`, backgroundRepeat: "no-repeat", backgroundSize: "100% .13em", backgroundPosition: "0 96%", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }, children: part }, i) : /* @__PURE__ */ jsx8("span", { children: part }, i));
var Screen = ({ b }) => /* @__PURE__ */ jsxs7("div", { style: { position: "absolute", inset: 0, color: "#14151a", fontFamily: "Geist, system-ui, sans-serif", display: "flex", flexDirection: "column" }, children: [
  /* @__PURE__ */ jsxs7("div", { style: { height: 58, flex: "none", background: "#eef0f3", display: "flex", alignItems: "center", gap: 12, padding: "0 26px" }, children: [
    ["#ff6159", "#ffbd2e", "#28c941"].map((c) => /* @__PURE__ */ jsx8("span", { style: { width: 18, height: 18, borderRadius: "50%", background: c } }, c)),
    /* @__PURE__ */ jsx8("span", { style: { marginLeft: 18, background: "#fff", borderRadius: 999, padding: "4px 22px", fontSize: 24, color: "#6b7280" }, children: "your-site.com" })
  ] }),
  /* @__PURE__ */ jsxs7("div", { style: { flex: 1, minHeight: 0, display: "flex", gap: 30, padding: "28px 34px" }, children: [
    /* @__PURE__ */ jsxs7("div", { style: { flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 14 }, children: [
      /* @__PURE__ */ jsx8("span", { style: { fontSize: 40, fontWeight: 700, lineHeight: 1.1 }, children: "Your screenshot goes here" }),
      /* @__PURE__ */ jsx8("span", { style: { fontSize: 26, color: "#6b7280", lineHeight: 1.3 }, children: "Add it to the picture slot. Blur client data." }),
      /* @__PURE__ */ jsxs7("span", { style: { position: "relative", alignSelf: "flex-start", marginTop: 8, background: b.accent, color: b.onAccent, borderRadius: 14, padding: "14px 30px", fontSize: 28, fontWeight: 700, boxShadow: "0 0 0 3px #14151a" }, children: [
        "Continue",
        /* @__PURE__ */ jsx8("svg", { width: "50", height: "50", viewBox: "0 0 24 24", style: { position: "absolute", right: -26, bottom: -30 }, children: /* @__PURE__ */ jsx8("path", { d: "M5 3l14 8-6 1.5L10 19z", fill: "#14151a", stroke: "#fff", strokeWidth: "1.4", strokeLinejoin: "round" }) })
      ] })
    ] }),
    /* @__PURE__ */ jsx8("div", { style: { width: "44%", flex: "none", borderRadius: 18, overflow: "hidden", background: b.bg, padding: 14, boxSizing: "border-box", display: "flex" }, children: /* @__PURE__ */ jsx8(Stage, { b, label: "Picture" }) })
  ] })
] });
var PHOTO = { key: "photo", label: "Picture behind", max: 0, value: "", image: true };
var POINT_SLOTS = [
  { key: "title", label: "Title", max: 60, value: "You send it without a deadline", required: true },
  { key: "text", label: "Text", max: 140, value: "A quote with no end date stays open forever." },
  PHOTO
];
var COVER = "CS-001";
var POINT = "CS-002";
var CENTRED = "CS-003";
var CLOSING = "CS-004";
var SLIDE_LAYOUTS = [
  {
    id: COVER,
    name: "Cover",
    goal: "Attention",
    slots: [
      { key: "label", label: "Label", max: 28, value: "For freelancers" },
      { key: "title", label: "Title", max: 70, value: "3 mistakes that lose you a quote", required: true },
      { key: "swipe", label: "Swipe line", max: 16, value: "Swipe \u2192" },
      PHOTO
    ],
    render: ({ b, v }) => /* @__PURE__ */ jsxs7("div", { style: whole, children: [
      backdrop(v.photo, b),
      /* @__PURE__ */ jsxs7("div", { style: box2, children: [
        v.label && /* @__PURE__ */ jsx8("span", { style: { alignSelf: "flex-start", background: b.accent, color: b.onAccent, fontSize: 30, fontWeight: 600, letterSpacing: ".07em", textTransform: "uppercase", padding: "12px 28px", borderRadius: 999 }, children: v.label }),
        grow,
        /* @__PURE__ */ jsx8("div", { style: { ...title, fontSize: fit(v.title, 34, 128) }, children: v.title }),
        foot(b, v.swipe)
      ] })
    ] })
  },
  {
    id: POINT,
    name: "Numbered point",
    goal: "Attention",
    slots: POINT_SLOTS,
    render: ({ b, v, page, pages, point }) => /* @__PURE__ */ jsxs7("div", { style: whole, children: [
      backdrop(v.photo, b),
      /* @__PURE__ */ jsxs7("div", { style: box2, children: [
        /* @__PURE__ */ jsx8("div", { "data-point": "", style: { ...title, fontSize: 250, lineHeight: 0.85, color: b.statInk }, children: String(point ?? 1).padStart(2, "0") }),
        grow,
        /* @__PURE__ */ jsx8("div", { style: { ...title, fontSize: fit(v.title, 30, 104) }, children: v.title }),
        v.text && /* @__PURE__ */ jsx8("div", { style: { fontSize: 44, lineHeight: 1.3, color: b.muted, marginTop: 28 }, children: v.text }),
        foot(b, count(page, pages))
      ] })
    ] })
  },
  {
    id: CENTRED,
    name: "Centred point",
    goal: "Attention",
    slots: POINT_SLOTS,
    render: ({ b, v, page, pages }) => /* @__PURE__ */ jsxs7("div", { style: whole, children: [
      backdrop(v.photo, b),
      /* @__PURE__ */ jsxs7("div", { style: { ...box2, alignItems: "center", textAlign: "center" }, children: [
        grow,
        /* @__PURE__ */ jsx8("div", { style: { ...title, fontSize: fit(v.title, 30, 104) }, children: v.title }),
        v.text && /* @__PURE__ */ jsx8("div", { style: { fontSize: 44, lineHeight: 1.3, color: b.muted, marginTop: 28 }, children: v.text }),
        grow,
        foot(b, count(page, pages))
      ] })
    ] })
  },
  {
    id: CLOSING,
    name: "Closing",
    goal: "Attention",
    slots: [
      { key: "title", label: "Title", max: 60, value: "Want the quote template?", required: true },
      { key: "button", label: "Button", max: 40, value: "Comment QUOTE below" },
      PHOTO
    ],
    render: ({ b, v, page, pages }) => /* @__PURE__ */ jsxs7("div", { style: whole, children: [
      backdrop(v.photo, b),
      /* @__PURE__ */ jsxs7("div", { style: { ...box2, alignItems: "center", textAlign: "center" }, children: [
        grow,
        /* @__PURE__ */ jsx8("div", { style: { ...title, fontSize: fit(v.title, 30, 120) }, children: v.title }),
        v.button && /* @__PURE__ */ jsx8("span", { style: { background: b.accent, color: b.onAccent, fontSize: 44, fontWeight: 600, padding: "26px 48px", borderRadius: 24, marginTop: 52 }, children: v.button }),
        grow,
        foot(b, count(page, pages))
      ] })
    ] })
  },
  {
    id: "CS-005",
    name: "Author cover",
    goal: "Attention",
    note: "the person and their own photo, with consent; no page count",
    slots: [
      text("title", "Promise, *marked words*", 70, "How I write a quote *in 20 minutes*", true),
      text("promise", "Line under", 60, "The 5-step routine I use with every client"),
      text("name", "Author name", 30, "Alex Morgan", true),
      text("role", "Author role", 40, "Freelance designer"),
      { key: "headshot", label: "Author photo", max: 0, value: "", image: true },
      text("swipe", "Swipe line", 16, "Swipe")
    ],
    render: ({ b, v, h }) => {
      const tall = h > 1200, small = h < 1e3, av = tall ? 120 : 100;
      return /* @__PURE__ */ jsxs7("div", { style: { ...box2, paddingTop: tall ? 130 : small ? 70 : 96 }, children: [
        /* @__PURE__ */ jsx8("span", { style: { width: 120, height: 12, borderRadius: 6, background: b.accent, flex: "none" } }),
        /* @__PURE__ */ jsx8("div", { style: { ...title, fontSize: fillType(v.title, 912, h * (tall ? 0.5 : 0.4), 180), lineHeight: 1.08, marginTop: tall ? 56 : 40 }, children: underline(v.title, b) }),
        v.promise && /* @__PURE__ */ jsx8("div", { style: { fontSize: small ? 40 : 46, lineHeight: 1.3, color: b.muted, marginTop: 36 }, children: v.promise }),
        grow,
        /* @__PURE__ */ jsxs7("div", { style: { display: "flex", alignItems: "center", gap: 26, borderTop: `2px solid ${soft3(b, 20)}`, paddingTop: tall ? 44 : 32 }, children: [
          /* @__PURE__ */ jsx8("span", { style: { width: av, height: av, flex: "none", borderRadius: "50%", overflow: "hidden", background: b.accent, color: b.onAccent, display: "grid", placeItems: "center", fontSize: av * 0.38, fontWeight: 700 }, children: v.headshot ? /* @__PURE__ */ jsx8("img", { src: v.headshot, alt: "", style: { width: "100%", height: "100%", objectFit: "cover" } }) : initials(v.name) }),
          /* @__PURE__ */ jsxs7("div", { style: { display: "flex", flexDirection: "column", gap: 6, flex: 1, minWidth: 0 }, children: [
            /* @__PURE__ */ jsx8("span", { style: { fontSize: 36, fontWeight: 700 }, children: v.name }),
            v.role && /* @__PURE__ */ jsx8("span", { style: { fontSize: 28, color: b.muted }, children: v.role })
          ] }),
          v.swipe && /* @__PURE__ */ jsxs7("span", { style: { display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 700, flex: "none" }, children: [
            v.swipe.replace(/\s*→\s*$/, ""),
            /* @__PURE__ */ jsx8("span", { style: { width: 72, height: 72, borderRadius: "50%", background: b.accent, display: "grid", placeItems: "center" }, children: /* @__PURE__ */ jsx8(Arrow2, { size: 40, color: b.onAccent }) })
          ] })
        ] })
      ] });
    }
  },
  {
    id: "CS-006",
    name: "Contents",
    goal: "Teach",
    note: "the slide numbers match the final order",
    slots: [
      text("label", "Label", 16, "Inside"),
      text("title", "Title", 40, "What this guide covers", true),
      text("i1", "Section 1", 40, "Why quotes stall", true),
      text("p1", "Starts on slide", 3, "3"),
      text("i2", "Section 2", 40, "The 5-step template", true),
      text("p2", "Starts on slide", 3, "4"),
      text("i3", "Section 3", 40, "Three rewrites", true),
      text("p3", "Starts on slide", 3, "7"),
      text("i4", "Section 4", 40, "What to send after", true),
      text("p4", "Starts on slide", 3, "9"),
      text("i5", "Section 5", 40, "A checklist to save"),
      text("p5", "Starts on slide", 3, "11"),
      text("i6", "Section 6", 40, ""),
      text("p6", "Starts on slide", 3, "")
    ],
    render: ({ b, v, h, page, pages }) => {
      const tall = h > 1200, small = h < 1e3;
      const rows = [1, 2, 3, 4, 5, 6].map((n) => ({ i: v[`i${n}`], p: v[`p${n}`] })).filter((r) => r.i?.trim()).slice(0, tall ? 6 : 5);
      return /* @__PURE__ */ jsxs7("div", { style: box2, children: [
        v.label && /* @__PURE__ */ jsx8("span", { style: { ...caps2, color: b.statInk }, children: v.label }),
        /* @__PURE__ */ jsx8("div", { style: { ...title, fontSize: fit(v.title, 22, tall ? 80 : 68), marginTop: 18 }, children: v.title }),
        /* @__PURE__ */ jsx8("div", { style: { flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", marginTop: tall ? 40 : 24 }, children: rows.map((r, k) => /* @__PURE__ */ jsxs7("div", { style: { flex: 1, maxHeight: 190, display: "flex", alignItems: "center", gap: 28, borderTop: `2px solid ${soft3(b, 14)}` }, children: [
          /* @__PURE__ */ jsx8("span", { style: { fontSize: small ? 44 : 52, fontWeight: 700, color: b.statInk, fontVariantNumeric: "tabular-nums", width: small ? 70 : 82, flex: "none" }, children: String(k + 1).padStart(2, "0") }),
          /* @__PURE__ */ jsx8("span", { style: { fontSize: small ? 40 : 48, fontWeight: 600, lineHeight: 1.15 }, children: r.i }),
          /* @__PURE__ */ jsx8("span", { style: { flex: 1, minWidth: 40, alignSelf: "center", marginTop: 20, borderBottom: `5px dotted ${soft3(b, 32)}` } }),
          r.p && /* @__PURE__ */ jsx8("span", { style: { fontSize: small ? 40 : 46, fontWeight: 600, color: b.muted, fontVariantNumeric: "tabular-nums", flex: "none" }, children: r.p })
        ] }, k)) }),
        foot(b, count(page, pages))
      ] });
    }
  },
  {
    id: "CS-007",
    name: "Chapter divider",
    goal: "Teach",
    note: "the only full-accent slide, so it reads as a pause",
    slots: [
      text("part", "This part\u2019s number", 2, "2", true),
      text("parts", "Number of parts", 1, "3", true),
      text("label", "Label", 12, "Part"),
      text("title", "Part title", 50, "Writing the quote", true),
      text("sub", "Line under", 60, "Slides 5 to 8")
    ],
    render: ({ b, v, h, page, pages }) => {
      const tall = h > 1200, small = h < 1e3;
      const part = Math.max(1, parseInt(v.part) || 1), parts = Math.min(9, Math.max(part, parseInt(v.parts) || part));
      return /* @__PURE__ */ jsx8("div", { style: { ...whole, background: b.accent, color: b.onAccent }, children: /* @__PURE__ */ jsxs7("div", { style: box2, children: [
        v.label && /* @__PURE__ */ jsxs7("span", { style: { ...caps2, fontSize: 32 }, children: [
          v.label,
          " ",
          part,
          " of ",
          parts
        ] }),
        /* @__PURE__ */ jsx8("div", { style: { ...title, fontSize: tall ? 480 : small ? 270 : 330, lineHeight: 0.82, letterSpacing: "-.05em", marginTop: tall ? 40 : 20, fontVariantNumeric: "tabular-nums" }, children: String(part).padStart(2, "0") }),
        grow,
        /* @__PURE__ */ jsx8("div", { style: { ...title, fontSize: fit(v.title, 22, tall ? 110 : 92) }, children: v.title }),
        v.sub && /* @__PURE__ */ jsx8("div", { style: { fontSize: 38, marginTop: 20, fontWeight: 500 }, children: v.sub }),
        /* @__PURE__ */ jsx8("div", { style: { display: "flex", gap: 12, marginTop: tall ? 64 : 40 }, children: Array.from({ length: parts }, (_, i) => /* @__PURE__ */ jsx8("span", { style: { flex: 1, height: 12, borderRadius: 6, background: b.onAccent, opacity: i < part ? 1 : 0.3 } }, i)) }),
        foot(b, count(page, pages), b.onAccent)
      ] }) });
    }
  },
  {
    id: "CS-008",
    name: "Sound familiar?",
    goal: "Attention",
    note: "thoughts typical of your audience, not quotes from real clients",
    slots: [
      text("headline", "Headline", 30, "Sound familiar?", true),
      text("t1", "Thought 1", 70, "I\u2019ll send the quote tonight.", true),
      text("t2", "Thought 2", 70, "Why haven\u2019t they replied?", true),
      text("t3", "Thought 3", 70, "Maybe the price was too high."),
      text("turn", "Turn line", 50, "Here\u2019s what\u2019s really going on")
    ],
    render: ({ b, v, h, page, pages }) => {
      const tall = h > 1200, small = h < 1e3;
      return /* @__PURE__ */ jsxs7("div", { style: box2, children: [
        /* @__PURE__ */ jsx8("div", { style: { ...title, fontSize: fit(v.headline, 16, tall ? 110 : 92) }, children: v.headline }),
        /* @__PURE__ */ jsx8("div", { style: { flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-evenly", gap: small ? 40 : 50, paddingBottom: 20 }, children: lines(v, ["t1", "t2", "t3"]).map((t, i) => /* @__PURE__ */ jsxs7("div", { style: { position: "relative", alignSelf: i % 2 ? "flex-end" : "flex-start", width: small ? 760 : 800, boxSizing: "border-box", background: b.ink, color: b.bg, borderRadius: 70, padding: tall ? "48px 60px" : small ? "28px 48px" : "34px 54px", fontSize: tall ? 52 : small ? 42 : 46, lineHeight: 1.22, fontWeight: 600, fontStyle: "italic" }, children: [
          t,
          /* @__PURE__ */ jsx8("span", { style: { position: "absolute", bottom: -26, [i % 2 ? "right" : "left"]: 70, width: 30, height: 30, borderRadius: "50%", background: b.accent } }),
          /* @__PURE__ */ jsx8("span", { style: { position: "absolute", bottom: -50, [i % 2 ? "right" : "left"]: 46, width: 16, height: 16, borderRadius: "50%", background: b.accent } })
        ] }, i)) }),
        v.turn && /* @__PURE__ */ jsxs7("div", { style: { display: "flex", alignItems: "center", gap: 20, fontSize: small ? 40 : 46, fontWeight: 700, marginTop: 30 }, children: [
          v.turn.replace(/\s*→\s*$/, ""),
          /* @__PURE__ */ jsx8(Arrow2, { size: 52, color: b.statInk })
        ] }),
        foot(b, count(page, pages))
      ] });
    }
  },
  {
    id: "CS-009",
    name: "Step with a picture",
    goal: "Teach",
    note: "your own screenshot or photo, client data blurred; the step number is `point`",
    slots: [
      text("kicker", "Small line", 20, "Step"),
      text("title", "Step title", 60, "Put the price on the first screen", true),
      { key: "picture", label: "Screenshot or photo", max: 0, value: "", image: true },
      text("caption", "Caption", 110, "Clients look for it first. Don\u2019t make them scroll.")
    ],
    render: ({ b, v, h, page, pages, point }) => {
      const tall = h > 1200, small = h < 1e3, n = point ?? 1;
      return /* @__PURE__ */ jsxs7("div", { style: box2, children: [
        /* @__PURE__ */ jsxs7("div", { style: { display: "flex", alignItems: "center", gap: 26 }, children: [
          /* @__PURE__ */ jsx8("span", { style: { width: 96, height: 96, flex: "none", borderRadius: "50%", background: b.accent, color: b.onAccent, display: "grid", placeItems: "center", fontSize: 48, fontWeight: 700 }, children: n }),
          v.kicker && /* @__PURE__ */ jsxs7("span", { style: { ...caps2, color: b.muted }, children: [
            v.kicker,
            " ",
            n
          ] })
        ] }),
        /* @__PURE__ */ jsx8("div", { style: { ...title, fontSize: fit(v.title, 28, small ? 56 : 64), lineHeight: 1.1, marginTop: tall ? 36 : 22 }, children: v.title }),
        /* @__PURE__ */ jsx8("div", { style: { flex: 1, minHeight: 0, marginTop: tall ? 40 : 26, borderRadius: 24, border: `2px solid ${soft3(b, 25)}`, overflow: "hidden", background: "#fff", position: "relative" }, children: v.picture ? /* @__PURE__ */ jsx8("img", { src: v.picture, alt: "", style: { width: "100%", height: "100%", objectFit: "contain", display: "block" } }) : /* @__PURE__ */ jsx8(Screen, { b }) }),
        v.caption && /* @__PURE__ */ jsx8("div", { style: { fontSize: 34, lineHeight: 1.3, color: b.muted, marginTop: tall ? 30 : 20 }, children: v.caption }),
        foot(b, count(page, pages))
      ] });
    }
  },
  {
    id: "CS-010",
    name: "Question, answer next",
    goal: "Attention",
    note: "the next slide really answers it (CS-003 works)",
    slots: [
      text("question", "Question", 90, "Why do clients go quiet after the quote?", true),
      text("hint", "Hint", 60, "Hint: it\u2019s rarely the price."),
      text("next", "Swipe line", 30, "Answer on the next slide")
    ],
    render: ({ b, v, h, page, pages }) => {
      const tall = h > 1200, small = h < 1e3;
      const bar = (w, tilt) => /* @__PURE__ */ jsx8("span", { style: { display: "block", width: w, height: small ? 48 : 56, borderRadius: "10px 4px 12px 6px", background: b.accent, boxSizing: "border-box", border: b.statInk === b.accent ? "none" : `3px solid ${b.ink}`, transform: `rotate(${tilt}deg)`, marginTop: 18 } });
      return /* @__PURE__ */ jsxs7("div", { style: box2, children: [
        /* @__PURE__ */ jsx8("span", { style: { fontSize: tall ? 200 : 150, fontWeight: 700, lineHeight: 0.7, color: b.statInk, height: tall ? 120 : 90 }, children: "?" }),
        /* @__PURE__ */ jsx8("div", { style: { ...title, fontSize: fillType(v.question, 912, h * (tall ? 0.36 : small ? 0.22 : 0.3), 130), marginTop: tall ? 40 : 24 }, children: v.question }),
        grow,
        /* @__PURE__ */ jsx8("span", { style: { ...caps2, color: b.muted }, children: "Answer" }),
        bar("100%", -0.5),
        bar("64%", 0.4),
        v.hint && /* @__PURE__ */ jsx8("div", { style: { fontSize: 34, color: b.muted, marginTop: tall ? 48 : 30 }, children: v.hint }),
        v.next && /* @__PURE__ */ jsxs7("div", { style: { display: "flex", alignItems: "center", gap: 16, fontSize: 34, fontWeight: 700, color: b.statInk, marginTop: 14 }, children: [
          v.next.replace(/\s*→\s*$/, ""),
          /* @__PURE__ */ jsx8(Arrow2, { size: 40, color: b.statInk })
        ] }),
        foot(b, count(page, pages))
      ] });
    }
  },
  {
    id: "CS-011",
    name: "Seamless edge",
    goal: "Attention",
    note: 'side "auto" pairs by page: odd pages run out, even pages come in (put the pair on pages 1-2, 3-4\u2026); an out on the last page turns in. The band is one shape on a strip two slides wide and the words are centred on the cut, half on each slide',
    slots: [
      text("title", "Title", 60, "Most quotes stall at the same place", true),
      text("text", "Text", 120, "And it isn\u2019t where you think."),
      text("side", "Edge: out, in, through or auto", 7, "out", true),
      text("bridgeText", "Words across the cut", 14, "Keep going")
    ],
    render: ({ b, v, h, page, pages }) => {
      const tall = h > 1200, small = h < 1e3, BH = 140, R = BH / 2;
      let side = (v.side ?? "").trim().toLowerCase();
      if (!["out", "in", "through"].includes(side)) side = page ? page % 2 ? "out" : "in" : "out";
      if (side === "out" && page && pages && page >= pages) side = "in";
      const y = h - BH - (tall ? 110 : small ? 50 : 70), out = side !== "in", come = side !== "out";
      const words = (left) => /* @__PURE__ */ jsx8("div", { style: { position: "absolute", left, top: y, width: 800, height: BH, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 64, fontWeight: 700, color: b.onAccent, whiteSpace: "nowrap" }, children: v.bridgeText });
      return /* @__PURE__ */ jsxs7("div", { style: whole, children: [
        /* @__PURE__ */ jsxs7("div", { style: { ...box2, paddingBottom: h - y + 20 }, children: [
          /* @__PURE__ */ jsxs7("div", { style: { maxWidth: 780 }, children: [
            /* @__PURE__ */ jsx8("div", { style: { ...title, fontSize: fillType(v.title, 780, (h - 300) * 0.62, 150) }, children: v.title }),
            v.text && /* @__PURE__ */ jsx8("div", { style: { fontSize: small ? 40 : 46, lineHeight: 1.3, color: b.muted, marginTop: 36 }, children: v.text })
          ] }),
          grow,
          foot(b, count(page, pages))
        ] }),
        /* @__PURE__ */ jsxs7("svg", { width: W4, height: h, style: { position: "absolute", inset: 0 }, children: [
          out && /* @__PURE__ */ jsx8("path", { d: `M${600 + R} ${y} H${W4} V${y + BH} H${600 + R} A${R} ${R} 0 0 1 ${600 + R} ${y} Z`, fill: b.accent }),
          come && /* @__PURE__ */ jsx8("path", { d: `M0 ${y} H${480 - 70} L480 ${y + R} L${480 - 70} ${y + BH} H0 Z`, fill: b.accent }),
          side === "through" && /* @__PURE__ */ jsx8("rect", { x: "0", y, width: W4, height: BH, fill: b.accent })
        ] }),
        v.bridgeText && come && words(-400),
        v.bridgeText && out && words(W4 - 400)
      ] });
    }
  },
  {
    id: "CS-012",
    name: "Photo with caption strip",
    goal: "Trust",
    note: "your own photos, with rights and consent of anyone shown",
    slots: [
      { key: "photo", label: "Photo", max: 0, value: "", image: true },
      text("caption", "Caption", 80, "Day 3: the first wall goes up", true),
      text("meta", "Place or date", 40, "Workshop, east side \xB7 [date]"),
      text("tag", "Chip", 20, "Behind the scenes")
    ],
    render: ({ b, v, h, page, pages }) => {
      const tall = h > 1200, small = h < 1e3, strip = tall ? 290 : small ? 250 : 270;
      return /* @__PURE__ */ jsxs7("div", { style: whole, children: [
        /* @__PURE__ */ jsx8(Pic, { src: v.photo, b, label: "Your photo", style: { position: "absolute", left: 0, top: 0, width: W4, height: h - strip, padding: `${tall ? 150 : 120}px 40px 36px` } }),
        v.tag && /* @__PURE__ */ jsx8("span", { style: { position: "absolute", left: PAD2, top: tall ? PAD2 : 56, background: b.accent, color: b.onAccent, borderRadius: 999, padding: "12px 28px", fontSize: 28, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase" }, children: v.tag }),
        /* @__PURE__ */ jsxs7("div", { style: { position: "absolute", left: 0, right: 0, bottom: 0, height: strip, boxSizing: "border-box", background: b.bg, borderTop: `8px solid ${b.accent}`, padding: `0 ${PAD2}px`, display: "flex", flexDirection: "column", justifyContent: "center", gap: 18 }, children: [
          /* @__PURE__ */ jsx8("div", { style: { ...title, fontSize: fit(v.caption, 34, 50), lineHeight: 1.12 }, children: v.caption }),
          /* @__PURE__ */ jsxs7("div", { style: { display: "flex", justifyContent: "space-between", gap: 30, fontSize: 28, color: b.muted }, children: [
            /* @__PURE__ */ jsx8("span", { children: v.meta }),
            /* @__PURE__ */ jsx8("span", { children: count(page, pages) })
          ] })
        ] })
      ] });
    }
  },
  {
    id: "CS-013",
    name: "Step on the map",
    goal: "Teach",
    note: "the lit step is `now`, else the slide\u2019s `point`",
    slots: [
      text("steps", "Step names, split by ;", 90, "Brief;Price;Scope;Deadline;Send", true),
      text("now", "Current step (else point)", 1, ""),
      text("title", "Step title", 60, "Write the price before anything else", true),
      text("text", "Text", 160, "It anchors the rest of the page. Everything after it explains the number."),
      text("tip", "Tip", 70, "Tip: one number, not a range.")
    ],
    render: ({ b, v, h, page, pages, point }) => {
      const tall = h > 1200, small = h < 1e3, steps = list2(v.steps).slice(0, 6), n = steps.length || 1;
      const now = Math.min(n, Math.max(1, parseInt(v.now) || point || 1)), cell = (W4 - 2 * PAD2) / n, DOT = 64;
      return /* @__PURE__ */ jsxs7("div", { style: box2, children: [
        /* @__PURE__ */ jsxs7("div", { style: { position: "relative", display: "flex" }, children: [
          /* @__PURE__ */ jsx8("span", { style: { position: "absolute", left: cell / 2, right: cell / 2, top: DOT / 2 - 2, height: 4, background: soft3(b, 22) } }),
          /* @__PURE__ */ jsx8("span", { style: { position: "absolute", left: cell / 2, width: cell * (now - 1), top: DOT / 2 - 2, height: 4, background: b.ink } }),
          steps.map((s, i) => {
            const at = i + 1 === now, done = i + 1 < now;
            return /* @__PURE__ */ jsxs7("div", { style: { width: cell, display: "flex", flexDirection: "column", alignItems: "center", gap: 14, position: "relative" }, children: [
              /* @__PURE__ */ jsx8("span", { style: { height: DOT, display: "grid", placeItems: "center" }, children: /* @__PURE__ */ jsx8("span", { style: { width: at ? 52 : 32, height: at ? 52 : 32, borderRadius: "50%", boxSizing: "border-box", background: at ? b.accent : done ? b.ink : b.bg, border: at ? "none" : `4px solid ${done ? b.ink : soft3(b, 35)}`, boxShadow: at ? `0 0 0 6px ${b.bg}, 0 0 0 10px ${b.statInk}` : "none" } }) }),
              /* @__PURE__ */ jsx8("span", { style: { fontSize: n > 5 ? 26 : 30, fontWeight: at ? 700 : 500, color: at ? b.ink : done ? b.ink : b.muted, textAlign: "center", lineHeight: 1.2 }, children: s })
            ] }, i);
          })
        ] }),
        /* @__PURE__ */ jsxs7("div", { style: { flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }, children: [
          /* @__PURE__ */ jsxs7("span", { style: { ...caps2, color: b.statInk }, children: [
            "Step ",
            now,
            " of ",
            n
          ] }),
          /* @__PURE__ */ jsx8("div", { style: { ...title, fontSize: fillType(v.title, 912, h * 0.24, 120), marginTop: 18 }, children: v.title }),
          v.text && /* @__PURE__ */ jsx8("div", { style: { fontSize: small ? 38 : 44, lineHeight: 1.32, color: b.muted, marginTop: 28 }, children: v.text })
        ] }),
        v.tip && /* @__PURE__ */ jsx8("div", { style: { borderLeft: `10px solid ${b.accent}`, background: soft3(b, 7), borderRadius: "0 18px 18px 0", padding: small ? "20px 30px" : "30px 38px", fontSize: small ? 32 : 36, fontWeight: 600 }, children: v.tip }),
        foot(b, count(page, pages))
      ] });
    }
  },
  {
    id: "CS-014",
    name: "Recap",
    goal: "Teach",
    note: "the points match the slides before; the ask goes on the closing slide",
    slots: [
      text("label", "Label", 14, "In short"),
      text("title", "Title", 40, "The quote, in six moves", true),
      text("r1", "Point 1", 60, "Price first, then the details", true),
      text("r2", "Point 2", 60, "One end date, in bold", true),
      text("r3", "Point 3", 60, "Scope as a short list", true),
      text("r4", "Point 4", 60, "One question to close"),
      text("r5", "Point 5", 60, "Follow up once, on day 3"),
      text("r6", "Point 6", 60, "Keep the template for next time")
    ],
    render: ({ b, v, h, page, pages }) => {
      const tall = h > 1200, small = h < 1e3, pts = lines(v, ["r1", "r2", "r3", "r4", "r5", "r6"]);
      return /* @__PURE__ */ jsxs7("div", { style: box2, children: [
        v.label && /* @__PURE__ */ jsx8("span", { style: { ...caps2, color: b.statInk }, children: v.label }),
        /* @__PURE__ */ jsx8("div", { style: { ...title, fontSize: fit(v.title, 24, tall ? 76 : 64), marginTop: 18 }, children: v.title }),
        /* @__PURE__ */ jsx8("div", { style: { flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gridAutoRows: "1fr", columnGap: 24, rowGap: small ? 14 : 20, marginTop: tall ? 50 : 30 }, children: pts.map((r, i) => /* @__PURE__ */ jsxs7("div", { style: { display: "flex", flexDirection: small || !tall && pts.length > 4 ? "row" : "column", gap: small || !tall && pts.length > 4 ? 18 : 14, alignItems: "flex-start", justifyContent: "center", background: soft3(b, 6), borderRadius: 24, padding: small ? "16px 24px" : "26px 30px" }, children: [
          /* @__PURE__ */ jsx8("span", { style: { fontSize: small ? 52 : 64, fontWeight: 700, lineHeight: 0.9, color: b.statInk, fontVariantNumeric: "tabular-nums", flex: "none" }, children: String(i + 1).padStart(2, "0") }),
          /* @__PURE__ */ jsx8("span", { style: { fontSize: small ? 34 : tall ? 42 : 38, lineHeight: 1.2, fontWeight: 600 }, children: r })
        ] }, i)) }),
        foot(b, count(page, pages))
      ] });
    }
  },
  {
    id: "CS-015",
    name: "Save and send",
    goal: "Attention",
    note: "a useful ask, never a reward for sharing (engagement bait)",
    slots: [
      text("title", "Title", 50, "Found this useful?", true),
      text("save", "Save line", 50, "Save it for your next quote"),
      text("send", "Send line", 50, "Send it to a friend who freelances"),
      text("follow", "Follow line", 50, "Follow for one tip a week")
    ],
    render: ({ b, v, h, page, pages }) => {
      const tall = h > 1200, small = h < 1e3, ic = tall ? 150 : small ? 110 : 128;
      const ICON = { save: "M6 3h12v18l-6-4.5L6 21z", send: "M21 3L10 14 M21 3l-6.5 18-4.5-7-7-4.5z", follow: "M9.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M2.5 21c0-4 3-7 7-7s7 3 7 7 M19 7v6 M16 10h6" };
      const rows = ["save", "send", "follow"].filter((k) => v[k]?.trim());
      return /* @__PURE__ */ jsxs7("div", { style: box2, children: [
        /* @__PURE__ */ jsx8("div", { style: { ...title, fontSize: fit(v.title, 20, tall ? 120 : 100), marginTop: tall ? 40 : 0 }, children: v.title }),
        /* @__PURE__ */ jsx8("div", { style: { flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-evenly", paddingTop: 20 }, children: rows.map((k, i) => /* @__PURE__ */ jsxs7("div", { style: { display: "flex", alignItems: "center", gap: 36, paddingTop: i ? tall ? 44 : 26 : 0, borderTop: i ? `2px solid ${soft3(b, 14)}` : "none" }, children: [
          /* @__PURE__ */ jsx8("span", { style: { width: ic, height: ic, flex: "none", borderRadius: ic * 0.28, background: b.accent, display: "grid", placeItems: "center" }, children: /* @__PURE__ */ jsx8("svg", { width: ic * 0.5, height: ic * 0.5, viewBox: "0 0 24 24", fill: "none", stroke: b.onAccent, strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ jsx8("path", { d: ICON[k] }) }) }),
          /* @__PURE__ */ jsxs7("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
            /* @__PURE__ */ jsx8("span", { style: { fontSize: tall ? 60 : 52, fontWeight: 700 }, children: k[0].toUpperCase() + k.slice(1) }),
            /* @__PURE__ */ jsx8("span", { style: { fontSize: tall ? 40 : small ? 34 : 36, color: b.muted, lineHeight: 1.25 }, children: v[k] })
          ] })
        ] }, k)) }),
        foot(b, count(page, pages))
      ] });
    }
  },
  {
    id: "CS-016",
    name: "Quiz question",
    goal: "Attention",
    note: "one right answer, given on the next slide (CS-017); the number is `point`",
    slots: [
      text("label", "Label", 16, "Quiz"),
      text("question", "Question", 90, "What should go on the first line of a quote?", true),
      text("a", "Option A", 40, "Your logo", true),
      text("b", "Option B", 40, "The price", true),
      text("c", "Option C", 40, "A thank-you"),
      text("d", "Option D", 40, "The terms"),
      text("next", "Swipe line", 30, "Answer on the next slide")
    ],
    render: ({ b, v, h, page, pages, point }) => {
      const tall = h > 1200, small = h < 1e3, opts = ["a", "b", "c", "d"].filter((k) => v[k]?.trim()), tile = small ? 64 : 76;
      return /* @__PURE__ */ jsxs7("div", { style: box2, children: [
        /* @__PURE__ */ jsxs7("span", { style: { ...caps2, color: b.statInk }, children: [
          v.label || "Quiz",
          " \xB7 ",
          point ?? 1
        ] }),
        /* @__PURE__ */ jsx8("div", { style: { ...title, fontSize: fillType(v.question, 912, h * (tall ? 0.24 : small ? 0.18 : 0.2), 104), marginTop: 18 }, children: v.question }),
        /* @__PURE__ */ jsx8("div", { style: { flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: small ? 12 : 18, marginTop: tall ? 40 : 20 }, children: opts.map((k) => /* @__PURE__ */ jsxs7("div", { style: { display: "flex", alignItems: "center", gap: 24, borderRadius: 22, border: `3px solid ${soft3(b, 22)}`, padding: small ? "10px 20px" : "14px 22px" }, children: [
          /* @__PURE__ */ jsx8("span", { style: { width: tile, height: tile, flex: "none", borderRadius: 16, background: b.ink, color: b.bg, display: "grid", placeItems: "center", fontSize: tile * 0.5, fontWeight: 800 }, children: k.toUpperCase() }),
          /* @__PURE__ */ jsx8("span", { style: { fontSize: small ? 36 : 42, fontWeight: 600, lineHeight: 1.15 }, children: v[k] })
        ] }, k)) }),
        v.next && /* @__PURE__ */ jsxs7("div", { style: { display: "flex", alignItems: "center", gap: 16, fontSize: 34, fontWeight: 700, color: b.statInk, marginTop: tall ? 36 : 22 }, children: [
          v.next.replace(/\s*→\s*$/, ""),
          /* @__PURE__ */ jsx8(Arrow2, { size: 40, color: b.statInk })
        ] }),
        foot(b, count(page, pages))
      ] });
    }
  },
  {
    id: "CS-017",
    name: "Quiz answer",
    goal: "Teach",
    note: "same options as the question slide; the reason is true and short",
    slots: [
      text("question", "Question, repeated small", 90, "What should go on the first line of a quote?"),
      text("a", "Option A", 40, "Your logo", true),
      text("b", "Option B", 40, "The price", true),
      text("c", "Option C", 40, "A thank-you"),
      text("d", "Option D", 40, "The terms"),
      text("right", "Right option (A-D)", 1, "B", true),
      text("why", "Why", 140, "Clients look for the price first. Put it where they look, and the rest reads as the reason for it.", true)
    ],
    render: ({ b, v, h, page, pages }) => {
      const tall = h > 1200, small = h < 1e3, opts = ["a", "b", "c", "d"].filter((k) => v[k]?.trim()), right = (v.right ?? "").trim().toLowerCase(), tile = small ? 56 : 66;
      return /* @__PURE__ */ jsxs7("div", { style: box2, children: [
        /* @__PURE__ */ jsx8("span", { style: { ...caps2, color: b.statInk }, children: "Answer" }),
        v.question && /* @__PURE__ */ jsx8("div", { style: { fontSize: small ? 32 : 36, color: b.muted, lineHeight: 1.25, marginTop: 14 }, children: v.question }),
        /* @__PURE__ */ jsx8("div", { style: { display: "flex", flexDirection: "column", gap: small ? 10 : 14, marginTop: tall ? 40 : 22 }, children: opts.map((k) => {
          const on = k === right;
          return /* @__PURE__ */ jsxs7("div", { style: { display: "flex", alignItems: "center", gap: 22, borderRadius: 20, padding: small ? "8px 18px" : "12px 20px", background: on ? b.accent : "transparent", color: on ? b.onAccent : b.muted, border: on ? "none" : `2px dashed ${soft3(b, 22)}` }, children: [
            /* @__PURE__ */ jsx8("span", { style: { width: tile, height: tile, flex: "none", borderRadius: 14, display: "grid", placeItems: "center", fontSize: tile * 0.5, fontWeight: 800, background: on ? b.onAccent : "transparent", color: on ? b.accent : b.muted, border: on ? "none" : `3px solid ${soft3(b, 30)}`, boxSizing: "border-box" }, children: k.toUpperCase() }),
            /* @__PURE__ */ jsx8("span", { style: { flex: 1, fontSize: on ? small ? 40 : 46 : small ? 32 : 36, fontWeight: on ? 800 : 500, textDecoration: on ? "none" : "line-through", textDecorationThickness: 2 }, children: v[k] }),
            on && /* @__PURE__ */ jsx8(Tick, { color: b.onAccent, s: small ? 44 : 54 })
          ] }, k);
        }) }),
        /* @__PURE__ */ jsx8("div", { style: { flex: 1, display: "flex", alignItems: "center", marginTop: tall ? 30 : 18 }, children: /* @__PURE__ */ jsx8("div", { style: { borderLeft: `10px solid ${b.accent}`, paddingLeft: 30, fontSize: fillType(v.why, 860, h * (tall ? 0.24 : 0.2), small ? 42 : 50, 1.3), lineHeight: 1.3, fontWeight: 600 }, children: v.why }) }),
        foot(b, count(page, pages))
      ] });
    }
  },
  {
    id: "CS-018",
    name: "Product card",
    goal: "Product",
    note: "one product per slide, same layout on every card; price current",
    slots: [
      { key: "photo", label: "Product photo", max: 0, value: "", image: true },
      text("name", "Product name", 30, "Desk lamp, small", true),
      text("price", "Price", 12, "\u20AC [price]", true),
      text("f1", "Feature 1", 40, "Dims with one touch", true),
      text("f2", "Feature 2", 40, "Charges your phone"),
      text("f3", "Feature 3", 40, "Fits a 40 cm shelf"),
      text("cta", "Button", 16, "Shop")
    ],
    render: ({ b, v, h, page, pages }) => {
      const tall = h > 1200, small = h < 1e3, fs = lines(v, ["f1", "f2", "f3"]).slice(0, small ? 2 : 3);
      return /* @__PURE__ */ jsxs7("div", { style: box2, children: [
        /* @__PURE__ */ jsxs7("div", { style: { flex: 1, minHeight: 0, position: "relative" }, children: [
          /* @__PURE__ */ jsx8(Pic, { src: v.photo, b, label: "Product photo", style: { position: "absolute", inset: 0, borderRadius: 30, padding: 24 } }),
          page && pages ? /* @__PURE__ */ jsxs7("span", { style: { position: "absolute", top: 20, right: 20, background: b.ink, color: b.bg, borderRadius: 999, padding: "8px 22px", fontSize: 26, fontWeight: 700 }, children: [
            page,
            " of ",
            pages
          ] }) : null
        ] }),
        /* @__PURE__ */ jsxs7("div", { style: { display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 24, marginTop: tall ? 36 : 22 }, children: [
          /* @__PURE__ */ jsx8("span", { style: { ...title, fontSize: fit(v.name, 16, tall ? 72 : 60) }, children: v.name }),
          /* @__PURE__ */ jsx8("span", { style: { ...title, fontSize: tall ? 72 : 60, color: b.statInk, whiteSpace: "nowrap" }, children: v.price })
        ] }),
        /* @__PURE__ */ jsxs7("div", { style: { display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 24, marginTop: small ? 12 : 20 }, children: [
          /* @__PURE__ */ jsx8("div", { style: { display: "flex", flexDirection: "column", gap: small ? 6 : 10 }, children: fs.map((f, i) => /* @__PURE__ */ jsxs7("span", { style: { display: "flex", alignItems: "center", gap: 14, fontSize: small ? 30 : 34 }, children: [
            /* @__PURE__ */ jsx8(Tick, { color: b.statInk, s: 32 }),
            f
          ] }, i)) }),
          v.cta && /* @__PURE__ */ jsxs7("span", { style: { background: b.accent, color: b.onAccent, borderRadius: 999, padding: "20px 40px", fontSize: 34, fontWeight: 700, display: "flex", alignItems: "center", gap: 12, flex: "none" }, children: [
            v.cta,
            /* @__PURE__ */ jsx8(Arrow2, { size: 34, color: b.onAccent })
          ] })
        ] }),
        foot(b, "")
      ] });
    }
  },
  {
    id: "CS-019",
    name: "FAQ slide",
    goal: "Trust",
    note: "questions clients really ask; `point` lights the question in the row",
    slots: [
      text("total", "Number of questions", 1, "5", true),
      text("question", "Question", 90, "Can I change the scope after I sign?", true),
      text("answer", "Answer", 220, "Yes. Small changes are free in the first week. Bigger ones get a new line on the quote, priced before we start, so nothing appears on the invoice you didn\u2019t see.", true),
      text("more", "Line under", 50, "Something else? Ask in the comments")
    ],
    render: ({ b, v, h, page, pages, point }) => {
      const tall = h > 1200, small = h < 1e3, n = Math.min(8, Math.max(1, parseInt(v.total) || 5)), now = Math.min(n, point ?? 1);
      return /* @__PURE__ */ jsxs7("div", { style: box2, children: [
        /* @__PURE__ */ jsx8("div", { style: { display: "flex", gap: 10 }, children: Array.from({ length: n }, (_, i) => {
          const at = i + 1 === now, done = i + 1 < now;
          return /* @__PURE__ */ jsxs7("span", { style: { flex: 1, textAlign: "center", padding: "10px 0", borderRadius: 14, fontSize: 26, fontWeight: 800, background: at ? b.accent : done ? soft3(b, 14) : "transparent", color: at ? b.onAccent : done ? b.ink : b.muted, border: at || done ? "none" : `2px solid ${soft3(b, 22)}` }, children: [
            "Q",
            i + 1
          ] }, i);
        }) }),
        /* @__PURE__ */ jsxs7("div", { style: { flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: tall ? 40 : small ? 18 : 28 }, children: [
          /* @__PURE__ */ jsxs7("div", { style: { display: "flex", gap: 24, alignItems: "flex-start" }, children: [
            /* @__PURE__ */ jsx8("span", { style: { ...title, fontSize: small ? 80 : 100, lineHeight: 0.8, color: b.statInk, flex: "none" }, children: "Q" }),
            /* @__PURE__ */ jsx8("div", { style: { ...title, fontSize: fillType(v.question, 800, h * (tall ? 0.2 : 0.17), 88) }, children: v.question })
          ] }),
          /* @__PURE__ */ jsxs7("div", { style: { display: "flex", gap: 24, alignItems: "flex-start" }, children: [
            /* @__PURE__ */ jsx8("span", { style: { ...title, fontSize: small ? 80 : 100, lineHeight: 0.8, color: soft3(b, 35), flex: "none" }, children: "A" }),
            /* @__PURE__ */ jsx8("div", { style: { fontSize: fillType(v.answer, 800, h * (tall ? 0.3 : small ? 0.26 : 0.28), small ? 40 : 46, 1.35), lineHeight: 1.35 }, children: v.answer })
          ] })
        ] }),
        v.more && /* @__PURE__ */ jsx8("div", { style: { fontSize: 32, fontWeight: 700, borderTop: `2px solid ${soft3(b, 14)}`, paddingTop: 22 }, children: v.more }),
        foot(b, count(page, pages))
      ] });
    }
  },
  {
    id: "CS-020",
    name: "Pros and cons",
    goal: "Teach",
    note: "your own honest test; say if a brand paid or gave you the item",
    slots: [
      text("kicker", "Small line", 20, "Tested for a month"),
      text("name", "What you reviewed", 30, "Signable quote links", true),
      text("score", "Score out of 5", 3, "4", true),
      { key: "photo", label: "Picture of it", max: 0, value: "", image: true },
      text("pros", "Pros, split by ;", 120, "Clients sign from the phone;You see when it\u2019s opened;No printing, no scanning", true),
      text("cons", "Cons, split by ;", 120, "Some clients still want a PDF;A monthly cost", true),
      text("verdict", "Verdict", 70, "Worth it if you send more than [n] quotes a month.", true)
    ],
    render: ({ b, v, h, page, pages }) => {
      const tall = h > 1200, small = h < 1e3, sc = Math.min(5, Math.max(0, num(v.score) || 0)), th = tall ? 190 : small ? 120 : 140;
      const col3 = (head2, items, good) => /* @__PURE__ */ jsxs7("div", { style: { flex: 1, display: "flex", flexDirection: "column", gap: small ? 10 : 16, background: soft3(b, 6), borderRadius: 24, padding: small ? "18px 22px" : "24px 28px" }, children: [
        /* @__PURE__ */ jsx8("span", { style: { ...caps2, color: good ? b.statInk : b.muted }, children: head2 }),
        items.slice(0, 4).map((t, i) => /* @__PURE__ */ jsxs7("span", { style: { display: "flex", gap: 12, alignItems: "flex-start", fontSize: small ? 30 : tall ? 40 : 34, lineHeight: 1.22 }, children: [
          good ? /* @__PURE__ */ jsx8(Tick, { color: b.statInk, s: 32 }) : /* @__PURE__ */ jsx8("svg", { width: "32", height: "32", viewBox: "0 0 24 24", fill: "none", stroke: b.muted, strokeWidth: "3", strokeLinecap: "round", style: { flex: "none" }, children: /* @__PURE__ */ jsx8("path", { d: "M6 6l12 12M18 6L6 18" }) }),
          t
        ] }, i))
      ] });
      return /* @__PURE__ */ jsxs7("div", { style: box2, children: [
        /* @__PURE__ */ jsxs7("div", { style: { flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }, children: [
          /* @__PURE__ */ jsxs7("div", { style: { display: "flex", alignItems: "center", gap: 28 }, children: [
            /* @__PURE__ */ jsx8("span", { style: { width: th, height: th, flex: "none", borderRadius: 24, overflow: "hidden", background: soft3(b, 8), display: "grid", placeItems: "center" }, children: v.photo ? /* @__PURE__ */ jsx8("img", { src: v.photo, alt: "", style: { width: "100%", height: "100%", objectFit: "cover" } }) : /* @__PURE__ */ jsxs7("svg", { viewBox: "40 20 220 220", width: th, height: th, children: [
              /* @__PURE__ */ jsx8("circle", { cx: "150", cy: "130", r: "92", fill: b.accent }),
              /* @__PURE__ */ jsx8("g", { stroke: b.ink, strokeWidth: "5", strokeLinejoin: "round", children: OBJECTS[1](b.bg, b.accent) })
            ] }) }),
            /* @__PURE__ */ jsxs7("div", { style: { display: "flex", flexDirection: "column", gap: 8, minWidth: 0 }, children: [
              v.kicker && /* @__PURE__ */ jsx8("span", { style: { ...caps2, color: b.muted }, children: v.kicker }),
              /* @__PURE__ */ jsx8("span", { style: { ...title, fontSize: fit(v.name, 16, tall ? 68 : 58) }, children: v.name }),
              /* @__PURE__ */ jsxs7("span", { style: { display: "flex", alignItems: "center", gap: 10 }, children: [
                [0, 1, 2, 3, 4].map((i) => /* @__PURE__ */ jsx8("span", { style: { width: 30, height: 30, borderRadius: "50%", boxSizing: "border-box", background: i < sc ? b.accent : "transparent", border: `3px solid ${i < sc ? b.ink : soft3(b, 30)}` } }, i)),
                /* @__PURE__ */ jsxs7("span", { style: { fontSize: 30, fontWeight: 800, marginLeft: 8 }, children: [
                  v.score,
                  "/5"
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs7("div", { style: { display: "flex", gap: 18, marginTop: tall ? 40 : 24 }, children: [
            col3("Pros", list2(v.pros), true),
            col3("Cons", list2(v.cons), false)
          ] }),
          /* @__PURE__ */ jsx8("div", { style: { marginTop: tall ? 30 : 18, background: b.accent, color: b.onAccent, borderRadius: 22, padding: small ? "18px 26px" : "24px 30px", fontSize: small ? 32 : 36, fontWeight: 700, lineHeight: 1.25 }, children: v.verdict })
        ] }),
        foot(b, count(page, pages))
      ] });
    }
  }
];

// src/meta-data.ts
var META_DATA = {
  "CN-001": { description: "One big sourced number with a short claim under it. Use it when a single figure proves your point and you can name where it comes from.", channels: { instagram: "good", stories: "good", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "good" }, why: "A named-source number suits LinkedIn readers who judge claims; on TikTok a lone corporate figure reads as an ad.", evidence: "B", sources: ["https://runneth.com/library/formats/statistic", "https://www.foreplay.co/adlibrary/formats"] },
  "CN-002": { description: "One sentence with a few words marked in the accent colour. Use it for a sharp claim or hook that needs no picture.", channels: { instagram: "strong", stories: "good", facebook: "strong", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "Text-only statics led Motion\u2019s 2026 Meta benchmark by hit rate, so it suits Instagram and Facebook; Pinterest searchers look for visual ideas, not slogans.", evidence: "A", sources: ["https://runneth.com/library/research/creative-benchmarks-2026/top-asset-types", "https://runneth.com/library/formats/text-overlay"] },
  "CN-003": { description: "A headline over a real screenshot of your app or software. Use it to show a digital product is real and what it looks like.", channels: { instagram: "good", stories: "good", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Software buyers on LinkedIn want to see the product; TikTok and Pinterest reward native or inspiring images over product screens.", evidence: "B", sources: ["https://runneth.com/library/formats/app-mockup"] },
  "CN-004": { description: "A two-message chat: what a customer asked and what you replied, with a caption. Use it to show how you talk to clients.", channels: { instagram: "strong", stories: "strong", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "A chat bubble looks native on a phone, in the feed and full screen; Pinterest is for saving ideas, not conversations.", evidence: "B", sources: ["https://runneth.com/library/formats/text-message", "https://gp.demandcurve.com/lessons/ad-creative-formats"] },
  "CN-005": { description: "Three phone notifications stacked over a headline. Use it to show what your product sends, or what a busy day feels like.", channels: { instagram: "good", stories: "strong", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "A lock-screen look is most convincing full screen in Stories; on Pinterest it gives people nothing to save.", evidence: "B", sources: ["https://runneth.com/library/formats/ui-mockup", "https://gp.demandcurve.com/lessons/ad-creative-formats"] },
  "CN-006": { description: "Two halves, how things were and how they are now, each with a label. Use it to make a change visible rather than claimed.", channels: { instagram: "strong", stories: "good", facebook: "strong", linkedin: "good", tiktok: "good", pinterest: "good" }, why: "This-vs-that comparisons are a core static format in Meta feeds; in 9:16 the two halves shrink, and on LinkedIn and TikTok it is solid but not special.", evidence: "B", sources: ["https://runneth.com/library/formats/before-and-after", "https://gp.demandcurve.com/lessons/ad-creative-formats", "https://alexcooper.beehiiv.com/p/7-rules-for-high-converting-static-ads"] },
  "CN-007": { description: "Three crossed-out items and the one that stays. Use it to say what you dropped, or what your offer leaves out.", channels: { instagram: "strong", stories: "good", facebook: "good", linkedin: "good", tiktok: "strong", pinterest: "weak" }, why: "A strike-through list stops the scroll and gets sent on Instagram and TikTok; it has no reference value to save on Pinterest.", evidence: "C" },
  "CN-008": { description: "A document page with a big stamp across it, such as APPROVED. Use it to announce a decision, a rule or a verdict.", channels: { instagram: "good", stories: "good", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Documents and verdicts suit LinkedIn\u2019s work context; on TikTok and Pinterest a mock document lacks the native or inspiring feel those feeds reward.", evidence: "B", sources: ["https://runneth.com/library/formats/document-mockup"] },
  "CN-009": { description: "A single question set big on a flat colour, with a line under it. Use it as a hook that makes people answer in their head or in the comments.", channels: { instagram: "strong", stories: "strong", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "Text-only statics top Motion\u2019s 2026 Meta hit rates, and a question pairs with the Stories question sticker; Pinterest searchers want answers, not questions.", evidence: "A", sources: ["https://runneth.com/library/research/creative-benchmarks-2026/top-asset-types"] },
  "CN-010": { description: "A title and three ticked items. Use it for a short to-do list people can check themselves against.", channels: { instagram: "strong", stories: "good", facebook: "good", linkedin: "good", tiktok: "weak", pinterest: "strong" }, why: "Checklists are reference content people save, the strongest signal on Pinterest and a top one on Instagram; on TikTok a plain list looks like a slide, not a post.", evidence: "B", sources: ["https://runneth.com/library/formats/listicle", "https://gp.demandcurve.com/lessons/ad-creative-formats"] },
  "CN-011": { description: "A headline and three numbered steps. Use it to show how simple your process is, from first contact to result.", channels: { instagram: "good", stories: "good", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "good" }, why: "Process clarity is what service buyers on LinkedIn look for; on TikTok a company process reads as an ad.", evidence: "B", sources: ["https://runneth.com/library/formats/how-to"] },
  "CN-012": { description: "A word laid out like a dictionary entry: word, kind, meaning, closing line. Use it to define a term your audience gets wrong.", channels: { instagram: "strong", stories: "weak", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "good" }, why: "A definition is small teaching people save and share on Instagram and LinkedIn; the small dictionary type is hard to read in a few-second Story.", evidence: "C" },
  "CN-013": { description: "A myth and the fact that corrects it, with a source. Use it to clear up a common misconception in your field.", channels: { instagram: "strong", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "good", pinterest: "good" }, why: "Correcting a belief with a source earns saves on Instagram and credibility on LinkedIn; five text blocks with a source are too much for a Story.", evidence: "C" },
  "CN-014": { description: "A big number of days left, with a unit and a sourced line. Use it for a real legal or market deadline your audience must meet.", channels: { instagram: "good", stories: "strong", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Urgency fits Stories, which vanish in a day, and LinkedIn for compliance dates; Pins live for months, so a deadline goes stale.", evidence: "B", sources: ["https://runneth.com/library/formats/countdown"] },
  "CN-015": { description: "A search box with what your audience types, and a headline. Use it to show the problem in their own words.", channels: { instagram: "good", stories: "strong", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "A familiar interface reads at a glance on a full phone screen; on Pinterest, itself a search engine, a fake search bar adds little.", evidence: "B", sources: ["https://runneth.com/library/formats/native-search", "https://gp.demandcurve.com/lessons/ad-creative-formats"] },
  "CN-016": { description: "A small line, a headline offer and a button. Use it for a simple direct-response ad when the offer itself is the message.", channels: { instagram: "good", stories: "strong", facebook: "strong", linkedin: "good", tiktok: "weak", pinterest: "weak" }, why: "Direct-response statics are the core of Meta ads, and a button pairs with the Stories link sticker; on TikTok and Pinterest a bare banner reads as an interruption.", evidence: "B", sources: ["https://gp.demandcurve.com/lessons/ad-creative-formats"] },
  "CN-017": { description: "What a real client said, with name and role. Use it as proof when you have a quote you are allowed to use.", channels: { instagram: "strong", stories: "good", facebook: "strong", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Testimonials rank among the top visual formats in Motion\u2019s 2026 Meta benchmark, and LinkedIn buyers trust named peers; TikTok and Pinterest favour native or inspiring posts.", evidence: "A", sources: ["https://runneth.com/library/research/creative-benchmarks-2026/top-visual-formats", "https://runneth.com/library/formats/testimonial"] },
  "CN-018": { description: "A real review with stars, the reviewer and where it was left. Use it for consumer trust when you have public reviews.", channels: { instagram: "strong", stories: "good", facebook: "strong", linkedin: "good", tiktok: "weak", pinterest: "weak" }, why: "Review statics are proven Meta proof and Facebook\u2019s broad audience checks ratings; TikTok and Pinterest users do not browse for reviews.", evidence: "A", sources: ["https://runneth.com/library/research/creative-benchmarks-2026/top-visual-formats", "https://runneth.com/library/formats/review"] },
  "CN-019": { description: "Three big figures, each with a few words. Use it to sum up your track record or a topic in numbers.", channels: { instagram: "good", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "good" }, why: "Labelled figures suit LinkedIn\u2019s proof-minded readers; three numbers and labels shrink too far in a Story and feel corporate on TikTok.", evidence: "B", sources: ["https://runneth.com/library/formats/statistic", "https://runneth.com/library/formats/infographic"] },
  "CN-020": { description: "A real photo of a person with name, role and a line. Use it to introduce yourself, a team member or a speaker.", channels: { instagram: "strong", stories: "good", facebook: "good", linkedin: "strong", tiktok: "good", pinterest: "weak" }, why: "Faces and names build trust where people follow people, on Instagram and LinkedIn; Pinterest has little use for a personal introduction.", evidence: "C" },
  "CN-021": { description: "One question clients often ask and your short answer. Use it to settle a common doubt before the sale.", channels: { instagram: "good", stories: "good", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "good" }, why: "Q&A content suits high-consideration and B2B buying, so LinkedIn leads; on TikTok a brand FAQ feels like customer service, not content.", evidence: "B", sources: ["https://runneth.com/library/formats/faq", "https://gp.demandcurve.com/lessons/ad-creative-formats"] },
  "CN-022": { description: "A note in handwriting with a signature. Use it for a personal thank-you, a promise or a word from the founder.", channels: { instagram: "strong", stories: "strong", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "A personal, lo-fi note feels native in the Instagram feed and Stories; on Pinterest a note with no reusable idea is rarely saved.", evidence: "B", sources: ["https://runneth.com/library/formats/letter", "https://runneth.com/library/formats/hand-drawn"] },
  "CN-023": { description: "An exact quote from a law, report or study, with the source. Use it when the original words are stronger than any summary.", channels: { instagram: "good", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "good" }, why: "Primary sources build authority with LinkedIn\u2019s professional audience; a verbatim quote is too long for a Story and too dry for TikTok.", evidence: "C" },
  "CN-024": { description: "Hazard tape across the frame with a word, a headline and a line. Use it to flag a risk, a mistake or a change people must notice.", channels: { instagram: "strong", stories: "strong", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "A loud pattern stops the scroll in feed and Stories; Pinterest users browse calmly for ideas, so alarm graphics fall flat.", evidence: "B", sources: ["https://runneth.com/library/formats/warning-screen"] },
  "CN-025": { description: "A sentence with a blank and the answer. Use it to invite replies or to deliver a punchline.", channels: { instagram: "strong", stories: "strong", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "A blank asks for a reply, which pairs with the Stories question sticker and Instagram comments; it gives Pinterest searchers nothing to save.", evidence: "C" },
  "CN-026": { description: "A question with two answers side by side. Use it to start a conversation or learn what your audience prefers.", channels: { instagram: "good", stories: "strong", facebook: "weak", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "Stories have a native poll sticker that turns this into real votes; Facebook demotes posts that ask for votes as engagement bait, and Pinterest has no polls.", evidence: "C" },
  "CN-027": { description: "A sticky note with a short message. Use it for a reminder, a tip or an aside that should feel handwritten.", channels: { instagram: "strong", stories: "strong", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "A sticky note feels casual and native in feed and Stories; there is too little on it for Pinterest users to save.", evidence: "B", sources: ["https://runneth.com/library/formats/post-it"] },
  "CN-028": { description: "One word filling the frame, with a line under it. Use it as a bold hook or to name a theme.", channels: { instagram: "strong", stories: "strong", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "Text-only statics lead Meta hit rates, and one word reads instantly in a Story; Pinterest needs an idea to save, not a word.", evidence: "A", sources: ["https://runneth.com/library/research/creative-benchmarks-2026/top-asset-types"] },
  "CN-029": { description: "A contract or document clause with part of it highlighted. Use it to point at the line that matters in a law, contract or policy.", channels: { instagram: "weak", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Reading a real clause fits LinkedIn\u2019s professional audience; the small document text fails in Stories, on TikTok and on Pinterest.", evidence: "B", sources: ["https://runneth.com/library/formats/document-mockup"] },
  "CN-030": { description: "Asks people to comment a keyword to get something, such as a guide. Use it to collect leads through comments and DMs.", channels: { instagram: "strong", stories: "good", facebook: "weak", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "Keyword replies drive Instagram DMs and automations; Facebook demotes comment requests as engagement bait, and Pinterest has no comment culture.", evidence: "C" },
  "CN-031": { description: "A price with what it covers, three included items and a button. Use it when your price is a selling point and you are happy to show it.", channels: { instagram: "good", stories: "good", facebook: "strong", linkedin: "good", tiktok: "weak", pinterest: "weak" }, why: "A clear price answers the first question of Meta shoppers; on TikTok and Pinterest a price list reads as an ad and is rarely saved.", evidence: "C" },
  "CN-032": { description: "A headline and four features. Use it to sum up what your product does in one image.", channels: { instagram: "good", stories: "weak", facebook: "strong", linkedin: "strong", tiktok: "weak", pinterest: "good" }, why: "Feature callouts are a core static format in Meta ads and suit buyers comparing tools on LinkedIn; four items are too dense for a Story.", evidence: "B", sources: ["https://runneth.com/library/formats/feature-benefit-pointout", "https://gp.demandcurve.com/lessons/ad-creative-formats"] },
  "CN-033": { description: "A browser window with your page or screenshot and a headline. Use it to promote a website, landing page or web app.", channels: { instagram: "good", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "good" }, why: "A web page frame promises a link, which suits LinkedIn and Facebook where posts carry one; the wide browser shrinks badly in 9:16.", evidence: "B", sources: ["https://runneth.com/library/formats/website-mockup"] },
  "CN-034": { description: "A phone showing your app screen, with a headline and a line. Use it to promote a mobile app or a phone-first service.", channels: { instagram: "strong", stories: "strong", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "A phone inside a phone feels native in Instagram and Stories; Pinterest is for ideas and products, not app screens.", evidence: "B", sources: ["https://runneth.com/library/formats/app-mockup"] },
  "CN-035": { description: "An email inbox with one message highlighted. Use it to show what your newsletter or service sends, or the email nobody wants.", channels: { instagram: "good", stories: "good", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Email is daily work life, so it lands on LinkedIn; TikTok and Pinterest audiences do not browse to look at inboxes.", evidence: "B", sources: ["https://runneth.com/library/formats/email-mockup"] },
  "CN-036": { description: "A coupon with the offer, a detail, a code and an end date. Use it for a real discount with a code.", channels: { instagram: "good", stories: "strong", facebook: "strong", linkedin: "weak", tiktok: "good", pinterest: "weak" }, why: "Codes and short validity fit Stories and Facebook\u2019s deal-minded audience; LinkedIn is not a coupon feed, and Pins outlive the end date.", evidence: "C" },
  "CN-037": { description: "Four dated steps on a line. Use it to show a project plan, a history or what happens after someone signs up.", channels: { instagram: "good", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "good" }, why: "Plans and histories suit LinkedIn\u2019s work context; four dated steps are too dense for a Story and dry for TikTok.", evidence: "B", sources: ["https://runneth.com/library/formats/infographic"] },
  "CN-038": { description: "Two columns comparing you and the usual alternative across three rows. Use it when your differences are real and checkable.", channels: { instagram: "good", stories: "weak", facebook: "strong", linkedin: "strong", tiktok: "good", pinterest: "weak" }, why: "Us-vs-them is a core Meta static and helps B2B buyers compare on LinkedIn; a table is cramped in 9:16 and Pinterest users do not save sales pitches.", evidence: "B", sources: ["https://runneth.com/library/formats/us-vs-them", "https://gp.demandcurve.com/lessons/ad-creative-formats", "https://alexcooper.beehiiv.com/p/7-rules-for-high-converting-static-ads"] },
  "CN-039": { description: "A scale from a chaotic end to an ordered end, with markers for now and after. Use it to show the shift your offer brings.", channels: { instagram: "good", stories: "good", facebook: "good", linkedin: "strong", tiktok: "good", pinterest: "weak" }, why: "Transformation framing suits LinkedIn readers who run messy processes; Pinterest favours concrete visual ideas over abstract scales.", evidence: "C" },
  "CN-040": { description: "Two panels: the wrong way and the right way to do something. Use it to correct a common mistake.", channels: { instagram: "strong", stories: "good", facebook: "good", linkedin: "good", tiktok: "strong", pinterest: "good" }, why: "Do-and-don\u2019t pairs teach fast and get saved and sent on Instagram and TikTok; they are useful but not special on the other feeds.", evidence: "B", sources: ["https://gp.demandcurve.com/lessons/ad-creative-formats"] },
  "CN-041": { description: "Old price crossed out, new price, and why and until when. Use it for a real reduction with an end date.", channels: { instagram: "good", stories: "strong", facebook: "strong", linkedin: "weak", tiktok: "good", pinterest: "weak" }, why: "Price anchors over-capture spend in Motion\u2019s 2026 Meta benchmark and suit Stories urgency; LinkedIn is not a deals feed, and Pins outlive the sale.", evidence: "A", sources: ["https://runneth.com/library/research/creative-benchmarks-2026/top-hook-tactics", "https://runneth.com/library/hooks/tactics/price-anchor"] },
  "CN-042": { description: "A phone note with a title and three lines. Use it for a list or confession that should feel like it was not designed.", channels: { instagram: "strong", stories: "strong", facebook: "good", linkedin: "good", tiktok: "strong", pinterest: "weak" }, why: "The notes-app look reads as a post, not an ad, on Instagram, Stories and TikTok; Pinterest users want polished ideas to save.", evidence: "B", sources: ["https://runneth.com/library/formats/notes-app", "https://marketingexamples.com/ads/ugly"] },
  "CN-043": { description: "Your own text post shown as a social post with name and handle. Use it to turn an opinion into an image.", channels: { instagram: "strong", stories: "good", facebook: "good", linkedin: "strong", tiktok: "good", pinterest: "weak" }, why: "Screenshot-style opinions travel well on Instagram and LinkedIn; Pinterest has no use for social chatter.", evidence: "B", sources: ["https://runneth.com/library/formats/social-media-mockup"] },
  "CN-044": { description: "What to stop doing and what to do instead. Use it for a blunt correction of a habit in your field.", channels: { instagram: "strong", stories: "good", facebook: "good", linkedin: "good", tiktok: "strong", pinterest: "good" }, why: "Text-only statics top Meta hit rates, and blunt advice earns comments on LinkedIn and TikTok; it saves less well than a full how-to on Pinterest.", evidence: "A", sources: ["https://runneth.com/library/research/creative-benchmarks-2026/top-asset-types"] },
  "CN-045": { description: "A label and one contrarian opinion. Use it to take a stand and start a discussion.", channels: { instagram: "strong", stories: "good", facebook: "good", linkedin: "strong", tiktok: "strong", pinterest: "weak" }, why: "Opinions drive comments on LinkedIn, Instagram and TikTok; Pinterest is a search tool for ideas, not debate.", evidence: "A", sources: ["https://runneth.com/library/research/creative-benchmarks-2026/top-asset-types"] },
  "CN-046": { description: "A label and the one thing that matters most. Use it to focus a lesson or a priority into one line.", channels: { instagram: "strong", stories: "strong", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "One idea reads instantly in feed and Stories and fits LinkedIn advice posts; one line is rarely saved on Pinterest.", evidence: "A", sources: ["https://runneth.com/library/research/creative-benchmarks-2026/top-asset-types"] },
  "CN-047": { description: "A receipt listing what a problem costs, with a total. Use it to show the hidden price of not acting, in words.", channels: { instagram: "strong", stories: "good", facebook: "good", linkedin: "good", tiktok: "strong", pinterest: "weak" }, why: "A playful receipt is a sendable joke on Instagram and TikTok; Pinterest users search for ideas, not someone else\u2019s costs.", evidence: "C" },
  "CN-048": { description: "A sentence on a whiteboard with words underlined. Use it for a teaching moment or a rule from a workshop.", channels: { instagram: "good", stories: "good", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "good" }, why: "A whiteboard says workshop, which suits LinkedIn\u2019s learning-at-work audience; on TikTok a static whiteboard feels like a lecture.", evidence: "B", sources: ["https://runneth.com/library/formats/whiteboard"] },
  "CN-049": { description: "A road sign with a word and a top line. Use it to signal a direction, a stop or a turning point.", channels: { instagram: "good", stories: "strong", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "One sign reads in a glance, which suits full-screen Stories; there is little on it to save on Pinterest.", evidence: "B", sources: ["https://runneth.com/library/formats/sign"] },
  "CN-050": { description: "A loading bar with what is loading and a line for the meantime. Use it for a teaser, a launch build-up or a joke about waiting.", channels: { instagram: "good", stories: "strong", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "Teasers suit Stories, seen in sequence and gone in a day; Pins live for months, so a teaser has no lasting value there.", evidence: "B", sources: ["https://runneth.com/library/formats/ui-mockup"] },
  "CN-051": { description: "A system error box with a title, a message and a button. Use it to name a problem in a way that feels like a glitch.", channels: { instagram: "strong", stories: "strong", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "A familiar system pop-up interrupts the scroll in feed and Stories; Pinterest users skip screens with nothing to save.", evidence: "B", sources: ["https://runneth.com/library/formats/warning-screen", "https://gp.demandcurve.com/lessons/ad-creative-formats"] },
  "CN-052": { description: "A calendar invite with the event, the time and a note. Use it to promote an event, a deadline or a meeting slot.", channels: { instagram: "good", stories: "strong", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "A dated invite fits Stories urgency and LinkedIn\u2019s work calendars; it goes stale on Pinterest and reads as admin on TikTok.", evidence: "B", sources: ["https://runneth.com/library/formats/calendar-app-mockup"] },
  "CN-053": { description: "A headline with an arrow pointing at a small last line. Use it when the twist or the catch sits in the details.", channels: { instagram: "strong", stories: "weak", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "The arrow forces a second look in the Instagram feed; small print is hard to read in a fast Story and gives Pinterest nothing to save.", evidence: "C" },
  "CN-054": { description: "Your own photo in a polaroid frame with a caption. Use it for a behind-the-scenes moment or a memory.", channels: { instagram: "strong", stories: "good", facebook: "strong", linkedin: "weak", tiktok: "good", pinterest: "good" }, why: "A personal photo fits Instagram and Facebook, where people share moments; on LinkedIn a polaroid feels off key for work.", evidence: "C" },
  "CN-055": { description: "Three short client quotes, each with who said it. Use it when several real clients say the same thing.", channels: { instagram: "good", stories: "weak", facebook: "strong", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Stacked testimonials are proven Meta proof and suit LinkedIn buyers; three quotes are too dense for Stories and too ad-like for TikTok.", evidence: "A", sources: ["https://runneth.com/library/research/creative-benchmarks-2026/top-visual-formats", "https://runneth.com/library/formats/social-proof-mashup"] },
  "CN-056": { description: "Who, the problem, what you did and how it went. Use it for a compact case story from a real client.", channels: { instagram: "good", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Case studies lean on facts and suit B2B buyers on LinkedIn; four text blocks fail in Stories, and nobody searches Pinterest for cases.", evidence: "B", sources: ["https://runneth.com/library/formats/case-study"] },
  "CN-057": { description: "A short letter with a greeting and a signature. Use it for a personal message from the founder: a launch, a change, a thank-you.", channels: { instagram: "good", stories: "weak", facebook: "strong", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "A signed letter makes the brand human on LinkedIn and with Facebook\u2019s older audience; long text fails in Stories and on TikTok.", evidence: "B", sources: ["https://runneth.com/library/formats/letter", "https://runneth.com/library/formats/founder"] },
  "CN-058": { description: "A seal with a promise and its terms. Use it when you really offer a guarantee that lowers the risk of buying.", channels: { instagram: "good", stories: "good", facebook: "strong", linkedin: "good", tiktok: "weak", pinterest: "weak" }, why: "Risk reversal helps cold buyers in Meta ads, Facebook above all; on TikTok and Pinterest a seal reads as a banner.", evidence: "B", sources: ["https://runneth.com/library/formats/certification-badge"] },
  "CN-059": { description: "Three people with what each one does for the client. Use it to show there are real people behind a service.", channels: { instagram: "good", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Named people build trust in a service sold on LinkedIn; three names and roles are too small for Stories.", evidence: "C" },
  "CN-060": { description: "Six client names under a title. Use it when clients agreed to be named and their names mean something to your audience.", channels: { instagram: "weak", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Recognised clients are the proof B2B buyers look for on LinkedIn; a list of names has no native fit on TikTok or Pinterest.", evidence: "B", sources: ["https://gp.demandcurve.com/lessons/ad-creative-formats"] },
  "CN-061": { description: "A certificate with what it is, who issued it and the year. Use it to show a real qualification or accreditation.", channels: { instagram: "weak", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Credentials matter most to LinkedIn\u2019s professional audience; a certificate is neither entertainment for TikTok nor an idea to save on Pinterest.", evidence: "B", sources: ["https://runneth.com/library/formats/certification-badge"] },
  "CN-062": { description: "A tag, one feature, one line and a screenshot. Use it to spotlight a single feature of your software.", channels: { instagram: "good", stories: "good", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "One feature with proof suits software buyers on LinkedIn; TikTok and Pinterest reward native or inspiring posts over product screens.", evidence: "B", sources: ["https://runneth.com/library/formats/feature-benefit-pointout", "https://runneth.com/library/formats/ui-mockup"] },
  "CN-063": { description: "Two plans side by side, each with price and who it is for. Use it when choosing between two options is the main question.", channels: { instagram: "good", stories: "weak", facebook: "strong", linkedin: "good", tiktok: "weak", pinterest: "weak" }, why: "A small comparison makes a price choice easy for Meta shoppers; two columns of prices are cramped in Stories and off key on TikTok and Pinterest.", evidence: "B", sources: ["https://www.nngroup.com/articles/comparison-tables/"] },
  "CN-064": { description: "Three steps on one line under a title. Use it to explain your service in one glance.", channels: { instagram: "good", stories: "strong", facebook: "good", linkedin: "good", tiktok: "weak", pinterest: "good" }, why: "Three short steps read in a glance in a Story; on TikTok a company process reads as an ad.", evidence: "B", sources: ["https://runneth.com/library/formats/how-to"] },
  "CN-065": { description: "An invitation, a web address and a line under it. Use it to send people to one page.", channels: { instagram: "weak", stories: "strong", facebook: "good", linkedin: "good", tiktok: "weak", pinterest: "good" }, why: "Stories carry a link sticker and Facebook and LinkedIn posts take links; Instagram feed captions cannot hold a clickable link.", evidence: "C" },
  "CN-066": { description: "What happens first, then, last, and a button to book a call. Use it to lower the fear of a discovery or sales call.", channels: { instagram: "good", stories: "good", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Booking a call is the normal B2B next step on LinkedIn; TikTok and Pinterest users are not shopping for a service call.", evidence: "C" },
  "CN-067": { description: "A date and three new things. Use it for a product update or a changelog.", channels: { instagram: "weak", stories: "good", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Product news suits LinkedIn\u2019s work audience and existing customers; updates go stale on Pinterest and bore TikTok.", evidence: "C" },
  "CN-068": { description: "Now, soon and later on a simple roadmap. Use it to share plans and build anticipation.", channels: { instagram: "weak", stories: "good", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Roadmaps interest customers and buyers on LinkedIn; they go stale on Pinterest and bore TikTok.", evidence: "C" },
  "CN-069": { description: "Five tools, or kinds of tools, your product connects with. Use it to answer the \u201Cwill it fit my setup\u201D doubt.", channels: { instagram: "weak", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Integrations are a B2B buying question, settled on LinkedIn; on visual consumer feeds a list of tools adds little.", evidence: "C" },
  "CN-070": { description: "Who it is for and three signs you are that person. Use it to qualify your audience so the right people respond.", channels: { instagram: "good", stories: "good", facebook: "strong", linkedin: "strong", tiktok: "good", pinterest: "weak" }, why: "Calling out the reader works in targeted Meta and LinkedIn ads; Pinterest searches start from ideas, not from self-diagnosis.", evidence: "C" },
  "CN-071": { description: "Expectation on one side, reality on the other. Use it for a relatable joke about your field.", channels: { instagram: "strong", stories: "good", facebook: "good", linkedin: "good", tiktok: "strong", pinterest: "weak" }, why: "Relatable humour gets sent, the reach signal Mosseri names, and fits TikTok\u2019s culture; Pinterest users save ideas, not jokes.", evidence: "B", sources: ["https://runneth.com/library/formats/meme", "https://gp.demandcurve.com/lessons/ad-creative-formats"] },
  "CN-072": { description: "Today, then and in the end: what happens if nothing changes. Use it to show the cost of waiting.", channels: { instagram: "good", stories: "good", facebook: "good", linkedin: "strong", tiktok: "good", pinterest: "weak" }, why: "Problem agitation suits considered B2B purchases on LinkedIn; a warning about delay gives Pinterest users nothing to save.", evidence: "B", sources: ["https://runneth.com/library/formats/problem-agitation", "https://gp.demandcurve.com/lessons/ad-creative-formats"] },
  "CN-073": { description: "Two columns: what a choice costs you and what it leaves you. Use it to weigh a decision honestly.", channels: { instagram: "good", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "good", pinterest: "weak" }, why: "Weighing a choice suits LinkedIn\u2019s decision makers; two columns of text are cramped in a Story and dull on Pinterest.", evidence: "C" },
  "CN-074": { description: "Your own picture with a top line and a bottom line. Use it for humour that makes a point your audience recognises.", channels: { instagram: "strong", stories: "good", facebook: "good", linkedin: "good", tiktok: "strong", pinterest: "weak" }, why: "Memes are made to be sent, which drives Instagram reach, and they match TikTok\u2019s culture; Pinterest users search for ideas, not jokes.", evidence: "B", sources: ["https://runneth.com/library/formats/meme", "https://gp.demandcurve.com/lessons/ad-creative-formats"] },
  "CN-075": { description: "Two circles and what sits where they overlap. Use it to show where two skills, markets or ideas meet.", channels: { instagram: "good", stories: "good", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "good" }, why: "A Venn diagram is a familiar framework on LinkedIn; on TikTok a static diagram feels like a lecture.", evidence: "C" },
  "CN-076": { description: "Where you are, two steps, and where you get. Use it to show a path from a problem to a result.", channels: { instagram: "good", stories: "good", facebook: "good", linkedin: "strong", tiktok: "good", pinterest: "weak" }, why: "A path to a result suits LinkedIn readers planning change; on Pinterest an abstract path is less useful than a real how-to.", evidence: "C" },
  "CN-077": { description: "A scale between two ends with your mark on it. Use it to place yourself or an idea on a spectrum.", channels: { instagram: "good", stories: "good", facebook: "good", linkedin: "strong", tiktok: "good", pinterest: "weak" }, why: "Positioning on a spectrum is a LinkedIn opinion device; it gives Pinterest searchers nothing to act on.", evidence: "C" },
  "CN-078": { description: "Days, hours and minutes to a real closing date. Use it for the last days of an offer or an enrolment.", channels: { instagram: "good", stories: "strong", facebook: "strong", linkedin: "good", tiktok: "weak", pinterest: "weak" }, why: "Countdowns fit Stories, gone in a day, and Facebook offer ads; Pins resurface for months, long after the date.", evidence: "B", sources: ["https://runneth.com/library/formats/countdown"] },
  "CN-079": { description: "Three items, one price. Use it to sell a package that is worth more than its parts.", channels: { instagram: "good", stories: "good", facebook: "strong", linkedin: "weak", tiktok: "good", pinterest: "good" }, why: "Bundles suit consumer shoppers on Facebook; LinkedIn\u2019s work feed is not where people buy packs.", evidence: "C" },
  "CN-080": { description: "An early price until a date, then the full price. Use it for a real early-bird offer on a course or an event.", channels: { instagram: "good", stories: "strong", facebook: "strong", linkedin: "good", tiktok: "weak", pinterest: "weak" }, why: "Price anchors over-capture spend in Motion\u2019s 2026 Meta data and the date suits Stories urgency; Pins outlive the deadline.", evidence: "A", sources: ["https://runneth.com/library/research/creative-benchmarks-2026/top-hook-tactics", "https://runneth.com/library/hooks/tactics/price-anchor"] },
  "CN-081": { description: "A big number of places left and a button. Use it when seats are really limited.", channels: { instagram: "good", stories: "strong", facebook: "good", linkedin: "good", tiktok: "weak", pinterest: "weak" }, why: "Real scarcity suits the urgency of Stories; Pins live on after the places are gone, and TikTok users rarely book seats from a banner.", evidence: "C" },
  "CN-082": { description: "A label, a title, three lines on what the trial includes and a button. Use it to promote a real free trial.", channels: { instagram: "good", stories: "good", facebook: "strong", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Trials suit software buyers in Meta and LinkedIn ads; on TikTok and Pinterest a trial banner reads as an interruption.", evidence: "C" },
  "CN-083": { description: "A title, four included items and a last line. Use it to show the contents of a course, box or package.", channels: { instagram: "strong", stories: "good", facebook: "strong", linkedin: "good", tiktok: "good", pinterest: "good" }, why: "Showing exactly what you get answers the buyer\u2019s main question in Meta ads; it is solid but not special on the other feeds.", evidence: "C" },
  "CN-084": { description: "A form field and a button to join a waiting list. Use it before a launch to collect interest.", channels: { instagram: "good", stories: "strong", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "Pre-launch sign-ups fit Stories with a link sticker; Pinterest is for things people can act on now.", evidence: "C" },
  "CN-085": { description: "A guide cover with a title, a line and a call to action. Use it to promote a lead magnet: a guide, checklist or ebook.", channels: { instagram: "good", stories: "good", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "strong" }, why: "LinkedIn names ebooks and whitepapers as document-ad content, and Pinterest rewards helpful resources; TikTok users seldom leave the app for a PDF.", evidence: "B", sources: ["https://business.linkedin.com/marketing-solutions/native-advertising/document-ads"] },
  "CN-086": { description: "An event ticket with the kind of event, title, date, time and call to action. Use it to promote a workshop, webinar or live event.", channels: { instagram: "good", stories: "strong", facebook: "strong", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Events with a date suit Stories urgency, Facebook events and LinkedIn professional sessions; the date goes stale on Pinterest.", evidence: "B", sources: ["https://runneth.com/library/formats/event-announcement"] },
  "CN-087": { description: "What you get, what they get, and a line. Use it for a referral offer.", channels: { instagram: "good", stories: "good", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Bringing a colleague is a work action that suits LinkedIn; referral asks are weak on TikTok and Pinterest, and on Facebook avoid \u201Ctag a friend\u201D.", evidence: "C" },
  "CN-088": { description: "A label, one tip and why it works. Use it for one quick piece of advice.", channels: { instagram: "strong", stories: "good", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "strong" }, why: "One useful tip is what people save on Instagram and Pinterest and read on LinkedIn; good but less distinctive in Stories and on TikTok.", evidence: "B", sources: ["https://runneth.com/library/formats/educational", "https://gp.demandcurve.com/lessons/ad-creative-formats"] },
  "CN-089": { description: "Four terms and their meanings on one sheet. Use it for a glossary or reference people keep.", channels: { instagram: "strong", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "good", pinterest: "strong" }, why: "Reference sheets are what people save on Pinterest and Instagram; eight text blocks are unreadable in a Story.", evidence: "B", sources: ["https://runneth.com/library/formats/educational", "https://runneth.com/library/formats/infographic"] },
  "CN-090": { description: "First plus second equals the result, with a line. Use it to compress an idea into a memorable equation.", channels: { instagram: "strong", stories: "good", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "good" }, why: "A formula is a compact framework people share on Instagram and LinkedIn; solid but less distinctive elsewhere.", evidence: "C" },
  "CN-091": { description: "Three levels from base to top. Use it to show priorities or what must come first.", channels: { instagram: "good", stories: "good", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "good" }, why: "A pyramid is a classic framework for LinkedIn\u2019s planning audience; on TikTok a static diagram feels like a lecture.", evidence: "C" },
  "CN-092": { description: "A question with what to do if yes and if no. Use it for a quick self-check.", channels: { instagram: "good", stories: "strong", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "good" }, why: "Yes-or-no reads in a tap and mirrors the Stories poll; elsewhere it is a light, useful self-check.", evidence: "C" },
  "CN-093": { description: "A two-by-two matrix with axes and four labelled quadrants. Use it to sort options by two criteria.", channels: { instagram: "good", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "good" }, why: "Matrices are a staple of LinkedIn business frameworks; six labels shrink too much in 9:16 and feel like a lecture on TikTok.", evidence: "C" },
  "CN-094": { description: "A ready-made message people can copy and send, with a call to action. Use it to give a script for an email, DM or request.", channels: { instagram: "strong", stories: "good", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "good" }, why: "Scripts are practical content people save and send on Instagram and use at work from LinkedIn; good elsewhere.", evidence: "C" },
  "CN-095": { description: "The first slide of a carousel: label, title, line under it and a swipe cue. Use it to open a teaching carousel.", channels: { instagram: "strong", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "strong", pinterest: "good" }, why: "Carousels earn the highest median engagement on Instagram and LinkedIn (Buffer 2026), and TikTok photo mode swipes too; a swipe cue means nothing in Stories.", evidence: "B", sources: ["https://business.linkedin.com/advertise/ads/sponsored-content/carousel-ads/tips", "https://www.socialinsider.io/blog/linkedin-carousel/", "https://buffer.com/resources/state-of-social-media-engagement-2026/"] },
  "CN-096": { description: "A numbered step with a title, text and what comes next. Use it as a page inside a teaching carousel.", channels: { instagram: "strong", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "good", pinterest: "weak" }, why: "Body pages carry the value in Instagram and LinkedIn carousels; alone in a Story or as a Pin, a step without the rest makes no sense.", evidence: "B", sources: ["https://www.oktopost.com/blog/linkedin-carousel-pdf-best-practices/", "https://www.socialinsider.io/blog/linkedin-carousel/"] },
  "CN-097": { description: "A title, three points and a prompt to save. Use it for a compact list worth coming back to.", channels: { instagram: "strong", stories: "weak", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "strong" }, why: "Saves are a ranking signal on Instagram and the strongest one on Pinterest; Stories vanish in a day, so a save prompt there is wasted.", evidence: "B", sources: ["https://www.socialinsider.io/blog/linkedin-carousel/", "https://www.socialmediatoday.com/news/instagram-shares-algorithm-insights-2025/738034/"] },
  "CN-098": { description: "Three names and roles under a title. Use it to introduce your team.", channels: { instagram: "good", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "A team page builds trust with LinkedIn buyers of services; names and roles are small in Stories and of no interest on TikTok or Pinterest.", evidence: "C" },
  "CN-099": { description: "Three outlets that covered you. Use it when you have real press mentions.", channels: { instagram: "good", stories: "good", facebook: "strong", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Press borrows trust from known outlets, which works on Facebook and LinkedIn; TikTok and Pinterest users do not respond to logos.", evidence: "B", sources: ["https://runneth.com/library/formats/press", "https://gp.demandcurve.com/lessons/ad-creative-formats"] },
  "CN-100": { description: "Three client questions, each with a short answer. Use it as an FAQ in one image.", channels: { instagram: "good", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "good" }, why: "Q&A suits B2B and high-consideration buyers on LinkedIn; six text blocks fail in Stories and on TikTok\u2019s fast feed.", evidence: "B", sources: ["https://runneth.com/library/formats/faq", "https://gp.demandcurve.com/lessons/ad-creative-formats"] },
  "CN-101": { description: "Four items that make up your price. Use it to justify a quote and build trust in your pricing.", channels: { instagram: "weak", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Price transparency matters to B2B buyers on LinkedIn; a cost breakdown is dense for Stories and dull on TikTok and Pinterest.", evidence: "C" },
  "CN-102": { description: "A big reply time and a line. Use it when fast answers are a real promise of your service.", channels: { instagram: "good", stories: "strong", facebook: "strong", linkedin: "good", tiktok: "weak", pinterest: "weak" }, why: "One big promise reads in a glance in Stories and reassures Facebook\u2019s local-service audience; it gives Pinterest and TikTok nothing to save or share.", evidence: "C" },
  "CN-103": { description: "A terminal with a command and its answers. Use it for a tech audience or to show automation.", channels: { instagram: "good", stories: "good", facebook: "weak", linkedin: "strong", tiktok: "good", pinterest: "weak" }, why: "Developers and tech buyers on LinkedIn read a terminal instantly; Facebook\u2019s broad audience and Pinterest\u2019s browsers do not.", evidence: "C" },
  "CN-104": { description: "A voice-note bubble with a length and lines. Use it to make a message feel personal, like a voice memo.", channels: { instagram: "good", stories: "strong", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "A voice note feels personal on a full phone screen; Pinterest users have no use for one.", evidence: "C" },
  "CN-105": { description: "A newspaper front page with your headline. Use it to make an announcement feel like news.", channels: { instagram: "good", stories: "good", facebook: "strong", linkedin: "strong", tiktok: "good", pinterest: "weak" }, why: "The press look makes news feel bigger on Facebook and LinkedIn; on Pinterest an announcement has no lasting value.", evidence: "B", sources: ["https://gp.demandcurve.com/lessons/ad-creative-formats", "https://runneth.com/library/formats/editorial"] },
  "CN-106": { description: "A spreadsheet cell with a formula and a result. Use it for office humour or to show a calculation.", channels: { instagram: "good", stories: "good", facebook: "good", linkedin: "strong", tiktok: "good", pinterest: "weak" }, why: "Spreadsheets are shared office language, so they land on LinkedIn; Pinterest users do not save jokes about Excel.", evidence: "C" },
  "CN-107": { description: "An automatic reply email with a subject and a message. Use it for a holiday notice or a joke about being unreachable.", channels: { instagram: "good", stories: "good", facebook: "good", linkedin: "strong", tiktok: "good", pinterest: "weak" }, why: "Out-of-office is work humour that fits LinkedIn; on Pinterest it has no reason to be saved.", evidence: "B", sources: ["https://runneth.com/library/formats/email-mockup"] },
  "CN-108": { description: "A dashboard with three tiles. Use it to show what your software tracks, without figures.", channels: { instagram: "weak", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Dashboards speak to software buyers on LinkedIn; three tiles are small in Stories and dull on TikTok and Pinterest.", evidence: "B", sources: ["https://runneth.com/library/formats/ui-mockup"] },
  "CN-109": { description: "A command bar with three actions. Use it to show your product does things fast from one input.", channels: { instagram: "weak", stories: "good", facebook: "weak", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Command bars are familiar to the tech audience on LinkedIn; Facebook, TikTok and Pinterest users rarely recognise one.", evidence: "C" },
  "CN-110": { description: "Three on and off switches. Use it to show settings, choices or habits turned on and off.", channels: { instagram: "strong", stories: "strong", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "Toggles read at a glance like a phone setting, in feed and in Stories; they give Pinterest users nothing to save.", evidence: "C" },
  "CN-111": { description: "A board with three columns and cards. Use it to show a workflow or the status of a project.", channels: { instagram: "weak", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Boards are how teams work, so this lands on LinkedIn; columns of cards are small in Stories and dull on TikTok and Pinterest.", evidence: "C" },
  "CN-112": { description: "A video player frame with a title and a length. Use it to promote a video, a course lesson or a recording.", channels: { instagram: "good", stories: "good", facebook: "strong", linkedin: "strong", tiktok: "weak", pinterest: "good" }, why: "A play frame promises something to watch, which suits Facebook and LinkedIn link posts; inside TikTok\u2019s real videos a fake player looks odd.", evidence: "B", sources: ["https://runneth.com/library/formats/youtube-mockup"] },
  "CN-113": { description: "A scale with a light side and a heavier side. Use it to show what outweighs what.", channels: { instagram: "good", stories: "good", facebook: "good", linkedin: "strong", tiktok: "good", pinterest: "weak" }, why: "A weighed choice suits LinkedIn\u2019s decision makers; Pinterest users want concrete ideas, not metaphors.", evidence: "C" },
  "CN-114": { description: "The tip above the water and three things under it. Use it to show the hidden work or causes behind something visible.", channels: { instagram: "strong", stories: "good", facebook: "good", linkedin: "good", tiktok: "strong", pinterest: "good" }, why: "The iceberg is a known internet format people share on Instagram and TikTok and fits LinkedIn\u2019s \u201Chidden work\u201D posts; four layers are small in a Story.", evidence: "C" },
  "CN-115": { description: "Two columns: what clients say and what they mean, three times. Use it for a knowing joke about your field.", channels: { instagram: "strong", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "strong", pinterest: "weak" }, why: "Insider humour gets sent on Instagram and TikTok and shared on LinkedIn; six text cells are too much for a Story.", evidence: "C" },
  "CN-116": { description: "Three levels from beginner to expert. Use it to show stages of skill or maturity.", channels: { instagram: "strong", stories: "good", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "good" }, why: "Maturity levels let readers place themselves, which drives saves on Instagram and comments on LinkedIn; good elsewhere.", evidence: "C" },
  "CN-117": { description: "Three things to do more and three to do less. Use it for a resolution list or a change of habits.", channels: { instagram: "strong", stories: "weak", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "strong" }, why: "Habit lists are saved on Instagram and Pinterest and fit LinkedIn\u2019s work advice; eight lines are too many for a Story.", evidence: "C" },
  "CN-118": { description: "A product photo with a big offer band, a headline, a button and terms. Use it for a real discount on a physical or packaged product.", channels: { instagram: "strong", stories: "strong", facebook: "strong", linkedin: "weak", tiktok: "good", pinterest: "good" }, why: "Offer-first banners had the top hit rate in Motion\u2019s 2026 Meta benchmark; LinkedIn\u2019s work feed is a poor place for consumer discounts.", evidence: "A", sources: ["https://runneth.com/library/research/creative-benchmarks-2026/top-visual-formats", "https://runneth.com/library/formats/offer-first-banner"] },
  "CN-119": { description: "A real product photo with a benefit headline beside it. Use it as the default product ad when the product sells itself.", channels: { instagram: "strong", stories: "good", facebook: "strong", linkedin: "weak", tiktok: "good", pinterest: "strong" }, why: "Product image with text ranked second in Motion\u2019s 2026 asset data, and Pinterest favours products shown well; LinkedIn rarely sells consumer goods.", evidence: "A", sources: ["https://runneth.com/library/research/creative-benchmarks-2026/top-asset-types", "https://taylorsicard.com/blog/dtc-ad-formats-2026"] },
  "CN-120": { description: "A product photo with lines pointing to four features and their details. Use it to show what each part of a product does.", channels: { instagram: "strong", stories: "good", facebook: "strong", linkedin: "weak", tiktok: "good", pinterest: "strong" }, why: "Callouts teach the product without a paragraph, which suits Meta ads and Pinterest product research; LinkedIn rarely sells physical products.", evidence: "B", sources: ["https://runneth.com/library/formats/feature-benefit-pointout", "https://gp.demandcurve.com/lessons/ad-creative-formats", "https://www.foreplay.co/adlibrary/formats"] },
  "CN-121": { description: "Several photos in one frame with captions and a headline. Use it to show range: variants, uses or moments.", channels: { instagram: "strong", stories: "good", facebook: "good", linkedin: "weak", tiktok: "good", pinterest: "strong" }, why: "In a Pinterest brand-lift study, collage ads beat every other format Bobbi Brown tested; LinkedIn\u2019s audience has little use for a mood board.", evidence: "A", sources: ["https://business.pinterest.com/en-au/success-stories/bobbi-brown-collage-ads/", "https://runneth.com/library/formats/collage"] },
  "CN-122": { description: "Two unretouched photos of the same subject, before and after, with labels. Use it when the change itself is the proof.", channels: { instagram: "strong", stories: "good", facebook: "strong", linkedin: "weak", tiktok: "strong", pinterest: "strong" }, why: "Shown change convinces people who suspect they have the problem, on Meta, TikTok and Pinterest alike; on LinkedIn it fits only visual services.", evidence: "B", sources: ["https://runneth.com/library/formats/before-and-after", "https://www.foreplay.co/adlibrary/formats", "https://alexcooper.beehiiv.com/p/7-rules-for-high-converting-static-ads"] },
  "CN-123": { description: "A price divided into a daily amount next to an everyday comparison. Use it when the full price feels big but the daily cost is small.", channels: { instagram: "good", stories: "good", facebook: "strong", linkedin: "good", tiktok: "weak", pinterest: "weak" }, why: "Price anchoring is a top hook tactic in Motion\u2019s 2026 Meta data; TikTok and Pinterest audiences rarely respond to price arithmetic.", evidence: "A", sources: ["https://runneth.com/library/research/creative-benchmarks-2026/top-hook-tactics", "https://runneth.com/library/hooks/tactics/price-anchor"] },
  "CN-124": { description: "A product photo with up to five reasons and a button. Use it as a mini landing page for one product.", channels: { instagram: "good", stories: "weak", facebook: "strong", linkedin: "good", tiktok: "good", pinterest: "strong" }, why: "Reasons-why lists are a core Meta static and Pinterest users research purchases; five reasons are too much for a Story.", evidence: "B", sources: ["https://www.foreplay.co/adlibrary/formats", "https://taylorsicard.com/blog/dtc-ad-formats-2026", "https://runneth.com/blog/static-ads-creative-strategy"] },
  "CN-125": { description: "A grid that alternates pictures and short text cells. Use it to pack several proof points into one static.", channels: { instagram: "strong", stories: "weak", facebook: "strong", linkedin: "good", tiktok: "good", pinterest: "good" }, why: "The checkerboard packs carousel-style proof into one Meta static; its small cells do not survive 9:16.", evidence: "B", sources: ["https://www.admetrics.io/post/five-static-ad-formats-outperforming-video-in-2026", "https://runneth.com/library/formats/grid-swap"] },
  "CN-126": { description: "A casual photo with native-looking text pills and a sticker. Use it when content should feel organic, not designed.", channels: { instagram: "strong", stories: "strong", facebook: "good", linkedin: "weak", tiktok: "strong", pinterest: "weak" }, why: "Native captions blend into Stories and TikTok, where low-polish posts do well; LinkedIn and Pinterest expect a cleaner look.", evidence: "B", sources: ["https://runneth.com/library/formats/ugc-overlay", "https://marketingexamples.com/ads/ugly", "https://gp.demandcurve.com/lessons/ad-creative-formats"] },
  "CN-127": { description: "A real comment quoted on screen with your answer and proof. Use it to turn a common objection into a reason to buy.", channels: { instagram: "strong", stories: "good", facebook: "strong", linkedin: "good", tiktok: "strong", pinterest: "weak" }, why: "Comment replies are native on TikTok and Instagram and work as Meta ads; Pinterest has no comment culture to borrow from.", evidence: "B", sources: ["https://runneth.com/library/formats/comment-response", "https://runneth.com/library/talk/the-30-ad-formats-every-top-brand-is-stealing-in-2025/"] },
  "CN-128": { description: "An outlet\u2019s exact words, the article title and the date. Use it when real coverage says something good about you.", channels: { instagram: "good", stories: "good", facebook: "strong", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Coverage from a trusted outlet reassures Facebook and LinkedIn audiences; TikTok and Pinterest users do not respond to press logos.", evidence: "B", sources: ["https://runneth.com/library/formats/press", "https://gp.demandcurve.com/lessons/ad-creative-formats", "https://www.foreplay.co/adlibrary/formats"] },
  "CN-129": { description: "A real low-star review, word for word, with your reply and what you changed. Use it to build credibility with sceptical buyers.", channels: { instagram: "good", stories: "weak", facebook: "strong", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "An honest \u201Canti-ad\u201D disrupts the feed and builds trust with cold Facebook audiences; a review plus a reply is too much text for Stories.", evidence: "B", sources: ["https://www.admetrics.io/post/five-static-ad-formats-outperforming-video-in-2026", "https://runneth.com/library/formats/review"] },
  "CN-130": { description: "A cart-style breakdown with items, a discount, a total and a button. Use it to make a deal concrete at the moment of decision.", channels: { instagram: "good", stories: "strong", facebook: "strong", linkedin: "weak", tiktok: "good", pinterest: "weak" }, why: "A checkout look moves warm Meta audiences to buy, and a phone cart fits Stories; LinkedIn and Pinterest are not checkout moments.", evidence: "B", sources: ["https://runneth.com/library/formats/checkout-mockup"] },
  "CN-131": { description: "A real screenshot with a hand-drawn circle and a scribbled note. Use it to point at the one thing that matters on a screen.", channels: { instagram: "strong", stories: "good", facebook: "good", linkedin: "strong", tiktok: "strong", pinterest: "weak" }, why: "Lo-fi markup reads as native on Instagram and TikTok and teaches software on LinkedIn; Pinterest prefers polished images.", evidence: "B", sources: ["https://marketingexamples.com/ads/ugly", "https://alexcooper.beehiiv.com/p/7-rules-for-high-converting-static-ads", "https://runneth.com/library/formats/graphic-overlay"] },
  "CN-132": { description: "A search box with autocomplete suggestions, one highlighted. Use it to show what your audience is really asking.", channels: { instagram: "strong", stories: "strong", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "Everyone knows the autocomplete moment, and it reads best phone-sized; Pinterest is itself a search engine, so a mock search adds little.", evidence: "B", sources: ["https://runneth.com/library/formats/native-search", "https://gp.demandcurve.com/lessons/ad-creative-formats"] },
  "CN-133": { description: "A full-screen incoming call from your brand, with buttons. Use it for services where a call is the next step.", channels: { instagram: "good", stories: "strong", facebook: "good", linkedin: "weak", tiktok: "good", pinterest: "weak" }, why: "A call screen is native to the full-screen phone view of Stories; LinkedIn and Pinterest viewers are not in a phone moment.", evidence: "B", sources: ["https://runneth.com/library/formats/phone-call-mockup", "https://gp.demandcurve.com/lessons/ad-creative-formats"] },
  "CN-134": { description: "Four bars from real data with a unit, one bar marked, and the source. Use it to compare values at a glance.", channels: { instagram: "good", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "good" }, why: "A sourced chart gives LinkedIn readers proof they can judge; bar labels shrink in Stories and feel like a lecture on TikTok.", evidence: "B", sources: ["https://runneth.com/library/formats/infographic", "https://www.foreplay.co/adlibrary/formats"] },
  "CN-135": { description: "The average rating, the number of reviews and the spread of stars, dated. Use it when your platform ratings are strong and many.", channels: { instagram: "good", stories: "good", facebook: "strong", linkedin: "good", tiktok: "weak", pinterest: "weak" }, why: "A rating summary answers \u201Cis this widely liked\u201D for Facebook\u2019s review-minded shoppers; TikTok and Pinterest users rarely check scores.", evidence: "B", sources: ["https://gp.demandcurve.com/lessons/ad-creative-formats", "https://runneth.com/library/formats/social-proof-mashup"] },
  "CN-136": { description: "A photo with a broadcast-style band, a tag and a ticker. Use it to make your own announcement feel like news.", channels: { instagram: "strong", stories: "strong", facebook: "strong", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "The news look makes an announcement feel big in feed and Stories; on Pinterest news has no lasting value.", evidence: "B", sources: ["https://runneth.com/library/formats/news-broadcast", "https://gp.demandcurve.com/lessons/ad-creative-formats"] },
  "CN-137": { description: "Your message on an outdoor billboard over a photo. Use it for a big statement or a launch.", channels: { instagram: "strong", stories: "good", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "A billboard borrows the weight of a public statement and gets shared on Instagram; on Pinterest it is an ad with nothing to save.", evidence: "B", sources: ["https://runneth.com/library/formats/billboard", "https://marketingexamples.com/social/billboards"] },
  "CN-138": { description: "A headline, three honest reasons not to buy, and the turn. Use it to push away the wrong buyers and earn trust from the right ones.", channels: { instagram: "strong", stories: "good", facebook: "strong", linkedin: "good", tiktok: "strong", pinterest: "weak" }, why: "Reverse psychology is an interrupt tactic in Motion\u2019s 2026 Meta data and suits TikTok\u2019s candour; Pinterest users want ideas, not reasons to leave.", evidence: "B", sources: ["https://runneth.com/library/research/creative-benchmarks-2026/top-hook-tactics", "https://runneth.com/library/hooks/tactics/reverse-psychology"] },
  "CN-139": { description: "Three panels with captions and speech bubbles. Use it to tell a problem-to-solution story without filming anyone.", channels: { instagram: "strong", stories: "weak", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "good" }, why: "A story in panels earns attention and sends on Instagram; three panels shrink too far in 9:16.", evidence: "B", sources: ["https://runneth.com/library/formats/comic-strip"] },
  "CN-140": { description: "Your article shown as a page with a title, a byline and the opening lines. Use it to send readers to a post you published.", channels: { instagram: "good", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "strong" }, why: "Article previews invite the click on LinkedIn and Pinterest, which both send traffic to websites; the opening lines are too small for a Story.", evidence: "B", sources: ["https://runneth.com/library/formats/news-broadcast", "https://gp.demandcurve.com/lessons/ad-creative-formats", "https://taylorsicard.com/blog/dtc-ad-formats-2026"] },
  "CN-141": { description: "A laurel badge with the award name, year and who gave it. Use it when you won a real award your audience recognises.", channels: { instagram: "good", stories: "good", facebook: "strong", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Third-party awards reassure Facebook buyers and LinkedIn\u2019s professionals; TikTok and Pinterest users are not moved by badges.", evidence: "B", sources: ["https://runneth.com/library/formats/certification-badge", "https://www.foreplay.co/adlibrary/formats"] },
  "CN-142": { description: "A prize, three steps to enter and a closing date. Use it for a real contest with published rules.", channels: { instagram: "strong", stories: "strong", facebook: "good", linkedin: "weak", tiktok: "good", pinterest: "weak" }, why: "Giveaways spike reach on Instagram and in Stories; Facebook demotes \u201Ctag a friend\u201D asks, and LinkedIn and Pinterest audiences rarely enter.", evidence: "B", sources: ["https://runneth.com/library/research/creative-benchmarks-2026/top-hook-tactics", "https://runneth.com/library/formats/giveaway"] },
  "CN-143": { description: "A music player with your headline as the track title. Use it for a playful message about mood, routine or a \u201Cplaylist\u201D.", channels: { instagram: "strong", stories: "strong", facebook: "good", linkedin: "weak", tiktok: "good", pinterest: "weak" }, why: "A player screen is familiar and playful on a phone, in feed and Stories; LinkedIn and Pinterest audiences are not in that mood.", evidence: "C" },
  "CN-144": { description: "A forecast screen where the conditions describe a business situation. Use it for a playful outlook on the week, market or season.", channels: { instagram: "good", stories: "strong", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "A phone forecast is read in a glance, best full screen; on Pinterest a dated forecast has no reason to be saved.", evidence: "C" },
  "CN-145": { description: "Items ranked in four tiers. Use it for an opinionated ranking that invites disagreement.", channels: { instagram: "strong", stories: "weak", facebook: "good", linkedin: "good", tiktok: "strong", pinterest: "good" }, why: "Tier lists invite argument in the comments on Instagram and TikTok; four rows of small items are unreadable in a Story.", evidence: "C" },
  "CN-146": { description: "A three-by-three bingo of familiar situations. Use it for a relatable game your audience scores themselves on.", channels: { instagram: "strong", stories: "strong", facebook: "good", linkedin: "good", tiktok: "strong", pinterest: "weak" }, why: "Bingo gets screenshotted and reshared in Stories and sent on Instagram and TikTok; it has no lasting use on Pinterest.", evidence: "C" },
  "CN-147": { description: "A phone alarm screen with labelled alarms and a headline. Use it for routines, reminders and deadlines.", channels: { instagram: "good", stories: "strong", facebook: "good", linkedin: "weak", tiktok: "good", pinterest: "weak" }, why: "An alarm screen is native to the full phone view of Stories; LinkedIn and Pinterest users are not in a phone moment.", evidence: "C" },
  "CN-148": { description: "A grid of numbered doors, one open with today\u2019s offer. Use it for a real run of daily offers in a season.", channels: { instagram: "good", stories: "strong", facebook: "strong", linkedin: "weak", tiktok: "good", pinterest: "weak" }, why: "Daily offers suit Stories, which people check every day, and Facebook\u2019s deal seekers; LinkedIn is not a coupon feed, and Pins outlive the season.", evidence: "C" },
  "CN-149": { description: "A scratch-card look revealing an offer. Use it to add play to a plain discount that is the same for everyone.", channels: { instagram: "good", stories: "strong", facebook: "strong", linkedin: "weak", tiktok: "good", pinterest: "weak" }, why: "A game look adds fun to a discount in Stories and on Facebook; LinkedIn is not a coupon feed, and Pins outlive the offer.", evidence: "C" },
  "CN-150": { description: "Stages narrowing with values, one band marked. Use it to show where people drop off in a process.", channels: { instagram: "good", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "good" }, why: "A funnel is standard business language for LinkedIn\u2019s marketers and managers; five stages and values shrink too far in 9:16.", evidence: "B", sources: ["https://www.hubspot.com/flywheel", "https://runneth.com/library/formats/infographic"] },
  "CN-151": { description: "Up to five stages in a loop around a centre. Use it when the last step feeds the first.", channels: { instagram: "good", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "good" }, why: "Loops and flywheels are a LinkedIn framework staple; five stages and details are too small for a Story.", evidence: "B", sources: ["https://www.hubspot.com/flywheel"] },
  "CN-152": { description: "A line of real values over time with one point annotated, and the source. Use it when the story is a trend.", channels: { instagram: "good", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "good" }, why: "A sourced trend gives LinkedIn readers proof to judge; axis labels shrink in Stories and read as a lecture on TikTok.", evidence: "B", sources: ["https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary", "https://runneth.com/library/formats/statistic"] },
  "CN-153": { description: "A donut of up to four shares with a centre figure and the source. Use it to show how a whole splits up.", channels: { instagram: "good", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "good" }, why: "A sourced share chart is proof LinkedIn readers can judge; small labels fail in Stories and on TikTok.", evidence: "B", sources: ["https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary"] },
  "CN-154": { description: "Two levels of yes-or-no questions leading to four outcomes. Use it to give readers a path for their own case.", channels: { instagram: "strong", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "good", pinterest: "strong" }, why: "A decision path is advice people save on Instagram and Pinterest and use at work from LinkedIn; seven boxes are too many for a Story.", evidence: "B", sources: ["https://gp.demandcurve.com/lessons/ad-creative-formats"] },
  "CN-155": { description: "One central idea with up to eight related items around it. Use it to map everything that touches one topic.", channels: { instagram: "good", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "good" }, why: "A topic map suits LinkedIn\u2019s framework posts; eight spokes are unreadable in 9:16 and too static for TikTok.", evidence: "C" },
  "CN-156": { description: "A piece of copy with numbered marks and a note for each. Use it to teach why an example works.", channels: { instagram: "strong", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "good", pinterest: "good" }, why: "Annotated examples teach by showing, which earns saves on Instagram and readers on LinkedIn; the notes are too small for a Story.", evidence: "B", sources: ["https://www.tripledart.com/hub/newsletters/marketing-examples", "https://marketingexamples.com/copywriting/tips"] },
  "CN-157": { description: "A word spelled down the side, each letter a step with detail. Use it to make a framework easy to remember.", channels: { instagram: "strong", stories: "weak", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "strong" }, why: "Acronym frameworks are saved on Instagram and Pinterest and shared on LinkedIn; five rows of detail are too much for a Story.", evidence: "C" },
  "CN-158": { description: "An experience line, a title and up to seven lessons. Use it for thought leadership: what years of work taught you.", channels: { instagram: "strong", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "good", pinterest: "good" }, why: "Lessons from experience are a LinkedIn and Instagram staple; seven lines are too many for a Story.", evidence: "B", sources: ["https://runneth.com/library/formats/listicle"] },
  "CN-159": { description: "Statements to tick and a score key with verdicts. Use it for a self-check readers can do on the image.", channels: { instagram: "strong", stories: "weak", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "strong" }, why: "A self-score gives a personal result people save and comment on; a dozen lines are too much for a Story.", evidence: "B", sources: ["https://runneth.com/library/formats/quiz"] },
  "CN-160": { description: "A table of three options against three attributes. Use it to teach which option fits whom.", channels: { instagram: "good", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "strong" }, why: "Comparison tables help buyers decide on LinkedIn and are saved as research on Pinterest; a table is unreadable in 9:16 and dull on TikTok.", evidence: "B", sources: ["https://www.nngroup.com/articles/comparison-tables/"] },
  "CN-161": { description: "Three plans with prices and features, the middle one raised. Use it for a pricing page in one image.", channels: { instagram: "good", stories: "weak", facebook: "strong", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Three tiers with a middle choice suit Facebook and LinkedIn buyers comparing plans; three columns are cramped in Stories and off key on TikTok and Pinterest.", evidence: "B", sources: ["https://doi.org/10.1086/209205", "https://www.nngroup.com/articles/comparison-tables/"] },
  "CN-162": { description: "The client, what was measured, before and after, the period and a quote. Use it for a measured result from a real client.", channels: { instagram: "good", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "LinkedIn suggests case studies for document ads, and B2B buyers want measured results; too dense for Stories, off key on TikTok and Pinterest.", evidence: "B", sources: ["https://runneth.com/library/formats/case-study", "https://business.linkedin.com/marketing-solutions/native-advertising/document-ads"] },
  "CN-163": { description: "Example inputs, the result they give and the assumptions. Use it to promote a calculator or show the value of your offer.", channels: { instagram: "weak", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "ROI framing speaks to B2B buyers on LinkedIn; inputs and assumptions are too dense for Stories and off key on TikTok and Pinterest.", evidence: "C" },
  "CN-164": { description: "A title, date, place, agenda and two speakers with photos. Use it to promote a webinar or a panel.", channels: { instagram: "good", stories: "good", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Webinars are a core B2B event on LinkedIn; the date goes stale on Pinterest and TikTok users rarely sign up for one.", evidence: "B", sources: ["https://runneth.com/library/formats/event-announcement", "https://business.linkedin.com/advertise/linkedin-events"] },
  "CN-165": { description: "A report cover, an inside page and a download button. Use it to promote a gated report or a whitepaper.", channels: { instagram: "good", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "good" }, why: "LinkedIn names whitepapers for document ads with a lead form, and Pinterest sends traffic to resources; too dense for Stories, off key on TikTok.", evidence: "B", sources: ["https://business.linkedin.com/marketing-solutions/native-advertising/document-ads", "https://predis.ai/resources/linkedin-document-ads/"] },
  "CN-166": { description: "A sample score with three named checks and their status. Use it to promote a free audit or assessment.", channels: { instagram: "weak", stories: "good", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "A free audit is a classic B2B offer for LinkedIn; TikTok and Pinterest users are not looking for an assessment.", evidence: "B", sources: ["https://runneth.com/library/formats/quiz", "https://runneth.com/library/formats/statistic"] },
  "CN-167": { description: "A booking calendar with days, open slots and one selected. Use it to make booking a call or a demo concrete.", channels: { instagram: "good", stories: "strong", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Booking a slot fits the link sticker in Stories and the demo habit of LinkedIn buyers; TikTok and Pinterest users are not booking calls.", evidence: "C" },
  "CN-168": { description: "Two logos, a headline and three points about the partnership. Use it to announce a signed partnership.", channels: { instagram: "weak", stories: "good", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Partnerships are B2B news that LinkedIn\u2019s audience follows; TikTok and Pinterest users do not care about logo pairs.", evidence: "B", sources: ["https://runneth.com/library/formats/certification-badge", "https://runneth.com/library/formats/press"] },
  "CS-001": { description: "The first slide of a carousel: a label, a title and a swipe line over a picture. Use it to open any carousel.", channels: { instagram: "strong", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "strong", pinterest: "good" }, why: "Carousels earn the highest median engagement on Instagram and LinkedIn (Buffer 2026) and the cover earns the swipe; a swipe cue means nothing in Stories.", evidence: "B", sources: ["https://business.linkedin.com/advertise/ads/sponsored-content/carousel-ads/tips", "https://www.socialmediatoday.com/news/ig-chief-recommends-posting-carousels-to-improve-reach/730232/", "https://buffer.com/resources/state-of-social-media-engagement-2026/"] },
  "CS-002": { description: "A body slide with a numbered title and text. Use it for each point of a list carousel.", channels: { instagram: "strong", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "good", pinterest: "weak" }, why: "Numbered body slides carry the value in Instagram and LinkedIn carousels; alone in a Story or as a Pin, a single point lacks context.", evidence: "B", sources: ["https://www.oktopost.com/blog/linkedin-carousel-pdf-best-practices/", "https://www.socialinsider.io/blog/linkedin-carousel/", "https://buffer.com/resources/state-of-social-media-engagement-2026/"] },
  "CS-003": { description: "A body slide with one centred title and text. Use it for a key statement or an answer inside a carousel.", channels: { instagram: "strong", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "good", pinterest: "weak" }, why: "A centred statement gives a carousel a beat of emphasis on Instagram and LinkedIn; out of the sequence it is a Story or Pin without context.", evidence: "B", sources: ["https://www.oktopost.com/blog/linkedin-carousel-pdf-best-practices/", "https://buffer.com/resources/state-of-social-media-engagement-2026/"] },
  "CS-004": { description: "The last slide, with a title and a button. Use it to close a carousel with one ask.", channels: { instagram: "strong", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "good", pinterest: "weak" }, why: "LinkedIn advises putting the main call to action on the final card; a closing slide alone does nothing in Stories or on Pinterest.", evidence: "B", sources: ["https://business.linkedin.com/advertise/ads/sponsored-content/carousel-ads/tips", "https://www.oktopost.com/blog/linkedin-carousel-pdf-best-practices/"] },
  "CS-005": { description: "A carousel cover with the author\u2019s photo, name, role and a promise. Use it when the advice comes from a person, not a brand.", channels: { instagram: "strong", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "good", pinterest: "weak" }, why: "Personal-profile carousels get more engagement than company ones (Metricool via Oktopost), so a face on the cover suits LinkedIn and Instagram; it is a cover, not a Story.", evidence: "B", sources: ["https://business.linkedin.com/advertise/ads/sponsored-content/carousel-ads/tips", "https://www.socialinsider.io/blog/linkedin-carousel/", "https://www.oktopost.com/blog/linkedin-carousel-pdf-best-practices/"] },
  "CS-006": { description: "A contents slide listing up to six sections and the slide each starts on. Use it in long teaching carousels.", channels: { instagram: "good", stories: "weak", facebook: "weak", linkedin: "strong", tiktok: "good", pinterest: "weak" }, why: "Long LinkedIn documents need a map, and 9 to 12 slides beat 6 to 8 there; a contents page is meaningless in a Story or on its own.", evidence: "B", sources: ["https://www.socialinsider.io/blog/linkedin-carousel/", "https://business.linkedin.com/advertise/ads/sponsored-content/carousel-ads/tips", "https://www.oktopost.com/blog/linkedin-carousel-pdf-best-practices/"] },
  "CS-007": { description: "A full-colour divider with the part number, title and a line. Use it to split a long carousel into parts.", channels: { instagram: "good", stories: "weak", facebook: "weak", linkedin: "strong", tiktok: "good", pinterest: "weak" }, why: "Dividers give long LinkedIn documents a sense of progress; out of a long carousel the slide has no job.", evidence: "B", sources: ["https://www.oktopost.com/blog/linkedin-carousel-pdf-best-practices/", "https://www.socialinsider.io/blog/linkedin-carousel/"] },
  "CS-008": { description: "A headline and three typical thoughts of your reader, then the turn. Use it to name the problem before you explain it.", channels: { instagram: "strong", stories: "good", facebook: "good", linkedin: "strong", tiktok: "strong", pinterest: "weak" }, why: "Problem-first slides let readers recognise themselves, which suits Instagram, LinkedIn and TikTok; Pinterest searchers want the answer, not the problem.", evidence: "B", sources: ["https://www.socialinsider.io/blog/linkedin-carousel/", "https://gp.demandcurve.com/lessons/ad-creative-formats"] },
  "CS-009": { description: "A step title, a screenshot or photo and a caption. Use it for each step of a how-to carousel.", channels: { instagram: "strong", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "strong", pinterest: "good" }, why: "Steps you can see make how-tos work on Instagram, LinkedIn and TikTok photo mode; a single step is lost in a Story.", evidence: "B", sources: ["https://www.oktopost.com/blog/linkedin-carousel-pdf-best-practices/", "https://business.linkedin.com/advertise/ads/sponsored-content/carousel-ads/tips"] },
  "CS-010": { description: "An open question, a hint and a swipe line, with the answer on the next slide. Use it to give people a reason to swipe.", channels: { instagram: "strong", stories: "good", facebook: "good", linkedin: "strong", tiktok: "strong", pinterest: "weak" }, why: "Held-back answers drive swipes, and Instagram re-serves the next slide to non-swipers; Stories tap forward too, but Pinterest shows one image.", evidence: "B", sources: ["https://www.socialinsider.io/blog/linkedin-carousel/", "https://www.socialmediatoday.com/news/ig-chief-recommends-posting-carousels-to-improve-reach/730232/"] },
  "CS-011": { description: "A slide whose accent band runs off the edge into the next one. Use pairs of these so swiping feels like one long canvas.", channels: { instagram: "strong", stories: "weak", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "The seamless effect only works where slides sit side by side, as in Instagram carousels; Stories and Pins show one frame, which breaks the band.", evidence: "C" },
  "CS-012": { description: "A real photo with a solid caption strip, a place or date and a chip. Use it for photo stories inside a carousel.", channels: { instagram: "strong", stories: "good", facebook: "strong", linkedin: "good", tiktok: "good", pinterest: "good" }, why: "Photo carousels are Instagram\u2019s original format and Facebook albums do well; on LinkedIn and Pinterest they are solid but not special.", evidence: "B", sources: ["https://business.linkedin.com/advertise/ads/sponsored-content/carousel-ads/tips"] },
  "CS-013": { description: "A track of all the step names with the current one lit, then the step. Use it in how-to carousels so readers know where they are.", channels: { instagram: "strong", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "good", pinterest: "weak" }, why: "A progress track helps long LinkedIn and Instagram how-tos; out of the sequence it is a Story or Pin without context.", evidence: "B", sources: ["https://www.oktopost.com/blog/linkedin-carousel-pdf-best-practices/", "https://www.socialinsider.io/blog/linkedin-carousel/"] },
  "CS-014": { description: "A recap of up to six points from the slides before. Use it near the end of a carousel as the slide people save.", channels: { instagram: "strong", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "good", pinterest: "good" }, why: "The recap is the slide people save, a top signal on Instagram; it also stands alone as a summary on LinkedIn and Pinterest, but is dense for a Story.", evidence: "B", sources: ["https://www.oktopost.com/blog/linkedin-carousel-pdf-best-practices/", "https://www.socialinsider.io/blog/linkedin-carousel/"] },
  "CS-015": { description: "A closing slide that asks people to save, send to a named person and follow. Use it as the useful ask at the end of a carousel.", channels: { instagram: "strong", stories: "weak", facebook: "weak", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "Sends and saves drive Instagram reach, so a specific ask fits there; Facebook demotes share requests as engagement bait, and Stories and Pins have no carousel to close.", evidence: "B", sources: ["https://www.socialmediatoday.com/news/instagram-shares-algorithm-insights-2025/738034/", "https://www.socialinsider.io/blog/linkedin-carousel/"] },
  "CN-169": { description: "A photo of the opened box with up to four things that come in it. Use it to show exactly what a buyer receives.", channels: { instagram: "strong", stories: "good", facebook: "strong", linkedin: "weak", tiktok: "strong", pinterest: "good" }, why: "Unboxing is among the top visual formats in Motion\u2019s 2026 Meta benchmark and is native to TikTok; LinkedIn is not where people open parcels.", evidence: "A", sources: ["https://runneth.com/library/research/creative-benchmarks-2026/top-visual-formats", "https://runneth.com/library/formats/unboxing"] },
  "CN-170": { description: "A photo from above of up to five items, each with a detail. Use it to show a kit, a routine or what you use.", channels: { instagram: "strong", stories: "weak", facebook: "good", linkedin: "weak", tiktok: "good", pinterest: "strong" }, why: "Flat lays are a classic Instagram and Pinterest look, where people save kits and routines; five labels are small for a Story and off key on LinkedIn.", evidence: "B", sources: ["https://runneth.com/library/formats/flatlay"] },
  "CN-171": { description: "A hand-held sign with a short claim over a photo. Use it for one provable claim that should feel like a protest or a street poster.", channels: { instagram: "strong", stories: "strong", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "One short sign reads in a glance in feed and Stories; Pinterest searchers want ideas, not slogans.", evidence: "B", sources: ["https://runneth.com/library/formats/sign"] },
  "CN-172": { description: "A huge word behind a cut-out of your product, with a headline and button. Use it for a bold product ad with one idea.", channels: { instagram: "strong", stories: "strong", facebook: "strong", linkedin: "weak", tiktok: "good", pinterest: "good" }, why: "Product image with text ranked second in Motion\u2019s 2026 Meta asset data and the bold word reads in a Story; LinkedIn rarely sells consumer goods.", evidence: "A", sources: ["https://runneth.com/library/research/creative-benchmarks-2026/top-asset-types", "https://runneth.com/library/formats/product-image"] },
  "CN-173": { description: "A how-to with time, level, what you need, five steps and a result photo. Use it for a tested method people can follow.", channels: { instagram: "strong", stories: "weak", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "strong" }, why: "Actionable how-tos are what Pinterest and Instagram users save; five steps plus a list are too dense for a Story.", evidence: "B", sources: ["https://runneth.com/library/formats/how-to", "https://gp.demandcurve.com/lessons/ad-creative-formats"] },
  "CN-174": { description: "A role, its details, three things you will do, and how to apply. Use it for a real opening, with the pay range stated.", channels: { instagram: "good", stories: "good", facebook: "good", linkedin: "strong", tiktok: "good", pinterest: "weak" }, why: "Job posts belong on LinkedIn, where people look for work; Pinterest users do not search there for jobs.", evidence: "C" },
  "CN-175": { description: "A real, dated number, what it counts, since when, and a thank-you. Use it to mark a milestone and thank the people behind it.", channels: { instagram: "good", stories: "good", facebook: "good", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Milestones are company news LinkedIn\u2019s audience reacts to; on TikTok and Pinterest a brand\u2019s number has no reason to be shared or saved.", evidence: "C" },
  "CN-176": { description: "Three event photos, three counts and what comes next. Use it after a workshop, meetup or conference you ran.", channels: { instagram: "good", stories: "weak", facebook: "strong", linkedin: "strong", tiktok: "weak", pinterest: "weak" }, why: "Event recaps suit Facebook, where communities gather, and LinkedIn, where attendees tag each other; three photos and counts are small in a Story.", evidence: "C" },
  "CN-177": { description: "Four gifts with photos and current prices under a title. Use it for a seasonal gift guide of products in stock.", channels: { instagram: "strong", stories: "good", facebook: "strong", linkedin: "weak", tiktok: "good", pinterest: "strong" }, why: "Gift guides are planning content people save on Pinterest and shop from on Instagram and Facebook; LinkedIn is not a gift-shopping feed.", evidence: "C" },
  "CN-178": { description: "A real day in five time slots with one hour marked and a photo. Use it to show the work clients never see.", channels: { instagram: "strong", stories: "good", facebook: "good", linkedin: "strong", tiktok: "good", pinterest: "weak" }, why: "Behind-the-scenes builds trust on Instagram and LinkedIn, where people follow people; Pinterest users do not save someone else\u2019s day.", evidence: "B", sources: ["https://runneth.com/library/formats/behind-the-scenes"] },
  "CN-179": { description: "A teaser with a headline, a launch date and a button. Use it before a real launch, with the reveal on that date.", channels: { instagram: "good", stories: "strong", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "Teasers suit Stories, seen in sequence and gone in a day, with a reminder or link sticker; Pins outlive the date.", evidence: "C" },
  "CN-180": { description: "A quiz invitation with four possible results and a button. Use it to send people to a real quiz that gives these results.", channels: { instagram: "good", stories: "strong", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "Quizzes diagnose a need and pair with the Stories link sticker; on Pinterest a quiz ad has little to save.", evidence: "B", sources: ["https://runneth.com/library/formats/quiz"] },
  "CS-016": { description: "A quiz question with up to four options and a swipe line. Use it in a carousel where the next slide gives the answer.", channels: { instagram: "strong", stories: "good", facebook: "good", linkedin: "good", tiktok: "strong", pinterest: "weak" }, why: "A question to answer makes people swipe on Instagram and TikTok; Pinterest shows one image, so the answer is lost.", evidence: "B", sources: ["https://runneth.com/library/formats/quiz", "https://www.socialinsider.io/blog/linkedin-carousel/"] },
  "CS-017": { description: "The same options with the right one marked and why. Use it right after a quiz question slide.", channels: { instagram: "strong", stories: "weak", facebook: "good", linkedin: "good", tiktok: "good", pinterest: "weak" }, why: "The reveal rewards the swipe in Instagram carousels; alone in a Story or as a Pin, an answer with no question means little.", evidence: "B", sources: ["https://runneth.com/library/formats/quiz"] },
  "CS-018": { description: "One product per slide: photo, name, price, three features and a button. Use it for a shoppable product carousel.", channels: { instagram: "strong", stories: "weak", facebook: "strong", linkedin: "weak", tiktok: "good", pinterest: "good" }, why: "Product cards are the classic shop carousel for Instagram and Facebook; LinkedIn is not a shopping feed and Stories show one card at a time.", evidence: "B", sources: ["https://runneth.com/library/formats/product-image"] },
  "CS-019": { description: "One question and its answer, with a row showing which question this is. Use it for an FAQ carousel.", channels: { instagram: "good", stories: "weak", facebook: "good", linkedin: "strong", tiktok: "good", pinterest: "weak" }, why: "FAQ carousels answer B2B and high-consideration questions on LinkedIn; out of the sequence the slide lacks context for Stories or Pins.", evidence: "B", sources: ["https://runneth.com/library/formats/faq", "https://gp.demandcurve.com/lessons/ad-creative-formats"] },
  "CS-020": { description: "An honest review slide: what you tested, a score, pros, cons and a verdict. Use it in a review or comparison carousel.", channels: { instagram: "strong", stories: "weak", facebook: "good", linkedin: "good", tiktok: "strong", pinterest: "good" }, why: "Honest reviews are trusted on Instagram and native on TikTok; pros and cons lists are too dense for a Story.", evidence: "B", sources: ["https://runneth.com/library/formats/review"] }
};

// src/meta.ts
var CHANNELS = ["instagram", "stories", "facebook", "linkedin", "tiktok", "pinterest"];
var CHANNEL_NAMES = {
  instagram: "Instagram feed",
  stories: "Stories and Reels (9:16)",
  facebook: "Facebook feed",
  linkedin: "LinkedIn",
  tiktok: "TikTok photo posts",
  pinterest: "Pinterest"
};
var META = META_DATA;

// src/fonts.ts
var FONT_IDS = [
  "excalifont",
  "shantell-sans",
  "kalam",
  "permanent-marker",
  "patrick-hand",
  "inter",
  "fraunces",
  "ibm-plex-sans",
  "bricolage-grotesque",
  "manrope",
  "jetbrains-mono",
  "archivo",
  "playfair-display",
  "lora",
  "roboto",
  "open-sans",
  "lato",
  "montserrat",
  "poppins",
  "raleway",
  "oswald",
  "dm-sans",
  "merriweather",
  "unbounded",
  "rubik",
  "league-spartan",
  "outfit",
  "marcellus",
  "bodoni-moda",
  "inter-tight",
  "newsreader",
  "hanken-grotesk",
  "instrument-serif",
  "plus-jakarta-sans",
  "space-grotesk"
];
var FONT_FAMILY = {
  excalifont: "Excalifont",
  "shantell-sans": "Shantell Sans",
  kalam: "Kalam",
  "permanent-marker": "Permanent Marker",
  "patrick-hand": "Patrick Hand",
  inter: "Inter",
  fraunces: "Fraunces",
  "ibm-plex-sans": "IBM Plex Sans",
  "bricolage-grotesque": "Bricolage Grotesque",
  manrope: "Manrope",
  "jetbrains-mono": "JetBrains Mono",
  archivo: "Archivo",
  "playfair-display": "Playfair Display",
  lora: "Lora",
  roboto: "Roboto",
  "open-sans": "Open Sans",
  lato: "Lato",
  montserrat: "Montserrat",
  poppins: "Poppins",
  raleway: "Raleway",
  oswald: "Oswald",
  "dm-sans": "DM Sans",
  merriweather: "Merriweather",
  unbounded: "Unbounded",
  rubik: "Rubik",
  "league-spartan": "League Spartan",
  outfit: "Outfit",
  marcellus: "Marcellus",
  "bodoni-moda": "Bodoni Moda",
  "inter-tight": "Inter Tight",
  newsreader: "Newsreader",
  "hanken-grotesk": "Hanken Grotesk",
  "instrument-serif": "Instrument Serif",
  "plus-jakarta-sans": "Plus Jakarta Sans",
  "space-grotesk": "Space Grotesk"
};
var SERIF2 = /* @__PURE__ */ new Set(["fraunces", "playfair-display", "lora", "merriweather", "marcellus", "bodoni-moda", "newsreader", "instrument-serif"]);
var MONO2 = /* @__PURE__ */ new Set(["jetbrains-mono"]);
var HAND2 = /* @__PURE__ */ new Set(["excalifont", "shantell-sans", "kalam", "permanent-marker", "patrick-hand"]);
var fontStack = (id) => `"${FONT_FAMILY[id]}", ${HAND2.has(id) ? "'Segoe Print', 'Comic Sans MS', cursive" : MONO2.has(id) ? "ui-monospace, monospace" : SERIF2.has(id) ? "Georgia, serif" : "system-ui, sans-serif"}`;

// src/index.tsx
import { jsx as jsx9 } from "react/jsx-runtime";
var STAGE = { "1:1": { h: 1080, top: 0, area: 1080 }, "4:5": { h: 1350, top: 0, area: 1350 }, "9:16": { h: 1920, top: 270, area: 980 } };
var WIDTH = 1080;
var ALL = [...CONCEPTS, ...SLIDE_LAYOUTS];
var find = (id) => ALL.find((c) => c.id.toLowerCase() === id.trim().toLowerCase());
var describe = (c) => ({ id: c.id, name: c.name, goal: c.goal, kind: c.id.startsWith("CS-") ? "carousel slide" : "single image", note: c.note ?? "", ...META[c.id], slots: c.slots.map(({ key, label, max, value, required, image }) => ({ key, label, max, example: value, ...required ? { required: true } : {}, ...image ? { image: true } : {} })) });
var HEX = /^#[0-9a-f]{6}$/i;
function brandOf(input) {
  if (input === void 0 || input === "") return BUILT_IN[0];
  if (typeof input === "string") {
    const b = BUILT_IN.find((x) => x.id === input || x.name.toLowerCase() === input.toLowerCase());
    if (!b) throw new Error(`Unknown brand "${input}". Use one of: ${BUILT_IN.map((x) => x.name).join(", ")}, or pass {bg, ink, accent, font}.`);
    return b;
  }
  for (const k of ["bg", "ink", "accent"]) if (!HEX.test(input[k] ?? "")) throw new Error(`brand.${k} must be a colour like #1a2b3c`);
  const font = input.font ?? "inter";
  if (!FONT_IDS.includes(font)) throw new Error(`brand.font "${input.font}" is not available. Fonts: ${FONT_IDS.join(", ")}`);
  const ratio = contrast(input.ink, input.bg);
  if (ratio < 4.5) throw new Error(`brand.ink on brand.bg has contrast ${ratio.toFixed(2)}:1, under the 4.5:1 that text needs (WCAG AA). Darken or lighten one of them.`);
  return makeBrand("custom", input.name ?? "Brand", input.bg, input.ink, input.accent, font);
}
function problems(c, values) {
  const keys = new Set(c.slots.map((s) => s.key)), out = [];
  for (const k of Object.keys(values)) if (!keys.has(k)) out.push(`"${k}" is not a slot of ${c.id} (slots: ${[...keys].join(", ")})`);
  for (const s of c.slots) {
    const v = values[s.key] ?? "";
    if (s.required && !v.trim()) out.push(`${s.key} (${s.label}) is required`);
    if (!s.image && s.max && v.length > s.max) out.push(`${s.key} is ${v.length} characters, the most is ${s.max}`);
  }
  return out;
}
var FILE_FAMILY = { ...FONT_FAMILY, geist: "Geist" };
function fontFaces(files, dir) {
  return files.map((f) => /^(.+)-latin-(\d00)-(normal|italic)\.woff2$/.exec(f)).filter(Boolean).map((m) => {
    const [file, id, weight, style] = m;
    const family = FILE_FAMILY[id];
    return family ? `@font-face{font-family:"${family}";font-weight:${weight};font-style:${style};src:url("${dir}/${file}") format("woff2")}` : "";
  }).join("\n");
}
function stage({ id, values = {}, brand, format = "1:1", page, pages, point }) {
  const c = find(id);
  if (!c) throw new Error(`No concept ${id}. list_concepts gives the ids.`);
  if (!STAGE[format]) throw new Error(`format must be one of ${Object.keys(STAGE).join(", ")}`);
  const b = brandOf(brand);
  const { h, top, area } = STAGE[format];
  return { bg: b.bg, markup: renderToStaticMarkup(/* @__PURE__ */ jsx9("div", { style: { position: "relative", width: WIDTH, height: h, overflow: "hidden", background: b.bg, color: b.ink, fontFamily: fontStack(b.font) }, children: /* @__PURE__ */ jsx9("div", { style: { position: "absolute", left: 0, top, width: WIDTH, height: area }, children: c.render({ b, v: values, h: area, page, pages, point }) }) })) };
}
function html({ fonts = "", ...args }) {
  const { bg, markup } = stage(args);
  return `<!doctype html><html><head><meta charset="utf-8"><style>${fonts}
html,body{margin:0;padding:0;background:${bg}}*{-webkit-font-smoothing:antialiased}</style></head><body>${markup}</body></html>`;
}
export {
  ALL,
  BUILT_IN as BRANDS,
  CHANNELS,
  CHANNEL_NAMES,
  FONT_IDS,
  GOALS,
  META,
  STAGE,
  WIDTH,
  brandOf,
  defaults,
  describe,
  find,
  fontFaces,
  html,
  makeBrand,
  problems,
  stage
};
