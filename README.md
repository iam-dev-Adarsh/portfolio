# Adarsh Singh — Portfolio

A colour-burst exhibition and self-updating resume for an early-career AI infrastructure and inference engineer.

**Live →** [iam-dev-Adarsh.github.io/portfolio](https://iam-dev-Adarsh.github.io/portfolio/)

---

## What this is

A horizontal exhibition you walk through, one wall at a time — and every wall is wired to real work. The design shouts on purpose; the ledger underneath stays honest. No claim on this page runs without a number behind it.

Headline: **I make LLMs run faster on the GPU you already own.**

## The work

| Project | What it is |
| --- | --- |
| [velox-serve](https://github.com/iam-dev-Adarsh/velox-serve) | Rust inference server: CUDA-graph speculative draft decoder, OpenAI-compatible API, per-tenant auth and rate limits, Next.js dashboard |
| [The First Principle](https://github.com/iam-dev-Adarsh/The-first-prinicple) | 13 ML algorithms rebuilt from scratch in NumPy — derivation, runnable script, captured run |
| [mcpx](https://github.com/iam-dev-Adarsh/mcpx) | MCP server toolkit — one merged pull request, one open |

### Measured numbers

velox-serve on an RTX 3050 Ti (4 GB laptop GPU), Qwen2.5-3B-Instruct Q4_K_M, 20 prompts:

- mean 23.14 tok/s plain vs **25.61 tok/s** speculative (**+10.7%**)
- median 23.70 vs 25.55
- VRAM 1.94 GB vs 2.36 GB
- greedy parity 20/20
- 16/16 concurrent requests coherent on the same 4 GB card

### Open source

mcpx (one merged pull request, one open), Rust-GPU/VulkanShaderExamples (pull request open), Meshery (pull request open).

## The walk

| FIG | Wall | What it says |
| --- | --- | --- |
| 0.0 | The exhibition | Who I am, in one line |
| 1.0 | The thesis | I don't use black boxes. I open them. |
| 2.0 | The work | Projects, with proof |
| 2.75 | The toolkit | Tools that have done real work |
| 3.0 | The numbers | Measured results |
| 3.5 | The lab notes | Question · attempt · result |
| 4.0 | The human | Where I am from |
| 5.0 | The entrance | How to reach me |

## What it is not

This is not a corporate resume. It is a living exhibition of interest, taste, and proof.

## Why it matters

Design pulls people in. Evidence keeps them here. The best of both.

## Source of truth

This README is the short version. The live page is the current version. Treat it as the source of truth.

## License

MIT. See `LICENSE` in this repo.
