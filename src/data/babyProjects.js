const babyProjects = [
  {
    id: 'factusync',
    title: 'FactuSync',
    description:
      { es: 'Facturación asequible para pymes y SaaS pequeños, conectada con Hacienda. Funciona como programa y como API: un SaaS puede emitir sus propias facturas (por ejemplo, las de Stripe) y ofrecer facturación completa a sus usuarios con una integración sencilla.', en: 'Affordable invoicing for small businesses and small SaaS companies, connected with the Spanish Tax Agency. It works as an app and as an API: a SaaS can issue its own invoices (for example, Stripe ones) and offer full invoicing to its users with a simple integration.' },
    image: '/img/factusync.png',
    imageFit: 'top',
    technologies: ['React', 'Supabase', 'API REST', 'Hacienda'],
  },
  {
    id: 'TR',
    title: { es: 'IA Análisis de células cancerígenas', en: 'AI analysis of cancer cells' },
    description: { es: 'Trabajo de fin de bachillerato en el que se utiliza una IA para analizar imágenes de células cancerígenas y determinar si son malignas o benignas según su dimensión fractal.', en: 'Baccalaureate final project that uses AI to analyse images of cancer cells and determine whether they are malignant or benign based on their fractal dimension.' },
    image: 'https://pbs.twimg.com/media/GvXYBjrXIAEQVS5?format=png&name=large',
    technologies: ['Python', 'Numpy', 'matplotlib', 'tensorflow'],
  },
  {
    id: 'indicador',
    title: { es: 'Indicador RSI + MACD con señales para TradingView', en: 'RSI + MACD indicator with signals for TradingView' },
    description: { es: 'Indicador personalizado para TradingView que combina RSI y MACD con señales de compra/venta rentables.', en: 'Custom TradingView indicator that combines RSI and MACD with profitable buy and sell signals.' },
    image: 'https://pbs.twimg.com/media/GvXYkGOXwAAJ-Gf?format=png&name=large',
    technologies: ['PinescriptV5', 'Python', 'Backtesting', 'ta.lib'],
  },
  {
    id: 'stock',
    title: { es: 'Aplicación de control de stock y caducidades', en: 'Stock and expiry date tracking app' },
    description: { es: 'Una aplicación web para gestionar el stock de productos y sus fechas de caducidad con alertas usado en una tienda.', en: 'A web app with alerts to manage product stock and expiry dates, used in a shop.' },
    image: 'https://pbs.twimg.com/media/GvXcgk0XoAAfgfa?format=png&name=large',
    technologies: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'generador',
    title: { es: 'Generador lineal', en: 'Linear generator' },
    description: { es: 'Una pequeña aplicación web para elegir variables a la hora de crear el generador lineal óptimo.', en: 'A small web app to choose the variables when building the optimal linear generator.' },
    image: 'https://pbs.twimg.com/media/GvXhVn0WkAAdDw3?format=png&name=900x900',
    technologies: ['Python', 'streamlit', 'matplotlib'],
  },
];

export default babyProjects;
