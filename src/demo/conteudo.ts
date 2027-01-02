import type { Periodo } from '@/theme/periodo';
import type { Area } from '@/theme/tokens';

/** Conteúdo inventado, só para mostrar as telas. Não usar dados de pessoas reais. */
export type ItemDemo = { titulo: string; detalhe?: string };
export type TarefaDemo = ItemDemo & { area: Area };

export const tarefasDemo: readonly TarefaDemo[] = [
  { titulo: 'Estudar história', detalhe: 'Trabalho para sexta-feira', area: 'estudos' },
  { titulo: 'Comprar caderno', detalhe: 'Lista de compras', area: 'compras' },
  { titulo: 'Separar roupas para doação', area: 'casa' },
  { titulo: 'Revisar matemática', detalhe: 'Prova amanhã', area: 'estudos' },
];

/** Tarefas que já aparecem concluídas ao abrir o aplicativo. */
export const feitasNoInicio: readonly string[] = ['Revisar matemática'];

type Destaque = { nome: string; hora: string; detalhe: string };

export const destaqueDemo: Record<Periodo, Destaque> = {
  manha: { nome: 'Academia', hora: 'às 11:30', detalhe: 'Leve uma garrafa de água.' },
  tarde: { nome: 'Dentista', hora: 'às 17:30', detalhe: 'Consulta de rotina.' },
  noite: { nome: 'Jantar', hora: 'às 20:00', detalhe: 'Na casa da avó.' },
};

type Lista = 'agenda' | 'notas' | 'compras' | 'provas' | 'trabalhos' | 'materias';

export const demo: Record<Lista, readonly ItemDemo[]> = {
  agenda: Object.values(destaqueDemo).map(({ nome, hora }) => ({
    titulo: nome,
    detalhe: `Hoje, ${hora}`,
  })),
  notas: [{ titulo: 'Ideias para as férias', detalhe: 'Praia, trilha e um bom livro.' }],
  compras: [
    { titulo: 'Caderno', detalhe: '1 unidade' },
    { titulo: 'Maçã', detalhe: '6 unidades' },
    { titulo: 'Arroz', detalhe: '1 pacote' },
  ],
  provas: [{ titulo: 'Prova de matemática', detalhe: 'Amanhã, às 9:00' }],
  trabalhos: [{ titulo: 'Trabalho de história', detalhe: 'Entrega na sexta-feira' }],
  materias: [{ titulo: 'Matemática' }, { titulo: 'História' }],
};
