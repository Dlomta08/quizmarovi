// Christmas and New Year decorations, on from 1 December to 14 January (Georgian Christmas is 7 January,
// the Old New Year 14 January) and gone by themselves the rest of the year. Looks: theme.css "Festive season".
// - a string of lights hanging under the top bar (every page);
// - light snow falling on the paper, under the cards and text (not on quiz pages: solving stays calm);
// - a Santa hat on the site logo (logos that are not a back link).
// ?festive=1 shows them out of season (to test), ?festive=0 hides them. With "reduce motion" nothing moves.
(function () {
  "use strict";

  const param = new URLSearchParams(location.search).get("festive");
  const today = new Date();
  const m = today.getMonth() + 1, d = today.getDate();
  const inSeason = m === 12 || (m === 1 && d <= 14);
  if (param === "0" || (!inSeason && param !== "1")) return;

  const root = document.documentElement;
  root.classList.add("festive");

  const page = window.QUIZ_PAGE ? (window.QUIZ_PAGE.number ? "quiz" : "class-quizzes")
    : location.pathname.replace(/\/+$/, "").split("/").pop().replace(/\.html$/, "") || "index";
  const calm = page === "quiz" || page === "random-quiz";
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SVG = "http://www.w3.org/2000/svg";

  // ---- the string of lights: glass bulbs on a twisted green wire, one sagging span per bulb ----
  // Each bulb: a ridged socket, a pear-shaped glass (its colour, then one shared shine on top) and a soft
  // halo behind it that slowly breathes (theme.css .fx-halo). Bulbs hang a little crooked, like real ones.
  const COLORS = ["red", "gold", "green", "blue", "gold"];
  const TILT = [-8, 6, -3, 9, -6, 4, -9, 2];
  const STEP = 58;                       // px between bulbs
  const H = 36;                          // height of the drawing
  const DEFS =
    `<defs>` +
    `<radialGradient id="fx-glass" cx="32%" cy="30%" r="80%">` +
    `<stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".28" stop-color="#fff" stop-opacity=".12"/>` +
    `<stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".32"/>` +
    `</radialGradient>` +
    `<linearGradient id="fx-socket" x1="0" x2="1">` +
    `<stop offset="0" class="fx-socket-a"/><stop offset=".45" class="fx-socket-b"/><stop offset="1" class="fx-socket-a"/>` +
    `</linearGradient>` +
    `<filter id="fx-soft" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="3.2"/></filter>` +
    `</defs>`;
  const GLASS = "M-3.1 6 C-6.4 8.6 -6.2 14.2 -2.2 19.6 C-1.2 21 1.2 21 2.2 19.6 C6.2 14.2 6.4 8.6 3.1 6 Z";
  function drawGarland(svg, width) {
    const n = Math.max(2, Math.ceil(width / STEP));
    let wire = "M0 2";
    let bulbs = "";
    for (let i = 0; i < n; i++) {
      const x0 = i * STEP, x1 = x0 + STEP, mid = x0 + STEP / 2;
      // a cubic span: its lowest point (y ≈ 10) is in the middle, where the bulb is clipped on
      wire += ` C${x0 + STEP * 0.28} 13.5 ${x1 - STEP * 0.28} 13.5 ${x1} 2`;
      const delay = (-((i * 1.37) % 5)).toFixed(2);
      bulbs +=
        `<g class="fx-bulb fx-${COLORS[i % COLORS.length]}" transform="translate(${mid} 9.6) rotate(${TILT[i % TILT.length]})">` +
        `<ellipse class="fx-halo" cx="0" cy="13" rx="8" ry="10" filter="url(#fx-soft)" style="animation-delay:${delay}s"/>` +
        `<path class="fx-glass" d="${GLASS}"/><path d="${GLASS}" fill="url(#fx-glass)"/>` +
        `<path class="fx-glint" d="M-2.6 9.2 C-3.4 11 -3.2 13 -2.2 14.6"/>` +
        `<rect class="fx-socket" x="-2.9" y="0" width="5.8" height="6.6" rx="1.2"/>` +
        `<path class="fx-ridge" d="M-2.9 2.3 H2.9 M-2.9 4.4 H2.9"/>` +
        `</g>`;
    }
    svg.setAttribute("viewBox", `0 0 ${n * STEP} ${H}`);   // drawn at 1:1; the part past the bar's edge is cut off
    svg.innerHTML = `${DEFS}<path class="fx-wire" d="${wire}"/><path class="fx-wire-twist" d="${wire}"/>${bulbs}`;
  }
  function garland() {
    const bar = document.querySelector(".main-nav");
    if (!bar || bar.querySelector(".fx-garland")) return;
    const svg = document.createElementNS(SVG, "svg");
    svg.setAttribute("class", "fx-garland");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    svg.setAttribute("preserveAspectRatio", "xMinYMin slice");
    bar.appendChild(svg);
    let drawn = 0;
    const fit = () => {                                  // redraw only when the number of bulbs changes
      const n = Math.max(2, Math.ceil(bar.offsetWidth / STEP));
      if (n !== drawn) { drawn = n; drawGarland(svg, bar.offsetWidth); }
    };
    fit();
    if (window.ResizeObserver) new ResizeObserver(fit).observe(bar);
    else window.addEventListener("resize", fit);
    if (calm) underQuizStrip(svg, bar);
  }
  // Quiz pages: below 1280px quiz.js pins its progress strip (.qnav) under the top bar, so the lights
  // hang from the strip's bottom line instead, never over its number circles.
  function underQuizStrip(svg, bar) {
    let strip = null;
    const place = () => {
      if (!strip && (strip = document.querySelector(".qnav")) && window.ResizeObserver) {
        new ResizeObserver(place).observe(strip);
      }
      const asStrip = strip && strip.offsetHeight && strip.offsetWidth >= bar.offsetWidth - 2;
      svg.style.top = asStrip ? `calc(100% - 2px + ${strip.offsetHeight}px)` : "";
    };
    new MutationObserver(place).observe(document.body, { attributes: true, attributeFilter: ["class"], childList: true });
    window.addEventListener("resize", place);
    place();
  }

  // ---- snow: a few flakes on the paper, each with its own size, speed and drift ----
  function snow() {
    if (calm || still) return;
    const layer = document.createElement("div");
    layer.className = "fx-snow";
    layer.setAttribute("aria-hidden", "true");
    const count = innerWidth < 700 ? 12 : 26;
    for (let i = 0; i < count; i++) {
      const f = document.createElement("i");
      const size = 4 + Math.random() * 6;                 // px
      const fall = 11 + Math.random() * 13;               // s from top to bottom
      f.style.cssText =
        `left:${(Math.random() * 100).toFixed(1)}%;width:${size.toFixed(1)}px;height:${size.toFixed(1)}px;` +
        `opacity:${(0.45 + Math.random() * 0.5).toFixed(2)};` +
        `--fx-drift:${(Math.random() * 60 - 30).toFixed(0)}px;` +
        `animation-duration:${fall.toFixed(1)}s,${(3 + Math.random() * 3).toFixed(1)}s;` +
        `animation-delay:${(-Math.random() * fall).toFixed(1)}s,${(-Math.random() * 4).toFixed(1)}s`;
      layer.appendChild(f);
    }
    document.body.appendChild(layer);
  }

  // ---- a Santa hat on the site logo (not on "უკან დაბრუნება" back links) ----
  function hat() {
    const logo = document.querySelector(".main-nav .logo");
    const span = logo && logo.querySelector("span");
    if (!span || logo.querySelector(".fa-arrow-left") || logo.querySelector(".fx-hat")) return;
    span.insertAdjacentHTML("afterbegin",
      `<svg class="fx-hat" viewBox="0 0 40 34" aria-hidden="true" focusable="false">` +
      `<path class="fx-hat-red" d="M6 25 C8 14 16 5 27 6 C32 7 35 12 35 18 C32 14 27 12 24 14 C28 18 30 22 31 25 Z"/>` +
      `<rect class="fx-hat-fur" x="3" y="23" width="31" height="7" rx="3.5"/>` +
      `<circle class="fx-hat-fur" cx="35" cy="19" r="4"/></svg>`);
  }

  function build() { garland(); hat(); snow(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
