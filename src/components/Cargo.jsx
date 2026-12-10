import { Briefcase, MapPin, GraduationCap, School } from "lucide-react";

export default function Cargo() {
  return (
    <section id="cargo" className="secao">
      <div className="container container-estreito">
        <h2 className="secao-titulo">Cargo atual e formação</h2>

        <div className="grid-cargo">
          <article className="card-info destaque">
            <h3>Cargo atual</h3>
            <p><Briefcase size={20} /> <span><strong>Cargo:</strong> Desenvolvedora COBOL Mainframe Jr</span></p>
            <p><MapPin size={20} /> <span><strong>Empresa:</strong> Spread Tecnologia</span></p>
          </article>

          <article className="card-info">
            <h3>Em andamento</h3>
            <p><GraduationCap size={20} /> <span><strong>Curso:</strong> Pós-graduação em Deep Learning</span></p>
            <p><School size={20} /> <span><strong>Instituição:</strong> CIn UFPE (EAD)</span></p>
          </article>

          <article className="card-info">
            <h3>Concluída</h3>
            <p><GraduationCap size={20} /> <span><strong>Curso:</strong> Sistemas para Internet</span></p>
            <p><School size={20} /> <span><strong>Instituição:</strong> Universidade Católica de Pernambuco (UNICAP)</span></p>
          </article>
        </div>
      </div>
    </section>
  );
}