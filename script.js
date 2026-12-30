(() => {
"use strict";
const P = window.PORTFOLIO;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<em>$1</em>");
const each = (list, fn) => (list || []).map(fn).join("");
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const ease = t => 1 - (1 - t) ** 3;
document.documentElement.style.setProperty("--accent", P.accent);
document.title = `${P.name} | ${P.role}`;
$(".brand").textContent = P.name.split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase();

/* ---------- drawings used when no image is set ---------- */
const svg = (inner, box = "0 0 320 230") => `<svg viewBox="${box}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${inner}</svg>`;
const box = (x, y, w, t, hot) => `<rect x="${x}" y="${y}" width="${w}" height="34" rx="9" fill="${hot ? "var(--accent)" : "#2c2f52"}" stroke="#8f95d8" stroke-opacity=".5"/><text x="${x + w / 2}" y="${y + 22}" text-anchor="middle" font-size="13" font-weight="600" fill="#fff" font-family="Instrument Sans,sans-serif">${t}</text>`;
const ART = {
  agents: () => svg(`<rect width="320" height="230" fill="#171a35"/><path d="M160 50v30M160 114v14H66v14M160 128v14M160 128h94v14M66 176v8h94v10M254 176v8h-94M160 176v18" fill="none" stroke="#8f95d8" stroke-width="2"/>${box(112, 18, 96, "Question")}${box(104, 80, 112, "Supervisor", 1)}${box(24, 142, 84, "RAG")}${box(118, 142, 84, "Network")}${box(212, 142, 84, "Logs")}${box(112, 190, 96, "Answer")}`),
  rag: () => svg(`<rect width="320" height="230" fill="#10282b"/><path d="M104 47h16M200 47h16M256 64v34M216 115h-16M120 115h-16M64 132v34M104 183h16" stroke="#7fc4bd" stroke-width="2"/>${box(24, 30, 80, "Upload")}${box(120, 30, 80, "Chunk")}${box(216, 30, 80, "Embed")}${box(216, 98, 80, "Qdrant", 1)}${box(120, 98, 80, "Search")}${box(24, 98, 80, "Rerank")}${box(24, 166, 80, "Context")}${box(120, 166, 176, "Answer with source", 1)}`),
  doc: () => svg(`<rect width="320" height="230" fill="#132f3d"/><g transform="rotate(-7 90 120)"><rect x="46" y="48" width="104" height="138" rx="8" fill="#9fc3cf"/></g><rect x="60" y="42" width="104" height="138" rx="8" fill="#f4f7f6"/>${[70, 54, 74, 44, 66, 58].map((w, i) => `<rect x="76" y="${62 + i * 18}" width="${w}" height="7" rx="3" fill="${i === 2 ? "var(--accent)" : "#a9bcc2"}"/>`).join("")}<path d="M156 102h38" stroke="var(--accent)" stroke-width="3" stroke-dasharray="5 5"/><rect x="196" y="70" width="98" height="64" rx="14" fill="var(--accent)"/><path d="M214 130v22l22-20z" fill="var(--accent)"/><path d="M212 92h64M212 108h42" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`),
  body: () => svg(`<rect width="320" height="230" fill="#1d2b3a"/><g fill="#e8d9cf"><circle cx="160" cy="46" r="20"/><path d="M136 72h48l22 62-13 5-15-36v110h-15v-62h-6v62h-15V103l-15 36-13-5z"/></g><g stroke="var(--accent)" stroke-width="3"><path d="M118 90h84M126 118h68M130 146h60"/></g><g fill="#f2c14e">${[[118, 90], [202, 90], [126, 118], [194, 118], [130, 146], [190, 146]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="5"/>`).join("")}</g><path d="M50 26v178M44 26h12M44 204h12" stroke="#7f93a8" stroke-width="2"/>`),
  shield: () => svg(`<rect width="320" height="230" fill="#2b1c12"/><rect x="30" y="36" width="190" height="158" rx="10" fill="#16100d"/><circle cx="72" cy="80" r="20" fill="none" stroke="#5a3b22" stroke-width="8"/><path d="M72 60a20 20 0 1 1-19 26" fill="none" stroke="#ff8a3d" stroke-width="8"/>${[70, 48, 60].map((w, i) => `<rect x="112" y="${64 + i * 15}" width="${w}" height="7" rx="3" fill="#cbb8a8"/>`).join("")}${[26, 44, 34, 58, 48].map((h, i) => `<rect x="${50 + i * 32}" y="${180 - h}" width="20" height="${h}" rx="3" fill="#ff8a3d" opacity="${.45 + i * .13}"/>`).join("")}<path d="M246 84l40 14v34c0 26-18 42-40 52-22-10-40-26-40-52V98z" fill="var(--accent)"/><path d="m228 132 13 14 24-28" fill="none" stroke="#fff" stroke-width="7"/>`),
  chat: () => svg(`<rect width="320" height="230" fill="#17223f"/>${[[34, 34, 170, "#59c98b"], [116, 92, 170, "#f2c14e"], [34, 150, 150, "var(--accent)"]].map(([x, y, w, c]) => `<rect x="${x}" y="${y}" width="${w}" height="46" rx="14" fill="#f3f0ff"/><circle cx="${x + 24}" cy="${y + 23}" r="11" fill="${c}"/><rect x="${x + 46}" y="${y + 13}" width="${w - 68}" height="7" rx="3" fill="#8d8bb0"/><rect x="${x + 46}" y="${y + 26}" width="${w - 100}" height="7" rx="3" fill="#c3c1dc"/>`).join("")}`),
  wave: () => svg(`<rect width="320" height="230" fill="#17142a"/><circle cx="70" cy="215" r="95" fill="#b8443a"/><circle cx="235" cy="60" r="26" fill="#f2c14e"/>${[40, 90, 150, 280, 300].map((x, i) => `<circle cx="${x}" cy="${20 + i * 17}" r="1.5" fill="#fff"/>`).join("")}<path d="M0 140q20-28 40 0t40 0 40 0 40 0l8-34 8 66 8-52 8 34 8-14q20-28 40 0t40 0 40 0" fill="none" stroke="#fff" stroke-width="2.5"/><rect x="156" y="88" width="42" height="90" fill="var(--accent)" opacity=".3" stroke="var(--accent)"/>`),
  terminal: () => svg(`<rect width="320" height="230" fill="#3a1620"/><rect x="34" y="34" width="190" height="162" rx="10" fill="#120d15"/><g fill="#f0686f"><circle cx="50" cy="50" r="4"/><circle cx="63" cy="50" r="4" fill="#f2c14e"/><circle cx="76" cy="50" r="4" fill="#59c98b"/></g>${[90, 130, 70, 110, 50].map((w, i) => `<rect x="50" y="${76 + i * 21}" width="${w}" height="7" rx="3" fill="${i % 2 ? "#8c7f8a" : "#e9dfe3"}"/>`).join("")}<path d="M206 104h28l9 11h47v64h-84z" fill="var(--accent)"/><path d="m234 146 11 11 20-22" fill="none" stroke="#fff" stroke-width="6"/>`),
  app: () => svg(`<rect width="320" height="230" fill="#1e2a63"/><rect x="28" y="38" width="180" height="160" rx="10" fill="#f3f0ff"/><rect x="28" y="38" width="180" height="26" rx="10" fill="#6d5bd0"/>${[0, 1, 2, 3].map(i => `<rect x="${42 + (i % 2) * 80}" y="${78 + (i >> 1) * 56}" width="72" height="46" rx="6" fill="${["#c9c0f5", "#f7c59f", "#a9e0d0", "#f3a6b0"][i]}"/>`).join("")}<rect x="226" y="60" width="66" height="138" rx="12" fill="#fff"/><rect x="235" y="76" width="48" height="50" rx="6" fill="#6d5bd0"/><rect x="235" y="136" width="48" height="8" rx="4" fill="#c9c0f5"/><rect x="235" y="152" width="32" height="8" rx="4" fill="#c9c0f5"/>`),
  chart: () => svg(`<rect width="320" height="230" fill="#12302f"/>${[50, 84, 66, 112, 98, 146].map((h, i) => `<rect x="${38 + i * 42}" y="${196 - h}" width="28" height="${h}" rx="5" fill="${i === 5 ? "var(--accent)" : "#3f8f86"}"/>`).join("")}<path d="M52 130 94 98l42 14 42-50 42 10 42-44" fill="none" stroke="#f6e7c8" stroke-width="3"/>`),
  network: () => { const c = [[60, 60], [60, 115], [60, 170], [160, 40], [160, 90], [160, 140], [160, 190], [260, 85], [260, 145]]; let l = ""; c.forEach((a, i) => c.forEach((b, j) => { if (b[0] - a[0] === 100) l += `<path d="M${a}L${b}" stroke="#8b7bd8" stroke-opacity=".5"/>`; })); return svg(`<rect width="320" height="230" fill="#21183a"/>${l}${c.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="12" fill="${i > 6 ? "var(--accent)" : "#cbbcff"}"/>`).join("")}`); },
};
const PERSON = `<svg viewBox="0 0 400 440" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Your photo goes here"><defs><linearGradient id="pg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#8d7a85"/><stop offset="1" stop-color="#3a2f3a"/></linearGradient></defs><path d="M20 440c0-92 62-128 128-142v-42h104v42c66 14 128 50 128 142z" fill="#33283a"/><path d="M112 270c-18-60-14-190 88-194 102 4 106 134 88 194z" fill="#241b28"/><path d="M164 230h72v70c-12 24-60 24-72 0z" fill="#6a5966"/><path d="M134 168c0-52 28-74 66-74s66 22 66 74c0 56-34 96-66 96s-66-40-66-96z" fill="url(#pg)"/><path d="M130 176c0-66 26-92 70-92s70 26 70 92c-12-34-34-48-58-52-28 18-66 16-82 52z" fill="#241b28"/><text x="200" y="392" text-anchor="middle" fill="#fff" font-size="17" font-family="Instrument Sans,sans-serif">Your photo goes here</text></svg>`;
const DESK = svg(`<rect width="320" height="240" fill="#43303c"/><rect x="196" y="0" width="90" height="150" fill="#8f7480" opacity=".5"/><rect y="196" width="320" height="44" fill="#231a26"/><rect x="66" y="78" width="160" height="106" rx="8" fill="#17111b"/><path d="M50 184h192l12 14H38z" fill="#9b8a95"/>${[70, 100, 54, 84].map((w, i) => `<rect x="82" y="${96 + i * 19}" width="${w}" height="6" rx="3" fill="${i % 2 ? "var(--accent)" : "#d9ccd3"}"/>`).join("")}`, "0 0 320 240");
const badge = kind => svg(`<rect width="320" height="240" fill="#2a1a24"/><circle cx="160" cy="120" r="150" fill="var(--accent)" opacity=".12"/><path d="M128 128l-16 74 48-24 48 24-16-74z" fill="var(--accent)" opacity=".55"/><circle cx="160" cy="98" r="62" fill="var(--accent)"/><circle cx="160" cy="98" r="51" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/><text x="160" y="106" text-anchor="middle" font-size="22" fill="#fff" font-family="Anton,Impact,sans-serif">${esc((kind || "Certified").toUpperCase())}</text>`, "0 0 320 240");
const pic = (src, alt, fallback) => src ? `<img src="${esc(src)}" alt="${esc(alt)}" draggable="false">` : fallback;

/* ---------- page ---------- */
const tags = t => t?.length ? `<ul class="tags">${each(t, x => `<li>${esc(x)}</li>`)}</ul>` : "";
const link = (href, text, cls = "") => href ? `<a class="btn ${cls}" href="${esc(href)}" target="_blank" rel="noopener">${text}</a>` : "";
let no = 0;
const kicker = t => `<span class="kicker" data-frame="Text">${String(++no).padStart(2, "0")} / ${t}</span>`;
const big = t => `<h2 data-frame="Heading" data-type><span>${esc(t[0])}</span> <span class="l2">${esc(t[1])}</span></h2>`;
const facts = f => f ? `<dl class="facts">${each(f, d => `<div><dt>${esc(d[0])}</dt><dd>${esc(d[1])}</dd></div>`)}</dl>` : "";
const shot = (src, alt) => `<a href="${esc(src)}" target="_blank" rel="noopener" aria-label="Open the ${esc(alt)} certificate"><img src="${esc(src)}" alt="${esc(alt)} certificate" loading="lazy"></a>`;
const feature = x => `<article class="card feature" data-frame="Featured"><div><span class="kicker">${esc(x.kicker)}</span><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p>${facts(x.facts)}</div><div class="proof">${shot(x.image, x.title)}</div></article>`;
const head = (k, s) => `<header class="head"><div>${kicker(k)}${big(s.title)}</div>${s.note ? `<p data-frame="Text">${esc(s.note)}</p>` : ""}</header>`;
const MAIN = P.projects.main || 6; // projects shown in detail before the button
const A = P.about, C = P.contact, J = P.journey.items, n = J.length;
const jy = i => i === n - 1 ? 14 : i % 2 ? 34 : 72; // height of each stop on the journey line
const jp = J.map((_, i) => [(i + .5) / n * 1200, jy(i)]);
const road = `M0 100` + jp.map((p, i) => { const q = i ? jp[i - 1] : [0, 100], m = (q[0] + p[0]) / 2; return `C${m} ${q[1]} ${m} ${p[1]} ${p}`; }).join("") + `L1200 4`;

$("#app").innerHTML = `
<div class="hero" id="home">
  <div class="top"><div data-tw="700">${each(P.topLeft, t => `<div>${esc(t)}</div>`)}</div><div class="topr"><div data-tw="800">${esc(P.topRight)}</div><nav aria-label="Profiles">${[[C.resume, "Resume"], [C.linkedin, "LinkedIn"], [C.github, "GitHub"]].filter(x => x[0]).map(x => `<a href="${esc(x[0])}" target="_blank" rel="noopener">${x[1]} ↗</a>`).join("")}</nav></div></div>
  <svg class="word" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="wg" x1="0" y1="0" x2="0" y2="1"><stop stop-color="var(--accent)"/><stop offset="1" stop-color="color-mix(in srgb,var(--accent) 55%,#1a151d)"/></linearGradient></defs></svg>
  <div class="portrait">${P.portrait ? `<figure>${pic(P.portrait, P.name)}${P.podium?.quote ? `<blockquote><p>${rich(P.podium.quote)}</p><cite>${esc(P.podium.by)}</cite></blockquote>` : ""}</figure>` : PERSON}</div>
  <div class="intro"><div class="hello">Hello, I'm</div><h1 data-tw="250">${esc(P.name)}</h1><div class="role">${esc(P.role)}</div><p class="tag">${esc(P.tagline)}</p><div class="cta"><a class="btn main" href="#work">See my work</a><a class="btn" href="#contact">Contact me</a></div></div>
  <ul class="stats">${each(P.stats, s => `<li><strong data-n="${+s.value}" data-x="${esc(s.suffix)}">${(+s.value).toLocaleString("en-IN")}${esc(s.suffix)}</strong>${esc(s.label)}</li>`)}</ul>
</div>
<ul class="numbers">${each(P.numbers, s => `<li data-frame="Number"><b>${esc(s.prefix)}${(+s.value).toLocaleString("en-IN")}${esc(s.suffix)}</b>${esc(s.label)}</li>`)}</ul>
<section id="about"><div class="about">
  <div>${kicker("About")}<h2 data-frame="Heading" data-type><span>${esc(A.title)}</span></h2>
    <dl class="facts" data-frame="Details">${each(A.details, d => `<div><dt>${esc(d[0])}</dt><dd>${esc(d[1])}</dd></div>`)}</dl>
    <div class="photo" data-frame="Photo">${pic(A.photo, P.name, DESK)}</div></div>
  <div><p class="lead" data-frame="Text">${rich(A.lead)}</p><p class="body" data-frame="Text">${rich(A.body)}</p></div>
</div></section>
<section>${head("Experience", P.experience)}<ol class="jobs">${each(P.experience.items, x => `<li><div class="when"><b>${esc(x.when)}</b><span>${esc(x.span)}</span></div><article class="job" data-frame="Role"><div><h3>${esc(x.org)}</h3><p class="post">${esc(x.title)} <span>${esc(x.place)}</span></p><ul class="pts">${each(x.points, p => `<li>${esc(p)}</li>`)}</ul>${tags(x.tags)}</div><div class="big"><b>${esc(x.big)}</b>${esc(x.bigLabel)}</div></article></li>`)}</ol></section>
<section id="work">${head("Projects", P.projects)}
  <div class="ring" data-frame="Projects" tabindex="0" role="group" aria-label="Projects. Use the left and right arrow keys to turn."><div class="orbit"></div>${each(P.projects.items, x => `<article class="pcard"><div class="pic">${pic(x.image, x.title, (ART[x.art] || ART.app)())}</div><div class="txt"><h3>${esc(x.title)}</h3><p>${esc(x.short)}</p>${tags(x.tags)}</div></article>`)}</div>
  <div class="ctrl"><button class="btn" type="button" data-go="-1" aria-label="Previous project">←</button><button class="btn" type="button" data-go="1" aria-label="Next project">→</button></div>
  <div class="results">${each(P.projects.items, (x, i) => `<article data-frame="Result"${i < MAIN ? "" : " hidden"}><div class="card metric"><b>${esc(x.metric)}</b><small>${esc(x.metricLabel)}</small></div><h3>${esc(x.title)}</h3><p>${esc(x.long)}</p>${x.flow ? `<ol class="flow">${each(x.flow, f => `<li>${esc(f)}</li>`)}</ol>` : ""}${tags(x.tags)}${x.code || x.demo ? `<div class="acts">${link(x.code, "Code")}${link(x.demo, x.demoLabel || "Try the demo", "main")}</div>` : ""}</article>`)}</div>
  ${P.projects.items.length > MAIN ? `<button class="btn more-work" type="button">Show ${P.projects.items.length - MAIN} more projects</button>` : ""}
</section>
<section>${head("Teaching", P.classroom)}<div class="reel">${each(P.classroom.items, x => `<figure data-frame="${x.video ? "Video" : "Photo"}">${x.video ? `<video src="${esc(x.video)}" poster="${esc(x.image)}" muted loop playsinline preload="none" aria-label="${esc(x.text)}"></video><button class="play" type="button" aria-label="Play or pause video">❚❚</button>` : `<img src="${esc(x.image)}" alt="${esc(x.text)}" loading="lazy">`}<figcaption>${esc(x.text)}</figcaption></figure>`)}</div></section>
<section id="skills">${head("Skills", P.skills)}<div class="three">${each(P.skills.items, x => `<article class="card" data-frame="Skill"><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p>${tags(x.tags)}</article>`)}</div></section>
<section>${head("Coding profiles", P.coding)}<div class="three code">${each(P.coding.items, x => `<a class="card" data-frame="Profile" href="${esc(x.url)}" target="_blank" rel="noopener"><h3>${esc(x.site)} <span aria-hidden="true">↗</span></h3><div class="num"><b>${esc(x.value)}${esc(x.suffix)}</b> ${esc(x.label)}</div>${x.bars ? `<div class="bars">${each(x.bars, b => `<div style="--w:${b[1] / x.value * 100}%"><span>${esc(b[0])}</span><i></i><b>${esc(b[1])}</b></div>`)}</div>` : ""}${facts(x.facts)}${tags(x.tags)}</a>`)}</div></section>
<section>${head("Milestones", P.moments)}<div class="moments">${each(P.moments.items, x => `<a class="card" data-frame="Moment" href="${esc(x.url)}" target="_blank" rel="noopener"><img src="${esc(x.image)}" alt="${esc(x.alt)}" loading="lazy"><div><b>${esc(x.big)}</b><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p><span class="more">Read the post ↗</span></div></a>`)}</div></section>
<section>${head("Certificates", P.certificates)}${P.certificates.featured ? feature(P.certificates.featured) : ""}<div class="three cgrid">${each(P.certificates.items, x => `<article class="card" data-frame="Certificate"><div class="paper">${x.image ? shot(x.image, x.title) : badge(x.kind)}</div><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></article>`)}</div></section>
<section>${head("Journey", P.journey)}<div class="road" style="--n:${n}"><svg viewBox="0 0 1200 110" preserveAspectRatio="none" aria-hidden="true"><path d="${road}"/></svg>${each(J, (x, i) => `<div class="step" style="--i:${i};margin-top:${jy(i) - 40}px"><i style="top:${-80}px"></i><article class="card" data-frame="Milestone"><div class="year">${esc(x.year)}</div><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></article></div>`)}</div></section>
<div class="marquee"><div>${[0, 1].map(k => `<div${k ? ' aria-hidden="true"' : ""} style="animation:none">${each([...P.skills.marquee, ...P.skills.marquee], (t, i) => `<span${i >= P.skills.marquee.length ? ' aria-hidden="true"' : ""}>${esc(t)}</span>`)}</div>`).join("")}</div></div>
<section id="contact"><div class="contact"><div class="left">
  <div>${kicker("Contact")}${big(C.title)}</div><p data-frame="Text">${esc(C.note)}</p>
  <div class="row">${C.whatsapp ? `<a class="card reach" data-frame="Card" href="https://wa.me/${esc(C.whatsapp)}" target="_blank" rel="noopener"><b>Chat on WhatsApp</b><span>Tap to send me a message</span></a>` : ""}<a class="card reach" data-frame="Card" href="mailto:${esc(C.email)}"><b>Send an email</b><span>${esc(C.email)}</span></a></div>
  <div class="row" data-frame="Buttons"><button class="btn" type="button" id="copy">Copy my email</button>${link(C.resume, "Resume")}${link(C.linkedin, "LinkedIn")}${link(C.github, "GitHub")}${link(C.instagram, "Instagram")}</div>
  <form class="card" data-frame="Form"><h3>Visiting? Tell me who you are</h3><label>Your name<input name="name" autocomplete="name" required></label><label>Company or college<input name="org" autocomplete="organization"></label><label class="full">Message (optional)<input name="msg"></label><button class="btn main">Say hi by email</button></form>
</div><div class="globe"><canvas aria-hidden="true"></canvas>The whole team is already here</div></div></section>
<footer><svg class="foot-name" role="img" aria-label="${esc(P.name)}"></svg><div class="legal"><span>© ${new Date().getFullYear()} ${esc(P.name)}</span><span id="clock"></span><a href="#home">Back to top</a></div></footer>`;

/* ---------- outlined lettering, sized to the loaded font ---------- */
function letters(el, text, layers) {
  const ctx = document.createElement("canvas").getContext("2d");
  ctx.font = "200px Anton, Impact, sans-serif";
  const m = ctx.measureText(text), h = m.actualBoundingBoxAscent;
  el.setAttribute("viewBox", `0 0 ${m.width} ${h + 4}`);
  $$("text", el).forEach(t => t.remove());
  for (const cls of layers) [...text].forEach((ch, i) => {
    if (ch === " ") return;
    const t = document.createElementNS("http://www.w3.org/2000/svg", "text");
    t.setAttribute("x", ctx.measureText(text.slice(0, i)).width);
    t.setAttribute("y", h + 2); t.setAttribute("font-size", 200);
    t.setAttribute("class", cls); t.style.setProperty("--i", i);
    t.textContent = ch; el.append(t);
  });
}
const setLetters = () => { letters($(".word"), P.word, ["w"]); letters($(".foot-name"), P.name.toUpperCase(), ["base", "hot"]); };
let drawn = false;
// Start after 2.5s even if the font is slow, then re-measure (without replaying the intro) once it arrives.
const slow = setTimeout(() => { drawn = true; setLetters(); }, 2500);
document.fonts.load("200px Anton").catch(() => {}).then(() => {
  clearTimeout(slow); setLetters();
  if (drawn) $$(".word text").forEach(t => t.style.cssText += ";animation:none;fill-opacity:1;stroke-opacity:0");
});

/* ---------- typing: keep real text for screen readers ---------- */
function split(el) {
  const label = el.textContent.trim().replace(/\s+/g, " ");
  const walk = node => [...node.childNodes].forEach(k => {
    if (k.nodeType === 3) {
      const f = document.createDocumentFragment();
      for (const ch of k.data) { const s = document.createElement("span"); s.className = "c"; s.textContent = ch; f.append(s); }
      k.replaceWith(f);
    } else walk(k);
  });
  walk(el);
  const inner = document.createElement("span"); inner.setAttribute("aria-hidden", "true"); inner.append(...el.childNodes);
  const sr = document.createElement("span"); sr.textContent = label;
  sr.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)";
  el.append(sr, inner);
  return $$(".c", el);
}
if (!still) {
  $$("[data-tw]").forEach(el => { const cs = split(el); cs.forEach((c, i) => setTimeout(() => c.classList.add("on"), +el.dataset.tw + i * 32)); });
  $$("[data-n]").forEach(el => {
    const end = +el.dataset.n, x = el.dataset.x, t0 = performance.now() + 800;
    el.textContent = "0" + x;
    const tick = t => { const k = clamp((t - t0) / 900, 0, 1); el.textContent = Math.round(end * ease(k)).toLocaleString("en-IN") + x; if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  });
}

/* ---------- builder: cursors draw a frame, then fill it in ---------- */
const layer = $(".layer"), COLORS = ["#f2c94c", "#ee5fa0", "#6f9bff", "#f2585f", "#f28b3c", "#dcec4a", "#5fd98a", "#8fa8ff", "#4fd0c4", "#b47cf5"];
const VERBS = ["adding frame", "laying out", "blocking out"], FILLS = ["adding content", "filling in", "placing"];
const pick = a => a[Math.random() * a.length | 0];
const add = cls => { const e = document.createElement("div"); e.className = cls; layer.append(e); return e; };
const move = (e, x, y) => e.style.transform = `translate(${x}px,${y}px)`;
let on = !still;
const queue = [], cursors = [];
if (on) P.cursors.slice(0, innerWidth < 820 ? 5 : 10).forEach((name, i) => {
  const e = add("cur idle"); e.style.setProperty("--k", COLORS[i % COLORS.length]);
  e.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 1.5v18l4.7-4.4 3 7 3.6-1.5-3-6.9h6.6z"/></svg><div><b>${esc(name)}</b><span></span></div>`;
  const side = i % 2 ? innerWidth + 60 : -90;
  cursors.push({ e, say: $("span", e), x: side, y: Math.random() * innerHeight, tx: side, ty: innerHeight / 2, next: 0, job: null, gx: 0, gy: 0 });
});
const say = (c, t) => { if (c.say.textContent !== t) c.say.textContent = t; };
const waiting = $$("[data-frame]");
const show = el => { el.classList.remove("wait"); $$(".c", el).forEach(c => c.classList.add("on")); };
if (on) waiting.forEach(el => { if ("type" in el.dataset) split(el); el.classList.add("wait"); });

function endJob(j) {
  show(j.el); j.fr?.classList.add("bye"); j.caret?.remove();
  setTimeout(() => j.fr?.remove(), 500);
  if (j.c) { j.c.job = null; say(j.c, ""); j.c.tx = j.c.x; j.c.ty = j.c.y; j.c.next = performance.now() + 300 + Math.random() * 1500; }
}
const io = new IntersectionObserver(es => es.forEach(x => {
  if (!x.isIntersecting) return;
  io.unobserve(x.target);
  if (on) queue.push(x.target); else show(x.target);
}), { rootMargin: "0px 0px -8% 0px" });
if (on) waiting.forEach(el => io.observe(el));
// Never leave something hidden that a keyboard user has reached.
document.addEventListener("focusin", e => { const el = e.target.closest?.(".wait"); if (el) show(el); });

function runJob(j, now) {
  const c = j.c, r = j.el.getBoundingClientRect(), t = now - j.t0;
  if (r.bottom < -40 || r.top > innerHeight + 200) return endJob(j);
  if (t < 420) { // fly to the corner
    const k = ease(t / 420); c.x = j.sx + (r.left - j.sx) * k; c.y = j.sy + (r.top - j.sy) * k; return;
  }
  if (!j.fr) { j.fr = add("fr"); j.fr.dataset.l = j.el.dataset.frame; say(c, pick(VERBS)); }
  const k = ease(clamp((t - 420) / 560, 0, 1)), w = r.width * k, h = r.height * k;
  move(j.fr, r.left, r.top); j.fr.style.width = w + "px"; j.fr.style.height = h + "px";
  j.fr.dataset.s = `${Math.round(w)} × ${Math.round(h)}`;
  if (k < 1) { c.x = r.left + w; c.y = r.top + h; return; }
  if (!j.fill) {
    j.fill = now; j.el.classList.remove("wait"); j.fr.classList.add("fill");
    j.cs = "type" in j.el.dataset ? $$(".c", j.el) : null;
    if (j.cs) j.caret = add("caret");
    say(c, j.cs ? "typing" : pick(FILLS));
  }
  const f = now - j.fill;
  if (j.cs) {
    const at = Math.min(j.cs.length, f / 42 | 0);
    while (j.done < at) j.cs[j.done++].classList.add("on");
    const b = j.cs[Math.max(0, at - 1)].getBoundingClientRect();
    move(j.caret, b.right + 2, b.top); j.caret.style.height = b.height + "px";
    c.x += (b.right + 10 - c.x) * .2; c.y += (b.bottom - 6 - c.y) * .2;
    if (f > j.cs.length * 42 + 250) endJob(j);
  } else {
    c.x += (r.left + r.width * .6 - c.x) * .07; c.y += (r.top + Math.min(r.height * .6, innerHeight * .5) - c.y) * .07;
    if (f > 900) endJob(j);
  }
}

// Now and then an idle cursor selects a card that is on screen.
const sel = add("sel"); let selEl = null, selEnd = 0, selNext = 6000;
function idleSelect(now) {
  if (selEl) {
    const r = selEl.getBoundingClientRect();
    move(sel, r.left - 6, r.top - 6); sel.style.width = r.width + 12 + "px"; sel.style.height = r.height + 12 + "px";
    if (now > selEnd) { sel.classList.remove("on"); selEl = null; selNext = now + 4000; }
  } else if (now > selNext && !queue.length) {
    selNext = now + 1500;
    const c = cursors.find(c => !c.job);
    const el = pick($$(".card[data-frame]:not(.wait)").filter(e => { const r = e.getBoundingClientRect(); return r.top > 60 && r.bottom < innerHeight - 20; }));
    if (!c || !el) return;
    const r = el.getBoundingClientRect();
    selEl = el; selEnd = now + 2600; sel.style.color = c.e.style.getPropertyValue("--k"); sel.classList.add("on");
    c.tx = r.right + 6; c.ty = r.bottom + 6; c.next = now + 3200; say(c, "selecting");
  }
}

// Idle cursors keep off anything people read.
const READ = "h1,h2,h3,p,li,dl,a,button,blockquote,cite,form,.intro,.stats,.card,.job,.when,.top>div,.pcard,.kicker,figure figcaption";
const onFace = (x, y) => { const r = $(".portrait img")?.getBoundingClientRect(); return !!r && x < r.left + r.width * .56 && x + 100 > r.left + r.width * .27 && y < r.top + r.height * .38 && y + 45 > r.top; };
const covers = (x, y) => onFace(x, y) || [[2, 2], [20, 24], [60, 24], [100, 24], [60, 36]].some(p => document.elementFromPoint(x + p[0], y + p[1])?.closest(READ));
function rest(c) {
  for (let i = 0; i < 14; i++) {
    const x = Math.min(innerWidth * (.02 + Math.random() * .88), innerWidth - 30 - $("b", c.e).offsetWidth), y = innerHeight * (.12 + Math.random() * .8);
    if (!covers(x, y)) { c.tx = x; c.ty = y; return; }
  }
  c.tx = Math.random() < .5 ? -130 : innerWidth + 20; c.ty = innerHeight * Math.random(); // no free space: wait off screen
}

function team(now) {
  while (queue.length) {
    const free = cursors.filter(c => !c.job); if (!free.length) break;
    const el = queue.shift(); if (!el.classList.contains("wait")) continue;
    const r = el.getBoundingClientRect();
    const c = free.reduce((a, b) => Math.hypot(a.x - r.left, a.y - r.top) < Math.hypot(b.x - r.left, b.y - r.top) ? a : b);
    c.job = { el, c, t0: now, sx: c.x, sy: c.y, done: 0 };
  }
  idleSelect(now);
  for (const c of cursors) {
    c.e.classList.toggle("idle", !c.job);
    if (c.job) runJob(c.job, now);
    else {
      const check = now > (c.look || 0) && !c.say.textContent; if (check) c.look = now + 700;
      if (now > c.next || check && covers(c.tx, c.ty)) { c.next = now + 3000 + Math.random() * 5000; say(c, ""); rest(c); }
      c.x += (c.tx - c.x) * .045; c.y += (c.ty - c.y) * .045;
    }
    if (Math.hypot(c.x - c.gx, c.y - c.gy) > 46) { // short trail behind fast moves
      const g = add("ghost"); g.style.setProperty("--k", c.e.style.getPropertyValue("--k"));
      move(g, c.gx, c.gy); setTimeout(() => g.remove(), 500); c.gx = c.x; c.gy = c.y;
    }
    move(c.e, c.x, c.y);
  }
}
$(".toggle").onclick = e => {
  on = !on; e.target.textContent = on ? "Cursors on" : "Cursors off"; e.target.setAttribute("aria-pressed", on);
  layer.style.display = on ? "" : "none";
  if (!on) { cursors.forEach(c => c.job && endJob(c.job)); queue.splice(0).forEach(show); waiting.forEach(show); }
};

/* ---------- project ring ---------- */
const ring = $(".ring"), cards = $$(".pcard"), N = cards.length;
let rot = 0, goal = 0, drag = null, hold = false, turnAt = 0, ringSeen = false, spun = 0;
const turn = d => { goal = Math.round(goal) + d; turnAt = performance.now() + 3000; };
function drawRing() {
  rot = Math.abs(goal - rot) < .0008 ? goal : rot + (goal - rot) * (still ? 1 : .07);
  const R = Math.min(ring.clientWidth * .41, 640);
  cards.forEach((c, i) => {
    const b = (i - rot) / N * Math.PI * 2, a = b + .24 * Math.sin(b), z = Math.cos(a), s = .72 + .28 * z;
    c.style.transform = `translate(${Math.sin(a) * R}px,${z * 34 - 6}px) scale(${s})`;
    c.style.zIndex = Math.round(z * 100) + 100;
    c.style.filter = `brightness(${.62 + .38 * z})`;
    c.classList.toggle("front", Math.cos(b) > Math.cos(Math.PI / N));
  });
}
ring.addEventListener("pointerdown", e => { drag = { x: e.clientX, g: goal, moved: 0 }; });
addEventListener("pointermove", e => { if (drag) { drag.moved = e.clientX - drag.x; goal = drag.g - drag.moved / 260; } });
const drop = e => {
  if (!drag) return;
  const tap = Math.abs(drag.moved) < 6 && e.type === "pointerup" && e.target.closest?.(".pcard");
  drag = null; turn(0);
  if (tap) { let d = ((cards.indexOf(tap) - goal) % N + N) % N; if (d > N / 2) d -= N; turn(d); }
};
addEventListener("pointerup", drop); addEventListener("pointercancel", drop);
ring.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { hold = true; goal = Math.round(goal); } });
ring.addEventListener("pointerleave", () => hold = false);
ring.addEventListener("focus", () => hold = true); ring.addEventListener("blur", () => hold = false);
ring.addEventListener("keydown", e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); turn(d); } });
const more = $(".more-work");
if (more) more.onclick = () => { const h = $$(".results [hidden]"); h.forEach(e => { e.hidden = false; show(e); }); more.remove(); const f = $("h3", h[0]); f.tabIndex = -1; f.focus({ preventScroll: true }); };
$$("[data-go]").forEach(b => b.onclick = () => turn(+b.dataset.go));

/* ---------- globe made of cursors ---------- */
const cv = $(".globe canvas"), g2 = cv.getContext("2d"); let globeSeen = false, mx = 0, my = 0;
addEventListener("pointermove", e => { mx = e.clientX; my = e.clientY; }, { passive: true });
const dots = Array.from({ length: 150 }, (_, i) => { const y = 1 - (i + .5) / 75, r = Math.sqrt(1 - y * y), a = i * 2.39996; return [Math.cos(a) * r, y, Math.sin(a) * r, COLORS[i % 10]]; });
function drawGlobe(now) {
  const b = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio, 2), S = Math.round(b.width * d);
  if (!S) return;
  if (cv.width !== S || cv.height !== S) cv.width = cv.height = S;
  g2.clearRect(0, 0, S, S);
  const a = now / 4200, ca = Math.cos(a), sa = Math.sin(a);
  for (const [x, y, z, col] of dots) {
    const X = x * ca + z * sa, Z = z * ca - x * sa, k = (Z + 1) / 2, px = S / 2 + X * S * .43, py = S / 2 + y * S * .43, s = S * (.007 + .016 * k);
    g2.save(); g2.translate(px, py); g2.rotate(Math.atan2(my - b.top - py / d, mx - b.left - px / d));
    g2.globalAlpha = .25 + .75 * k; g2.fillStyle = col;
    g2.beginPath(); g2.moveTo(s, 0); g2.lineTo(-s * .8, s * .75); g2.lineTo(-s * .3, 0); g2.lineTo(-s * .8, -s * .75); g2.fill(); g2.restore();
  }
}
const seen = new IntersectionObserver(es => es.forEach(e => {
  if (e.target === ring) { ringSeen = e.isIntersecting; turnAt = performance.now() + 1500; }
  else if (e.target === cv) globeSeen = e.isIntersecting;
  else if (e.isIntersecting) e.target.classList.add("go");
}));
[ring, cv, $(".road")].forEach(e => seen.observe(e));

/* ---------- videos play only while on screen ---------- */
const vio = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting: s }) => { if (s && !still && !v.dataset.off) v.play().catch(() => {}); else v.pause(); }), { threshold: .3 });
$$("video").forEach(v => {
  const b = v.nextElementSibling, icon = () => b.textContent = v.paused ? "▶" : "❚❚";
  v.onplay = v.onpause = icon; icon(); vio.observe(v);
  b.onclick = () => { if (v.paused) { delete v.dataset.off; v.play(); } else { v.dataset.off = 1; v.pause(); } };
});

/* ---------- scroll, clock, form ---------- */
const jobs = $(".jobs"), jobRows = $$(".jobs > li");
const links = $$(".nav a:not(.brand)"), spots = links.map(a => $(a.hash)), blobs = $$(".bg i");
function onScroll() {
  const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
  document.body.classList.toggle("scrolled", y > innerHeight * .5);
  $(".progress").style.transform = `scaleY(${max > 0 ? y / max : 0})`;
  $(".nav").classList.toggle("away", y < innerHeight * .5);
  const jr = jobs.getBoundingClientRect(), mark = innerHeight * .6;
  jobs.style.setProperty("--p", clamp((mark - jr.top) / jr.height, 0, 1));
  jobRows.forEach(r => r.classList.toggle("lit", r.getBoundingClientRect().top + 40 < mark));
  let cur = 0; spots.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .4) cur = i; });
  links.forEach((a, i) => { a.classList.toggle("on", i === cur); i === cur ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); });
  if (!still) { blobs[0].style.transform = `translate(${Math.sin(y / 900) * 30}vw,${Math.cos(y / 700) * 20}vh)`; blobs[1].style.transform = `translate(${Math.cos(y / 800) * -25}vw,${Math.sin(y / 600) * 40}vh)`; }
}
addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onScroll); onScroll();
const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: P.timeZone, hour: "2-digit", minute: "2-digit", second: "2-digit" });
const clock = () => $("#clock").textContent = `${P.city}, ${fmt.format(new Date())} ${P.timeZoneLabel}`;
clock(); setInterval(clock, 1000);
$("#copy").onclick = async e => {
  try { await navigator.clipboard.writeText(C.email); e.target.textContent = "Copied"; } catch { e.target.textContent = C.email; }
  setTimeout(() => e.target.textContent = "Copy my email", 2500);
};
$("form").onsubmit = e => {
  e.preventDefault(); const d = new FormData(e.target);
  location.href = `mailto:${C.email}?subject=${encodeURIComponent("Hi from " + d.get("name"))}&body=${encodeURIComponent([d.get("msg"), d.get("name"), d.get("org")].filter(Boolean).join("\n"))}`;
};

function frame(now) {
  if (on) team(now);
  if (ringSeen) { if (!still && !hold && !drag && now > turnAt) goal += Math.min(now - spun, 50) * .00036; spun = now; drawRing(); } // one full circle in about 30 seconds
  if (globeSeen) drawGlobe(still ? 0 : now);
  requestAnimationFrame(frame);
}
drawRing(); requestAnimationFrame(frame);
})();
