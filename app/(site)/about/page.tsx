"use client"
import { usePreferences } from "@/context/preferences-context"

export default function AboutPage() {
  const { t } = usePreferences()
  return (
    <main className="content-area">
      <header className="page-header">
        <h1 className="page-title">{t("aboutUs")}</h1>
        <p className="page-subtitle">{t("aboutBlurb")}</p>
      </header>

      <article className="card">
        <div className="card-header">
          <h2 className="card-title">{t("ourPhilosophy")}</h2>
          <p className="card-subtitle">{t("philosophyDesc")}</p>
        </div>
        <div className="grid-2">
          <div className="about-point">
            <h3 className="about-title">{t("ageInclusive")}</h3>
            <p className="muted">{t("ageInclusiveDesc")}</p>
          </div>
          <div className="about-point">
            <h3 className="about-title">{t("crossDisability")}</h3>
            <p className="muted">{t("crossDisabilityDesc")}</p>
          </div>
          <div className="about-point">
            <h3 className="about-title">{t("localMapping")}</h3>
            <p className="muted">{t("localMappingDesc")}</p>
          </div>
          <div className="about-point">
            <h3 className="about-title">{t("communityFirst")}</h3>
            <p className="muted">{t("communityFirstDesc")}</p>
          </div>
        </div>
      </article>
    </main>
  )
}
