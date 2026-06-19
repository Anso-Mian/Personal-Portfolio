import { motion } from 'framer-motion'
import './About.css'

const FACTS = [
  { label: 'location', value: 'Rawalpindi, Pakistan' },
  { label: 'university', value: 'FAST NUCES' },
  { label: 'semester', value: '3rd' },
  { label: 'os', value: 'EndeavourOS + i3wm' },
  { label: 'focus', value: 'Systems & AI' },
  { label: 'status', value: 'Open to internships' },
]

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="eyebrow">cat about.md</div>
          <h2 className="section-title">
            About <span className="path">// who_am_i</span>
          </h2>

          <div className="about__grid">
            <div className="about__prose">
              <p>
                I'm a Computer Science undergraduate who got into programming through curiosity
                about how things actually work under the hood — not just how to make them work.
                That's pulled me toward <strong>systems programming</strong> in C and C++, and
                more recently toward <strong>AI</strong>, where I've been building search
                algorithms, constraint solvers, and small neural networks from scratch to
                understand the math, not just call a library.
              </p>
              <p>
                Outside coursework, I run <strong>Linux full-time</strong> — EndeavourOS with i3,
                no desktop environment crutches. Five years of breaking and fixing my own setup
                taught me more about how computers actually work than most tutorials did.
                I write shell scripts when I'm annoyed enough to automate something, which is often.
              </p>
              <p>
                Before any of this, I spent a few years freelancing as a{' '}
                <strong>video editor and photographer</strong> — different muscles, but it's where
                I learned to take a brief, manage a client, and ship something on a deadline.
                That discipline carried over directly into how I work on code now.
              </p>
            </div>

            <div className="about__facts">
              {FACTS.map((f) => (
                <div className="about__fact" key={f.label}>
                  <span className="about__fact-label">{f.label}</span>
                  <span className="about__fact-value">{f.value}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
