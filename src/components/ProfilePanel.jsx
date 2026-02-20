function ProfilePanel({ profile, setProfile }) {
  const updateField = (field, value) => {
    setProfile((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <aside className="h-fit rounded-3xl border border-white/10 bg-white/5 p-5 shadow-glass backdrop-blur-xl sm:p-6">
      <p className="text-xs uppercase tracking-[0.22em] text-sky-300">Your Profile</p>
      <h2 className="mt-2 font-display text-2xl text-white">Personalization Inputs</h2>
      <p className="mt-2 text-sm text-slate-300">
        Better inputs give better recommendations.
      </p>

      <div className="mt-5 space-y-4">
        <label className="block space-y-2">
          <span className="text-xs uppercase tracking-[0.18em] text-slate-300">Interests</span>
          <textarea
            value={profile.interests}
            onChange={(event) => updateField('interests', event.target.value)}
            className="min-h-[64px] w-full resize-y rounded-xl border border-white/15 bg-slate-950/70 px-3 py-2 text-sm text-white outline-none ring-sky-300/40 focus:ring-2"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-xs uppercase tracking-[0.18em] text-slate-300">Background</span>
          <textarea
            value={profile.background}
            onChange={(event) => updateField('background', event.target.value)}
            className="min-h-[64px] w-full resize-y rounded-xl border border-white/15 bg-slate-950/70 px-3 py-2 text-sm text-white outline-none ring-sky-300/40 focus:ring-2"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-xs uppercase tracking-[0.18em] text-slate-300">Weekly Hours</span>
          <input
            value={profile.weeklyHours}
            onChange={(event) => updateField('weeklyHours', event.target.value)}
            className="w-full rounded-xl border border-white/15 bg-slate-950/70 px-3 py-2 text-sm text-white outline-none ring-sky-300/40 focus:ring-2"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-xs uppercase tracking-[0.18em] text-slate-300">Target Timeline</span>
          <input
            value={profile.timeline}
            onChange={(event) => updateField('timeline', event.target.value)}
            className="w-full rounded-xl border border-white/15 bg-slate-950/70 px-3 py-2 text-sm text-white outline-none ring-sky-300/40 focus:ring-2"
          />
        </label>
      </div>
    </aside>
  )
}

export default ProfilePanel
