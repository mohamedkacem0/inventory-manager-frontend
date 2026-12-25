import { Injectable } from '@angular/core';
import { Categoria } from './categoria.service';
import { Producto } from './producto.service';

// Fake data for the demo. It lives in memory: reloading the page restores it.
@Injectable({ providedIn: 'root' })
export class DemoStore {
  private nextId = 100;
  private categorias: Categoria[] = [];
  private productos: Producto[] = [];

  constructor() {
    this.reset();
  }

  reset() {
    const perifericos = { id: 1, nombre: 'Periféricos' };
    const oficina = { id: 2, nombre: 'Oficina' };
    this.categorias = [perifericos, oficina];
    this.productos = [
      { id: 1, nombre: 'Teclado mecánico', descripcion: 'Teclado con teclas mecánicas.', stock: 4, precio: 45, categoria: perifericos },
      { id: 2, nombre: 'Ratón inalámbrico', stock: 23, precio: 19.9, categoria: perifericos },
      { id: 3, nombre: 'Silla de oficina', descripcion: 'Silla giratoria de altura regulable.', stock: 15, precio: 120, categoria: oficina },
      { id: 4, nombre: 'Lámpara de escritorio', stock: 2, precio: 29.5, categoria: oficina },
    ];
  }

  getCategorias(): Categoria[] {
    return [...this.categorias];
  }

  getProductos(categoriaId?: number): Producto[] {
    return this.productos.filter((p) => !categoriaId || p.categoria?.id === categoriaId);
  }

  createCategoria(nombre: string): Categoria {
    const categoria = { id: this.nextId++, nombre };
    this.categorias.push(categoria);
    return categoria;
  }

  createProducto(datos: Producto): Producto {
    const categoria = this.categorias.find((c) => c.id === datos.categoria?.id) ?? null;
    const producto = { ...datos, id: this.nextId++, categoria };
    this.productos.push(producto);
    return producto;
  }

  // Same rule as the real API: the products stay, without a category.
  deleteCategoria(id: number) {
    this.categorias = this.categorias.filter((c) => c.id !== id);
    this.productos = this.productos.map((p) => (p.categoria?.id === id ? { ...p, categoria: null } : p));
  }

  deleteProducto(id: number) {
    this.productos = this.productos.filter((p) => p.id !== id);
  }
}
