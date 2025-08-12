"use client"
import { userStore } from "@/lib/user-store"
import { useState } from "react"

export default function ProfilePage() {
  const [p, setP] = useState(userStore.profile())

  return (
    <main className="content-area">
      <header className="page-header">
        <h1 className="page-title">Profile</h1>
        <p className="page-subtitle">Your public information and role.</p>
      </header>

      <form
        className="card form"
        onSubmit={(e) => {
          e.preventDefault()
          userStore.saveProfile(p)
          alert("Profile saved")
        }}
      >
        <div className="grid-2">
          <div className="form-group">
            <label className="filters-label">Name</label>
            <input className="input" value={p.name} onChange={(e) => setP({ ...p, name: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="filters-label">Role</label>
            <select className="input" value={p.role} onChange={(e) => setP({ ...p, role: e.target.value as any })}>
              <option>Parent</option>
              <option>Therapist</option>
              <option>Educator</option>
              <option>Caregiver</option>
              <option>Student</option>
              <option>Other</option>
            </select>
          </div>
        </div>
        <div className="grid-2">
          <div className="form-group">
            <label className="filters-label">City</label>
            <input className="input" value={p.city ?? ""} onChange={(e) => setP({ ...p, city: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="filters-label">Bio</label>
            <input className="input" value={p.bio ?? ""} onChange={(e) => setP({ ...p, bio: e.target.value })} />
          </div>
        </div>
        <div className="flex-row">
          <button className="btn-primary" type="submit">
            Save
          </button>
        </div>
      </form>
    </main>
  )
}
