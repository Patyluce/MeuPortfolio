import { ArrowDown, Mail } from "lucide-react";
import { useIdioma } from "../i18n/idioma";
import eu from "../assets/eu.png";
import astronauta from "../assets/astronauta.png";
import java from "../assets/java.png";
import spring from "../assets/springBoot.png";
import js from "../assets/js.png";
import react from "../assets/react.png";
import tailwind from "../assets/tailwind.png";
import postgre from "../assets/postgre.png";

const techs = [
  { nome: "Java", img: java },
  { nome: "Spring Boot", img: spring },
  { nome: "JavaScript", img: js },
  { nome: "React", img: react },
  { nome: "Tailwind CSS", img: tailwind },
  { nome: "PostgreSQL", img: postgre },
];

export default function Hero() {
  const { t } = useIdioma();
  const h = t.hero;
  return (
    <section id="inicio" className="hero">
      <div className="container hero-inner">
        <div className="hero-texto">
          <p className="eyebrow">{h.ola}</p>
          <h1>{h.titulo}</h1>
          <p className="hero-sub">
            {h.sub[0]}<strong>{h.sub[1]}</strong>{h.sub[2]}
          </p>

          <div className="hero-acoes">
            <a href="#projetos" className="btn btn-claro">
              {h.verProjetos} <ArrowDown size={18} />
            </a>
            <a href="#contatos" className="btn btn-contorno">
              <Mail size={18} /> {h.falar}
            </a>
          </div>

          <ul className="techs" aria-label={h.techs}>
            {techs.map((t) => (
              <li key={t.nome} title={t.nome}>
                <img src={t.img} alt={t.nome} />
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-foto">
          <img src={eu} alt={h.altFoto} />
        </div>
      </div>
      <img src={astronauta} alt="" aria-hidden="true" className="hero-astro" />
    </section>
  );
}