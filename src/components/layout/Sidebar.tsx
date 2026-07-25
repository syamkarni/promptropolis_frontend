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
    <aside className="glass h-fit rounded-2xl p-4.5 border border-white/15 shadow-xl xl:sticky xl:top-24">
      <div className="flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-rose-400 animate-ping" />
        <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-rose-400">
          Command Console
        </p>
      </div>
      <h2 className="mt-2 text-xl font-extrabold text-white tracking-tight">{roleLabel} Console</h2>
      <p className="mt-1 text-xs leading-relaxed text-slate-300">
        {role === 'writer' && 'Creative intent, character dynamics & story truth'}
        {role === 'editor' && 'Narrative continuity, pacing & quality assurance'}
        {role === 'director' && 'Executive strategy, demographic fit & greenlighting'}
      </p>

      <nav className="mt-5 grid grid-cols-1 gap-2 md:grid-cols-2 xl:grid-cols-1">
        {items.map((item) => {
          const isActive = activeItem === item.id

          return (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              className={[
                'flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-all duration-200',
                isActive
                  ? 'border-white/40 bg-white/10 text-white font-semibold shadow-md translate-x-0.5'
                  : 'border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/30 hover:bg-white/[0.06]',
              ].join(' ')}
            >
              <span>{item.label}</span>
              {typeof item.count === 'number' ? (
                <span
                  className={[
                    'rounded-full px-2 py-0.5 text-[10px] font-bold border',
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
