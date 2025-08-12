"use client"
import { useState } from "react"
import { userStore } from "@/lib/user-store"

export default function NotificationsPage() {
  const [list, setList] = useState(userStore.notifications())

  return (
    <main className="content-area">
      <header className="page-header">
        <h1 className="page-title">Notifications</h1>
        <p className="page-subtitle">Alerts for replies, mentions, and updates.</p>
      </header>

      <div className="flex-row">
        <button
          className="btn-outline"
          onClick={() => {
            setList(userStore.markAllRead())
          }}
        >
          Mark all as read
        </button>
      </div>

      <ul className="list" style={{ marginTop: 12 }}>
        {list.map((n) => (
          <li key={n.id} className="job-item" style={{ justifyContent: "start", gap: 10 }}>
            <span className={`badge ${n.read ? "" : "badge-info"}`}>{n.read ? "Read" : "New"}</span>
            <span>{n.text}</span>
            <span className="muted" style={{ marginLeft: "auto" }}>
              {new Date(n.createdAt).toLocaleString()}
            </span>
          </li>
        ))}
      </ul>
    </main>
  )
}
