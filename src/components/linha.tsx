import { Pressable, StyleSheet, View } from 'react-native';

import { espaco, raio, type Area } from '@/theme/tokens';
import { useTema } from '@/theme/use-tema';

import { Icone, MarcaDeArea, type NomeIcone } from './icone';
import { Texto } from './texto';

type Props = {
  titulo: string;
  detalhe?: string;
  area: Area;
  icone?: NomeIcone;
  /** Aviso curto à direita, como “Em breve”. */
  etiqueta?: string;
  aoTocar?: () => void;
};

export function Linha({ titulo, detalhe, area, icone, etiqueta, aoTocar }: Props) {
  const { cores } = useTema();

  const conteudo = (
    <>
      <MarcaDeArea area={area} icone={icone} />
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

  if (!aoTocar) return <View style={estilos.base}>{conteudo}</View>;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={detalhe ? `${titulo}. ${detalhe}` : titulo}
      onPress={aoTocar}
      style={({ pressed }) => [estilos.base, pressed && { backgroundColor: cores.primariaSuave }]}
    >
      {conteudo}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  base: {
    minHeight: 66,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: espaco.m,
    paddingVertical: 10,
  },
  /** Sem espaço ao lado, a etiqueta desce para baixo do texto. */
  corpo: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  textos: { flexGrow: 1, flexShrink: 1, gap: 2 },
  etiqueta: {
    paddingHorizontal: 10,
    paddingVertical: espaco.xs,
    borderRadius: raio.m,
    overflow: 'hidden',
  },
});
