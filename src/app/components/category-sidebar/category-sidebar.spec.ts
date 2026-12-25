import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategorySidebar } from './category-sidebar';

describe('CategorySidebar', () => {
  let component: CategorySidebar;
  let fixture: ComponentFixture<CategorySidebar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategorySidebar],
    }).compileComponents();

    fixture = TestBed.createComponent(CategorySidebar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not change the category when text is selected in the input', () => {
    let emitted = false;
    component.selectCategoria.subscribe(() => (emitted = true));

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    input.dispatchEvent(new Event('select', { bubbles: true }));

    expect(emitted).toBe(false);
  });
});
