import { useEffect, useState } from "react";
import { Menu, X, Globe } from "lucide-react";
import { useIdioma } from "../i18n/idioma";

export const secoes = ["projetos", "jornada", "cargo", "livros", "contatos"];

export default function Header() {
  const { t, lang, alternar } = useIdioma();
  const [aberto, setAberto] = useState(false);
  const [ativa, setAtiva] = useState("");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => e.isIntersecting && setAtiva(e.target.id));
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    secoes.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    const topo = document.getElementById("inicio");
    if (topo) obs.observe(topo);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const fechar = (e) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", fechar);
    return () => window.removeEventListener("keydown", fechar);
  }, []);

  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#inicio" className="logo" onClick={() => setAberto(false)}>
                 <a href="#inicio" className="logo" onClick={() => setAberto(false)}>
          {t.logo.parte1} <span>{t.logo.parte2}</span>
        </a>

        </a>

        <div className="header-direita">
          <nav id="menu-principal" className={`menu ${aberto ? "aberto" : ""}`} aria-label={t.menuPrincipal}>
            {secoes.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className={ativa === id ? "ativo" : ""}
                aria-current={ativa === id ? "true" : undefined}
                onClick={() => setAberto(false)}
              >
                {t.menu[id]}
              </a>
            ))}
          </nav>

          <button className="idioma-btn" onClick={alternar} aria-label={t.trocarIdioma} title={t.trocarIdioma}>
            <Globe size={18} aria-hidden="true" />
            <span className={lang === "pt" ? "on" : ""}>PT</span>
            <span aria-hidden="true">|</span>
            <span className={lang === "en" ? "on" : ""}>EN</span>
          </button>

          <button
            className="menu-btn"
            aria-label={aberto ? t.menuFechar : t.menuAbrir}
            aria-expanded={aberto}
            aria-controls="menu-principal"
            onClick={() => setAberto((v) => !v)}
          >
            {aberto ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>
    </header>
  );
}