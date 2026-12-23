import { Component, EventEmitter, Input, Output, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Categoria } from '../../core/categoria.service';
import { Producto, ProductoService } from '../../core/producto.service';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css'
})
export class ProductForm {
  @Input() categorias: Categoria[] = [];
  @Output() create = new EventEmitter<Partial<Producto>>();

  nombre = '';
  stock: number | null = null;
  precio: number | null = null;
  categoriaId: number | null = null;

  // Signals, so the screen updates when the answer from the server arrives.
  descripcion = signal('');
  generando = signal(false);
  errorIa = signal('');

  private productoService = inject(ProductoService);

  generarDescripcion() {
    const nombre = this.nombre.trim();
    if (!nombre || this.generando()) return;

    this.generando.set(true);
    this.errorIa.set('');

    this.productoService.generarDescripcion(nombre).subscribe({
      next: (res) => {
        this.generando.set(false);
        // Ignore the answer if the name changed while we were waiting.
        if (this.nombre.trim() === nombre) this.descripcion.set(res.descripcion);
      },
      error: (err: HttpErrorResponse) => {
        this.generando.set(false);
        this.errorIa.set(err.error?.error ?? 'No se pudo generar la descripción');
      },
    });
  }

  onSubmit() {
    if (!this.nombre.trim() || this.stock === null || this.precio === null) return;

    this.create.emit({
      nombre: this.nombre,
      descripcion: this.descripcion().trim(),
      stock: this.stock,
      precio: this.precio,
      categoria: this.categoriaId ? { id: this.categoriaId, nombre: '' } : null,
    });

    this.nombre = '';
    this.stock = null;
    this.precio = null;
    this.categoriaId = null;
    this.descripcion.set('');
    this.errorIa.set('');
  }
}