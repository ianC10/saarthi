"use client"
import { forumCategories } from "@/lib/forum-categories"
import { userStore } from "@/lib/user-store"

export default function JoinForumPage() {
  const joined = userStore.get().joinedForums
  return (
    <main className="content-area">
      <header className="page-header">
        <h1 className="page-title">Join a Forum</h1>
        <p className="page-subtitle">Quickly join spaces that matter to you.</p>
      </header>

      <section className="grid-2">
        {forumCategories.map((c) => {
          const isJoined = joined.includes(c.id)
          return (
            <article key={c.id} className="result-card">
              <div className="result-head">
                <h3 className="result-title">{c.name}</h3>
                <span className="badge badge-info">Forum</span>
              </div>
              <p className="result-desc">{c.description}</p>
              <div className="result-actions">
                <button
                  className={isJoined ? "btn-secondary" : "btn-primary"}
                  onClick={() => {
                    userStore.toggleJoin(c.id)
                    location.reload()
                  }}
                >
                  {isJoined ? "Joined" : "Join"}
                </button>
                <button className="btn-outline">Preview</button>
              </div>
            </article>
          )
        })}
      </section>
    </main>
  )
}
