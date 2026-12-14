import { useEffect, useRef, useState } from "react";
import { ExternalLink, X } from "lucide-react";
import { useIdioma } from "../i18n/idioma";
import near from "../assets/projetoNear.png";
import fc from "../assets/projetoFerreiraCosta.png";
import confeit from "../assets/confeitart.png";
import way from "../assets/projetoWayClient.png";
import ml from "../assets/projetoMachine.png";
import dl from "../assets/deepLearning.png";

// Imagem e link de cada projeto, na MESMA ORDEM dos textos em i18n/textos.js
const midia = [
  { imagem: near, link: "https://github.com/Patyluce/Projeto-near" },
  { imagem: fc, link: "https://github.com/Rayhene/oms-ferreira-costa" },
  { imagem: confeit, link: "https://github.com/Patyadl/coneitart-backend-2.0" },
  { imagem: way, link: "https://github.com/GabrielLima07/con-front-wc" },
  { imagem: ml, link: "https://colab.research.google.com/drive/1A5QnqMlUf0Ud0ILUPWEEXJK-TRBKIsx-?usp=sharing" },
  { imagem: dl, link: "https://colab.research.google.com/drive/1b2793DeNxA16ZGXaTHHvLX6H7fY_Htyd?usp=sharing" },
];

export default function Projetos() {
  const { t } = useIdioma();
  const p = t.projetos;
  const projetos = p.itens.map((item, i) => ({ ...item, ...midia[i] }));

  const [aberto, setAberto] = useState(null);
  const fecharRef = useRef(null);
  const gatilho = useRef(null);

  const abrir = (proj, e) => {
    gatilho.current = e.currentTarget;
    setAberto(proj);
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

  // se trocar o idioma com a janela aberta, mostra o mesmo projeto no novo idioma
  const atual = aberto ? projetos.find((x) => x.imagem === aberto.imagem) : null;

  return (
    <section id="projetos" className="secao">
      <div className="container">
        <h2 className="secao-titulo">{p.titulo}</h2>
        <p className="secao-sub">{p.sub}</p>

        <div className="grid-projetos">
          {projetos.map((proj) => (
            <button key={proj.imagem} className="card-projeto" onClick={(e) => abrir(proj, e)}>
              <span className="card-img">
                <img src={proj.imagem} alt="" loading="lazy" />
              </span>
              <span className="card-corpo">
                <span className="tag">{proj.tag}</span>
                <strong>{proj.titulo}</strong>
                <span className="resumo">{proj.resumo}</span>
                <span className="saiba">{p.saibaMais}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {atual && (
        <div className="modal-fundo" onClick={fechar}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-titulo"
            onClick={(e) => e.stopPropagation()}
          >
            <button ref={fecharRef} className="modal-fechar" onClick={fechar} aria-label={p.fechar}>
              <X size={22} />
            </button>
            <div className="modal-img">
              <img src={atual.imagem} alt={`${p.altImagem}: ${atual.titulo}`} />
            </div>
            <span className="tag">{atual.tag}</span>
            <h3 id="modal-titulo">{atual.titulo}</h3>
            <p>{atual.descricao}</p>
            <p className="resultado">
              <strong>{p.resultado}</strong> {atual.resultado}
            </p>
            <a className="btn btn-azul" href={atual.link} target="_blank" rel="noopener noreferrer">
              {atual.linkTexto} <ExternalLink size={16} />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}