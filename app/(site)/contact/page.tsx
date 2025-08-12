"use client"

import { useState } from "react"
import { usePreferences } from "@/context/preferences-context"

export default function ContactPage() {
  const { t } = usePreferences()
  const [sent, setSent] = useState(false)

  return (
    <main className="content-area">
      <header className="page-header">
        <h1 className="page-title">{t("contactUs")}</h1>
        <p className="page-subtitle">{t("contactBlurb")}</p>
      </header>

      <form
        className="card form"
        onSubmit={(e) => {
          e.preventDefault()
          setSent(true)
          setTimeout(() => setSent(false), 2000)
          ;(e.currentTarget as HTMLFormElement).reset()
        }}
      >
        <div className="grid-2">
          <div className="form-group">
            <label className="filters-label">{t("yourName")}</label>
            <input className="input" required />
          </div>
          <div className="form-group">
            <label className="filters-label">{t("email")}</label>
            <input className="input" type="email" required />
          </div>
        </div>
        <div className="form-group">
          <label className="filters-label">{t("category")}</label>
          <select className="input">
            <option>{t("generalQuery")}</option>
            <option>{t("reportIssue")}</option>
            <option>{t("partnership")}</option>
          </select>
        </div>
        <div className="form-group">
          <label className="filters-label">{t("message")}</label>
          <textarea className="input" rows={5} required />
        </div>
        <div className="flex-row">
          <button className="btn-primary" type="submit">
            {t("send")}
          </button>
          {sent && <span className="success-text">{t("sentThanks")}</span>}
        </div>
      </form>
    </main>
  )
}
