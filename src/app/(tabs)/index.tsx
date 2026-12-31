import { useRouter } from 'expo-router';

import { Cartao } from '@/components/cartao';
import { Secao } from '@/components/secao';
import { Tela } from '@/components/tela';
import { demo } from '@/demo/conteudo';

export default function Inicio() {
  const router = useRouter();
  const irParaOrganizacao = () => router.navigate('/organizacao');

  return (
    <Tela titulo="Olá!" ficticio>
      <Secao titulo="Seu resumo">
        <Cartao
          icone="calendar-outline"
          tom="salvia"
          titulo="Agenda"
          detalhe={`${demo.agenda[0].titulo} • ${demo.agenda[0].detalhe}`}
          aoTocar={irParaOrganizacao}
        />
        <Cartao
          icone="checkbox-outline"
          tom="creme"
          titulo="Tarefas"
          detalhe={`${demo.tarefas.length} pendentes`}
          aoTocar={irParaOrganizacao}
        />
        <Cartao
          icone="book-outline"
          tom="salvia"
          titulo="Estudos"
          detalhe={`${demo.provas[0].titulo} • ${demo.provas[0].detalhe}`}
          aoTocar={() => router.navigate('/estudos')}
        />
        <Cartao
          icone="cart-outline"
          tom="creme"
          titulo="Compras"
          detalhe={`${demo.compras.length} itens na lista`}
          aoTocar={irParaOrganizacao}
        />
      </Secao>
    </Tela>
  );
}
