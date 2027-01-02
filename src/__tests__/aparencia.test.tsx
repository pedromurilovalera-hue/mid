import { render, screen } from '@testing-library/react-native';
import * as ReactNative from 'react-native';

import { Texto } from '@/components/texto';
import { temas } from '@/theme/tokens';

afterEach(() => jest.restoreAllMocks());

test.each([
  ['dark', temas.escuro.cores],
  ['light', temas.claro.cores],
] as const)('usa as cores do tema quando o sistema está em %s', async (esquema, paleta) => {
  jest.spyOn(ReactNative, 'useColorScheme').mockReturnValue(esquema);

  await render(<Texto>Olá</Texto>);

  expect(screen.getByText('Olá')).toHaveStyle({ color: paleta.texto });
});
