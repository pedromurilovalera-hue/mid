import {
  Onest_400Regular,
  Onest_500Medium,
  Onest_600SemiBold,
  Onest_700Bold,
  useFonts,
} from '@expo-google-fonts/onest';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';

import { fontes, LARGURA_MAXIMA_APP } from '@/theme/tokens';
import { useTema } from '@/theme/use-tema';

export const unstable_settings = { anchor: '(tabs)' };

export default function LayoutRaiz() {
  const { cores, escuro } = useTema();
  const [fontesProntas, erroNasFontes] = useFonts({
    Onest_400Regular,
    Onest_500Medium,
    Onest_600SemiBold,
    Onest_700Bold,
  });
  const base = escuro ? DarkTheme : DefaultTheme;
  const temaNavegacao = {
    ...base,
    colors: {
      ...base.colors,
      primary: cores.primaria,
      background: cores.superficie,
      card: cores.superficie,
      text: cores.texto,
      border: cores.borda,
    },
  };

  // Se a letra não carregar, o aplicativo abre com a do sistema em vez de ficar travado.
  if (!fontesProntas && !erroNasFontes) return null;

  return (
    <ThemeProvider value={temaNavegacao}>
      <StatusBar style="auto" />
      <View style={[estilos.moldura, { backgroundColor: cores.trilho }]}>
        <View style={estilos.app}>
          <Stack
            screenOptions={{
              headerShadowVisible: false,
              headerBackTitle: 'Voltar',
              headerTitleStyle: { fontFamily: fontes.semi },
            }}
          >
            <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Início' }} />
            <Stack.Screen name="perfil" options={{ title: 'Perfil' }} />
            <Stack.Screen name="amostra" options={{ title: 'Amostra visual' }} />
            <Stack.Screen name="+not-found" options={{ title: 'Tela não encontrada' }} />
          </Stack>
        </View>
      </View>
    </ThemeProvider>
  );
}

const estilos = StyleSheet.create({
  moldura: { flex: 1, alignItems: 'center' },
  app: { flex: 1, width: '100%', maxWidth: LARGURA_MAXIMA_APP },
});
