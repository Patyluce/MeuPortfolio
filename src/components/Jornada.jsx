const etapas = [
  { ano: "2022", icone: "🎓", texto: "Recém terminado o ensino médio e sem expectativas sobre o futuro. A única certeza que tinha era o curso de Letras que iria começar em novembro daquele ano. Havia passado na UFPE através do Enem." },
  { ano: "2022.1", icone: "💻", texto: "Por destino, conheci o curso Start da Rede Cidadã. Nele tive meu primeiro contato com o famoso: computador. Aprendi lógica de programação, HTML, CSS, MySQL e um pouco de Java." },
  { ano: "2022.2", icone: "🚀", texto: "Por destino também, surgiu uma vaga no Embarque Digital. Me matriculei em Sistemas para Internet na UNICAP, largando Letras, e entrei para o ramo que trouxe expectativas para o futuro." },
  { ano: "2023", icone: "👩‍💻", texto: "Entrei no meu primeiro estágio pela Prefeitura do Recife, desenvolvendo habilidades técnicas, comunicação e resiliência. Uma experiência inesquecível." },
  { ano: "2024", icone: "📊", texto: "Enfrentei dificuldades no curso, mas comecei a desenvolver APIs em projetos internos e externos. Aqui descobri minha paixão: análise de dados." },
  { ano: "2025", icone: "🏫", texto: "Entre 2025-2026 fui instrutora pleno na Rede Senac Pernambuco. Construí pontes e amizades." },
  { ano: "2026", icone: "💾", texto: "Hoje sou dev. em COBOL Mainframe pela Spread Tecnologia. Continuando a sonhar e estudar sem parar." },
];

export default function Jornada() {
  return (
    <section id="jornada" className="secao secao-alt">
      <div className="container container-estreito">
        <h2 className="secao-titulo">Minha jornada</h2>
        <p className="secao-sub">Do curso de Letras ao mainframe — um caminho que eu não esperava.</p>

        <ol className="timeline">
          {etapas.map((e) => (
            <li key={e.ano}>
              <span className="ponto" aria-hidden="true">{e.icone}</span>
              <div className="timeline-card">
                <span className="ano">{e.ano}</span>
                <p>{e.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}