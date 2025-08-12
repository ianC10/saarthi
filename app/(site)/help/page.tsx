"use client"

export default function HelpFAQPage() {
  const faqs = [
    { q: "How do I start a discussion?", a: "Go to Create Discussion, fill in title, topic, age group, and publish." },
    { q: "How do I join a forum?", a: "Visit Browse or Join a Forum and click Join on a category." },
    { q: "How do I change text size?", a: "Open Accessibility Settings and adjust the Text size slider." },
  ]
  return (
    <main className="content-area">
      <header className="page-header">
        <h1 className="page-title">Help / FAQs</h1>
        <p className="page-subtitle">Step-by-step guide to use Saarthi forums.</p>
      </header>

      <section className="grid-2">
        {faqs.map((f, i) => (
          <article key={i} className="card">
            <div className="card-header">
              <h2 className="card-title">{f.q}</h2>
              <p className="card-subtitle">{f.a}</p>
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}
