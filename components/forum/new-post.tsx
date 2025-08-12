"use client"

import { useState } from "react"
import type { ForumPost } from "@/lib/data"
import { createPost } from "@/lib/data"
import { usePreferences } from "@/context/preferences-context"

export function NewPost({
  onClose,
  onSubmit,
}: {
  onClose: () => void
  onSubmit: (post: ForumPost) => void
}) {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [ageGroup, setAgeGroup] = useState("6-12")
  const [topic, setTopic] = useState("Schools")
  const { t } = usePreferences()

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={t("startDiscussion")}>
      <div className="modal">
        <div className="modal-head">
          <h3>{t("startDiscussion")}</h3>
          <button className="btn-icon" onClick={onClose} aria-label="Close">
            ✖️
          </button>
        </div>
        <div className="grid-2">
          <div className="form-group">
            <label className="filters-label">{t("title")}</label>
            <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="form-group">
            <label className="filters-label">{t("ageGroup")}</label>
            <select className="input" value={ageGroup} onChange={(e) => setAgeGroup(e.target.value)}>
              <option>0-5</option>
              <option>6-12</option>
              <option>13-17</option>
              <option>18+</option>
            </select>
          </div>
        </div>
        <div className="grid-2">
          <div className="form-group">
            <label className="filters-label">{t("topic")}</label>
            <select className="input" value={topic} onChange={(e) => setTopic(e.target.value)}>
              <option>Schools</option>
              <option>Therapies</option>
              <option>Medications</option>
              <option>Daily Living</option>
              <option>Reviews</option>
            </select>
          </div>
          <div className="form-group">
            <label className="filters-label">{t("authorName")}</label>
            <input className="input" placeholder="Parent" disabled />
          </div>
        </div>
        <div className="form-group">
          <label className="filters-label">{t("content")}</label>
          <textarea className="input" rows={5} value={content} onChange={(e) => setContent(e.target.value)} />
        </div>
        <div className="flex-row">
          <button className="btn-secondary" onClick={onClose}>
            {t("cancel")}
          </button>
          <button
            className="btn-primary"
            onClick={() => {
              const post = createPost({ title, content, ageGroup, topic })
              onSubmit(post)
            }}
            disabled={!title.trim() || !content.trim()}
          >
            {t("publish")}
          </button>
        </div>
      </div>
    </div>
  )
}
