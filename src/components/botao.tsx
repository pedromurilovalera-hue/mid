import { Pressable, StyleSheet } from 'react-native';

import { ALTURA_MINIMA_TOQUE, espaco, raio } from '@/theme/tokens';
import { useTema } from '@/theme/use-tema';

import { Texto } from './texto';

type Props = {
  titulo: string;
  aoTocar: () => void;
  variante?: 'principal' | 'secundario';
  desativado?: boolean;
};

export function Botao({ titulo, aoTocar, variante = 'principal', desativado = false }: Props) {
  const { cores } = useTema();
  const principal = variante === 'principal';

  return (
    <Pressable
      accessibilityRole="button"
      disabled={desativado}
      onPress={aoTocar}
      style={({ pressed }) => [
        estilos.base,
        {
          backgroundColor: principal ? cores.primaria : 'transparent',
          borderColor: cores.primaria,
        },
        pressed && estilos.pressionado,
        desativado && estilos.desativado,
      ]}
    >
      <Texto variante="forte" cor={principal ? 'sobrePrimaria' : 'primaria'} style={estilos.titulo}>
        {titulo}
      </Texto>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  base: {
    minHeight: ALTURA_MINIMA_TOQUE,
    justifyContent: 'center',
    paddingHorizontal: espaco.l,
    paddingVertical: espaco.s,
    borderRadius: raio.m,
    borderWidth: 1.5,
  },
  titulo: { textAlign: 'center' },
  pressionado: { opacity: 0.8 },
  desativado: { opacity: 0.45 },
});
