import { StyleSheet, Text, type TextProps } from 'react-native';

import type { Paleta } from '@/theme/tokens';
import { useTema } from '@/theme/use-tema';

type Variante = 'titulo' | 'secao' | 'forte' | 'corpo' | 'apoio';

type Props = TextProps & { variante?: Variante; cor?: keyof Paleta };

export function Texto({ variante = 'corpo', cor = 'texto', style, ...resto }: Props) {
  const { cores } = useTema();
  const ehCabecalho = variante === 'titulo' || variante === 'secao';

  return (
    <Text
      accessibilityRole={ehCabecalho ? 'header' : undefined}
      style={[estilos[variante], { color: cores[cor] }, style]}
      {...resto}
    />
  );
}

const estilos = StyleSheet.create({
  titulo: { fontSize: 28, lineHeight: 34, fontWeight: '700' },
  secao: { fontSize: 19, lineHeight: 26, fontWeight: '700' },
  forte: { fontSize: 17, lineHeight: 24, fontWeight: '600' },
  corpo: { fontSize: 17, lineHeight: 24 },
  apoio: { fontSize: 15, lineHeight: 21 },
});
