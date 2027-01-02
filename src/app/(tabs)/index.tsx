import { useIsFocused } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';

import { Anel } from '@/components/anel';
import { AvisoFicticio } from '@/components/aviso-ficticio';
import { Botao } from '@/components/botao';
import { BotaoPerfil } from '@/components/botao-perfil';
import { cenaDoPeriodo, Paisagem } from '@/components/paisagem';
import { Tarefa } from '@/components/tarefa';
import { Texto } from '@/components/texto';
import { destaqueDemo, feitasNoInicio, tarefasDemo } from '@/demo/conteudo';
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
      <ScrollView
        style={{ backgroundColor: cena.topo }}
        contentContainerStyle={estilos.rolagem}
        bounces={false}
        overScrollMode="never"
      >
        <Paisagem periodo={periodo}>
          <View style={estilos.topo}>
            <Texto variante="forte" style={[estilos.data, corDaCena]}>
              {dataPorExtenso(agora)}
            </Texto>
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
            <View style={estilos.data}>
              <Texto variante="secao">Para hoje</Texto>
              <Texto variante="apoio" cor="textoSuave" accessibilityLiveRegion="polite">
                {resumoDoDia(feitas.length, tarefasDemo.length)}
              </Texto>
            </View>
            <Anel feitas={feitas.length} total={tarefasDemo.length} />
          </View>
          <AvisoFicticio />
          {tarefasDemo.map((tarefa) => (
            <Tarefa
              key={tarefa.titulo}
              tarefa={tarefa}
              feita={feitas.includes(tarefa.titulo)}
              aoAlternar={() => alternar(tarefa.titulo)}
            />
          ))}
          <View style={estilos.rodape}>{!botaoFlutua && adicionar}</View>
        </View>
      </ScrollView>

      {botaoFlutua && adicionar}
    </View>
  );
}

const ESPACO_DO_BOTAO = 92;

const estilos = StyleSheet.create({
  tela: { flex: 1 },
  rolagem: { flexGrow: 1 },
  topo: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  data: { flex: 1 },
  destaque: { fontSize: 46, lineHeight: 48, letterSpacing: -2, marginTop: 14 },
  detalhe: { fontFamily: fontes.media, marginTop: 8 },
  folha: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    borderTopLeftRadius: raio.folha,
    borderTopRightRadius: raio.folha,
  },
  cabecalho: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 6 },
  rodape: { paddingTop: 12, minHeight: ESPACO_DO_BOTAO },
  adicionar: { alignItems: 'flex-end', gap: 10 },
  flutuante: { position: 'absolute', right: 16, bottom: 16, left: 16 },
  aviso: { padding: 14, borderRadius: raio.m, overflow: 'hidden' },
});
