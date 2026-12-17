import { useParams, Link } from 'react-router-dom';
import projects from '../data/projects';
import { TriangleAlert } from 'lucide-react';
import Header from '../components/sharedComponents/Header';
import Footer from '../components/sharedComponents/Footer';
import { useIdioma, traducir } from '../i18n';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find(p => p.id === id);
  const { idioma, t } = useIdioma();
  const titulo = project ? traducir(project.title, idioma) : '';

  if (!project) {
    return (
      <div className="bg-background text-foreground min-h-screen">
        <Header />
        <main className="container mx-auto flex flex-col items-center gap-6 px-4 py-20 text-center">
          <p className="text-lg">{t.proyecto.noEncontrado}</p>
          <div className="ds-botonera justify-center">
            <Link to="/" className="ds-btn ds-btn-primary">{t.proyecto.volverInicio}</Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="bg-background text-foreground min-h-screen">
      <Header />
      <main className="container mx-auto flex flex-col px-4 py-12">
        <div className="ds-botonera mb-8">
          <Link to="/" className="ds-btn ds-btn-ghost ds-btn--compacto">{t.proyecto.volver}</Link>
        </div>
        <h1 className="text-4xl md:text-5xl font-black mb-12 text-foreground transition-all duration-300">{titulo}</h1>
        <div className="bg-foreground rounded-3xl p-8 md:p-12 flex flex-col md:flex-row gap-12">
          {/* Columna izquierda */}
          {(project.image || project.url) && (
            <div className="md:w-1/2 w-full flex flex-col">
              {project.image && (
                <div className="mb-8 rounded-2xl overflow-hidden border border-contraste/20">
                  <img src={project.image} alt={`${t.proyecto.captura} ${titulo}`} className="w-full h-auto object-cover" />
                </div>
              )}
              {project.aviso && (
                <p className="flex items-center justify-center gap-2 text-sm font-bold text-contraste mb-4">
                  <TriangleAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                  {traducir(project.aviso, idioma)}
                </p>
              )}
              {project.url && (
                <div className="flex justify-center">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ds-btn ds-btn-primary ds-btn--sobre-tarjeta"
                  >
                    {t.proyecto.enVivo}
                  </a>
                </div>
              )}
            </div>
          )}

          {/* Columna derecha */}
          <div className={`${project.image || project.url ? 'md:w-1/2' : ''} w-full flex flex-col justify-center`}>
            <h2 className="text-2xl font-bold text-contraste mb-4">{t.proyecto.acerca}</h2>
            <p className="text-lg opacity-90 text-contraste leading-relaxed transition-all duration-300 mb-8">{traducir(project.description, idioma)}</p>
            <h3 className="text-xl font-bold text-contraste mb-4">{t.proyecto.tecnologias}</h3>
            <div className="flex flex-wrap gap-3">
              {project.technologies.map(tech => (
                <span key={tech} className="chip-tec">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
