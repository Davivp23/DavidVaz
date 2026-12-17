import { describe, it, expect } from 'vitest';
import projects from '../../src/data/projects';
import babyProjects from '../../src/data/babyProjects';

const listas = { projects, babyProjects };

describe.each(Object.entries(listas))('datos de %s', (_nombre, lista) => {
  it('no está vacía', () => {
    expect(lista.length).toBeGreaterThan(0);
  });

  it('los id son únicos', () => {
    const ids = lista.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('cada proyecto tiene título, descripción y tecnologías', () => {
    for (const p of lista) {
      expect(p.title, p.id).toBeTruthy();
      expect(p.description, p.id).toBeTruthy();
      expect(Array.isArray(p.technologies) && p.technologies.length > 0, p.id).toBe(true);
    }
  });
});

describe('proyectos principales', () => {
  it('las url, si existen, son https o rutas locales', () => {
    for (const p of projects) {
      if (p.url) expect(p.url, p.id).toMatch(/^(https:\/\/|\/)/);
    }
  });
});

import es from '../../src/i18n/es';
import en from '../../src/i18n/en';

const forma = (v) =>
  Array.isArray(v) ? v.map(forma) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, forma(v[k])])) : typeof v;

describe('traducciones', () => {
  it('español e inglés tienen las mismas claves', () => {
    expect(forma(en)).toEqual(forma(es));
  });

  it('los textos traducibles de los proyectos tienen es y en', () => {
    for (const p of [...projects, ...babyProjects]) {
      for (const campo of ['title', 'description', 'aviso']) {
        const v = p[campo];
        if (v && typeof v === 'object') {
          expect(v.es, `${p.id}.${campo}`).toBeTruthy();
          expect(v.en, `${p.id}.${campo}`).toBeTruthy();
        }
      }
    }
  });
});
