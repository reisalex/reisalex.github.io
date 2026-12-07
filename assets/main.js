// Light/dark toggle: remembers the choice in localStorage.
(function () {
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");

  toggle.addEventListener("click", function () {
    var next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    localStorage.setItem("theme", next);
  });

  // Keep the footer year current.
  document.getElementById("year").textContent = new Date().getFullYear();
})();
