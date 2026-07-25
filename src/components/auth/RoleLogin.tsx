import { useState } from 'react'
import { login } from '../../api/auth'
import type { ApiUser } from '../../types/auth'
import type { RoleMeta, UserRole } from '../../types/user'

type RoleLoginProps = {
  roles: RoleMeta[]
  onLogin: (user: ApiUser) => void
}

const defaultRoleCredentials: Record<UserRole, { email: string; pass: string }> = {
  director: { email: 'director@promptropolis.ai', pass: 'DirectorPass2026!' },
  editor: { email: 'editor@promptropolis.ai', pass: 'EditorPass2026!' },
  writer: { email: 'writer@promptropolis.ai', pass: 'WriterPass2026!' },
}

export function RoleLogin({ roles, onLogin }: RoleLoginProps) {
  const [selectedRole, setSelectedRole] = useState<UserRole>('director')
  const [email, setEmail] = useState(defaultRoleCredentials.director.email)
  const [password, setPassword] = useState(defaultRoleCredentials.director.pass)
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [forgotMsg, setForgotMsg] = useState(false)
  const [loginError, setLoginError] = useState<string | null>(null)

  const activeRoleMeta = roles.find((r) => r.key === selectedRole) ?? roles[2]

  function handleRoleChange(roleKey: UserRole) {
    setSelectedRole(roleKey)
    setEmail(defaultRoleCredentials[roleKey].email)
    setPassword(defaultRoleCredentials[roleKey].pass)
    setForgotMsg(false)
    setLoginError(null)
  }

  async function submitCredentials(credentials: { email: string; password: string }) {
    setIsSubmitting(true)
    setLoginError(null)
    try {
      const user = await login(credentials, rememberMe)
      onLogin(user)
    } catch (error) {
      setLoginError(error instanceof Error ? error.message : 'Unable to sign in. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    void submitCredentials({ email, password })
  }

  function handleQuickLogin(roleKey: UserRole) {
    handleRoleChange(roleKey)
    const credentials = defaultRoleCredentials[roleKey]
    void submitCredentials({ email: credentials.email, password: credentials.pass })
  }

  return (
    <main className="relative mx-auto flex min-h-screen w-[min(1120px,calc(100vw-1rem))] items-center justify-center py-10 md:w-[min(1120px,calc(100vw-2rem))]">
      {/* Background Animated Ambient Orbs */}
      <div className="pointer-events-none fixed -left-32 -top-32 h-96 w-96 animate-[floatOrb_18s_ease-in-out_infinite] rounded-full bg-teal-400/20 blur-3xl" />
      <div className="pointer-events-none fixed -right-32 bottom-0 h-96 w-96 animate-[floatOrb_18s_ease-in-out_infinite] rounded-full bg-amber-400/20 blur-3xl [animation-delay:-9s]" />

      <section className="glass relative grid w-full grid-cols-1 overflow-hidden rounded-3xl border border-white/20 shadow-2xl lg:grid-cols-12">
        {/* Left Side: Role Selector & Info */}
        <div className="relative flex flex-col justify-between p-6 md:p-10 lg:col-span-5 lg:border-r lg:border-white/10">
          <div className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-teal-400/15 blur-3xl" />

          <div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-teal-400 animate-pulse" />
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-teal-300">
                Promptropolis AI Access
              </p>
            </div>
            <h1 className="mt-3 text-2xl font-bold leading-tight text-white md:text-4xl">
              Production Sign-In Portal
            </h1>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              Select your role to access your dedicated studio console and interactive project blueprint.
            </p>
          </div>

          {/* Role Selection Cards */}
          <div className="mt-6 space-y-3">
            {roles.map((r) => {
              const isSelected = r.key === selectedRole
              return (
                <button
                  key={r.key}
                  type="button"
                  onClick={() => handleRoleChange(r.key)}
                  className={[
                    'w-full rounded-2xl border p-3.5 text-left transition-all duration-300',
                    isSelected
                      ? 'border-white/40 bg-white/10 shadow-lg translate-x-1'
                      : 'border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.05]',
                  ].join(' ')}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex rounded-full bg-gradient-to-r px-2.5 py-0.5 text-xs font-semibold text-slate-950 ${r.accent}`}
                    >
                      {r.label}
                    </span>
                    {isSelected && (
                      <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                    )}
                  </div>
                  <p className="mt-2 text-xs text-slate-300 leading-relaxed">{r.subtitle}</p>
                </button>
              )
            })}
          </div>

          <div className="mt-6 pt-4 border-t border-white/10 text-xs text-slate-400 flex items-center justify-between">
            <span>Episodic Narrative Engine v2.4</span>
            <span className="text-teal-300 font-medium">Secured SSL</span>
          </div>
        </div>

        {/* Right Side: Interactive Credentials Form */}
        <div className="relative flex flex-col justify-center p-6 md:p-10 lg:col-span-7 bg-slate-950/40">
          <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-amber-400/15 blur-3xl" />

          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-white">
                Sign In as {activeRoleMeta.label}
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Enter your role credentials to authorize session access
              </p>
            </div>
            <div className={`hidden sm:inline-flex rounded-full bg-gradient-to-r px-3 py-1 text-xs font-bold text-slate-950 shadow-md ${activeRoleMeta.accent}`}>
              {activeRoleMeta.label} Mode
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Input */}
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-slate-300 mb-1.5">
                Work Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@promptropolis.ai"
                  className="w-full rounded-xl border border-white/20 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-teal-400 focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-400/20"
                />
                <span className="absolute right-3.5 top-3.5 text-xs text-slate-400">✉</span>
              </div>
            </div>

            {/* Password Input */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-medium uppercase tracking-wider text-slate-300">
                  Account Password
                </label>
                <button
                  type="button"
                  onClick={() => setForgotMsg(!forgotMsg)}
                  className="text-xs text-teal-300 hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full rounded-xl border border-white/20 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-teal-400 focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-400/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 rounded-lg border border-white/10 bg-white/10 px-2 py-1 text-xs text-slate-300 hover:bg-white/20"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {/* Forgot Password Helper Banner */}
            {forgotMsg && (
              <div className="animate-[stageIn_200ms_ease] rounded-xl border border-amber-400/30 bg-amber-400/10 p-3 text-xs text-amber-200">
                Demo password pre-filled. You can click <strong>&quot;Sign In to Workspace&quot;</strong> or choose a role tab on the left to autofill testing credentials.
              </div>
            )}

            {loginError && (
              <div className="animate-[stageIn_200ms_ease] rounded-xl border border-rose-400/30 bg-rose-400/10 p-3 text-xs text-rose-100" role="alert">
                {loginError}
              </div>
            )}

            {/* Remember Me Checkbox */}
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-white/20 bg-slate-900 text-teal-400 focus:ring-teal-400/30"
                />
                <span>Remember this workstation</span>
              </label>
            </div>

            {/* Main Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={[
                'w-full rounded-xl py-3.5 font-semibold text-slate-950 transition-all duration-300 shadow-xl flex items-center justify-center gap-2',
                `bg-gradient-to-r ${activeRoleMeta.accent} hover:brightness-110 active:scale-[0.99]`,
                isSubmitting && 'opacity-70 cursor-wait',
              ].join(' ')}
            >
              {isSubmitting ? (
                <>
                  <span className="h-4 w-4 rounded-full border-2 border-slate-950 border-t-transparent animate-spin" />
                  <span>Authorizing {activeRoleMeta.label}...</span>
                </>
              ) : (
                <span>Sign In to Workspace →</span>
              )}
            </button>
          </form>

          {/* Quick 1-Click Demo Section */}
          <div className="mt-6 pt-5 border-t border-white/10">
            <p className="text-xs uppercase tracking-wider text-slate-400 mb-2.5">
              Instant 1-Click Demo Login:
            </p>
            <div className="grid grid-cols-3 gap-2">
              {roles.map((r) => (
                <button
                  key={r.key}
                  type="button"
                  onClick={() => handleQuickLogin(r.key)}
                  disabled={isSubmitting}
                  className="rounded-xl border border-white/15 bg-white/[0.04] py-2 text-center text-xs text-slate-200 hover:border-white/35 hover:bg-white/10 transition"
                >
                  ⚡ {r.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
