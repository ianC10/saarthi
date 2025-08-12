"use client"

import { useState } from "react"
import { NewPost } from "@/components/forum/new-post"

export default function CreateDiscussionPage() {
  const [open, setOpen] = useState(true)

  return (
    <main className="content-area">
      <header className="page-header">
        <h1 className="page-title">Create a Discussion</h1>
        <p className="page-subtitle">Start a new thread to share experiences, reviews, and questions.</p>
      </header>

      {!open && (
        <button className="btn-primary" onClick={() => setOpen(true)}>
          Start a discussion
        </button>
      )}

      {open && (
        <NewPost
          onClose={() => setOpen(false)}
          onSubmit={() => {
            alert("Your discussion was published!")
            setOpen(false)
          }}
        />
      )}
    </main>
  )
}
