import { useState } from 'react';

import { Botao } from '@/components/botao';
import { Campo } from '@/components/campo';
import { Cartao } from '@/components/cartao';
import { Carregando, ErroAviso } from '@/components/estados';
import { Secao } from '@/components/secao';
import { Tela } from '@/components/tela';
import { Texto } from '@/components/texto';

export default function Amostra() {
  const [titulo, setTitulo] = useState('');
  const [erro, setErro] = useState<string>();
  const [tentou, setTentou] = useState(false);

  const mudarTitulo = (valor: string) => {
    setTitulo(valor);
    setErro(undefined);
  };
  const conferir = () => setErro(titulo.trim() ? undefined : 'Escreva um título para continuar.');

  return (
    <Tela ficticio>
      <Secao titulo="Campo e botões">
        <Campo
          rotulo="Título da tarefa"
          valor={titulo}
          aoMudar={mudarTitulo}
          ajuda="Deixe vazio e toque no botão para ver o erro."
          erro={erro}
        />
        <Botao titulo="Conferir campo" aoTocar={conferir} />
        <Botao titulo="Limpar" variante="secundario" aoTocar={() => mudarTitulo('')} />
        <Botao titulo="Desativado" aoTocar={conferir} desativado />
      </Secao>
      <Secao titulo="Cartões">
        <Cartao titulo="Cartão comum" detalhe="Para a maioria das informações" />
        <Cartao titulo="Cartão de destaque" detalhe="Só para avisos importantes" tom="destaque" />
      </Secao>
      <Secao titulo="Carregamento e erro">
        <Carregando mensagem="Carregando suas tarefas" />
        <ErroAviso
          mensagem="Não foi possível abrir suas tarefas."
          aoTentarDeNovo={() => setTentou(true)}
        />
        {tentou && <Texto>Você tocou em “Tentar de novo”.</Texto>}
      </Secao>
    </Tela>
  );
}
