import { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Platform } from 'react-native';

/** O navegador não tem o motor nativo de animação. */
export const MOTOR_NATIVO = Platform.OS !== 'web';

/** Fica falso quando a pessoa pediu menos movimento no sistema ou a tela não está à vista. */
export function useMovimento(aVista: boolean) {
  const [reduzido, setReduzido] = useState(true);

  useEffect(() => {
    let montado = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((valor) => montado && setReduzido(valor))
      // Sem resposta do sistema, a tela continua parada, que é a opção segura.
      .catch(() => undefined);
    const escuta = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduzido);
    return () => {
      montado = false;
      escuta.remove();
    };
  }, []);

  return aVista && !reduzido;
}

/** Valor que vai de 0 a 1 sem parar, ou fica em 0 quando não há movimento. */
export function useCiclo(duracao: number, ativo: boolean) {
  const [valor] = useState(() => new Animated.Value(0));

  useEffect(() => {
    if (!ativo) return undefined;
    const ciclo = Animated.loop(
      Animated.timing(valor, {
        toValue: 1,
        duration: duracao,
        easing: Easing.linear,
        useNativeDriver: MOTOR_NATIVO,
      }),
    );
    ciclo.start();
    return () => {
      ciclo.stop();
      valor.setValue(0);
    };
  }, [ativo, duracao, valor]);

  return valor;
}

/** Valor que acompanha um estado ligado ou desligado. */
export function useTransicao(ligado: boolean, duracao: number, atraso = 0) {
  const [valor] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const animacao = Animated.timing(valor, {
      toValue: ligado ? 1 : 0,
      duration: duracao,
      delay: ligado ? atraso : 0,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: MOTOR_NATIVO,
    });
    animacao.start();
    return () => animacao.stop();
  }, [ligado, duracao, atraso, valor]);

  return valor;
}
