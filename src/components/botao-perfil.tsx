import { useRouter } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { ALTURA_MINIMA_TOQUE, raio } from '@/theme/tokens';
import { useTema } from '@/theme/use-tema';

import { Icone } from './icone';

export function BotaoPerfil() {
  const { cores } = useTema();
  const router = useRouter();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Abrir perfil"
      onPress={() => router.push('/perfil')}
      style={({ pressed }) => [
        estilos.base,
        { backgroundColor: cores.salvia },
        pressed && estilos.pressionado,
      ]}
    >
      <Icone nome="person" />
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  base: {
    width: ALTURA_MINIMA_TOQUE,
    height: ALTURA_MINIMA_TOQUE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: raio.total,
  },
  pressionado: { opacity: 0.8 },
});
