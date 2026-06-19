import './WindowChrome.css'

const TABS = [
  { id: 'home', label: 'whoami' },
  { id: 'about', label: 'about.md' },
  { id: 'skills', label: 'skills.json' },
  { id: 'projects', label: 'projects/' },
  { id: 'experience', label: 'experience.log' },
  { id: 'contact', label: 'contact.sh' },
]

function scrollTo(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function WindowChrome() {
  return (
    <header className="winchrome">
      <div className="winchrome__bar container">
        <div className="winchrome__dots" aria-hidden="true">
          <span className="dot dot--red" />
          <span className="dot dot--yellow" />
          <span className="dot dot--green" />
        </div>
        <nav className="winchrome__tabs" aria-label="Section navigation">
          {TABS.map((t) => (
            <button key={t.id} className="winchrome__tab" onClick={() => scrollTo(t.id)}>
              {t.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}
