import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// ── Simple Icons ─────────────────────────────────────────────────────────────
import {
  SiReact, SiJavascript, SiTypescript, SiHtml5, SiSass,
  SiTailwindcss, SiNodedotjs, SiNextdotjs, SiGit, SiGithub,
  SiFramer, SiThreedotjs, SiRedux, SiMongodb, SiFirebase,
  SiVite, SiWebpack, SiAxios, SiExpress, SiBootstrap,
  SiChakraui, SiEslint, SiPrettier, SiFigma, SiExpo,
  SiMui, SiBabel, SiDavinciresolve,
} from 'react-icons/si'

// ── Font Awesome ─────────────────────────────────────────────────────────────
import { FaCss3Alt } from 'react-icons/fa'

// ── Tabler Icons ─────────────────────────────────────────────────────────────
import {
  TbBrandReactNative, TbTable, TbDiamond, TbLayoutGrid,
  TbInfinity, TbBox, TbCube,
} from 'react-icons/tb'

import { SKILLS, SKILL_CATEGORIES } from '../utils/constants'

gsap.registerPlugin(ScrollTrigger)

// ── All icons used in constants.js must be registered here ──────────────────
const ICON_MAP = {
  SiReact, SiJavascript, SiTypescript, SiHtml5, SiSass,
  SiTailwindcss, SiNodedotjs, SiNextdotjs, SiGit, SiGithub,
  SiFramer, SiThreedotjs, SiRedux, SiMongodb, SiFirebase,
  SiVite, SiWebpack, SiAxios, SiExpress, SiBootstrap,
  SiChakraui, SiEslint, SiPrettier, SiFigma, SiExpo,
  SiMui, SiBabel, SiDavinciresolve,
  FaCss3Alt,
  TbBrandReactNative, TbTable, TbDiamond, TbLayoutGrid,
  TbInfinity, TbBox, TbCube,
}

const CATEGORY_LABELS = {
  All: 'All',
  Core: 'Core',
  State: 'State Mgmt',
  UI: 'UI Libraries',
  Data: 'Data & Tables',
  Backend: 'Backend / API',
  Mobile: 'Mobile',
  '3D': '3D / Creative',
  Design: 'Design',
  Tooling: 'Tooling',
}

// ─────────────────────────────────────────────────────────────────────────────
function SkillCard({ name, icon, color, index }) {
  const Icon = ICON_MAP[icon] || SiReact
  const cardRef = useRef()

  // GSAP mouse tilt — same pattern as provided component
  useEffect(() => {
    const el = cardRef.current
    if (!el) return

    const onMove = (e) => {
      const rect = el.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      gsap.to(el, {
        rotateY: x * 12,
        rotateX: -y * 12,
        duration: 0.4,
        ease: 'power2.out',
        transformPerspective: 600,
      })
    }

    const onLeave = () => {
      gsap.to(el, {
        rotateY: 0,
        rotateX: 0,
        duration: 0.6,
        ease: 'elastic.out(1, 0.5)',
      })
    }

    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50, scale: 0.85 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        delay: (index % 10) * 0.06, // cap so late items don't stall
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Animated gradient border wrapper */}
      <div
        className="p-px rounded-2xl"
        style={{
          background: `linear-gradient(135deg, ${color}40, rgba(212,175,55,0.15), ${color}30)`,
          backgroundSize: '200% 200%',
          animation: `borderSpin ${4 + (index % 8) * 0.35}s ease infinite`,
        }}
      >
        <div
          className="relative flex flex-col items-center justify-center gap-3 p-5 rounded-2xl group overflow-hidden"
          style={{
            background: 'rgba(4, 4, 15, 0.88)',
            backdropFilter: 'blur(16px)',
            minWidth: '100px',
            cursor: 'none',
          }}
        >
          {/* Radial glow on hover */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
            style={{
              background: `radial-gradient(circle at center, ${color}18, transparent 70%)`,
            }}
          />

          {/* Icon */}
          <motion.div
            whileHover={{ scale: 1.2, rotate: 5 }}
            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            className="relative z-10 text-3xl"
            style={{
              color,
              filter: `drop-shadow(0 0 8px ${color}80)`,
            }}
          >
            <Icon />
          </motion.div>

          {/* Name */}
          <span
            className="relative z-10 text-xs font-semibold tracking-wide text-center transition-colors duration-300 group-hover:text-white"
            style={{
              color: 'rgba(200,200,220,0.65)',
              fontFamily: "'Space Grotesk', sans-serif",
              letterSpacing: '0.06em',
              lineHeight: 1.3,
            }}
          >
            {name}
          </span>

          {/* Bottom shimmer on hover */}
          <div
            className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
            }}
          />
        </div>
      </div>
    </motion.div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
export default function Skills() {
  const sectionRef = useRef()
  const [activeCategory, setActiveCategory] = useState('All')

  const categories = ['All', ...SKILL_CATEGORIES.map(c => c.key)]

  const filtered = activeCategory === 'All'
    ? SKILLS
    : SKILLS.filter(s => s.category === activeCategory)

  return (
    <div ref={sectionRef} className="section-padding relative overflow-hidden">
      {/* Ambient orbs */}
      <div
        className="absolute right-0 top-1/3 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,193,7,0.04), transparent 70%)',
          filter: 'blur(80px)',
        }}
      />
      <div
        className="absolute -left-32 bottom-1/4 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(97,218,251,0.03), transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="container-custom relative z-10">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16">
          <span
            className="font-mono text-xs tracking-widest uppercase"
            style={{ color: 'rgba(255,193,7,0.5)' }}
          >
            02 / Skills
          </span>
          <div
            className="flex-1 h-px"
            style={{ background: 'linear-gradient(90deg, rgba(255,193,7,0.3), transparent)' }}
          />
        </div>

        {/* Heading */}
        <div className="flex flex-col items-center text-center mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              color: '#e8e8f0',
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              marginBottom: '1rem',
            }}
          >
            Tools of the{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #ffd54f, #ffc107, #ff8f00)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Trade
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.7 }}
            style={{
              color: 'rgba(255,255,255,0.4)',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '1rem',
              maxWidth: '32rem',
            }}
          >
            Technologies I use daily to craft scalable, performant, and beautiful digital experiences.
          </motion.p>
        </div>

        {/* Category filter pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map(cat => {
            const isActive = activeCategory === cat
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-4 py-2 rounded-full font-mono text-xs tracking-wider transition-all duration-300"
                style={{
                  background: isActive
                    ? 'rgba(255,193,7,0.12)'
                    : 'rgba(255,255,255,0.03)',
                  border: isActive
                    ? '1px solid rgba(255,193,7,0.5)'
                    : '1px solid rgba(255,255,255,0.08)',
                  color: isActive ? '#ffc107' : 'rgba(255,255,255,0.35)',
                  boxShadow: isActive ? '0 0 20px rgba(255,193,7,0.1)' : 'none',
                  cursor: 'none',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                }}
                data-cursor-hover
              >
                {CATEGORY_LABELS[cat]}
              </button>
            )
          })}
        </motion.div>

        {/* Skills grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="flex flex-wrap justify-center gap-3"
          >
            {filtered.map((skill, i) => (
              <SkillCard key={skill.name} {...skill} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom divider */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="flex items-center justify-center gap-3 mt-16"
        >
          <div className="h-px w-16" style={{ background: 'rgba(255,193,7,0.2)' }} />
          <span
            className="font-mono text-xs tracking-widest uppercase"
            style={{ color: 'rgba(255,255,255,0.2)' }}
          >
            {filtered.length} technologies · Always learning more
          </span>
          <div className="h-px w-16" style={{ background: 'rgba(255,193,7,0.2)' }} />
        </motion.div>
      </div>

      {/* borderSpin keyframe */}
      <style>{`
        @keyframes borderSpin {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </div>
  )
}
