"use client"

import { useMemo } from "react"
import { getInitialPosts } from "@/lib/storage"

export default function MyHistoryPage() {
  const posts = getInitialPosts()
  const mine = useMemo(() => posts.filter((p) => p.author === "You" || p.author === "Parent"), [posts])

  return (
    <main className="content-area">
      <header className="page-header">
        <h1 className="page-title">My Posts & Replies</h1>
        <p className="page-subtitle">Your contributions across Saarthi.</p>
      </header>

      {mine.length === 0 ? (
        <div className="empty">No posts yet. Start a discussion to share your experience.</div>
      ) : (
        <div className="finder-results">
          {mine.map((p) => (
            <article key={p.id} className="result-card">
              <div className="result-head">
                <h3 className="result-title">{p.title}</h3>
                <span className="badge">{p.topic}</span>
              </div>
              <p className="muted">
                {p.ageGroup} • {new Date(p.createdAt).toLocaleString()}
              </p>
              <p className="result-desc">{p.content}</p>
            </article>
          ))}
        </div>
      )}
    </main>
  )
}
