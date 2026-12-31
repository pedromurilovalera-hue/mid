import { Cartao } from '@/components/cartao';
import { Tela } from '@/components/tela';
import { Texto } from '@/components/texto';

export default function Familia() {
  return (
    <Tela titulo="Família">
      <Cartao
        icone="people-outline"
        tom="salvia"
        titulo="Compartilhar será opcional"
        detalhe="Esta área ainda não funciona. O aplicativo é útil também para quem o usa sem família."
      />
      <Texto cor="textoSuave">
        No futuro, você poderá escolher o que mostrar a outras pessoas. O que é pessoal continuará
        privado.
      </Texto>
    </Tela>
  );
}
