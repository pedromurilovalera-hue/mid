import { Tabs } from 'expo-router';
import { Animated, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icone, type NomeIcone } from '@/components/icone';
import { useTransicao } from '@/theme/movimento';
import { fontes } from '@/theme/tokens';
import { useTema } from '@/theme/use-tema';

const abas: { rota: string; titulo: string; icone: NomeIcone; iconeAtivo: NomeIcone }[] = [
  { rota: 'index', titulo: 'Início', icone: 'home-outline', iconeAtivo: 'home' },
  {
    rota: 'organizacao',
    titulo: 'Organização',
    icone: 'checkbox-outline',
    iconeAtivo: 'checkbox',
  },
  { rota: 'estudos', titulo: 'Estudos', icone: 'book-outline', iconeAtivo: 'book' },
  { rota: 'familia', titulo: 'Família', icone: 'people-outline', iconeAtivo: 'people' },
  { rota: 'mais', titulo: 'Mais', icone: 'menu-outline', iconeAtivo: 'menu' },
];

/** Cinco rótulos dividem a largura da tela: acima disso, eles seriam cortados. */
const AMPLIACAO_MAXIMA_ROTULO = 1.2;
const ALTURA_MENU = 72;
/** “Organização” é o rótulo mais longo e precisa de mais largura em telas de 320 px. */
const PROPORCAO_ABA_LONGA = 1.4;

type IconeDaAbaProps = { nome: NomeIcone; cor: string; ativa: boolean };

/** Ao escolher a aba, o ícone sobe um pouco. */
function IconeDaAba({ nome, cor, ativa }: IconeDaAbaProps) {
  const avanco = useTransicao(ativa, 220);
  const translateY = avanco.interpolate({ inputRange: [0, 1], outputRange: [2, -1] });
  const scale = avanco.interpolate({ inputRange: [0, 1], outputRange: [1, 1.14] });
  return (
    <Animated.View style={{ transform: [{ translateY }, { scale }] }}>
      <Icone nome={nome} cor={cor} />
    </Animated.View>
  );
}

export default function LayoutAbas() {
  const { cores } = useTema();
  const margens = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          height: ALTURA_MENU + margens.bottom,
          paddingTop: 8,
          backgroundColor: cores.superficie,
          borderTopColor: cores.borda,
        },
        tabBarLabelPosition: 'below-icon',
      }}
    >
      {abas.map(({ rota, titulo, icone, iconeAtivo }) => (
        <Tabs.Screen
          key={rota}
          name={rota}
          options={{
            title: titulo,
            tabBarAccessibilityLabel: titulo,
            tabBarItemStyle: { flex: rota === 'organizacao' ? PROPORCAO_ABA_LONGA : 1 },
            tabBarIcon: ({ focused }) => (
              <IconeDaAba
                nome={focused ? iconeAtivo : icone}
                cor={focused ? cores.primaria : cores.textoSuave}
                ativa={focused}
              />
            ),
            tabBarIconStyle: estilos.caixaIcone,
            tabBarLabel: ({ focused }) => (
              <Text
                numberOfLines={1}
                adjustsFontSizeToFit
                maxFontSizeMultiplier={AMPLIACAO_MAXIMA_ROTULO}
                style={[
                  estilos.rotulo,
                  focused && estilos.rotuloAtivo,
                  { color: focused ? cores.primaria : cores.textoSuave },
                ]}
              >
                {titulo}
              </Text>
            ),
          }}
        />
      ))}
    </Tabs>
  );
}

const estilos = StyleSheet.create({
  caixaIcone: { width: 52, height: 32 },
  rotulo: {
    fontFamily: fontes.media,
    fontSize: 11.5,
    lineHeight: 16,
    marginTop: 3,
    textAlign: 'center',
  },
  rotuloAtivo: { fontFamily: fontes.forte },
});
