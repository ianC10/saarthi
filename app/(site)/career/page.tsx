"use client"
import { usePreferences } from "@/context/preferences-context"

const jobs = [
  {
    id: 1,
    title: "Front Desk Associate",
    org: "Inclusive Co.",
    location: "Pune",
    type: "Part-time",
    tags: ["18+", "Autism-friendly"],
  },
  {
    id: 2,
    title: "Data Entry Intern",
    org: "TechBridge",
    location: "Delhi",
    type: "Internship",
    tags: ["18+", "Low vision support"],
  },
  {
    id: 3,
    title: "Bakery Assistant",
    org: "SweetStart",
    location: "Mumbai",
    type: "Full-time",
    tags: ["16+", "Intellectual disability support"],
  },
]

const skills = [
  "Resume builder",
  "Interview practice prompts",
  "Workplace accommodations guide",
  "Soft skills: teamwork and communication",
]

export default function CareerPage() {
  const { t } = usePreferences()
  return (
    <main className="content-area">
      <header className="page-header">
        <h1 className="page-title">{t("careerHub")}</h1>
        <p className="page-subtitle">{t("careerBlurb")}</p>
      </header>

      <section className="grid-2">
        <article className="card">
          <div className="card-header">
            <h2 className="card-title">{t("openRoles")}</h2>
            <p className="card-subtitle">{t("inclusiveEmployers")}</p>
          </div>
          <ul className="list">
            {jobs.map((j) => (
              <li key={j.id} className="job-item">
                <div>
                  <div className="job-title">{j.title}</div>
                  <div className="muted">
                    {j.org} • {j.location} • {j.type}
                  </div>
                  <div className="chip-row">
                    {j.tags.map((tg) => (
                      <span key={tg} className="chip">
                        {tg}
                      </span>
                    ))}
                  </div>
                </div>
                <button className="btn-primary">{t("apply")}</button>
              </li>
            ))}
          </ul>
        </article>

        <article className="card">
          <div className="card-header">
            <h2 className="card-title">{t("skillBuilder")}</h2>
            <p className="card-subtitle">{t("skillBlurb")}</p>
          </div>
          <ul className="list">
            {skills.map((s) => (
              <li key={s} className="list-item">
                <span className="dot" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
          <div className="flex-row">
            <button className="btn-outline">{t("startLearning")}</button>
            <button className="btn-secondary">{t("downloadKit")}</button>
          </div>
        </article>
      </section>
    </main>
  )
}
