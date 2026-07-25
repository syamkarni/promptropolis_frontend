export type StageKey = 'writer' | 'editor' | 'director'

export type SectionStatus =
  | 'AI Generated'
  | 'Writer Reviewing'
  | 'Writer Approved'
  | 'Editor Reviewing'
  | 'Revision Requested'
  | 'Editor Approved'
  | 'Director Reviewing'
  | 'Director Approved'
  | 'Locked'

export type BlueprintSection = {
  id: string
  name: string
  owner: 'Writer' | 'Editor' | 'Creative Director'
  status: SectionStatus
  issues: number
  version: number
  locked: boolean
  summary: string
}

export type Stage = {
  key: StageKey
  role: 'Writer' | 'Editor' | 'Creative Director'
  title: string
  aiQuestion: string
  accent: string
}

export type StageReview = {
  id: string
  stage: StageKey
  kind: 'Issue' | 'Suggestion' | 'Comment' | 'Decision'
  severity: 'high' | 'medium' | 'low'
  title: string
  message: string
  evidence: string
  confidence: number
}
