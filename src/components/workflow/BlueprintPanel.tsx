import type { UserRole } from '../../types/user'
import type { BlueprintSection, SectionStatus } from '../../types/workflow'
import { canRoleReviewSection } from '../../utils/permissions'

type Props = {
  sections: BlueprintSection[]
  userRole: UserRole
  activeId: string
  onSelect: (id: string) => void
}

function statusTone(status: SectionStatus) {
  if (status.includes('Director')) return 'bg-orange-300/20 text-orange-100'
  if (status.includes('Editor')) return 'bg-sky-300/20 text-sky-100'
  if (status.includes('Writer')) return 'bg-teal-300/20 text-teal-100'
  if (status === 'Revision Requested') return 'bg-rose-300/20 text-rose-100'
  if (status === 'Locked') return 'bg-amber-300/20 text-amber-100'
  return 'bg-slate-300/20 text-slate-100'
}

export function BlueprintPanel({ sections, userRole, activeId, onSelect }: Props) {
  const isDirector = userRole === 'director'

  return (
    <aside className="glass rounded-2xl p-4">
      <h3 className="m-0 font-semibold text-white">
        {isDirector ? 'Project Blueprint' : 'Role Blueprint'}
      </h3>
      <p className="m-0 mt-1 text-sm text-slate-300">
        {isDirector ? 'Full project document overview' : 'Your assigned sections'}
      </p>

      <div className="mt-4 space-y-2">
        {sections.map((section) => {
          const isOwner = canRoleReviewSection(userRole, section.owner)

          return (
            <button
              key={section.id}
              onClick={() => onSelect(section.id)}
              className={[
                'w-full rounded-xl border p-3 text-left transition',
                section.id === activeId
                  ? 'border-white/35 bg-white/10'
                  : 'border-white/15 bg-white/[0.03] hover:border-white/30',
              ].join(' ')}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <p className="m-0 font-medium text-white">{section.name}</p>
                  {isOwner && (
                    <span className="rounded-full bg-teal-400/20 px-1.5 py-0.5 text-[10px] text-teal-200">
                      Your Domain
                    </span>
                  )}
                </div>
                <span className="text-xs text-slate-300">{section.issues} issues</span>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <p className="m-0 text-xs text-slate-400">{section.owner}</p>
                <span
                  className={[
                    'rounded-full px-2 py-1 text-[11px]',
                    statusTone(section.status),
                  ].join(' ')}
                >
                  {section.status}
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </aside>
  )
}

