import { Injectable } from '@nestjs/common';
import { Emprestimo } from './emprestimos.entity';

@Injectable()
export class EmprestimosService {
  private emprestimos: Emprestimo[] = [
    {
      id: 1,
      titulo: 'Título do Livro A',
      ano: 2022,
      dataInicio: new Date('2025-08-20'),
      dataFim: new Date('2025-08-27'),
      status: 'Vigente',
    },
    {
      id: 2,
      titulo: 'Título do Livro B',
      ano: 2021,
      dataInicio: new Date('2025-08-18'),
      dataFim: new Date('2025-08-25'),
      status: 'Vigente',
    },
    {
      id: 3,
      titulo: 'Título do Livro C',
      ano: 2020,
      dataInicio: new Date('2025-08-10'),
      dataFim: new Date('2025-08-17'),
      dataDevolucao: new Date('2025-08-15'),
      status: 'Devolvido',
    },
  ];

  private nextId = this.emprestimos.length + 1;

  // 🔹 GET com filtros opcionais
  findAll(status?: string, periodo?: string, usuarioId?: number | undefined): Emprestimo[] {
    let lista = [...this.emprestimos];

    if (status && status !== 'Todos') {
      lista = lista.filter((e) => e.status === status);
    }

    if (periodo) {
      const hoje = new Date();
      let limite: Date;
      switch (periodo) {
        case '6m':
          limite = new Date(new Date().setMonth(hoje.getMonth() - 6));
          break;
        case '1a':
          limite = new Date(new Date().setFullYear(hoje.getFullYear() - 1));
          break;
        case '2a':
          limite = new Date(new Date().setFullYear(hoje.getFullYear() - 2));
          break;
        case '3a':
          limite = new Date(new Date().setFullYear(hoje.getFullYear() - 3));
          break;
        default:
          limite = new Date(1900, 0, 1);
      }
      lista = lista.filter((e) => e.dataInicio >= limite);
    }

    return lista;
  }

  // 🔹 GET por id
  findOne(id: number): Emprestimo | undefined {
    return this.emprestimos.find((e) => e.id === id);
  }

  // 🔹 POST criar
  create(data: Partial<Emprestimo>): Emprestimo {
    const novo: Emprestimo = {
      id: this.nextId++,
      titulo: data.titulo ?? 'Sem título',
      ano: data.ano ?? new Date().getFullYear(),
      dataInicio: data.dataInicio ? new Date(data.dataInicio) : new Date(),
      dataFim: data.dataFim
        ? new Date(data.dataFim)
        : new Date(new Date().setDate(new Date().getDate() + 7)),
      status: data.status ?? 'Vigente',
      dataDevolucao: data.dataDevolucao
        ? new Date(data.dataDevolucao)
        : undefined,
    };
    this.emprestimos.push(novo);
    return novo;
  }

  // 🔹 PUT atualizar
  update(id: number, data: Partial<Emprestimo>): Emprestimo | undefined {
    const emprestimo = this.findOne(id);
    if (!emprestimo) return undefined;

    Object.assign(emprestimo, {
      ...data,
      dataInicio: data.dataInicio
        ? new Date(data.dataInicio)
        : emprestimo.dataInicio,
      dataFim: data.dataFim ? new Date(data.dataFim) : emprestimo.dataFim,
      dataDevolucao: data.dataDevolucao
        ? new Date(data.dataDevolucao)
        : emprestimo.dataDevolucao,
    });

    return emprestimo;
  }

  // 🔹 DELETE remover
  remove(id: number): boolean {
    const idx = this.emprestimos.findIndex((e) => e.id === id);
    if (idx === -1) return false;
    this.emprestimos.splice(idx, 1);
    return true;
  }

  // 🔹 POST renovar
  renovar(id: number): Emprestimo | undefined {
    const emprestimo = this.emprestimos.find(
      (e) => e.id === id && e.status === 'Vigente',
    );
    if (emprestimo) {
      emprestimo.dataFim = new Date(
        new Date(emprestimo.dataFim).setDate(emprestimo.dataFim.getDate() + 7),
      );
    }
    return emprestimo;
  }

  // 🔹 POST reservar novamente
  reservarNovamente(id: number): Emprestimo | undefined {
    const original = this.findOne(id);
    if (original) {
      const novo: Emprestimo = {
        ...original,
        id: this.nextId++,
        dataInicio: new Date(),
        dataFim: new Date(new Date().setDate(new Date().getDate() + 7)),
        dataDevolucao: undefined,
        status: 'Vigente',
      };
      this.emprestimos.push(novo);
      return novo;
    }
    return undefined;
  }
}
