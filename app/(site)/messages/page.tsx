"use client"

import { useMemo, useState } from "react"
import { userStore } from "@/lib/user-store"

export default function MessagesPage() {
  const [state, setState] = useState(userStore.get())
  const [text, setText] = useState("")
  const conv = useMemo(() => state.conversations[0], [state])

  function send() {
    if (!text.trim()) return
    userStore.sendMessage(conv.id, text.trim())
    setText("")
    setState(userStore.get())
  }

  return (
    <main className="content-area">
      <header className="page-header">
        <h1 className="page-title">Messages</h1>
        <p className="page-subtitle">Private conversations with other members.</p>
      </header>

      <section className="card" style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 12 }}>
        <aside className="card" style={{ padding: 8 }}>
          <ul className="nav-list">
            {state.conversations.map((c) => (
              <li key={c.id} className="nav-link">
                <span aria-hidden="true">💬</span>
                <span>{c.with}</span>
              </li>
            ))}
          </ul>
        </aside>
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Chat with {conv.with}</h2>
          </div>
          <div style={{ display: "grid", gap: 8, maxHeight: 320, overflow: "auto", paddingBottom: 8 }}>
            {conv.messages.map((m, i) => (
              <div key={i} style={{ justifySelf: m.from === "me" ? "end" : "start" }}>
                <div className={`chip ${m.from === "me" ? "chip-active" : ""}`}>{m.text}</div>
              </div>
            ))}
          </div>
          <form
            className="flex-row"
            onSubmit={(e) => {
              e.preventDefault()
              send()
            }}
          >
            <input
              className="input"
              placeholder="Type a message…"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <button className="btn-primary" type="submit">
              Send
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}
