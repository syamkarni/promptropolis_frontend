import { useMemo, useState } from 'react'
import { Navbar } from '../components/layout/Navbar'
import { Sidebar } from '../components/layout/Sidebar'
import { Hero } from '../components/landing/Hero'
import { AIPromptBar } from '../components/workflow/AIPromptBar'
import { StageTracker } from '../components/workflow/StageTracker'
import { BlueprintPanel } from '../components/workflow/BlueprintPanel'
import { SectionDetailPanel } from '../components/workflow/SectionDetailPanel'
import { AIReviewPanel } from '../components/workflow/AIReviewPanel'
import { FooterStatus } from '../components/workflow/FooterStatus'
import { blueprintSections, reviews, stages } from '../data/workflow'
import { workspaceDetails } from '../data/workspaceDetails'
import type { RoleMeta, UserRole } from '../types/user'

type HomePageProps = {
  role: UserRole
  roleMeta: RoleMeta
  onLogout: () => void
}

const roleStageIndex: Record<UserRole, number> = {
  writer: 0,
  editor: 1,
  director: 2,
}

const roleSidebarItems: Record<UserRole, Array<{ id: string; label: string; count?: number }>> = {
  writer: [
    { id: 'overview', label: 'Writer Overview' },
    { id: 'characters', label: 'Character Intent', count: 2 },
    { id: 'assumptions', label: 'Assumptions Review', count: 5 },
    { id: 'scene-plan', label: 'Scene Blueprint', count: 3 },
  ],
  editor: [
    { id: 'overview', label: 'Editorial Overview' },
    { id: 'timeline', label: 'Continuity & Timeline', count: 4 },
    { id: 'audio-plan', label: 'Audio Production Plan', count: 1 },
    { id: 'quality', label: 'Quality Report' },
  ],
  director: [
    { id: 'overview', label: 'Director Overview' },
    { id: 'release-readiness', label: 'Release Readiness', count: 1 },
    { id: 'audience', label: 'Audience Simulator', count: 2 },
  ],
}

export function HomePage({ role, roleMeta, onLogout }: HomePageProps) {
  const [stageIndex, setStageIndex] = useState(roleStageIndex[role])
  const [activeSectionId, setActiveSectionId] = useState('characters')
  const [activeSidebarItem, setActiveSidebarItem] = useState('overview')
  const [decisions, setDecisions] = useState<string[]>([])
  const [isPromptBarOpen, setIsPromptBarOpen] = useState(false)
  const [generatedBanner, setGeneratedBanner] = useState<string | null>(null)

  const currentStageIndex = role === 'director' ? stageIndex : roleStageIndex[role]
  const stage = stages[currentStageIndex]

  const roleSections = useMemo(() => {
    if (role === 'director') return blueprintSections
    if (role === 'writer') return blueprintSections.filter((item) => item.owner === 'Writer')
    if (role === 'editor') return blueprintSections.filter((item) => item.owner === 'Editor')
    return blueprintSections
  }, [role])

  const section =
    roleSections.find((item) => item.id === activeSectionId) ??
    roleSections[0] ??
    blueprintSections[0]

  const activeDetail =
    workspaceDetails[activeSidebarItem] ??
    workspaceDetails[section.id] ??
    workspaceDetails['overview']

  const blockingIssues = useMemo(
    () => roleSections.reduce((sum, item) => sum + item.issues, 0),
    [roleSections]
  )

  const stageReviews = useMemo(() => {
    if (role === 'director') {
      return reviews.filter((review) => review.stage === stage.key)
    }
    return reviews.filter((review) => review.stage === role)
  }, [role, stage.key])

  function handleSidebarSelect(id: string) {
    setActiveSidebarItem(id)
    const matchingSection = roleSections.find((s) => s.id === id)
    if (matchingSection) {
      setActiveSectionId(matchingSection.id)
    }
  }

  function handleSectionSelect(id: string) {
    setActiveSectionId(id)
    const matchingSidebarItem = sidebarItems.find((item) => item.id === id)
    if (matchingSidebarItem) {
      setActiveSidebarItem(matchingSidebarItem.id)
    }
  }

  function addDecision(item: string) {
    setDecisions((previous) => [item, ...previous].slice(0, 5))
  }

  function handleRunAI(promptText: string, attachedFile?: { name: string; type: string; size: string }) {
    if (attachedFile) {
      setGeneratedBanner(
        `⚡ Story Architecture successfully generated from ${attachedFile.name} (${attachedFile.type.toUpperCase()}) with prompt "${promptText}"! All blueprint sections & AI reviews updated.`
      )
    } else {
      setGeneratedBanner(
        `⚡ Story Architecture successfully generated from AI directive "${promptText}"! All blueprint sections & AI reviews updated.`
      )
    }
  }

  const sidebarItems = roleSidebarItems[role]

  return (
    <main className="relative mx-auto w-[min(1320px,calc(100vw-1rem))] py-4 md:w-[min(1320px,calc(100vw-2rem))]">
      <div className="pointer-events-none fixed -left-24 -top-24 h-72 w-72 animate-[floatOrb_16s_ease-in-out_infinite] rounded-full bg-teal-300/20 blur-3xl" />
      <div className="pointer-events-none fixed -right-24 bottom-0 h-72 w-72 animate-[floatOrb_16s_ease-in-out_infinite] rounded-full bg-rose-400/20 blur-3xl [animation-delay:-8s]" />

      <Navbar
        roleLabel={roleMeta.label}
        onLogout={onLogout}
        onOpenPromptBar={() => setIsPromptBarOpen(true)}
      />

      {generatedBanner && (
        <div className="animate-[stageIn_300ms_ease] mt-4 flex items-center justify-between rounded-2xl border border-rose-500/40 bg-gradient-to-r from-rose-500/20 via-amber-500/10 to-teal-500/20 p-4 text-xs font-semibold text-white shadow-lg">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-rose-400 animate-ping" />
            <span>{generatedBanner}</span>
          </div>
          <button
            onClick={() => setGeneratedBanner(null)}
            className="rounded-full bg-white/10 px-2.5 py-1 text-slate-300 hover:bg-white/20"
          >
            Dismiss
          </button>
        </div>
      )}

      <section className="mt-4 grid grid-cols-1 gap-3 xl:grid-cols-[270px_minmax(0,1fr)]">
        <Sidebar
          roleLabel={roleMeta.label}
          role={role}
          activeItem={activeSidebarItem}
          items={sidebarItems}
          onSelect={handleSidebarSelect}
        />

        <div>
          <Hero stage={stage} blockingIssues={blockingIssues} />
          <StageTracker
            stages={stages}
            activeIndex={currentStageIndex}
            onChange={setStageIndex}
            userRole={role}
          />

          <section className="mt-4 grid grid-cols-1 gap-3 2xl:grid-cols-[0.95fr_1.3fr_1.2fr]">
            <BlueprintPanel
              sections={roleSections}
              userRole={role}
              activeId={section.id}
              onSelect={handleSectionSelect}
            />
            <SectionDetailPanel detail={activeDetail} userRole={role} />
            <AIReviewPanel reviews={stageReviews} userRole={role} onDecision={addDecision} />
          </section>

          <FooterStatus
            stageLabel={stage.role}
            stageTitle={stage.title}
            decisions={decisions}
          />
        </div>
      </section>

      <AIPromptBar
        isOpen={isPromptBarOpen}
        onClose={() => setIsPromptBarOpen(false)}
        onRunAI={handleRunAI}
      />
    </main>
  )
}
