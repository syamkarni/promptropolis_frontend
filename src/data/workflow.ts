import type { BlueprintSection, Stage, StageReview } from '../types/workflow'

export const stages: Stage[] = [
  {
    key: 'writer',
    role: 'Writer',
    title: 'Creative foundation and author intent',
    aiQuestion: 'Is the creative intention represented correctly?',
    accent: 'from-teal-300 to-cyan-400',
  },
  {
    key: 'editor',
    role: 'Editor',
    title: 'Narrative quality and consistency',
    aiQuestion: 'Is the story logically and narratively strong?',
    accent: 'from-sky-300 to-indigo-400',
  },
  {
    key: 'director',
    role: 'Creative Director',
    title: 'Strategic, production and release approval',
    aiQuestion: 'Is this episode worth producing and release-ready?',
    accent: 'from-orange-300 to-amber-400',
  },
]

export const blueprintSections: BlueprintSection[] = [
  {
    id: 'characters',
    name: 'Characters',
    owner: 'Writer',
    status: 'Editor Reviewing',
    issues: 1,
    version: 4,
    locked: false,
    summary:
      'Arjun and Meera carry the episode conflict. Two assumptions are pending writer intent.',
  },
  {
    id: 'timeline',
    name: 'Timeline',
    owner: 'Editor',
    status: 'Editor Reviewing',
    issues: 2,
    version: 3,
    locked: false,
    summary:
      'Two-day gap conflicts with Arjun injury recovery and harbor transit duration.',
  },
  {
    id: 'scene-plan',
    name: 'Scene Plan',
    owner: 'Editor',
    status: 'Revision Requested',
    issues: 3,
    version: 6,
    locked: false,
    summary:
      'Scene 8 escalation lands late. Cliffhanger intensity is below target for thriller pacing.',
  },
  {
    id: 'audio-plan',
    name: 'Audio Production Plan',
    owner: 'Editor',
    status: 'Editor Reviewing',
    issues: 1,
    version: 2,
    locked: false,
    summary:
      'Voice cast count and SFX density exceed budget envelope for this series tier.',
  },
  {
    id: 'quality',
    name: 'Quality Report',
    owner: 'Editor',
    status: 'Editor Approved',
    issues: 0,
    version: 5,
    locked: true,
    summary:
      'Continuity and dialogue metrics passed threshold after selective regeneration.',
  },
  {
    id: 'release-readiness',
    name: 'Release Readiness',
    owner: 'Creative Director',
    status: 'Director Reviewing',
    issues: 1,
    version: 1,
    locked: false,
    summary:
      'Episode 12 finale alignment, programming window placement, and demographic targeting approval.',
  },
]

export const reviews: StageReview[] = [
  {
    id: 'REV-204',
    stage: 'editor',
    kind: 'Issue',
    severity: 'high',
    title: 'Continuity conflict in Scene 4',
    message:
      'Arjun enters the abandoned house alone despite being unable to walk after Episode 11 injury.',
    evidence:
      'Episode 11 fracture record + current timeline indicates only two days elapsed.',
    confidence: 96,
  },
  {
    id: 'REV-229',
    stage: 'writer',
    kind: 'Suggestion',
    severity: 'medium',
    title: 'Character ambiguity should be explicit',
    message:
      'Mark Meera trust dynamics as intentionally ambiguous to protect authored tension.',
    evidence: 'Episode 3 + Episode 5 imply opposing motivations.',
    confidence: 84,
  },
  {
    id: 'REV-311',
    stage: 'editor',
    kind: 'Issue',
    severity: 'high',
    title: 'Production load above release tier',
    message:
      'Current script requires 12 voice actors and 31 custom SFX cues, exceeding seasonal cap.',
    evidence: 'Producer estimate vs Q3 release budget envelope.',
    confidence: 91,
  },
  {
    id: 'REV-333',
    stage: 'editor',
    kind: 'Suggestion',
    severity: 'low',
    title: 'Alternative cliffhanger option',
    message:
      'Swap the exposition-heavy final beat with a single unresolved visual cue to increase binge intent.',
    evidence: 'Audience simulator predicts +14% next-episode curiosity in casual listener segment.',
    confidence: 88,
  },
  {
    id: 'REV-401',
    stage: 'director',
    kind: 'Issue',
    severity: 'high',
    title: 'Release window conflict',
    message:
      'Episode 12 finale overlaps with the holiday programming block, risking cannibalization of the Q4 slate.',
    evidence: 'Network calendar vs seasonal release cadence.',
    confidence: 89,
  },
  {
    id: 'REV-402',
    stage: 'director',
    kind: 'Decision',
    severity: 'medium',
    title: 'Audience segment alignment',
    message:
      'Core demographic engagement is below threshold for the thriller tier; recommend repositioning to the drama block.',
    evidence: 'Audience simulator predicts +22% retention in drama segment vs thriller.',
    confidence: 87,
  },
]
