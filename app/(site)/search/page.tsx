"use client"

import { useEffect, useMemo, useState } from "react"
import { useSearchParams } from "next/navigation"
import { getInitialPosts } from "@/lib/storage"

export default function SearchForumsPage() {
  const params = useSearchParams()
  const qParam = params.get("q") ?? ""
  const [query, setQuery] = useState(qParam)
  const [topic, setTopic] = useState("All")
  const [age, setAge] = useState("All")
  const [sort, setSort] = useState("relevance")

  const [posts, setPosts] = useState(() => getInitialPosts())
  useEffect(() => setQuery(qParam), [qParam])

  const results = useMemo(() => {
    let list = posts.filter((p) => {
      const matchesQ =
        !query ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.content.toLowerCase().includes(query.toLowerCase())
      const matchesTopic = topic === "All" || p.topic === topic
      const matchesAge = age === "All" || p.ageGroup === age
      return matchesQ && matchesTopic && matchesAge
    })
    if (sort === "date") list = list.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
    if (sort === "likes") list = list.sort((a, b) => b.likes - a.likes)
    return list
  }, [posts, query, topic, age, sort])

  return (
    <main className="content-area">
      <header className="page-header">
        <h1 className="page-title">Search Forums</h1>
        <p className="page-subtitle">Use filters to find the most relevant threads.</p>
      </header>

      <div className="finder-controls">
        <div className="filters-group">
          <label className="filters-label">Search</label>
          <input
            className="input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type to search…"
          />
        </div>
        <div className="filters-group">
          <label className="filters-label">Topic</label>
          <select className="input" value={topic} onChange={(e) => setTopic(e.target.value)}>
            <option>All</option>
            <option>Schools</option>
            <option>Therapies</option>
            <option>Medications</option>
            <option>Daily Living</option>
            <option>Reviews</option>
          </select>
        </div>
        <div className="filters-group">
          <label className="filters-label">Age Group</label>
          <select className="input" value={age} onChange={(e) => setAge(e.target.value)}>
            <option>All</option>
            <option>0-5</option>
            <option>6-12</option>
            <option>13-17</option>
            <option>18+</option>
          </select>
        </div>
        <div className="filters-group">
          <label className="filters-label">Sort by</label>
          <select className="input" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="relevance">Relevance</option>
            <option value="date">Newest</option>
            <option value="likes">Most liked</option>
          </select>
        </div>
      </div>

      <div className="finder-results">
        {results.length === 0 ? (
          <div className="empty">No matches found.</div>
        ) : (
          results.map((p) => (
            <article key={p.id} className="result-card">
              <div className="result-head">
                <h3 className="result-title">{p.title}</h3>
                <span className="badge">{p.topic}</span>
              </div>
              <p className="muted">
                {p.ageGroup} • {new Date(p.createdAt).toLocaleDateString()}
              </p>
              <p className="result-desc">{p.content}</p>
              <div className="result-actions">
                {/* View thread now routes to the forum home/overview */}
                <a className="btn-outline" href="/community">
                  View thread
                </a>
              </div>
            </article>
          ))
        )}
      </div>
    </main>
  )
}
