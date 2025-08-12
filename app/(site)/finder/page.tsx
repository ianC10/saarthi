"use client"

import { useMemo, useState } from "react"
import FinderMap from "@/components/map/finder-map"
import { providers as baseProviders, type Provider } from "@/lib/data"
import { usePreferences } from "@/context/preferences-context"

const CITY_CENTER: Record<string, { lat: number; lng: number }> = {
  delhi: { lat: 28.6139, lng: 77.209 },
  mumbai: { lat: 19.076, lng: 72.8777 },
  pune: { lat: 18.5204, lng: 73.8567 },
  rohini: { lat: 28.7393, lng: 77.0566 },
}

export default function FinderPage() {
  const [city, setCity] = useState("")
  const [type, setType] = useState<Provider["type"] | "All">("All")
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const { t } = usePreferences()

  const results = useMemo(() => {
    return baseProviders.filter((p) => {
      const cityMatch = !city || p.city.toLowerCase().includes(city.toLowerCase())
      const typeMatch = type === "All" || p.type === type
      return cityMatch && typeMatch
    })
  }, [city, type])

  const cityCenter = useMemo(() => {
    const key = city.trim().toLowerCase()
    return CITY_CENTER[key] ?? null
  }, [city])

  return (
    <main className="content-area" aria-label={t("finder")}>
      <header className="page-header">
        <h1 className="page-title">{t("finder")}</h1>
        <p className="page-subtitle">{t("finderBlurb")}</p>
      </header>

      <div className="finder-layout">
        <div className="finder-controls">
          <div className="filters-group">
            <label className="filters-label">{t("city")}</label>
            <input
              className="input"
              placeholder={t("enterCity")}
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>
          <div className="filters-group">
            <label className="filters-label">{t("type")}</label>
            <select
              className="input"
              value={type}
              onChange={(e) => setType(e.target.value as Provider["type"] | "All")}
            >
              <option>All</option>
              <option>School</option>
              <option>Therapist</option>
              <option>NGO</option>
            </select>
          </div>
        </div>

        <div className="map-card">
          <FinderMap providers={results} selectedId={selectedId} cityCenter={cityCenter} />
          <div className="map-legend">
            <span className="legend-dot school" /> School
            <span className="legend-dot therapist" /> Therapist
            <span className="legend-dot ngo" /> NGO
          </div>
        </div>

        <div className="finder-results">
          {results.length === 0 ? (
            <div className="empty">
              <p>{t("noProviders")}</p>
            </div>
          ) : (
            results.map((r) => (
              <article key={r.id} className="result-card">
                <div className="result-head">
                  <h3 className="result-title">{r.name}</h3>
                  <span
                    className={`badge ${r.type === "School" ? "badge-info" : r.type === "Therapist" ? "badge-success" : "badge-warn"}`}
                  >
                    {r.type}
                  </span>
                </div>
                <p className="muted">
                  {r.city} • {t("rating")}: {r.rating.toFixed(1)}
                </p>
                <p className="result-desc">{r.description}</p>
                <div className="result-actions">
                  <button className="btn-outline" onClick={() => setSelectedId(r.id)}>
                    View on map
                  </button>
                  <button className="btn-primary">{t("contact")}</button>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </main>
  )
}
