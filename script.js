// ---- Edit the GitHub links here --------------------------------------------
const REPOS = {
  aivc: "https://github.com/abhaygoudannavar/aiVC-engine",
  // The Minetest project isn't on GitHub yet. Push it, then put its URL here.
  minetest: "https://github.com/abhaygoudannavar/ai-village",
};
// ----------------------------------------------------------------------------

document.querySelectorAll("[data-repo]").forEach((a) => {
  const url = REPOS[a.dataset.repo];
  if (url) {
    a.href = url;
  } else {
    a.classList.add("is-soon");
    a.removeAttribute("target");
    a.addEventListener("click", (e) => e.preventDefault());
    a.title = "Coming soon";
  }
});

// Starfield background
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
let stars = [];
function resize() {
  canvas.width = innerWidth * devicePixelRatio;
  canvas.height = innerHeight * devicePixelRatio;
  stars = Array.from({ length: 140 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    s: Math.random() * 2 + 0.5,
    v: Math.random() * 0.4 + 0.1,
    c: ["#ff3ea5", "#2ee6ff", "#5dff7a", "#ffffff"][Math.floor(Math.random() * 4)],
  }));
}
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const st of stars) {
    st.y += st.v * devicePixelRatio;
    if (st.y > canvas.height) { st.y = 0; st.x = Math.random() * canvas.width; }
    ctx.fillStyle = st.c;
    ctx.globalAlpha = 0.6;
    ctx.fillRect(st.x, st.y, st.s * devicePixelRatio, st.s * devicePixelRatio);
  }
  requestAnimationFrame(draw);
}
addEventListener("resize", resize);
resize();
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) draw();
