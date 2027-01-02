import type { ItemDemo } from '@/demo/conteudo';
import type { Area } from '@/theme/tokens';

import type { NomeIcone } from './icone';
import { Linha } from './linha';
import { Painel } from './painel';
import { Secao } from './secao';

type Props = { titulo: string; area: Area; icone?: NomeIcone; itens: readonly ItemDemo[] };

export function ListaDemo({ titulo, area, icone, itens }: Props) {
  return (
    <Secao titulo={titulo}>
      <Painel>
        {itens.map((item) => (
          <Linha
            key={item.titulo}
            area={area}
            icone={icone}
            titulo={item.titulo}
            detalhe={item.detalhe}
          />
        ))}
      </Painel>
    </Secao>
  );
}
