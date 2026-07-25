type NavbarProps = {
  roleLabel: string
  onLogout: () => void
}

export function Navbar({ roleLabel, onLogout }: NavbarProps) {
  return (
    <header className="glass sticky top-4 z-30 rounded-2xl">
      <div className="flex items-center justify-between gap-4 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-teal-300 to-orange-300 text-slate-900 font-bold shadow-[0_10px_40px_rgba(45,212,191,0.45)]">
            X
          </div>
          <div>
            <p className="m-0 text-white font-semibold">EpisodeX</p>
            <p className="m-0 text-xs text-slate-300">
              Role-aware AI production intelligence
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs text-slate-200">
            {roleLabel}
          </span>
          <button
            onClick={onLogout}
            className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm text-white transition hover:-translate-y-0.5 hover:border-white/35"
          >
            Switch role
          </button>
        </div>
      </div>
    </header>
  )
}
