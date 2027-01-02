import { fireEvent, render, screen } from '@testing-library/react-native';

import { Botao } from '@/components/botao';
import { Campo } from '@/components/campo';
import { Carregando, ErroAviso } from '@/components/estados';
import { Linha } from '@/components/linha';

describe('Botao', () => {
  test('avisa quando é tocado', async () => {
    const aoTocar = jest.fn();
    await render(<Botao titulo="Salvar" aoTocar={aoTocar} />);

    await fireEvent.press(screen.getByRole('button', { name: 'Salvar' }));

    expect(aoTocar).toHaveBeenCalledTimes(1);
  });

  test('não responde quando está desativado', async () => {
    const aoTocar = jest.fn();
    await render(<Botao titulo="Salvar" aoTocar={aoTocar} desativado />);

    await fireEvent.press(screen.getByRole('button', { name: 'Salvar' }));

    expect(aoTocar).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Salvar' })).toBeDisabled();
  });
});

describe('Campo', () => {
  test('associa o rótulo ao campo e repassa o texto digitado', async () => {
    const aoMudar = jest.fn();
    await render(<Campo rotulo="Título" valor="" aoMudar={aoMudar} />);

    await fireEvent.changeText(screen.getByLabelText('Título'), 'Estudar');

    expect(aoMudar).toHaveBeenCalledWith('Estudar');
  });

  test('mostra a mensagem de erro no lugar da ajuda', async () => {
    await render(
      <Campo rotulo="Título" valor="" aoMudar={jest.fn()} ajuda="Opcional" erro="Escreva algo" />,
    );

    expect(screen.getByText('Escreva algo')).toBeOnTheScreen();
    expect(screen.queryByText('Opcional')).toBeNull();
  });
});

describe('Linha', () => {
  test('só é botão quando tem uma ação', async () => {
    await render(<Linha area="agenda" titulo="Agenda" detalhe="1 compromisso" />);
    expect(screen.queryByRole('button')).toBeNull();

    await screen.rerender(
      <Linha area="agenda" titulo="Agenda" detalhe="1 compromisso" aoTocar={jest.fn()} />,
    );
    expect(screen.getByRole('button', { name: 'Agenda. 1 compromisso' })).toBeOnTheScreen();
  });
});

describe('estados', () => {
  test('carregando informa o que está acontecendo', async () => {
    await render(<Carregando mensagem="Carregando tarefas" />);
    expect(screen.getByText('Carregando tarefas')).toBeOnTheScreen();
  });

  test('erro explica o problema e permite tentar de novo', async () => {
    const aoTentarDeNovo = jest.fn();
    await render(<ErroAviso mensagem="Não foi possível abrir" aoTentarDeNovo={aoTentarDeNovo} />);

    await fireEvent.press(screen.getByRole('button', { name: 'Tentar de novo' }));

    expect(screen.getByText('Não foi possível abrir')).toBeOnTheScreen();
    expect(aoTentarDeNovo).toHaveBeenCalledTimes(1);
  });
});
