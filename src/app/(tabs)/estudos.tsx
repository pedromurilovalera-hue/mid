import { ListaDemo } from '@/components/lista-demo';
import { Tela } from '@/components/tela';
import { demo } from '@/demo/conteudo';

export default function Estudos() {
  return (
    <Tela titulo="Estudos" ficticio>
      <ListaDemo titulo="Provas" icone="school-outline" itens={demo.provas} />
      <ListaDemo titulo="Trabalhos" icone="create-outline" itens={demo.trabalhos} />
      <ListaDemo titulo="Matérias" icone="book-outline" itens={demo.materias} />
    </Tela>
  );
}
