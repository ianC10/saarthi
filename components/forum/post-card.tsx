"use client"

import { useState } from "react"
import type { ForumPost } from "@/lib/data"
import { usePreferences } from "@/context/preferences-context"

export function PostCard({
  post,
  onLike,
  onComment,
}: {
  post: ForumPost
  onLike: () => void
  onComment: (text: string) => void
}) {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState("")
  const [pop, setPop] = useState(false)
  const { t } = usePreferences()

  return (
    <article className="card post">
      <header className="post-head">
        <div className="post-author">
          <img className="avatar" src="/diverse-user-avatars.png" alt="" />
          <div>
            <div className="author-name">{post.author}</div>
            <div className="muted">{new Date(post.createdAt).toLocaleDateString()}</div>
          </div>
        </div>
        <div className="post-tags">
          <span className="chip">{post.ageGroup}</span>
          <span className="chip chip-yellow">{post.topic}</span>
        </div>
      </header>

      <h3 className="post-title">{post.title}</h3>
      <p className="post-content">{post.content}</p>

      <footer className="post-actions">
        <button
          className={`btn-icon ${pop ? "pop" : ""}`}
          onClick={() => {
            onLike()
            setPop(true)
            setTimeout(() => setPop(false), 250)
          }}
          aria-label={t("like")}
          data-tip={t("like")}
        >
          ❤️ {post.likes}
        </button>
        <button
          className="btn-icon"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={`comments-${post.id}`}
          data-tip={t("reply")}
        >
          💬 {post.comments.length}
        </button>
      </footer>

      {open && (
        <section id={`comments-${post.id}`} className="comments">
          <ul className="comment-list">
            {post.comments.map((c, i) => (
              <li key={i} className="comment">
                <img className="avatar" src="/diverse-user-avatars.png" alt="" />
                <div>
                  <div className="comment-meta">
                    <span className="author-name">{c.author}</span>
                    <span className="muted">{new Date(c.createdAt).toLocaleString()}</span>
                  </div>
                  <p>{c.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <form
            className="comment-form"
            onSubmit={(e) => {
              e.preventDefault()
              if (!text.trim()) return
              onComment(text.trim())
              setText("")
            }}
          >
            <input
              className="input"
              placeholder={t("writeComment")}
              value={text}
              onChange={(e) => setText(e.target.value)}
              aria-label={t("writeComment")}
            />
            <button className="btn-primary" type="submit">
              {t("reply")}
            </button>
          </form>
        </section>
      )}
    </article>
  )
}
