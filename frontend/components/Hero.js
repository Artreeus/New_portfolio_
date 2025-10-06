'use client'

import { useEffect, useRef } from 'react'
import { FiMail, FiDownload, FiChevronDown } from 'react-icons/fi'
import gsap from 'gsap'

export default function Hero() {
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const descRef = useRef(null)
  const buttonsRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline()

    tl.from(titleRef.current, {
      duration: 1,
      y: 100,
      opacity: 0,
      ease: 'power3.out'
    })
    .from(subtitleRef.current, {
      duration: 0.8,
      y: 50,
      opacity: 0,
      ease: 'power3.out'
    }, '-=0.5')
    .from(descRef.current, {
      duration: 0.8,
      y: 30,
      opacity: 0,
      ease: 'power3.out'
    }, '-=0.3')
    .from(buttonsRef.current, {
      duration: 0.8,
      y: 30,
      opacity: 0,
      ease: 'power3.out'
    }, '-=0.3')
  }, [])

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const downloadCV = () => {
    // Create a temporary link to download CV
    const link = document.createElement('a')
    link.href = '/resume.pdf'
    link.download = 'resume.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden matrix-bg"
    >
      {/* Cyberpunk Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {/* Floating neon orbs */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary/30 rounded-full animate-float neon-glow"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-secondary/30 rotate-45 animate-float neon-glow" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-40 left-20 w-24 h-24 bg-accent/30 rounded-full animate-float neon-glow" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 right-10 w-12 h-12 bg-primary/30 rotate-12 animate-float neon-glow" style={{ animationDelay: '3s' }}></div>
        
        {/* Cyberpunk gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full blur-3xl animate-pulse-neon"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-secondary/20 to-accent/20 rounded-full blur-3xl animate-pulse-neon" style={{ animationDelay: '2s' }}></div>
        
        {/* Matrix-style grid overlay */}
        <div className="absolute inset-0 cyber-grid opacity-30"></div>
        
        {/* Scan lines */}
        <div className="absolute inset-0 scan-line"></div>
      </div>

      <div className="container-custom relative z-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1
            ref={titleRef}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-dark-text glitch-text"
            data-text="Hi, I'm Your Name"
          >
            Hi, I'm <span className="gradient-text neon-text">Your Name</span>
          </h1>

          {/* Subtitle */}
          <h2
            ref={subtitleRef}
            className="text-2xl md:text-4xl lg:text-5xl font-semibold mb-6 text-dark-text hologram"
          >
            Full Stack Web Developer
          </h2>

          {/* Description */}
          <p
            ref={descRef}
            className="text-lg md:text-xl text-dark-muted mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            I craft <span className="text-primary neon-glow">beautiful</span>, <span className="text-secondary neon-glow">performant</span> web experiences using modern technologies.
            Specializing in <span className="text-accent neon-glow">React</span>, <span className="text-primary neon-glow">Next.js</span>, <span className="text-secondary neon-glow">Node.js</span>, and cloud solutions.
          </p>

          {/* Cyberpunk CTA Buttons */}
          <div
            ref={buttonsRef}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <button
              onClick={scrollToContact}
              className="cyber-button hover-lift"
            >
              <span className="relative z-10 flex items-center gap-2">
                <FiMail className="text-xl" />
                HIRE ME
              </span>
            </button>

            <button
              onClick={downloadCV}
              className="group px-8 py-4 border-2 border-secondary text-secondary rounded-lg font-bold uppercase tracking-wider transition-all duration-300 hover:bg-secondary hover:text-dark-bg hover:neon-glow-lg"
            >
              <span className="flex items-center gap-2">
                <FiDownload className="text-xl" />
                Download CV
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Cyberpunk Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex items-start justify-center p-2 neon-border">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-pulse neon-glow" />
        </div>
      </div>
    </section>
  )
}