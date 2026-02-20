const TONES = [
  'Bold',
  'Storytelling',
  'Contrarian',
  'Humorous',
  'Premium',
  'Minimal',
]

function InputSection({
  topic,
  tone,
  loading,
  onTopicChange,
  onToneChange,
  onSubmit,
}) {
  return (
    <section className="rounded-3xl border border-white/15 bg-white/10 p-5 shadow-glass backdrop-blur-xl sm:p-7">
      <div className="space-y-5">
        <label className="block space-y-2">
          <span className="text-xs uppercase tracking-[0.2em] text-cyan-200">
            Topic Input
          </span>
          <textarea
            value={topic}
            onChange={(event) => onTopicChange(event.target.value)}
            placeholder="Example: Time management for students, but make it addictive..."
            className="min-h-32 w-full resize-y rounded-2xl border border-white/15 bg-slate-950/60 px-4 py-3 text-sm text-slate-100 outline-none ring-cyan-300/40 transition focus:ring-2"
          />
        </label>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <label className="block w-full max-w-xs space-y-2">
            <span className="text-xs uppercase tracking-[0.2em] text-cyan-200">
              Tone
            </span>
            <select
              value={tone}
              onChange={(event) => onToneChange(event.target.value)}
              className="w-full rounded-xl border border-white/15 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 outline-none ring-cyan-300/40 transition focus:ring-2"
            >
              {TONES.map((toneOption) => (
                <option value={toneOption} key={toneOption}>
                  {toneOption}
                </option>
              ))}
            </select>
          </label>

          <button
            onClick={onSubmit}
            disabled={loading}
            className="rounded-xl bg-gradient-to-r from-cyan-400 to-fuchsia-400 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? 'Generating...' : 'Generate Viral Script'}
          </button>
        </div>
      </div>
    </section>
  )
}

export default InputSection
