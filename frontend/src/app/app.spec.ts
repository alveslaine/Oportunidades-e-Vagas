import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { VagaService } from './services/vaga.service';
import { of } from 'rxjs';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        {
          provide: VagaService,
          useValue: {
            listarTodas: vi.fn().mockReturnValue(of([])),
          },
        },
      ],
    }).compileComponents();
  });

  it('deve criar a aplicação', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('deve renderizar o componente de vagas', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('app-vaga')).toBeTruthy();
  });
});