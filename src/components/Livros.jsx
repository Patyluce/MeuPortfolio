import { useIdioma } from "../i18n/idioma";
import seguranca from "../assets/livroSeguranca.png";
import sistemas from "../assets/livroSistemas.png";
import java from "../assets/livroJava.png";
import redes from "../assets/livroRedes.png";

const capas = [seguranca, sistemas, java, redes];

export default function Livros() {
  const { t } = useIdioma();
  const l = t.livros;

  return (
    <section id="livros" className="secao secao-alt">
      <div className="container">
        <h2 className="secao-titulo">{l.titulo}</h2>
        <p className="secao-sub">{l.sub}</p>

        <div className="grid-livros">
          {l.itens.map((livro, i) => (
            <article key={i} className="livro">
              <img src={capas[i]} alt={livro.alt} />
              <div>
                <span className="tag">{livro.nota}</span>
                <p>{livro.texto}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}