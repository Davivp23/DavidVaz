import { motion } from 'framer-motion';

// Título de sección: entra desde la izquierda, sin franja ni subrayado.
export default function TitleBar({ children }) {
  return (
    <motion.div
      className="mb-6 px-2"
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}
