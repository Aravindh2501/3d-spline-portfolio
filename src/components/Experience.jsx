import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const experiences = [
  {
    company: 'NDE — New Digital Easy',
    role: 'Senior Frontend Engineer',
    period: '2023 — Present',
    location: 'Chennai, India',
    type: 'Full-time',
    description: 'Leading frontend development for enterprise-grade CRM dashboards and data management tools. Architecting complex React component systems with TanStack Table/Query for high-performance data grids supporting 10,000+ records. Building scalable design systems with Material UI and TypeScript.',
    achievements: [
      'Built NDE Drive — a Google Drive-style React file management app with drag-and-drop (Pragmatic DnD), keyboard navigation, and real-time updates',
      'Implemented comprehensive keyboard navigation system with Ctrl/Shift modifiers and clipboard operations across mixed file/folder pools',
      'Engineered virtual scroll + infinite query from scratch (zero dependencies) for production CRM',
      'Led Zustand-based state architecture for complex multi-panel UI workflows',
    ],
    tech: ['React', 'TypeScript', 'Zustand', 'Material UI', 'TanStack Query', 'TanStack Table'],
  },
  {
    company: 'Frontend Developer',
    role: 'React Developer',
    period: '2022 — 2023',
    location: 'Chennai, India',
    type: 'Full-time',
    description: 'Developed responsive web applications and component libraries. Worked with Angular for enterprise client projects and React for product-facing features. Contributed to multi-theme design system implementations.',
    achievements: [
      'Built multi-theme (light/dark × 4 color themes) school management application with Tailwind CSS and shadcn/ui',
      'Developed admin dashboard with TanStack Table/Query, Radix UI, and TypeScript discriminated union types',
      'Created Netflix-style video player modal with full keyboard shortcuts',
    ],
    tech: ['React', 'Angular', 'JavaScript', 'TailwindCSS', 'Node.js'],
  },
  {
    company: 'Freelance & Personal Projects',
    role: 'Full-Stack React Developer',
    period: '2021 — 2022',
    location: 'Remote',
    type: 'Freelance',
    description: 'Delivered end-to-end web applications for clients. Explored mobile development with React Native and built creative portfolio projects.',
    achievements: [
      'Built cinematic photography portfolio with Next.js 14, GSAP, and Lenis smooth scroll',
      'Developed SmartExpenseManager React Native app targeting Indian market with UPI/SMS auto-detection',
      'Migrated Expo SDK 51 → 54 with iOS TurboModuleRegistry crash debugging',
    ],
    tech: ['Next.js', 'React Native', 'Expo', 'GSAP', 'Firebase', 'Node.js'],
  },
]

export default function Experience() {
  const sectionRef = useRef(null)
  const lineRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timeline line growth
      gsap.fromTo(lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 2,
          ease: 'power2.inOut',
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'bottom 30%',
            scrub: 1,
          }
        }
      )

      // Cards reveal
      cardsRef.current.forEach((card, i) => {
        gsap.fromTo(card,
          { opacity: 0, x: i % 2 === 0 ? -50 : 50, y: 20 },
          {
            opacity: 1, x: 0, y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
            }
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={sectionRef} className="section-padding relative">
      <div className="container-custom">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-xs tracking-widest uppercase" style={{ color: 'rgba(255,193,7,0.5)' }}>
            03 / Experience
          </span>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(255,193,7,0.3), transparent)' }} />
        </div>

        <h2 className="font-display font-bold mb-16" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#e8e8f0' }}>
          Where I've{' '}
          <span className="gold-gradient-text">built things</span>
        </h2>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px"
            style={{ background: 'rgba(255,193,7,0.08)', transform: 'translateX(-50%)' }}
          >
            <div
              ref={lineRef}
              className="absolute inset-0 timeline-line"
              style={{ boxShadow: '0 0 10px rgba(255,193,7,0.3)' }}
            />
          </div>

          {/* Experience items */}
          <div className="space-y-16">
            {experiences.map((exp, i) => (
              <div
                key={i}
                ref={el => cardsRef.current[i] = el}
                className={`relative flex gap-8 md:gap-0 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                style={{ opacity: 0 }}
              >
                {/* Timeline dot */}
                <div
                  className="absolute left-6 md:left-1/2 w-3 h-3 rounded-full -translate-x-1/2 z-10 top-6"
                  style={{
                    background: '#ffc107',
                    boxShadow: '0 0 20px rgba(255,193,7,0.8)',
                  }}
                />

                {/* Spacer for opposite side */}
                <div className="hidden md:block md:w-1/2" />

                {/* Card */}
                <div className={`w-full pl-16 md:pl-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-16' : 'md:pl-16'}`}>
                  <div
                    className="p-6 rounded-2xl relative overflow-hidden group"
                    style={{
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,193,7,0.15)',
                      backdropFilter: 'blur(20px)',
                      transition: 'border-color 0.3s, box-shadow 0.3s',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = 'rgba(255,193,7,0.4)'
                      e.currentTarget.style.boxShadow = '0 0 40px rgba(255,193,7,0.1)'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = 'rgba(255,193,7,0.15)'
                      e.currentTarget.style.boxShadow = 'none'
                    }}
                  >
                    {/* Glow */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      style={{
                        background: 'radial-gradient(circle at 50% 0%, rgba(255,193,7,0.06), transparent 70%)',
                      }}
                    />

                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className="px-2 py-0.5 rounded-full font-mono text-xs"
                            style={{
                              background: 'rgba(255,193,7,0.1)',
                              color: 'rgba(255,193,7,0.7)',
                            }}
                          >
                            {exp.type}
                          </span>
                          <span className="font-mono text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
                            {exp.location}
                          </span>
                        </div>
                        <h3
                          className="font-display font-bold text-lg"
                          style={{ color: '#e8e8f0' }}
                        >
                          {exp.role}
                        </h3>
                        <div
                          className="font-body text-sm font-medium"
                          style={{ color: '#ffc107' }}
                        >
                          {exp.company}
                        </div>
                      </div>
                      <span
                        className="font-mono text-xs mt-1 ml-4 shrink-0"
                        style={{ color: 'rgba(255,255,255,0.3)' }}
                      >
                        {exp.period}
                      </span>
                    </div>

                    <p
                      className="font-body text-sm leading-relaxed mb-5"
                      style={{ color: 'rgba(255,255,255,0.55)' }}
                    >
                      {exp.description}
                    </p>

                    {/* Key achievements */}
                    <ul className="space-y-2 mb-5">
                      {exp.achievements.map((achievement, j) => (
                        <li key={j} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                            style={{ background: '#ffc107' }}
                          />
                          <span className="font-body text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>
                            {achievement}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map(t => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-lg font-mono text-xs"
                          style={{
                            background: 'rgba(255,193,7,0.06)',
                            border: '1px solid rgba(255,193,7,0.15)',
                            color: 'rgba(255,193,7,0.6)',
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
