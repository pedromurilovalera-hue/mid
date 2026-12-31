import { useColorScheme } from 'react-native';

import { temas } from './tokens';

export function useTema() {
  const escuro = useColorScheme() === 'dark';
  return { escuro, cores: escuro ? temas.escuro : temas.claro };
}
