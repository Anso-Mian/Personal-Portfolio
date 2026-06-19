import { motion } from 'framer-motion'
import './Skills.css'

const SKILL_GROUPS = [
  {
    key: 'languages',
    items: ['C', 'C++', 'Python', 'JavaScript', 'HTML/CSS'],
  },
  {
    key: 'web',
    items: ['React', 'Responsive UI', 'REST APIs'],
  },
  {
    key: 'ai_ml',
    items: ['Neural Networks', 'Forward/Back Propagation', 'scikit-learn', 'Jupyter'],
  },
  {
    key: 'systems',
    items: ['Linux (5+ yrs)', 'Bash', 'Git', 'i3wm', 'CLI Tooling'],
  },
  {
    key: 'cs_fundamentals',
    items: ['Data Structures', 'OOP', 'Graph Algorithms', 'Search & CSP', 'Hashing'],
  },
]

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="eyebrow">cat skills.json</div>
          <h2 className="section-title">
            Skills <span className="path">// tech_stack</span>
          </h2>

          <div className="skills__code-block">
            <span className="skills__brace">{'{'}</span>
            {SKILL_GROUPS.map((group, gi) => (
              <div className="skills__row" key={group.key}>
                <span className="skills__key">"{group.key}"</span>
                <span className="skills__colon">:</span>
                <span className="skills__bracket">[</span>
                <div className="skills__chips">
                  {group.items.map((item) => (
                    <span className="skills__chip" key={item}>"{item}"</span>
                  ))}
                </div>
                <span className="skills__bracket">]{gi < SKILL_GROUPS.length - 1 ? ',' : ''}</span>
              </div>
            ))}
            <span className="skills__brace">{'}'}</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
