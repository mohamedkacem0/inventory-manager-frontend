import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { of } from 'rxjs';
import { AuthService } from './auth.service';
import { DemoStore } from './demo.store';

// In demo mode this answers every request with fake data from the browser.
// Nothing is sent to the API, so visitors never touch the real database.
export const demoInterceptor: HttpInterceptorFn = (req, next) => {
  // Login and register always go to the real API.
  if (!inject(AuthService).isDemo() || req.url.includes('/auth/')) return next(req);

  const store = inject(DemoStore);
  const url = new URL(req.url);
  const id = Number(url.pathname.split('/').pop());
  const isCategoria = url.pathname.includes('/categorias');
  const ok = (body: unknown = null) => of(new HttpResponse({ status: 200, body }));

  if (req.method === 'GET') {
    if (isCategoria) return ok(store.getCategorias());
    return ok(store.getProductos(Number(url.searchParams.get('categoriaId')) || undefined));
  }
  if (req.method === 'DELETE') {
    if (isCategoria) store.deleteCategoria(id);
    else store.deleteProducto(id);
    return ok();
  }

  const body = req.body as any;
  if (url.pathname.endsWith('/descripcion')) {
    return ok({ descripcion: `${body.nombre}: descripción de ejemplo (la app real la genera con IA).` });
  }
  return ok(isCategoria ? store.createCategoria(body.nombre) : store.createProducto(body));
};
