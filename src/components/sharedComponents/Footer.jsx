import { Link } from 'react-router-dom';
import { Github, Mail } from 'lucide-react';

const urlCorreo =
  'https://mail.google.com/mail/?view=cm&fs=1&to=davivp23@vivaldi.net&su=Contacto%20desde%20el%20portafolio&body=Hola%20David,';

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-borde-suave">
      <div className="container mx-auto px-6 py-10 flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
        <div>
          <p className="text-2xl font-black">Contacto</p>
          <p className="text-texto-secundario">davivp23@vivaldi.net</p>
        </div>
        <div className="ds-botonera">
          <a href="https://github.com/Davivp23/" target="_blank" rel="noopener noreferrer" className="ds-btn ds-btn-ghost ds-btn--compacto">
            <Github className="w-4 h-4" aria-hidden="true" />
            GitHub
          </a>
          <Link to="/cv" className="ds-btn ds-btn-ghost ds-btn--compacto">Currículum</Link>
          <a href={urlCorreo} target="_blank" rel="noopener noreferrer" className="ds-btn ds-btn-ghost ds-btn--compacto">
            <Mail className="w-4 h-4" aria-hidden="true" />
            Correo
          </a>
        </div>
      </div>
    </footer>
  );
}
