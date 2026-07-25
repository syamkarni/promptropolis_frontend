import type { Stage } from '../../types/workflow'

type HeroProps = {
  stage: Stage
  blockingIssues: number
}

export function Hero({ stage, blockingIssues }: HeroProps) {
  return (
    <section className="glass hero-glow relative mt-4 overflow-hidden rounded-3xl p-6 md:p-9 border border-white/20 shadow-2xl">
      <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 animate-[floatOrb_16s_ease-in-out_infinite] rounded-full bg-teal-300/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 animate-[floatOrb_16s_ease-in-out_infinite] rounded-full bg-rose-500/20 blur-3xl [animation-delay:-8s]" />

      <div className="flex items-center gap-2">
        <span className="flex h-2 w-2 rounded-full bg-rose-400 animate-ping" />
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-rose-400">
          ⚡ Next-Gen Episodic Intelligence
        </p>
      </div>

      <h1 className="mt-3 max-w-4xl text-3xl font-extrabold leading-tight text-white md:text-5xl tracking-tight">
        Transform Scripts & Audio into{' '}
        <span className="bg-gradient-to-r from-rose-400 via-orange-300 to-amber-300 bg-clip-text text-transparent">
          Release-Ready Episodic Masterpieces
        </span>
      </h1>
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 md:text-base">
        A unified, three-tiered AI intelligence engine — <strong className="text-teal-300">Writer</strong> intent,{' '}
        <strong className="text-sky-300">Editor</strong> continuity validation, and{' '}
        <strong className="text-amber-300">Creative Director</strong> release greenlighting working in perfect sync.
      </p>

      <div className="mt-7 grid grid-cols-1 gap-3.5 md:grid-cols-3">
        <div className="group rounded-2xl border border-white/15 bg-white/[0.04] p-4.5 transition hover:border-white/35 hover:bg-white/[0.08] hover:-translate-y-0.5">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">Active Workflow Scope</p>
          <div className="mt-2 flex items-center gap-2">
            <span className="inline-flex rounded-full bg-gradient-to-r from-rose-500 via-orange-400 to-amber-300 px-3.5 py-1 text-xs font-bold text-slate-950 shadow-md">
              {stage.role} Console
            </span>
          </div>
        </div>

        <div className="group rounded-2xl border border-white/15 bg-white/[0.04] p-4.5 transition hover:border-white/35 hover:bg-white/[0.08] hover:-translate-y-0.5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">Blocking Continuity Issues</p>
            {blockingIssues > 0 && (
              <span className="rounded-full bg-rose-500/20 px-2 py-0.5 text-[10px] font-bold text-rose-300 border border-rose-500/30">
                ACTION REQUIRED
              </span>
            )}
          </div>
          <p className="mt-1.5 text-3xl font-extrabold text-white">{blockingIssues} <span className="text-xs font-normal text-slate-400">Items Pending</span></p>
        </div>

        <div className="group rounded-2xl border border-white/15 bg-white/[0.04] p-4.5 transition hover:border-white/35 hover:bg-white/[0.08] hover:-translate-y-0.5">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">Neural AI Stage Probe</p>
          <p className="mt-1.5 text-xs font-semibold text-teal-200 leading-relaxed">&quot;{stage.aiQuestion}&quot;</p>
        </div>
      </div>
    </section>
  )
}
