"use client"

import { useState } from "react"
import { usePreferences } from "@/context/preferences-context"

export default function AccessibilityPage() {
  const { fontScale, setFontScale, highContrast, setHighContrast, language, setLanguage, t } = usePreferences()
  const [previewText] = useState("Saarthi is built on dignity, empathy, accessibility, and empowerment.")

  return (
    <main className="content-area">
      <header className="page-header">
        <h1 className="page-title">{t("accessibilitySettings")}</h1>
        <p className="page-subtitle">{t("accessibilityBlurb")}</p>
      </header>

      <section className="grid-2">
        <article className="card">
          <div className="card-header">
            <h2 className="card-title">{t("textSize")}</h2>
            <p className="card-subtitle">{t("textSizeDesc")}</p>
          </div>
          <div className="slider-row">
            <input
              aria-label={t("textSize")}
              type="range"
              min={0.85}
              max={1.35}
              step={0.05}
              value={fontScale}
              onChange={(e) => setFontScale(Number.parseFloat(e.target.value))}
            />
            <div className="muted">
              {t("current")} {Math.round(fontScale * 100)}%
            </div>
          </div>
        </article>

        <article className="card">
          <div className="card-header">
            <h2 className="card-title">{t("contrastMode")}</h2>
            <p className="card-subtitle">{t("contrastDesc")}</p>
          </div>
          <div className="switch-row">
            <label className="switch">
              <input
                aria-label={t("contrastMode")}
                type="checkbox"
                checked={highContrast}
                onChange={(e) => setHighContrast(e.target.checked)}
              />
              <span>{highContrast ? t("highContrast") : t("standardContrast")}</span>
            </label>
          </div>
        </article>

        <article className="card">
          <div className="card-header">
            <h2 className="card-title">{t("language")}</h2>
            <p className="card-subtitle">{t("languageDesc")}</p>
          </div>
          <div className="lang-row">
            <button className={`chip ${language === "en" ? "chip-active" : ""}`} onClick={() => setLanguage("en")}>
              English
            </button>
            <button className={`chip ${language === "hi" ? "chip-active" : ""}`} onClick={() => setLanguage("hi")}>
              हिन्दी
            </button>
          </div>
        </article>

        <article className="card">
          <div className="card-header">
            <h2 className="card-title">{t("preview")}</h2>
            <p className="card-subtitle">{t("previewDesc")}</p>
          </div>
          <div className="preview-box">
            <p>{previewText}</p>
          </div>
        </article>
      </section>
    </main>
  )
}
