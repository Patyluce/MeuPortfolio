import { Briefcase, MapPin, GraduationCap, School } from "lucide-react";
import { useIdioma } from "../i18n/idioma";

export default function Cargo() {
  const { t } = useIdioma();
  const c = t.cargo;

  return (
    <section id="cargo" className="secao">
      <div className="container container-estreito">
        <h2 className="secao-titulo">{c.titulo}</h2>

        <div className="grid-cargo">
          <article className="card-info destaque">
            <h3>{c.atual}</h3>
            <p><Briefcase size={20} /> <span><strong>{c.cargoLabel}</strong> {c.cargo}</span></p>
            <p><MapPin size={20} /> <span><strong>{c.empresaLabel}</strong> {c.empresa}</span></p>
          </article>

          <article className="card-info">
            <h3>{c.andamento}</h3>
            <p><GraduationCap size={20} /> <span><strong>{c.cursoLabel}</strong> {c.posCurso}</span></p>
            <p><School size={20} /> <span><strong>{c.instLabel}</strong> {c.posInst}</span></p>
          </article>

          <article className="card-info">
            <h3>{c.concluida}</h3>
            <p><GraduationCap size={20} /> <span><strong>{c.cursoLabel}</strong> {c.gradCurso}</span></p>
            <p><School size={20} /> <span><strong>{c.instLabel}</strong> {c.gradInst}</span></p>
          </article>
        </div>
      </div>
    </section>
  );
}