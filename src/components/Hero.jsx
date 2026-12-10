import { ArrowDown, Mail } from "lucide-react";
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
  return (
    <section id="inicio" className="hero">
      <div className="container hero-inner">
        <div className="hero-texto">
          <p className="eyebrow">Olá, eu sou a Patrícia 👋</p>
          <h1>Desenvolvedora de software e analista de dados</h1>
          <p className="hero-sub">
            Comecei em Letras, me encontrei na tecnologia e hoje trabalho com  <strong>COBOL Mainframe</strong> . Sigo estudando 
            <strong> Deep Learning </strong> e buscando conhecimento.
          </p>

          <div className="hero-acoes">
            <a href="#projetos" className="btn btn-claro">
              Ver projetos <ArrowDown size={18} />
            </a>
            <a href="#contatos" className="btn btn-contorno">
              <Mail size={18} /> Falar comigo
            </a>
          </div>

          <ul className="techs" aria-label="Tecnologias">
            {techs.map((t) => (
              <li key={t.nome} title={t.nome}>
                <img src={t.img} alt={t.nome} />
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-foto">
          <img src={eu} alt="Patrícia Lucena sorrindo em frente ao computador" />
        </div>
      </div>
      <img src={astronauta} alt="" aria-hidden="true" className="hero-astro" />
    </section>
  );
}