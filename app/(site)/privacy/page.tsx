"use client"

export default function PrivacySafetyPage() {
  return (
    <main className="content-area">
      <header className="page-header">
        <h1 className="page-title">Privacy & Safety</h1>
        <p className="page-subtitle">Control visibility, blocks, and content filters.</p>
      </header>

      <section className="card">
        <div className="form-group">
          <label className="switch">
            <input type="checkbox" defaultChecked /> Hide my last seen
          </label>
        </div>
        <div className="form-group">
          <label className="switch">
            <input type="checkbox" /> Approve followers before they can DM me
          </label>
        </div>
        <div className="form-group">
          <label className="switch">
            <input type="checkbox" defaultChecked /> Filter sensitive topics
          </label>
        </div>
        <div className="form-group">
          <label className="filters-label">Blocked users</label>
          <div className="chip-row">
            <span className="chip">None</span>
          </div>
        </div>
      </section>
    </main>
  )
}
