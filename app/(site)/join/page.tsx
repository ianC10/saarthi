"use client"

import { useState } from "react"
import { usePreferences } from "@/context/preferences-context"

export default function JoinPage() {
  const { t } = usePreferences()
  const [mode, setMode] = useState<"user" | "partner">("user")

  return (
    <main className="content-area">
      <header className="page-header">
        <h1 className="page-title">{t("joinUs")}</h1>
        <p className="page-subtitle">{t("joinBlurb")}</p>
      </header>

      <div className="toggle-row">
        <button className={`chip ${mode === "user" ? "chip-active" : ""}`} onClick={() => setMode("user")}>
          {t("joinAsParent")}
        </button>
        <button className={`chip ${mode === "partner" ? "chip-active" : ""}`} onClick={() => setMode("partner")}>
          {t("joinAsPartner")}
        </button>
      </div>

      <form
        className="card form"
        onSubmit={(e) => {
          e.preventDefault()
          alert(t("formSaved"))
        }}
      >
        {mode === "user" ? (
          <>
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
            <div className="grid-2">
              <div className="form-group">
                <label className="filters-label">{t("ageGroup")}</label>
                <select className="input">
                  <option>0-5</option>
                  <option>6-12</option>
                  <option>13-17</option>
                  <option>18+</option>
                </select>
              </div>
              <div className="form-group">
                <label className="filters-label">{t("city")}</label>
                <input className="input" />
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="grid-2">
              <div className="form-group">
                <label className="filters-label">{t("orgName")}</label>
                <input className="input" required />
              </div>
              <div className="form-group">
                <label className="filters-label">{t("type")}</label>
                <select className="input">
                  <option>School</option>
                  <option>Therapist</option>
                  <option>NGO</option>
                </select>
              </div>
            </div>
            <div className="grid-2">
              <div className="form-group">
                <label className="filters-label">{t("city")}</label>
                <input className="input" />
              </div>
              <div className="form-group">
                <label className="filters-label">{t("contact")}</label>
                <input className="input" />
              </div>
            </div>
          </>
        )}
        <div className="flex-row">
          <button className="btn-primary" type="submit">
            {t("register")}
          </button>
          <button className="btn-secondary" type="reset">
            {t("reset")}
          </button>
        </div>
      </form>
    </main>
  )
}
