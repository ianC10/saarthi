export type ForumCategory = {
  id: string
  name: string
  description: string
}

export const forumCategories: ForumCategory[] = [
  {
    id: "disability-type",
    name: "Disability Type",
    description: "Autism, ADHD, Down syndrome, physical, sensory, learning.",
  },
  { id: "age-group", name: "Age Group", description: "Early years (0-5), 6-12, teens (13-17), adults (18+)." },
  {
    id: "caregiver-support",
    name: "Caregiver Support",
    description: "Self-care, respite, community groups, mental health.",
  },
  { id: "education", name: "Education", description: "Inclusive schools, IEPs, accommodations, assistive technology." },
  { id: "therapy", name: "Therapy", description: "Speech, OT, PT, behavioral, sensory integration." },
  {
    id: "accessibility-tips",
    name: "Accessibility Tips",
    description: "Daily living aids, travel, communication strategies.",
  },
]
