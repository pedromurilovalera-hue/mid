import { Pressable, StyleSheet, View } from 'react-native';

import { espaco, raio, type Area } from '@/theme/tokens';
import { useTema } from '@/theme/use-tema';

import { Icone, IconeDeArea, type NomeIcone } from './icone';
import { Texto } from './texto';

type Props = {
  titulo: string;
  detalhe?: string;
  /** Sem área, a linha fica só com texto. */
  area?: Area;
  icone?: NomeIcone;
  /** Aviso curto à direita, como “Em breve”. */
  etiqueta?: string;
  aoTocar?: () => void;
};

export function Linha({ titulo, detalhe, area, icone, etiqueta, aoTocar }: Props) {
  const { cores } = useTema();

  const conteudo = (
    <>
      {area && <IconeDeArea area={area} icone={icone} />}
      <View style={estilos.corpo}>
        <View style={estilos.textos}>
          <Texto variante="forte">{titulo}</Texto>
          {detalhe && (
            <Texto variante="apoio" cor="textoSuave">
              {detalhe}
            </Texto>
          )}
        </View>
        {etiqueta && (
          <Texto
            variante="apoio"
            cor="textoSuave"
            style={[estilos.etiqueta, { backgroundColor: cores.fundo }]}
          >
            {etiqueta}
          </Texto>
        )}
      </View>
      {aoTocar && <Icone nome="chevron-forward" cor={cores.textoSuave} tamanho={20} />}
    </>
  );

  if (!aoTocar)
    return <View style={[estilos.base, { borderBottomColor: cores.borda }]}>{conteudo}</View>;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={detalhe ? `${titulo}. ${detalhe}` : titulo}
      onPress={aoTocar}
      style={({ pressed }) => [
        estilos.base,
        { borderBottomColor: cores.borda },
        pressed && estilos.pressionada,
      ]}
    >
      {conteudo}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  base: {
    minHeight: 60,
    borderBottomWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 11,
  },
  /** Sem espaço ao lado, a etiqueta desce para baixo do texto. */
  corpo: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  textos: { flexGrow: 1, flexShrink: 1, gap: 2 },
  pressionada: { opacity: 0.6 },
  etiqueta: {
    paddingHorizontal: 10,
    paddingVertical: espaco.xs,
    borderRadius: raio.m,
    overflow: 'hidden',
  },
});
