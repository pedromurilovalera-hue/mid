import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { espaco, raio } from '@/theme/tokens';
import { useTema } from '@/theme/use-tema';

import { Botao } from './botao';
import { Icone } from './icone';
import { Texto } from './texto';

export function Carregando({ mensagem = 'Carregando' }: { mensagem?: string }) {
  const { cores } = useTema();
  return (
    <View style={estilos.linha} accessibilityLiveRegion="polite">
      <ActivityIndicator color={cores.primaria} />
      <Texto style={estilos.texto}>{mensagem}</Texto>
    </View>
  );
}

type ErroAvisoProps = { mensagem: string; aoTentarDeNovo?: () => void };

export function ErroAviso({ mensagem, aoTentarDeNovo }: ErroAvisoProps) {
  const { cores } = useTema();
  return (
    <View
      accessibilityLiveRegion="assertive"
      style={[estilos.erro, { backgroundColor: cores.erroFundo }]}
    >
      <View style={estilos.mensagem}>
        <Icone nome="alert-circle" cor={cores.erro} />
        <Texto cor="erro" style={estilos.texto}>
          {mensagem}
        </Texto>
      </View>
      {aoTentarDeNovo && (
        <Botao titulo="Tentar de novo" variante="secundario" aoTocar={aoTentarDeNovo} />
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  linha: { flexDirection: 'row', alignItems: 'center', gap: espaco.m, padding: espaco.m },
  texto: { flex: 1 },
  mensagem: { flexDirection: 'row', gap: 12 },
  erro: { gap: espaco.m, padding: espaco.m, borderRadius: raio.g },
});
