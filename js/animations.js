/* ==========================================================================
   ORIGO — Animasi Ambient (Loader, Chisa Canvas, 3D Orbit, Muse, & Reveal)
   ========================================================================== */

// Set semua link WhatsApp umum dari SITE_CONFIG
document.querySelectorAll(".wa-link").forEach(a => {
  a.href = waUrl(SITE_CONFIG.defaultWaMsg);
  a.target = "_blank";
  a.rel = "noopener noreferrer";
});

// 1. Cinematic ORIGO Loading Curtain (00% -> 100%)
(() => {
  const loader = document.getElementById("introLoader");
  const loaderBar = document.getElementById("loaderBar");
  const loaderPct = document.getElementById("loaderPct");
  if (!loader) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    loader.classList.add("done");
    return;
  }

  const start = performance.now();
  const duration = 740;
  function stepLoader(now) {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    if (loaderBar) loaderBar.style.transform = `scaleX(${eased.toFixed(3)})`;
    if (loaderPct) loaderPct.textContent = `${String(Math.round(eased * 100)).padStart(2, "0")}%`;
    if (progress < 1) requestAnimationFrame(stepLoader);
    else setTimeout(() => loader.classList.add("done"), 150);
  }
  requestAnimationFrame(stepLoader);
})();

// 2. Ambient Chisa Canvas (Swaying Crimson Threads & Blood-Ink Droplets)
(() => {
  const canvas = document.getElementById("chisaCanvas");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ctx = canvas.getContext("2d");
  let w = 0, h = 0, t = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  const particles = Array.from({ length: window.innerWidth < 720 ? 12 : 22 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 1.5 + Math.random() * 3.1,
    vy: 0.24 + Math.random() * 0.44,
    vx: -0.16 - Math.random() * 0.2,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.018,
    sway: Math.random() * Math.PI * 2,
    alpha: 0.16 + Math.random() * 0.34,
    kind: Math.random() > 0.45 ? "drop" : "petal"
  }));

  function tick() {
    t += 0.009;
    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < 3; i++) {
      const y1 = h * (0.2 + i * 0.3) + Math.sin(t + i * 1.9) * 16;
      const y2 = h * (0.35 + i * 0.25) + Math.cos(t * 0.85 + i) * 20;
      const cx = w * 0.5;
      const cy = (y1 + y2) * 0.5 + Math.sin(t * 1.1 + i) * 20;

      ctx.beginPath();
      ctx.moveTo(-20, y1);
      ctx.quadraticCurveTo(cx, cy, w + 20, y2);
      ctx.strokeStyle = i === 1 ? "rgba(230, 30, 67, 0.14)" : "rgba(155, 15, 40, 0.11)";
      ctx.lineWidth = i === 1 ? 1.1 : 0.85;
      ctx.stroke();
    }

    for (const p of particles) {
      p.sway += 0.015; p.angle += p.spin; p.y += p.vy;
      p.x += p.vx + Math.sin(p.sway) * 0.26;
      if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
      if (p.x < -20) p.x = w + 20;

      ctx.save(); ctx.translate(p.x, p.y);
      if (p.kind === "drop") {
        ctx.beginPath();
        ctx.moveTo(0, -p.r * 2);
        ctx.bezierCurveTo(p.r * 1.1, -p.r * 0.2, p.r * 1.1, p.r * 1.2, 0, p.r * 1.2);
        ctx.bezierCurveTo(-p.r * 1.1, p.r * 1.2, -p.r * 1.1, -p.r * 0.2, 0, -p.r * 2);
        ctx.fillStyle = `rgba(230, 30, 67, ${p.alpha})`;
        ctx.fill();
      } else {
        ctx.rotate(p.angle); ctx.scale(1, 0.45 + 0.55 * Math.abs(Math.cos(p.sway)));
        ctx.beginPath();
        ctx.moveTo(0, -p.r * 1.7);
        ctx.bezierCurveTo(p.r * 1.4, -p.r * 0.7, p.r * 1.1, p.r * 1.1, 0, p.r * 1.7);
        ctx.bezierCurveTo(-p.r * 1.1, p.r * 1.1, -p.r * 1.4, -p.r * 0.7, 0, -p.r * 1.7);
        ctx.fillStyle = `rgba(247, 212, 220, ${p.alpha * 0.72})`;
        ctx.fill();
      }
      ctx.restore();
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

// 3. Real-Time 3D Orbiting Crimson Thread Around "ORIGO" on Hero Banner
(() => {
  const origoOrbit = document.getElementById("origoOrbitCanvas");
  if (!origoOrbit || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const octx = origoOrbit.getContext("2d");
  let ow = 0, oh = 0, angle = 0;

  function resizeOrbit() {
    const r = origoOrbit.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    ow = r.width || 440;
    oh = r.height || 260;
    origoOrbit.width = ow * dpr;
    origoOrbit.height = oh * dpr;
    octx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeOrbit();
  window.addEventListener("resize", resizeOrbit);

  const rings = [
    { rx: 0.44, ry: 0.21, tilt: -0.26, speed: 0.022, offset: 0, width: 2.3 },
    { rx: 0.39, ry: 0.16, tilt: 0.18, speed: -0.017, offset: Math.PI, width: 1.5 }
  ];

  function drawOrbit() {
    angle += 1;
    octx.clearRect(0, 0, ow, oh);
    const cx = ow * 0.51;
    const cy = oh * 0.5;

    for (const ring of rings) {
      const rx = ow * ring.rx;
      const ry = oh * ring.ry;
      const head = angle * ring.speed + ring.offset;
      const segs = 56;
      const arcLen = Math.PI * 1.45;

      for (let i = 0; i < segs; i++) {
        const f0 = i / segs;
        const f1 = (i + 1) / segs;
        const a0 = head - (1 - f0) * arcLen;
        const a1 = head - (1 - f1) * arcLen;
        const depth = (Math.sin((a0 + a1) * 0.5) + 1) * 0.5;

        const x0 = Math.cos(a0) * rx, y0 = Math.sin(a0) * ry;
        const x1 = Math.cos(a1) * rx, y1 = Math.sin(a1) * ry;
        const cosT = Math.cos(ring.tilt), sinT = Math.sin(ring.tilt);

        octx.beginPath();
        octx.moveTo(cx + x0 * cosT - y0 * sinT, cy + x0 * sinT + y0 * cosT);
        octx.lineTo(cx + x1 * cosT - y1 * sinT, cy + x1 * sinT + y1 * cosT);
        const alpha = f1 * (0.14 + depth * 0.82);
        octx.strokeStyle = depth > 0.52
          ? `rgba(255, 42, 81, ${alpha.toFixed(3)})`
          : `rgba(155, 15, 40, ${(alpha * 0.65).toFixed(3)})`;
        octx.lineWidth = ring.width * (0.45 + depth * 0.95) * (0.35 + f1 * 0.65);
        octx.lineCap = "round";
        octx.stroke();
      }

      const hx = Math.cos(head) * rx, hy = Math.sin(head) * ry;
      const hz = (Math.sin(head) + 1) * 0.5;
      const cosT = Math.cos(ring.tilt), sinT = Math.sin(ring.tilt);
      octx.beginPath();
      octx.arc(cx + hx * cosT - hy * sinT, cy + hx * sinT + hy * cosT, 1.8 + hz * 2.2, 0, Math.PI * 2);
      octx.fillStyle = `rgba(255, 210, 220, ${(0.35 + hz * 0.65).toFixed(2)})`;
      octx.fill();
    }
    requestAnimationFrame(drawOrbit);
  }
  requestAnimationFrame(drawOrbit);
})();

// 4. Living Crimson Threads on "Sharp. Direct. Minimal." Card
(() => {
  const museCanvas = document.getElementById("museThreadCanvas");
  if (!museCanvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const mctx = museCanvas.getContext("2d");
  let mw = 0, mh = 0, mt = 0;

  function resizeMuseCanvas() {
    const r = museCanvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    mw = r.width || 400;
    mh = r.height || 300;
    museCanvas.width = mw * dpr;
    museCanvas.height = mh * dpr;
    mctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeMuseCanvas();
  window.addEventListener("resize", resizeMuseCanvas);

  const museLines = [
    { x0: -0.05, y0: 0.16, x1: 1.05, y1: 0.72, amp: 24, freq: 1.0, phase: 0, w: 1.5, a: 0.85 },
    { x0: 1.05, y0: 0.08, x1: 0.04, y1: 1.05, amp: 28, freq: 0.85, phase: 1.6, w: 1.15, a: 0.65 },
    { x0: -0.05, y0: 0.68, x1: 1.05, y1: 0.28, amp: 20, freq: 1.25, phase: 3.1, w: 0.95, a: 0.55 },
    { x0: 0.18, y0: -0.05, x1: 0.88, y1: 1.05, amp: 22, freq: 0.95, phase: 4.5, w: 0.85, a: 0.45 }
  ];

  function drawMuseThreads() {
    mt += 0.018;
    mctx.clearRect(0, 0, mw, mh);

    for (let i = 0; i < museLines.length; i++) {
      const l = museLines[i];
      const sx = l.x0 * mw, sy = l.y0 * mh;
      const ex = l.x1 * mw, ey = l.y1 * mh;
      const cx = (sx + ex) * 0.5 + Math.cos(mt * l.freq + l.phase) * l.amp;
      const cy = (sy + ey) * 0.5 + Math.sin(mt * l.freq + l.phase) * l.amp;

      mctx.beginPath();
      mctx.moveTo(sx, sy);
      mctx.quadraticCurveTo(cx, cy, ex, ey);
      mctx.strokeStyle = `rgba(230, 30, 67, ${l.a})`;
      mctx.lineWidth = l.w;
      mctx.stroke();

      const u = (mt * 0.22 + i * 0.27) % 1;
      const inv = 1 - u;
      mctx.beginPath();
      mctx.arc(inv * inv * sx + 2 * inv * u * cx + u * u * ex, inv * inv * sy + 2 * inv * u * cy + u * u * ey, 2.2, 0, Math.PI * 2);
      mctx.fillStyle = "rgba(255, 200, 212, 0.9)";
      mctx.fill();
    }
    requestAnimationFrame(drawMuseThreads);
  }
  requestAnimationFrame(drawMuseThreads);
})();

// 5. Kinetic Hero Phrase Rotation
(() => {
  const kineticWord = document.getElementById("kineticWord");
  const phrases = SITE_CONFIG.heroPhrases;
  if (!kineticWord || !phrases.length) return;
  let pIdx = 0;

  setInterval(() => {
    kineticWord.classList.add("out");
    setTimeout(() => {
      pIdx = (pIdx + 1) % phrases.length;
      kineticWord.textContent = phrases[pIdx];
      kineticWord.classList.remove("out");
      kineticWord.classList.add("in-prep");
      requestAnimationFrame(() => requestAnimationFrame(() => kineticWord.classList.remove("in-prep")));
    }, 300);
  }, 3100);
})();

// 6. Chisa Dual-Artwork Switcher (01 / 02) & Crimson-Spine Order Flow
(() => {
  const museImg = document.getElementById("museImg");
  const museCode = document.getElementById("museCode");
  const museSub = document.getElementById("museSub");
  const museTitle = document.getElementById("museTitle");
  let activeArt = 0;

  document.querySelectorAll(".muse-dot").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.art);
      if (idx === activeArt) return;
      activeArt = idx;
      document.querySelectorAll(".muse-dot").forEach(b => b.classList.toggle("active", b === btn));

      const art = SITE_CONFIG.museArts[idx];
      if (!art) return;
      museImg.classList.add("swapping");
      setTimeout(() => {
        museImg.src = art.img;
        museCode.innerHTML = `<i class="star">✦</i> ${art.code}`;
        museSub.textContent = art.sub;
        museTitle.textContent = art.title;
        museImg.classList.remove("swapping");
      }, 150);
    });
  });

  const spineFlow = document.getElementById("spineFlow");
  if (spineFlow) {
    const steps = Array.from(spineFlow.querySelectorAll(".spine-step"));
    let stepIdx = 0;
    const setStep = idx => {
      stepIdx = idx;
      steps.forEach((s, i) => s.classList.toggle("active", i === stepIdx));
    };
    let stepTimer = setInterval(() => setStep((stepIdx + 1) % steps.length), 2800);
    spineFlow.addEventListener("click", e => {
      const step = e.target.closest(".spine-step");
      if (!step) return;
      setStep(Number(step.dataset.step));
      clearInterval(stepTimer);
      stepTimer = setInterval(() => setStep((stepIdx + 1) % steps.length), 2800);
    });
  }
})();

// 7. Scroll Reveal & Footer Year
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("in-view");
    revealObs.unobserve(entry.target);
  });
}, { threshold: 0.08 });

document.querySelectorAll(".reveal").forEach(el => revealObs.observe(el));
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
