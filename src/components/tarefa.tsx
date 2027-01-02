import { Pressable, StyleSheet, View } from 'react-native';

import type { TarefaDemo } from '@/demo/conteudo';
import { espaco } from '@/theme/tokens';
import { useTema } from '@/theme/use-tema';

import { Icone, MarcaDeArea } from './icone';
import { Texto } from './texto';

type Props = { tarefa: TarefaDemo; feita: boolean; aoAlternar: () => void };

export function Tarefa({ tarefa, feita, aoAlternar }: Props) {
  const { cores } = useTema();

  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: feita }}
      aria-checked={feita}
      accessibilityLabel={tarefa.titulo}
      accessibilityHint={tarefa.detalhe}
      onPress={aoAlternar}
      style={({ pressed }) => [estilos.base, pressed && estilos.pressionada]}
    >
      <MarcaDeArea area={tarefa.area} />
      <View style={estilos.textos}>
        <Texto
          variante="forte"
          cor={feita ? 'textoSuave' : 'texto'}
          style={feita && estilos.riscada}
        >
          {tarefa.titulo}
        </Texto>
        {tarefa.detalhe && !feita && (
          <Texto variante="apoio" cor="textoSuave">
            {tarefa.detalhe}
          </Texto>
        )}
      </View>
      <Icone
        nome={feita ? 'checkmark-circle' : 'ellipse-outline'}
        cor={feita ? cores.sucesso : cores.contornoCampo}
        tamanho={31}
      />
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  base: {
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: espaco.s,
  },
  textos: { flex: 1, gap: 2 },
  riscada: { textDecorationLine: 'line-through' },
  pressionada: { opacity: 0.6 },
});
