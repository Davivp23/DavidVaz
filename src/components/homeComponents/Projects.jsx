import { Link } from 'react-router-dom';
import projects from '../../data/projects';
import { motion } from 'framer-motion';
import { ArrowRight, TriangleAlert } from 'lucide-react';
import { useIdioma, traducir } from '../../i18n';

export default function Projects({ onHover }) {
  const { idioma, t } = useIdioma();
  return (
    <section className="py-4">
      <div className="flex flex-col">
        {projects.map((project, index) => (
          <motion.div
            className="project-card"
            key={project.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Link
              to={`/proyecto/${project.id}`}
              onMouseEnter={() => onHover(project)}
              onFocus={() => onHover(project)}
              className="mb-8 md:mb-[55vh] group flex flex-col p-8 bg-foreground rounded-3xl border border-transparent hover:border-contraste/40 transition-all duration-500 hover:-translate-y-1 relative overflow-hidden"
            >
              <h3 className="text-2xl font-bold text-contraste mb-3">{traducir(project.title, idioma)}</h3>
              <p className="text-base text-contraste/85 mb-6 max-w-lg leading-relaxed">{traducir(project.description, idioma)}</p>
              {project.aviso && (
                <p className="flex items-center gap-2 text-sm font-bold text-contraste mb-4">
                  <TriangleAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                  {traducir(project.aviso, idioma)}
                </p>
              )}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((tech) => (
                  <span key={tech} className="chip-tec">{tech}</span>
                ))}
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-bold text-contraste">
                {t.proyecto.ver}
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
