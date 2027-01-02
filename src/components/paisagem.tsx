import type { PropsWithChildren } from 'react';
import { Image, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { Periodo } from '@/theme/periodo';
import { LARGURA_MAXIMA_APP, raio } from '@/theme/tokens';

const PROPORCAO_IMAGEM = 390 / 408;
/** Parte de baixo da imagem ocupada pela casa, onde não pode haver texto. */
const PROPORCAO_CASA = 176 / 390;

const cenas = {
  manha: { imagem: require('../../assets/paisagem-manha.webp'), topo: '#8CCBFA', texto: '#12183F' },
  tarde: { imagem: require('../../assets/paisagem-tarde.webp'), topo: '#1740BE', texto: '#FFFFFF' },
  noite: { imagem: require('../../assets/paisagem-noite.webp'), topo: '#0C1242', texto: '#FFFFFF' },
} as const;

export const cenaDoPeriodo = (periodo: Periodo) => cenas[periodo];

export function Paisagem({ periodo, children }: PropsWithChildren<{ periodo: Periodo }>) {
  const margens = useSafeAreaInsets();
  const largura = Math.min(useWindowDimensions().width, LARGURA_MAXIMA_APP);
  const { imagem, topo } = cenas[periodo];

  return (
    <View
      style={[
        estilos.base,
        {
          backgroundColor: topo,
          paddingTop: margens.top + 14,
          paddingBottom: largura * PROPORCAO_CASA,
        },
      ]}
    >
      <Image
        source={imagem}
        accessible={false}
        aria-hidden
        style={[estilos.imagem, { width: largura, height: largura / PROPORCAO_IMAGEM }]}
      />
      {children}
    </View>
  );
}

const estilos = StyleSheet.create({
  base: { paddingHorizontal: 22, marginBottom: -raio.folha, overflow: 'hidden' },
  imagem: { position: 'absolute', left: 0, bottom: 0 },
});
