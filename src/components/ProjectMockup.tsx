import {
  Activity,
  Bot,
  CheckCircle2,
  Cloud,
  Cpu,
  FileText,
  FlaskConical,
  GitBranch,
  GraduationCap,
  Layers,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolioConfig';

interface ProjectMockupProps {
  variant: ProjectItem['mockupVariant'];
  compact?: boolean;
}

export function ProjectMockup({ variant, compact = false }: ProjectMockupProps) {
  const heightClass = compact ? 'h-48' : 'h-56 sm:h-64';

  switch (variant) {
    case 'cognify':
      return (
        <div
          className={`relative flex ${heightClass} w-full flex-col justify-between overflow-hidden rounded-xl border border-slate-800/90 bg-gradient-to-br from-[#0D1322] via-[#0B101B] to-[#080B12] p-4`}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-sky-400/25 bg-sky-400/10 px-2 py-0.5 font-mono text-[10px] text-sky-300">
              <Bot className="h-3 w-3" />
              LangGraph Parallel Eval
            </span>
            <span className="font-mono text-[10px] text-slate-400">Illustrative Preview</span>
          </div>

          <div className="my-auto grid grid-cols-12 items-center gap-3">
            <div className="col-span-5 flex flex-col items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 p-3 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-sky-400/70 bg-sky-400/10 font-display text-lg font-bold text-white">
                88.5
              </div>
              <span className="mt-1.5 font-mono text-[10px] text-sky-300">Recall Score</span>
            </div>
            <div className="col-span-7 space-y-1.5">
              {[
                { name: 'Semantic Sim (25%)', w: 'w-[86%]' },
                { name: 'Concept Cov (35%)', w: 'w-[90%]' },
                { name: 'Batch NLI (25%)', w: 'w-[92%]' },
                { name: 'Coherence (15%)', w: 'w-[84%]' },
              ].map((bar) => (
                <div key={bar.name}>
                  <div className="flex justify-between font-mono text-[9px] text-slate-400">
                    <span>{bar.name}</span>
                  </div>
                  <div className="mt-0.5 h-1.5 w-full rounded-full bg-slate-800">
                    <div className={`h-1.5 rounded-full bg-sky-400/80 ${bar.w}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-800/70 pt-2 font-mono text-[10px] text-slate-400">
            <span>Writing + Whisper Voice Recall</span>
            <span className="text-emerald-400">~5s Latency</span>
          </div>
        </div>
      );

    case 'insuresense':
      return (
        <div
          className={`relative flex ${heightClass} w-full flex-col justify-between overflow-hidden rounded-xl border border-slate-800/90 bg-gradient-to-br from-[#0C1420] via-[#0B101B] to-[#080B12] p-4`}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-sky-400/25 bg-sky-400/10 px-2 py-0.5 font-mono text-[10px] text-sky-300">
              <Cloud className="h-3 w-3" />
              AWS MLOps Pipeline
            </span>
            <span className="font-mono text-[10px] text-slate-400">Architecture Preview</span>
          </div>

          <div className="my-auto grid grid-cols-2 gap-2">
            {[
              { step: 'MongoDB Atlas', sub: 'Data Ingestion' },
              { step: 'SMOTEENN + RF', sub: 'Transform & Train' },
              { step: 'AWS S3 Registry', sub: 'Model Eval Gate' },
              { step: 'ECR → EC2', sub: 'GitHub Actions CI/CD' },
            ].map((node) => (
              <div
                key={node.step}
                className="rounded-lg border border-slate-800 bg-slate-900/70 px-2.5 py-2"
              >
                <p className="font-mono text-[10px] font-semibold text-slate-200">{node.step}</p>
                <p className="text-[10px] text-slate-400">{node.sub}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-slate-800/70 pt-2 font-mono text-[10px] text-slate-400">
            <span>FastAPI Inference Service</span>
            <span className="text-sky-300">Dockerized CI/CD</span>
          </div>
        </div>
      );

    case 'dealscorer':
      return (
        <div
          className={`relative flex ${heightClass} w-full flex-col justify-between overflow-hidden rounded-xl border border-slate-800/90 bg-gradient-to-br from-[#0F1522] via-[#0B101B] to-[#080B12] p-4`}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-sky-400/25 bg-sky-400/10 px-2 py-0.5 font-mono text-[10px] text-sky-300">
              <TrendingUp className="h-3 w-3" />
              ML + GPT Triage
            </span>
            <span className="font-mono text-[10px] text-slate-400">Illustrative Preview</span>
          </div>

          <div className="my-auto space-y-2">
            {[
              { lead: 'B2B SaaS · Demo Req', score: '86', tier: 'HOT', color: 'text-rose-300 border-rose-400/30 bg-rose-400/10' },
              { lead: 'Fintech · 5 Pricing Visits', score: '58', tier: 'WARM', color: 'text-amber-300 border-amber-400/30 bg-amber-400/10' },
              { lead: 'Retail · Low Recency', score: '24', tier: 'COLD', color: 'text-slate-300 border-slate-600/50 bg-slate-800/70' },
            ].map((row) => (
              <div
                key={row.lead}
                className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5"
              >
                <span className="text-xs text-slate-200">{row.lead}</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-white">{row.score}</span>
                  <span className={`rounded border px-1.5 py-0.5 font-mono text-[9px] ${row.color}`}>
                    {row.tier}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-slate-800/70 pt-2 font-mono text-[10px] text-slate-400">
            <span>GradientBoosting + GPT-4o-mini</span>
            <span className="text-sky-300">CSV Bulk Export</span>
          </div>
        </div>
      );

    case 'documind':
      return (
        <div
          className={`relative flex ${heightClass} w-full flex-col justify-between overflow-hidden rounded-xl border border-slate-800/90 bg-gradient-to-br from-[#0D1623] via-[#0B101B] to-[#080B12] p-4`}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-sky-400/25 bg-sky-400/10 px-2 py-0.5 font-mono text-[10px] text-sky-300">
              <FileText className="h-3 w-3" />
              Multilingual Agentic RAG
            </span>
            <span className="font-mono text-[10px] text-slate-400">Illustrative Preview</span>
          </div>

          <div className="my-auto space-y-2.5">
            <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900/75 px-3 py-2">
              <span className="font-mono text-[10px] text-slate-300">
                PDF / DOCX / TXT + OCR &rarr; 2k Token Budget
              </span>
              <Layers className="h-3.5 w-3.5 text-sky-400" />
            </div>
            <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900/75 px-3 py-2">
              <span className="font-mono text-[10px] text-slate-300">
                EN / HI / Hinglish + Voice &rarr; pgvector HNSW
              </span>
              <Cpu className="h-3.5 w-3.5 text-sky-400" />
            </div>
            <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900/75 px-3 py-2">
              <span className="font-mono text-[10px] text-slate-300">
                SSE Streamed Answers + [filename, p. N]
              </span>
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-800/70 pt-2 font-mono text-[10px] text-slate-400">
            <span>React 18 · FastAPI · LangGraph</span>
            <span className="text-emerald-400">Live on Render</span>
          </div>
        </div>
      );

    case 'dropout':
      return (
        <div
          className={`relative flex ${heightClass} w-full flex-col justify-between overflow-hidden rounded-xl border border-slate-800/90 bg-gradient-to-br from-[#0C1320] to-[#080B12] p-4`}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-sky-400/25 bg-sky-400/10 px-2 py-0.5 font-mono text-[10px] text-sky-300">
              <GraduationCap className="h-3 w-3" />
              Risk Classification
            </span>
            <span className="font-mono text-[10px] text-slate-400">Streamlit App</span>
          </div>
          <div className="my-auto rounded-lg border border-slate-800 bg-slate-900/70 p-3">
            <p className="font-mono text-[11px] text-slate-300">
              12 Socio-Economic &amp; Academic Signals
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Attendance · Previous Marks · Distance · Income · Motivation
            </p>
            <div className="mt-2.5 flex items-center gap-2 font-mono text-[10px] text-sky-300">
              <span>LabelEncoders + Scaler + Model Bundle</span>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-slate-800/70 pt-2 font-mono text-[10px] text-slate-400">
            <span>Scikit-learn</span>
            <span className="text-emerald-400">Live Demo</span>
          </div>
        </div>
      );

    case 'health':
      return (
        <div
          className={`relative flex ${heightClass} w-full flex-col justify-between overflow-hidden rounded-xl border border-slate-800/90 bg-gradient-to-br from-[#0C1320] to-[#080B12] p-4`}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-sky-400/25 bg-sky-400/10 px-2 py-0.5 font-mono text-[10px] text-sky-300">
              <Activity className="h-3 w-3" />
              OCR + Local RAG
            </span>
            <span className="font-mono text-[10px] text-slate-400">Architecture Preview</span>
          </div>
          <div className="my-auto space-y-2 rounded-lg border border-slate-800 bg-slate-900/70 p-3">
            <p className="font-mono text-[11px] text-slate-200">
              Scanned PDF &rarr; Tesseract OCR &rarr; Abnormal Biomarker Summary
            </p>
            <p className="text-xs text-slate-400">
              Local Q&amp;A powered by Ollama (Phi-3.5) + LangChain
            </p>
          </div>
          <div className="flex items-center justify-between border-t border-slate-800/70 pt-2 font-mono text-[10px] text-slate-400">
            <span>Tesseract OCR</span>
            <span className="text-sky-300">Ollama Phi-3.5</span>
          </div>
        </div>
      );

    case 'playwright':
      return (
        <div
          className={`relative flex ${heightClass} w-full flex-col justify-between overflow-hidden rounded-xl border border-slate-800/90 bg-gradient-to-br from-[#0C1320] to-[#080B12] p-4`}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-sky-400/25 bg-sky-400/10 px-2 py-0.5 font-mono text-[10px] text-sky-300">
              <ShieldCheck className="h-3 w-3" />
              Playwright E2E Suite
            </span>
            <span className="font-mono text-[10px] text-slate-400">QA Automation</span>
          </div>
          <div className="my-auto space-y-1.5 rounded-lg border border-slate-800 bg-slate-900/70 p-3 font-mono text-[11px]">
            <p className="text-emerald-400">&#10003; e2e/ · parameterized datasets</p>
            <p className="text-emerald-400">&#10003; tests/ · functional regression flows</p>
            <p className="text-slate-400">playwright.config.js · CI ready</p>
          </div>
          <div className="flex items-center justify-between border-t border-slate-800/70 pt-2 font-mono text-[10px] text-slate-400">
            <span>@playwright/test</span>
            <span className="text-sky-300">GitHub Actions</span>
          </div>
        </div>
      );

    case 'enose':
      return (
        <div
          className={`relative flex ${heightClass} w-full flex-col justify-between overflow-hidden rounded-xl border border-slate-800/90 bg-gradient-to-br from-[#0C1320] to-[#080B12] p-4`}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-sky-400/25 bg-sky-400/10 px-2 py-0.5 font-mono text-[10px] text-sky-300">
              <FlaskConical className="h-3 w-3" />
              HCLTech Research
            </span>
            <span className="font-mono text-[10px] text-slate-400">Time-Series ML</span>
          </div>
          <div className="my-auto space-y-2 rounded-lg border border-slate-800 bg-slate-900/70 p-3">
            <div className="flex items-center gap-2 font-mono text-[11px] text-slate-200">
              <GitBranch className="h-3.5 w-3.5 text-sky-400" />
              <span>PyTorch Transformer &rarr; Synthetic E-Nose</span>
            </div>
            <p className="text-xs text-slate-400">
              Validated via LSTM classifiers across Real, Synthetic &amp; Hybrid splits
            </p>
          </div>
          <div className="flex items-center justify-between border-t border-slate-800/70 pt-2 font-mono text-[10px] text-slate-400">
            <span>PyTorch</span>
            <span className="text-sky-300">Coffee Quality Classification</span>
          </div>
        </div>
      );
  }
}
