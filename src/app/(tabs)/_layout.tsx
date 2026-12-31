import { Tabs } from 'expo-router';
import { StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icone, type NomeIcone } from '@/components/icone';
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
const ALTURA_MENU = 64;
/** “Organização” é o rótulo mais longo e precisa de mais largura em telas de 320 px. */
const PROPORCAO_ABA_LONGA = 1.4;

export default function LayoutAbas() {
  const { cores } = useTema();
  const margens = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { height: ALTURA_MENU + margens.bottom, paddingTop: 4 },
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
              <Icone
                nome={focused ? iconeAtivo : icone}
                cor={focused ? 'primaria' : 'textoSuave'}
              />
            ),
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
  rotulo: { fontSize: 11, lineHeight: 16, textAlign: 'center' },
  rotuloAtivo: { fontWeight: '700' },
});
