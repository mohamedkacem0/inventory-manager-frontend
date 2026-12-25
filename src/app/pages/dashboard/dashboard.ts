import { Component, OnInit, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from '../../core/auth.service';
import { CategoriaService, Categoria } from '../../core/categoria.service';
import { ProductoService, Producto } from '../../core/producto.service';
import { Router } from '@angular/router';
import { CategorySidebar } from '../../components/category-sidebar/category-sidebar';
import { ProductForm } from '../../components/product-form/product-form';
import { ProductList } from '../../components/product-list/product-list';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CategorySidebar, ProductForm, ProductList],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  categorias = signal<Categoria[]>([]);
  productos = signal<Producto[]>([]);
  selectedCategoriaId = signal<number | null>(null);
  error = signal('');

  constructor(
    public authService: AuthService,
    private categoriaService: CategoriaService,
    private productoService: ProductoService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadCategorias();
    this.loadProductos();
  }

  // Every call to the API goes through here, so a failure always shows a message.
  private run<T>(request: Observable<T>, onSuccess: (data: T) => void) {
    this.error.set('');
    request.subscribe({
      next: onSuccess,
      error: (err: HttpErrorResponse) =>
        this.error.set(err.error?.error ?? 'No se pudo conectar con el servidor. Inténtalo de nuevo'),
    });
  }

  loadCategorias() {
    this.run(this.categoriaService.getAll(), (data) => this.categorias.set(data));
  }

  loadProductos() {
    const catId = this.selectedCategoriaId() ?? undefined;
    this.run(this.productoService.getAll(catId), (data) => this.productos.set(data));
  }

  onSelectCategoria(id: number | null) {
    this.selectedCategoriaId.set(id);
    this.loadProductos();
  }

  onCreateCategoria(nombre: string) {
    this.run(this.categoriaService.create(nombre), () => this.loadCategorias());
  }

  onDeleteCategoria(id: number) {
    this.run(this.categoriaService.delete(id), () => {
      if (this.selectedCategoriaId() === id) this.selectedCategoriaId.set(null);
      this.loadCategorias();
      this.loadProductos();
    });
  }

  onCreateProducto(producto: Partial<Producto>) {
    this.run(this.productoService.create(producto as Producto), () => this.loadProductos());
  }

  onDeleteProducto(id: number) {
    this.run(this.productoService.delete(id), () => this.loadProductos());
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}