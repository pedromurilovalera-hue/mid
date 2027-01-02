import { dataPorExtenso, periodoDoDia } from '@/theme/periodo';

test.each([
  [4, 'noite'],
  [5, 'manha'],
  [11, 'manha'],
  [12, 'tarde'],
  [17, 'tarde'],
  [18, 'noite'],
  [23, 'noite'],
])('às %i horas é %s', (hora, periodo) => {
  expect(periodoDoDia(new Date(2027, 0, 8, hora))).toBe(periodo);
});

test('escreve a data em português', () => {
  expect(dataPorExtenso(new Date(2027, 0, 8))).toBe('Sexta, 8 de janeiro');
  expect(dataPorExtenso(new Date(2027, 2, 6))).toBe('Sábado, 6 de março');
});
