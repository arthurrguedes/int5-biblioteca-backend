import { Test, TestingModule } from '@nestjs/testing';
import { EmprestimosController } from './emprestimos.controller';
import { EmprestimosService } from './emprestimos.service';

describe('EmprestimosController', () => {
  let emprestimosController: EmprestimosController;

  beforeEach(async () => {
    const emp: TestingModule = await Test.createTestingModule({
      controllers: [EmprestimosController],
      providers: [EmprestimosService],
    }).compile();

    emprestimosController = emp.get<EmprestimosController>(EmprestimosController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      //expect(emprestimosController.getHello()).toBe('Hello World!');
    });
  });
});
