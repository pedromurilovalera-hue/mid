import { Cartao } from '@/components/cartao';
import { Secao } from '@/components/secao';
import { Tela } from '@/components/tela';
import { useTema } from '@/theme/use-tema';

export default function Perfil() {
  const { escuro } = useTema();

  return (
    <Tela ficticio>
      <Cartao icone="person-circle-outline" tom="salvia" titulo="Pessoa Exemplo" />
      <Secao titulo="Aparência">
        <Cartao
          icone={escuro ? 'moon-outline' : 'sunny-outline'}
          titulo={escuro ? 'Tema escuro' : 'Tema claro'}
          detalhe="Acompanha a configuração do seu celular"
        />
      </Secao>
      <Secao titulo="Seus dados">
        <Cartao
          icone="download-outline"
          titulo="Cópia de segurança"
          detalhe="Ainda não disponível. Esta versão não guarda nenhuma informação."
        />
      </Secao>
    </Tela>
  );
}
