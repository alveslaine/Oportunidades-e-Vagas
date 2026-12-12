import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Adicionar } from './adicionar';

describe('Adicionar', () => {
  let component: Adicionar;
  let fixture: ComponentFixture<Adicionar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Adicionar],
    }).compileComponents();

    fixture = TestBed.createComponent(Adicionar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve iniciar com os campos vazios', () => {
    expect(component.vagaAdicionada).toEqual({
      nome: '',
      empresa: ''
    });
  });

  it('deve emitir os dados da vaga ao concluir', () => {
    let vagaEmitida: any;

    component.salvarAdicao.subscribe((dados) => {
      vagaEmitida = dados;
    });

    component.vagaAdicionada = {
      nome: 'Desenvolvedora Java',
      empresa: 'Capgemini'
    };

    component.concluir();

    expect(vagaEmitida).toEqual({
      nome: 'Desenvolvedora Java',
      empresa: 'Capgemini'
    });
  });

  it('deve emitir evento ao cancelar', () => {
    let cancelamentoEmitido = false;

    component.cancelarAdicao.subscribe(() => {
      cancelamentoEmitido = true;
    });

    component.cancelar();

    expect(cancelamentoEmitido).toBe(true);
  });
});
