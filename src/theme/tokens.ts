export type Paleta = {
  fundo: string;
  cartao: string;
  salvia: string;
  creme: string;
  destaque: string;
  texto: string;
  textoSuave: string;
  primaria: string;
  sobrePrimaria: string;
  borda: string;
  contornoCampo: string;
  erro: string;
  erroFundo: string;
};

const claro: Paleta = {
  fundo: '#FAF8F2',
  cartao: '#FFFFFF',
  salvia: '#E6EEE7',
  creme: '#F4EEE3',
  destaque: '#F5E6C0',
  texto: '#1F3A34',
  textoSuave: '#4C6057',
  primaria: '#3A6652',
  sobrePrimaria: '#FFFFFF',
  borda: '#DCE3DC',
  contornoCampo: '#74887D',
  erro: '#96301F',
  erroFundo: '#FBE9E5',
};

const escuro: Paleta = {
  fundo: '#14211D',
  cartao: '#1D2D28',
  salvia: '#24392F',
  creme: '#332E25',
  destaque: '#4A3D1C',
  texto: '#EEF3EE',
  textoSuave: '#B9C8C0',
  primaria: '#9CC7B0',
  sobrePrimaria: '#14211D',
  borda: '#30443C',
  contornoCampo: '#7E958A',
  erro: '#F2A99C',
  erroFundo: '#45231D',
};

export const temas = { claro, escuro };

export const espaco = { xs: 4, s: 8, m: 16, l: 24, xl: 32 } as const;
export const raio = { m: 12, g: 18, total: 999 } as const;
export const ALTURA_MINIMA_TOQUE = 48;
export const LARGURA_MAXIMA_CONTEUDO = 640;
