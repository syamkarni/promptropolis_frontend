import { useState, useRef } from 'react'

type Props = {
  isOpen: boolean
  onClose: () => void
  onRunAI: (promptText: string, attachedFile?: { name: string; type: string; size: string }) => void
}

type SupportedFormat = 'mp3' | 'txt' | 'docx' | 'pdf'

type FormatConfig = {
  extension: SupportedFormat
  label: string
  icon: string
  color: string
  bg: string
}

const supportedFormats: FormatConfig[] = [
  { extension: 'mp3', label: 'Audio (.mp3)', icon: '🎵', color: 'text-rose-400', bg: 'border-rose-400/30 bg-rose-500/10' },
  { extension: 'txt', label: 'Text (.txt)', icon: '📄', color: 'text-teal-300', bg: 'border-teal-400/30 bg-teal-500/10' },
  { extension: 'docx', label: 'Word (.docx)', icon: '📝', color: 'text-sky-300', bg: 'border-sky-400/30 bg-sky-500/10' },
  { extension: 'pdf', label: 'PDF (.pdf)', icon: '📕', color: 'text-amber-300', bg: 'border-amber-400/30 bg-amber-500/10' },
]

const presetPrompts = [
  '✨ Generate Full Story Architecture',
  '✨ Detect Timeline Continuity Conflicts',
  '✨ Optimize Audio Cast Budget Envelope',
  '✨ Analyze Meera & Arjun Character Trust Arc',
]

const sampleAttachments = [
  { name: 'Episode12_Audio_Draft.mp3', size: '14.2 MB', type: 'mp3' },
  { name: 'Arjun_Meera_Script.docx', size: '2.4 MB', type: 'docx' },
  { name: 'Harbor_Transit_Timeline.pdf', size: '1.8 MB', type: 'pdf' },
  { name: 'Author_Intent_Notes.txt', size: '120 KB', type: 'txt' },
]

const pipelineSteps = [
  'Transcribing & Analyzing Prompt + Attached File Content...',
  'Extracting Character Entities, Intent & Backstory Objects...',
  'Detecting Temporal Timeline Gaps & Scene Beat Escalation...',
  'Generating Story Blueprint Architecture & AI Stage Reviews...',
]

export function AIPromptBar({ isOpen, onClose, onRunAI }: Props) {
  const [promptText, setPromptText] = useState('')
  const [attachedFile, setAttachedFile] = useState<{ name: string; size: string; type: string } | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const fileInputRef = useRef<HTMLInputElement>(null)

  if (!isOpen) return null

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) {
      const ext = file.name.split('.').pop()?.toLowerCase() || 'txt'
      setAttachedFile({
        name: file.name,
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        type: ext,
      })
    }
  }

  function handleRun() {
    if (!promptText.trim() && !attachedFile) return

    setIsProcessing(true)
    setCurrentStepIndex(0)

    const interval = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev >= pipelineSteps.length - 1) {
          clearInterval(interval)
          setTimeout(() => {
            setIsProcessing(false)
            onRunAI(promptText.trim() || 'Generate Full Episode Architecture', attachedFile || undefined)
            onClose()
          }, 600)
          return prev
        }
        return prev + 1
      })
    }, 700)
  }

  const formatConfig = attachedFile
    ? supportedFormats.find((f) => f.extension === attachedFile.type) || supportedFormats[1]
    : null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-[fadeIn_200ms_ease]">
      <div className="glass relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/20 p-6 md:p-8 shadow-2xl">
        <div className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 animate-[floatOrb_16s_ease-in-out_infinite] rounded-full bg-teal-400/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-56 w-56 animate-[floatOrb_16s_ease-in-out_infinite] rounded-full bg-rose-500/15 blur-3xl [animation-delay:-8s]" />

        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-rose-500 animate-ping" />
              <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-rose-400">
                ⚡ AI Neural Copilot & File Attachment
              </p>
            </div>
            <h2 className="mt-1 text-xl font-bold text-white md:text-2xl">
              AI Prompt & Story Architecture Engine
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-slate-300 hover:bg-white/15 transition"
          >
            ✕ Close
          </button>
        </div>

      {/* Processing Animated Pipeline */}
      {isProcessing ? (
        <div className="py-6 text-center space-y-4 animate-[stageIn_300ms_ease]">
          <div className="relative mx-auto h-16 w-16 grid place-items-center">
            <div className="absolute inset-0 rounded-full border-4 border-rose-500/20 border-t-rose-500 animate-spin" />
            <span className="text-xl">⚡</span>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-rose-400">
              Step {currentStepIndex + 1} of 4 • Processing Neural Pipeline
            </p>
            <h3 className="mt-1.5 text-base font-bold text-white">
              {pipelineSteps[currentStepIndex]}
            </h3>
            <p className="mt-1 text-xs text-slate-300 max-w-lg mx-auto">
              {attachedFile && (
                <span className="text-white font-mono mr-2">📎 {attachedFile.name}</span>
              )}
              Prompt: <span className="text-teal-300 italic">&quot;{promptText || 'Generate Story Architecture'}&quot;</span>
            </p>
          </div>

          <div className="mx-auto w-full max-w-md bg-white/10 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-rose-500 via-amber-400 to-teal-300 h-full transition-all duration-500"
              style={{ width: `${((currentStepIndex + 1) / 4) * 100}%` }}
            />
          </div>
        </div>
      ) : (
        /* Prompt Input & Attachment Workspace */
        <div className="space-y-4">
          {/* Main Prompt Textarea Field */}
          <div className="relative">
            <textarea
              rows={2}
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              placeholder="Ask AI to generate story architecture, check temporal continuity, optimize audio cast envelope, or attach script/audio files below..."
              className="w-full rounded-2xl border border-white/20 bg-slate-950/70 p-4 text-sm text-white placeholder-slate-400 transition focus:border-rose-400 focus:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-rose-400/20 leading-relaxed"
            />
            {promptText && (
              <button
                type="button"
                onClick={() => setPromptText('')}
                className="absolute right-3.5 top-3.5 text-xs text-slate-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          {/* Attached File Pill (if attached) */}
          {attachedFile && formatConfig && (
            <div className="flex items-center justify-between rounded-xl border border-white/20 bg-slate-900/90 px-4 py-2.5 animate-[stageIn_200ms_ease]">
              <div className="flex items-center gap-3">
                <span className="text-xl">{formatConfig.icon}</span>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-bold text-white">{attachedFile.name}</p>
                    <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${formatConfig.bg} ${formatConfig.color}`}>
                      {attachedFile.type.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {attachedFile.size} • Attached to AI Prompt Directive
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAttachedFile(null)}
                className="rounded-full bg-white/10 px-2 py-1 text-xs text-slate-300 hover:bg-white/20 hover:text-white"
              >
                Remove File ✕
              </button>
            </div>
          )}

          {/* Quick Preset Prompts & Preset File Attachments */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Quick AI Preset Prompts:
              </p>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Or Attach Demo File:
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2 lg:grid-cols-2">
              {/* Quick Prompts */}
              <div className="flex flex-wrap gap-1.5">
                {presetPrompts.map((qp) => (
                  <button
                    key={qp}
                    type="button"
                    onClick={() => setPromptText(qp.replace('✨ ', ''))}
                    className="rounded-lg border border-white/15 bg-white/[0.04] px-2.5 py-1 text-xs text-slate-300 hover:border-rose-400/40 hover:bg-rose-500/10 hover:text-rose-200 transition"
                  >
                    {qp}
                  </button>
                ))}
              </div>

              {/* Sample Files */}
              <div className="flex flex-wrap gap-1.5">
                {sampleAttachments.map((sf) => (
                  <button
                    key={sf.name}
                    type="button"
                    onClick={() => setAttachedFile(sf)}
                    className="rounded-lg border border-white/15 bg-white/[0.04] px-2.5 py-1 text-xs text-slate-300 hover:border-teal-400/40 hover:bg-teal-500/10 hover:text-teal-200 transition"
                  >
                    📎 {sf.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action Bar Footer */}
          <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {/* Hidden File Input */}
              <input
                ref={fileInputRef}
                type="file"
                accept=".mp3,.txt,.docx,.doc,.pdf"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20 transition flex items-center gap-2 shadow-md"
              >
                <span>📎 Attach File</span>
                <span className="text-[10px] text-slate-400 font-mono">(.mp3 / .txt / .docx / .pdf)</span>
              </button>
            </div>

            <button
              type="button"
              disabled={!promptText.trim() && !attachedFile}
              onClick={handleRun}
              className={[
                'rounded-xl px-6 py-2.5 text-xs font-extrabold transition-all duration-300 shadow-xl flex items-center gap-2',
                promptText.trim() || attachedFile
                  ? 'bg-gradient-to-r from-rose-500 via-orange-500 to-amber-400 text-slate-950 hover:brightness-110 active:scale-95'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed',
              ].join(' ')}
            >
              <span>⚡ Run AI Architecture Engine →</span>
            </button>
          </div>
        </div>
      )}
    </div>
  </div>
)
}
