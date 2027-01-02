import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { ALTURA_MINIMA_TOQUE, espaco, fontes, raio } from '@/theme/tokens';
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
  const [focado, setFocado] = useState(false);
  const corDaBorda = erro ? cores.erro : focado ? cores.primaria : cores.contornoCampo;

  return (
    <View style={estilos.grupo}>
      <Texto variante="forte">{rotulo}</Texto>
      <TextInput
        accessibilityLabel={rotulo}
        accessibilityHint={erro ?? ajuda}
        value={valor}
        onChangeText={aoMudar}
        onFocus={() => setFocado(true)}
        onBlur={() => setFocado(false)}
        style={[
          estilos.entrada,
          focado && estilos.focada,
          {
            backgroundColor: cores.superficie,
            borderColor: corDaBorda,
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
    fontFamily: fontes.regular,
    fontSize: 17,
  },
  focada: { borderWidth: 2.5, paddingHorizontal: espaco.m - 1 },
});
