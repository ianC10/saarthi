"use client"

export default function ReportIssuePage() {
  return (
    <main className="content-area">
      <header className="page-header">
        <h1 className="page-title">Report an Issue</h1>
        <p className="page-subtitle">Flag inappropriate content or technical problems.</p>
      </header>

      <form
        className="card form"
        onSubmit={(e) => {
          e.preventDefault()
          alert("Thanks for reporting. Our moderators will review.")
        }}
      >
        <div className="form-group">
          <label className="filters-label">Issue Type</label>
          <select className="input">
            <option>Inappropriate content</option>
            <option>Harassment / Safety</option>
            <option>Technical problem</option>
          </select>
        </div>
        <div className="form-group">
          <label className="filters-label">Details</label>
          <textarea className="input" rows={5} placeholder="Describe the issue and include links if possible." />
        </div>
        <button className="btn-primary" type="submit">
          Submit report
        </button>
      </form>
    </main>
  )
}
