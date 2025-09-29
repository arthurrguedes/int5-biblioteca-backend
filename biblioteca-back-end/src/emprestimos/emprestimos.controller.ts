import { Controller, Get, Post, Put, Delete, Param, Body, Query, NotFoundException, } from '@nestjs/common';
import { EmprestimosService } from './emprestimos.service';
import { Emprestimo } from './emprestimos.entity';

@Controller('emprestimos')
export class EmprestimosController {
  constructor(private readonly service: EmprestimosService) {}

  // GET todos com filtros opcionais (?status=Vigente&periodo=6m)
  @Get()
  findAll(
    @Query('status') status?: string,
    @Query('periodo') periodo?: string,
    @Query('usuarioId') usuarioId?: number,
  ): Emprestimo[] {
    return this.service.findAll(status, periodo, usuarioId);
  }

  // GET por ID
  @Get(':id')
  findOne(@Param('id') id: string): Emprestimo {
    const emprestimo = this.service.findOne(Number(id));
    if (!emprestimo) {
      throw new NotFoundException(`Empréstimo ${id} não encontrado`);
    }
    return emprestimo;
  }

  // POST criar
  @Post()
  create(@Body() emprestimo: Partial<Emprestimo>): Emprestimo {
    return this.service.create(emprestimo);
  }

  // PUT atualizar
  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() emprestimo: Partial<Emprestimo>,
  ): Emprestimo {
    const atualizado = this.service.update(Number(id), emprestimo);
    if (!atualizado) {
      throw new NotFoundException(`Empréstimo ${id} não encontrado`);
    }
    return atualizado;
  }

  // DELETE remover
  @Delete(':id')
  remove(@Param('id') id: string): void {
    const ok = this.service.remove(Number(id));
    if (!ok) {
      throw new NotFoundException(`Empréstimo ${id} não encontrado`);
    }
  }

  // POST renovar (regra de negócio)
  @Post(':id/renovar')
  renovar(@Param('id') id: string): Emprestimo {
    const emprestimo = this.service.renovar(Number(id));
    if (!emprestimo) {
      throw new NotFoundException(
        `Não foi possível renovar o empréstimo ${id}`,
      );
    }
    return emprestimo;
  }

  // POST reservar novamente
  @Post(':id/reservar')
  reservarNovamente(@Param('id') id: string): Emprestimo {
    const emprestimo = this.service.reservarNovamente(Number(id));
    if (!emprestimo) {
      throw new NotFoundException(
        `Não foi possível reservar novamente o empréstimo ${id}`,
      );
    }
    return emprestimo;
  }
}
