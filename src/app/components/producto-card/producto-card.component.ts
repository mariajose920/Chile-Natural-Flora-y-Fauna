import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Producto } from '../../models/producto.interface';
import { CarritoService } from '../../services/carrito.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-producto-card',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './producto-card.component.html',
  styleUrl: './producto-card.component.css'
})
export class ProductoCardComponent {
  @Input() producto!: Producto;
  cantidad: number = 1;
  agregado: boolean = false;

  constructor(private carritoService: CarritoService) {}

  agregarAlCarrito(): void {
    if (this.cantidad > 0 && this.cantidad <= 10) {
      this.carritoService.agregarProducto(this.producto, this.cantidad);
      this.agregado = true;
      
      // Resetear estado de animación después de 2 segundos
      setTimeout(() => {
        this.agregado = false;
      }, 2000);
    }
  }
}
