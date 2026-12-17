import { motion } from 'framer-motion';
import { useIdioma } from '../../i18n';

export default function Hero() {
  const { t } = useIdioma();
  return (
    <section className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-10 md:gap-16 items-center py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="px-2"
      >
        <h1 className="text-5xl md:text-7xl font-black leading-none mb-4">David Vaz</h1>
        <p className="text-xl md:text-2xl font-bold text-texto-secundario mb-6">
          {t.hero.rol}
        </p>
        <p className="text-lg leading-relaxed max-w-xl">
          {t.hero.intro}
        </p>
      </motion.div>

      <motion.aside
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
        className="bg-foreground text-contraste rounded-3xl p-8"
      >
        <p className="antetitulo mb-5 !text-contraste/70">{t.hero.ahoraTitulo}</p>
        <ul className="space-y-4">
          {t.hero.ahora.map((texto) => (
            <li key={texto} className="flex items-start gap-3 text-lg leading-snug">
              <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-contraste" />
              {texto}
            </li>
          ))}
        </ul>
      </motion.aside>
    </section>
  );
}
