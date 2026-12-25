import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductForm } from './product-form';

describe('ProductForm', () => {
  let component: ProductForm;
  let fixture: ComponentFixture<ProductForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductForm],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show a message and send nothing when the quantity is negative', () => {
    let sent = false;
    component.create.subscribe(() => (sent = true));
    component.nombre = 'Teclado';
    component.stock = -1;
    component.precio = 10;

    component.onSubmit();

    expect(sent).toBe(false);
    expect(component.errorForm()).not.toBe('');
  });
});
