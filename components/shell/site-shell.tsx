"use client"

import type React from "react"
import { Sidebar } from "./sidebar"
import { Header } from "./header"
import { Rightbar } from "./rightbar"
import { usePreferences } from "@/context/preferences-context"

export function SiteShell({ children }: { children: React.ReactNode }) {
  const { fontScale, highContrast } = usePreferences()

  return (
    <div className={`app-shell ${highContrast ? "hc" : ""}`} style={{ ["--font-scale" as any]: fontScale }}>
      <Header />
      <div className="app-body">
        <Sidebar />
        <div className="app-main" role="main">
          {children}
        </div>
        <Rightbar />
      </div>
    </div>
  )
}
