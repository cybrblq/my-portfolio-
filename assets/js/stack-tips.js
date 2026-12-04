// Keeps each tool's detail bubble inside the screen.
(function () {
  var items = document.querySelectorAll(".chips li");
  function place(li) {
    var tip = li.querySelector(".tip");
    if (!tip) return;
    tip.classList.remove("flip");
    if (tip.getBoundingClientRect().right > document.documentElement.clientWidth - 12) tip.classList.add("flip");
  }
  Array.prototype.forEach.call(items, function (li) {
    li.addEventListener("mouseenter", function () { place(li); });
    li.addEventListener("focus", function () { place(li); });
  });
})();
