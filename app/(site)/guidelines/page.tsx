"use client"

export default function GuidelinesPage() {
  const rules = [
    "Respect dignity and lived experiences.",
    "No harassment, hate speech, or medical misinformation.",
    "Avoid sharing personal health data; protect privacy.",
    "Report issues using the Report link.",
    "English and Hindi are supported—be inclusive.",
  ]
  return (
    <main className="content-area">
      <header className="page-header">
        <h1 className="page-title">Community Guidelines</h1>
        <p className="page-subtitle">Rules for respectful, safe participation.</p>
      </header>

      <article className="card">
        <ul className="list">
          {rules.map((r) => (
            <li key={r} className="list-item">
              <span className="dot" />
              <span>{r}</span>
            </li>
          ))}
        </ul>
      </article>
    </main>
  )
}
