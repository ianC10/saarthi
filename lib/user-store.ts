export type UserProfile = {
  name: string
  role: "Parent" | "Therapist" | "Educator" | "Caregiver" | "Student" | "Other"
  city?: string
  bio?: string
}

type Notification = { id: string; text: string; createdAt: string; read: boolean }
type Message = {
  id: string
  with: string
  createdAt: string
  messages: { from: "me" | "them"; text: string; at: string }[]
}

const KEY = "saarthi-user"
type UserState = {
  joinedForums: string[]
  followedTopics: string[]
  profile: UserProfile
  notifications: Notification[]
  conversations: Message[]
}

const defaultState: UserState = {
  joinedForums: [],
  followedTopics: [],
  profile: { name: "You", role: "Parent" },
  notifications: [
    {
      id: "n1",
      text: "Welcome to Saarthi! Explore forums to get started.",
      createdAt: new Date().toISOString(),
      read: false,
    },
  ],
  conversations: [
    {
      id: "c1",
      with: "Community Moderator",
      createdAt: new Date().toISOString(),
      messages: [{ from: "them", text: "Welcome! Let us know if you need help.", at: new Date().toISOString() }],
    },
  ],
}

function read(): UserState {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw) as UserState
  } catch {}
  return defaultState
}
function write(s: UserState) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s))
  } catch {}
}

export const userStore = {
  get: read,
  set: write,

  toggleJoin(forumId: string) {
    const s = read()
    const set = new Set(s.joinedForums)
    set.has(forumId) ? set.delete(forumId) : set.add(forumId)
    s.joinedForums = Array.from(set)
    write(s)
    return s.joinedForums
  },
  isJoined(forumId: string) {
    return read().joinedForums.includes(forumId)
  },

  toggleFollow(topic: string) {
    const s = read()
    const set = new Set(s.followedTopics)
    set.has(topic) ? set.delete(topic) : set.add(topic)
    s.followedTopics = Array.from(set)
    write(s)
    return s.followedTopics
  },
  isFollowed(topic: string) {
    return read().followedTopics.includes(topic)
  },

  profile() {
    return read().profile
  },
  saveProfile(p: Partial<UserProfile>) {
    const s = read()
    s.profile = { ...s.profile, ...p }
    write(s)
    return s.profile
  },

  notifications() {
    return read().notifications
  },
  markAllRead() {
    const s = read()
    s.notifications = s.notifications.map((n) => ({ ...n, read: true }))
    write(s)
    return s.notifications
  },

  conversations() {
    return read().conversations
  },
  sendMessage(convId: string, text: string) {
    const s = read()
    const conv = s.conversations.find((c) => c.id === convId)
    if (conv) conv.messages.push({ from: "me", text, at: new Date().toISOString() })
    write(s)
    return conv
  },
  newConversation(withName: string) {
    const s = read()
    const id = `c${Date.now()}`
    const conv: Message = { id, with: withName, createdAt: new Date().toISOString(), messages: [] }
    s.conversations.unshift(conv)
    write(s)
    return conv
  },
}
