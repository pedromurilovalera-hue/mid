import { StyleSheet, TextInput, View } from 'react-native';

import { ALTURA_MINIMA_TOQUE, espaco, raio } from '@/theme/tokens';
import { useTema } from '@/theme/use-tema';

import { Texto } from './texto';

type Props = {
  rotulo: string;
  valor: string;
  aoMudar: (valor: string) => void;
  ajuda?: string;
  erro?: string;
};

export function Campo({ rotulo, valor, aoMudar, ajuda, erro }: Props) {
  const { cores } = useTema();

  return (
    <View style={estilos.grupo}>
      <Texto variante="forte">{rotulo}</Texto>
      <TextInput
        accessibilityLabel={rotulo}
        accessibilityHint={erro ?? ajuda}
        value={valor}
        onChangeText={aoMudar}
        style={[
          estilos.entrada,
          {
            backgroundColor: cores.cartao,
            borderColor: erro ? cores.erro : cores.contornoCampo,
            color: cores.texto,
          },
        ]}
      />
      {erro ? (
        <Texto variante="apoio" cor="erro" accessibilityLiveRegion="polite">
          {erro}
        </Texto>
      ) : (
        ajuda && (
          <Texto variante="apoio" cor="textoSuave">
            {ajuda}
          </Texto>
        )
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  grupo: { gap: espaco.s },
  entrada: {
    minHeight: ALTURA_MINIMA_TOQUE,
    paddingHorizontal: espaco.m,
    paddingVertical: espaco.s,
    borderRadius: raio.m,
    borderWidth: 1.5,
    fontSize: 17,
  },
});
