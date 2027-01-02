import { ListaDemo } from '@/components/lista-demo';
import { Tela } from '@/components/tela';
import { demo, tarefasDemo } from '@/demo/conteudo';

export default function Organizacao() {
  return (
    <Tela titulo="Organização" ficticio>
      <ListaDemo titulo="Agenda" area="agenda" itens={demo.agenda} />
      <ListaDemo titulo="Tarefas" area="tarefas" itens={tarefasDemo} />
      <ListaDemo titulo="Compras" area="compras" itens={demo.compras} />
      <ListaDemo titulo="Notas" area="notas" itens={demo.notas} />
    </Tela>
  );
}
