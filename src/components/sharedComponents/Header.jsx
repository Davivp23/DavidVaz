import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../Theme';
import { Github, Mail, Sun, Moon, Menu, X } from 'lucide-react';

const claseEnlace =
  'text-sm font-normal hover:opacity-80 text-contraste transition-all duration-300 relative after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-contraste after:transition-all hover:after:w-full';
const claseIcono =
  'p-2 hover:bg-background/10 rounded-full text-contraste transition-all duration-300 hover:scale-110';
const urlCorreo =
  'https://mail.google.com/mail/?view=cm&fs=1&to=davivp23@vivaldi.net&su=Contacto%20desde%20el%20portafolio&body=Hola%20David,';

function Enlaces({ alPulsar }) {
  return (
    <>
      <Link to="/" className={claseEnlace} onClick={alPulsar}>
        Portafolio
      </Link>
      <Link to="/cv" className={claseEnlace} onClick={alPulsar}>
        Currículum
      </Link>
    </>
  );
}

function Iconos() {
  const { darkM, setDarkM } = useTheme();
  return (
    <div className="flex items-center gap-2">
      <a href="https://github.com/Davivp23/" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={claseIcono}>
        <Github className="w-5 h-5" />
      </a>
      <a href={urlCorreo} target="_blank" rel="noopener noreferrer" aria-label="Enviar correo" className={claseIcono}>
        <Mail className="w-5 h-5" />
      </a>
      <button
        type="button"
        onClick={() => setDarkM(!darkM)}
        aria-label={darkM ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
        className={claseIcono}
      >
        {darkM ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
      </button>
    </div>
  );
}

export default function Header() {
  const [abierto, setAbierto] = useState(false);
  const cerrar = () => setAbierto(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-foreground shadow-md border-b border-background transition-all duration-300 rounded-b-xl">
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
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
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
