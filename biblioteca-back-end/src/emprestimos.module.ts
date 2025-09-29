import { Module } from '@nestjs/common';
import { EmprestimosController } from './emprestimos/emprestimos.controller';
import { EmprestimosService } from './emprestimos/emprestimos.service';

@Module({
  imports: [],
  controllers: [EmprestimosController],
  providers: [EmprestimosService],
})

export class EmprestimosModule {}
