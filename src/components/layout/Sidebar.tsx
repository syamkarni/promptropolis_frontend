import type { UserRole } from '../../types/user'

type SidebarItem = {
  id: string
  label: string
  count?: number
}

type SidebarProps = {
  roleLabel: string
  role: UserRole
  activeItem: string
  items: SidebarItem[]
  onSelect: (id: string) => void
}

export function Sidebar({ roleLabel, role, activeItem, items, onSelect }: SidebarProps) {
  return (
    <aside className="glass h-fit rounded-3xl p-5 border border-white/15 shadow-xl xl:sticky xl:top-24 space-y-5">
      {/* Role Console Header */}
      <div>
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-rose-400">
            Studio Navigation
          </p>
        </div>
        <h2 className="mt-1 text-lg font-extrabold text-white tracking-tight">{roleLabel} View</h2>
        <p className="mt-0.5 text-[11px] text-slate-300">
          {role === 'writer' && 'Creative Intent & Story Truth'}
          {role === 'editor' && 'Narrative Pacing & Quality'}
          {role === 'director' && 'Executive Strategy & Release'}
        </p>
      </div>

      {/* Feature Menu Navigation */}
      <nav className="space-y-1.5">
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-1 mb-2">
          Studio Workspaces:
        </p>
        {items.map((item) => {
          const isActive = activeItem === item.id

          return (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              className={[
                'w-full flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-all duration-200',
                isActive
                  ? 'border-white/40 bg-white/15 text-white font-semibold shadow-md translate-x-1'
                  : 'border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/30 hover:bg-white/[0.06]',
              ].join(' ')}
            >
              <span className="truncate">{item.label}</span>
              {typeof item.count === 'number' ? (
                <span
                  className={[
                    'rounded-full px-2 py-0.5 text-[10px] font-bold border ml-2 shrink-0',
                    isActive
                      ? 'border-rose-400/50 bg-rose-500/20 text-rose-200'
                      : 'border-white/20 bg-white/5 text-slate-300',
                  ].join(' ')}
                >
                  {item.count}
                </span>
              ) : null}
            </button>
          )
        })}
      </nav>
    </aside>
  )
}
