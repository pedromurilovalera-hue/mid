import type { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { espaco, LARGURA_MAXIMA_CONTEUDO } from '@/theme/tokens';
import { useTema } from '@/theme/use-tema';

import { BotaoPerfil } from './botao-perfil';
import { Texto } from './texto';

/** O título já é grande: acima disso, “Organização” quebraria no meio em telas pequenas. */
const AMPLIACAO_MAXIMA_TITULO = 1.2;

type Props = PropsWithChildren<{
  /** Quando informado, a tela desenha o próprio topo, com acesso ao Perfil. */
  titulo?: string;
  /** Exibe o aviso de que o conteúdo é inventado. */
  ficticio?: boolean;
}>;

export function Tela({ titulo, ficticio = false, children }: Props) {
  const { cores } = useTema();
  const margens = useSafeAreaInsets();

  return (
    <ScrollView
      style={{ backgroundColor: cores.fundo }}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[
        estilos.conteudo,
        {
          paddingTop: espaco.m + (titulo ? margens.top : 0),
          paddingBottom: espaco.xl + (titulo ? 0 : margens.bottom),
          paddingLeft: espaco.m + margens.left,
          paddingRight: espaco.m + margens.right,
        },
      ]}
    >
      {titulo && (
        <View style={estilos.topo}>
          <Texto
            variante="titulo"
            style={estilos.titulo}
            maxFontSizeMultiplier={AMPLIACAO_MAXIMA_TITULO}
          >
            {titulo}
          </Texto>
          <BotaoPerfil />
        </View>
      )}
      {ficticio && (
        <Texto variante="apoio" cor="textoSuave">
          Exemplo fictício. Nada aqui é real nem fica salvo.
        </Texto>
      )}
      {children}
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  conteudo: {
    width: '100%',
    maxWidth: LARGURA_MAXIMA_CONTEUDO,
    alignSelf: 'center',
    gap: espaco.l,
  },
  topo: { flexDirection: 'row', alignItems: 'center', gap: espaco.m },
  titulo: { flex: 1, minWidth: 0 },
});
