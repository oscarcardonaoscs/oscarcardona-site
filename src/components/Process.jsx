export default function Process({ t }) {
  return (
    <section className="section" id="process">
      <div className="container">
        <h2>{t.process.title}</h2>
        <p className="sub">{t.process.sub}</p>

        <div className="steps">
          {t.process.steps.map((s) => (
            <div className="card step" key={s.title}>
              <b>{s.title}</b>
              <div>{s.text}</div>
            </div>
          ))}
        </div>

        <div className="spacer14" />

        <div className="card quote">
          <p>{t.process.quote}</p>
          <div className="who">{t.process.who}</div>
        </div>
      </div>
    </section>
  );
}
