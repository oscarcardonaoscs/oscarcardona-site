import { useState } from "react";

export default function Contact({ t }) {
  const [note, setNote] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    setNote(t.contact.notes.sent);
  };

  const onCopy = async () => {
    const email = "contacto@oscarcardona.one";
    try {
      await navigator.clipboard.writeText(email);
      setNote(t.contact.notes.copied);
    } catch {
      setNote(email);
    }
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <h2>{t.contact.title}</h2>
        <p className="sub">{t.contact.sub}</p>

        <div className="contact">
          <div className="card pad16">
            <form onSubmit={onSubmit}>
              <label htmlFor="name">{t.contact.form.name}</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder={t.contact.placeholders.name}
                required
              />

              <label htmlFor="email">{t.contact.form.email}</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder={t.contact.placeholders.email}
                required
              />

              <label htmlFor="message">{t.contact.form.msg}</label>
              <textarea
                id="message"
                name="message"
                placeholder={t.contact.placeholders.msg}
                required
              />

              <div className="ctaRow mt12">
                <button className="btn primary" type="submit">
                  {t.contact.form.send}
                </button>
                <button className="btn" type="button" onClick={onCopy}>
                  {t.contact.form.copy}
                </button>
              </div>

              {note ? (
                <div className="note" aria-live="polite">
                  {note}
                </div>
              ) : null}
            </form>
          </div>

          <div className="card pad16">
            <h3 className="m0">{t.contact.side.title}</h3>
            <p className="muted m0">{t.contact.side.text}</p>

            <div className="links">
              <a className="link" href="mailto:contacto@oscarcardona.one">
                contacto@oscarcardona.one
              </a>
              <a className="link" href="#">
                {t.contact.side.phone}
              </a>
              <a className="link" href="#">
                LinkedIn
              </a>
              <a className="link" href="#">
                GitHub
              </a>
            </div>

            <p className="note">{t.contact.side.privacy}</p>

            <div className="card miniCard noShadow">
              <b>{t.contact.side.bottomTitle}</b>
              <p className="muted mt6">{t.contact.side.bottomText}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
