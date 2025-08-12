import { seedPosts, type ForumPost } from "./data"

const KEY = "saarthi-posts"

export function getInitialPosts(): ForumPost[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw) as ForumPost[]
  } catch {}
  return seedPosts
}

export function savePosts(posts: ForumPost[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(posts))
  } catch {}
}
