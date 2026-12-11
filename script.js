// ---- Edit the GitHub links here --------------------------------------------
const REPOS = {
  aivc: "https://github.com/abhaygoudannavar/aiVC-engine",
  minetest: "https://github.com/abhaygoudannavar/AI-Minecraft",
};

// ---- Living Pixels AI server: free keys and the game downloads come from here ----
const AI_SERVER = "https://65-20-76-10.sslip.io";

// ---- Demo videos: paste a link to show it (leave "" for the placeholder) ----
// Works with YouTube, Vimeo, Google Drive share links, or a direct .mp4/.webm file.
// Videos have no sound and loop forever. POSTERS is the still shown while a file loads.
const VIDEOS = {
  aivc: "media/demo-aivc.mp4",
  minetest: "media/demo-aiminecraft.mp4",
};
const POSTERS = {
  aivc: "media/demo-aivc.jpg",
  minetest: "media/demo-aiminecraft.jpg",
};
// ----------------------------------------------------------------------------

document.documentElement.classList.add("js");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- Download buttons ----------
document.querySelectorAll("[data-download]").forEach((a) => {
  a.href = AI_SERVER + "/downloads/" + a.dataset.download;
});

// ---------- Free key ----------
(() => {
  const getBtn = document.getElementById("get-key");
  if (!getBtn) return;
  const out = document.getElementById("key-out");
  const value = document.getElementById("key-value");
  const copyBtn = document.getElementById("copy-key");
  const msg = document.getElementById("key-msg");
  const STORE = "lp-free-key";

  const show = (key, note) => {
    value.textContent = key;
    out.hidden = false;
    getBtn.hidden = true;
    msg.textContent = note;
  };
  const saved = localStorage.getItem(STORE);
  if (saved) show(saved, "Your key from earlier. Paste it into the game when it asks.");

  getBtn.addEventListener("click", async () => {
    getBtn.disabled = true;
    msg.textContent = "Making your key…";
    try {
      const res = await fetch(AI_SERVER + "/v1/keys/free", { method: "POST" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.key) throw new Error(data.error || "The server didn't answer. Please try again.");
      localStorage.setItem(STORE, data.key);
      show(data.key, "Done! Copy it now: it's shown only once (this browser remembers it for you).");
    } catch (err) {
      msg.textContent = err.message === "Failed to fetch"
        ? "Couldn't reach the server. Check your internet and try again." : err.message;
      getBtn.disabled = false;
    }
  });

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(value.textContent);
      copyBtn.textContent = "Copied!";
    } catch {
      getSelection().selectAllChildren(value);
      copyBtn.textContent = "Press Ctrl+C";
    }
    setTimeout(() => (copyBtn.textContent = "Copy"), 1800);
  });
})();

// ---------- GitHub links ----------
document.querySelectorAll("[data-repo]").forEach((a) => {
  const url = REPOS[a.dataset.repo];
  if (url) {
    a.href = url + (a.dataset.hash || "");
  } else {
    a.classList.add("is-soon");
    a.removeAttribute("target");
    a.addEventListener("click", (e) => e.preventDefault());
    a.title = "Coming soon";
  }
});

// ---------- Pixel-art sprites (original designs, drawn as SVG) ----------
const PALETTE = {
  G: "#5bb043", g: "#3f8a2e", D: "#8a5a33", d: "#6b4426",
  S: "#9aa3ad", s: "#5d646c", B: "#8a5a33", b: "#5a3a20",
  M: "#d4d4d4", m: "#8b8b8b", K: "#2c180f",
  L: "#2f8f4e", T: "#7a4e2c",
  C: "#2c180f", W: "#f5f3ee", O: "#fe3d06",
  H: "#4a2f1d", P: "#e0a878", p: "#c4865a", E: "#ffffff", e: "#3b6fd1", h: "#7a3f2a",
  I: "#e3e7eb", i: "#b8c0c8", j: "#7d8790",
  A: "#fe3d06",
};
const SPRITES = {
  logo: ["AKA", "KAK", "AKA"],
  grass: [
    "GGGgGGGGgGGG", "GgGGGGgGGGgG", "GGGGgGGGGGGG", "gDGGDDGgDGGD",
    "DDdDDDDDDdDD", "DDDDDdDDDDDD", "DdDDDDDDdDDD", "DDDDdDDDDDDd",
    "DDdDDDDDDDDD", "DDDDDDdDDdDD", "DdDDDDDDDDDD", "DDDDdDDDDDdD",
  ],
  pickaxe: [
    "....SSSS....", "..SSssssSS..", ".Ss..BB..sS.", "Ss...BB...sS",
    "S....BB....S", ".....BB.....", ".....BB.....", ".....BB.....",
    ".....BB.....", ".....BB.....", ".....bb.....", "............",
  ],
  mic: [
    "....MMMM....", "...MmMmMM...", "...MMMMMM...", "...MmMmMM...",
    "...MMMMMM...", "....MMMM....", "..m......m..", "...m....m...",
    "....mmmm....", ".....mm.....", "....mmmm....", "...mmmmmm...",
  ],
  palm: [
    "..LLL..LLL..", ".L...LL...L.", "L...LLLL...L", "...L.TT.L...",
    "..L..TT..L..", ".....TT.....", "......TT....", "......TT....",
    ".....TT.....", ".....TT.....", "....TTTT....", "...TTTTTT...",
  ],
  cassette: [
    "............", "CCCCCCCCCCCC", "CWWWWWWWWWWC", "CWOOOOOOOOWC",
    "CWWWWWWWWWWC", "CWCCWWWWCCWC", "CWCCWWWWCCWC", "CWWWWWWWWWWC",
    "CCCCCCCCCCCC", "C..CCCCCC..C", "CCCCCCCCCCCC", "............",
  ],
  head: [
    "HHHHHHHHHHHH", "HHHHHHHHHHHH", "HPPPPPPPPPPH", "PPPPPPPPPPPP",
    "PEePPPPPPeEP", "PPPPPpPPPPPP", "PPPPpppPPPPP", "PPPPPPPPPPPP",
    "PPPhhhhhhPPP", "PPPPPPPPPPPP", "pPPPPPPPPPPp", "pppppppppppp",
  ],
  bubble: [
    "............", ".KKKKKKKKKK.", "KWWWWWWWWWWK", "KWWWWWWWWWWK",
    "KWOOWOOWOOWK", "KWWWWWWWWWWK", "KWWWWWWWWWWK", ".KKKWKKKKKK.",
    "...KWK......", "...KK.......", "............", "............",
  ],
  ingot: [
    "............", "............", "............", "............",
    "...IIIIII...", "..IiiiiiiI..", ".IiiiiiiiiI.", "IjjjjjjjjjjI",
    "IIIIIIIIIIII", "............", "............", "............",
  ],
};
function spriteSVG(name) {
  const rows = SPRITES[name];
  const w = rows[0].length, h = rows.length;
  let rects = "";
  rows.forEach((row, y) => {
    // merge horizontal runs of the same colour into one rect
    for (let x = 0; x < w; ) {
      const ch = row[x];
      let run = 1;
      while (row[x + run] === ch) run++;
      if (PALETTE[ch]) rects += `<rect x="${x}" y="${y}" width="${run}" height="1" fill="${PALETTE[ch]}"/>`;
      x += run;
    }
  });
  return `<svg viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
}
document.querySelectorAll("[data-sprite]").forEach((el) => { el.innerHTML = spriteSVG(el.dataset.sprite); });

// ---------- Animated sticker logos (media/*.webp, still .png for reduced motion) ----------
const LOGOS = {
  aivc: { file: "media/sticker-aivc", w: 360, h: 300 },
  minecraft: { file: "media/sticker-ai-minecraft", w: 360, h: 346 },
};
document.querySelectorAll("[data-logo]").forEach((el) => {
  const l = LOGOS[el.dataset.logo];
  const alt = el.dataset.alt || "";
  if (!alt) el.setAttribute("aria-hidden", "true");
  el.innerHTML = `<picture>
    <source srcset="${l.file}.png" media="(prefers-reduced-motion: reduce)">
    <img src="${l.file}.webp" width="${l.w}" height="${l.h}" alt="${alt}" ${"eager" in el.dataset ? "" : 'loading="lazy"'} decoding="async">
  </picture>`;
});

// ---------- Hero strip tiles ----------
const TILES = [
  { s: "grass",    bg: "#cfe6b8",                                   cap: ["minetest", "01"], foot: "grass block" },
  { s: "palm",     bg: "linear-gradient(180deg,#ffb36b,#ff6aa2)",    cap: ["vice city", "1986"], foot: "ocean drive" },
  { s: "mic",      bg: "#2c180f", fg: "#f5f3ee",                    cap: ["hold T", "rec"], foot: "speak" },
  { s: "pickaxe",  bg: "#e4e1d8",                                   cap: ["cody", "lvl 2"], foot: "stone pickaxe" },
  { s: "bubble",   bg: "#fe3d06", fg: "#ffffff",                    cap: ["npc", "reply"], foot: "talks back" },
  { s: "head",     bg: "#d7e6ef",                                   cap: ["villager", "farmer"], foot: "Old Tom" },
  { s: "cassette", bg: "#c7c6ff",                                   cap: ["edge-tts", "a-side"], foot: "neural voice" },
  { s: "ingot",    bg: "#f2f0eb",                                   cap: ["aria", "goal"], foot: "steel tools" },
];
const strip = document.getElementById("strip");
strip.innerHTML = TILES.map((t) => `
  <div class="tile" style="--tile-bg:${t.bg};${t.fg ? `--tile-fg:${t.fg}` : ""}">
    <div class="cap mono"><span>[ ${t.cap[0]} ]</span><span>${t.cap[1]}</span></div>
    ${spriteSVG(t.s)}
    <div class="foot">${t.foot}</div>
  </div>`).join("");

// ---------- Seamless marquees: duplicate each track once ----------
document.querySelectorAll(".marquee-track").forEach((track) => {
  [...track.children].forEach((child) => {
    const copy = child.cloneNode(true);
    copy.setAttribute("aria-hidden", "true");
    track.appendChild(copy);
  });
});

// ---------- Copy buttons on code blocks ----------
document.querySelectorAll("pre").forEach((pre) => {
  const btn = document.createElement("button");
  btn.className = "copy";
  btn.type = "button";
  btn.textContent = "copy";
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(pre.querySelector("code").innerText);
      btn.textContent = "copied!";
    } catch {
      btn.textContent = "select & copy";
    }
    setTimeout(() => (btn.textContent = "copy"), 1600);
  });
  pre.appendChild(btn);
});

// ---------- Demo videos ----------
function videoEmbed(url, title, poster) {
  let m;
  if ((m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([\w-]{11})/))) {
    const id = m[1];
    return iframe(`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&playsinline=1&rel=0&modestbranding=1`, title);
  }
  if ((m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/))) {
    return iframe(`https://player.vimeo.com/video/${m[1]}?background=1&autoplay=1&loop=1&muted=1`, title);
  }
  if ((m = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/))) {
    return iframe(`https://drive.google.com/file/d/${m[1]}/preview`, title);
  }
  const v = document.createElement("video");
  v.src = url;
  if (poster) v.poster = poster;
  v.muted = true;
  v.defaultMuted = true;
  v.setAttribute("muted", "");
  v.autoplay = !reduceMotion;
  v.loop = true;
  v.playsInline = true;
  v.preload = "metadata";
  v.setAttribute("aria-label", title);
  if (reduceMotion) v.controls = true;
  return v;
}
function iframe(src, title) {
  const f = document.createElement("iframe");
  f.src = src;
  f.title = title;
  f.loading = "lazy";
  f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  f.allowFullscreen = true;
  return f;
}
document.querySelectorAll("[data-video]").forEach((slot) => {
  const url = (VIDEOS[slot.dataset.video] || "").trim();
  if (!url) return; // keep the placeholder
  const title = slot.closest(".game").querySelector("h2").textContent.trim() + " demo";
  slot.replaceChildren(videoEmbed(url, title, POSTERS[slot.dataset.video]));
});

// ---------- Pinned horizontal gallery ----------
const gallery = document.querySelector(".gallery");
const track = gallery.querySelector(".gallery-track");
const panels = [...gallery.querySelectorAll(".game")];
const sticky = gallery.querySelector(".gallery-sticky");
let pinned = false;
let stickyTop = 0;
let distance = 0;
const navH = () => document.querySelector(".nav").offsetHeight;

function layoutGallery() {
  pinned = innerWidth >= 900 && innerHeight >= 620;
  gallery.classList.toggle("is-stacked", !pinned);
  if (pinned) {
    // Pin only as tall as the cards (not the whole screen), centred below the nav,
    // so no empty band is left above or below the games.
    const room = innerHeight - navH();
    const h = Math.min(room, Math.max(...[...track.children].map((el) => el.offsetHeight)) + 48);
    stickyTop = navH() + Math.max(0, (room - h) / 2);
    sticky.style.height = `${h}px`;
    sticky.style.top = `${stickyTop}px`;
    distance = Math.max(0, track.scrollWidth - innerWidth);
    gallery.style.height = `${h + distance}px`;
  } else {
    gallery.style.height = "";
    sticky.style.height = "";
    sticky.style.top = "";
    track.style.transform = "";
  }
  onScroll();
}

function onScroll() {
  if (pinned) {
    const top = gallery.getBoundingClientRect().top;
    const p = distance > 0 ? Math.min(1, Math.max(0, (stickyTop - top) / distance)) : 0;
    track.style.transform = `translate3d(${-p * distance}px,0,0)`;
  }
  // The panel closest to the centre of the screen is "on": full colour, video playing.
  const cx = innerWidth / 2, cy = innerHeight / 2;
  let best = null, bestDist = Infinity;
  panels.forEach((panel) => {
    const r = panel.getBoundingClientRect();
    const visible = r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight;
    const d = pinned ? Math.abs(r.left + r.width / 2 - cx) : Math.abs(r.top + r.height / 2 - cy);
    if (visible && d < bestDist) { best = panel; bestDist = d; }
  });
  panels.forEach((panel) => {
    const on = panel === best && bestDist < (pinned ? innerWidth * 0.35 : innerHeight * 0.6);
    if (panel.classList.contains("on") === on) return;
    panel.classList.toggle("on", on);
    const video = panel.querySelector("video");
    if (video && !reduceMotion) on ? video.play().catch(() => {}) : video.pause();
  });
}

let ticking = false;
addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { onScroll(); ticking = false; });
}, { passive: true });
addEventListener("resize", layoutGallery);
addEventListener("load", layoutGallery);
layoutGallery();

// ---------- Column wipe-in on scroll ----------
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });
// Watch each block's parent: a block hidden by clip-path never counts as visible itself.
new Set([...document.querySelectorAll(".reveal")].map((el) => el.parentElement)).forEach((el) => io.observe(el));
