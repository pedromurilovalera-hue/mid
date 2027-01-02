import { ListaDemo } from '@/components/lista-demo';
import { Tela } from '@/components/tela';
import { demo } from '@/demo/conteudo';

export default function Estudos() {
  return (
    <Tela titulo="Estudos" ficticio>
      <ListaDemo titulo="Provas" area="estudos" icone="school" itens={demo.provas} />
      <ListaDemo titulo="Trabalhos" area="tarefas" icone="create" itens={demo.trabalhos} />
      <ListaDemo titulo="Matérias" area="agenda" icone="book" itens={demo.materias} />
    </Tela>
  );
}
