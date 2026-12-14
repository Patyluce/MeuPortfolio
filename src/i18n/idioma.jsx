import { createContext, useContext, useEffect, useState } from "react";
import { textos } from "./textos";

const IdiomaContext = createContext(null);

function idiomaInicial() {
  try {
    const salvo = localStorage.getItem("idioma");
    if (salvo === "pt" || salvo === "en") return salvo;
  } catch {
    
  }
  
  return navigator.language?.toLowerCase().startsWith("en") ? "en" : "pt";
}

export function IdiomaProvider({ children }) {
  const [lang, setLang] = useState(idiomaInicial);

  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
    document.title = textos[lang].tituloPagina;
    try {
      localStorage.setItem("idioma", lang);
    } catch {
      
    }
  }, [lang]);

  const alternar = () => setLang((l) => (l === "pt" ? "en" : "pt"));

  return (
    <IdiomaContext.Provider value={{ lang, alternar, t: textos[lang] }}>
      {children}
    </IdiomaContext.Provider>
  );
}

export function useIdioma() {
  return useContext(IdiomaContext);
}