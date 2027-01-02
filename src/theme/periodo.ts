export type Periodo = 'manha' | 'tarde' | 'noite';

const INICIO_MANHA = 5;
const INICIO_TARDE = 12;
const INICIO_NOITE = 18;

const diasDaSemana = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const meses = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
];

export function periodoDoDia(data: Date): Periodo {
  const hora = data.getHours();
  if (hora >= INICIO_MANHA && hora < INICIO_TARDE) return 'manha';
  if (hora >= INICIO_TARDE && hora < INICIO_NOITE) return 'tarde';
  return 'noite';
}

export function dataPorExtenso(data: Date) {
  return `${diasDaSemana[data.getDay()]}, ${data.getDate()} de ${meses[data.getMonth()]}`;
}
