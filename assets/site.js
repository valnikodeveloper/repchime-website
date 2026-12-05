document.getElementById("year").textContent = new Date().getFullYear();

const headerMenus = document.querySelectorAll(".site-header details");
document.addEventListener("click", (event) => {
  for (const menu of headerMenus) {
    if (menu.open && (!menu.contains(event.target) || event.target.closest("a"))) {
      menu.open = false;
    }
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  for (const menu of headerMenus) {
    if (menu.open) {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
  }
});

window.matchMedia("(min-width: 900px)").addEventListener("change", () => {
  for (const menu of headerMenus) menu.open = false;
});

document.querySelectorAll(".video-trigger").forEach(function (link) {
  link.addEventListener("click", function (event) {
    if (window.location.protocol !== "http:" && window.location.protocol !== "https:") return;
    event.preventDefault();
    var frame = document.createElement("iframe");
    frame.src = "https://www.youtube-nocookie.com/embed/" + link.dataset.video + "?autoplay=1&rel=0&playsinline=1";
    frame.title = link.getAttribute("aria-label");
    frame.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    var stage = document.createElement("div");
    stage.className = "video-stage";
    stage.appendChild(frame);
    link.replaceWith(stage);
  }, { once: true });
});
