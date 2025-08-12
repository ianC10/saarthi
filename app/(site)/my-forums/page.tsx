"use client"
import { forumCategories } from "@/lib/forum-categories"
import { userStore } from "@/lib/user-store"

export default function MyForumsPage() {
  const joined = userStore.get().joinedForums
  const list = forumCategories.filter((c) => joined.includes(c.id))

  return (
    <main className="content-area">
      <header className="page-header">
        <h1 className="page-title">My Forums</h1>
        <p className="page-subtitle">Spaces you have joined.</p>
      </header>

      {list.length === 0 ? (
        <div className="empty">You haven't joined any forums yet.</div>
      ) : (
        <section className="grid-2">
          {list.map((c) => (
            <article key={c.id} className="card">
              <div className="card-header">
                <h2 className="card-title">{c.name}</h2>
                <p className="card-subtitle">{c.description}</p>
              </div>
              <div className="flex-row">
                <button
                  className="btn-secondary"
                  onClick={() => {
                    userStore.toggleJoin(c.id)
                    location.reload()
                  }}
                >
                  Leave
                </button>
                <a className="btn-outline" href="/browse">
                  Browse more
                </a>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  )
}
