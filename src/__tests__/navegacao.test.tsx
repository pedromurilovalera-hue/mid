import { fireEvent } from '@testing-library/react-native';
import { Platform } from 'react-native';
import { renderRouter, screen } from 'expo-router/testing-library';

const ESPERA_MAXIMA = 20_000;
jest.setTimeout(30_000);

/** Abre o aplicativo e espera a letra carregar. */
async function abrir(initialUrl: string) {
  await renderRouter('./src/app', { initialUrl });
  await screen.findAllByText(/./, {}, { timeout: ESPERA_MAXIMA });
}

// O iOS anuncia as abas como botões; o Android, como abas.
const papelDaAba = Platform.OS === 'ios' ? 'button' : 'tab';

const abas = [
  ['Organização', '/organizacao'],
  ['Estudos', '/estudos'],
  ['Família', '/familia'],
  ['Mais', '/mais'],
] as const;

describe('menu principal', () => {
  test('tem cinco áreas e começa no Início', async () => {
    await abrir('/');

    expect(screen).toHavePathname('/');
    for (const nome of ['Início', ...abas.map(([aba]) => aba)]) {
      expect(screen.getByRole(papelDaAba, { name: nome })).toBeOnTheScreen();
    }
  });

  test.each(abas)('a aba %s abre %s', async (nome, caminho) => {
    await abrir('/');

    await fireEvent.press(screen.getByRole(papelDaAba, { name: nome }));

    expect(screen).toHavePathname(caminho);
    expect(screen.getByRole('header', { name: nome })).toBeOnTheScreen();
  });
});

describe('conteúdo fictício', () => {
  test.each(['/', '/organizacao', '/estudos', '/perfil'])('é identificado em %s', async (url) => {
    await abrir(url);
    expect(screen.getAllByText(/exemplo fictício/i).length).toBeGreaterThan(0);
  });
});

describe('atalhos', () => {
  test('o Perfil abre pelo topo da tela', async () => {
    await abrir('/');
    await fireEvent.press(screen.getByRole('button', { name: 'Abrir perfil' }));
    expect(screen).toHavePathname('/perfil');
  });

  test('a amostra visual abre em Mais e o exemplo de erro funciona', async () => {
    await abrir('/mais');
    await fireEvent.press(screen.getByRole('button', { name: /^Amostra visual\./ }));
    expect(screen).toHavePathname('/amostra');

    await fireEvent.press(screen.getByRole('button', { name: 'Conferir campo' }));
    expect(screen.getByText('Escreva um título para continuar.')).toBeOnTheScreen();

    await fireEvent.changeText(screen.getByLabelText('Título da tarefa'), 'Estudar');
    expect(screen.queryByText('Escreva um título para continuar.')).toBeNull();

    await fireEvent.press(screen.getByRole('button', { name: 'Tentar de novo' }));
    expect(screen.getByText('Você tocou em “Tentar de novo”.')).toBeOnTheScreen();
  });
});

test('um endereço inexistente oferece a volta ao Início', async () => {
  await abrir('/nao-existe');
  await fireEvent.press(screen.getByRole('button', { name: 'Voltar ao Início' }));
  expect(screen).toHavePathname('/');
});

describe('Início', () => {
  test('marcar e desmarcar uma tarefa atualiza o progresso', async () => {
    await abrir('/');
    expect(screen.getByText('1 de 4 prontas')).toBeOnTheScreen();

    const tarefa = () => screen.getByRole('checkbox', { name: 'Comprar caderno' });
    await fireEvent.press(tarefa());
    expect(tarefa()).toBeChecked();
    expect(screen.getByText('2 de 4 prontas')).toBeOnTheScreen();

    await fireEvent.press(tarefa());
    expect(tarefa()).not.toBeChecked();
  });

  test('avisa quando tudo está pronto', async () => {
    await abrir('/');
    for (const nome of ['Estudar história', 'Comprar caderno', 'Separar roupas para doação']) {
      await fireEvent.press(screen.getByRole('checkbox', { name: nome }));
    }
    expect(screen.getByText('Tudo pronto')).toBeOnTheScreen();
    expect(screen.getByText(/A casa está acesa/)).toBeOnTheScreen();
  });

  test('o botão Adicionar explica que a função ainda não existe', async () => {
    await abrir('/');
    await fireEvent.press(screen.getByRole('button', { name: 'Adicionar' }));
    expect(screen.getByText(/Ainda não dá para adicionar/)).toBeOnTheScreen();
  });
});
