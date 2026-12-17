import projects from '../../data/babyProjects';
import TitleBar from '../sharedComponents/TitleBar';
import { motion } from 'framer-motion';
import { useIdioma, traducir } from '../../i18n';

export default function BabyProjects() {
  const { idioma, t } = useIdioma();
  return (
    <section className="py-12">
      <TitleBar>
        <h2 className="text-3xl md:text-4xl font-black">{t.home.otros}</h2>
      </TitleBar>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mx-2">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex flex-col bg-foreground rounded-3xl border border-transparent hover:border-contraste/50 transition-all duration-500 overflow-hidden"
          >
            <div className="aspect-video w-full overflow-hidden bg-background">
              <img
                src={project.image}
                alt={traducir(project.title, idioma)}
                className={`w-full h-full transition-transform duration-500 hover:scale-105 ${project.imageFit === 'top' ? 'object-cover object-top' : 'object-cover'}`}
              />
            </div>
            <div className="p-8 flex flex-col flex-grow justify-between">
              <div>
                <h3 className="text-xl font-bold text-contraste mb-3">{traducir(project.title, idioma)}</h3>
                <p className="text-base text-contraste/85 mb-6 whitespace-pre-line leading-relaxed">{traducir(project.description, idioma)}</p>
              </div>
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.technologies.map((tech) => (
                  <span key={tech} className="chip-tec">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

