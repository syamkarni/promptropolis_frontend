import type { Stage } from '../../types/workflow'

type HeroProps = {
  stage: Stage
  blockingIssues: number
}

export function Hero({ stage, blockingIssues }: HeroProps) {
  return (
    <section className="glass hero-glow relative mt-4 overflow-hidden rounded-3xl p-6 md:p-8">
      <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 animate-[floatOrb_16s_ease-in-out_infinite] rounded-full bg-teal-300/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 animate-[floatOrb_16s_ease-in-out_infinite] rounded-full bg-orange-300/20 blur-3xl [animation-delay:-8s]" />

      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-300">
        Three-level Human + AI Workflow
      </p>
      <h1 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight text-white md:text-5xl">
        One shared Story Production Blueprint with stage-aware intelligence.
      </h1>
      <p className="mt-4 max-w-3xl text-slate-300">
        Writer defines creative truth. Editor secures narrative quality. Creative
        Director decides production and release readiness.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
        <div className="rounded-xl border border-white/15 bg-white/5 p-4">
          <p className="text-xs text-slate-400">Current Stage</p>
          <p className="mt-2 inline-flex rounded-full bg-gradient-to-r px-3 py-1 text-sm font-medium text-slate-950 from-white to-slate-200">
            {stage.role}
          </p>
        </div>
        <div className="rounded-xl border border-white/15 bg-white/5 p-4">
          <p className="text-xs text-slate-400">Blocking Issues</p>
          <p className="mt-2 text-2xl font-semibold text-white">{blockingIssues}</p>
        </div>
        <div className="rounded-xl border border-white/15 bg-white/5 p-4">
          <p className="text-xs text-slate-400">AI Stage Question</p>
          <p className="mt-2 text-sm text-slate-200">{stage.aiQuestion}</p>
        </div>
      </div>
    </section>
  )
}
