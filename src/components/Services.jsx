export default function Services({ t }) {
  return (
    <section className="section" id="services">
      <div className="container">
        <h2>{t.services.title}</h2>
        <p className="sub">{t.services.sub}</p>

        <div className="grid3">
          {t.services.items.map((s) => (
            <div className="card svc" key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
