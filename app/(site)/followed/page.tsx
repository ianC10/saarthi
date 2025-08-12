"use client"
import { userStore } from "@/lib/user-store"

export default function FollowedTopicsPage() {
  const topics = userStore.get().followedTopics
  return (
    <main className="content-area">
      <header className="page-header">
        <h1 className="page-title">Followed Topics</h1>
        <p className="page-subtitle">Threads and categories you follow.</p>
      </header>

      {topics.length === 0 ? (
        <div className="empty">You're not following any topics yet.</div>
      ) : (
        <div className="chip-row">
          {topics.map((t) => (
            <span key={t} className="chip chip-yellow">
              {t}
            </span>
          ))}
        </div>
      )}
    </main>
  )
}
