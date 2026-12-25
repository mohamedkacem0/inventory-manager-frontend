import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { Dashboard } from './dashboard';

describe('Dashboard', () => {
  let component: Dashboard;
  let fixture: ComponentFixture<Dashboard>;
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dashboard],
      // Fake HTTP, so the tests do not need the backend running.
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Dashboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
    http.expectOne((req) => req.url.endsWith('/categorias')).flush([]);
    http.expectOne((req) => req.url.endsWith('/productos')).flush([]);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show the message from the API when saving fails', async () => {
    component.onCreateProducto({ nombre: 'Teclado', stock: 1, precio: 10 });
    http
      .expectOne((req) => req.method === 'POST')
      .flush({ error: 'La cantidad debe ser 0 o más' }, { status: 400, statusText: 'Bad Request' });
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain('La cantidad debe ser 0 o más');
  });
});
