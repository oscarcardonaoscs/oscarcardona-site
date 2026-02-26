export default function Work({ t }) {
  return (
    <section className="section" id="work">
      <div className="container">
        <h2>{t.work.title}</h2>
        <p className="sub">{t.work.sub}</p>

        <div className="workGrid">
          {t.work.items.map((w) => (
            <div className="card work" key={w.title}>
              <h3>{w.title}</h3>
              <p className="muted">{w.text}</p>
              <div className="meta">
                {w.badges.map((b) => (
                  <span className="badge" key={b}>
                    {b}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
