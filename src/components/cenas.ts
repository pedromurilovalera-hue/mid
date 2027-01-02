import type { Periodo } from '@/theme/periodo';

/** Medidas da cena em uma tela de 390 de largura. Tudo cresce na mesma proporção. */
export const LARGURA_CENA = 390;
export const ALTURA_CENA = 340;
export const ALTURA_CEU = 432;

export const cenas = {
  manha: {
    topo: '#6FB4F2',
    texto: '#12183F',
    caminho: '#12183F',
    ceu: require('../../assets/cena/manha-ceu.webp'),
    fundo: require('../../assets/cena/manha-fundo.webp'),
    meio: require('../../assets/cena/manha-meio.webp'),
    luzes: [
      require('../../assets/cena/manha-luz-0.webp'),
      require('../../assets/cena/manha-luz-1.webp'),
      require('../../assets/cena/manha-luz-2.webp'),
      require('../../assets/cena/manha-luz-3.webp'),
    ],
    casa: require('../../assets/cena/manha-casa.webp'),
  },
  tarde: {
    topo: '#0F3DB4',
    texto: '#FFFFFF',
    caminho: '#FFC93C',
    ceu: require('../../assets/cena/tarde-ceu.webp'),
    fundo: require('../../assets/cena/tarde-fundo.webp'),
    meio: require('../../assets/cena/tarde-meio.webp'),
    luzes: [
      require('../../assets/cena/tarde-luz-0.webp'),
      require('../../assets/cena/tarde-luz-1.webp'),
      require('../../assets/cena/tarde-luz-2.webp'),
      require('../../assets/cena/tarde-luz-3.webp'),
    ],
    casa: require('../../assets/cena/tarde-casa.webp'),
  },
  noite: {
    topo: '#0A0F3A',
    texto: '#FFFFFF',
    caminho: '#FFC93C',
    ceu: require('../../assets/cena/noite-ceu.webp'),
    fundo: require('../../assets/cena/noite-fundo.webp'),
    meio: require('../../assets/cena/noite-meio.webp'),
    luzes: [
      require('../../assets/cena/noite-luz-0.webp'),
      require('../../assets/cena/noite-luz-1.webp'),
      require('../../assets/cena/noite-luz-2.webp'),
      require('../../assets/cena/noite-luz-3.webp'),
    ],
    casa: require('../../assets/cena/noite-casa.webp'),
  },
} as const;

export const cenaDoPeriodo = (periodo: Periodo) => cenas[periodo];

/** Onde cada recorte aceso se encaixa na cena. Gerado por tools/paisagem/recortar.py. */
export const encaixes = {
  luzes: [
    { left: 147, top: 230, width: 96, height: 110 },
    { left: 70, top: 222, width: 78, height: 86 },
    { left: 170, top: 203, width: 68, height: 74 },
    { left: 188, top: 198, width: 58, height: 64 },
  ],
  casa: { left: 184, top: 140, width: 140, height: 130 },
  chamine: { left: 274, top: 148 },
} as const;
