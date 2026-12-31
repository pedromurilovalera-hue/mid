import { Pressable, StyleSheet, View } from 'react-native';

import { ALTURA_MINIMA_TOQUE, espaco, raio } from '@/theme/tokens';
import { useTema } from '@/theme/use-tema';

import { Icone, type NomeIcone } from './icone';
import { Texto } from './texto';

type Props = {
  titulo: string;
  detalhe?: string;
  icone?: NomeIcone;
  tom?: 'cartao' | 'salvia' | 'creme' | 'destaque';
  aoTocar?: () => void;
};

export function Cartao({ titulo, detalhe, icone, tom = 'cartao', aoTocar }: Props) {
  const { cores } = useTema();
  const aparencia = [estilos.base, { backgroundColor: cores[tom], borderColor: cores.borda }];

  const conteudo = (
    <>
      {icone && <Icone nome={icone} />}
      <View style={estilos.textos}>
        <Texto variante="forte">{titulo}</Texto>
        {detalhe && (
          <Texto variante="apoio" cor="textoSuave">
            {detalhe}
          </Texto>
        )}
      </View>
      {aoTocar && <Icone nome="chevron-forward" cor="textoSuave" tamanho={20} />}
    </>
  );

  if (!aoTocar) return <View style={aparencia}>{conteudo}</View>;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={detalhe ? `${titulo}. ${detalhe}` : titulo}
      onPress={aoTocar}
      style={({ pressed }) => [aparencia, pressed && estilos.pressionado]}
    >
      {conteudo}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  base: {
    minHeight: ALTURA_MINIMA_TOQUE,
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.m,
    padding: espaco.m,
    borderRadius: raio.g,
    borderWidth: 1,
  },
  textos: { flex: 1, gap: espaco.xs },
  pressionado: { opacity: 0.8 },
});
