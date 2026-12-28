import reportlab
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable, KeepTogether
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm
from reportlab.lib.enums import TA_LEFT, TA_CENTER, TA_JUSTIFY
import datetime


def build():
    doc = SimpleDocTemplate(
        "Adarsh_Singh_Resume.pdf",
        pagesize=(595.27, 841.89),
        leftMargin=18 * mm,
        rightMargin=18 * mm,
        topMargin=13 * mm,
        bottomMargin=12 * mm,
        title="Adarsh Singh — Resume",
        author="Adarsh Singh",
    )

    name = ParagraphStyle(
        "name",
        fontName="Helvetica-Bold",
        fontSize=18,
        leading=21,
        textColor="#0A1526",
    )
    role = ParagraphStyle(
        "role",
        fontName="Helvetica",
        fontSize=7.8,
        leading=10,
        textColor="#41516B",
        spaceAfter=2,
    )
    fieldlabel = ParagraphStyle(
        "fieldlabel",
        fontName="Helvetica-Bold",
        fontSize=7.2,
        leading=8.6,
        textColor="#B98A2F",
        spaceAfter=1,
    )
    fieldvalue = ParagraphStyle(
        "fieldvalue",
        fontName="Helvetica",
        fontSize=8.4,
        leading=10.6,
        textColor="#41516B",
        spaceAfter=7,
    )
    section = ParagraphStyle(
        "section",
        fontName="Helvetica-Bold",
        fontSize=7.8,
        leading=9.5,
        textColor="#0A1526",
        spaceBefore=3,
        spaceAfter=1,
    )
    bullet = ParagraphStyle(
        "bullet",
        fontName="Helvetica",
        fontSize=7.9,
        leading=10.2,
        textColor="#2B3648",
        leftIndent=10,
        spaceAfter=2,
        bulletIndent=0,
    )
    ending = ParagraphStyle(
        "ending",
        fontName="Helvetica",
        fontSize=6.8,
        leading=8.6,
        textColor="#5A6475",
        spaceBefore=2,
    )

    s = []
    s.append(Paragraph("Adarsh Singh", name))
    s.append(Paragraph(
        "AI Infrastructure / Inference Engineer - LLM Serving and GPU Performance",
        role,
    ))
    s.append(Spacer(1, 4))
    s.append(Paragraph("Email", fieldlabel))
    s.append(Paragraph(
        "iamvoid03@gmail.com · 9439440544 - github.com/iam-dev-Adarsh - "
        "iam-dev-Adarsh.github.io/portfolio",
        fieldvalue,
    ))
    s.append(Paragraph("Location and availability", fieldlabel))
    s.append(Paragraph(
        "Remote. India (UTC+5:30). Open to remote early-career AI infrastructure and "
        "inference roles. 1 to 8 pm IST for Europe, 9:30 to 11:30 pm IST for US Pacific.",
        fieldvalue,
    ))
    s.append(HRFlowable(width="100%", thickness=1, color="#B98A2F",
                         spaceBefore=1, spaceAfter=3))

    s.append(Paragraph("Summary", section))
    s.append(Paragraph(
        "Early-career AI infrastructure and inference engineer, 2026 B.Tech (ECE) graduate. "
        "Builds LLM serving systems and measures them on consumer hardware: a Rust server with a "
        "<b>CUDA-graph speculative draft decoder</b>, an OpenAI-compatible API with per-tenant auth "
        "and rate limits, and a Next.js dashboard. Current benchmark, 2026-12-27, one RTX 3050 Ti "
        "4 GB laptop GPU, Qwen2.5-3B-Instruct Q4_K_M, 20 prompts, temperature 0, max_tokens 32: "
        "llama.cpp 70.12 mean and 69.17 median tok/s, 2137 MiB, 20/20 valid; velox-serve 26.40 mean "
        "and 26.98 median tok/s, 2309 MiB, 20/20 valid. That is about 2.5x behind llama.cpp today, "
        "and is being fixed in public. Earlier measured results on the same card: speculative decoding "
        "25.61 vs 23.14 tok/s (+10.7 percent), greedy parity 20/20, 16/16 concurrent requests coherent, "
        "1.94 GB VRAM for that run. Profiling finding on plain decode: the large matmuls already run near "
        "the card's bandwidth (about 117 GB/s effective), and most of the remaining time per token is many "
        "small kernels and copies. Next fix is CUDA graph decode on the plain path. Read the write-up: "
        "https://github.com/iam-dev-Adarsh/velox-serve/blob/main/benchmarks/llama-cpp-comparison.md "
        "and issue #17 comment "
        "https://github.com/iam-dev-Adarsh/velox-serve/issues/17#issuecomment-8124432298",
        bullet,
    ))

    s.append(Paragraph("How I work", section))
    s.append(Paragraph(
        "Tests that fail when the fix is reverted. Exact greedy parity checks (20/20). "
        "Measured numbers on real hardware, with the limits written down. Every claim linked "
        "to a commit, PR or run.",
        bullet,
    ))

    s.append(Paragraph("Skills", section))
    skills = [
        (
            "Languages",
            "Rust (velox-serve engine and server). CUDA C (graph capture, benchmark harness). "
            "Python (ML from scratch, GPT-from-scratch and LoRA builds). Go (mcpx scanner work). SQL "
            "(bounded SQLite agent over a fixed schema).",
        ),
        (
            "LLM inference and serving",
            "KV cache paging, continuous batching, speculative decoding, quantization (GGUF Q4_K_M), "
            "OpenAI-compatible API, Prometheus metrics, latency and throughput measurement, VRAM budgeting.",
        ),
        (
            "AI red teaming",
            "MCP tool-poisoning scan. Gateway controls: auth, rate limits, audit log, tool integrity. "
            "Prompt-injection surface review.",
        ),
        (
            "Tools",
            "Linux (WSL Ubuntu), Git, GitHub Actions, Docker, Kubernetes, pytest.",
        ),
        (
            "Machine learning",
            "ML from scratch in NumPy: regression and classification, decision trees, ensembles, "
            "clustering, SVM, kNN, train/val/test design, cross-validation, class-imbalance handling. "
            "Deep learning: CNNs, LSTMs, self-attention, neuroevolution.",
        ),
        (
            "Engineering practice",
            "Fixed-seed benchmarks with mean and median reported, experiment logs kept even when the "
            "result is bad, clean project structure and documentation, CI workflows, learning in public.",
        ),
    ]
    for label, text in skills:
        s.append(Paragraph(label, fieldlabel))
        s.append(Paragraph(text, fieldvalue))

    s.append(Paragraph("Featured projects", section))
    s.append(Paragraph(
        "<b>velox-serve</b> - Rust inference server with a CUDA-graph speculative draft decoder, "
        "OpenAI-compatible API, per-tenant auth and rate limits, and a Next.js dashboard. "
        "https://github.com/iam-dev-Adarsh/velox-serve. Live demo: https://iam-dev-adarsh--velox-serve-serve.us-east.modal.run and /health.",
        bullet,
    ))
    s.append(Paragraph(
        "<b>The First Principle</b> - 17 algorithms rebuilt in NumPy with no library shortcuts: "
        "derivations, runnable scripts and captured runs for each; includes decision-region plots and "
        "recorded failures (a diverging gradient descent, an overfit forest), kept in the repo on purpose. "
        "https://github.com/iam-dev-Adarsh/The-first-prinicple",
        bullet,
    ))
    s.append(Paragraph(
        "<b>AI Engineering Projects</b> - a GPT trained from scratch (tokenizer, attention, training loop and "
        "temperature-controlled sampling by hand), LoRA fine-tuning on a small labelled dataset "
        "(adapter evaluated against the base model), FastAPI model gateway, hybrid RAG search and "
        "bounded SQLite agent over a fixed schema - every part checked with pytest and run by CI on each push. "
        "https://github.com/iam-dev-Adarsh/ai-engineering-capstones",
        bullet,
    ))
    s.append(Paragraph(
        "<b>Open-source contributions</b> - mcpx: two merged pull requests (#366, #369), including a "
        "security fix and tests; one was a tool-poisoning scanner. Rust-GPU / VulkanShaderExamples PR #10 "
        "open. meshery/meshery PR #25907 open, waiting on maintainer review. layer5io/docs PR #1426 open, "
        "fixing an issue assigned to me by the maintainer.",
        bullet,
    ))

    s.append(Paragraph("Education", section))
    s.append(KeepTogether([
        Paragraph(
            "Ajay Kumar Garg Engineering College - B.Tech in Electronics and Communication Engineering (ECE), "
            "Dr. A.P.J. Abdul Kalam Technical University (AKTU), Uttar Pradesh, India. Graduating 2026. "
            "Machine learning studied alongside the degree - linear algebra to neural networks to LLM serving "
            "- documented in public.",
            bullet,
        ),
    ]))

    s.append(Paragraph("Languages and working style", section))
    s.append(Paragraph(
        "English (professional working proficiency) - Hindi (native). Remote-first; overlap with EU and US "
        "time zones. Written communicator - benchmark logs, technical notes, clear READMEs. Learning in "
        "public: every project published with its derivations and results.",
        bullet,
    ))

    s.append(Paragraph(
        "Adarsh Singh - AI Infrastructure and Inference Engineer - github.com/iam-dev-Adarsh - "
        + datetime.date.today().strftime("%Y"),
        ending,
    ))

    doc.build(s)
    print("built Adarsh_Singh_Resume.pdf")


if __name__ == "__main__":
    build()
