import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import './Hero.css'

const COMMAND = 'whoami'
const TYPE_SPEED = 90

export default function Hero() {
  const [typed, setTyped] = useState('')
  const [phase, setPhase] = useState('typing') // typing -> output
  const hasRun = useRef(false)

  useEffect(() => {
    if (hasRun.current) return
    hasRun.current = true

    let i = 0
    const interval = setInterval(() => {
      i += 1
      setTyped(COMMAND.slice(0, i))
      if (i >= COMMAND.length) {
        clearInterval(interval)
        setTimeout(() => setPhase('output'), 400)
      }
    }, TYPE_SPEED)

    return () => clearInterval(interval)
  }, [])

  return (
    <section id="home" className="hero">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grid" />
        <div className="hero__glow" />
      </div>

      <div className="container hero__inner">
        <div className="hero__terminal-line">
          <span className="hero__prompt">ans@portfolio</span>
          <span className="hero__sep">:</span>
          <span className="hero__path">~</span>
          <span className="hero__sep">$</span>
          <span className="hero__cmd">&nbsp;{typed}</span>
          {phase === 'typing' && <span className="blink-cursor" />}
        </div>

        {phase === 'output' && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="hero__name">
              Ans Rizwan
            </h1>
            <p className="hero__role">
              <span className="hero__role-bracket">&lt;</span>
              Software Engineer <span className="hero__amp">&amp;</span> AI Enthusiast
              <span className="hero__role-bracket">/&gt;</span>
            </p>
            <p className="hero__desc">
              3rd-semester CS student at FAST NUCES. I build with C++, Python, and Linux —
              from terminal-based applications to AI search algorithms and neural networks.
              Currently looking for a software engineering or AI internship.
            </p>

            <div className="hero__actions">
              <a href="#projects" className="btn btn--primary" onClick={(e) => {
                e.preventDefault()
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
              }}>
                <span className="mono">./view-projects</span>
              </a>
              <a href="#contact" className="btn btn--ghost" onClick={(e) => {
                e.preventDefault()
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }}>
                <span className="mono">get-in-touch --now</span>
              </a>
            </div>

            <div className="hero__meta">
              <span className="hero__meta-item">
                <span className="hero__status-dot" /> Available for internships
              </span>
              <span className="hero__meta-sep">·</span>
              <span className="hero__meta-item">Rawalpindi, Pakistan</span>
            </div>
          </motion.div>
        )}
      </div>

      <div className="hero__scroll-hint" aria-hidden="true">
        <span className="mono">scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  )
}
