import { useState, useRef } from 'react'

type Props = {
  onRunAI: (promptText: string, attachedFile?: { name: string; type: string; size: string }) => void
}

type SupportedFormat = 'mp3' | 'txt' | 'docx' | 'pdf'

type FormatConfig = {
  extension: SupportedFormat
  label: string
  icon: string
  color: string
}

const supportedFormats: FormatConfig[] = [
  { extension: 'mp3', label: 'Audio (.mp3)', icon: '🎵', color: 'text-rose-400' },
  { extension: 'txt', label: 'Text (.txt)', icon: '📄', color: 'text-teal-300' },
  { extension: 'docx', label: 'Word (.docx)', icon: '📝', color: 'text-sky-300' },
  { extension: 'pdf', label: 'PDF (.pdf)', icon: '📕', color: 'text-amber-300' },
]

/*
const quickActions = [
  { label: '✨ Generate Story Architecture', prompt: 'Generate full episodic story architecture with character intent and timeline.' },
  { label: '✨ Check Timeline Continuity', prompt: 'Analyze temporal timeline continuity, pacing, and scene transition gaps.' },
  { label: '✨ Compute Audio Cast Envelope', prompt: 'Calculate voice cast requirement envelope and sound design envelope.' },
  { label: '✨ Analyze Character Trust Arc', prompt: 'Evaluate character motivation alignment and emotional conflict dynamics.' },
]

const sampleFiles = [
  { name: 'Episode12_Audio_Draft.mp3', size: '14.2 MB', type: 'mp3' },
  { name: 'Arjun_Meera_Script.docx', size: '2.4 MB', type: 'docx' },
  { name: 'Harbor_Transit_Timeline.pdf', size: '1.8 MB', type: 'pdf' },
  { name: 'Author_Intent_Notes.txt', size: '120 KB', type: 'txt' },
]
*/

const pipelineSteps = [
  'Transcribing & Analyzing Prompt + Attached File Content...',
  'Extracting Character Entities, Intent & Backstory Objects...',
  'Detecting Temporal Timeline Gaps & Scene Beat Escalation...',
  'Generating Story Blueprint Architecture & AI Stage Reviews...',
]

export function AIPromptBar({ onRunAI }: Props) {
  const [promptText, setPromptText] = useState('')
  const [attachedFile, setAttachedFile] = useState<{ name: string; size: string; type: string } | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const fileInputRef = useRef<HTMLInputElement>(null)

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
    <div className="mx-auto max-w-3xl py-12 space-y-8 animate-[fadeIn_300ms_ease]">
      {/* Title */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
          What story would you like to build today?
        </h1>
        <p className="text-sm text-slate-400">
          Type your directive or attach script/audio files to generate your story architecture.
        </p>
      </div>

      {/* Processing State */}
      {isProcessing ? (
        <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-8 text-center space-y-4 shadow-xl animate-[stageIn_300ms_ease]">
          <div className="relative mx-auto h-12 w-12 grid place-items-center">
            <div className="absolute inset-0 rounded-full border-2 border-rose-500/20 border-t-rose-500 animate-spin" />
            <span className="text-lg">⚡</span>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-rose-400">
              Step {currentStepIndex + 1} of 4 • AI Processing
            </p>
            <h3 className="mt-1 text-sm font-semibold text-white">
              {pipelineSteps[currentStepIndex]}
            </h3>
          </div>

          <div className="mx-auto w-full max-w-sm bg-white/10 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-rose-500 via-amber-400 to-teal-300 h-full transition-all duration-500"
              style={{ width: `${((currentStepIndex + 1) / 4) * 100}%` }}
            />
          </div>
        </div>
      ) : (
        /* Minimalist Prompt Box */
        <div className="space-y-5">
          <div className="rounded-2xl border border-white/15 bg-slate-900/80 p-4 shadow-2xl transition focus-within:border-white/35">
            {/* Textarea */}
            <textarea
              rows={3}
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              placeholder="Ask EpisodeX AI to generate story architecture, analyze scene pacing, evaluate character intent, or attach files below..."
              className="w-full bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none leading-relaxed resize-none"
            />

            {/* Attached File Pill */}
            {attachedFile && formatConfig && (
              <div className="mb-3 flex items-center justify-between rounded-xl border border-white/15 bg-slate-950/80 px-3 py-1.5">
                <div className="flex items-center gap-2 text-xs">
                  <span>{formatConfig.icon}</span>
                  <span className="font-semibold text-white">{attachedFile.name}</span>
                  <span className="text-[10px] text-slate-400 font-mono">({attachedFile.size})</span>
                </div>
                <button
                  type="button"
                  onClick={() => setAttachedFile(null)}
                  className="text-xs text-slate-400 hover:text-white px-1"
                >
                  ✕
                </button>
              </div>
            )}

            {/* Bottom Controls */}
            <div className="flex items-center justify-between pt-3 border-t border-white/10">
              <div>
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
                  className="rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/10 transition flex items-center gap-1.5"
                >
                  <span>📎 Attach File</span>
                  <span className="text-[10px] text-slate-400">(.mp3 / .txt / .docx / .pdf)</span>
                </button>
              </div>

              <button
                type="button"
                disabled={!promptText.trim() && !attachedFile}
                onClick={handleRun}
                className={[
                  'rounded-xl px-4 py-1.5 text-xs font-bold transition shadow',
                  promptText.trim() || attachedFile
                    ? 'bg-gradient-to-r from-rose-500 to-amber-400 text-slate-950 hover:brightness-110'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed',
                ].join(' ')}
              >
                ⚡ Run AI Engine →
              </button>
            </div>
          </div>

          {/* Directives & Samples (Commented out for minimalist simplicity) */}
          {/*
          <div className="space-y-3">
            <div className="flex flex-wrap justify-center gap-1.5">
              {quickActions.map((qa) => (
                <button
                  key={qa.label}
                  type="button"
                  onClick={() => setPromptText(qa.prompt)}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-slate-300 hover:border-white/25 hover:bg-white/10 transition"
                >
                  {qa.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-1.5 text-xs text-slate-400">
              <span className="py-0.5">Demo Files:</span>
              {sampleFiles.map((sf) => (
                <button
                  key={sf.name}
                  type="button"
                  onClick={() => setAttachedFile(sf)}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-xs text-slate-300 hover:border-teal-400/40 hover:bg-teal-500/10 hover:text-teal-200 transition"
                >
                  📎 {sf.name}
                </button>
              ))}
            </div>
          </div>
          */}
        </div>
      )}
    </div>
  )
}
