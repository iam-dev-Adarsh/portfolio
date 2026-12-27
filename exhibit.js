/* ═══════════════════════════════════════════════════════════════
   THE EXHIBITION — scroll mechanics + living content
   - wheel / drag / arrow keys drive the horizontal walk
   - work cards render from CONFIG.projects + open-source work + live GitHub repos
   - socials render from CONFIG.socials
   - window.__renderExhibit(d) is called by live.js on every refresh,
     so new repos appear in the walk automatically
   ═══════════════════════════════════════════════════════════════ */
(() => {
  const ex = document.getElementById("exhibit");
  const dotsBox = document.getElementById("dots");
  const workRow = document.getElementById("work-row");
  const autoNote = document.getElementById("auto-note");
  const socialsBox = document.getElementById("socials");
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const isStack = () => window.matchMedia("(max-width:760px)").matches;

  /* ── panels + dots ── */
  const panels = [...ex.querySelectorAll(".panel")];
  panels.forEach((_, i) => {
    const d = document.createElement("i");
    d.addEventListener("click", () => go(panels[i].id));
    dotsBox.appendChild(d);
  });
  const dots = [...dotsBox.children];

  function go(id) {
    const p = document.getElementById(id);
    if (!p) return;
    if (isStack()) { p.scrollIntoView({ behavior: "smooth" }); return; }
    ex.scrollTo({ left: p.offsetLeft, behavior: "smooth" });
  }
  document.querySelectorAll("[data-go]").forEach(a => {
    a.addEventListener("click", e => { e.preventDefault(); go(a.dataset.go); });
  });

  /* ── wheel → horizontal (desktop only) ── */
  ex.addEventListener("wheel", e => {
    if (isStack()) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      ex.scrollLeft += e.deltaY;
      e.preventDefault();
    }
  }, { passive: false });

  /* ── drag to walk (desktop only) ── */
  let down = false, sx = 0, sl = 0, moved = 0;
  ex.addEventListener("pointerdown", e => {
    if (isStack() || e.pointerType === "touch") return;
    down = true; moved = 0; sx = e.clientX; sl = ex.scrollLeft;
    ex.classList.add("dragging");
  });
  window.addEventListener("pointerup", () => {
    if (down) ex.classList.remove("dragging");
    down = false;
  });
  window.addEventListener("pointermove", e => {
    if (!down) return;
    const dx = e.clientX - sx;
    moved = Math.max(moved, Math.abs(dx));
    ex.scrollLeft = sl - dx;
  });
  /* suppress link clicks after a real drag */
  ex.addEventListener("click", e => {
    if (moved > 6) { e.preventDefault(); e.stopPropagation(); moved = 0; }
  }, true);

  /* ── keyboard ── */
  window.addEventListener("keydown", e => {
    if (e.target.closest("input,textarea")) return;
    if (e.key === "ArrowRight") ex.scrollBy({ left: innerWidth * 0.85, behavior: "smooth" });
    if (e.key === "ArrowLeft")  ex.scrollBy({ left: -innerWidth * 0.85, behavior: "smooth" });
  });

  /* ── active dot ── */
  function syncDots() {
    const c = ex.scrollLeft + ex.clientWidth / 2;
    let best = 0;
    panels.forEach((p, i) => {
      const b = panels[best];
      if (Math.abs(p.offsetLeft + p.offsetWidth / 2 - c) < Math.abs(b.offsetLeft + b.offsetWidth / 2 - c)) best = i;
    });
    dots.forEach((d, i) => d.classList.toggle("on", i === best));
  }
  ex.addEventListener("scroll", syncDots, { passive: true });
  syncDots();

  /* ═══ living content ═══ */

  const POPS = [
    ["#FFD233", "#17141B"], ["#2D7FF9", "#F7F4EE"], ["#17B26A", "#F7F4EE"],
    ["#E5297F", "#F7F4EE"], ["#F26B3A", "#17141B"], ["#8B5CF6", "#F7F4EE"]
  ];
  const SHAPES = [
    '<span class="sh circle" style="width:110px;height:110px;background:rgba(23,20,27,.14);right:-28px;bottom:-28px"></span>',
    '<span class="sh pill" style="width:140px;height:28px;background:rgba(255,255,255,.28);left:-20px;top:26px;transform:rotate(-14deg)"></span>',
    '<span class="sh circle" style="width:86px;height:86px;background:rgba(255,255,255,.3);left:22px;bottom:18px"></span>',
    '<span class="sh tri" style="border-bottom-color:rgba(255,210,51,.85);right:26px;top:22px"></span>',
    '<span class="sh circle" style="width:120px;height:120px;background:rgba(23,20,27,.12);right:-30px;top:-30px"></span>',
    '<span class="sh pill" style="width:120px;height:26px;background:rgba(255,255,255,.3);right:18px;bottom:22px;transform:rotate(12deg)"></span>'
  ];

  function cardHTML(o, i) {
    const [bg, fg] = POPS[i % POPS.length];
    const [bg2] = POPS[(i + 2) % POPS.length];
    const v = i % 4;
    const letter = ((o.title || "·").trim().charAt(0) || "·").toUpperCase();
    return `
      <a class="work-card${o.mini ? " mini" : ""}${o.hidden ? " hidden-card" : ""}" href="${esc(o.link)}" target="_blank" rel="noopener">
        <div class="work-cover v${v}" style="--bg:${bg};--bg2:${bg2};--fg:${fg}">
          ${SHAPES[i % SHAPES.length]}
          ${v === 2 ? `<span class="wm" aria-hidden="true">${esc(letter)}</span>` : ""}
          <span class="badge">${esc(o.badge)}</span>
          <div class="big">${esc(o.metric)}</div>
        </div>
        <div class="work-meta">
          <h3>${esc(o.title)}</h3>
          <p>${esc(o.desc)}</p>
          <div class="row">${(o.tags || []).slice(0, 3).map(t => `<span>${esc(t)}</span>`).join("")}</div>
        </div>
      </a>`;
  }

  function curatedCards() {
    return ((window.CONFIG && CONFIG.projects) || []).map(p => ({
      title: p.title,
      desc: p.desc,
      link: p.link || "#",
      tags: p.tags || [],
      badge: p.label || "PROJECT",
      metric: p.metric || (p.tags && p.tags[0]) || "PROJECT"
    }));
  }

  /* open-source work — one short card per project, no zeros */
  function openSourceCards() {
    return ((window.CONFIG && CONFIG.openSource) || []).map(o => ({
      title: o.name,
      desc: o.desc,
      link: o.url,
      tags: o.tags || ["Open Source"],
      badge: "OPEN SOURCE",
      metric: o.metric,
      mini: true
    }));
  }

  /* non-project folders that must never become a card */
  const NOT_A_PROJECT = /^(\.|_)|^(assets?|img|images?|data|datasets?|docs?|documentation|notebooks?|scripts?|src|source|tests?|examples?|benchmarks?|config|configs|utils?|lib|bin|target|build|dist|node_modules|static|public|logs?|results?|outputs?|checks?|templates?|ci)$/i;
  const isProjectFolder = name => !!name && !NOT_A_PROJECT.test(name) && !name.startsWith(".");

  function autoCards(d) {
    const curated = new Set((window.CONFIG && CONFIG.projects || []).map(p => p.repo).filter(Boolean));
    ((window.CONFIG && CONFIG.openSource) || []).forEach(o => o.repo && curated.add(o.repo));
    const repos = (d.repoList || [])
      .filter(r => !curated.has(r.name))
      .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
      .map(r => ({
        title: r.name,
        desc: r.description || "Auto-indexed repository — documentation and results appear here as it grows.",
        link: r.html_url,
        tags: (r.topics || []).slice(0, 2).concat(r.language ? [r.language] : []),
        badge: "AUTO-INDEXED",
        metric: r.language || "NEW",
        mini: true
      }));
    /* every real project folder of the indexed repos gets an evidence card */
    const folders = (d.algoList || []).filter(a => isProjectFolder(a.raw || a.name)).map(a => ({
      title: a.name,
      desc: a.kind === "algorithm"
        ? "Derived, implemented from scratch and documented with a captured run."
        : "Trained, measured and documented — results and limits in the repo.",
      link: a.html_url,
      tags: [a.repo],
      badge: "AUTO-INDEXED · " + (a.kind === "algorithm" ? "ALGORITHM" : "BUILD"),
      metric: (a.kind || "folder").toUpperCase(),
      kind: a.kind,
      mini: true
    }));
    return repos.concat(folders);
  }

  function renderWork(d) {
    if (!workRow) return;
    const cards = curatedCards().concat(openSourceCards(), d ? autoCards(d) : []);
    /* the wall shows the posters + a peek of the evidence; the rest folds away */
    let seen = 0;
    cards.forEach(c => { if (c.mini && ++seen > 3) c.hidden = true; });
    const hiddenCount = seen > 3 ? seen - 3 : 0;
    workRow.innerHTML = cards.map(cardHTML).join("") + (hiddenCount ? `
      <button class="more-card" type="button" data-more>
        <b>+${hiddenCount}</b>
        more evidence, auto-indexed<br>from GitHub
        <span class="mc-cta">Show all ${hiddenCount} →</span>
      </button>` : "");
    workRow.classList.toggle("collapsed", hiddenCount > 0 && workRow.dataset.open !== "1");
    const more = workRow.querySelector("[data-more]");
    if (more) more.addEventListener("click", () => {
      const collapsing = !workRow.classList.contains("collapsed");
      workRow.classList.toggle("collapsed", collapsing);
      workRow.dataset.open = collapsing ? "0" : "1";
      more.querySelector(".mc-cta").textContent = collapsing ? `Show all ${hiddenCount} →` : "Show less ↑";
    });
    if (autoNote && d) {
      const folders = (d.algoList || []).filter(a => isProjectFolder(a.raw || a.name)).length;
      autoNote.textContent = `${d.repoList.length} repositories${folders ? ` + ${folders} project folders` : ""} indexed live from GitHub — new work appears in this walk automatically.`;
    }
  }
  renderWork(null);

  function renderSocials() {
    if (!socialsBox) return;
    const list = ((window.CONFIG && CONFIG.socials) || []).map(([label, url]) => ({ label, url }));
    list.push({ label: "Resume ↓", url: "resume.html" });
    socialsBox.innerHTML = list.map((s, i) =>
      `<a class="${i === 0 ? "" : "alt"}" href="${esc(s.url)}"${/^https?:/.test(s.url) ? ' target="_blank" rel="noopener"' : ""}>${esc(s.label)}</a>`
    ).join("");
  }
  renderSocials();

  /* ── 3.5 · THE LAB NOTES — the honest experiment log ── */
  const LAB = [
    ["2026-12-18","Speculative decoding on a 4 GB card","Does a CUDA-graph draft decoder pay for its extra VRAM?","Yes, slightly: mean 23.14 → 25.61 tok/s (+10.7%) for 1.94 → 2.36 GB of VRAM. Median 23.70 vs 25.55, greedy parity 20/20.","https://github.com/iam-dev-Adarsh/velox-serve"],
    ["2026-11-20","Temperature sweep on the LSTM","Does sampling temperature trade coherence for invention monotonically?","Yes: T=0.2 → meter-perfect boilerplate, T=0.8 → novel but broken words. Sweet spot ≈ 0.4–0.5.","https://github.com/iam-dev-Adarsh?tab=repositories#0.RRN_text_generator"],
    ["2026-11-17","NEAT: mutation rate vs. speciation","Do higher mutation rates help or fragment the population?","Without speciation, innovations die young. With it, fitness climbed 2,604 → 6,245 in 4 generations.","https://github.com/iam-dev-Adarsh?tab=repositories#1.Self_driving_AI_game"],
    ["2026-11-15","Feature scaling in hand-written GD","Does my from-scratch gradient descent survive unscaled features?","It diverged. Standardising inputs first was the single biggest fix — now standard in all my implementations.","https://github.com/iam-dev-Adarsh/The-first-prinicple"],
    ["2026-11-12","Honest evaluation of the CNN","Should I report CIFAR-10 accuracy as-is or tune until it looks good?","Reported 63.32% as-is, with the limitation written in the README. Trust > vanity metrics.","https://github.com/iam-dev-Adarsh?tab=repositories#3.IMG_Classifier_TFandCNN"]
  ];
  function renderLab() {
    const host = document.getElementById("exp-list");
    if (!host || host.dataset.filled) return;
    host.dataset.filled = "1";
    host.innerHTML = LAB.map(([date, hyp, q, res, link]) => `
      <article class="exp-item">
        <div class="exp-date">${esc(date)}</div>
        <div class="exp-body">
          <h3>${esc(hyp)}</h3>
          <p><b>Question.</b> ${esc(q)}</p>
          <p><b>Result.</b> ${esc(res)}</p>
          <a href="${esc(link)}" target="_blank" rel="noopener">see the run ↗</a>
        </div>
      </article>`).join("");
  }
  renderLab();


  /* phone-only swipe focus: nearest card sits larger and brighter */
  const focusWorkRow = (() => {
    const row = document.getElementById("work-row");
    if (!row) return null;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    function nearest() {
      if (!row || !row.children.length) return null;
      const mid = row.scrollLeft + row.clientWidth / 2;
      let best = null, bestDist = Infinity;
      for (const c of row.children) {
        if (c.classList.contains("more-card")) {
          // more-card is tacked at the end; keep it reachable but prefer real cards
          const cx = c.offsetLeft + c.offsetWidth / 2;
          const d = Math.abs(cx - mid);
          if (d < bestDist) { bestDist = d; best = c; }
          continue;
        }
        const card = c.querySelector?.("a.work-card") || c;
        if (card.tagName !== "A" || !card.classList.contains("work-card")) continue;
        const cx = card.offsetLeft + card.offsetWidth / 2;
        const d = Math.abs(cx - mid);
        if (d < bestDist) { bestDist = d; best = card; }
      }
      return best;
    }
    function tick() {
      const card = nearest();
      for (const c of row.children) {
        const target = c.classList.contains("more-card") ? c : (c.querySelector("a.work-card") || c);
        if (target && target.classList.contains("work-card")) {
          target.classList.toggle("in-focus", target === card);
        } else if (c.classList.contains("more-card")) {
          c.classList.toggle("in-focus", c === card);
        }
      }
    }
    function onScroll() {
      if (raf) return;
      raf = requestAnimationFrame(() => { raf = 0; tick(); });
    }
    row.addEventListener("scroll", onScroll, { passive: true });
    row.addEventListener("transitionend", onScroll, { passive: true });
    return { refresh: tick, reduce };
  })();
  function applyWorkFocus() {
    if (!focusWorkRow) return;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      const row = document.getElementById("work-row");
      if (row) for (const c of row.children) {
        const target = c.classList.contains("more-card") ? c : (c.querySelector("a.work-card") || c);
        if (target && target.classList.contains("work-card")) target.classList.remove("in-focus");
      }
      return;
    }
    focusWorkRow.refresh();
  }
  const workRowObs = new MutationObserver(() => { applyWorkFocus(); });
  const _phone = !!(window.matchMedia && window.matchMedia("(max-width:760px)").matches);
  function attachWorkFocus() {
    if (!_phone) return;
    const row = document.getElementById("work-row");
    if (!row) return;
    workRowObs.disconnect();
    workRowObs.observe(row, { childList: true, subtree: true, attributes: false });
    applyWorkFocus();
  }
  attachWorkFocus();
  window.__renderExhibit = d => { renderWork(d); attachWorkFocus(); };
  /* live.js calls this on every refresh — the walk keeps itself current */
  /* reconcile: live data may land before or after this script — catch both */
  const reconcile = () => {
    if (!window.__lastData) return false;
    renderWork(window.__lastData);
    return true;
  };
  if (!reconcile()) {
    let tries = 0;
    const iv = setInterval(() => {
      if (reconcile() || ++tries > 80) clearInterval(iv);
    }, 250);
  }
})();
