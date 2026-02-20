import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

function RecommendationPanel({ guidance }) {
  const cardRefs = useRef([])

  useEffect(() => {
    const cards = cardRefs.current.filter(Boolean)
    if (!cards.length) return

    const tween = gsap.fromTo(
      cards,
      { autoAlpha: 0, y: 14 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.45,
        ease: 'power2.out',
        stagger: 0.08,
      },
    )

    return () => tween.kill()
  }, [guidance])

  return (
    <section className="space-y-4">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-glass backdrop-blur-xl sm:p-6">
        <p className="text-xs uppercase tracking-[0.22em] text-sky-300">
          Recommended Career Paths
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {guidance.careerPaths.map((path, index) => (
            <article
              key={`${path.role}-${index}`}
              ref={(element) => {
                cardRefs.current[index] = element
              }}
              className="rounded-2xl border border-white/10 bg-slate-900/70 p-4"
            >
              <h3 className="font-display text-lg text-white">{path.role}</h3>
              <p className="mt-2 text-sm text-slate-300">{path.fitReason}</p>
              <p className="mt-3 text-xs text-emerald-300">{path.salaryRange}</p>
              <p className="mt-1 text-xs text-sky-300">Demand: {path.demandLevel}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-glass backdrop-blur-xl sm:p-6">
        <p className="text-xs uppercase tracking-[0.22em] text-sky-300">Required Skills</p>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {guidance.requiredSkills.map((skill, index) => (
            <article
              key={`${skill.skill}-${index}`}
              ref={(element) => {
                cardRefs.current[guidance.careerPaths.length + index] = element
              }}
              className="rounded-2xl border border-white/10 bg-slate-900/70 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-semibold text-white">{skill.skill}</h3>
                <span className="rounded-full border border-sky-300/30 bg-sky-500/10 px-2 py-1 text-xs text-sky-200">
                  {skill.level}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-300">{skill.reason}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-glass backdrop-blur-xl sm:p-6">
        <p className="text-xs uppercase tracking-[0.22em] text-sky-300">Learning Roadmap</p>
        <div className="mt-4 space-y-3">
          {guidance.roadmap.map((step, index) => (
            <article
              key={`${step.phase}-${index}`}
              ref={(element) => {
                cardRefs.current[
                  guidance.careerPaths.length + guidance.requiredSkills.length + index
                ] = element
              }}
              className="rounded-2xl border border-white/10 bg-slate-900/70 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg text-white">{step.phase}</h3>
                <span className="text-xs text-amber-300">{step.duration}</span>
              </div>
              <p className="mt-2 text-sm text-slate-300">{step.focus}</p>
              <p className="mt-3 text-xs uppercase tracking-[0.16em] text-slate-400">
                Deliverables
              </p>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-200">
                {step.deliverables.map((item, itemIndex) => (
                  <li key={`${item}-${itemIndex}`}>{item}</li>
                ))}
              </ul>
              <p className="mt-3 text-xs uppercase tracking-[0.16em] text-slate-400">
                Suggested Resources
              </p>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-200">
                {step.resources.map((item, itemIndex) => (
                  <li key={`${item}-${itemIndex}`}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default RecommendationPanel
