import type { UserRole } from '../../types/user'
import type { WorkspaceDetail } from '../../data/workspaceDetails'
import { canRoleReviewSection } from '../../utils/permissions'

type Props = {
  detail: WorkspaceDetail
  userRole: UserRole
}

export function SectionDetailPanel({ detail, userRole }: Props) {
  const canEdit = canRoleReviewSection(userRole, detail.owner)

  return (
    <article className="glass rounded-2xl p-4">
      <h3 className="m-0 font-semibold text-white">{detail.name}</h3>
      <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-300">
        <span className="rounded-full border border-white/15 px-2 py-1">
          Owner: {detail.owner}
        </span>
        <span className="rounded-full border border-white/15 px-2 py-1">
          Version: {detail.version}
        </span>
        <span
          className={[
            'rounded-full border px-2 py-1',
            canEdit
              ? 'border-teal-300/30 bg-teal-400/10 text-teal-200'
              : 'border-amber-300/30 bg-amber-400/10 text-amber-200',
          ].join(' ')}
        >
          {canEdit ? 'Editable by You' : `Read-Only (${detail.owner})`}
        </span>
      </div>

      <p className="mt-4 leading-relaxed text-slate-300">{detail.summary}</p>

      <div className="mt-4 rounded-xl border border-white/15 bg-white/[0.03] p-4">
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-teal-300">
          {detail.objectTitle}
        </p>
        <p className="mt-3 whitespace-pre-line font-mono text-sm leading-7 text-slate-200">
          statement: {detail.details.statement}
          {'\n'}type: {detail.details.type}
          {'\n'}evidence: {detail.details.evidence}
          {'\n'}confidence: {detail.details.confidence}%
          {'\n'}status: {detail.details.status}
        </p>
        {canEdit ? (
          <div className="mt-3 flex flex-wrap gap-2">
            <button className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs text-white hover:bg-white/20 transition">
              Confirm
            </button>
            <button className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs text-white hover:bg-white/20 transition">
              Edit
            </button>
            <button className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs text-white hover:bg-white/20 transition">
              Reject
            </button>
            <button className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs text-white hover:bg-white/20 transition">
              Ambiguous
            </button>
          </div>
        ) : (
          <div className="mt-3 rounded-lg border border-amber-300/20 bg-amber-400/10 px-3 py-2 text-xs text-amber-200">
            Read-only mode — You are logged in as {userRole.toUpperCase()}. Only {detail.owner} can modify this item.
          </div>
        )}
      </div>
    </article>
  )
}


