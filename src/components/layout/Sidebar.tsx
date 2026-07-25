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
    <aside className="glass h-fit rounded-2xl p-4 xl:sticky xl:top-24">
      <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Workspace</p>
      <h2 className="mt-2 text-lg font-semibold text-white">{roleLabel} Console</h2>
      <p className="mt-1 text-sm text-slate-300">
        {role === 'writer' && 'Creative intent and story truth'}
        {role === 'editor' && 'Narrative quality and consistency'}
        {role === 'director' && 'Production strategy and release readiness'}
      </p>

      <nav className="mt-4 grid grid-cols-1 gap-2 md:grid-cols-2 xl:grid-cols-1">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onSelect(item.id)}
            className={[
              'flex items-center justify-between rounded-xl border px-3 py-2.5 text-left text-sm transition',
              activeItem === item.id
                ? 'border-white/35 bg-white/10 text-white'
                : 'border-white/15 bg-white/[0.02] text-slate-300 hover:border-white/30',
            ].join(' ')}
          >
            <span>{item.label}</span>
            {typeof item.count === 'number' ? (
              <span className="rounded-full border border-white/20 px-2 py-0.5 text-xs">
                {item.count}
              </span>
            ) : null}
          </button>
        ))}
      </nav>
    </aside>
  )
}
