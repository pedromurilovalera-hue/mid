import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';

import type { Paleta } from '@/theme/tokens';
import { useTema } from '@/theme/use-tema';

export type NomeIcone = ComponentProps<typeof Ionicons>['name'];

type Props = { nome: NomeIcone; cor?: keyof Paleta; tamanho?: number };

/** Decorativo: o significado sempre vem do texto ao lado. */
export function Icone({ nome, cor = 'primaria', tamanho = 24 }: Props) {
  const { cores } = useTema();
  return (
    <Ionicons
      name={nome}
      size={tamanho}
      color={cores[cor]}
      aria-hidden
      importantForAccessibility="no"
    />
  );
}
