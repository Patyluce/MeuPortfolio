import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Jornada from "./components/Jornada";
import Projetos from "./components/Projetos";
import Livros from "./components/Livros";
import Cargo from "./components/Cargo";
import Contatos from "./components/Contatos";
import Footer from "./components/Footer";
import { useIdioma } from "./i18n/idioma";

function Portfolio() {
  const { hash } = useLocation();
  const { t } = useIdioma();

  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [hash]);

  return (
    <>
      <a href="#conteudo" className="skip-link">{t.pularConteudo}</a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Projetos />
        <Jornada />
        <Cargo />
        <Livros />
        <Contatos />
      </main>
      <Footer />
    </>
  );
}

// As URLs antigas (/projetos, /jornada...) continuam funcionando.
const antigas = {
  "/projetos": "projetos",
  "/jornada": "jornada",
  "/livros": "livros",
  "/cargo": "cargo",
  "/contatos": "contatos",
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        {Object.entries(antigas).map(([path, id]) => (
          <Route key={path} path={path} element={<Navigate to={`/#${id}`} replace />} />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}