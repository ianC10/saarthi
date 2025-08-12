"use client"

import type React from "react"
import { SiteShell } from "@/components/shell/site-shell"
import { PreferencesProvider } from "@/context/preferences-context"

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <PreferencesProvider>
      <SiteShell>{children}</SiteShell>
    </PreferencesProvider>
  )
}
