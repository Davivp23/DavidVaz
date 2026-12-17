import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useIdioma, traducir } from '../../i18n';

export default function ProjectPreview({ project }) {
  const [isEmbedded, setIsEmbedded] = useState(false);
  const { idioma, t } = useIdioma();
  const titulo = project ? traducir(project.title, idioma) : '';

  useEffect(() => {
    // Verifica si el componente está embebido en un iframe
    if (window.self !== window.top) {
      setIsEmbedded(true);
    }
  }, []);
  return (
    <AnimatePresence mode="wait">
      {project ? (
        <motion.div
          key={project.id}
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="w-full h-full flex flex-col rounded-2xl bg-foreground overflow-hidden border border-borde-suave"
        >
          <div className="flex items-center gap-3 px-4 py-2.5 text-contraste">
            <span aria-hidden="true" className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-contraste/40" />
              <span className="h-2.5 w-2.5 rounded-full bg-contraste/40" />
              <span className="h-2.5 w-2.5 rounded-full bg-contraste/40" />
            </span>
            <span className="text-sm font-bold truncate">{t.proyecto.vistaPrevia} · {titulo}</span>
          </div>
          <div className="flex-1 min-h-0 bg-background">
          {!project.url || project.previewImagen ? (
            <div className="w-full h-full flex flex-col items-center justify-center gap-6 p-8 text-center text-foreground">
              {project.image && (
                <img src={project.image} alt={`${t.proyecto.captura} ${titulo}`} className="max-w-full max-h-[60%] rounded-xl border border-borde-suave" />
              )}
              <p className="text-texto-secundario">{project.url ? t.proyecto.pulsa : t.proyecto.privado}</p>
            </div>
          ) : isEmbedded && project.id === 'portafolio' ? (
            <pre className="w-full h-full flex items-center justify-center text-foreground text-xs md:text-xs font-mono p-4 text-center">
              {t.proyecto.dejamos}
            </pre>
          ) : (
            <iframe
              src={project.url}
              title={`${t.proyecto.vistaPrevia} · ${titulo}`}
              className="w-full h-full"
              loading="lazy"
              sandbox="allow-same-origin allow-scripts allow-popups"
            />
          )}
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="placeholder"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.3 }}
          className="text-contraste transition-all duration-300 italic text-center px-4"
        >
          {t.proyecto.placeholder}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
