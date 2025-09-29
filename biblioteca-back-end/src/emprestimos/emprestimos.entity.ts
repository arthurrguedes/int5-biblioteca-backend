export type EmprestimoStatus = 'Vigente' | 'Devolvido';

export class Emprestimo {
  id!: number;
  titulo!: string;
  ano!: number;
  dataInicio!: Date;
  dataFim!: Date;
  dataDevolucao?: Date;
  status!: EmprestimoStatus;
}
