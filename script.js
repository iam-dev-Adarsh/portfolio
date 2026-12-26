/* ═══════════════════════════════════════════════════════════════
   ADARSH SINGH — PORTFOLIO CONFIG
   Edit this block. Everything else renders from it.
   Every card here has a receipt: a link and a measured number.
   ═══════════════════════════════════════════════════════════════ */
const CONFIG = {
  name: "Adarsh Singh",
  role: "AI infrastructure & inference engineer · early-career, remote",
  location: "Remote-first · India",
  email: "iamvoid03@gmail.com",
  github: "https://github.com/iam-dev-Adarsh",

  projects: [
    {
      label: "Inference",
      title: "velox-serve — Speculative Decoding Server",
      desc: "Rust inference server with a CUDA-graph speculative draft decoder, an OpenAI-compatible API, per-tenant auth and rate limits, and a Next.js dashboard. Measured on an RTX 3050 Ti (4 GB laptop GPU), Qwen2.5-3B-Instruct Q4_K_M, 20 prompts: mean 23.14 tok/s plain vs 25.61 tok/s speculative (+10.7%); median 23.70 vs 25.55; VRAM 1.94 GB vs 2.36 GB; greedy parity 20/20; 16/16 concurrent requests coherent on the same 4 GB card.",
      tags: ["Rust", "CUDA", "Speculative Decoding", "Next.js"],
      repo: "velox-serve",
      link: "https://github.com/iam-dev-Adarsh/velox-serve",
      metric: "+10.7% tok/s"
    },
    {
      label: "From Scratch",
      title: "The First Principle — ML From Scratch",
      desc: "{{ALGO_COUNT}} algorithms rebuilt without library shortcuts — gradient descent, linear/logistic/softmax regression, KNN, trees, forests, SVM, XGBoost, k-means, naive Bayes, Q-learning and PCA. Each with a derivation, a runnable script and a captured run.",
      tags: ["NumPy", "Classical ML", "From Scratch"],
      repo: "The-first-prinicple",
      link: "https://github.com/iam-dev-Adarsh/The-first-prinicple",
      metric: "{{ALGO_COUNT}} algos"
    },
    {
      label: "AI Engineering",
      title: "AI Engineering Projects",
      desc: "A GPT trained from scratch, LoRA fine-tuning on a small dataset, a FastAPI model gateway, hybrid RAG search and a bounded SQLite agent. Tested with pytest and checked by CI on every push.",
      tags: ["Python", "FastAPI", "RAG", "SQLite"],
      repo: "ai-engineering-capstones",
      link: "https://github.com/iam-dev-Adarsh/ai-engineering-capstones",
      metric: "GPT · LoRA"
    }
  ],

  /* open-source work — real pull requests only */
  openSource: [
    {
      name: "mcpx", repo: "mcpx", metric: "1 merged PR",
      desc: "Upstream contribution — one pull request merged, one still open. Read the codebase, matched its conventions, answered review.",
      tags: ["Go", "MCP", "Open Source"],
      url: "https://github.com/iam-dev-Adarsh/mcpx"
    },
    {
      name: "Rust-GPU / VulkanShaderExamples", repo: "VulkanShaderExamples", metric: "PR open",
      desc: "Upstream contribution to the Rust-GPU shader examples — pull request open, waiting on review.",
      tags: ["Rust", "Vulkan", "Open Source"],
      url: "https://github.com/iam-dev-Adarsh/rust-gpu"
    },
    {
      name: "Meshery", repo: "meshery", metric: "PR open",
      desc: "Upstream contribution to Meshery, the cloud-native manager — pull request open, waiting on review.",
      tags: ["Go", "Kubernetes", "Open Source"],
      url: "https://github.com/meshery/meshery"
    }
  ],

  socials: [
    ["GitHub ↗", "https://github.com/iam-dev-Adarsh"],
    ["Email ↗", "mailto:iamvoid03@gmail.com"]
  ],

  /* one-line now — update this weekly; renders below the hero line */
  now: "Now: deploying velox-serve to a live GPU demo. Next: load tests and launch."
};

  /* live algo count from The-first-prinicple — count top-level folders whose name starts with a digit */
  function algoCountFromGitHub() {
    var n = 17; /* fallback */
    try {
      var resp = fetch("https://api.github.com/repos/iam-dev-Adarsh/The-first-prinicple/contents/", {
        headers: { "Accept": "application/vnd.github+json", "User-Agent": "adarsh-portfolio" }
      });
      if (!resp || !resp.ok) return n;
      return resp.json().then(function(items) {
        if (!items || !Array.isArray(items)) return n;
        var k = 0;
        for (var i = 0; i < items.length; i++) {
          var nm = items[i].name || "";
          if (nm.length > 0 && "0123456789".indexOf(nm.charAt(0)) !== -1) k++;
        }
        return k;
      });
    } catch (e) { return n; }
  }

/* ═══════════════════ END CONFIG ═══════════════════ */

  /* resolve live {{ALGO_COUNT}} placeholders before rendering */
  function resolveAlgoPlaceholders() {
    var txt = document.body ? document.body.innerHTML : null;
    /* the config values are not yet on the DOM; patch them on CONFIG and on the strings */
    var set = function(obj, path, val) {
      var parts = path.split('.'), cur = obj;
      for (var i = 0; i < parts.length - 1; i++) cur = cur[parts[i]];
      cur[parts[parts.length - 1]] = val;
    };
    algoCountFromGitHub().then(function(k) {
      set(window, 'CONFIG.projects[1].desc', window.CONFIG.projects[1].desc.replace(/\{\{ALGO_COUNT\}\}/g, k));
      set(window, 'CONFIG.projects[1].metric', window.CONFIG.projects[1].metric.replace(/\{\{ALGO_COUNT\}\}/g, k));
      window.dispatchEvent(new CustomEvent('configchanged'));
    });
  }
  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    resolveAlgoPlaceholders();
  } else {
    document.addEventListener('DOMContentLoaded', resolveAlgoPlaceholders, { once: true });
  }

window.CONFIG = CONFIG;

/* render the now line from CONFIG */
(function(){
  var el = document.getElementById('now-line');
  if(el && CONFIG && CONFIG.now) el.textContent = CONFIG.now;
})();
