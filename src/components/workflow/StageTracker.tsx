import type { Stage, StageKey } from '../../types/workflow'

type StageTrackerProps = {
  stages: Stage[]
  activeIndex: number
  onChange: (index: number) => void
  userRole: StageKey
}

export function StageTracker({ stages, activeIndex, onChange, userRole }: StageTrackerProps) {
  const isDirector = userRole === 'director'
  const visibleStages = isDirector
    ? stages
    : stages.filter((stage) => stage.key === userRole)

  return (
    <section
      className={[
        'mt-4 grid gap-3',
        isDirector ? 'grid-cols-1 md:grid-cols-3' : 'grid-cols-1',
      ].join(' ')}
    >
      {visibleStages.map((stage) => {
        const actualIndex = stages.findIndex((s) => s.key === stage.key)
        const active = actualIndex === activeIndex

        return (
          <button
            key={stage.key}
            onClick={() => (isDirector ? onChange(actualIndex) : undefined)}
            disabled={!isDirector}
            className={[
              'animate-[stageIn_280ms_ease] rounded-xl border p-4 text-left transition',
              active
                ? 'border-white/35 bg-white/10 -translate-y-0.5'
                : 'border-white/15 bg-slate-900/55 hover:border-white/30',
              !isDirector ? 'cursor-default' : 'hover:border-white/30',
            ].join(' ')}
          >
            <div className="flex items-start gap-3">
              <span className="mt-0.5 grid h-6 w-6 place-items-center rounded-full bg-white/10 text-xs font-semibold text-white">
                {actualIndex + 1}
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <p className="m-0 font-medium text-white">{stage.role} Stage</p>
                  {!isDirector && (
                    <span className="rounded-full bg-teal-400/20 px-2 py-0.5 text-[10px] text-teal-200">
                      Active Scope
                    </span>
                  )}
                </div>
                <p className="m-0 mt-1 text-sm text-slate-300">{stage.title}</p>
              </div>
            </div>
          </button>
        )
      })}
    </section>
  )
}

