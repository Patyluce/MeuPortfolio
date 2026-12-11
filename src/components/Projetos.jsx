import { useEffect, useRef, useState } from "react";
import { ExternalLink, X } from "lucide-react";
import near from "../assets/projetoNear.png";
import fc from "../assets/projetoFerreiraCosta.png";
import confeit from "../assets/confeitart.png";
import way from "../assets/projetoWayClient.png";
import ml from "../assets/projetoMachine.png";
import dl from "../assets/deepLearning.png";

const projetos = [
  {
    titulo: "Near",
    tag: "Meu primeiro projeto",
    imagem: near,
    resumo: "Loja virtual que localiza produtos perto do usuário e mostra a loja onde estão disponíveis.",
    descricao:
      "Meu primeiro projeto, o Near, foi uma loja virtual que permitia localizar produtos próximos ao usuário e encontrar a loja onde estavam disponíveis. Durante o desenvolvimento, aprendi HTML, CSS e mexi um pouco com Java. Pratiquei bastante lógica de programação e trabalhei intensamente na resolução de desafios. Foi o início da minha jornada no mundo de T.I. e um marco importante para o meu aprendizado em equipe.",
    resultado: "Aprendi HTML, CSS, trabalho em equipe e lógica de programação.",
    link: "https://github.com/Patyluce/Projeto-near",
    linkTexto: "Ver no GitHub",
  },
 
  {
    titulo: "Ferreira Costa",
    tag: "React · Porto Digital",
    imagem: fc,
    resumo: "Sistema interno de organização e controle de tarefas, em parceria com o Porto Digital.",
    descricao:
      "Sistema interno de organização e controle de tarefas para a empresa Ferreira Costa, solicitado em parceria com o porto digital. Aqui desenvolvi esse card exibido. Foi aqui que aprendi React, flexbox e grid. O mundo da programação mudou para mim, quando aprendi de fato como as páginas se comunicam até se formar um site. Foi uma jornada rápida de 3 meses, mas bastante interessante.",
    resultado: "Aprendi React, criar estados e responsividade com flexbox.",
    link: "https://github.com/Rayhene/oms-ferreira-costa",
    linkTexto: "Ver no GitHub",
  },
  {
    titulo: "ConfeitArt",
    tag: "Spring Boot · PostgreSQL",
    imagem: confeit,
    resumo: "Plataforma de cursos de confeitaria, do básico ao avançado. Aqui eu descobri o backend.",
    descricao:
      "O ConfeitArt tinha como objetivo concentrar cursos de confeitaria, desde o básico até o avançado. Foi aqui que decidi que sou backend 😁. Conheci o famoso Springboot e desenvolvi um banco de dados para o projeto, além de ajudar o frontend também utilizando React.",
    resultado: "Programei o backend do projeto com Spring Boot e PostgreSQL.",
    link: "https://github.com/Patyadl/coneitart-backend-2.0",
    linkTexto: "Ver no GitHub",
  },
  {
    titulo: "WayClient",
    tag: "CRM · Cliente real",
    imagem: way,
    resumo: "CRM para ajudar empresas a se organizarem, feito em equipe com um cliente real.",
    descricao:
      "O WayClient foi o último projeto durante a minha graduação. Ele era voltado para CRM, com o objetivo de ajudar qualquer tipo de empresa a se organizarem internamente e externamente. Aqui foi um trabalho incrível criado em equipe e com a parceria de um cliente real. Aqui pude observar os diversos estágios que uma aplicação tem para se tornar funcional, desde pequenos serviços a grandes módulos integrados. Durante o desenvolvimento, aprendi sobre planejamento estratégico, criação de funcionalidades, testes e implementação. Trabalhar com um cliente real trouxe uma perspectiva prática valiosa, permitindo entender melhor as necessidades empresariais e adaptar o projeto a elas. Foi uma experiência enriquecedora tanto no aspecto técnico quanto no trabalho em equipe, consolidando habilidades essenciais para o mercado de T.I. e fortalecendo minha paixão por desenvolver soluções que fazem a diferença. 🚀",
    resultado: "Prática com CRUD, banco de dados, React e APIs.",
    link: "https://github.com/GabrielLima07/con-front-wc",
    linkTexto: "Ver no GitHub",
  },
  {
    titulo: "Machine Learning",
    tag: "Python · Scikit-learn",
    imagem: ml,
    resumo: "Análise da relação entre criminalidade e educação em Pernambuco com aprendizado supervisionado.",
    descricao:
      "Reconhecimento de padrões usando Python e bibliotecas como Scikit-learn. Conheci o projeto no último semestre da minha graduação. O objetivo foi analisar os índices de criminalidade em Pernambuco e se eles afetam os índices de educação.",
    resultado: "Aprendizado de modelos supervisionados e pré-processamento de dados.",
    link: "https://colab.research.google.com/drive/1A5QnqMlUf0Ud0ILUPWEEXJK-TRBKIsx-?usp=sharing",
    linkTexto: "Abrir no Colab",
  },
  {
    titulo: "Deep Learning",
    tag: "Python · Biomecânicos",
    imagem: dl,
    resumo: "Análise de indicadores posturais e motores por Deep Learning em vídeos: estudo exploratório",
    descricao:
      " Tema e pipeline desenvolvido por mim, com objetivo e compreender a sobrecarga corporal em pessoas neurodivergentes",
    resultado: "Efeitos da sobrecarga corporal compreendidos; próximo passo: integrar mais indicadores ao código para refinar os resultados.",
    link: "https://colab.research.google.com/drive/1b2793DeNxA16ZGXaTHHvLX6H7fY_Htyd?usp=sharing",
    linkTexto: "Abrir no Colab",
  },
];

export default function Projetos() {
  const [aberto, setAberto] = useState(null);
  const fecharRef = useRef(null);
  const gatilho = useRef(null);

  const abrir = (p, e) => {
    gatilho.current = e.currentTarget;
    setAberto(p);
  };
  const fechar = () => {
    setAberto(null);
    gatilho.current?.focus();
  };

  useEffect(() => {
    if (!aberto) return;
    document.body.style.overflow = "hidden";
    fecharRef.current?.focus();
    const tecla = (e) => e.key === "Escape" && fechar();
    window.addEventListener("keydown", tecla);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", tecla);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aberto]);

  return (
    <section id="projetos" className="secao">
      <div className="container">
        <h2 className="secao-titulo">Projetos</h2>
        <p className="secao-sub">Clique em um projeto para ler a história e abrir o link.</p>

        <div className="grid-projetos">
          {projetos.map((p) => (
            <button key={p.titulo} className="card-projeto" onClick={(e) => abrir(p, e)}>
              <span className="card-img">
                <img src={p.imagem} alt="" loading="lazy" />
              </span>
              <span className="card-corpo">
                <span className="tag">{p.tag}</span>
                <strong>{p.titulo}</strong>
                <span className="resumo">{p.resumo}</span>
                <span className="saiba">Saiba mais →</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {aberto && (
        <div className="modal-fundo" onClick={fechar}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-titulo"
            onClick={(e) => e.stopPropagation()}
          >
            <button ref={fecharRef} className="modal-fechar" onClick={fechar} aria-label="Fechar">
              <X size={22} />
            </button>
            <div className="modal-img">
              <img src={aberto.imagem} alt={`Imagem do projeto ${aberto.titulo}`} />
            </div>
            <span className="tag">{aberto.tag}</span>
            <h3 id="modal-titulo">{aberto.titulo}</h3>
            <p>{aberto.descricao}</p>
            <p className="resultado">
              <strong>Resultado final:</strong> {aberto.resultado}
            </p>
            <a className="btn btn-azul" href={aberto.link} target="_blank" rel="noopener noreferrer">
              {aberto.linkTexto} <ExternalLink size={16} />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
