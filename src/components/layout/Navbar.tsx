type NavbarProps = {
  roleLabel: string
  onLogout: () => void
  onOpenPromptBar?: () => void
}

export function Navbar({ roleLabel, onLogout, onOpenPromptBar }: NavbarProps) {
  return (
    <header className="glass sticky top-4 z-30 rounded-2xl border border-white/15 shadow-2xl backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4 px-5 py-3.5">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-rose-500 via-orange-400 to-amber-300 text-slate-950 font-black text-lg shadow-[0_0_25px_rgba(244,63,94,0.5)]">
            X
          </div>
          <div>
            <div className="flex items-center gap-2">
              <p className="m-0 text-lg font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                EpisodeX Studio
              </p>
              <span className="flex items-center gap-1 rounded-full bg-emerald-400/10 px-2 py-0.5 text-[10px] font-bold text-emerald-300 border border-emerald-400/30">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                LIVE AI ENGINE
              </span>
            </div>
            <p className="m-0 text-xs font-medium text-slate-300">
              Role-Aware Story Production & Neural Intelligence
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {onOpenPromptBar && (
            <button
              onClick={onOpenPromptBar}
              className="rounded-full bg-gradient-to-r from-rose-500 via-orange-500 to-amber-400 px-4 py-2 text-xs font-extrabold text-slate-950 shadow-[0_0_20px_rgba(244,63,94,0.35)] hover:brightness-110 transition-all hover:-translate-y-0.5 active:scale-95 flex items-center gap-1.5"
            >
              <span>⚡ AI Copilot / Prompt + Attachment</span>
            </button>
          )}
          <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white shadow-inner">
            👤 {roleLabel}
          </span>
          <button
            onClick={onLogout}
            className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-200 transition hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/15"
          >
            Switch Role
          </button>
        </div>
      </div>
    </header>
  )
}
