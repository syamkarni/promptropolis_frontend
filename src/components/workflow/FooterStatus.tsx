type Props = {
  stageLabel: string
  stageTitle: string
  decisions: string[]
}

export function FooterStatus({ stageLabel, stageTitle, decisions }: Props) {
  return (
    <section className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
      <article className="glass rounded-xl p-4">
        <p className="m-0 text-xs uppercase tracking-[0.14em] text-slate-400">
          Current Stage
        </p>
        <p className="m-0 mt-2 text-sm text-slate-200">
          {stageLabel}: {stageTitle}
        </p>
      </article>
      <article className="glass rounded-xl p-4">
        <p className="m-0 text-xs uppercase tracking-[0.14em] text-slate-400">
          Approval Progress
        </p>
        <p className="m-0 mt-2 text-sm text-slate-200">
          Writer Approved | Editor Reviewing | Director Pending
        </p>
      </article>
      <article className="glass rounded-xl p-4">
        <p className="m-0 text-xs uppercase tracking-[0.14em] text-slate-400">
          Recent Decisions
        </p>
        <ul className="mb-0 mt-2 pl-4 text-sm text-slate-200">
          {decisions.length === 0 ? (
            <li>No decisions yet</li>
          ) : (
            decisions.map((decision) => <li key={decision}>{decision}</li>)
          )}
        </ul>
      </article>
    </section>
  )
}
