import { createContext, useContext, useEffect, useState } from 'react';
import es from './es';
import en from './en';

export const textos = { es, en };
const IdiomaContext = createContext({ idioma: 'es', setIdioma: () => {}, t: es });

function idiomaInicial() {
  const guardado = localStorage.getItem('idioma');
  if (guardado in textos) return guardado;
  return navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en';
}

export function IdiomaProv({ children }) {
  const [idioma, setIdioma] = useState(idiomaInicial);
  useEffect(() => {
    localStorage.setItem('idioma', idioma);
    document.documentElement.lang = idioma;
  }, [idioma]);
  return <IdiomaContext.Provider value={{ idioma, setIdioma, t: textos[idioma] }}>{children}</IdiomaContext.Provider>;
}

export const useIdioma = () => useContext(IdiomaContext);

// Devuelve el texto de un campo que puede ser una cadena o { es, en }.
export const traducir = (valor, idioma) => (valor && typeof valor === 'object' ? valor[idioma] ?? valor.es : valor);
