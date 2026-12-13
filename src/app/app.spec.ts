import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { Actividades } from './actividades/actividades';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('muestra la cabecera y los dos enlaces del menú', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('4V GYM');
    expect(compiled.querySelectorAll('app-footer app-nav a').length).toBe(2);
  });

  it('lleva a actividades desde una ruta desconocida', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/no-existe');
    expect(router.url).toBe('/actividades');
    expect(routes[0].component).toBe(Actividades);
  });
});
