"use client"

import { useMemo, useState, useEffect } from "react"
import { NewPost } from "@/components/forum/new-post"
import { getInitialPosts, savePosts } from "@/lib/storage"
import type { ForumPost } from "@/lib/data"
import { usePreferences } from "@/context/preferences-context"

const AGE_GROUPS = ["0-5", "6-12", "13-17", "18+"] as const
const TOPICS = ["Schools", "Therapies", "Medications", "Daily Living", "Reviews"] as const

export default function CommunityPage() {
  const [posts, setPosts] = useState<ForumPost[]>([])
  const [query, setQuery] = useState("")
  const [ageFilters, setAgeFilters] = useState<string[]>([])
  const [topicFilters, setTopicFilters] = useState<string[]>([])
  const [isComposerOpen, setComposerOpen] = useState(false)
  const [sortBy, setSortBy] = useState<"top" | "newest">("top")
  const { t } = usePreferences()

  const adjustFontSize = (delta: number) => {
    const currentSize = Number.parseFloat(getComputedStyle(document.documentElement).fontSize)
    document.documentElement.style.fontSize = `${Math.max(12, Math.min(24, currentSize + delta))}px`
  }

  const toggleContrast = () => {
    document.body.classList.toggle("high-contrast")
  }

  useEffect(() => {
    const init = getInitialPosts()
    setPosts(init)
  }, [])

  useEffect(() => {
    savePosts(posts)
  }, [posts])

  const filtered = useMemo(() => {
    let result = posts.filter((p) => {
      const matchesQuery =
        !query ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.content.toLowerCase().includes(query.toLowerCase())
      const matchesAge = ageFilters.length === 0 || ageFilters.includes(p.ageGroup)
      const matchesTopic = topicFilters.length === 0 || topicFilters.includes(p.topic)
      return matchesQuery && matchesAge && matchesTopic
    })

    if (sortBy === "newest") {
      result = result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    } else {
      result = result.sort((a, b) => b.likes - a.likes)
    }

    return result
  }, [posts, query, ageFilters, topicFilters, sortBy])

  const mostLikedPosts = useMemo(() => {
    return [...posts].sort((a, b) => b.likes - a.likes).slice(0, 5)
  }, [posts])

  function toggleFilter<T extends string>(value: T, list: string[], setter: (s: string[]) => void) {
    setter(list.includes(value) ? list.filter((v) => v !== value) : [...list, value])
  }

  const handleLike = (postId: string) => {
    setPosts((ps) => ps.map((p) => (p.id === postId ? { ...p, likes: p.likes + 1 } : p)))
  }

  const handleComment = (postId: string, text: string) => {
    setPosts((ps) =>
      ps.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [...p.comments, { text, author: "You", createdAt: new Date().toISOString() }],
            }
          : p,
      ),
    )
  }

  return (
    <div>
      <header>
        <div className="container">
          <div className="brand">Saarthi</div>
          <nav>
            <a href="/" style={{ color: "#374151", textDecoration: "none", fontWeight: "500" }}>
              Home
            </a>
            <a href="/about" style={{ color: "#374151", textDecoration: "none", fontWeight: "500" }}>
              About us
            </a>
            <a href="/finder" style={{ color: "#374151", textDecoration: "none", fontWeight: "500" }}>
              School & Therapist Finder
            </a>
            <a href="/resources" style={{ color: "#374151", textDecoration: "none", fontWeight: "500" }}>
              Resources
            </a>
            <a href="/community" style={{ color: "#6366f1", textDecoration: "none", fontWeight: "500" }}>
              Community
            </a>
            <a href="/career" style={{ color: "#374151", textDecoration: "none", fontWeight: "500" }}>
              Career
            </a>
            <a href="/contact" style={{ color: "#374151", textDecoration: "none", fontWeight: "500" }}>
              Contact us
            </a>
          </nav>
          <div className="controls">
            <button className="control-btn" onClick={() => adjustFontSize(-1)} title="Decrease font size">
              A-
            </button>
            <button className="control-btn" onClick={() => adjustFontSize(1)} title="Increase font size">
              A+
            </button>
            <button className="control-btn" onClick={() => toggleContrast()} title="Toggle high contrast">
              ◐
            </button>
          </div>
        </div>
      </header>

      <style jsx>{`
        header {
          background: white;
          color: #333;
          padding: 1rem 0;
          position: sticky;
          top: 0;
          z-index: 1000;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          border-bottom: 1px solid #e5e7eb;
        }

        header .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
        }

        .brand {
          font-size: 1.8rem;
          font-weight: bold;
          color: #6366f1;
        }

        nav {
          display: flex;
          gap: 2rem;
          flex-wrap: wrap;
        }

        nav a {
          color: #374151;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.3s ease;
        }

        nav a:hover {
          color: #6366f1;
        }

        .controls {
          display: flex;
          gap: 1rem;
          align-items: center;
          flex-wrap: wrap;
        }

        .control-btn {
          background: #f3f4f6;
          border: 1px solid #d1d5db;
          color: #374151;
          padding: 0.5rem;
          border-radius: 5px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .control-btn:hover {
          background: #6366f1;
          color: white;
          border-color: #6366f1;
        }
      `}</style>

      <div className="space-y-6" style={{ padding: "2rem 1rem", backgroundColor: "#f9fafb", minHeight: "100vh" }}>
        {/* Header */}
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Saarthi Community Forum</h1>
          <p className="text-gray-600 mb-4">
            Connect with other families, share experiences, and find support in our caring community.
          </p>
          <button
            onClick={() => setComposerOpen(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            Start New Discussion
          </button>
        </div>

        {/* Most Liked Discussions */}
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Most Liked Discussions</h2>
          <div className="space-y-3">
            {mostLikedPosts.length === 0 ? (
              <p className="text-gray-500 text-sm">No discussions yet.</p>
            ) : (
              mostLikedPosts.map((post, index) => (
                <div
                  key={post.id}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex-shrink-0 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-gray-900 truncate">{post.title}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-gray-500">by {post.author}</span>
                      <span className="bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-full text-xs font-medium">
                        {post.ageGroup}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-indigo-600">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-sm font-medium">{post.likes}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              placeholder="Search discussions..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <div className="flex gap-2">
              <button
                onClick={() => setSortBy("top")}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  sortBy === "top" ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Top
              </button>
              <button
                onClick={() => setSortBy("newest")}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  sortBy === "newest" ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Newest
              </button>
              <button className="bg-indigo-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
                Account
              </button>
            </div>
          </div>

          {/* Age Group Filters */}
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-2">Age Groups:</h3>
            <div className="flex flex-wrap gap-2">
              {AGE_GROUPS.map((age) => (
                <button
                  key={age}
                  onClick={() => toggleFilter(age, ageFilters, setAgeFilters)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                    ageFilters.includes(age)
                      ? "bg-indigo-500 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {age}
                </button>
              ))}
            </div>
          </div>

          {/* Topic Filters */}
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-2">Topics:</h3>
            <div className="flex flex-wrap gap-2">
              {TOPICS.map((topic) => (
                <button
                  key={topic}
                  onClick={() => toggleFilter(topic, topicFilters, setTopicFilters)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                    topicFilters.includes(topic)
                      ? "bg-indigo-500 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Posts */}
        <div className="space-y-4">
          {filtered.length === 0 ? (
            <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm text-center">
              <p className="text-gray-500">No discussions found. Try adjusting your filters or search terms.</p>
            </div>
          ) : (
            filtered.map((post) => (
              <div
                key={post.id}
                className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm hover:border-indigo-300 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center font-medium">
                    {post.author.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-gray-900">{post.author}</h3>
                      <span className="text-gray-500 text-sm">•</span>
                      <span className="text-gray-500 text-sm">{new Date(post.createdAt).toLocaleDateString()}</span>
                      <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded-full text-xs font-medium">
                        {post.ageGroup}
                      </span>
                      <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs font-medium">
                        {post.topic}
                      </span>
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-2">{post.title}</h4>
                    <p className="text-gray-700 mb-4">{post.content}</p>
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => handleLike(post.id)}
                        className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 transition-colors"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {post.likes}
                      </button>
                      <button
                        onClick={() => {
                          const commentText = prompt("Add a comment:")
                          if (commentText?.trim()) {
                            handleComment(post.id, commentText.trim())
                          }
                        }}
                        className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 transition-colors"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                          />
                        </svg>
                        {post.comments.length}
                      </button>
                    </div>
                    {post.comments.length > 0 && (
                      <div className="mt-4 pl-4 border-l-2 border-gray-200 space-y-2">
                        {post.comments.map((comment, idx) => (
                          <div key={idx} className="text-sm">
                            <span className="font-medium text-gray-900">{comment.author}:</span>{" "}
                            <span className="text-gray-700">{comment.text}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* New Post Modal */}
        {isComposerOpen && (
          <NewPost
            onClose={() => setComposerOpen(false)}
            onSubmit={(newPost) => {
              setPosts((ps) => [newPost, ...ps])
              setComposerOpen(false)
            }}
          />
        )}
      </div>
    </div>
  )
}
