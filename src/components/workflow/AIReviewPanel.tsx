import type { UserRole } from '../../types/user'
import type { StageReview } from '../../types/workflow'
import { canRoleActOnReview, getRoleLabel } from '../../utils/permissions'

type Props = {
  reviews: StageReview[]
  userRole: UserRole
  onDecision: (text: string) => void
}

function severityTone(severity: StageReview['severity']) {
  if (severity === 'high') return 'border-rose-300/50'
  if (severity === 'medium') return 'border-amber-300/50'
  return 'border-teal-300/50'
}

export function AIReviewPanel({ reviews, userRole, onDecision }: Props) {
  return (
    <article className="glass rounded-2xl p-4 md:p-5 border border-white/15 shadow-xl">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="m-0 text-base font-extrabold text-white tracking-tight flex items-center gap-2">
            <span>⚡ AI Neural Review Engine</span>
          </h3>
          <p className="m-0 mt-1 text-xs font-medium text-slate-300">
            Stage-aware continuity flags & strategic intelligence
          </p>
        </div>
        <span className="rounded-full bg-rose-500/10 border border-rose-500/30 px-2.5 py-1 text-[10px] font-bold text-rose-300">
          {reviews.length} Active Flags
        </span>
      </div>

      <div className="mt-4 space-y-3">
        {reviews.map((review) => {
          const canAct = canRoleActOnReview(userRole, review.stage)

          return (
            <div
              key={review.id}
              className={[
                'animate-[stageIn_300ms_ease] rounded-xl border bg-white/[0.03] p-3',
                severityTone(review.severity),
              ].join(' ')}
            >
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>{review.id}</span>
                <span className="rounded-full border border-white/15 px-2 py-0.5">
                  {review.kind}
                </span>
              </div>
              <p className="mb-0 mt-2 font-medium text-white">{review.title}</p>
              <p className="mb-0 mt-1 text-sm leading-relaxed text-slate-300">
                {review.message}
              </p>
              <p className="mb-0 mt-2 text-xs text-slate-400">{review.evidence}</p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-slate-400">
                  Confidence {review.confidence}%
                </span>
                {canAct ? (
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => onDecision(`${review.id} -> Accepted`)}
                      className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-xs text-white hover:bg-white/20 transition"
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => onDecision(`${review.id} -> Edited & Accepted`)}
                      className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-xs text-white hover:bg-white/20 transition"
                    >
                      Edit & Accept
                    </button>
                    <button
                      onClick={() => onDecision(`${review.id} -> Rejected`)}
                      className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-xs text-white hover:bg-white/20 transition"
                    >
                      Reject
                    </button>
                  </div>
                ) : (
                  <span className="rounded-full border border-amber-300/30 bg-amber-400/10 px-2.5 py-1 text-xs text-amber-200">
                    Read Only — Assigned to {getRoleLabel(review.stage as UserRole)}
                  </span>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </article>
  )
}

