// Ship Notes clips: play on hover (tap on touch screens), sound icon toggles audio,
// and sound mutes itself once the page is scrolled.
(function () {
  var clips = Array.prototype.slice.call(document.querySelectorAll(".clip"));
  if (!clips.length) return;
  var canHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var soundFromY = null;

  if (!canHover) clips.forEach(function (clip) {
    clip.querySelector(".clip-hint-text").textContent = "Tap to play";
  });

  function vid(clip) { return clip.querySelector("video"); }

  function play(clip) {
    clips.forEach(function (other) { if (other !== clip) stop(other); });
    var p = vid(clip).play();
    if (p && p.catch) p.catch(function () {});
    clip.classList.add("is-playing");
  }

  function stop(clip) {
    vid(clip).pause();
    setSound(clip, false);
    clip.classList.remove("is-playing");
  }

  function setSound(clip, on) {
    vid(clip).muted = !on;
    clip.querySelector(".clip-sound").setAttribute("aria-pressed", on ? "true" : "false");
    if (on) soundFromY = window.scrollY;
  }

  clips.forEach(function (clip) {
    var frame = clip.querySelector(".clip-frame");
    var btn = clip.querySelector(".clip-sound");

    if (canHover) {
      frame.addEventListener("mouseenter", function () { play(clip); });
      frame.addEventListener("mouseleave", function () { stop(clip); });
    }

    frame.addEventListener("click", function (e) {
      if (e.target.closest(".clip-sound")) return;
      if (vid(clip).paused) play(clip); else if (!canHover) stop(clip);
    });

    btn.addEventListener("click", function () {
      var turnOn = vid(clip).muted;
      if (turnOn && vid(clip).paused) play(clip);
      setSound(clip, turnOn);
    });
  });

  window.addEventListener("scroll", function () {
    if (soundFromY === null || Math.abs(window.scrollY - soundFromY) < 40) return;
    soundFromY = null;
    clips.forEach(function (clip) { setSound(clip, false); });
  }, { passive: true });
})();
