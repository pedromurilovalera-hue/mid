import { ListaDemo } from '@/components/lista-demo';
import { Tela } from '@/components/tela';
import { demo } from '@/demo/conteudo';

export default function Organizacao() {
  return (
    <Tela titulo="Organização" ficticio>
      <ListaDemo titulo="Agenda" icone="calendar-outline" itens={demo.agenda} />
      <ListaDemo titulo="Tarefas" icone="ellipse-outline" itens={demo.tarefas} />
      <ListaDemo titulo="Compras" icone="cart-outline" itens={demo.compras} />
      <ListaDemo titulo="Notas" icone="document-text-outline" itens={demo.notas} />
    </Tela>
  );
}
