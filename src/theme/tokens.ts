export type Paleta = {
  fundo: string;
  superficie: string;
  texto: string;
  textoSuave: string;
  primaria: string;
  primariaSuave: string;
  acao: string;
  acaoBorda: string;
  sobreAcao: string;
  borda: string;
  contornoCampo: string;
  trilho: string;
  sucesso: string;
  telhado: string;
  erro: string;
  erroFundo: string;
};

export type Area =
  'agenda' | 'tarefas' | 'estudos' | 'compras' | 'casa' | 'notas' | 'financas' | 'pessoas';

export type CorDeArea = { fundo: string; tinta: string };

type Tema = { cores: Paleta; areas: Record<Area, CorDeArea> };

const claro: Tema = {
  cores: {
    fundo: '#F3F5FC',
    superficie: '#FFFFFF',
    texto: '#12183F',
    textoSuave: '#555D87',
    primaria: '#1C2BA8',
    primariaSuave: '#DDE4FF',
    acao: '#FFC93C',
    acaoBorda: '#D99A00',
    sobreAcao: '#12183F',
    borda: '#E0E5F4',
    contornoCampo: '#7C84AA',
    trilho: '#E4E8F8',
    sucesso: '#0E7F57',
    telhado: '#C93F29',
    erro: '#A3261B',
    erroFundo: '#FDE7E3',
  },
  areas: {
    agenda: { fundo: '#DDE4FF', tinta: '#1C2BA8' },
    tarefas: { fundo: '#E9DFFF', tinta: '#5A2EB0' },
    estudos: { fundo: '#FFE0D8', tinta: '#B23A1F' },
    compras: { fundo: '#D3F3E3', tinta: '#0F6B4B' },
    casa: { fundo: '#FFEDB8', tinta: '#7A5400' },
    notas: { fundo: '#FFDDEB', tinta: '#A32562' },
    financas: { fundo: '#D5EFF7', tinta: '#0B5F78' },
    pessoas: { fundo: '#DDE4FF', tinta: '#1C2BA8' },
  },
};

const escuro: Tema = {
  cores: {
    fundo: '#0D1230',
    superficie: '#181F45',
    texto: '#F1F3FF',
    textoSuave: '#B3BAE0',
    primaria: '#A9B8FF',
    primariaSuave: '#2A3574',
    acao: '#FFC93C',
    acaoBorda: '#B07D00',
    sobreAcao: '#12183F',
    borda: '#2A3362',
    contornoCampo: '#7F89BD',
    trilho: '#333D72',
    sucesso: '#45D39B',
    telhado: '#FF8A73',
    erro: '#FFB3A7',
    erroFundo: '#4A1F2A',
  },
  areas: {
    agenda: { fundo: '#2A3574', tinta: '#B9C5FF' },
    tarefas: { fundo: '#3B2A6B', tinta: '#D3BFFF' },
    estudos: { fundo: '#57291F', tinta: '#FFB8A5' },
    compras: { fundo: '#17493A', tinta: '#93E6C2' },
    casa: { fundo: '#4D3B10', tinta: '#FFD978' },
    notas: { fundo: '#562340', tinta: '#FFB3D1' },
    financas: { fundo: '#17465A', tinta: '#9ADDF2' },
    pessoas: { fundo: '#2A3574', tinta: '#B9C5FF' },
  },
};

export const temas = { claro, escuro };

export const fontes = {
  regular: 'Onest_400Regular',
  media: 'Onest_500Medium',
  semi: 'Onest_600SemiBold',
  forte: 'Onest_700Bold',
} as const;

export const espaco = { xs: 4, s: 8, m: 16, l: 24, xl: 32 } as const;
export const raio = { m: 15, g: 24, folha: 30, total: 999 } as const;
export const ALTURA_MINIMA_TOQUE = 48;
/** Em telas largas, o aplicativo continua com a largura de um celular. */
export const LARGURA_MAXIMA_APP = 480;
