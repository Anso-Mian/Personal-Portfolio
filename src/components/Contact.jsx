import { motion } from 'framer-motion'
import './Contact.css'

const LINKS = [
  { label: 'GitHub', value: 'github.com/Anso-Mian', href: 'https://github.com/Anso-Mian', icon: 'gh' },
  { label: 'LinkedIn', value: 'linkedin.com/in/ans-rizwan', href: 'https://www.linkedin.com/in/ans-rizwan-79b63a226/', icon: 'li' },
]

export default function Contact() {
  return (
    <section id="contact">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="contact__box"
        >
          <div className="eyebrow">./contact.sh --run</div>
          <h2 className="contact__heading">
            Let's build something<span className="blink-cursor" />
          </h2>
          <p className="contact__sub">
            Open to software engineering and AI internships. If something here is
            interesting to you, reach out — I reply fast.
          </p>

          <div className="contact__links">
            {LINKS.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="contact__link">
                <span className="contact__link-label">{l.label}</span>
                <span className="contact__link-value">{l.value}</span>
                <span className="contact__link-arrow">↗</span>
              </a>
            ))}
          </div>
        </motion.div>

        <footer className="footer">
          <span className="mono">© {new Date().getFullYear()} Ans Rizwan — built with React</span>
        </footer>
      </div>
    </section>
  )
}
