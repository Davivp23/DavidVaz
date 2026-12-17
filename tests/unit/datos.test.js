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
