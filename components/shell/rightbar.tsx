"use client"

export function Rightbar() {
  return (
    <aside className="rightbar" aria-label="Community Highlights">
      <article className="card welcome-card">
        <img className="cover" src="/gentle-gradient-sky.png" alt="" />
        <div className="welcome-body">
          <img className="avatar-lg" src="/diverse-user-avatars.png" alt="" />
          <div>
            <div className="muted">{"Welcome back,"}</div>
            <div className="welcome-name">{"Parent"}</div>
            <span className="badge badge-info">{"Member"}</span>
          </div>
        </div>
      </article>

      <article className="card">
        <div className="card-header">
          <h2 className="card-title">{"Leaderboard"}</h2>
          <p className="card-subtitle">{"Top contributors this month"}</p>
        </div>
        <ol className="leaderboard">
          {["Anita", "Rahul", "Sara", "Mohan", "Leela"].map((name, idx) => (
            <li key={name} className="leader-item">
              <div className="leader-left">
                <span className="rank">{idx + 1}</span>
                <img
                  className="avatar"
                  src={`/diverse-group-avatars.png?height=24&width=24&query=avatar%20${idx + 1}`}
                  alt=""
                />
                <span>{name}</span>
              </div>
              <div className="leader-score">{300 - idx * 32}</div>
            </li>
          ))}
        </ol>
      </article>
    </aside>
  )
}
