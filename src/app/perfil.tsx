import { StyleSheet, View } from 'react-native';

import { Icone } from '@/components/icone';
import { Linha } from '@/components/linha';
import { Painel } from '@/components/painel';
import { Secao } from '@/components/secao';
import { Tela } from '@/components/tela';
import { Texto } from '@/components/texto';
import { raio } from '@/theme/tokens';
import { useTema } from '@/theme/use-tema';

export default function Perfil() {
  const { cores, escuro } = useTema();

  return (
    <Tela ficticio>
      <View style={estilos.pessoa}>
        <View
          style={[estilos.foto, { backgroundColor: cores.acao, borderColor: cores.superficie }]}
        >
          <Icone nome="person" cor={cores.sobreAcao} tamanho={44} />
        </View>
        <Texto variante="secao">Pessoa Exemplo</Texto>
      </View>
      <Secao titulo="Aparência">
        <Painel>
          <Linha
            area={escuro ? 'agenda' : 'casa'}
            icone={escuro ? 'moon' : 'sunny'}
            titulo={escuro ? 'Tema escuro' : 'Tema claro'}
            detalhe="Acompanha a configuração do seu celular"
          />
        </Painel>
      </Secao>
      <Secao titulo="Seus dados">
        <Painel>
          <Linha
            area="compras"
            icone="download"
            titulo="Cópia de segurança"
            detalhe="Esta versão ainda não guarda nada"
            etiqueta="Em breve"
          />
        </Painel>
      </Secao>
    </Tela>
  );
}

const estilos = StyleSheet.create({
  pessoa: { alignItems: 'center', gap: 12 },
  foto: {
    width: 96,
    height: 96,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: raio.total,
    borderWidth: 5,
  },
});
