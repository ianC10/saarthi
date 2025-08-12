"use client"

export default function LoginPage() {
  return (
    <main className="content-area">
      <header className="page-header">
        <h1 className="page-title">Login / Sign Up</h1>
        <p className="page-subtitle">Accessible, simple account access.</p>
      </header>

      <form
        className="card form"
        onSubmit={(e) => {
          e.preventDefault()
          alert("Logged in (demo).")
        }}
      >
        <div className="grid-2">
          <div className="form-group">
            <label className="filters-label">Email</label>
            <input className="input" type="email" required />
          </div>
          <div className="form-group">
            <label className="filters-label">Password</label>
            <input className="input" type="password" required />
          </div>
        </div>
        <div className="flex-row">
          <button className="btn-primary" type="submit">
            Login
          </button>
          <button className="btn-outline" type="button" onClick={() => alert("Account created (demo).")}>
            Create account
          </button>
        </div>
        <div className="chip-row" style={{ marginTop: 8 }}>
          <span className="chip">Large fonts</span>
          <span className="chip">Screen reader labels</span>
          <span className="chip">English / हिन्दी</span>
        </div>
      </form>
    </main>
  )
}
