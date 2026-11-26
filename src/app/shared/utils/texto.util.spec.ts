import { normalizarTexto } from './texto.util';

describe('normalizarTexto', () => {
  it('remove diacritics and ignores case', () => {
    expect(normalizarTexto('João')).toBe('joao');
    expect(normalizarTexto('ANDRÉ')).toBe('andre');
  });
});
