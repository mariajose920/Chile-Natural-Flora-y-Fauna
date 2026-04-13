import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarritoService, CarritoItem } from '../../services/carrito.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-cart-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart-sidebar.component.html',
  styleUrl: './cart-sidebar.component.css'
})
export class CartSidebarComponent implements OnInit {
  items$: Observable<CarritoItem[]>;
  isOpen$: Observable<boolean>;
  total$: Observable<number>;

  constructor(private carritoService: CarritoService) {
    this.items$ = this.carritoService.items$;
    this.isOpen$ = this.carritoService.isOpen$;
    this.total$ = this.carritoService.getPrecioTotal();
  }

  ngOnInit(): void {}

  cerrar(): void {
    this.carritoService.cerrarCarrito();
  }

  incrementar(item: CarritoItem): void {
    this.carritoService.actualizarCantidad(item.producto.id, item.cantidad + 1);
  }

  decrementar(item: CarritoItem): void {
    this.carritoService.actualizarCantidad(item.producto.id, item.cantidad - 1);
  }

  eliminar(item: CarritoItem): void {
    this.carritoService.eliminarProducto(item.producto.id);
  }

  vaciar(): void {
    this.carritoService.vaciarCarrito();
  }
}
