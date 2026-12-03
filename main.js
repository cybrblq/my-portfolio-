// Samuel Ayinla portfolio
// The page works fully without this file. Motion is layered on top only when
// GSAP has loaded and the visitor hasn't asked for reduced motion.

const root = document.documentElement;
const wantsMotion = root.classList.contains("motion");
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

// Copy email: copies the address and confirms right next to the button.
function copyEmail() {
  const btn = document.querySelector(".copy");
  const note = document.querySelector(".copy-note");
  if (!btn || !note) return;
  let t;
  btn.addEventListener("click", async () => {
    const text = btn.dataset.copy;
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; }
    catch (e) {
      const ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { ok = document.execCommand("copy"); } catch (e2) { ok = false; }
      ta.remove();
    }
    btn.textContent = ok ? "Copied" : "Copy email";
    note.textContent = ok ? `${text} is on your clipboard.` : `Couldn't copy. The address is ${text}.`;
    clearTimeout(t);
    t = setTimeout(() => { btn.textContent = "Copy email"; note.textContent = ""; }, 2600);
  });
}

// Buttons lean toward the cursor a little. Desktop only.
function magnetic() {
  if (!finePointer) return;
  document.querySelectorAll(".magnetic").forEach(el => {
    const x = gsap.quickTo(el, "x", { duration: .4, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: .4, ease: "power3" });
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect();
      x((e.clientX - r.left - r.width / 2) * .25);
      y((e.clientY - r.top - r.height / 2) * .35);
    });
    el.addEventListener("pointerleave", () => { x(0); y(0); });
  });
}

function smoothScroll() {
  if (typeof Lenis === "undefined") return;
  const lenis = new Lenis({ lerp: .1 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", e => {
      const id = a.getAttribute("href");
      const target = id === "#" ? null : document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: id === "#top" || id === "#main" ? -100 : -16 });
      if (id === "#main") target.setAttribute("tabindex", "-1"), target.focus({ preventScroll: true });
    });
  });
}

function animate() {
  gsap.registerPlugin(ScrollTrigger);

  // Hero: lines slide up out of their masks, then the rest fades in.
  const hero = gsap.timeline({ defaults: { ease: "power4.out" } });
  hero.to(".headline .line > span", { y: 0, duration: 1.1, stagger: .12 })
      .to(".hero [data-reveal]", { opacity: 1, y: 0, duration: .8, stagger: .1 }, "-=.6");

  // Everything else marked data-reveal fades up as it enters.
  gsap.utils.toArray("[data-reveal]").forEach(el => {
    if (el.closest(".hero")) return;
    gsap.to(el, {
      opacity: 1, y: 0, duration: .9, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true }
    });
  });

  // Work rows: the picture opens up, the screenshots rise into place.
  gsap.utils.toArray(".row-media").forEach(media => {
    gsap.to(media, {
      clipPath: "inset(0% 0% 0% 0% round 18px)", ease: "none",
      scrollTrigger: { trigger: media, start: "top 95%", end: "top 45%", scrub: true }
    });
    gsap.from(media.querySelectorAll("img"), {
      yPercent: 30, ease: "none", stagger: .05,
      scrollTrigger: { trigger: media, start: "top 95%", end: "top 40%", scrub: true }
    });
  });

  // Case study: the four steps light up one by one as you scroll past the flow.
  const steps = gsap.utils.toArray(".step");
  if (steps.length) {
    gsap.set(steps.slice(0, -1), { opacity: .35 });
    gsap.set(steps[steps.length - 1], { opacity: .35, scale: .97 });
    gsap.timeline({
      scrollTrigger: { trigger: ".flow", start: "top 75%", end: "bottom 55%", scrub: .5 }
    }).to(steps, { opacity: 1, scale: 1, stagger: .5, duration: .5, ease: "none" });
  }

  // The stack heading's highlight sweeps in.
  const mark = document.querySelector(".stack mark");
  if (mark) {
    gsap.fromTo(mark, { backgroundSize: "0% 100%" }, {
      backgroundSize: "100% 100%", duration: 1, ease: "power2.inOut",
      scrollTrigger: { trigger: mark, start: "top 85%", once: true }
    });
    mark.style.backgroundImage = "linear-gradient(var(--accent), var(--accent))";
    mark.style.backgroundRepeat = "no-repeat";
    mark.style.backgroundColor = "transparent";
  }

  magnetic();
  smoothScroll();
}

copyEmail();

if (wantsMotion && typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
  window.__anim = true;
  animate();
} else {
  root.classList.remove("motion");
}
