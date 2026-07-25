import { useMemo, useState } from 'react'
import { RoleLogin } from './components/auth/RoleLogin'
import { HomePage } from './pages/HomePage'
import type { RoleMeta, UserRole } from './types/user'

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
  const [activeRole, setActiveRole] = useState<UserRole | null>('director')

  const roleMeta = useMemo(
    () => roles.find((item) => item.key === activeRole) ?? roles[2],
    [activeRole]
  )

  if (!activeRole) {
    return <RoleLogin roles={roles} onLogin={setActiveRole} />
  }

  return (
    <HomePage
      role={activeRole}
      roleMeta={roleMeta}
      onLogout={() => setActiveRole(null)}
    />
  )
}

export default App
