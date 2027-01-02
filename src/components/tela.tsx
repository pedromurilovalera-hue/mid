import type { PropsWithChildren } from 'react';
import { useIsFocused } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Image, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { periodoDoDia } from '@/theme/periodo';
import { espaco, LARGURA_MAXIMA_APP, raio } from '@/theme/tokens';
import { useAgora } from '@/theme/use-agora';
import { useTema } from '@/theme/use-tema';

import { AvisoFicticio } from './aviso-ficticio';
import { BotaoPerfil } from './botao-perfil';
import { ALTURA_CENA, ALTURA_CEU, cenaDoPeriodo, LARGURA_CENA } from './cenas';
import { Texto } from './texto';

/** O título já é grande: acima disso, “Organização” quebraria no meio em telas pequenas. */
const AMPLIACAO_MAXIMA_TITULO = 1.2;

/** Distância do telhado até a base da cena, em uma tela de 390 de largura. */
const ALTURA_DO_TELHADO = 197;

type Props = PropsWithChildren<{
  /** Quando informado, a tela desenha o próprio topo, com acesso ao Perfil. */
  titulo?: string;
  /** Exibe o aviso de que o conteúdo é inventado. */
  ficticio?: boolean;
}>;

export function Tela({ titulo, ficticio = false, children }: Props) {
  const { cores } = useTema();
  const margens = useSafeAreaInsets();

  const emFoco = useIsFocused();
  const periodo = periodoDoDia(useAgora());
  const cena = cenaDoPeriodo(periodo);
  const largura = Math.min(useWindowDimensions().width, LARGURA_MAXIMA_APP);
  const escala = largura / LARGURA_CENA;
  // Mostra as montanhas e a floresta; a casa fica só no Início.
  const serra = [
    estilos.camada,
    {
      width: largura,
      height: ALTURA_CENA * escala,
      bottom: raio.folha - ALTURA_DO_TELHADO * escala,
    },
  ];

  return (
    <ScrollView
      style={{ backgroundColor: titulo ? cena.topo : cores.superficie }}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={estilos.rolagem}
      bounces={false}
      overScrollMode="never"
    >
      {titulo && (
        <View style={[estilos.topo, { backgroundColor: cena.topo, paddingTop: margens.top + 14 }]}>
          {emFoco && <StatusBar style={periodo === 'manha' ? 'dark' : 'light'} />}
          <Image
            source={cena.ceu}
            style={[estilos.camada, { top: 0, width: largura, height: ALTURA_CEU * escala }]}
            accessible={false}
            aria-hidden
          />
          <Image source={cena.fundo} style={serra} accessible={false} aria-hidden />
          <Image source={cena.meio} style={serra} accessible={false} aria-hidden />
          <Texto
            variante="titulo"
            style={[estilos.titulo, { color: cena.texto }]}
            maxFontSizeMultiplier={AMPLIACAO_MAXIMA_TITULO}
          >
            {titulo}
          </Texto>
          <BotaoPerfil />
        </View>
      )}
      <View
        style={[
          estilos.conteudo,
          titulo && estilos.folha,
          {
            backgroundColor: cores.superficie,
            paddingTop: titulo ? 22 : espaco.m,
            paddingBottom: espaco.xl + (titulo ? 0 : margens.bottom),
            paddingLeft: 20 + margens.left,
            paddingRight: 20 + margens.right,
          },
        ]}
      >
        {ficticio && <AvisoFicticio />}
        {children}
      </View>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  rolagem: { flexGrow: 1 },
  topo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: espaco.m,
    minHeight: 192,
    paddingHorizontal: 20,
    paddingBottom: 106,
    overflow: 'hidden',
  },
  titulo: { flex: 1, minWidth: 0, paddingTop: 6 },
  camada: { position: 'absolute', left: 0 },
  folha: {
    marginTop: -raio.folha,
    borderTopLeftRadius: raio.folha,
    borderTopRightRadius: raio.folha,
  },
  conteudo: { flexGrow: 1, gap: 28 },
});
