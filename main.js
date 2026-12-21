// ---------- edit your details here ----------
const ME = { email: "sparshy66@gmail.com", tz: "Asia/Kolkata" };
const SONG = { spotify: "spotify:track:5TRPicyLGbAF2LGBFbHGvO" }; // Flashing Lights · Kanye West ft. Dwele

const GH = "https://github.com/sparshy597-arch";
const PROJECTS = [
  { id: "hive", name: "Hive", tag: "A team of AI agents that works while you watch.", status: ["Open source", "#4ade80"], img: "assets/shots/hive.png",
    desc: "A lead agent plans the task, five specialists work on it in parallel, a critic reviews, and you get one finished result. Every agent's thinking streams live.",
    tags: ["Node.js", "Claude API", "Ollama", "SSE"], repo: GH + "/hive" },
  { id: "bablu", name: "Bablu Bouncer", tag: "A 3D driving game in the browser.", status: ["Play it", "#fbbf24"], img: "assets/shots/bablu.jpg",
    desc: "A game I made with Divydev: drive a monster truck around a 3D world, right in your browser. No install.",
    tags: ["JavaScript", "3D", "Game dev"], demo: "https://sparshy597-arch.github.io/bablu-bouncer/", repo: GH + "/bablu-bouncer" },
  { id: "island", slug: "island", name: "Island", tag: "A Dynamic Island for Windows.", status: ["Open source", "#60a5fa"], img: "assets/shots/island.jpg",
    desc: "A glass pill at the top of the screen with now playing, volume, charging and clipboard live activities. Native Windows desktop app.",
    tags: ["Tauri", "Vue", "Rust"], repo: GH + "/windIsland" },
  { id: "cadence-bot", slug: "cadence-bot", name: "CadenceBot", tag: "Human-paced code streaming in VS Code.", status: ["Open source", "#4ade80"], img: "assets/shots/cadence-bot.jpg",
    desc: "A lightweight Windows desktop app that types code into VS Code at natural human speed with realistic pauses and typo corrections.",
    tags: ["Python", "Tkinter", "Win32"], repo: GH + "/cadence-bot" },
  { id: "hollow-creek-road", slug: "hollow-creek-road", name: "Hollow Creek Road", tag: "First-person psychological horror game.", status: ["Windows", "#f472b6"], img: "assets/shots/hollow-creek-road.jpg",
    desc: "A first-person psychological horror game built in Godot 4 for Windows. Available to download from GitHub Releases.",
    tags: ["Godot 4", "GDScript", "3D"], repo: GH + "/hollow-creek-road" },
  { id: "flux", name: "Flux", tag: "Android add-ons, running on my phone.", status: ["On my phone", "#4ade80"], img: "assets/shots/flux.jpg",
    desc: "A liquid edge panel with live battery, storage and memory rings, a custom volume slider and a glass music widget. Plain Java, no root.",
    tags: ["Java", "Android", "Accessibility"], note: "Coming to GitHub" },
  { id: "halo", name: "Halo", tag: "A TV home screen, with a web demo.", status: ["Live demo", "#4ade80"], img: "assets/shots/halo.jpg",
    desc: "A TV interface you can drive with the arrow keys: featured shows, an Up Next row and real photos. The Android app version reads the TV's own apps and inputs.",
    tags: ["JavaScript", "Java", "Android TV"], demo: "https://sparshy597-arch.github.io/halo-tv/", repo: GH + "/halo-tv" },
  { id: "sursangeet", name: "Sur Sangeet Academy", tag: "A real client website, live on its own domain.", status: ["Client", "#f472b6"], img: "assets/shots/sursangeet.jpg",
    desc: "The website for an online Kathak and Bollywood dance academy in Lucknow: classes, programs and free-trial booking.",
    tags: ["HTML", "CSS", "JavaScript"], demo: "https://sursangeetdance.com/", repo: GH + "/sur-sangeet-dance" },
  { id: "sonora", name: "Sonora", tag: "Drop a track and watch it move.", status: ["Live demo", "#4ade80"], img: "assets/shots/soundwave.jpg",
    desc: "A music visualiser: load any song and it is drawn live from its frequencies, with playback controls and PNG export.",
    tags: ["JavaScript", "Web Audio API", "Canvas"], demo: "https://sparshy597-arch.github.io/soundwave/", repo: GH + "/soundwave" },
  { id: "comfort", name: "Comfort Zone", tag: "One small social challenge a day.", status: ["Live demo", "#4ade80"], img: "assets/shots/comfort.jpg",
    desc: "Predict how anxious you'll feel, do the challenge, then rate how it really went. Glass UI with light and dark mode and a sample account.",
    tags: ["HTML", "CSS", "JavaScript"], demo: "https://sparshy597-arch.github.io/comfort-zone/", repo: GH + "/comfort-zone" },
  { id: "cafe", name: "Café ordering site", tag: "Order coffee, book a table.", status: ["Live demo", "#4ade80"], img: "assets/shots/hackclub.jpg",
    desc: "A café website with a filterable menu, a basket and table booking, built for Hack Club.",
    tags: ["HTML", "CSS", "JavaScript"], demo: "https://sparshy597-arch.github.io/hack-club-cafe/", repo: GH + "/hack-club-cafe" },
];

const STACK = [
  ["JavaScript", "javascript", "lang front"], ["TypeScript", "typescript", "lang front"], ["Java", "java", "lang"], ["Python", "python", "lang"],
  ["C#", "", "lang"], ["React", "react", "front"], ["Vite", "vitejs", "front"], ["HTML", "html-5", "front"], ["CSS", "css", "front"],
  ["Node.js", "nodejs", "back"], ["Hono", "hono", "back"], ["Cloudflare Workers", "cloudflare", "back"], ["Firebase", "firebase", "back"],
  ["Android", "android", "back lang"], ["Git", "git", "tools"], ["GitHub", "github", "tools", true], ["Figma", "figma", "tools"],
  ["Blender", "blender", "tools"], ["Unity", "unity", "tools", true],
];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// toast + email
const toast = $("[data-toast]"); let tt;
const say = (m) => { toast.textContent = m; toast.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove("on"), 1800); };
$$("[data-mailto]").forEach((a) => (a.href = "mailto:" + ME.email));
$$("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(ME.email); say("Email copied: " + ME.email); } catch { say(ME.email); }
}));
$("[data-year]").textContent = new Date().getFullYear();

// clock
const fmt = new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: ME.tz });
const tick = () => ($("[data-clock]").textContent = fmt.format(new Date()).toLowerCase());
tick(); setInterval(tick, 15000);

// nav
const nav = $("[data-nav]");
const onScroll = () => nav.classList.toggle("scrolled", scrollY > 8);
addEventListener("scroll", onScroll, { passive: true }); onScroll();
const navLinks = $$(".links a");
const navTargets = new Set(navLinks.map((a) => a.getAttribute("href")?.slice(1)));
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) navLinks.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach((s) => { if (navTargets.has(s.id)) io.observe(s); });
const menu = $("[data-menu]"), mnav = $("#mnav");
const setMenu = (open) => { menu.setAttribute("aria-expanded", open); menu.setAttribute("aria-label", open ? "Close menu" : "Open menu"); mnav.hidden = !open; document.body.style.overflow = open ? "hidden" : ""; };
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
$$("a", mnav).forEach((a) => a.addEventListener("click", () => setMenu(false)));
addEventListener("keydown", (e) => { if (e.key === "Escape" && !mnav.hidden) { setMenu(false); menu.focus(); } });
matchMedia("(min-width: 821px)").addEventListener("change", (e) => { if (e.matches && !mnav.hidden) setMenu(false); });

// projects
const arrow = `<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M5 11L11 5M6 5h5v5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`;
const projectsEl = $("[data-projects]");
if (projectsEl && !projectsEl.children.length) projectsEl.innerHTML = PROJECTS.map((p) => {
  const pageUrl = p.slug ? `/projects/${p.slug}/` : `/projects/${p.id}/`;
  const inner = p.img
    ? `<img src="${p.img}" alt="${esc(p.name)} by Sparsh Yadav: ${esc(p.tag)}" width="1200" height="750" loading="lazy" decoding="async">`
    : `<div class="shot-card"><b>${esc(p.name)}</b><span>${esc(p.tags.join(" · "))}</span></div>`;
  const media = `<a href="${pageUrl}" class="shot">${inner}</a>`;
  const links = [
    p.demo ? `<a class="btn sm primary" href="${p.demo}" target="_blank" rel="noopener">${p.id === "bablu" ? "Play" : "Live"} ${arrow}</a>` : "",
    p.repo ? `<a class="btn sm" href="${p.repo}" target="_blank" rel="noopener"><img src="assets/icons/ui-github.svg" alt="" width="14" height="14"> Repo</a>` : "",
    !p.demo && !p.repo ? `<span class="p-note">${p.note || "Coming soon"}</span>` : "",
    `<a class="p-more" href="${pageUrl}">Details →</a>`,
  ].join("");
  return `<article class="proj" id="p-${p.id}">${media}
    <div class="p-top"><h3><a href="${pageUrl}">${esc(p.name)}</a></h3><span class="status" style="--c:${p.status[1]}"><i></i>${p.status[0]}</span></div>
    <p class="p-tag">${esc(p.tag)}</p><p class="p-desc">${esc(p.desc)}</p>
    <ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
    <div class="p-links">${links}</div></article>`;
}).join("");

const initTabs = (selector, onSelect) => {
  const tabs = $$(selector);
  const select = (b) => {
    tabs.forEach((x) => x.setAttribute("aria-selected", x === b));
    onSelect(b);
  };
  tabs.forEach((b, idx) => {
    b.addEventListener("click", () => select(b));
    b.addEventListener("keydown", (e) => {
      const next = { ArrowRight: (idx + 1) % tabs.length, ArrowLeft: (idx - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      tabs[next].focus();
      select(tabs[next]);
    });
  });
};

// stack
$("[data-stack]").innerHTML = STACK.map(([n, i, f, ink]) =>
  `<span class="tool" data-f="${f}">${i ? `<img src="assets/icons/${i}.svg" alt="" width="20" height="20" loading="lazy" decoding="async" ${ink ? 'class="ink"' : ""}>` : `<b style="font:600 12px var(--mono);color:#a78bfa;width:20px;text-align:center">C#</b>`}${n}</span>`).join("");
initTabs("#stack [data-f]", (b) => {
  $$(".tool").forEach((t) => t.classList.toggle("off", b.dataset.f !== "all" && !t.dataset.f.split(" ").includes(b.dataset.f)));
});

// github graph with month labels
const C = window.CONTRIB || { total: 0, days: [] };
$$("[data-total]").forEach((e) => (e.textContent = C.total.toLocaleString()));
if (C.days.length) {
  const graph = $("[data-graph]"), months = $("[data-months]");
  const first = new Date(C.days[0][0] + "T00:00:00").getDay();
  const cells = [...Array(first).fill(null), ...C.days];
  const weeks = Math.ceil(cells.length / 7);
  months.style.gridTemplateColumns = `repeat(${weeks}, 13px)`;
  let last = -1;
  for (let w = 0; w < weeks; w++) {
    const d = cells[w * 7] || cells[w * 7 + 6];
    const m = d ? new Date(d[0] + "T00:00:00").getMonth() : last;
    const s = document.createElement("span");
    if (m !== last && w < weeks - 2) s.textContent = new Date(2026, m, 1).toLocaleString("en", { month: "short" });
    last = m; months.appendChild(s);
  }
  for (const c of cells) {
    const i = document.createElement("i");
    if (!c) { i.style.visibility = "hidden"; graph.appendChild(i); continue; }
    const n = c[1], l = n === 0 ? 0 : n < 2 ? 1 : n < 4 ? 2 : n < 7 ? 3 : 4;
    if (l) i.className = "l" + l;
    i.title = `${n} contribution${n === 1 ? "" : "s"} on ${c[0]}`;
    graph.appendChild(i);
  }
}

// ---------- song: Spotify's official iFrame API ----------
const playBtn = $("[data-play]"), np = $("[data-np]");
let controller = null, wantPlay = false, apiLoading = false, needSeekZero = false;
function setPlaying(on) { playBtn.setAttribute("aria-pressed", on); playBtn.classList.remove("loading"); }
function loadSpotify() {
  if (apiLoading) return; apiLoading = true;
  window.onSpotifyIframeApiReady = (IFrameAPI) => {
    IFrameAPI.createController($("#spotify-embed"), { uri: SONG.spotify, width: "100%", height: 80, theme: "dark" }, (ctrl) => {
      controller = ctrl;
      ctrl.addListener("playback_update", (e) => {
        setPlaying(!e.data.isPaused);
        if (needSeekZero && !e.data.isPaused) {
          needSeekZero = false;
          if (e.data.position > 1) ctrl.seek(0);
        }
      });
      ctrl.addListener("ready", () => {
        if (wantPlay) {
          needSeekZero = true;
          ctrl.play();
          setTimeout(() => ctrl.seek(0), 120);
        }
      });
    });
  };
  const s = document.createElement("script");
  s.src = "https://open.spotify.com/embed/iframe-api/v1"; s.async = true;
  s.onerror = () => { apiLoading = false; wantPlay = false; playBtn.classList.remove("loading"); window.open("https://open.spotify.com/track/" + SONG.spotify.split(":").pop(), "_blank", "noopener"); };
  document.body.appendChild(s);
}
const playIt = () => {
  np.hidden = false;
  if (!controller) { wantPlay = true; playBtn.classList.add("loading"); loadSpotify(); return; }
  controller.togglePlay();
};
playBtn.addEventListener("click", playIt);
$("[data-play2]")?.addEventListener("click", playIt);

// ---------- banner video ----------
const vid = $("[data-video]"), vbtn = $("[data-vpause]");
if (vid) {
  let vidLoaded = false;
  const setV = (paused) => { vbtn.setAttribute("aria-pressed", paused); vbtn.setAttribute("aria-label", paused ? "Play the banner video" : "Pause the banner video"); };
  const loadVid = (playAfter = true) => {
    if (vidLoaded) return;
    vidLoaded = true;
    $$("source[data-src]", vid).forEach((s) => { s.src = s.dataset.src; s.removeAttribute("data-src"); });
    vid.load();
    if (playAfter) vid.play().catch(() => {});
  };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData;
  setV(true);
  if (!reduced) {
    const startVid = () => (window.requestIdleCallback || ((fn) => setTimeout(fn, 150)))(() => loadVid(true));
    if (document.readyState === "complete") startVid(); else addEventListener("load", startVid, { once: true });
  }
  vid.addEventListener("play", () => setV(false));
  vid.addEventListener("pause", () => setV(true));
  vbtn.addEventListener("click", () => { if (!vidLoaded) loadVid(true); else if (vid.paused) vid.play().catch(() => {}); else vid.pause(); });
  vid.addEventListener("error", () => vbtn.hidden = true, true);
}

// ---------- games & shows ----------
const GAMES = [
  ["Valorant", "valorant.jpg", "mp", "Riot · FPS"], ["Minecraft", "", "mp", "Mojang · Sandbox"], ["PUBG: Battlegrounds", "g578080.jpg", "mp", "Battle royale"],
  ["Call of Duty", "g1938090.jpg", "mp", "FPS"], ["Combat Master", "g2281730.jpg", "mp", "FPS"],
  ["Red Dead Redemption 2", "g1174180.jpg", "story", "Rockstar"], ["GTA V", "g271590.jpg", "story", "Rockstar"],
  ["The Last of Us Part I", "g1888930.jpg", "story", "Naughty Dog"], ["God of War", "g1593500.jpg", "story", "Santa Monica"],
  ["Cyberpunk 2077", "g1091500.jpg", "story", "CD Projekt Red"], ["The Witcher 3", "g292030.jpg", "story", "CD Projekt Red"],
  ["Detroit: Become Human", "g1222140.jpg", "story", "Quantic Dream"], ["Spider-Man Remastered", "g1817070.jpg", "story", "Insomniac"],
  ["Uncharted", "g1659420.jpg", "story", "Naughty Dog"], ["Ghost of Tsushima", "g2215430.jpg", "story", "Sucker Punch"],
];
const WATCH = [
  ["The Mentalist", "s_mentalist.jpg", "Show · 2008"], ["Dexter", "s_dexter.jpg", "Show · 2006"], ["Breaking Bad", "s_breakingbad.jpg", "Show · 2008"],
  ["Sherlock", "s_sherlock.jpg", "Show · 2010"], ["Mindhunter", "s_mindhunter.jpg", "Show · 2017"], ["Prison Break", "s_prisonbreak.jpg", "Show · 2005"],
  ["Lucifer", "s_lucifer.jpg", "Show · 2016"], ["Money Heist", "s_moneyheist.jpg", "Show · 2017"], ["Better Call Saul", "s_bettercallsaul.jpg", "Show · 2015"],
  ["True Detective", "s_truedetective.jpg", "Show · 2014"], ["You", "s_you.jpg", "Show · 2018"], ["The Boys", "s_theboys.jpg", "Show · 2019"],
  ["Se7en", "m_se7en.jpg", "Film · 1995"], ["Shutter Island", "m_shutterisland.jpg", "Film · 2010"], ["Prisoners", "m_prisoners.jpg", "Film · 2013"],
  ["Gone Girl", "m_gonegirl.jpg", "Film · 2014"],
];
const poster = (name, img, sub, cat) => `<figure class="poster" ${cat ? `data-g="${cat}"` : ""}>
  ${img ? `<img src="assets/fav/${img}" alt="${esc(name)} poster" width="400" height="600" loading="lazy" decoding="async">`
        : `<div class="mc" aria-label="${esc(name)}"><span>MINECRAFT</span></div>`}
  <figcaption><b>${esc(name)}</b><span>${esc(sub)}</span></figcaption></figure>`;
$("[data-games]").innerHTML = GAMES.map(([n, i, c, s]) => poster(n, i, s, c)).join("");
$("[data-watch]").innerHTML = WATCH.map(([n, i, s]) => poster(n, i, s)).join("");
initTabs("#games [data-gf]", (b) => {
  $$("[data-games] .poster").forEach((p) => p.classList.toggle("off", b.dataset.gf !== "all" && p.dataset.g !== b.dataset.gf));
});
