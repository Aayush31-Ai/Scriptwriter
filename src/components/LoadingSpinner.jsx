import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

function LoadingSpinner() {
  const dotsRef = useRef([])

  useEffect(() => {
    const dots = dotsRef.current.filter(Boolean)
    if (!dots.length) return

    const tween = gsap.to(dots, {
      y: -12,
      duration: 0.45,
      ease: 'power1.inOut',
      stagger: 0.08,
      repeat: -1,
      yoyo: true,
    })

    return () => tween.kill()
  }, [])

  return (
    <div className="rounded-3xl border border-white/15 bg-white/10 p-8 text-center shadow-glass backdrop-blur-xl">
      <p className="mb-5 text-xs uppercase tracking-[0.22em] text-cyan-200">
        Cooking a scroll-stopper...
      </p>
      <div className="mx-auto flex w-fit items-center gap-3">
        {[0, 1, 2, 3].map((dot, index) => (
          <span
            key={dot}
            ref={(element) => {
              dotsRef.current[index] = element
            }}
            className="block h-3 w-3 rounded-full bg-cyan-300"
          />
        ))}
      </div>
    </div>
  )
}

export default LoadingSpinner
