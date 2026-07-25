export type UserRole = 'writer' | 'editor' | 'director'

export type RoleMeta = {
  key: UserRole
  label: 'Writer' | 'Editor' | 'Creative Director'
  subtitle: string
  accent: string
}
