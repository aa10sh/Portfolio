import { motion, useReducedMotion } from 'framer-motion';
import { Cpu, Database, Layers, ShieldCheck, Workflow } from 'lucide-react';

const nodes = [
  {
    id: 'problem',
    label: '01 · Business Problem',
    detail: 'Operational bottlenecks & requirements',
    icon: Layers,
    delay: 0,
  },
  {
    id: 'architecture',
    label: '02 · System Design',
    detail: 'FastAPI · React · Clean Schemas',
    icon: Workflow,
    delay: 0.12,
  },
  {
    id: 'intelligence',
    label: '03 · AI & ML Core',
    detail: 'LangGraph · RAG · PyTorch / Scikit-learn',
    icon: Cpu,
    delay: 0.24,
  },
  {
    id: 'delivery',
    label: '04 · Tested Production',
    detail: 'Playwright QA · Docker · AWS CI/CD',
    icon: ShieldCheck,
    delay: 0.36,
  },
];

export function HeroVisual() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-lg">
      {/* Soft architectural ambient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-3xl bg-gradient-to-br from-sky-500/12 via-blue-500/5 to-transparent blur-2xl"
      />

      <div className="surface-card relative overflow-hidden rounded-2xl p-5 sm:p-6">
        {/* Top terminal/architecture bar */}
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-3.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-sky-400/80" />
            <span className="ml-2 font-mono text-[11px] text-slate-400">
              systems-blueprint.ts
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-sky-400/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-sky-300">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
            Idea &rarr; Production
          </span>
        </div>

        {/* Animated Connected Nodes */}
        <div className="relative mt-5 space-y-3">
          {nodes.map((node, index) => {
            const Icon = node.icon;
            return (
              <motion.div
                key={node.id}
                initial={prefersReduced ? false : { opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: node.delay, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <div className="flex items-center gap-3.5 rounded-xl border border-slate-800/90 bg-[#0B0F18]/90 px-4 py-3 transition-colors hover:border-sky-400/35">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-sky-400/20 bg-sky-400/10 text-sky-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs font-semibold text-slate-100">
                      {node.label}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-slate-400">{node.detail}</p>
                  </div>
                  <motion.div
                    aria-hidden="true"
                    animate={
                      prefersReduced
                        ? undefined
                        : { opacity: [0.35, 1, 0.35] }
                    }
                    transition={{
                      duration: 2.6,
                      repeat: Infinity,
                      delay: index * 0.55,
                    }}
                    className="h-2 w-2 shrink-0 rounded-full bg-sky-400"
                  />
                </div>

                {index < nodes.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="ml-9 h-3 w-px bg-gradient-to-b from-sky-400/45 to-slate-800"
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Bottom verified focus strip */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800/80 bg-[#090C14] px-3.5 py-2.5">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <Database className="h-3.5 w-3.5 text-sky-400" />
            <span>PostgreSQL · MongoDB · FAISS</span>
          </div>
          <span className="font-mono text-[11px] text-slate-400">
            End-to-End Engineering
          </span>
        </div>
      </div>
    </div>
  );
}
