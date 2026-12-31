import type { ItemDemo } from '@/demo/conteudo';

import { Cartao } from './cartao';
import type { NomeIcone } from './icone';
import { Secao } from './secao';

type Props = { titulo: string; icone: NomeIcone; itens: readonly ItemDemo[] };

export function ListaDemo({ titulo, icone, itens }: Props) {
  return (
    <Secao titulo={titulo}>
      {itens.map((item) => (
        <Cartao key={item.titulo} icone={icone} titulo={item.titulo} detalhe={item.detalhe} />
      ))}
    </Secao>
  );
}
