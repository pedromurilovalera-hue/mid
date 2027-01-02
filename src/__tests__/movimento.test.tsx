import { act, renderHook, waitFor } from '@testing-library/react-native';
import { AccessibilityInfo } from 'react-native';

import { useCiclo, useMovimento } from '@/theme/movimento';

const responder = (reduzir: Promise<boolean>) =>
  jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockReturnValue(reduzir);

afterEach(() => jest.restoreAllMocks());

test('anima quando a tela está à vista e o sistema permite', async () => {
  responder(Promise.resolve(false));
  const { result } = await renderHook(() => useMovimento(true));
  await waitFor(() => expect(result.current).toBe(true));
});

test.each([
  ['a pessoa pediu menos movimento', () => Promise.resolve(true), true],
  ['a tela não está à vista', () => Promise.resolve(false), false],
  ['o sistema não responde', () => Promise.reject(new Error('falhou')), true],
])('fica parado quando %s', async (_motivo, resposta, aVista) => {
  responder(resposta());
  const { result } = await renderHook(() => useMovimento(aVista));
  await act(async () => undefined);
  expect(result.current).toBe(false);
});

test('o ciclo volta ao início quando para', async () => {
  const { result, rerender } = await renderHook(
    ({ ativo }: { ativo: boolean }) => useCiclo(1000, ativo),
    { initialProps: { ativo: true } },
  );
  await rerender({ ativo: false });
  expect(JSON.stringify(result.current)).toBe('0');
});
