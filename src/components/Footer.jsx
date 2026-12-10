export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>© {new Date().getFullYear()} Patrícia Lucena · Feito com React</p>
        <a href="#inicio">Voltar ao topo ↑</a>
      </div>
    </footer>
  );
}