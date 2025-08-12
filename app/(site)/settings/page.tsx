"use client"

export default function SettingsPage() {
  return (
    <main className="content-area">
      <header className="page-header">
        <h1 className="page-title">Account Settings</h1>
        <p className="page-subtitle">Manage your account preferences.</p>
      </header>

      <form className="card form" onSubmit={(e) => e.preventDefault()}>
        <div className="grid-2">
          <div className="form-group">
            <label className="filters-label">New password</label>
            <input className="input" type="password" placeholder="••••••••" />
          </div>
          <div className="form-group">
            <label className="filters-label">Confirm password</label>
            <input className="input" type="password" placeholder="••••••••" />
          </div>
        </div>
        <div className="form-group">
          <label className="filters-label">Linked accounts</label>
          <div className="chip-row">
            <span className="chip">Email</span>
            <span className="chip">Phone</span>
          </div>
        </div>
        <div className="flex-row">
          <button className="btn-primary" type="submit">
            Save changes
          </button>
        </div>
      </form>
    </main>
  )
}
