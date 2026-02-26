export default function Footer({ t }) {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div>
          © {year} Oscar Cardona — {t.footer}
        </div>
      </div>
    </footer>
  );
}
