export default function Hero({ t, onNav }) {
  return (
    <section className="hero" id="top">
      <div className="container">
        <div className="heroGrid">
          <div>
            <h1>{t.hero.title}</h1>
            <p className="lead">{t.hero.lead}</p>

            <div className="ctaRow">
              <a
                className="btn primary"
                href="#contact"
                onClick={(e) => (e.preventDefault(), onNav("contact"))}
              >
                {t.hero.ctaPrimary}
              </a>
              <a
                className="btn"
                href="#work"
                onClick={(e) => (e.preventDefault(), onNav("work"))}
              >
                {t.hero.ctaSecondary}
              </a>
            </div>

            <div className="micro">
              {t.hero.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="card heroCard">
            <h3>{t.hero.expectTitle}</h3>

            <div className="grid3 mt12">
              {t.hero.expect.map((item) => (
                <div className="card miniCard" key={item.title}>
                  <b>{item.title}</b>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>

            <div className="kpiRow">
              {t.hero.kpis.map((k) => (
                <span className="kpi" key={k}>
                  {k}
                </span>
              ))}
            </div>

            <p className="note">{t.hero.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
