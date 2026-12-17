export const urlCorreo = (t) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=davivp23@vivaldi.net&su=${encodeURIComponent(t.correo.asunto)}&body=${encodeURIComponent(t.correo.cuerpo)}`;
