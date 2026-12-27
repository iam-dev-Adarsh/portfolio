import reportlab
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm
from reportlab.lib.enums import TA_LEFT, TA_CENTER, TA_JUSTIFY
import datetime

def build():
    doc = SimpleDocTemplate(
        "Adarsh_Singh_Resume.pdf",
        pagesize=(595.27, 841.89),
        leftMargin=20*mm, rightMargin=20*mm,
        topMargin=16*mm, bottomMargin=16*mm,
        title="Adarsh Singh — Resume",
        author="Adarsh Singh",
    )

    name = ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=19, leading=22, textColor="#0A1526")
    role = ParagraphStyle("role", fontName="Helvetica", fontSize=8, leading=10, textColor="#41516B", spaceAfter=2)
    fieldlabel = ParagraphStyle("fieldlabel", fontName="Helvetica-Bold", fontSize=7.5, leading=9, textColor="#B98A2F", spaceAfter=1)
    fieldvalue = ParagraphStyle("fieldvalue", fontName="Helvetica", fontSize=8.5, leading=11, textColor="#41516B", spaceAfter=9)
    section = ParagraphStyle("section", fontName="Helvetica-Bold", fontSize=8, leading=10, textColor="#0A1526", spaceBefore=4, spaceAfter=1)
    bullet = ParagraphStyle("bullet", fontName="Helvetica", fontSize=8, leading=10.5, textColor="#2B3648", leftIndent=10, spaceAfter=2, bulletIndent=0)
    ending = ParagraphStyle("ending", fontName="Helvetica", fontSize=7, leading=9, textColor="#5A6475", spaceBefore=2)

    s = []
    s.append(Paragraph("Adarsh Singh", name))
    s.append(Paragraph("AI Infrastructure / Inference Engineer · LLM Serving & GPU Performance", role))
    s.append(Spacer(1, 5))
    s.append(Paragraph("Email", fieldlabel))
    s.append(Paragraph("iamvoid03@gmail.com · github.com/iam-dev-Adarsh · iam-dev-Adarsh.github.io/portfolio", fieldvalue))
    s.append(Paragraph("Location &amp; availability", fieldlabel))
    s.append(Paragraph("Remote. India (UTC+5:30). Open to remote early-career AI infrastructure and inference roles. 1–8 pm IST for Europe, 9:30–11:30 pm IST for US Pacific.", fieldvalue))
    s.append(HRFlowable(width="100%", thickness=1, color="#B98A2F", spaceBefore=1, spaceAfter=4))
    s.append(Paragraph("Summary", section))
    s.append(Paragraph(
        "Early-career AI infrastructure and inference engineer, 2026 B.Tech (ECE) graduate. Builds LLM serving systems and measures them on consumer hardware: a Rust server with a <b>CUDA-graph speculative draft decoder</b>, an OpenAI-compatible API with per-tenant auth and rate limits, and a Next.js dashboard. Measured on an <b>RTX 3050 Ti (4 GB laptop GPU)</b> with Qwen2.5-3B-Instruct Q4_K_M: mean <b>23.14 → 25.61 tok/s (+10.7%)</b>; median 23.70 vs 25.55; <b>greedy parity 20/20</b>; <b>16/16 concurrent requests coherent</b>; VRAM <b>1.94 GB vs 2.36 GB</b>. Underneath that sits a first-principles foundation — algorithms rebuilt from scratch in NumPy, networks trained and debugged by hand.",
        bullet))
    s.append(Paragraph("How I work", section))
    s.append(Paragraph(
        "Tests that fail when the fix is reverted. Exact greedy parity checks (20/20). Measured numbers on real hardware, with the limits written down. Every claim linked to a commit, PR or run.",
        bullet))
    s.append(Paragraph("Skills", section))
    skills = [
        ("LLM inference &amp; serving", "OpenAI-compatible API, per-tenant auth and rate limits, concurrent request handling, KV cache, quantized GGUF models (Q4_K_M), speculative decoding with a draft model, CUDA graphs, latency and throughput measurement, VRAM budgeting."),
        ("Languages", "Rust (velox-serve engine and server). CUDA C (graph capture, benchmark harness). Python (ML from scratch, GPT and LoRA builds). Go (mcpx scanner work). SQL (bounded SQLite agent over a fixed schema)."),
        ("Inference", "KV cache paging, continuous batching, speculative decoding, quantization (GGUF Q4_K_M), OpenAI-compatible API, Prometheus metrics."),
        ("AI red teaming", "MCP tool-poisoning scan. Gateway controls: auth, rate limits, audit log, tool integrity. Prompt-injection surface review."),
        ("Tools", "Linux (WSL Ubuntu), Git, GitHub Actions, Docker, Kubernetes, pytest."),
        ("Machine learning", "ML: regression and classification, decision trees, ensembles, clustering, SVM, kNN, train/val/test design, cross-validation, class-imbalance handling. Deep learning: CNNs, LSTMs, self-attention, and neuroevolution."),
        ("Engineering practice", "Fixed-seed benchmarks with mean and median reported, experiment logs kept even when the result is bad, clean project structure and documentation, CI workflows, learning in public."),
    ]
    for label, text in skills:
        s.append(Paragraph(label, fieldlabel))
        s.append(Paragraph(text, fieldvalue))
    s.append(Paragraph("Featured projects", section))
    s.append(Paragraph(
        "<b>velox-serve</b> — Rust inference server with a CUDA-graph speculative draft decoder, OpenAI-compatible API, per-tenant auth and rate limits, and a Next.js dashboard. <b>Measured on an RTX 3050 Ti (4 GB), Qwen2.5-3B-Instruct Q4_K_M, 20 prompts:</b> mean <b>23.14 → 25.61 tok/s (+10.7%)</b>; median 23.70 vs 25.55; VRAM <b>1.94 GB vs 2.36 GB</b>; <b>greedy parity 20/20</b>; <b>16/16 concurrent requests coherent</b> on the same card. https://github.com/iam-dev-Adarsh/velox-serve",
        bullet))
    s.append(Paragraph(
        "<b>The First Principle</b> — 17 algorithms rebuilt in NumPy with no library shortcuts: derivations, runnable scripts and captured runs for each; includes decision-region plots and recorded failures (a diverging gradient descent, an overfit forest), kept in the repo on purpose. https://github.com/iam-dev-Adarsh/The-first-prinicple",
        bullet))
    s.append(Paragraph(
        "<b>AI Engineering Projects</b> — a GPT trained from scratch (tokenizer, attention and training loop by hand, temperature-controlled sampling), LoRA fine-tuning on a small labelled dataset (adapter evaluated against the base model), and a FastAPI model gateway, hybrid RAG search and bounded SQLite agent — every part checked with pytest and run by CI on each push. https://github.com/iam-dev-Adarsh/ai-engineering-capstones",
        bullet))
    s.append(Paragraph(
        "<b>Open-source contributions</b> — mcpx: two merged pull requests. Rust-GPU / VulkanShaderExamples: pull request open. Meshery: pull request open.",
        bullet))
    s.append(Paragraph("What maintainers said", section))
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
        s.append(Paragraph(quote_title, fieldlabel))
        s.append(Paragraph(quote_text, fieldvalue))
        s.append(Paragraph("— " + quote_ref.split("/")[-2] + " · " + quote_ref.split("#")[-1], ending))
    s.append(Paragraph("Education", section))
    s.append(Paragraph(
        "B.Tech in Electronics &amp; Communication Engineering (ECE), Dr. A.P.J. Abdul Kalam Technical University (AKTU), Uttar Pradesh, India. Graduating 2026. Machine learning studied alongside the degree — linear algebra → neural networks → LLM serving — documented in public.",
        bullet))
    s.append(Paragraph("Languages &amp; working style", section))
    s.append(Paragraph(
        "English (professional working proficiency) · Hindi (native). Remote-first; overlap with EU and US time zones. Written communicator — benchmark logs, technical notes, clear READMEs. Learning in public: every project published with its derivations and results.",
        bullet))
    s.append(Paragraph("Adarsh Singh — AI Infrastructure &amp; Inference Engineer · github.com/iam-dev-Adarsh · " + datetime.date.today().strftime("%Y"), ending))
    doc.build(s)
    print("built Adarsh_Singh_Resume.pdf")

if __name__ == "__main__":
    build()
