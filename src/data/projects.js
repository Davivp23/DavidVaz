const projects = [
  {
    id: 'drivesync',
    title: 'DriveSync',
    description:
      { es: 'Software de gestión para autoescuelas: organiza las clases prácticas de todo el equipo, reparte los horarios de profesores y alumnos y quita horas de papeleo cada semana. Es mi empresa.', en: 'Management software for driving schools: it organises the whole team\'s driving lessons, assigns instructor and student schedules and saves hours of paperwork every week. It is my company.' },
    url: 'https://drive-sync.eu',
    image: 'https://pbs.twimg.com/media/Gq8_fgYXsAAzBx_?format=jpg&name=large',
    technologies: ['React', 'Vite', 'TailwindCSS', 'TypeScript', 'Supabase', 'Cloudflare Workers'],
  },
  {
    id: 'Homepage',
    title: { es: 'Dashboard y homepage de mi servidor', en: 'My server\'s dashboard and homepage' },
    description: { es: 'La homepage de mi servidor: herramientas propias y el estado de los servicios en tiempo real.', en: 'My server\'s homepage: my own tools and the real-time status of its services.' },
    url: 'https://vaznet.ssh.cx/',
    image: 'https://pbs.twimg.com/media/GvXhVn0WkAAdDw3?format=png&name=900x900',
    technologies: ['React', 'Vite', 'Docker', 'Caddy', 'API REST/POST', 'SocketIO'],
  },
  {
    id: 'aft97',
    title: 'AFT-97',
    description:
      { es: 'Simulador del Golf GT 1.6 AFT DGG de 1997 que reproduce cada pieza del coche real: motor, embrague, caja de cambios, suspensión, dirección y neumáticos. No es un juego de coches, sino una réplica 1:1 del vehículo, en tramos reales recreados a partir de GPS y datos del terreno y con volante con force feedback.', en: 'Simulator of the 1997 Golf GT 1.6 AFT DGG that reproduces every part of the real car: engine, clutch, gearbox, suspension, steering and tyres. It is not a car game but a 1:1 replica of the vehicle, on real roads rebuilt from GPS and terrain data, with force feedback wheel support.' },
    url: 'https://aft97.pages.dev',
    image: '/img/aft97.jpg',
    aviso: { es: 'Requiere un ordenador potente con WebGL 2.', en: 'Requires a powerful computer with WebGL 2.' },
    previewImagen: true,
    technologies: ['JavaScript', 'WebGL 2', 'Web Audio', 'Gamepad API', 'Python'],
  },
  {
    id: 'portafolio',
    title: { es: 'Este portafolio', en: 'This portfolio' },
    description: { es: 'Mi portafolio personal, con vista previa en directo de cada proyecto.', en: 'My personal portfolio, with a live preview of each project.' },
    url: 'https://davidvaz.pages.dev',
    image: 'https://pbs.twimg.com/media/GvXid30XAAAYlis?format=jpg&name=large',
    technologies: ['React', 'Vite', 'TailwindCSS', 'FramerMotion', 'JavaScript'],
  },
];

export default projects;
