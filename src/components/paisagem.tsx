import type { PropsWithChildren } from 'react';
import { Animated, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useCiclo, useMovimento, useTransicao } from '@/theme/movimento';
import type { Periodo } from '@/theme/periodo';
import { LARGURA_MAXIMA_APP, raio } from '@/theme/tokens';

import { ALTURA_CENA, ALTURA_CEU, cenas, encaixes, LARGURA_CENA } from './cenas';

/** Parte de baixo da cena, com a casa e o caminho, onde não pode haver texto. */
const ALTURA_SEM_TEXTO = 246;
const INTERVALO_ENTRE_LUZES = 220;
const nuvem = require('../../assets/cena/nuvem.webp');
const fumaca = require('../../assets/cena/fumaca.webp');

type Props = PropsWithChildren<{
  periodo: Periodo;
  /** Parte das tarefas concluídas, de 0 a 1. */
  progresso: number;
  rolagem: Animated.Value;
  aVista: boolean;
}>;

export function Paisagem({ periodo, progresso, rolagem, aVista, children }: Props) {
  const margens = useSafeAreaInsets();
  const largura = Math.min(useWindowDimensions().width, LARGURA_MAXIMA_APP);
  const escala = largura / LARGURA_CENA;
  const movimento = useMovimento(aVista);
  const { ceu, fundo, meio, luzes, casa, topo } = cenas[periodo];
  const completo = progresso >= 1;
  const cena = { width: largura, height: ALTURA_CENA * escala };

  /** Quanto mais longe, mais devagar a camada acompanha o dedo. */
  const profundidade = (fator: number) => ({
    transform: [
      {
        translateY: rolagem.interpolate({
          inputRange: [0, 400],
          outputRange: [0, 400 * fator],
          extrapolate: 'clamp',
        }),
      },
    ],
  });

  return (
    <View
      style={[
        estilos.base,
        {
          backgroundColor: topo,
          paddingTop: margens.top + 14,
          paddingBottom: ALTURA_SEM_TEXTO * escala,
        },
      ]}
    >
      <View style={estilos.camadas} pointerEvents="none" aria-hidden>
        <Animated.Image
          source={ceu}
          style={[
            estilos.camada,
            { width: largura, height: ALTURA_CEU * escala },
            profundidade(0.6),
          ]}
        />
        {periodo === 'noite' && (
          <Animated.View style={[StyleSheet.absoluteFill, profundidade(0.5)]}>
            <Estrelas ativo={movimento} escala={escala} />
          </Animated.View>
        )}
        <Animated.Image source={fundo} style={[estilos.camada, cena, profundidade(0.36)]} />
        {periodo !== 'noite' && (
          <Animated.View style={[StyleSheet.absoluteFill, profundidade(0.28)]}>
            <Nuvens ativo={movimento} largura={largura} escala={escala} />
          </Animated.View>
        )}
        <Animated.View style={[estilos.camada, cena, profundidade(0.1)]}>
          <Fumaca ativo={movimento} escala={escala} />
          <Animated.Image source={meio} style={cena} />
          <Luz
            imagem={casa}
            encaixe={encaixes.casa}
            escala={escala}
            acesa={completo}
            atraso={420}
          />
          {luzes.map((imagem, i) => (
            <Luz
              key={i}
              imagem={imagem}
              encaixe={encaixes.luzes[i]}
              escala={escala}
              acesa={progresso >= (i + 1) / luzes.length}
              atraso={i * INTERVALO_ENTRE_LUZES}
            />
          ))}
        </Animated.View>
      </View>
      {children}
    </View>
  );
}

type LuzProps = {
  imagem: number;
  encaixe: { left: number; top: number; width: number; height: number };
  escala: number;
  acesa: boolean;
  atraso: number;
};

function Luz({ imagem, encaixe, escala, acesa, atraso }: LuzProps) {
  const brilho = useTransicao(acesa, 700, atraso);
  return (
    <Animated.Image
      source={imagem}
      style={{
        position: 'absolute',
        left: encaixe.left * escala,
        top: encaixe.top * escala,
        width: encaixe.width * escala,
        height: encaixe.height * escala,
        opacity: brilho,
      }}
    />
  );
}

/** Passam na frente das montanhas, abaixo do texto, para nunca atrapalhar a leitura. */
const nuvens = [
  { base: 176, largura: 138, duracao: 70_000, inicio: 0.5, opacidade: 0.94 },
  { base: 158, largura: 92, duracao: 105_000, inicio: 0.22, opacidade: 0.8 },
];

type NuvensProps = { ativo: boolean; largura: number; escala: number };

function Nuvens({ ativo, largura, escala }: NuvensProps) {
  return nuvens.map((dados) => (
    <Nuvem
      key={dados.base}
      {...dados}
      ativo={ativo}
      larguraDaTela={largura}
      base={dados.base * escala}
      largura={dados.largura * escala}
    />
  ));
}

type NuvemProps = (typeof nuvens)[number] & { ativo: boolean; larguraDaTela: number };

/** Começa dentro da tela, sai pela direita e volta pela esquerda. */
function Nuvem({ ativo, larguraDaTela, base, largura, duracao, inicio, opacidade }: NuvemProps) {
  const ciclo = useCiclo(duracao, ativo);
  const percurso = larguraDaTela + largura;
  const partida = percurso * inicio - largura;
  const volta = 1 - inicio;

  return (
    <Animated.Image
      source={nuvem}
      style={{
        position: 'absolute',
        bottom: base,
        left: 0,
        width: largura,
        height: largura * 0.4,
        opacity: opacidade,
        transform: [
          {
            translateX: ciclo.interpolate({
              inputRange: [0, volta, volta + 0.0001, 1],
              outputRange: [partida, larguraDaTela, -largura, partida],
            }),
          },
        ],
      }}
    />
  );
}

const estrelas = [
  { left: 262, top: 116, tamanho: 3 },
  { left: 222, top: 168, tamanho: 2 },
  { left: 352, top: 186, tamanho: 3 },
  { left: 292, top: 72, tamanho: 2 },
  { left: 186, top: 84, tamanho: 2 },
];

function Estrelas({ ativo, escala }: { ativo: boolean; escala: number }) {
  const ciclo = useCiclo(5200, ativo);
  return estrelas.map(({ left, top, tamanho }, i) => (
    <Animated.View
      key={left}
      style={{
        position: 'absolute',
        left: left * escala,
        top: top * escala,
        width: tamanho,
        height: tamanho,
        borderRadius: tamanho,
        backgroundColor: '#FFFFFF',
        opacity: ciclo.interpolate({
          inputRange: [0, 0.5, 1],
          outputRange: i % 2 ? [0.9, 0.25, 0.9] : [0.4, 1, 0.4],
        }),
      }}
    />
  ));
}

const sopros = [0, 1, 2];
const DURACAO_SOPRO = 6600;

function Fumaca({ ativo, escala }: { ativo: boolean; escala: number }) {
  const ciclo = useCiclo(DURACAO_SOPRO, ativo);
  return sopros.map((i) => (
    <Sopro key={i} ciclo={ciclo} fase={i / sopros.length} escala={escala} />
  ));
}

type SoproProps = { ciclo: Animated.Value; fase: number; escala: number };

function Sopro({ ciclo, fase, escala }: SoproProps) {
  const avanco = Animated.modulo(Animated.add(ciclo, fase), 1);
  const entre = (valores: number[]) =>
    avanco.interpolate({ inputRange: [0, 0.2, 1], outputRange: valores });
  const tamanho = 30 * escala;

  return (
    <Animated.Image
      source={fumaca}
      style={{
        position: 'absolute',
        left: encaixes.chamine.left * escala - tamanho / 2,
        top: encaixes.chamine.top * escala - tamanho / 2,
        width: tamanho,
        height: tamanho,
        opacity: entre([0, 0.6, 0]),
        transform: [
          { translateY: entre([6, -6, -46 * escala]) },
          { translateX: entre([0, 2, 20 * escala]) },
          { scale: entre([0.3, 0.5, 1.5]) },
        ],
      }}
    />
  );
}

const estilos = StyleSheet.create({
  base: { paddingHorizontal: 22, marginBottom: -raio.folha, overflow: 'hidden' },
  camadas: { ...StyleSheet.absoluteFill },
  camada: { position: 'absolute', left: 0, bottom: 0 },
});
