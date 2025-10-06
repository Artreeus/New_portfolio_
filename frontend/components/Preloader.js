'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function Preloader() {
  const loaderRef = useRef(null)
  const textRef = useRef(null)
  const progressRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline()

    tl.to(progressRef.current, {
      width: '100%',
      duration: 2,
      ease: 'power2.inOut',
    })
    .to(textRef.current, {
      scale: 1.2,
      opacity: 0,
      duration: 0.3,
    }, '-=0.3')
    .to(loaderRef.current, {
      opacity: 0,
      duration: 0.5,
    })

  }, [])

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-dark-bg"
    >
      <div className="text-center">
        <h1
          ref={textRef}
          className="text-4xl md:text-6xl font-bold gradient-text mb-8"
        >
          Loading...
        </h1>
        <div className="w-64 h-1 bg-dark-card rounded-full overflow-hidden">
          <div
            ref={progressRef}
            className="h-full bg-gradient-to-r from-primary to-secondary w-0"
          />
        </div>
      </div>
    </div>
  )
}

