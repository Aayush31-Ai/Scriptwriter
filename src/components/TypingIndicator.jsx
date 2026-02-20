import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

function TypingIndicator() {
  const dotRefs = useRef([])

  useEffect(() => {
    const dots = dotRefs.current.filter(Boolean)
    if (!dots.length) return

    const tween = gsap.to(dots, {
      y: -8,
      duration: 0.4,
      ease: 'power1.inOut',
      stagger: 0.08,
      repeat: -1,
      yoyo: true,
    })

    return () => tween.kill()
  }, [])

  return (
    <div className="rounded-2xl border border-sky-300/20 bg-sky-500/10 px-4 py-3">
      <p className="text-xs uppercase tracking-[0.22em] text-sky-200">AI is analyzing your profile</p>
      <div className="mt-3 flex items-center gap-2">
        {[0, 1, 2].map((index) => (
          <span
            key={index}
            ref={(element) => {
              dotRefs.current[index] = element
            }}
            className="h-2.5 w-2.5 rounded-full bg-sky-300"
          />
        ))}
      </div>
    </div>
  )
}

export default TypingIndicator
