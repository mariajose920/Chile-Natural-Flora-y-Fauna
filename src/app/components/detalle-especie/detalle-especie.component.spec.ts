import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetalleEspecieComponent } from './detalle-especie.component';

describe('DetalleEspecieComponent', () => {
  let component: DetalleEspecieComponent;
  let fixture: ComponentFixture<DetalleEspecieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetalleEspecieComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetalleEspecieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
