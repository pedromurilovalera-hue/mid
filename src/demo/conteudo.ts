/** Conteúdo inventado, só para mostrar as telas. Não usar dados de pessoas reais. */
export type ItemDemo = { titulo: string; detalhe?: string };

type Demo = Record<
  'tarefas' | 'agenda' | 'notas' | 'compras' | 'provas' | 'trabalhos' | 'materias',
  readonly ItemDemo[]
>;

export const demo: Demo = {
  tarefas: [
    { titulo: 'Revisar anotações de matemática', detalhe: 'Para hoje' },
    { titulo: 'Separar roupas para doação', detalhe: 'Sem data' },
  ],
  agenda: [{ titulo: 'Dentista', detalhe: 'Hoje, às 14:30' }],
  notas: [{ titulo: 'Ideias para as férias', detalhe: 'Praia, trilha e um bom livro.' }],
  compras: [
    { titulo: 'Caderno', detalhe: '1 unidade' },
    { titulo: 'Maçã', detalhe: '6 unidades' },
    { titulo: 'Arroz' },
  ],
  provas: [{ titulo: 'Prova de matemática', detalhe: 'Amanhã, às 9:00' }],
  trabalhos: [{ titulo: 'Trabalho de história', detalhe: 'Entrega na sexta-feira' }],
  materias: [{ titulo: 'Matemática' }, { titulo: 'História' }],
};
