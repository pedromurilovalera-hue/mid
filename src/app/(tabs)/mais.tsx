import { useRouter } from 'expo-router';

import { Linha } from '@/components/linha';
import { Secao } from '@/components/secao';
import { Tela } from '@/components/tela';

export default function Mais() {
  const router = useRouter();

  return (
    <Tela titulo="Mais">
      <Secao titulo="Outras áreas">
        <Linha area="casa" titulo="Casa" etiqueta="Em breve" />
        <Linha area="financas" titulo="Finanças" etiqueta="Em breve" />
      </Secao>
      <Secao titulo="Aplicativo">
        <Linha
          area="agenda"
          icone="person"
          titulo="Perfil"
          detalhe="Seu nome e a aparência"
          aoTocar={() => router.push('/perfil')}
        />
        <Linha
          area="notas"
          icone="color-palette"
          titulo="Amostra visual"
          detalhe="Botões, campos e avisos"
          aoTocar={() => router.push('/amostra')}
        />
      </Secao>
    </Tela>
  );
}
