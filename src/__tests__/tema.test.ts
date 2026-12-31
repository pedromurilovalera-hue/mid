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

const superficies: (keyof Paleta)[] = ['fundo', 'cartao', 'salvia', 'creme', 'destaque'];
const paresDeTexto: [keyof Paleta, keyof Paleta][] = [
  ...superficies.flatMap((fundo): [keyof Paleta, keyof Paleta][] => [
    ['texto', fundo],
    ['textoSuave', fundo],
  ]),
  ['primaria', 'fundo'],
  ['primaria', 'cartao'],
  ['sobrePrimaria', 'primaria'],
  ['erro', 'erroFundo'],
  ['erro', 'fundo'],
];

describe.each(Object.entries(temas))('tema %s', (_nome, paleta) => {
  test.each(paresDeTexto)('texto %s é legível sobre %s', (texto, fundo) => {
    expect(contraste(paleta[texto], paleta[fundo])).toBeGreaterThanOrEqual(CONTRASTE_MINIMO_TEXTO);
  });

  test('o contorno do campo é visível', () => {
    expect(contraste(paleta.contornoCampo, paleta.cartao)).toBeGreaterThanOrEqual(
      CONTRASTE_MINIMO_CONTORNO,
    );
  });
});
