import { FaGithub, FaLinkedin } from "react-icons/fa";
import astro from "../assets/astro3.png";
import { useIdioma } from "../i18n/idioma";

export default function Contatos() {
  const { t } = useIdioma();
  return (
    <section id="contatos" className="secao contatos">
      <div className="container container-estreito contatos-inner">
        <div>
          <h2 className="secao-titulo">{t.contatos.titulo}</h2>
          <p className="secao-sub">{t.contatos.sub}</p>
          <div className="contatos-links">
            <a className="btn btn-claro" href="https://www.linkedin.com/in/patr%C3%ADcia-lucena-02327b234/" target="_blank" rel="noopener noreferrer">
              <FaLinkedin size={22} /> LinkedIn
            </a>
            <a className="btn btn-contorno" href="https://github.com/Patyadl" target="_blank" rel="noopener noreferrer">
              <FaGithub size={22} /> GitHub
            </a>
          </div>
        </div>
        <img src={astro} alt="" aria-hidden="true" className="contatos-astro" />
      </div>
    </section>
  );
}