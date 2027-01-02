import { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';

import type { TarefaDemo } from '@/demo/conteudo';
import { MOTOR_NATIVO, useTransicao } from '@/theme/movimento';
import { raio } from '@/theme/tokens';
import { useTema } from '@/theme/use-tema';

import { Icone, nomeDaArea } from './icone';
import { Texto } from './texto';

function chegada(faltam: number) {
  if (faltam === 0) return 'A casa está acesa';
  return faltam === 1 ? 'Falta 1 luz' : `Faltam ${faltam} luzes`;
}

type Props = {
  tarefas: readonly TarefaDemo[];
  feitas: readonly string[];
  aoAlternar: (titulo: string) => void;
};

/** As tarefas do dia são luzes em um caminho que termina em casa. */
export function Caminho({ tarefas, feitas, aoAlternar }: Props) {
  const { cores } = useTema();
  const completo = tarefas.length > 0 && feitas.length === tarefas.length;

  return (
    <View>
      {tarefas.map((tarefa) => (
        <Parada
          key={tarefa.titulo}
          tarefa={tarefa}
          feita={feitas.includes(tarefa.titulo)}
          aoAlternar={() => aoAlternar(tarefa.titulo)}
        />
      ))}
      <View style={estilos.parada}>
        <View style={estilos.trilho}>
          <Icone
            nome={completo ? 'home' : 'home-outline'}
            cor={completo ? cores.telhado : cores.contornoCampo}
            tamanho={28}
          />
        </View>
        <Texto
          variante="apoio"
          cor={completo ? 'texto' : 'textoSuave'}
          accessibilityLiveRegion="polite"
          style={estilos.textos}
        >
          {chegada(tarefas.length - feitas.length)}
        </Texto>
      </View>
    </View>
  );
}

type ParadaProps = { tarefa: TarefaDemo; feita: boolean; aoAlternar: () => void };

function Parada({ tarefa, feita, aoAlternar }: ParadaProps) {
  const { cores, areas } = useTema();
  const acesa = useTransicao(feita, 260);
  const salto = useSalto(feita);

  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: feita }}
      aria-checked={feita}
      accessibilityLabel={tarefa.titulo}
      accessibilityHint={tarefa.detalhe}
      onPress={aoAlternar}
      style={({ pressed }) => [estilos.parada, pressed && estilos.pressionada]}
    >
      <View style={estilos.trilho}>
        <View style={estilos.pedras}>
          {[0, 1, 2].map((i) => (
            <View
              key={i}
              style={[estilos.pedra, { backgroundColor: feita ? cores.acao : cores.trilho }]}
            />
          ))}
        </View>
        <Animated.View
          style={[
            estilos.luz,
            {
              backgroundColor: cores.superficie,
              borderColor: cores.contornoCampo,
              transform: [{ scale: salto }],
            },
          ]}
        >
          <Animated.View style={[estilos.acesa, { backgroundColor: cores.acao, opacity: acesa }]}>
            <Icone nome="checkmark-sharp" cor={cores.sobreAcao} tamanho={20} />
          </Animated.View>
        </Animated.View>
      </View>
      <View style={estilos.textos}>
        <Texto
          variante="forte"
          cor={feita ? 'textoSuave' : 'texto'}
          style={feita && estilos.riscada}
        >
          {tarefa.titulo}
        </Texto>
        <Texto variante="apoio" cor="textoSuave">
          <Texto variante="apoio" style={{ color: areas[tarefa.area].tinta }}>
            {nomeDaArea[tarefa.area]}
          </Texto>
          {tarefa.detalhe ? `, ${tarefa.detalhe}` : ''}
        </Texto>
      </View>
    </Pressable>
  );
}

/** Resposta ao toque: a luz dá um pequeno salto ao acender, mas não ao abrir a tela. */
function useSalto(feita: boolean) {
  const [valor] = useState(() => new Animated.Value(1));
  const anterior = useRef(feita);

  useEffect(() => {
    if (anterior.current === feita) return;
    anterior.current = feita;
    valor.setValue(0.8);
    Animated.spring(valor, {
      toValue: 1,
      friction: 4,
      tension: 160,
      useNativeDriver: MOTOR_NATIVO,
    }).start();
  }, [feita, valor]);

  return valor;
}

const TAMANHO_LUZ = 32;

const estilos = StyleSheet.create({
  parada: { minHeight: 62, flexDirection: 'row', gap: 16 },
  pressionada: { opacity: 0.7 },
  trilho: { width: TAMANHO_LUZ, alignItems: 'center' },
  luz: {
    width: TAMANHO_LUZ,
    height: TAMANHO_LUZ,
    borderRadius: raio.total,
    borderWidth: 2,
  },
  acesa: {
    position: 'absolute',
    top: -2,
    left: -2,
    width: TAMANHO_LUZ,
    height: TAMANHO_LUZ,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: raio.total,
  },
  pedras: {
    position: 'absolute',
    top: TAMANHO_LUZ,
    bottom: 0,
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  pedra: { width: 9, height: 5, borderRadius: 3 },
  textos: { flex: 1, gap: 1, paddingTop: 4, paddingBottom: 10 },
  riscada: { textDecorationLine: 'line-through' },
});
