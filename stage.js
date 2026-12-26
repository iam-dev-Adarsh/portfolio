/* ═══════════════════════════════════════════════════════════════
   STAGE ENGINE — the site reframes itself from your real signals.
   score = algos×2 + builds×6 + repos×3
   The stage decides the hero copy, the role rotator, the model card
   and the tone of the whole page.
   ═══════════════════════════════════════════════════════════════ */
(() => {
  const $ = s => document.querySelector(s);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  const STAGES = [
    {
      min: 0,
      chip: "STAGE 1 · FOUNDATIONS",
      name: "Foundations",
      phrase: "early-career AI infrastructure engineer",
      status: "Open to remote roles",
      role: "AI infrastructure & inference engineer · early-career, remote",
      line: "I make LLMs run faster on the GPU you already own — measured, not claimed.",
      roles: ["AI infrastructure engineer","Inference engineer","First-principles learner","Rust & CUDA builder","Python developer"]
    },
    {
      min: 90,
      chip: "STAGE 2 · PRACTITIONER",
      name: "Practitioner",
      phrase: "AI infrastructure practitioner",
      status: "Practising · shipping weekly",
      role: "AI infrastructure & inference engineer · building in public",
      line: "I implement machine learning from first principles and ship documented projects — trained, measured, and honestly evaluated.",
      roles: ["AI infrastructure engineer","First-principles implementer","Deep-learning builder","Model debugger","Python developer"]
    },
    {
      min: 220,
      chip: "STAGE 3 · BUILDER",
      name: "Builder",
      phrase: "inference engineer",
      status: "Building systems · open to work",
      role: "Inference engineer · models + production practice",
      line: "I build and evaluate AI systems end to end — from the math underneath to the serving layer on top: batching, caching, speculative decoding.",
      roles: ["Inference engineer","Systems builder","Evaluation-minded engineer","Kernel tinkerer","Production AI"]
    },
    {
      min: 420,
      chip: "STAGE 4 · ENGINEER",
      name: "AI Infrastructure Engineer",
      phrase: "inference engineer",
      status: "Serving measured · open to opportunities",
      role: "AI infrastructure & inference engineer",
      line: "I build inference systems that hold up: quantized models served from a 4 GB card, speculative decoding with measured gains, and evaluations that measure what matters.",
      roles: ["Inference engineer","Serving systems builder","Speculative decoding","CUDA & Rust","First-principles thinker"]
    }
  ];

  window.__renderStage = function (d) {
    const cfg = window.CONFIG || {};
    const algos    = d.algos    || 0;
    const builds   = d.projects || 0;
    const repos    = (d.repoList || []).length;

    const score = Math.round(algos * 2 + builds * 6 + repos * 3);
    let stage = STAGES[0];
    for (const s of STAGES) if (score >= s.min) stage = s;
    const idx = STAGES.indexOf(stage);
    const next = STAGES[idx + 1];
    const pctToNext = next ? Math.min(100, Math.round((score - stage.min) / (next.min - stage.min) * 100)) : 100;

    /* ── chip + progress ── */
    const wrap = $("#stage-wrap");
    if (wrap) {
      wrap.innerHTML = `
        <div class="stage-chip"><span class="mc-dot${idx > 1 ? " alt" : ""}"></span> ${esc(stage.chip)}</div>
        <div class="stage-track">
          <div class="stage-bar"><i style="width:${pctToNext}%"></i></div>
          <span class="stage-next">${next
            ? `${pctToNext}% to ${esc(next.name)} · score ${score}`
            : `Top stage · score ${score}`}</span>
        </div>`;
    }

    /* ── copy reframe ── */
    const phrase = $("#stage-phrase");
    if (phrase) phrase.textContent = stage.phrase;
    const status = $("#cfg-stage");
    if (status) status.textContent = stage.status;
    const line = $("#stage-line");
    if (line) line.textContent = stage.line;

    /* ── role rotator follows the stage ── */
    if (cfg) cfg.rotatingRoles = stage.roles;

    /* ── model card meta ── */
    const scoreEl = $("#cfg-score");
    if (scoreEl) scoreEl.textContent = String(score);

    /* ── SEO reframe ── */
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content",
      `Adarsh Singh — ${stage.phrase}. LLM inference engineering measured on consumer GPUs: speculative decoding, CUDA graphs, ${algos} algorithms from scratch, ${builds} documented builds.`);
  };

  /* ── bootstrap: render as soon as data exists (handles script load order) ── */
  const boot = () => {
    if (window.__lastData) {
      window.__renderStage(window.__lastData);
    } else {
      /* fall back to the baked CONFIG numbers so the page is never unstyled */
      const c = window.CONFIG || {};
      window.__renderStage({
        algos: 13,
        projects: 4,
        repoList: []
      });
    }
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  /* live.js may finish after us — poll briefly */
  let tries = 0;
  const poll = setInterval(() => {
    tries++;
    if (window.__lastData) { window.__renderStage(window.__lastData); clearInterval(poll); }
    if (tries > 40) clearInterval(poll);
  }, 250);
})();
