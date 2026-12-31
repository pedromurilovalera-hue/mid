import { useRouter } from 'expo-router';

import { Cartao } from '@/components/cartao';
import { Secao } from '@/components/secao';
import { Tela } from '@/components/tela';

export default function Mais() {
  const router = useRouter();

  return (
    <Tela titulo="Mais">
      <Secao titulo="Outras áreas">
        <Cartao icone="home-outline" titulo="Casa" detalhe="Ainda não disponível" />
        <Cartao icone="wallet-outline" titulo="Finanças" detalhe="Ainda não disponível" />
      </Secao>
      <Secao titulo="Aplicativo">
        <Cartao
          icone="person-outline"
          titulo="Perfil"
          detalhe="Seu nome e a aparência do aplicativo"
          aoTocar={() => router.push('/perfil')}
        />
        <Cartao
          icone="color-palette-outline"
          titulo="Amostra visual"
          detalhe="Botões, campos e avisos, para avaliação"
          aoTocar={() => router.push('/amostra')}
        />
      </Secao>
    </Tela>
  );
}
