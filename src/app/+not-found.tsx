import { useRouter } from 'expo-router';

import { Botao } from '@/components/botao';
import { Tela } from '@/components/tela';
import { Texto } from '@/components/texto';

export default function NaoEncontrada() {
  const router = useRouter();
  return (
    <Tela>
      <Texto>Esta tela não existe.</Texto>
      <Botao titulo="Voltar ao Início" aoTocar={() => router.replace('/')} />
    </Tela>
  );
}
