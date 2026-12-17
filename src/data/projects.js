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
    id: 'factusync',
    title: 'FactuSync',
    description:
      'Facturación asequible para pymes y SaaS pequeños, conectada con Hacienda. Funciona como programa y como API: un SaaS puede emitir sus propias facturas (por ejemplo, las de Stripe) y ofrecer facturación completa a sus usuarios con una integración sencilla.',
    image: '/img/factusync.png',
    technologies: ['React', 'Supabase', 'API REST', 'Hacienda'],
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
    id: 'portafolio',
    title: 'Este portafolio',
    description: 'Mi portafolio personal, con vista previa en directo de cada proyecto.',
    url: 'https://davidvaz.pages.dev',
    image: 'https://pbs.twimg.com/media/GvXid30XAAAYlis?format=jpg&name=large',
    technologies: ['React', 'Vite', 'TailwindCSS', 'FramerMotion', 'JavaScript'],
  },
];

export default projects;
