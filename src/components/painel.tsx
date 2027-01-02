import type { PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';

import { raio } from '@/theme/tokens';
import { useTema } from '@/theme/use-tema';

/** Junta itens relacionados em uma só superfície, em vez de um cartão para cada um. */
export function Painel({ children }: PropsWithChildren) {
  const { cores } = useTema();
  return (
    <View style={[estilos.base, { backgroundColor: cores.superficie, borderColor: cores.borda }]}>
      {children}
    </View>
  );
}

const estilos = StyleSheet.create({
  base: { paddingVertical: 6, borderRadius: raio.g, borderWidth: 1, overflow: 'hidden' },
});
