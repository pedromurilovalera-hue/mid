import type { PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';

import type { Area } from '@/theme/tokens';

import { IconeDeArea, type NomeIcone } from './icone';
import { Texto } from './texto';

type Props = PropsWithChildren<{ titulo: string; area?: Area; icone?: NomeIcone }>;

export function Secao({ titulo, area, icone, children }: Props) {
  return (
    <View>
      <View style={estilos.topo}>
        {area && <IconeDeArea area={area} icone={icone} />}
        <Texto variante="secao" style={estilos.titulo}>
          {titulo}
        </Texto>
      </View>
      {children}
    </View>
  );
}

const estilos = StyleSheet.create({
  topo: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 4 },
  titulo: { flex: 1 },
});
