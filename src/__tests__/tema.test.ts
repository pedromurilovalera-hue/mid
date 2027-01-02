import { temas, type Paleta } from '@/theme/tokens';

const CONTRASTE_MINIMO_TEXTO = 4.5;
const CONTRASTE_MINIMO_CONTORNO = 3;

function luminancia(hex: string) {
  const [r, g, b] = [1, 3, 5].map((inicio) => {
    const canal = parseInt(hex.slice(inicio, inicio + 2), 16) / 255;
    return canal <= 0.03928 ? canal / 12.92 : ((canal + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contraste(a: string, b: string) {
  const [clara, escura] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (clara + 0.05) / (escura + 0.05);
}

const paresDeTexto: [keyof Paleta, keyof Paleta][] = [
  ['texto', 'fundo'],
  ['texto', 'superficie'],
  ['textoSuave', 'fundo'],
  ['textoSuave', 'superficie'],
  ['textoSuave', 'trilho'],
  ['primaria', 'superficie'],
  ['primaria', 'primariaSuave'],
  ['sobreAcao', 'acao'],
  ['erro', 'erroFundo'],
  ['erro', 'fundo'],
];

describe.each(Object.entries(temas))('tema %s', (_nome, { cores: paleta, areas }) => {
  test.each(paresDeTexto)('texto %s é legível sobre %s', (texto, fundo) => {
    expect(contraste(paleta[texto], paleta[fundo])).toBeGreaterThanOrEqual(CONTRASTE_MINIMO_TEXTO);
  });

  test.each(Object.entries(areas))('a cor da área %s é legível', (_area, { fundo, tinta }) => {
    expect(contraste(tinta, fundo)).toBeGreaterThanOrEqual(CONTRASTE_MINIMO_TEXTO);
  });

  test.each(['contornoCampo', 'sucesso'] as const)('%s é visível', (cor) => {
    expect(contraste(paleta[cor], paleta.superficie)).toBeGreaterThanOrEqual(
      CONTRASTE_MINIMO_CONTORNO,
    );
  });
});
