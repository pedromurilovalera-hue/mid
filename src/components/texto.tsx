import { StyleSheet, Text, type TextProps } from 'react-native';

import { fontes, type Paleta } from '@/theme/tokens';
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
  titulo: { fontFamily: fontes.forte, fontSize: 30, lineHeight: 36, letterSpacing: -1 },
  secao: { fontFamily: fontes.forte, fontSize: 21, lineHeight: 27, letterSpacing: -0.4 },
  forte: { fontFamily: fontes.semi, fontSize: 17, lineHeight: 23 },
  corpo: { fontFamily: fontes.regular, fontSize: 17, lineHeight: 25 },
  apoio: { fontFamily: fontes.regular, fontSize: 15, lineHeight: 21 },
});
