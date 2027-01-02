import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import { StyleSheet, View } from 'react-native';

import { raio, type Area } from '@/theme/tokens';
import { useTema } from '@/theme/use-tema';

export type NomeIcone = ComponentProps<typeof Ionicons>['name'];

type Props = { nome: NomeIcone; cor: string; tamanho?: number };

/** Decorativo: o significado sempre vem do texto ao lado. */
export function Icone({ nome, cor, tamanho = 24 }: Props) {
  return (
    <Ionicons name={nome} size={tamanho} color={cor} aria-hidden importantForAccessibility="no" />
  );
}

const iconeDaArea: Record<Area, NomeIcone> = {
  agenda: 'calendar',
  tarefas: 'checkbox',
  estudos: 'book',
  compras: 'cart',
  casa: 'home',
  notas: 'document-text',
  financas: 'wallet',
  pessoas: 'people',
};

/** Cada área tem sempre a mesma cor e o mesmo ícone, em qualquer tela. */
export function MarcaDeArea({ area, icone }: { area: Area; icone?: NomeIcone }) {
  const { areas } = useTema();
  return (
    <View style={[estilos.marca, { backgroundColor: areas[area].fundo }]}>
      <Icone nome={icone ?? iconeDaArea[area]} cor={areas[area].tinta} />
    </View>
  );
}

const estilos = StyleSheet.create({
  marca: {
    width: 46,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: raio.m,
  },
});
