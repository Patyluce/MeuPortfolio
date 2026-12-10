import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export const secoes = [
  { id: "projetos", label: "Projetos" },
  { id: "jornada", label: "Minha jornada" },
  { id: "cargo", label: "Cargo atual" },
  { id: "livros", label: "Livros" },
  { id: "contatos", label: "Contatos" },
];

export default function Header() {
  const [aberto, setAberto] = useState(false);
  const [ativa, setAtiva] = useState("");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => e.isIntersecting && setAtiva(e.target.id));
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    secoes.forEach(({ id }) => {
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
          Meu <span>Portfólio</span>
        </a>

        <button
          className="menu-btn"
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={aberto}
          aria-controls="menu-principal"
          onClick={() => setAberto((v) => !v)}
        >
          {aberto ? <X size={26} /> : <Menu size={26} />}
        </button>

        <nav id="menu-principal" className={`menu ${aberto ? "aberto" : ""}`} aria-label="Principal">
          {secoes.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={ativa === id ? "ativo" : ""}
              aria-current={ativa === id ? "true" : undefined}
              onClick={() => setAberto(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}