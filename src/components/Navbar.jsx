import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      const sections = navItems.map(item => ({
        id: item.href.slice(1),
        el: document.getElementById(item.href.slice(1)),
      }))

      const current = sections.find(({ el }) => {
        if (!el) return false
        const rect = el.getBoundingClientRect()
        return rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2
      })

      if (current) setActive(current.id)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
    setMenuOpen(false)
  }

  return (
    <>
      {/* Desktop - Bottom Floating Nav */}
      <motion.nav
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[9000] hidden md:flex"
      >
        <div
          className="flex items-center gap-1 px-3 py-2 rounded-full"
          style={{
            background: 'rgba(2, 2, 8, 0.85)',
            border: '1px solid rgba(255,193,7,0.3)',
            backdropFilter: 'blur(30px)',
            WebkitBackdropFilter: 'blur(30px)',
            boxShadow: '0 0 40px rgba(255,193,7,0.1), 0 20px 60px rgba(0,0,0,0.5)',
          }}
        >
          {/* Logo */}
          <div
            className="px-3 py-1.5 mr-2 font-display font-bold text-sm tracking-wider"
            style={{
              color: '#ffc107',
              borderRight: '1px solid rgba(255,193,7,0.2)',
            }}
          >
            MA
          </div>

          {navItems.map((item) => {
            const isActive = active === item.href.slice(1)
            return (
              <motion.button
                key={item.href}
                onClick={() => scrollTo(item.href)}
                className="relative px-4 py-2 rounded-full text-sm font-body font-medium transition-colors duration-300"
                style={{
                  color: isActive ? '#ffc107' : 'rgba(255,255,255,0.5)',
                  cursor: 'none',
                }}
                whileHover={{ color: '#ffc107' }}
                data-cursor-hover
              >
                {isActive && (
                  <motion.div
                    layoutId="navPill"
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: 'rgba(255,193,7,0.1)',
                      border: '1px solid rgba(255,193,7,0.4)',
                    }}
                    transition={{ type: 'spring', bounce: 0.3, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </motion.button>
            )
          })}

          {/* CTA */}
          <motion.a
            href="/resume.pdf"
            download
            className="ml-2 px-4 py-2 rounded-full text-sm font-display font-semibold"
            style={{
              background: 'linear-gradient(135deg, #ffc107, #ff8f00)',
              color: '#020208',
              cursor: 'none',
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            data-cursor-hover
          >
            Resume
          </motion.a>
        </div>
      </motion.nav>

      {/* Mobile Nav */}
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="fixed top-4 left-4 right-4 z-[9000] flex md:hidden items-center justify-between px-5 py-3 rounded-2xl"
        style={{
          background: 'rgba(2, 2, 8, 0.9)',
          border: '1px solid rgba(255,193,7,0.3)',
          backdropFilter: 'blur(20px)',
        }}
      >
        <span className="font-display font-bold text-sm" style={{ color: '#ffc107' }}>
          Muthu Aravindh
        </span>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex flex-col gap-1.5 p-1"
          style={{ cursor: 'none' }}
        >
          <span className="block w-5 h-0.5 bg-gold-400 transition-all duration-300" style={{ transform: menuOpen ? 'rotate(45deg) translateY(7px)' : '' }} />
          <span className="block w-5 h-0.5 bg-gold-400 transition-all duration-300" style={{ opacity: menuOpen ? 0 : 1 }} />
          <span className="block w-5 h-0.5 bg-gold-400 transition-all duration-300" style={{ transform: menuOpen ? 'rotate(-45deg) translateY(-7px)' : '' }} />
        </button>
      </motion.div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-4 right-4 z-[8999] rounded-2xl overflow-hidden md:hidden"
            style={{
              background: 'rgba(2, 2, 8, 0.95)',
              border: '1px solid rgba(255,193,7,0.3)',
              backdropFilter: 'blur(20px)',
            }}
          >
            {navItems.map((item, i) => (
              <motion.button
                key={item.href}
                onClick={() => scrollTo(item.href)}
                className="block w-full text-left px-6 py-4 font-body transition-colors duration-200"
                style={{
                  color: active === item.href.slice(1) ? '#ffc107' : 'rgba(255,255,255,0.6)',
                  borderBottom: '1px solid rgba(255,193,7,0.08)',
                  cursor: 'none',
                }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                {item.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
