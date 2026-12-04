// What I ship with: keeps each tool's note on screen, and makes the heading
// react only while a tool is hovered or focused.
(function () {
  var section = document.querySelector(".stack");
  var list = document.querySelector(".chips");
  if (!section || !list) return;
  var items = list.querySelectorAll("li");
  var heading = section.querySelector(".huge");
  var letters = [];

  // Wrap each heading letter so it can move on its own; spaces stay as text.
  if (heading) {
    heading.setAttribute("aria-label", heading.textContent.replace(/\s+/g, " ").trim());
    var walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      var frag = document.createDocumentFragment();
      node.textContent.split("").forEach(function (c) {
        if (/\s/.test(c)) { frag.appendChild(document.createTextNode(c)); return; }
        var span = document.createElement("span");
        span.className = "ch";
        span.setAttribute("aria-hidden", "true");
        span.style.setProperty("--i", letters.length);
        span.textContent = c;
        letters.push(span);
        frag.appendChild(span);
      });
      node.parentNode.replaceChild(frag, node);
    });
  }

  function wave() {
    letters.forEach(function (l) { l.classList.remove("wave"); });
    void heading.offsetWidth;
    letters.forEach(function (l) { l.classList.add("wave"); });
  }

  function place(li) {
    var tip = li.querySelector(".tip");
    if (!tip) return;
    tip.classList.remove("flip-l", "flip-r");
    var r = tip.getBoundingClientRect();
    var w = document.documentElement.clientWidth;
    if (r.left < 12) tip.classList.add("flip-l");
    else if (r.right > w - 12) tip.classList.add("flip-r");
  }

  function enter(li) {
    section.classList.add("is-tooling");
    place(li);
    if (letters.length) wave();
  }

  Array.prototype.forEach.call(items, function (li) {
    li.addEventListener("mouseenter", function () { enter(li); });
    li.addEventListener("focus", function () { enter(li); });
    li.addEventListener("blur", function () { section.classList.remove("is-tooling"); });
  });
  list.addEventListener("mouseleave", function () { section.classList.remove("is-tooling"); });
})();
