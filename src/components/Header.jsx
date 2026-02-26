export default function Header({ t, lang, onToggleLang, onNav }) {
  return (
    <header className="topbar">
      <div className="container">
        <div className="nav">
          <a
            className="brand"
            href={`/${lang}`}
            onClick={(e) => (e.preventDefault(), onNav("top"))}
          >
            <span>Oscar Cardona</span>
            <span className="pill">{t.pill}</span>
          </a>

          <nav className="menu">
            <a
              href={`/${lang}#services`}
              onClick={(e) => (e.preventDefault(), onNav("services"))}
            >
              {t.nav.services}
            </a>
            <a
              href={`/${lang}#work`}
              onClick={(e) => (e.preventDefault(), onNav("work"))}
            >
              {t.nav.work}
            </a>
            <a
              href={`/${lang}#process`}
              onClick={(e) => (e.preventDefault(), onNav("process"))}
            >
              {t.nav.process}
            </a>
            <a
              href={`/${lang}#contact`}
              onClick={(e) => (e.preventDefault(), onNav("contact"))}
            >
              {t.nav.contact}
            </a>

            <button className="langbtn" type="button" onClick={onToggleLang}>
              {lang === "es" ? "EN" : "ES"}
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
