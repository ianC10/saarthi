"use client"
import { forumCategories } from "@/lib/forum-categories"
import { userStore } from "@/lib/user-store"

export default function BrowseForumsPage() {
  const joined = userStore.get().joinedForums
  const followed = userStore.get().followedTopics

  return (
    <main className="content-area">
      <header className="page-header">
        <h1 className="page-title">Browse Forums</h1>
        <p className="page-subtitle">Explore categories by disability, age, education, therapy, and accessibility.</p>
      </header>

      <section className="grid-3">
        {forumCategories.map((c) => {
          const isJoined = joined.includes(c.id)
          const isFollowed = followed.includes(c.name)
          return (
            <article key={c.id} className="card">
              <div className="card-header">
                <h2 className="card-title">{c.name}</h2>
                <p className="card-subtitle">{c.description}</p>
              </div>
              <div className="flex-row">
                <button
                  className={isJoined ? "btn-secondary" : "btn-primary"}
                  onClick={() => {
                    userStore.toggleJoin(c.id)
                    location.reload()
                  }}
                >
                  {isJoined ? "Joined" : "Join"}
                </button>
                <button
                  className="btn-outline"
                  onClick={() => {
                    userStore.toggleFollow(c.name)
                    location.reload()
                  }}
                >
                  {isFollowed ? "Following" : "Follow"}
                </button>
              </div>
            </article>
          )
        })}
      </section>
    </main>
  )
}
