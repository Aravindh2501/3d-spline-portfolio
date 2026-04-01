import { FiGithub, FiLinkedin, FiMail, FiInstagram } from 'react-icons/fi'
import { motion } from 'framer-motion'

const socials = [
  { icon: FiGithub, href: 'https://github.com', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: FiMail, href: 'mailto:muthuaravindh@example.com', label: 'Email' },
  { icon: FiInstagram, href: 'https://instagram.com/mad.shot.diary', label: 'Instagram' },
]

export default function Footer() {
  return (
    <footer
      className="relative py-16 overflow-hidden"
      style={{ borderTop: '1px solid rgba(255,193,7,0.08)' }}
    >
      {/* Background glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-32 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(255,193,7,0.08), transparent 70%)',
          filter: 'blur(20px)',
        }}
      />

      <div className="container-custom relative z-10">
        <div className="flex flex-col items-center gap-8">
          {/* Logo */}
          <div className="text-center">
            <div
              className="font-display font-bold text-2xl mb-1 gold-gradient-text"
            >
              Muthu Aravindh
            </div>
            <div
              className="font-mono text-xs tracking-widest uppercase"
              style={{ color: 'rgba(255,255,255,0.25)' }}
            >
              Senior Frontend Engineer
            </div>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap gap-6 justify-center">
            {['Home', 'About', 'Skills', 'Experience', 'Projects', 'Contact'].map(item => (
              <button
                key={item}
                onClick={() => document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}
                className="font-body text-sm transition-colors duration-300"
                style={{ color: 'rgba(255,255,255,0.35)', cursor: 'none' }}
                onMouseEnter={e => e.currentTarget.style.color = 'rgba(255,193,7,0.8)'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.35)'}
                data-cursor-hover
              >
                {item}
              </button>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-4">
            {socials.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,193,7,0.1)',
                  color: 'rgba(255,255,255,0.4)',
                  cursor: 'none',
                }}
                whileHover={{
                  scale: 1.1,
                  color: '#ffc107',
                  borderColor: 'rgba(255,193,7,0.5)',
                  boxShadow: '0 0 20px rgba(255,193,7,0.25)',
                }}
                data-cursor-hover
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </div>

          {/* Divider */}
          <div
            className="w-full max-w-sm h-px"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(255,193,7,0.2), transparent)' }}
          />

          {/* Copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center">
            <span className="font-mono text-xs" style={{ color: 'rgba(255,255,255,0.2)' }}>
              © 2025 Muthu Aravindh. All rights reserved.
            </span>
            <span className="hidden sm:block w-1 h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.15)' }} />
            <span className="font-mono text-xs" style={{ color: 'rgba(255,255,255,0.15)' }}>
              Crafted with React + GSAP + Three.js
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
