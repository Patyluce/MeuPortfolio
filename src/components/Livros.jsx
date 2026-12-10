import seguranca from "../assets/livroSeguranca.png";
import sistemas from "../assets/livroSistemas.png";
import java from "../assets/livroJava.png";
import redes from "../assets/livroRedes.png";

const livros = [
  {
    capa: seguranca,
    alt: "Capa do livro de segurança da informação",
    nota: "Meu favorito",
    texto: "Um livro essencial para entender os fundamentos de segurança da informação de forma clara e prática.",
  },
  {
    capa: sistemas,
    alt: "Capa do livro de sistemas operacionais",
    nota: "Recomendo demais",
    texto: "Um livro que assusta pela quantidade de páginas, mas traz vários estudos de caso, tornando a leitura mais dinâmica. Sempre dá para aprender algo novo sobre o cérebro computacional.",
  },
  {
    capa: java,
    alt: "Capa do livro de Java",
    nota: "Pareceu até que Java é divertido",
    texto: "Usei este livro como apoio para dúvidas de nível mais avançado. As explicações me ajudaram a entender melhor mesmo quando tudo parecia perdido. Foi aqui que entendi o real potencial do Java.",
  },
  {
    capa: redes,
    alt: "Capa do livro de redes de computadores",
    nota: "Isso aqui é obra-prima",
    texto: "Redes é um tema complexo e o livro também assusta pelo tamanho, mas faz conexões tão bem construídas que acabei gostando da área. Confesso que ainda não consegui finalizar a leitura.",
  },
];

export default function Livros() {
  return (
    <section id="livros" className="secao secao-alt">
      <div className="container">
        <h2 className="secao-titulo">Livros favoritos</h2>
        <p className="secao-sub">Leituras que me ajudaram a crescer na área.</p>

        <div className="grid-livros">
          {livros.map((l) => (
            <article key={l.nota} className="livro">
              <img src={l.capa} alt={l.alt} />
              <div>
                <span className="tag">{l.nota}</span>
                <p>{l.texto}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}