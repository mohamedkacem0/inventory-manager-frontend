import { TestBed } from '@angular/core/testing';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { AuthService } from './auth.service';
import { CategoriaService } from './categoria.service';
import { demoInterceptor } from './demo.interceptor';
import { Producto, ProductoService } from './producto.service';

describe('demo mode', () => {
  let auth: AuthService;
  let categorias: CategoriaService;
  let productos: ProductoService;
  let http: HttpTestingController;

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(withInterceptors([demoInterceptor])), provideHttpClientTesting()],
    });
    auth = TestBed.inject(AuthService);
    categorias = TestBed.inject(CategoriaService);
    productos = TestBed.inject(ProductoService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => sessionStorage.clear());

  const list = (categoriaId?: number) => {
    let result: Producto[] = [];
    productos.getAll(categoriaId).subscribe((data) => (result = data));
    return result;
  };

  it('should create, filter and delete without calling the API', () => {
    auth.startDemo();
    const before = list().length;

    let id = 0;
    productos
      .create({ nombre: 'Monitor', stock: 1, precio: 99, categoria: { id: 2, nombre: '' } })
      .subscribe((p) => (id = p.id!));
    expect(list().length).toBe(before + 1);
    expect(list(2).find((p) => p.id === id)?.categoria?.nombre).toBe('Oficina');

    categorias.delete(2).subscribe();
    expect(list().find((p) => p.id === id)?.categoria).toBeNull();

    productos.delete(id).subscribe();
    expect(list().length).toBe(before);

    http.verify(); // fails if any request reached the network
  });

  it('should call the real API outside the demo', () => {
    productos.getAll().subscribe();
    http.expectOne((req) => req.url.endsWith('/productos')).flush([]);
  });

  it('should call the real API again after leaving the demo', () => {
    auth.startDemo();
    auth.logout();
    expect(auth.isLoggedIn()).toBe(false);
    productos.getAll().subscribe();
    http.expectOne((req) => req.url.endsWith('/productos')).flush([]);
  });
});
