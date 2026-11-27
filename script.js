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
