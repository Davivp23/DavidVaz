import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../Theme';
import { useIdioma } from '../../i18n';
import { urlCorreo } from '../../i18n/correo';
import { Github, Mail, Sun, Moon, Menu, X } from 'lucide-react';

const claseEnlace =
  'text-sm font-normal hover:opacity-80 text-contraste transition-all duration-300 relative after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-contraste after:transition-all hover:after:w-full';
const claseIcono =
  'p-2 hover:bg-background/10 rounded-full text-contraste transition-all duration-300 hover:scale-110';

function Enlaces({ alPulsar }) {
  const { t } = useIdioma();
  return (
    <>
      <Link to="/" className={claseEnlace} onClick={alPulsar}>
        {t.nav.portafolio}
      </Link>
      <Link to="/cv" className={claseEnlace} onClick={alPulsar}>
        {t.nav.cv}
      </Link>
    </>
  );
}

function Iconos() {
  const { darkM, setDarkM } = useTheme();
  const { idioma, setIdioma, t } = useIdioma();
  return (
    <div className="flex items-center gap-2">
      <a href="https://github.com/Davivp23/" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={claseIcono}>
        <Github className="w-5 h-5" />
      </a>
      <a href={urlCorreo(t)} target="_blank" rel="noopener noreferrer" aria-label={t.nav.correo} className={claseIcono}>
        <Mail className="w-5 h-5" />
      </a>
      <button
        type="button"
        onClick={() => setDarkM(!darkM)}
        aria-label={darkM ? t.nav.temaClaro : t.nav.temaOscuro}
        className={claseIcono}
      >
        {darkM ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
      </button>
      <button
        type="button"
        onClick={() => setIdioma(idioma === 'es' ? 'en' : 'es')}
        aria-label={t.nav.cambiarIdioma}
        lang={idioma === 'es' ? 'en' : 'es'}
        className={`${claseIcono} text-sm font-bold w-9 h-9 flex items-center justify-center`}
      >
        {idioma === 'es' ? 'EN' : 'ES'}
      </button>
    </div>
  );
}

export default function Header() {
  const [abierto, setAbierto] = useState(false);
  const { t } = useIdioma();
  const cerrar = () => setAbierto(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-foreground border-b border-background transition-all duration-300 rounded-b-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" onClick={cerrar} className="pl-2 flex items-center gap-6 group">
          <span className="text-3xl font-bold text-contraste transition-all duration-300 group-hover:opacity-80">David Vaz</span>
        </Link>

        <nav className="hidden md:flex items-center space-x-6">
          <Enlaces />
          <Iconos />
        </nav>

        <button
          type="button"
          onClick={() => setAbierto(!abierto)}
          aria-label={abierto ? t.nav.cerrarMenu : t.nav.abrirMenu}
          aria-expanded={abierto}
          aria-controls="menu-movil"
          className={`md:hidden ${claseIcono}`}
        >
          {abierto ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {abierto && (
        <nav id="menu-movil" className="md:hidden flex flex-col gap-5 px-6 pb-5 pt-1">
          <Enlaces alPulsar={cerrar} />
          <Iconos />
        </nav>
      )}
    </header>
  );
}
