import { Linha } from '@/components/linha';
import { Painel } from '@/components/painel';
import { Secao } from '@/components/secao';
import { Tela } from '@/components/tela';
import { Texto } from '@/components/texto';

export default function Familia() {
  return (
    <Tela titulo="Família">
      <Texto cor="textoSuave">
        Esta área ainda não funciona. Quando funcionar, usar com a família será opcional.
      </Texto>
      <Secao titulo="Como vai ser">
        <Painel>
          <Linha
            area="compras"
            icone="hand-left"
            titulo="Você escolhe"
            detalhe="Só aparece para outras pessoas o que você decidir mostrar."
          />
          <Linha
            area="agenda"
            icone="lock-closed"
            titulo="O pessoal é só seu"
            detalhe="Ninguém da família vê suas coisas por padrão."
          />
          <Linha
            area="estudos"
            icone="person"
            titulo="Funciona sem família"
            detalhe="O resto do aplicativo continua igual para quem usa sozinho."
          />
        </Painel>
      </Secao>
    </Tela>
  );
}
