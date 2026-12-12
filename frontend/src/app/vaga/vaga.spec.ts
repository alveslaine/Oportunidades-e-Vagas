import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { Vaga } from './vaga';
import { VagaService } from '../services/vaga.service';

describe('Vaga', () => {
  let component: Vaga;
  let fixture: ComponentFixture<Vaga>;

  const vagaServiceMock = {
    listarTodas: vi.fn().mockReturnValue(of([])),
    adicionar: vi.fn(),
    atualizar: vi.fn(),
    excluir: vi.fn(),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Vaga],
      providers: [
        { provide: VagaService, useValue: vagaServiceMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Vaga);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('deve carregar a lista de vagas', () => {
    expect(vagaServiceMock.listarTodas).toHaveBeenCalled();
    expect(component.vagas()).toEqual([]);
  });
});