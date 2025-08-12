"use client"
import Link from "next/link"

export function Header() {
  return (
    <header className="topbar">
      <div className="topbar-left">
        {/* Title now routes to the forum home/overview */}
        <Link href="/community" className="topbar-title" aria-label="Go to forum home">
          Saarthi Community
        </Link>
      </div>
      <div className="topbar-center" role="search">
        <input
          className="search"
          placeholder="Search topics and discussions"
          aria-label="Search topics and discussions"
        />
      </div>
      <div className="topbar-right">
        <Link className="btn-secondary small" href="/accessibility">
          Accessibility
        </Link>
        <img className="avatar" src="/diverse-user-avatars.png" alt="" />
      </div>
    </header>
  )
}
