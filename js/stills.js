// Stills page: shuffled slideshow (crossfade + slow zoom), thumbnail strip and gallery.
// To add a still: put still-16.jpg in images/stills/ and a smaller copy in images/stills/thumbs/, then raise COUNT.
{
const COUNT = 15;
const files = Array.from({length: COUNT}, (_, i) => `still-${String(i + 1).padStart(2, "0")}.jpg`);
const big = f => `images/stills/${f}`, small = f => `images/stills/thumbs/${f}`;
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const DUR = 6000;
const slides = document.getElementById("slides"), thumbs = document.getElementById("thumbs"), gal = document.getElementById("gal");
const now = document.getElementById("sNow"), all = document.getElementById("sAll"), bar = document.getElementById("sBar");
const playBtn = document.getElementById("sPlay");
const PAUSE = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
const PLAY = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>';

let order = [], idx = 0, timer = null, playing = !reduce, hover = false, t0 = 0, raf = 0;

function build() {
  order = shuffle(files);
  slides.innerHTML = order.map((f, i) =>
    `<figure class="slide${i === 0 ? " on" : ""}" aria-hidden="${i !== 0}"><img src="${i < 2 ? big(f) : ""}" data-src="${big(f)}" alt="Still ${i + 1} of ${order.length}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}></figure>`).join("");
  thumbs.innerHTML = order.map((f, i) =>
    `<button class="th${i === 0 ? " on" : ""}" type="button" role="tab" aria-selected="${i === 0}" aria-label="Show still ${i + 1}" data-i="${i}"><img src="${small(f)}" alt="" loading="lazy"></button>`).join("");
  gal.innerHTML = order.map((f, i) =>
    `<button class="gi" type="button" data-i="${i}" aria-label="Open still ${i + 1} in the slideshow"><img src="${small(f)}" alt="" loading="lazy"></button>`).join("");
  all.textContent = order.length;
  idx = 0; go(0, true);
}

function load(i) { const im = slides.children[i]?.querySelector("img"); if (im && !im.getAttribute("src")) im.src = im.dataset.src; }

function go(i, first) {
  const n = order.length; i = (i + n) % n;
  const s = slides.children, t = thumbs.children;
  if (!first) { s[idx].classList.remove("on"); s[idx].setAttribute("aria-hidden", "true"); t[idx].classList.remove("on"); t[idx].setAttribute("aria-selected", "false"); }
  idx = i; load(i); load((i + 1) % n);
  s[i].classList.add("on"); s[i].setAttribute("aria-hidden", "false");
  // restart the slow zoom on the new slide
  const im = s[i].querySelector("img"); im.style.animation = "none"; void im.offsetWidth; im.style.animation = "";
  t[i].classList.add("on"); t[i].setAttribute("aria-selected", "true");
  // scroll only the strip sideways, never the page
  thumbs.scrollTo({left: t[i].offsetLeft - (thumbs.clientWidth - t[i].clientWidth) / 2, behavior: first || reduce ? "auto" : "smooth"});
  now.textContent = i + 1;
  restart();
}

function restart() {
  clearTimeout(timer); cancelAnimationFrame(raf); bar.style.width = "0%";
  if (!playing || hover || document.hidden) return;
  t0 = performance.now();
  const tick = t => { bar.style.width = Math.min(100, (t - t0) / DUR * 100) + "%"; if (t - t0 < DUR) raf = requestAnimationFrame(tick); };
  raf = requestAnimationFrame(tick);
  timer = setTimeout(() => go(idx + 1), DUR);
}

function setPlay(p) {
  playing = p; playBtn.innerHTML = p ? PAUSE : PLAY;
  playBtn.setAttribute("aria-label", p ? "Pause slideshow" : "Play slideshow"); playBtn.setAttribute("aria-pressed", String(!p));
  restart();
}

document.getElementById("sPrev").addEventListener("click", () => go(idx - 1));
document.getElementById("sNext").addEventListener("click", () => go(idx + 1));
playBtn.addEventListener("click", () => setPlay(!playing));
document.getElementById("shuffle").addEventListener("click", build);
thumbs.addEventListener("click", e => { const b = e.target.closest(".th"); if (b) go(+b.dataset.i); });
gal.addEventListener("click", e => {
  const b = e.target.closest(".gi"); if (!b) return;
  go(+b.dataset.i);
  document.querySelector(".show").scrollIntoView({behavior: reduce ? "auto" : "smooth", block: "center"});
});
const show = document.querySelector(".show");
show.addEventListener("mouseenter", () => { hover = true; restart(); });
show.addEventListener("mouseleave", () => { hover = false; restart(); });
document.addEventListener("keydown", e => {
  if (e.target.closest("input,textarea,select") || document.querySelector("dialog[open]")) return;
  if (e.key === "ArrowLeft") go(idx - 1); else if (e.key === "ArrowRight") go(idx + 1);
});
document.addEventListener("visibilitychange", restart);
// swipe on phones
let sx = null;
show.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, {passive: true});
show.addEventListener("touchend", e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1)); sx = null; });

setPlay(playing);
build();
}
