// 1. Cargar los tokens
const tokens = require('../docs/disseny/tokens.json');
const color = tokens.color;

// 2. "#0B6E4F" → [11, 110, 79]
function hexARgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return [r, g, b];
}

// 3a. Pasar un canal (0-255) a valor lineal (0-1)
function linealizar(c) {
  const v = c / 255;
  return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
}

// 3b. Luminancia relativa (fórmula de la diapositiva 22)
function luminancia(hex) {
  const [r, g, b] = hexARgb(hex);
  return 0.2126 * linealizar(r) + 0.7152 * linealizar(g) + 0.0722 * linealizar(b);
}

// 4. Contraste entre dos colores (de 1:1 a 21:1)
function contraste(hex1, hex2) {
  const l1 = luminancia(hex1);
  const l2 = luminancia(hex2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

// 5. Los tests (WCAG 2.2 AA)
describe('Contraste de los tokens de GymFlow', () => {
  test('onPrimary sobre primary: texto, mínimo 4.5', () => {
    expect(contraste(color.onPrimary, color.primary)).toBeGreaterThanOrEqual(4.5);
  });

  test('onSecondary sobre secondary: texto, mínimo 4.5', () => {
    expect(contraste(color.onSecondary, color.secondary)).toBeGreaterThanOrEqual(4.5);
  });

  test('onSurface sobre surface: texto, mínimo 4.5', () => {
    expect(contraste(color.onSurface, color.surface)).toBeGreaterThanOrEqual(4.5);
  });

  test('onError sobre error: texto, mínimo 4.5', () => {
    expect(contraste(color.onError, color.error)).toBeGreaterThanOrEqual(4.5);
  });

  test('outline sobre surface: borde, mínimo 3', () => {
    expect(contraste(color.outline, color.surface)).toBeGreaterThanOrEqual(3);
  });
});