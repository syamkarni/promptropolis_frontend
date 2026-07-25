export type WorkspaceDetail = {
  id: string
  name: string
  owner: 'Writer' | 'Editor' | 'Creative Director'
  version: number
  locked: boolean
  summary: string
  objectTitle: string
  details: {
    statement: string
    type: string
    evidence: string
    confidence: number
    status: string
  }
}

export const workspaceDetails: Record<string, WorkspaceDetail> = {
  overview: {
    id: 'overview',
    name: 'Workspace Executive Overview',
    owner: 'Creative Director',
    version: 4,
    locked: false,
    summary: 'Active episode synthesis across narrative intent, editorial continuity, and release feasibility.',
    objectTitle: 'Overview Matrix',
    details: {
      statement: 'Episode 12 production lifecycle active',
      type: 'executive_synthesis',
      evidence: 'Writer intent + Editorial quality + Director greenlight',
      confidence: 94,
      status: 'in_review_pipeline',
    },
  },
  characters: {
    id: 'characters',
    name: 'Character Intent & Dynamics',
    owner: 'Writer',
    version: 4,
    locked: false,
    summary: 'Arjun and Meera carry the core episode conflict. Author intent required on trust ambiguity.',
    objectTitle: 'Character Assumption Object',
    details: {
      statement: 'Meera does not trust Arjun',
      type: 'inferred_intent',
      evidence: 'Episode 3, Episode 5 dialogue beats',
      confidence: 84,
      status: 'awaiting_writer_review',
    },
  },
  assumptions: {
    id: 'assumptions',
    name: 'Narrative Assumptions Review',
    owner: 'Writer',
    version: 5,
    locked: false,
    summary: 'AI inferred 5 story assumptions from previous episodes requiring author verification.',
    objectTitle: 'Author Intent Object',
    details: {
      statement: 'Arjun learned harbor key location prior to Episode 12',
      type: 'backstory_assumption',
      evidence: 'Episode 2 off-screen exchange',
      confidence: 91,
      status: 'pending_writer_verification',
    },
  },
  'scene-plan': {
    id: 'scene-plan',
    name: 'Scene Blueprint & Escalation',
    owner: 'Writer',
    version: 6,
    locked: false,
    summary: 'Scene 8 climax escalation lands late. Pacing curve below target threshold for thriller genre.',
    objectTitle: 'Pacing Object',
    details: {
      statement: 'Scene 8 climax intensity peak is delayed by 3.5 minutes',
      type: 'pacing_anomaly',
      evidence: 'Script beat timing vs audience model',
      confidence: 88,
      status: 'revision_requested',
    },
  },
  timeline: {
    id: 'timeline',
    name: 'Continuity & Timeline Check',
    owner: 'Editor',
    version: 3,
    locked: false,
    summary: 'Two-day gap conflicts with Arjun injury recovery and harbor transit duration.',
    objectTitle: 'Continuity Conflict Object',
    details: {
      statement: 'Arjun injury recovery requires 7 days; timeline allows 2 days',
      type: 'temporal_conflict',
      evidence: 'Episode 11 fracture record vs current timeline',
      confidence: 96,
      status: 'editorial_issue_flagged',
    },
  },
  'audio-plan': {
    id: 'audio-plan',
    name: 'Audio Production Plan',
    owner: 'Editor',
    version: 2,
    locked: false,
    summary: 'Voice cast count and SFX density exceed allocated production budget envelope for this series tier.',
    objectTitle: 'Production Envelope Object',
    details: {
      statement: 'Voice cast (12 actors) & SFX (31 cues) exceed Q3 budget tier',
      type: 'budget_exceeded',
      evidence: 'Producer cost model vs Q3 release budget',
      confidence: 91,
      status: 'awaiting_editor_optimization',
    },
  },
  quality: {
    id: 'quality',
    name: 'Quality Report',
    owner: 'Editor',
    version: 5,
    locked: true,
    summary: 'Continuity and dialogue metrics passed threshold after selective AI regeneration.',
    objectTitle: 'Quality Metric Object',
    details: {
      statement: 'Dialogue originality & character voice consistency passed 90% target',
      type: 'quality_validation',
      evidence: 'Automated linguistic parser analysis',
      confidence: 98,
      status: 'editor_approved',
    },
  },
  'release-readiness': {
    id: 'release-readiness',
    name: 'Release Readiness',
    owner: 'Creative Director',
    version: 1,
    locked: false,
    summary: 'Episode 12 finale alignment, programming window placement, and demographic targeting approval.',
    objectTitle: 'Greenlight Object',
    details: {
      statement: 'Episode 12 finale overlaps with holiday block; repositioning advised',
      type: 'schedule_conflict',
      evidence: 'Network calendar vs seasonal release cadence',
      confidence: 89,
      status: 'awaiting_director_decision',
    },
  },
  audience: {
    id: 'audience',
    name: 'Audience Simulator & Demographics',
    owner: 'Creative Director',
    version: 2,
    locked: false,
    summary: 'Predictive audience modeling forecasts higher retention if repositioned to Drama block.',
    objectTitle: 'Audience Model Object',
    details: {
      statement: 'Repositioning from Thriller to Drama block yields +22% viewer retention',
      type: 'predictive_retention',
      evidence: 'Audience simulator 50k run profile',
      confidence: 87,
      status: 'strategic_recommendation',
    },
  },
}
