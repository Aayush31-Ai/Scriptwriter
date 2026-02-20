import { useEffect, useMemo, useRef } from 'react'
import { gsap } from 'gsap'

function ScriptDisplay({ script }) {
  const lineRefs = useRef([])

  const lines = useMemo(
    () => [
      `HOOK (0-3s): ${script.hook}`,
      ...script.body.map(
        (item, index) =>
          `POINT ${index + 1}: ${item.point} | VISUAL: ${item.visualCue}`,
      ),
      `CTA LOOP: ${script.cta}`,
      `FONT STYLES: ${script.styling.fontStyles.join(', ')}`,
      `CAPTION HEX COLORS: ${script.styling.captionHexColors.join(', ')}`,
      `MUSIC BPM: ${script.styling.musicBpm}`,
    ],
    [script],
  )

  useEffect(() => {
    const nodes = lineRefs.current.filter(Boolean)
    if (!nodes.length) return

    const tween = gsap.fromTo(
      nodes,
      { autoAlpha: 0, y: 18 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.45,
        ease: 'power2.out',
        stagger: 0.1,
      },
    )

    return () => tween.kill()
  }, [lines])

  return (
    <section className="rounded-3xl border border-cyan-300/20 bg-slate-900/60 p-5 shadow-glass backdrop-blur-xl sm:p-7">
      <p className="text-xs uppercase tracking-[0.22em] text-cyan-200">
        Your Viral Script
      </p>
      <div className="mt-4 space-y-3">
        {lines.map((line, index) => (
          <p
            key={`${line}-${index}`}
            ref={(element) => {
              lineRefs.current[index] = element
            }}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm leading-relaxed text-slate-100"
          >
            {line}
          </p>
        ))}
      </div>
    </section>
  )
}

export default ScriptDisplay
