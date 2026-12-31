import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { useTema } from '@/theme/use-tema';

export const unstable_settings = { anchor: '(tabs)' };

export default function LayoutRaiz() {
  const { cores, escuro } = useTema();
  const base = escuro ? DarkTheme : DefaultTheme;
  const temaNavegacao = {
    ...base,
    colors: {
      ...base.colors,
      primary: cores.primaria,
      background: cores.fundo,
      card: cores.fundo,
      text: cores.texto,
      border: cores.borda,
    },
  };

  return (
    <ThemeProvider value={temaNavegacao}>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShadowVisible: false, headerBackTitle: 'Voltar' }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Início' }} />
        <Stack.Screen name="perfil" options={{ title: 'Perfil' }} />
        <Stack.Screen name="amostra" options={{ title: 'Amostra visual' }} />
        <Stack.Screen name="+not-found" options={{ title: 'Tela não encontrada' }} />
      </Stack>
    </ThemeProvider>
  );
}
