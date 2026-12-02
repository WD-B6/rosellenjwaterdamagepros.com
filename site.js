(function () {
  var t = document.querySelector(".navtoggle");
  var m = document.getElementById("mobmenu");
  if (!t || !m) return;
  t.addEventListener("click", function () {
    var open = t.getAttribute("aria-expanded") === "true";
    t.setAttribute("aria-expanded", open ? "false" : "true");
    if (open) { m.setAttribute("hidden", ""); } else { m.removeAttribute("hidden"); }
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 900) { t.setAttribute("aria-expanded", "false"); m.setAttribute("hidden", ""); }
  });
})();
