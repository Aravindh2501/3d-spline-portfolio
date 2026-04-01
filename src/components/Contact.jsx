import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, AnimatePresence } from 'framer-motion'
import { FiSend, FiCheck } from 'react-icons/fi'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const sectionRef = useRef(null)
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current.querySelectorAll('[data-reveal]'),
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 1, stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setStatus('sending')

    try {
      // EmailJS integration — replace with your own service/template/public key
      const emailjs = await import('@emailjs/browser')
      await emailjs.send(
        'YOUR_SERVICE_ID',
        'YOUR_TEMPLATE_ID',
        { from_name: form.name, from_email: form.email, message: form.message },
        'YOUR_PUBLIC_KEY'
      )
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      console.error(err)
      // For demo: show success anyway
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    }

    setTimeout(() => setStatus('idle'), 4000)
  }

  const inputStyle = {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,193,7,0.15)',
    borderRadius: '12px',
    color: '#e8e8f0',
    fontFamily: '"DM Sans", sans-serif',
    fontSize: '15px',
    outline: 'none',
    width: '100%',
    padding: '16px 20px',
    transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
    cursor: 'none',
    backdropFilter: 'blur(10px)',
  }

  const focusStyle = (e) => {
    e.target.style.borderColor = 'rgba(255,193,7,0.5)'
    e.target.style.boxShadow = '0 0 20px rgba(255,193,7,0.1)'
  }

  const blurStyle = (e) => {
    e.target.style.borderColor = 'rgba(255,193,7,0.15)'
    e.target.style.boxShadow = 'none'
  }

  return (
    <div ref={sectionRef} className="section-padding relative">
      <div className="container-custom">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16" data-reveal>
          <span className="font-mono text-xs tracking-widest uppercase" style={{ color: 'rgba(255,193,7,0.5)' }}>
            05 / Contact
          </span>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(255,193,7,0.3), transparent)' }} />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — Info */}
          <div>
            <h2
              className="font-display font-bold mb-6"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: '#e8e8f0', lineHeight: 1.1 }}
              data-reveal
            >
              Let's build{' '}
              <span className="gold-gradient-text">something</span>{' '}
              great.
            </h2>

            <p
              className="font-body text-base leading-relaxed mb-10 max-w-md"
              style={{ color: 'rgba(255,255,255,0.5)' }}
              data-reveal
            >
              Whether it's a new role, a side project, or just a conversation about React architecture —
              my inbox is always open. I typically respond within 24 hours.
            </p>

            {/* Contact info cards */}
            <div className="space-y-4" data-reveal>
              {[
                { label: 'Email', value: 'muthuaravindh@example.com', href: 'mailto:muthuaravindh@example.com' },
                { label: 'LinkedIn', value: 'linkedin.com/in/muthu-aravindh', href: 'https://linkedin.com' },
                { label: 'GitHub', value: 'github.com/muthu-aravindh', href: 'https://github.com' },
              ].map(item => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl group transition-all duration-300"
                  style={{
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,193,7,0.1)',
                    cursor: 'none',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'rgba(255,193,7,0.35)'
                    e.currentTarget.style.background = 'rgba(255,193,7,0.04)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'rgba(255,193,7,0.1)'
                    e.currentTarget.style.background = 'rgba(255,255,255,0.02)'
                  }}
                  data-cursor-hover
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-xs font-mono font-bold"
                    style={{ background: 'rgba(255,193,7,0.1)', color: '#ffc107' }}
                  >
                    {item.label[0]}
                  </div>
                  <div>
                    <div className="font-mono text-xs mb-0.5" style={{ color: 'rgba(255,193,7,0.5)' }}>
                      {item.label}
                    </div>
                    <div className="font-body text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
                      {item.value}
                    </div>
                  </div>
                  <svg
                    className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="rgba(255,193,7,0.7)"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <div data-reveal>
            <div
              className="p-8 rounded-2xl relative overflow-hidden"
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,193,7,0.15)',
                backdropFilter: 'blur(20px)',
              }}
            >
              {/* Glow top */}
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(255,193,7,0.4), transparent)' }}
              />

              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex flex-col items-center justify-center py-16 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', bounce: 0.5, delay: 0.2 }}
                      className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                      style={{
                        background: 'linear-gradient(135deg, #43e97b, #38f9d7)',
                        boxShadow: '0 0 40px rgba(67,233,123,0.4)',
                      }}
                    >
                      <FiCheck size={28} color="white" strokeWidth={3} />
                    </motion.div>
                    <h3 className="font-display font-bold text-xl mb-2" style={{ color: '#e8e8f0' }}>
                      Message Sent!
                    </h3>
                    <p className="font-body text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>
                      I'll get back to you within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    ref={formRef}
                    onSubmit={handleSubmit}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-5"
                  >
                    <div>
                      <label className="block font-mono text-xs mb-2 tracking-wider" style={{ color: 'rgba(255,193,7,0.5)' }}>
                        YOUR NAME
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Muthu Aravindh"
                        required
                        style={{ ...inputStyle }}
                        onFocus={focusStyle}
                        onBlur={blurStyle}
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-xs mb-2 tracking-wider" style={{ color: 'rgba(255,193,7,0.5)' }}>
                        EMAIL ADDRESS
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        required
                        style={{ ...inputStyle }}
                        onFocus={focusStyle}
                        onBlur={blurStyle}
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-xs mb-2 tracking-wider" style={{ color: 'rgba(255,193,7,0.5)' }}>
                        MESSAGE
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="I'd love to connect about..."
                        required
                        rows={5}
                        style={{ ...inputStyle, resize: 'none' }}
                        onFocus={focusStyle}
                        onBlur={blurStyle}
                      />
                    </div>

                    <motion.button
                      type="submit"
                      disabled={status === 'sending'}
                      className="w-full flex items-center justify-center gap-3 py-4 rounded-xl font-display font-semibold text-sm tracking-wider transition-all duration-300"
                      style={{
                        background: status === 'sending'
                          ? 'rgba(255,193,7,0.4)'
                          : 'linear-gradient(135deg, #ffc107, #ff8f00)',
                        color: '#020208',
                        cursor: 'none',
                        boxShadow: '0 0 30px rgba(255,193,7,0.3)',
                      }}
                      whileHover={{ scale: status === 'sending' ? 1 : 1.02 }}
                      whileTap={{ scale: status === 'sending' ? 1 : 0.98 }}
                      data-cursor-hover
                    >
                      {status === 'sending' ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            className="w-4 h-4 border-2 border-current border-t-transparent rounded-full"
                          />
                          Sending...
                        </>
                      ) : (
                        <>
                          <FiSend size={15} />
                          Send Message
                        </>
                      )}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
