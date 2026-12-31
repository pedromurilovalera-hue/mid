import type { PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';

import { espaco } from '@/theme/tokens';

import { Texto } from './texto';

export function Secao({ titulo, children }: PropsWithChildren<{ titulo: string }>) {
  return (
    <View style={estilos.secao}>
      <Texto variante="secao">{titulo}</Texto>
      {children}
    </View>
  );
}

const estilos = StyleSheet.create({ secao: { gap: espaco.s } });
