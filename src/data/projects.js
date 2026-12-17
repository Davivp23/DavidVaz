const projects = [
  {
    id: 'drivesync',
    title: 'DriveSync',
    description:
      'Software de gestión para autoescuelas: organiza las clases prácticas de todo el equipo, reparte los horarios de profesores y alumnos y quita horas de papeleo cada semana. Es mi empresa.',
    url: 'https://drive-sync.eu',
    image: 'https://pbs.twimg.com/media/Gq8_fgYXsAAzBx_?format=jpg&name=large',
    technologies: ['React', 'Vite', 'TailwindCSS', 'TypeScript', 'Supabase', 'Cloudflare Workers'],
  },
  {
    id: 'Homepage',
    title: 'Dashboard y homepage de mi servidor',
    description: 'La homepage de mi servidor: herramientas propias y el estado de los servicios en tiempo real.',
    url: 'https://vaznet.ssh.cx/',
    image: 'https://pbs.twimg.com/media/GvXhVn0WkAAdDw3?format=png&name=900x900',
    technologies: ['React', 'Vite', 'Docker', 'Caddy', 'API REST/POST', 'SocketIO'],
  },
  {
    id: 'aft97',
    title: 'AFT-97',
    description:
      'Simulador del Golf GT 1.6 AFT DGG de 1997 que reproduce cada pieza del coche real: motor, embrague, caja de cambios, suspensión, dirección y neumáticos. No es un juego de coches, sino una réplica 1:1 del vehículo, en tramos reales recreados a partir de GPS y datos del terreno y con volante con force feedback.',
    url: 'https://aft97.pages.dev',
    image: '/img/aft97.jpg',
    aviso: 'Requiere un ordenador potente con WebGL 2.',
    previewImagen: true,
    technologies: ['JavaScript', 'WebGL 2', 'Web Audio', 'Gamepad API', 'Python'],
  },
  {
    id: 'portafolio',
    title: 'Este portafolio',
    description: 'Mi portafolio personal, con vista previa en directo de cada proyecto.',
    url: 'https://davidvaz.pages.dev',
    image: 'https://pbs.twimg.com/media/GvXid30XAAAYlis?format=jpg&name=large',
    technologies: ['React', 'Vite', 'TailwindCSS', 'FramerMotion', 'JavaScript'],
  },
];

export default projects;
