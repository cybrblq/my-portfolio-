// Ship Notes clips: play muted while on screen, tap for sound.
(function () {
  var clips = Array.prototype.slice.call(document.querySelectorAll(".clip"));
  if (!clips.length) return;
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still) clips.forEach(function (clip) {
    clip.querySelector(".clip-sound span").textContent = "Play";
  });

  function setSound(clip, on) {
    var video = clip.querySelector("video");
    var btn = clip.querySelector(".clip-sound");
    video.muted = !on;
    btn.setAttribute("aria-pressed", on ? "true" : "false");
  }

  clips.forEach(function (clip) {
    var video = clip.querySelector("video");
    var btn = clip.querySelector(".clip-sound");
    btn.addEventListener("click", function () {
      var turnOn = video.muted || video.paused;
      clips.forEach(function (other) {
        if (other !== clip) {
          setSound(other, false);
          if (still) other.querySelector("video").pause();
        }
      });
      setSound(clip, turnOn);
      if (turnOn) {
        video.currentTime = 0;
        var p = video.play();
        if (p && p.catch) p.catch(function () {});
      } else if (still) {
        video.pause();
      }
    });
  });

  if (still || !("IntersectionObserver" in window)) return;

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var clip = entry.target;
      var video = clip.querySelector("video");
      if (entry.isIntersecting) {
        var p = video.play();
        if (p && p.catch) p.catch(function () {});
      } else {
        video.pause();
        setSound(clip, false);
      }
    });
  }, { threshold: 0.5 });

  clips.forEach(function (clip) { io.observe(clip); });
})();
