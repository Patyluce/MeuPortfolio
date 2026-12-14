import { useIdioma } from "../i18n/idioma";

export default function Footer() {
  const { t } = useIdioma();
  return (
    <footer className="footer">
      <div className="container">
        <p>© {new Date().getFullYear()} Patrícia Lucena · {t.footer.feitoCom}</p>
        <a href="#inicio">{t.footer.topo}</a>
      </div>
    </footer>
  );
}