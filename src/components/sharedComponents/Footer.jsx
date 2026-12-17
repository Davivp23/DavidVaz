import { Link, useLocation } from 'react-router-dom';
import { Github, Mail } from 'lucide-react';
import { useIdioma } from '../../i18n';
import { urlCorreo } from '../../i18n/correo';

export default function Footer() {
  const { t } = useIdioma();
  const enCv = useLocation().pathname === '/cv';
  return (
    <footer className="mt-24 border-t border-borde-suave">
      <div className="container mx-auto px-6 py-10 flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
        <div>
          <p className="text-2xl font-black">{t.footer.contacto}</p>
          <p className="text-texto-secundario">davivp23@vivaldi.net</p>
        </div>
        <div className="ds-botonera">
          <a href="https://github.com/Davivp23/" target="_blank" rel="noopener noreferrer" className="ds-btn ds-btn-ghost ds-btn--compacto">
            <Github className="w-4 h-4" aria-hidden="true" />
            GitHub
          </a>
          <Link to={enCv ? '/' : '/cv'} className="ds-btn ds-btn-ghost ds-btn--compacto">
            {enCv ? t.nav.portafolio : t.nav.cv}
          </Link>
          <a href={urlCorreo(t)} target="_blank" rel="noopener noreferrer" className="ds-btn ds-btn-ghost ds-btn--compacto">
            <Mail className="w-4 h-4" aria-hidden="true" />
            {t.footer.correo}
          </a>
        </div>
      </div>
    </footer>
  );
}
