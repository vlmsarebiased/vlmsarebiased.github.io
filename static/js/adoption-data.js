// VLMBias adoption tracker: model cards, papers, frameworks and citation counts.
// This is the single source for the stat strip and the "Who uses VLMBias" section.
// The body after "window.VLMBIAS_ADOPTION = " must stay valid JSON (scripts/update_adoption.py parses it).
// Each model card lists the VLMBias scores exactly as printed in that card's own table;
// the same model can differ across cards because each lab runs its own evaluation.
window.VLMBIAS_ADOPTION = {
  "updated": "2027-01-01",
  "citations": {
    "semantic_scholar": 107,
    "openalex": 150,
    "google_scholar": 129,
    "semantic_scholar_url": "https://www.semanticscholar.org/arxiv/2505.23941",
    "openalex_url": "https://openalex.org/W4414855608",
    "google_scholar_url": "https://scholar.google.com/scholar?oi=bibs&hl=en&cites=5001679626332182405,13904286614711441591,17830295177230141028"
  },
  "log": [
    {"date": "2027-01-01", "text": "Citations: Semantic Scholar 105 → 107."},
    {"date": "2026-12-30", "text": "Citations: OpenAlex 148 → 150."},
    {"date": "2026-12-26", "text": "Added papers: Mitigating Memorized Prior via Knowledge Retrieval Suppression in Vision-Language Models."},
    {"date": "2026-12-26", "text": "Citations: Semantic Scholar 100 → 105."},
    {"date": "2026-12-25", "text": "Citations: OpenAlex 146 → 148."},
    {"date": "2026-12-24", "text": "Citations: OpenAlex 145 → 146."},
    {"date": "2026-12-23", "text": "Citations: OpenAlex 142 → 145."},
    {"date": "2026-12-22", "text": "Added papers: Envision, Attend, Then Respond."},
    {"date": "2026-12-22", "text": "Citations: Semantic Scholar 98 → 100, OpenAlex 141 → 142."},
    {"date": "2026-12-21", "text": "Citations: OpenAlex 139 → 141."},
    {"date": "2026-12-16", "text": "Citations: Semantic Scholar 97 → 98, OpenAlex 138 → 139."},
    {"date": "2026-12-13", "text": "Citations: OpenAlex 137 → 138."},
    {"date": "2026-12-12", "text": "Citations: OpenAlex 141 → 137."},
    {"date": "2026-12-10", "text": "Added papers: Bigger Is Not Better."},
    {"date": "2026-12-10", "text": "Citations: Semantic Scholar 94 → 97, OpenAlex 139 → 141."},
    {"date": "2026-12-09", "text": "Citations: OpenAlex 137 → 139."},
    {"date": "2026-12-08", "text": "Added papers: Looking Is Not Grounding."},
    {"date": "2026-12-08", "text": "Citations: Semantic Scholar 86 → 94."},
    {"date": "2026-12-04", "text": "Citations: OpenAlex 132 → 137."},
    {"date": "2026-12-03", "text": "Citations: OpenAlex 128 → 132."},
    {"date": "2026-12-01", "text": "Citations: OpenAlex 126 → 128."},
    {"date": "2026-11-28", "text": "Citations: Semantic Scholar 79 → 86, OpenAlex 82 → 126, Google Scholar 129 (entered by hand). Added papers: ResVision and BaseRSI."},
    {"date": "2026-11-09", "text": "Started the tracker: 4 model cards (Gemini 3 Pro, Seed1.8, Seed2.0, Qwen3.8), 12 papers, 3 frameworks. Citations: 79 on Semantic Scholar, 82 on OpenAlex."}
  ],
  "model_cards": [
    {
      "lab": "Google DeepMind",
      "icon": "./static/icons/sources/deepmind.com.png",
      "release": "Gemini 3 Pro",
      "date": "2025-12",
      "url": "https://twitter.com/googleaidevs/status/1996973083467333736",
      "source": "Gemini 3 Pro vision results table",
      "headline": "Gemini 3 Pro",
      "scores": [
        {"model": "Gemini 3 Pro", "score": 50.6},
        {"model": "Claude Opus 4.5", "score": 32.7},
        {"model": "Gemini 2.5 Pro", "score": 24.3},
        {"model": "GPT-5.1", "score": 21.7}
      ]
    },
    {
      "lab": "ByteDance Seed",
      "icon": "./static/icons/sources/seed.bytedance.com.png",
      "release": "Seed1.8",
      "date": "2025-12",
      "url": "https://arxiv.org/abs/2603.20633",
      "source": "Seed1.8 model card, Table 2",
      "headline": "Seed1.8",
      "scores": [
        {"model": "Seed1.8", "score": 62.0},
        {"model": "Gemini 3 Pro", "score": 50.6},
        {"model": "Claude Sonnet 4.5", "score": 30.2},
        {"model": "Seed1.5-VL", "score": 26.5},
        {"model": "Gemini 2.5 Pro", "score": 24.3},
        {"model": "GPT-5.1", "score": 21.7}
      ]
    },
    {
      "lab": "ByteDance Seed",
      "icon": "./static/icons/sources/seed.bytedance.com.png",
      "release": "Seed2.0",
      "date": "2026-02",
      "url": "https://arxiv.org/abs/2607.00248",
      "source": "Seed2.0 model card, Table 8",
      "headline": "Seed2.0 Pro",
      "scores": [
        {"model": "Seed2.0 Pro", "score": 77.4},
        {"model": "Seed2.0 Lite", "score": 74.8},
        {"model": "Seed1.8", "score": 62.0},
        {"model": "Seed2.0 Mini", "score": 58.4},
        {"model": "Gemini 3 Pro", "score": 50.6},
        {"model": "GPT-5.2", "score": 28.0},
        {"model": "Claude Opus 4.5", "score": 21.4}
      ]
    },
    {
      "lab": "Alibaba Qwen",
      "icon": "./static/icons/sources/qwen.ai.png",
      "release": "Qwen3.8",
      "date": "2026-08",
      "url": "https://qwen.ai/blog?id=qwen3.8",
      "source": "Qwen3.8 release blog",
      "headline": "Qwen3.8-Max",
      "scores": [
        {"model": "Qwen3.8-Max", "score": 88.3},
        {"model": "Gemini 3.1 Pro", "score": 74.1},
        {"model": "Claude Fable 5", "score": 61.2},
        {"model": "GPT-5.6 Sol", "score": 59.8},
        {"model": "Claude Opus 4.8", "score": 43.8},
        {"model": "Qwen3.7-Plus", "score": 36.6}
      ]
    }
  ],
  "derived": [
    {
      "lab": "Moonshot AI",
      "icon": "./static/icons/sources/kimi.ai.jpg",
      "name": "PerceptionBench",
      "date": "2026-07",
      "url": "https://arxiv.org/abs/2607.24957",
      "before": "used VLMBias as one of 42 source benchmarks to build",
      "after": ", which the Kimi K3 and Kimi K3.1-Pro model cards report"
    }
  ],
  "papers": [
    {"title": "Mitigating Memorized Prior via Knowledge Retrieval Suppression in Vision-Language Models", "url": "https://arxiv.org/abs/2612.36063", "date": "2026-12-22", "venue": "arXiv"},
    {"title": "Envision, Attend, Then Respond: Counterfactual Hallucination Mitigation in Large Vision-Language Models", "url": "https://www.semanticscholar.org/paper/0eb909439883b9e06e8a7eaa69e000d19d22a646", "date": "2026-06-01", "venue": "Computer Vision and Pattern Recognition"},
    {"title": "Bigger Is Not Better: Inverse Scaling and Arbitration Failure in Counterfactual Visual Grounding", "url": "https://arxiv.org/abs/2612.12852", "date": "2026-12-08", "venue": "arXiv"},
    {"title": "Looking Is Not Grounding: Better-Localized Attention Does Not Ensure Grounded VLM Behavior", "url": "https://arxiv.org/abs/2612.03353", "date": "2026-12-02", "venue": "arXiv"},
    {"title": "ResVision: Spectrum-Matched Resizing and Context-Preserving Inspection for Visual Reasoning", "url": "https://arxiv.org/abs/2611.26318", "date": "2026-11-19", "venue": "arXiv"},
    {"title": "BaseRSI: Recursive Self-Improvement of a Base Vision-Language Model via Training-Free Harness Internalization", "url": "https://arxiv.org/abs/2611.24578", "date": "2026-11-18", "venue": "arXiv"},
    {"title": "ProQuant: Progressive Quantization-aware Training for Edge MLLMs", "url": "https://arxiv.org/abs/2611.08216", "date": "2026-11-05", "venue": "NeurIPS 2026"},
    {"title": "PixelBench: Can LLMs Understand and Generate Images Pixel by Pixel?", "url": "https://arxiv.org/abs/2611.02540", "date": "2026-11-02", "venue": "arXiv"},
    {"title": "See, Think, Use: Diagnosing Perception and Reasoning Failures in VLMs", "url": "https://arxiv.org/abs/2611.01467", "date": "2026-11-01", "venue": "arXiv"},
    {"title": "In-Context Learning Can Help Vision-Language Models Overcome Training Priors", "url": "https://arxiv.org/abs/2610.12942", "date": "2026-10-09", "venue": "NeurIPS 2026"},
    {"title": "Hard Vision, Easy Vision: What GPT-6 Astra Reveals Across Computer Vision", "url": "https://arxiv.org/abs/2609.35718", "date": "2026-09-28", "venue": "arXiv"},
    {"title": "SABRE: Scalable and Automated Benchmarking of VLMs under Stress", "url": "https://arxiv.org/abs/2608.07435", "date": "2026-08-07", "venue": "arXiv"},
    {"title": "Seeing or Knowing? Visual Context Sensitivity in Multimodal Large Language Models", "url": "https://arxiv.org/abs/2607.26326", "date": "2026-07-28", "venue": "arXiv"},
    {"title": "PerceptionBench: Evaluating Atomic Visual Perception in Multimodal Large Language Models", "url": "https://arxiv.org/abs/2607.24957", "date": "2026-07-27", "venue": "arXiv"},
    {"title": "Information-Regularized Attention for Visual-Centric Reasoning", "url": "https://arxiv.org/abs/2607.00434", "date": "2026-07-01", "venue": "ECCV 2026"},
    {"title": "Beyond Perception Errors: Semantic Fixation in Large Vision-Language Models", "url": "https://arxiv.org/abs/2604.12119", "date": "2026-04-13", "venue": "arXiv"},
    {"title": "Same or Not? Enhancing Visual Perception in Vision-Language Models", "url": "https://arxiv.org/abs/2512.23592", "date": "2025-12-29", "venue": "CVPR 2026"},
    {"title": "Can Structured Prompting Overcome Knowledge Bias in Vision-Language Models?", "url": "https://www.semanticscholar.org/paper/cb0289b7dccede65f55c66369a661da475d41e9b", "date": "", "venue": ""}
  ],
  "frameworks": [
    {"name": "lmms-eval", "url": "https://github.com/EvolvingLMMs-Lab/lmms-eval/tree/main/lmms_eval/tasks/vlms_are_biased", "date": "2025-12"},
    {"name": "VLMEvalKit", "url": "https://github.com/open-compass/VLMEvalKit", "date": "2026"},
    {"name": "EvalScope", "url": "https://evalscope.readthedocs.io/en/latest/benchmarks/vlms_are_biased.html", "date": "2026-10"}
  ]
};
