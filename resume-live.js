/* ══ resume-live.js — self-updating resume data layer ══
   Pulls from GitHub on open and patches the resume in place:
   · algorithm chips + count        ← The-first-principle folder listing (auto)
   Offline / rate-limited? The baked snapshot in the HTML stays as-is. Never blocks printing. */
(() => {
  "use strict";
  const USER = "iam-dev-Adarsh";
  const TREE = (repo) => `https://api.github.com/repos/${USER}/${repo}/git/trees/main?recursive=1`;
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const setLive = (key, val) => $$(`[data-live="${key}"]`).forEach(el => el.textContent = val);

  const titleCase = s => s.replace(/[-_]+/g, " ").replace(/\b\w/g, c => c.toUpperCase());

  /* ── repo tree helpers ── */
  const topDirs = (tree) => tree
    .filter(e => e.type === "tree" && !/\//.test(e.path) && !e.path.startsWith("."))
    .map(e => e.path);

  /* ── algorithm chips ← The-first-principle folders ── */
  function applyAlgos(dirs) {
    const skip = /readme|docs?|notebooks?|scripts?|assets|img|image|images|src|data/i;
    const names = dirs.filter(d => !skip.test(d)).map(d => d.replace(/^\d+[.\-)\s]+/, "").replace(/\s*(U?SL)$/i, "").trim());
    if (names.length < 4) return;
    setLive("algos", String(names.length));
    const box = $("#algo-chips");
    if (box) box.innerHTML = names
      .sort((a, b) => a.localeCompare(b))
      .map(n => `<span class="chip">${titleCase(n)}</span>`).join("");
  }

  /* ── run: best-effort, never blocks ── */
  const json = u => fetch(u).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });

  Promise.allSettled([
    json(TREE("The-first-principle")).then(j => applyAlgos(topDirs(j.tree || [])))
  ]).then(() => {
    const stamp = $("#live-stamp");
    if (stamp) {
      const d = new Date().toISOString().slice(0, 10);
      stamp.textContent = "AUTO-UPDATED FROM GITHUB · " + d;
    }
  });
})();
