// Ship Notes clips: hover (or tap on touch screens) plays with sound when the
// browser allows it, otherwise muted. Leaving stops both. The sound button
// mutes or unmutes, and a mute choice sticks until it's turned back on.
// Scrolling mutes.
(function () {
  var clips = Array.prototype.slice.call(document.querySelectorAll(".clip"));
  if (!clips.length) return;
  var canHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var userMuted = false;
  var soundFromY = null;

  function vid(clip) { return clip.querySelector("video"); }

  function setSound(clip, on) {
    vid(clip).muted = !on;
    clip.querySelector(".clip-sound").setAttribute("aria-pressed", on ? "true" : "false");
    if (on) soundFromY = window.scrollY;
  }

  // Browsers only allow sound after the visitor has clicked, tapped or typed on the page.
  function soundAllowed() {
    var ua = navigator.userActivation;
    return ua ? ua.hasBeenActive : true;
  }

  function play(clip) {
    clips.forEach(function (other) { if (other !== clip) stop(other); });
    clip._want = true;
    clip.classList.add("is-playing");
    var video = vid(clip);
    var withSound = !userMuted && soundAllowed();
    setSound(clip, withSound);
    var p = video.play();
    if (p && p.catch) p.catch(function () {
      if (!clip._want || video.muted) return;
      // Sound was blocked: play muted instead and leave the button for them to click.
      setSound(clip, false);
      var q = video.play();
      if (q && q.catch) q.catch(function () {});
    });
  }

  function stop(clip) {
    clip._want = false;
    vid(clip).pause();
    setSound(clip, false);
    clip.classList.remove("is-playing");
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
      userMuted = !turnOn;
      if (vid(clip).paused) play(clip);
      setSound(clip, turnOn);
    });
  });

  window.addEventListener("scroll", function () {
    if (soundFromY === null || Math.abs(window.scrollY - soundFromY) < 40) return;
    soundFromY = null;
    clips.forEach(function (clip) { setSound(clip, false); });
  }, { passive: true });
})();
