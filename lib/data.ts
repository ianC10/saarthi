export type Comment = {
  author: string
  text: string
  createdAt: string
}

export type ForumPost = {
  id: string
  author: string
  title: string
  content: string
  ageGroup: "0-5" | "6-12" | "13-17" | "18+"
  topic: "Schools" | "Therapies" | "Medications" | "Daily Living" | "Reviews"
  likes: number
  comments: Comment[]
  createdAt: string
}

export function createPost(input: {
  title: string
  content: string
  ageGroup: ForumPost["ageGroup"]
  topic: ForumPost["topic"]
}): ForumPost {
  const id = `${Date.now()}`
  return {
    id,
    author: "You",
    title: input.title.trim(),
    content: input.content.trim(),
    ageGroup: input.ageGroup,
    topic: input.topic,
    likes: 0,
    comments: [],
    createdAt: new Date().toISOString(),
  }
}

export const seedPosts: ForumPost[] = [
  {
    id: "1",
    author: "Anita",
    title: "Inclusive schools in Pune for grade 3?",
    content: "Looking for schools with strong resource rooms and OT support. Any reviews or experiences would help.",
    ageGroup: "6-12",
    topic: "Schools",
    likes: 12,
    comments: [
      {
        author: "Rahul",
        text: "Try Rainbow Inclusive Academy. Good counsellors.",
        createdAt: new Date().toISOString(),
      },
    ],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
  },
  {
    id: "2",
    author: "Sara",
    title: "Side effects with new ADHD medication",
    content: "Our teen started on a new dose and has appetite changes. How did you manage mealtimes?",
    ageGroup: "13-17",
    topic: "Medications",
    likes: 21,
    comments: [],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 6).toISOString(),
  },
  {
    id: "3",
    author: "Mohan",
    title: "Affordable speech therapy in Delhi",
    content: "Looking for weekend sessions near Rohini. Any therapist recommendations?",
    ageGroup: "6-12",
    topic: "Therapies",
    likes: 8,
    comments: [],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 9).toISOString(),
  },
  {
    id: "4",
    author: "Leela",
    title: "Daily living tips: visual schedules",
    content: "Visual schedules made mornings calmer for our 8-year-old. Sharing a template if helpful!",
    ageGroup: "6-12",
    topic: "Daily Living",
    likes: 34,
    comments: [{ author: "Anita", text: "Please share the template!", createdAt: new Date().toISOString() }],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(),
  },
  {
    id: "5",
    author: "Arun",
    title: "College support services in Mumbai",
    content: "Any experiences with disability cells in colleges? Looking for accommodations.",
    ageGroup: "18+",
    topic: "Reviews",
    likes: 5,
    comments: [],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12).toISOString(),
  },
]

export type Provider = {
  id: string
  name: string
  type: "School" | "Therapist" | "NGO"
  city: string
  rating: number
  description: string
  lat: number
  lng: number
}

export const providers: Provider[] = [
  {
    id: "p1",
    name: "Rainbow Inclusive Academy",
    type: "School",
    city: "Pune",
    rating: 4.6,
    description: "Inclusive classrooms with resource room and SLP support.",
    lat: 18.5206,
    lng: 73.8569,
  },
  {
    id: "p2",
    name: "StepCare Therapy",
    type: "Therapist",
    city: "Delhi",
    rating: 4.7,
    description: "Speech and occupational therapy. Weekend sessions available.",
    lat: 28.6139,
    lng: 77.209,
  },
  {
    id: "p3",
    name: "Asha Foundation",
    type: "NGO",
    city: "Mumbai",
    rating: 4.4,
    description: "Community programs and caregiver support groups.",
    lat: 19.076,
    lng: 72.8777,
  },
  {
    id: "p4",
    name: "Sunrise School",
    type: "School",
    city: "Delhi",
    rating: 4.2,
    description: "Inclusive policies with exam accommodations.",
    lat: 28.7041,
    lng: 77.1025,
  },
  {
    id: "p5",
    name: "CareBridge OT",
    type: "Therapist",
    city: "Pune",
    rating: 4.5,
    description: "Pediatric OT specializing in sensory integration.",
    lat: 18.5167,
    lng: 73.8563,
  },
]
