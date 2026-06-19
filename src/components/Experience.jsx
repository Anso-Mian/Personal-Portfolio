import { motion } from 'framer-motion'
import './Experience.css'

const LOG_ENTRIES = [
  {
    date: '2018 — 2022',
    title: 'Freelance Video Editor & Photographer',
    org: 'Self-Employed',
    level: 'INFO',
    points: [
      'Delivered video editing & photography for events, social campaigns, and local businesses',
      'Owned the full client workflow: brief → production → revisions → delivery',
      'Built habits around deadlines, client communication, and visual judgment',
    ],
  },
  {
    date: '2023 — Present',
    title: 'B.S. Computer Science',
    org: 'FAST NUCES',
    level: 'INFO',
    points: [
      'Coursework: Programming Fundamentals, OOP, Data Structures & Algorithms, AI',
      'Self-directed study of neural networks beyond the syllabus',
      'Daily driver: Linux (EndeavourOS + i3wm) for all coursework and projects',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="eyebrow">tail -f experience.log</div>
          <h2 className="section-title">
            Experience <span className="path">// timeline</span>
          </h2>

          <div className="log">
            {LOG_ENTRIES.map((entry, i) => (
              <motion.div
                className="log__entry"
                key={entry.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="log__head">
                  <span className="log__level">[{entry.level}]</span>
                  <span className="log__date">{entry.date}</span>
                </div>
                <div className="log__title">{entry.title}</div>
                <div className="log__org">{entry.org}</div>
                <ul className="log__points">
                  {entry.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
