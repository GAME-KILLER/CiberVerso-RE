"use strict";
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(pointer: fine)").matches;

/* ---------- downloads: sempre a última release ---------- */
const REPO = "GAME-KILLER/CiberVerso-RE";
let releaseInfo = null;

function fmtSize(bytes, lang) {
  const mb = bytes / 1048576;
  return mb.toLocaleString(lang === "en" ? "en-US" : "pt-BR", { maximumFractionDigits: mb < 20 ? 1 : 0 }) + " MB";
}

async function loadLatestRelease() {
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) return;
    const rel = await res.json();
    const assets = rel.assets || [];
    const apk = assets.find((a) => /^CiberVerso-[\d.]+\.apk$/i.test(a.name)) || assets.find((a) => /\.apk$/i.test(a.name) && !/dev/i.test(a.name));
    const exe = assets.find((a) => /setup.*\.exe$/i.test(a.name)) || assets.find((a) => /\.exe$/i.test(a.name));
    releaseInfo = {
      version: (rel.tag_name || "").replace(/-rc$/i, ""),
      android: apk && { url: apk.browser_download_url, size: apk.size },
      windows: exe && { url: exe.browser_download_url, size: exe.size },
    };
    applyRelease();
  } catch { /* fallback: botões já apontam para /releases/latest */ }
}

function applyRelease() {
  if (!releaseInfo) return;
  const lang = document.documentElement.lang.startsWith("en") ? "en" : "pt";
  for (const platform of ["android", "windows"]) {
    const info = releaseInfo[platform];
    if (!info) continue;
    $$(`[data-dl="${platform}"]`).forEach((a) => { a.href = info.url; });
    $$(`[data-dl-meta="${platform}"]`).forEach((el) => { el.textContent = fmtSize(info.size, lang); });
  }
  $$("[data-dl-version]").forEach((el) => {
    el.textContent = lang === "en"
      ? `Latest version ${releaseInfo.version}, straight from GitHub`
      : `Versão ${releaseInfo.version}, direto do GitHub`;
    el.removeAttribute("data-i18n");
  });
}

/* ---------- idioma pt/en ---------- */
const EN = {
  "nav.motor": "The engine", "nav.online": "Online", "nav.recursos": "Features",
  "nav.criadores": "Creators", "nav.baixar": "Download",
  "hero.eyebrow": "Card game engine · Windows + Android",
  "hero.titulo1": "The game is yours.", "hero.titulo2": "The engine is ours.",
  "hero.sub": "CiberVerso is an engine for creating and playing card games. Cards, characters, stats and rules come from your imagination — CiberVerso handles the board, the online play and everything else.",
  "dl.android.pequeno": "Download for", "dl.windows.pequeno": "Download for",
  "hero.versao": "Always the latest version, straight from GitHub",
  "hero.nota": " · updates inside the app",
  "marquee": "CREATE YOUR CARDS ✦ BUILD YOUR GAME ✦ PLAY ONLINE ✦ FREE MODE ✦ WINDOWS + ANDROID ✦ ",
  "motor.eyebrow": "The engine",
  "motor.titulo": "No ready-made game. Every game imaginable.",
  "motor.sub": "CiberVerso doesn't ship a closed card game: it is the table, the tools and the stage. You invent the game.",
  "motor.cartas.t": "Your cards, your art",
  "motor.cartas.p": "Create cards with image, video, passives and effects. In a duel they open full-screen for everyone to see.",
  "motor.personagens.t": "Characters and stats",
  "motor.personagens.p": "Build characters, classes and stats your way, with HP, shortcuts and custom commands for every creation.",
  "motor.regras.t": "Rules made by the players",
  "motor.regras.p": "Turns, decks, coin and 3D dice: the engine provides the pieces, the match rules are agreed between players.",
  "online.eyebrow": "Ciberverso Network",
  "online.titulo": "Online duels, like sitting at the same table.",
  "online.sub": "Create a room, share the 6-digit code and play. Your guest sees and interacts with the host's match in real time — with chat, voice and their cursor visible on your screen.",
  "online.i1": "Host streaming at 1080p/60 fps, with the game's audio",
  "online.i2": "Free mode: both players interact off-turn, no waiting",
  "online.i3": "Chat and voice during the match",
  "online.i4": "Host on PC, guest on phone — or the other way around",
  "online.sala": "Duel room", "online.aovivo": "LIVE",
  "online.hostsub": "streaming the match",
  "online.convidado": "Guest", "online.convidadosub": "interacting live",
  "online.codigo": "Room code",
  "rec.eyebrow": "Features", "rec.titulo": "Made to play. Built to create.",
  "rec.moeda.t": "3D coin and dice",
  "rec.moeda.p": "Heads or tails and dice rolls with physics, right on the table. Tap the coin to try it.",
  "rec.salvar.t": "Your game, your files",
  "rec.salvar.p": "Organized saves with automatic backup, Repair game and Explore files whenever you need them.",
  "rec.exportar.t": "Take your game with you",
  "rec.exportar.p": "Export and import games between PC and phone, with real progress to the end.",
  "rec.atualiza.t": "Updates inside the app",
  "rec.atualiza.p": "New versions arrive through CiberVerso itself — no hunting for installers.",
  "rec.apresentacao.t": "A presentation that respects your game",
  "rec.apresentacao.p": "Presentation video, rotating creator banners, full-screen cards and shortcuts for everything — every game takes the stage as it deserves.",
  "criadores.eyebrow": "Creators", "criadores.titulo": "Made by people who play.",
  "criadores.p": "CiberVerso is born from Bozinho and Imperador's tables and streams — and grows with every game the community creates inside it.",
  "baixar.titulo": "Enter the CiberVerso.",
  "baixar.sub": "Download the latest version for your device and start creating your game.",
  "baixar.historico": "See version history →",
  "rodape": "An engine for creating and playing card games.",
  "rodape.versoes": "Releases", "rodape.github": "GitHub",
};
const PT = {};
$$("[data-i18n]").forEach((el) => { PT[el.dataset.i18n] = el.textContent; });

function setLang(lang) {
  document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
  $$("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    el.textContent = lang === "en" ? (EN[key] ?? PT[key]) : PT[key];
  });
  $("#langToggle").textContent = lang === "en" ? "PT" : "EN";
  $("#coin").setAttribute("aria-label", lang === "en" ? "Flip the coin" : "Jogar a moeda");
  $(".scroll-hint")?.setAttribute("aria-label", lang === "en" ? "Scroll down" : "Rolar para baixo");
  try { localStorage.setItem("ciberverso-site-lang", lang); } catch {}
  applyRelease();
}
$("#langToggle").addEventListener("click", () => {
  setLang(document.documentElement.lang.startsWith("en") ? "pt" : "en");
});
let savedLang = null;
try { savedLang = localStorage.getItem("ciberverso-site-lang"); } catch {}
if (savedLang === "en" || (!savedLang && !navigator.language.toLowerCase().startsWith("pt"))) setLang("en");

/* ---------- reveals com stagger ---------- */
$$(".reveal").forEach((el, i) => el.style.setProperty("--d", `${(i % 4) * 0.09}s`));
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.14, rootMargin: "0px 0px -6% 0px" });
$$(".reveal").forEach((el) => io.observe(el));

/* ---------- tilt 3D + brilho que segue o mouse ---------- */
if (finePointer && !reduced) {
  $$(".tilt").forEach((card) => {
    card.addEventListener("pointermove", (ev) => {
      const r = card.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
      card.style.setProperty("--mx", `${x * 100}%`);
      card.style.setProperty("--my", `${y * 100}%`);
      card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 7}deg) translateY(-3px)`;
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });

  /* botões magnéticos */
  $$(".magnetic").forEach((btn) => {
    btn.addEventListener("pointermove", (ev) => {
      const r = btn.getBoundingClientRect();
      const x = ev.clientX - r.left - r.width / 2, y = ev.clientY - r.top - r.height / 2;
      btn.style.transform = `translate(${x * 0.14}px, ${y * 0.22}px)`;
    });
    btn.addEventListener("pointerleave", () => { btn.style.transform = ""; });
  });

  /* brilho do cursor + parallax do hero */
  const glow = $(".cursor-glow"), heroArt = $(".hero-art");
  addEventListener("pointermove", (ev) => {
    glow.style.left = ev.clientX + "px";
    glow.style.top = ev.clientY + "px";
    if (heroArt && scrollY < innerHeight) {
      const dx = (ev.clientX / innerWidth - 0.5), dy = (ev.clientY / innerHeight - 0.5);
      heroArt.style.transform = `translate(${dx * -16}px, ${dy * -12}px)`;
    }
  }, { passive: true });
}

/* parallax do fundo online */
const onlineBg = $(".online-bg img");
if (onlineBg && !reduced) {
  addEventListener("scroll", () => {
    const r = onlineBg.parentElement.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const progress = (innerHeight - r.top) / (innerHeight + r.height);
    onlineBg.style.transform = `translateY(${(progress - 0.5) * -70}px)`;
  }, { passive: true });
}

/* ---------- moeda interativa ---------- */
const coin = $("#coin"), coinResult = $("#coinResult");
let coinBusy = false;
coin.addEventListener("click", () => {
  if (coinBusy) return;
  coinBusy = true;
  coinResult.textContent = "";
  coin.classList.remove("show-back");
  coin.classList.add("flipping");
  const heads = Math.random() < 0.5;
  setTimeout(() => {
    coin.classList.remove("flipping");
    coin.classList.toggle("show-back", !heads);
    const en = document.documentElement.lang.startsWith("en");
    coinResult.textContent = heads ? (en ? "Heads!" : "Cara!") : (en ? "Tails!" : "Coroa!");
    coinBusy = false;
  }, reduced ? 60 : 1150);
});

loadLatestRelease();
