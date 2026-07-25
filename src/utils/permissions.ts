import type { UserRole } from '../types/user'
import type { StageKey } from '../types/workflow'

export const roleOwnerMap: Record<UserRole, 'Writer' | 'Editor' | 'Creative Director'> = {
  writer: 'Writer',
  editor: 'Editor',
  director: 'Creative Director',
}

export function canRoleReviewSection(
  userRole: UserRole,
  sectionOwner: 'Writer' | 'Editor' | 'Creative Director'
): boolean {
  if (userRole === 'director') return true
  return roleOwnerMap[userRole] === sectionOwner
}

export function canRoleActOnReview(userRole: UserRole, reviewStage: StageKey): boolean {
  if (userRole === 'director') return true
  return userRole === reviewStage
}

export function getRoleLabel(role: UserRole): string {
  return roleOwnerMap[role]
}
