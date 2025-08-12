"use client"
import { usePreferences } from "@/context/preferences-context"

const sections = [
  {
    titleKey: "earlyChildhood",
    descKey: "earlyChildhoodDesc",
    items: ["Sensory play guides", "Parent training videos", "IEP basics", "Speech therapy at home"],
  },
  {
    titleKey: "schoolAge",
    descKey: "schoolAgeDesc",
    items: ["Inclusive classrooms", "Assistive tech apps", "Behavior supports", "Exam accommodations"],
  },
  {
    titleKey: "teens",
    descKey: "teensDesc",
    items: ["Social skills groups", "Transition planning", "Life skills", "Peer mentoring"],
  },
  {
    titleKey: "adults",
    descKey: "adultsDesc",
    items: ["Employment rights", "Independent living", "Therapy directories", "Caregiver support"],
  },
]

export default function ResourcesPage() {
  const { t } = usePreferences()
  return (
    <main className="content-area" aria-label={t("resources")}>
      <header className="page-header">
        <h1 className="page-title">{t("resources")}</h1>
        <p className="page-subtitle">{t("resourcesBlurb")}</p>
      </header>
      <div className="grid-3">
        {sections.map((s) => (
          <article key={s.titleKey} className="card">
            <div className="card-header">
              <h2 className="card-title">{t(s.titleKey)}</h2>
              <p className="card-subtitle">{t(s.descKey)}</p>
            </div>
            <ul className="list">
              {s.items.map((it) => (
                <li key={it} className="list-item">
                  <span className="dot" />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
            <button className="btn-outline">{t("viewToolkits")}</button>
          </article>
        ))}
      </div>
    </main>
  )
}
