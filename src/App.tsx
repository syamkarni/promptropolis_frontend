import { useEffect, useMemo, useState } from 'react'
import {
  authSessionClearedEvent,
  clearStoredSession,
  getCurrentUser,
  getStoredSession,
  logout,
  refreshAccessToken,
  userRoleFromApiUser,
} from './api/auth'
import { RoleLogin } from './components/auth/RoleLogin'
import { HomePage } from './pages/HomePage'
import type { ApiUser } from './types/auth'
import type { RoleMeta } from './types/user'

const roles: RoleMeta[] = [
  {
    key: 'writer',
    label: 'Writer',
    subtitle: 'Own the creative truth, assumptions, and emotional intent.',
    accent: 'from-teal-300 to-cyan-400',
  },
  {
    key: 'editor',
    label: 'Editor',
    subtitle: 'Validate continuity, pacing, dialogue, and narrative quality.',
    accent: 'from-sky-300 to-indigo-400',
  },
  {
    key: 'director',
    label: 'Creative Director',
    subtitle: 'Approve production strategy, audience fit, and release readiness.',
    accent: 'from-orange-300 to-amber-400',
  },
]

function App() {
  const [user, setUser] = useState<ApiUser | null>(null)
  const [isRestoringSession, setIsRestoringSession] = useState(true)

  useEffect(() => {
    function returnToLogin() {
      setUser(null)
    }

    window.addEventListener(authSessionClearedEvent, returnToLogin)
    return () => window.removeEventListener(authSessionClearedEvent, returnToLogin)
  }, [])

  useEffect(() => {
    let isCurrent = true

    async function restoreSession() {
      if (!getStoredSession()) {
        if (isCurrent) setIsRestoringSession(false)
        return
      }

      try {
        const currentUser = await getCurrentUser()
        if (isCurrent) setUser(currentUser)
      } catch {
        try {
          await refreshAccessToken()
          const currentUser = await getCurrentUser()
          if (isCurrent) setUser(currentUser)
        } catch {
          clearStoredSession()
        }
      } finally {
        if (isCurrent) setIsRestoringSession(false)
      }
    }

    void restoreSession()
    return () => {
      isCurrent = false
    }
  }, [])

  const activeRole = user ? userRoleFromApiUser(user) : null

  const roleMeta = useMemo(
    () => roles.find((item) => item.key === activeRole) ?? roles[2],
    [activeRole]
  )

  if (isRestoringSession) {
    return (
      <main className="flex min-h-screen items-center justify-center text-sm text-slate-300">
        Restoring your workspace…
      </main>
    )
  }

  if (!activeRole) {
    return <RoleLogin roles={roles} onLogin={setUser} />
  }

  async function handleLogout() {
    await logout().catch(() => undefined)
    setUser(null)
  }

  return (
    <HomePage
      role={activeRole}
      roleMeta={roleMeta}
      onLogout={handleLogout}
    />
  )
}

export default App
