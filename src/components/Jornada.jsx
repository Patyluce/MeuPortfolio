import { useIdioma } from "../i18n/idioma";

const anos = [
  { ano: "2022", icone: "🎓" },
  { ano: "2022.1", icone: "💻" },
  { ano: "2022.2", icone: "🚀" },
  { ano: "2023", icone: "👩‍💻" },
  { ano: "2024", icone: "📊" },
  { ano: "2025", icone: "🏫" },
  { ano: "2026", icone: "💾" },
];

export default function Jornada() {
  const { t } = useIdioma();
  const j = t.jornada;

  return (
    <section id="jornada" className="secao secao-alt">
      <div className="container container-estreito">
        <h2 className="secao-titulo">{j.titulo}</h2>
        <p className="secao-sub">{j.sub}</p>

        <ol className="timeline">
          {anos.map((e, i) => (
            <li key={e.ano}>
              <span className="ponto" aria-hidden="true">{e.icone}</span>
              <div className="timeline-card">
                <span className="ano">{e.ano}</span>
                <p>{j.etapas[i]}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}