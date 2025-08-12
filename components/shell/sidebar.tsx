"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"

type NavItem = { href: string; label: string; icon?: string }
type Section = { label: string; items: NavItem[] }

const SECTIONS: Section[] = [
  {
    label: "Main Forum",
    items: [
      { href: "/community", label: "Home / Overview", icon: "🏠" },
      { href: "/browse", label: "Browse Forums", icon: "🧭" },
      { href: "/create", label: "Create Discussion", icon: "➕" },
      { href: "/join-forum", label: "Join a Forum", icon: "👥" },
      { href: "/search", label: "Search Forums", icon: "🔎" },
    ],
  },
  {
    label: "Your Activity",
    items: [
      { href: "/my-forums", label: "My Forums", icon: "📌" },
      { href: "/my-history", label: "My Posts & Replies", icon: "📝" },
      { href: "/messages", label: "Messages", icon: "✉️" },
      { href: "/notifications", label: "Notifications", icon: "🔔" },
      { href: "/followed", label: "Followed Topics", icon: "⭐" },
    ],
  },
  {
    label: "More",
    items: [
      { href: "/resources", label: "Resources", icon: "📚" },
      { href: "/finder", label: "Therapist & School Finder", icon: "🗺️" },
      { href: "/career", label: "Career & Skill Hub", icon: "💼" },
      { href: "/about", label: "About Us", icon: "ℹ️" },
      { href: "/contact", label: "Contact", icon: "☎️" },
      { href: "/join", label: "Join Us", icon: "📝" },
    ],
  },
]

export function Sidebar() {
  const pathname = usePathname()
  return (
    <nav className="sidebar" aria-label="Primary">
      <div className="brand">
        <span className="logo-dot" aria-hidden="true" />
        <span className="brand-name">Saarthi</span>
      </div>

      {SECTIONS.map((section) => (
        <div key={section.label} className="nav-section">
          <div className="nav-section-label">{section.label}</div>
          <ul className="nav-list">
            {section.items.map((item) => {
              const active = pathname === item.href
              return (
                <li key={item.href}>
                  <Link className={`nav-link ${active ? "active" : ""}`} href={item.href}>
                    <span aria-hidden="true">{item.icon}</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}
