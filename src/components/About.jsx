import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const highlights = [
  { label: 'Company', value: 'NDE (New Digital Easy)', icon: '🏢' },
  { label: 'Role', value: 'Senior Frontend Engineer', icon: '💻' },
  { label: 'Location', value: 'Chennai, India', icon: '📍' },
  { label: 'Focus', value: 'React · TypeScript · UI Systems', icon: '⚡' },
]

export default function About() {
  const sectionRef = useRef(null)
  const imageRef = useRef(null)
  const textRef = useRef(null)
  const cardsRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image reveal
      gsap.fromTo(imageRef.current,
        { opacity: 0, scale: 0.85, y: 40 },
        {
          opacity: 1, scale: 1, y: 0, duration: 1.2,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          }
        }
      )

      // Text reveal
      gsap.fromTo(textRef.current.children,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          }
        }
      )

      // Cards reveal
      gsap.fromTo(cardsRef.current.children,
        { opacity: 0, y: 30, scale: 0.95 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 0.8, stagger: 0.1,
          ease: 'back.out(1.5)',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 80%',
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={sectionRef} className="section-padding relative">
      {/* Section label */}
      <div className="container-custom">
        <div className="flex items-center gap-4 mb-16">
          <span
            className="font-mono text-xs tracking-widest uppercase"
            style={{ color: 'rgba(255,193,7,0.5)' }}
          >
            01 / About
          </span>
          <div
            className="flex-1 h-px"
            style={{ background: 'linear-gradient(90deg, rgba(255,193,7,0.3), transparent)' }}
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — Image + quick facts */}
          <div>
            {/* Profile Image */}
            <div
              ref={imageRef}
              className="relative mb-8 w-fit"
              style={{ opacity: 0 }}
            >
              <div
                className="w-64 h-64 rounded-2xl overflow-hidden"
                style={{
                  border: '1px solid rgba(255,193,7,0.3)',
                  boxShadow: '0 0 60px rgba(255,193,7,0.15), 0 40px 80px rgba(0,0,0,0.4)',
                }}
              >
                {/* Placeholder - replace with actual photo */}
                <div
                  className="w-full h-full flex items-center justify-center font-display font-bold text-6xl"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,193,7,0.1) 0%, rgba(2,2,8,1) 100%)',
                    color: 'rgba(255,193,7,0.4)',
                  }}
                >
                  MA
                </div>
              </div>

              {/* Floating badge */}
              <div
                className="absolute -bottom-4 -right-4 px-4 py-2 rounded-xl"
                style={{
                  background: 'rgba(2,2,8,0.9)',
                  border: '1px solid rgba(255,193,7,0.4)',
                  backdropFilter: 'blur(20px)',
                  boxShadow: '0 0 20px rgba(255,193,7,0.2)',
                }}
              >
                <span className="font-display font-bold text-sm" style={{ color: '#ffc107' }}>
                  3+ Yrs
                </span>
                <div className="font-body text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
                  Experience
                </div>
              </div>
            </div>

            {/* Quick Facts Grid */}
            <div ref={cardsRef} className="grid grid-cols-2 gap-3">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="p-4 rounded-xl glass-card"
                  style={{
                    border: '1px solid rgba(255,193,7,0.12)',
                    transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'rgba(255,193,7,0.4)'
                    e.currentTarget.style.boxShadow = '0 0 20px rgba(255,193,7,0.1)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'rgba(255,193,7,0.12)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  <div className="text-xl mb-2">{item.icon}</div>
                  <div className="font-mono text-xs mb-1" style={{ color: 'rgba(255,193,7,0.5)' }}>
                    {item.label}
                  </div>
                  <div className="font-body text-sm font-medium" style={{ color: 'rgba(255,255,255,0.8)' }}>
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Bio text */}
          <div ref={textRef}>
            <h2
              className="font-display font-bold mb-6"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#e8e8f0' }}
            >
              Building the web{' '}
              <span className="gold-gradient-text">one pixel</span>{' '}
              at a time.
            </h2>

            <div className="space-y-5">
              <p className="font-body text-base leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>
                I'm a Senior Frontend Engineer at <span style={{ color: '#ffc107' }}>NDE (New Digital Easy)</span> in
                Chennai, India, with 3+ years of crafting high-performance, visually compelling web interfaces.
              </p>
              <p className="font-body text-base leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>
                My core stack is <span style={{ color: 'rgba(255,193,7,0.8)' }}>React, TypeScript, Zustand, and Material UI</span>.
                I specialize in building scalable frontend architectures — from complex CRM dashboards with
                TanStack Table/Query to real-time data visualizations and micro-interaction-rich design systems.
              </p>
              <p className="font-body text-base leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>
                Beyond code, I'm a photographer and videographer running{' '}
                <span style={{ color: 'rgba(255,193,7,0.8)' }}>mad.shot.diary</span> — a creative brand that
                keeps my visual storytelling instincts sharp and my UI design sensibility grounded in real aesthetics.
              </p>
              <p className="font-body text-base leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>
                I believe great software feels as good as it works. Performance is non-negotiable,
                accessibility matters, and every interaction deserves intention.
              </p>
            </div>

            {/* Divider + contact */}
            <div
              className="mt-8 pt-8 flex items-center gap-6"
              style={{ borderTop: '1px solid rgba(255,193,7,0.1)' }}
            >
              <a
                href="mailto:aravindh@example.com"
                className="font-mono text-sm hover:opacity-100 transition-opacity duration-300"
                style={{ color: 'rgba(255,193,7,0.6)', cursor: 'none' }}
                data-cursor-hover
              >
                aravindh@example.com
              </a>
              <span className="w-px h-4" style={{ background: 'rgba(255,193,7,0.2)' }} />
              <span className="font-mono text-sm" style={{ color: 'rgba(255,255,255,0.3)' }}>
                Chennai, India
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
