import Header from '../components/sharedComponents/Header';
import Footer from '../components/sharedComponents/Footer';
import { motion } from 'framer-motion';
import { useIdioma } from '../i18n';

export default function CV() {
    const c = useIdioma().t.cv;
    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    return (
        <div className="bg-background transition-all duration-300 text-foreground min-h-screen">
            <Header />
            <main className="container mx-auto px-4 py-12 max-w-6xl">
                <motion.div variants={containerVariants} initial="hidden" animate="show" className="flex flex-col gap-8">

                    <motion.section variants={itemVariants} className="bg-foreground rounded-3xl p-8 md:p-12 border border-transparent hover:border-contraste/50 transition-all duration-500">
                        <h2 className="text-3xl font-bold mb-6 text-contraste">{c.sobreMi}</h2>
                        {c.sobreMiTexto.map((p) => (
                            <p key={p} className="text-lg opacity-90 text-contraste leading-relaxed mb-4 last:mb-0">{p}</p>
                        ))}
                    </motion.section>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="flex flex-col gap-8">
                            <motion.section variants={itemVariants} className="bg-foreground rounded-3xl p-8 border border-transparent hover:border-contraste/50 transition-all duration-500 flex-1">
                                <h2 className="text-2xl font-bold mb-6 text-contraste">{c.formacion}</h2>
                                {c.estudios.map(([titulo, centro]) => (
                                    <div key={titulo} className="mb-6 last:mb-0">
                                        <h3 className="text-xl font-bold text-contraste">{titulo}</h3>
                                        <p className="text-contraste/80">{centro}</p>
                                    </div>
                                ))}
                            </motion.section>

                            <motion.section variants={itemVariants} className="bg-foreground rounded-3xl p-8 border border-transparent hover:border-contraste/50 transition-all duration-500 flex-1">
                                <h2 className="text-2xl font-bold mb-6 text-contraste">{c.experiencia}</h2>
                                {c.trabajos.map((trabajo) => (
                                    <div key={trabajo.puesto} className="mb-6 last:mb-0">
                                        <h3 className="text-xl font-bold text-contraste">{trabajo.puesto}</h3>
                                        <p className="text-contraste/80 mt-2 mb-1"><strong>{trabajo.empresa}</strong></p>
                                        <ul className="text-contraste/80 list-disc list-inside">
                                            {trabajo.tareas.map((tarea) => <li key={tarea}>{tarea}</li>)}
                                        </ul>
                                    </div>
                                ))}
                            </motion.section>
                        </div>

                        <div className="flex flex-col gap-8">
                            <motion.section variants={itemVariants} className="bg-foreground rounded-3xl p-8 border border-transparent hover:border-contraste/50 transition-all duration-500 flex-1">
                                <h2 className="text-2xl font-bold mb-6 text-contraste">{c.lenguajes}</h2>
                                <ul className="text-contraste/90 space-y-4 text-lg">
                                    {c.tecnologias.map(([nombre, valor]) => <li key={nombre}><strong>{nombre}:</strong> {valor}</li>)}
                                </ul>
                            </motion.section>

                            <motion.section variants={itemVariants} className="bg-foreground rounded-3xl p-8 border border-transparent hover:border-contraste/50 transition-all duration-500 flex-1">
                                <h2 className="text-2xl font-bold mb-6 text-contraste">{c.idiomasTitulo}</h2>
                                <ul className="text-contraste/90 space-y-4 text-lg">
                                    {c.idiomas.map(([nombre, nivel]) => <li key={nombre}><strong>{nombre}:</strong> {nivel}</li>)}
                                </ul>
                            </motion.section>
                        </div>
                    </div>

                    <motion.section variants={itemVariants} className="bg-foreground rounded-3xl p-8 md:p-12 border border-transparent hover:border-contraste/50 transition-all duration-500 mb-12">
                        <h2 className="text-3xl font-bold mb-6 text-contraste">{c.ademas}</h2>
                        <p className="text-lg opacity-90 text-contraste mb-4">{c.ademasIntro}</p>
                        <ul className="text-lg opacity-90 text-contraste space-y-3 list-disc list-inside">
                            {c.aficiones.map(([nombre, texto]) => <li key={nombre}><strong>{nombre}:</strong> {texto}</li>)}
                        </ul>
                    </motion.section>

                </motion.div>
            </main>
      <Footer />
        </div>
    );
}