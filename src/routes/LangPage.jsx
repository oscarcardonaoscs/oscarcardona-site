import { useMemo, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { translations } from "../i18n/translations";
import useSeo from "../hooks/useSeo";

import Header from "../components/Header";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Work from "../components/Work";
import Process from "../components/Process";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

function scrollToHash(hash) {
  if (!hash) return;
  const id = hash.replace("#", "");
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function LangPage({ lang }) {
  const t = useMemo(() => translations[lang], [lang]);
  const navigate = useNavigate();
  const location = useLocation();

  const seoTitle =
    lang === "es"
      ? "Oscar Cardona | Servicios IT (DB, PHP, Python)"
      : "Oscar Cardona | IT Services (DB, PHP, Python)";

  const seoDesc =
    lang === "es"
      ? "Servicios de IT y desarrollo: optimización MySQL/MariaDB, mantenimiento PHP, automatización con Python y websites. Bilingüe ES/EN."
      : "IT & software services: MySQL/MariaDB optimization, PHP maintenance, Python automation, and websites. Bilingual ES/EN.";

  useSeo({
    title: seoTitle,
    description: seoDesc,
    lang,
    canonicalPath: `/${lang}`,
  });

  useEffect(() => {
    const tm = setTimeout(() => scrollToHash(location.hash), 30);
    return () => clearTimeout(tm);
  }, [location.hash]);

  const onToggleLang = () => {
    const next = lang === "es" ? "en" : "es";
    navigate(`/${next}${location.hash || ""}`);
  };

  const onNav = (id) => {
    navigate({ pathname: `/${lang}`, hash: `#${id}` }, { replace: false });
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <Header t={t} lang={lang} onToggleLang={onToggleLang} onNav={onNav} />
      <main>
        <Hero t={t} onNav={onNav} />
        <Services t={t} />
        <Work t={t} />
        <Process t={t} />
        <Contact t={t} />
        <Footer t={t} />
      </main>
    </>
  );
}
