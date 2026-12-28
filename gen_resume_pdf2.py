from reportlab.lib.pagesizes import A4
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
import datetime

doc = SimpleDocTemplate(
    "Adarsh_Singh_Resume.pdf",
    pagesize=A4,
    leftMargin=16*mm, rightMargin=16*mm, topMargin=12*mm, bottomMargin=12*mm,
    title="Adarsh Singh - Resume",
    author="Adarsh Singh",
)

name = ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=17, leading=19, textColor="#0A1526", spaceAfter=1)
role = ParagraphStyle("role", fontName="Helvetica", fontSize=7.5, leading=9, textColor="#41516B", spaceAfter=1)
fieldlabel = ParagraphStyle("fieldlabel", fontName="Helvetica-Bold", fontSize=6.8, leading=8, textColor="#B98A2F", spaceAfter=0.5)
fieldvalue = ParagraphStyle("fieldvalue", fontName="Helvetica", fontSize=7.2, leading=8.6, textColor="#41516B", spaceAfter=4)
section = ParagraphStyle("section", fontName="Helvetica-Bold", fontSize=7, leading=9, textColor="#0A1526", spaceBefore=2, spaceAfter=0.5)
bullet = ParagraphStyle("bullet", fontName="Helvetica", fontSize=6.8, leading=8.2, textColor="#2B3648", leftIndent=8, spaceAfter=1, bulletIndent=0)
ending = ParagraphStyle("ending", fontName="Helvetica", fontSize=6.2, leading=7.4, textColor="#5A6475", spaceBefore=0.5)

story = []
story.append(Paragraph("Adarsh Singh", name))
story.append(Paragraph("AI Infrastructure / Inference Engineer - LLM Serving & GPU Performance", role))
story.append(Spacer(1, 4))
story.append(Paragraph("Email", fieldlabel))
story.append(Paragraph("iamvoid03@gmail.com - github.com/iam-dev-Adarsh - iam-dev-Adarsh.github.io/portfolio", fieldvalue))
story.append(Paragraph("Location & availability", fieldlabel))
story.append(Paragraph("Remote. India (UTC+5:30). Open to remote early-career AI infrastructure and inference roles. 1\u20138 pm IST for Europe, 9:30\u201311:30 pm IST for US Pacific.", fieldvalue))
story.append(HRFlowable(width="100%", thickness=0.8, color="#B98A2F", spaceBefore=0.5, spaceAfter=2))
story.append(Paragraph("Summary", section))
story.append(Paragraph(
    "Early-career AI infrastructure and inference engineer, 2026 B.Tech (ECE) graduate. Builds LLM serving systems and measures them on consumer hardware: a Rust server with a CUDA-graph speculative draft decoder, an OpenAI-compatible API with per-tenant auth and rate limits, and a Next.js dashboard. Measured on an RTX 3050 Ti (4 GB laptop GPU) with Qwen2.5-3B-Instruct Q4_K_M: mean 23.14 \u2192 25.61 tok/s (+10.7%); median 23.70 vs 25.55; greedy parity 20/20; 16/16 concurrent requests coherent; VRAM 1.94 GB vs 2.36 GB. Underneath that sits a first-principles foundation \u2014 algorithms rebuilt from scratch in NumPy, networks trained and debugged by hand.",
    bullet))
story.append(Paragraph("How I work", section))
story.append(Paragraph(
    "Tests that fail when the fix is reverted. Exact greedy parity checks (20/20). Measured numbers on real hardware, with the limits written down. Every claim linked to a commit, PR or run.",
    bullet))
story.append(Paragraph("Skills", section))
skills = [
    ("LLM inference & serving", "OpenAI-compatible API, per-tenant auth and rate limits, concurrent request handling, KV cache, quantized GGUF models (Q4_K_M), speculative decoding with a draft model, CUDA graphs, latency and throughput measurement, VRAM budgeting."),
    ("Languages", "Rust (velox-serve engine and server). CUDA C (graph capture, benchmark harness). Python (ML from scratch, GPT and LoRA builds). Go (mcpx scanner work). SQL (bounded SQLite agent over a fixed schema)."),
    ("Inference", "KV cache paging, continuous batching, speculative decoding, quantization (GGUF Q4_K_M), OpenAI-compatible API, Prometheus metrics."),
    ("AI red teaming", "MCP tool-poisoning scan. Gateway controls: auth, rate limits, audit log, tool integrity. Prompt-injection surface review."),
    ("Tools", "Linux (WSL Ubuntu), Git, GitHub Actions, Docker, Kubernetes, pytest."),
    ("Machine learning", "ML: regression and classification, decision trees, ensembles, clustering, SVM, kNN, train/val/test design, cross-validation, class-imbalance handling. Deep learning: CNNs, LSTMs, self-attention, and neuroevolution."),
    ("Engineering practice", "Fixed-seed benchmarks with mean and median reported, experiment logs kept even when the result is bad, clean project structure and documentation, CI workflows, learning in public."),
]
for label, text in skills:
    story.append(Paragraph(label, fieldlabel))
    story.append(Paragraph(text, fieldvalue))
story.append(Paragraph("Featured projects", section))
story.append(Paragraph(
    "velox-serve - Rust inference server with a CUDA-graph speculative draft decoder, OpenAI-compatible API, per-tenant auth and rate limits, and a Next.js dashboard. Measured on an RTX 3050 Ti (4 GB), Qwen2.5-3B-Instruct Q4_K_M, 20 prompts: mean 23.14 \u2192 25.61 tok/s (+10.7%); median 23.70 vs 25.55; VRAM 1.94 GB vs 2.36 GB; greedy parity 20/20; 16/16 concurrent requests coherent on the same card. https://github.com/iam-dev-Adarsh/velox-serve",
    bullet))
story.append(Paragraph(
    "The First Principle - 17 algorithms rebuilt in NumPy with no library shortcuts: derivations, runnable scripts and captured runs for each; includes decision-region plots and recorded failures (a diverging gradient descent, an overfit forest), kept in the repo on purpose. https://github.com/iam-dev-Adarsh/The-first-principle",
    bullet))
story.append(Paragraph(
    "AI Engineering Projects - a GPT trained from scratch (tokenizer, attention and training loop by hand, temperature-controlled sampling), LoRA fine-tuning on a small labelled dataset (adapter evaluated against the base model), and a FastAPI model gateway, hybrid RAG search and bounded SQLite agent - every part checked with pytest and run by CI on each push. https://github.com/iam-dev-Adarsh/ai-engineering-capstones",
    bullet))
story.append(Paragraph(
    "Open-source contributions - mcpx: two merged pull requests. Rust-GPU / VulkanShaderExamples: pull request open. Meshery: pull request open.",
    bullet))
story.append(Paragraph("What maintainers said", section))
quotelist = [
    ("Rust-GPU / VulkanShaderExamples #10", "this is great work, thank you. Making the pipeline stats the gate and keeping timings report-only was the right call, and it matters more than I realised.", "https://github.com/rust-gpu/VulkanShaderExamples/pull/10"),
    ("VulkanShaderExamples #10", "nice work on VulkanShaderExamples#10, and good catch on the -s rust wiring.", "https://github.com/rust-gpu/VulkanShaderExamples/pull/10"),
    ("mcpx #366", "Thanks @iam-dev-Adarsh, this is ready... The full suite passes with -race and CI is green. Merging.", "https://github.com/rohitgollarahalli/mcpx/pull/366"),
    ("mcpx #369", "your new partial-page tests are good: putting r.rawTools = nil back makes them fail.", "https://github.com/rohitgollarahalli/mcpx/pull/369"),
    ("Meshery #25907", "good progress: the no-mistakes attestation now passes... the docs are added, and all checks are green except DCO.", "https://github.com/meshery/meshery/pull/25907"),
    ("Meshery #25907", "thanks for pushing this through - verified just now: every required check is green... CodeRabbit's remaining notes are trivial.", "https://github.com/meshery/meshery/pull/25907"),
    ("Meshery #25907", "Good work! You might like to present your work in the upcoming, weekly Meshery development meeting.", "https://github.com/meshery/meshery/pull/25907"),
    ("Layer5 docs #1426", "Thanks for contributing.", "https://github.com/layer5io/layer5/pull/1426"),
]
for quote_title, quote_text, quote_ref in quotelist:
    story.append(Paragraph(quote_title, fieldlabel))
    story.append(Paragraph(quote_text, fieldvalue))
    story.append(Paragraph("- " + quote_ref.split("/")[-2] + " - " + quote_ref.split("#")[-1], ending))
story.append(Paragraph("Education", section))
story.append(Paragraph(
    "B.Tech in Electronics & Communication Engineering (ECE), Dr. A.P.J. Abdul Kalam Technical University (AKTU), Uttar Pradesh, India. Graduating 2026. Machine learning studied alongside the degree \u2014 linear algebra \u2192 neural networks \u2192 LLM serving \u2014 documented in public.",
    bullet))
story.append(Paragraph("Languages & working style", section))
story.append(Paragraph(
    "English (professional working proficiency) - Hindi (native). Remote-first; overlap with EU and US time zones. Written communicator - benchmark logs, technical notes, clear READMEs. Learning in public: every project published with its derivations and results.",
    bullet))
story.append(Paragraph("Adarsh Singh - AI Infrastructure & Inference Engineer - github.com/iam-dev-Adarsh - " + datetime.date.today().strftime("%Y"), ending))
doc.build(story)
print("built Adarsh_Singh_Resume.pdf")
