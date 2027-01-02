import { useIsFocused } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Animated, StyleSheet, useWindowDimensions, View } from 'react-native';

import { AvisoFicticio } from '@/components/aviso-ficticio';
import { Botao } from '@/components/botao';
import { BotaoPerfil } from '@/components/botao-perfil';
import { Caminho } from '@/components/caminho';
import { cenaDoPeriodo } from '@/components/cenas';
import { Marca } from '@/components/marca';
import { Paisagem } from '@/components/paisagem';
import { Texto } from '@/components/texto';
import { destaqueDemo, feitasNoInicio, tarefasDemo } from '@/demo/conteudo';
import { MOTOR_NATIVO } from '@/theme/movimento';
import { dataPorExtenso, periodoDoDia } from '@/theme/periodo';
import { fontes, raio } from '@/theme/tokens';
import { useAgora } from '@/theme/use-agora';
import { useTema } from '@/theme/use-tema';

/** O destaque já é muito grande: ampliá-lo mais o faria cobrir a tela toda. */
const AMPLIACAO_MAXIMA_DESTAQUE = 1.2;

/** Abaixo desta altura, ou com letra muito grande, o botão flutuante cobriria a lista. */
const ALTURA_PARA_FLUTUAR = 640;
const LETRA_MAXIMA_PARA_FLUTUAR = 1.3;

function resumoDoDia(feitas: number, total: number) {
  if (feitas === total) return 'Tudo pronto';
  return `${feitas} de ${total} prontas`;
}

export default function Inicio() {
  const { cores } = useTema();
  const { height, fontScale } = useWindowDimensions();
  const botaoFlutua = height >= ALTURA_PARA_FLUTUAR && fontScale <= LETRA_MAXIMA_PARA_FLUTUAR;
  const emFoco = useIsFocused();
  const agora = useAgora();
  const [rolagem] = useState(() => new Animated.Value(0));
  const [feitas, setFeitas] = useState(feitasNoInicio);
  const [avisoAdicionar, setAvisoAdicionar] = useState(false);

  const periodo = periodoDoDia(agora);
  const cena = cenaDoPeriodo(periodo);
  const corDaCena = { color: cena.texto };
  const destaque = destaqueDemo[periodo];

  const alternar = (titulo: string) =>
    setFeitas((atuais) =>
      atuais.includes(titulo) ? atuais.filter((t) => t !== titulo) : [...atuais, titulo],
    );

  const adicionar = (
    <View style={[estilos.adicionar, botaoFlutua && estilos.flutuante]} pointerEvents="box-none">
      {avisoAdicionar && (
        <Texto
          variante="apoio"
          cor="fundo"
          accessibilityLiveRegion="polite"
          style={[estilos.aviso, { backgroundColor: cores.texto }]}
        >
          Ainda não dá para adicionar. Essa função chega na próxima etapa.
        </Texto>
      )}
      <Botao
        titulo="Adicionar"
        icone="add"
        aoTocar={() => setAvisoAdicionar((visivel) => !visivel)}
      />
    </View>
  );

  return (
    <View style={[estilos.tela, { backgroundColor: cores.superficie }]}>
      {emFoco && <StatusBar style={periodo === 'manha' ? 'dark' : 'light'} />}
      <Animated.ScrollView
        style={{ backgroundColor: cena.topo }}
        contentContainerStyle={estilos.rolagem}
        bounces={false}
        overScrollMode="never"
        scrollEventThrottle={16}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: rolagem } } }], {
          useNativeDriver: MOTOR_NATIVO,
        })}
      >
        <Paisagem
          periodo={periodo}
          progresso={feitas.length / tarefasDemo.length}
          rolagem={rolagem}
          aVista={emFoco}
        >
          <View style={estilos.topo}>
            <Marca corDoCaminho={cena.caminho} />
            <View style={estilos.data}>
              <Texto
                variante="forte"
                maxFontSizeMultiplier={AMPLIACAO_MAXIMA_DESTAQUE}
                style={[estilos.nome, corDaCena]}
              >
                Central Familiar
              </Texto>
              <Texto
                variante="apoio"
                maxFontSizeMultiplier={AMPLIACAO_MAXIMA_DESTAQUE}
                style={corDaCena}
              >
                {dataPorExtenso(agora)}
              </Texto>
            </View>
            <BotaoPerfil />
          </View>
          <Texto
            variante="titulo"
            maxFontSizeMultiplier={AMPLIACAO_MAXIMA_DESTAQUE}
            style={[estilos.destaque, corDaCena]}
          >
            {`${destaque.nome}\n${destaque.hora}`}
          </Texto>
          <Texto style={[estilos.detalhe, corDaCena]}>{destaque.detalhe}</Texto>
        </Paisagem>

        <View style={[estilos.folha, { backgroundColor: cores.superficie }]}>
          <View style={estilos.cabecalho}>
            <Texto variante="secao" style={estilos.data}>
              Para hoje
            </Texto>
            <Texto variante="apoio" cor="textoSuave" accessibilityLiveRegion="polite">
              {resumoDoDia(feitas.length, tarefasDemo.length)}
            </Texto>
          </View>
          <Caminho tarefas={tarefasDemo} feitas={feitas} aoAlternar={alternar} />
          <AvisoFicticio />
          <View style={estilos.rodape}>{!botaoFlutua && adicionar}</View>
        </View>
      </Animated.ScrollView>

      {botaoFlutua && adicionar}
    </View>
  );
}

const ESPACO_DO_BOTAO = 92;

const estilos = StyleSheet.create({
  tela: { flex: 1 },
  rolagem: { flexGrow: 1 },
  topo: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  data: { flex: 1 },
  destaque: { fontSize: 42, lineHeight: 43, letterSpacing: -1.8, marginTop: 12 },
  detalhe: { fontFamily: fontes.media, marginTop: 5 },
  nome: { fontFamily: fontes.forte, lineHeight: 21, letterSpacing: -0.4 },
  folha: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    borderTopLeftRadius: raio.folha,
    borderTopRightRadius: raio.folha,
  },
  cabecalho: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 14 },
  rodape: { paddingTop: 12, minHeight: ESPACO_DO_BOTAO },
  adicionar: { alignItems: 'flex-end', gap: 10 },
  flutuante: { position: 'absolute', right: 16, bottom: 16, left: 16 },
  aviso: { padding: 14, borderRadius: raio.m, overflow: 'hidden' },
});
