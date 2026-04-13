import { Injectable } from '@angular/core';
import { Producto } from '../models/producto.interface';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface CarritoItem {
  producto: Producto;
  cantidad: number;
}

@Injectable({
  providedIn: 'root'
})
export class CarritoService {
  private itemsSubject = new BehaviorSubject<CarritoItem[]>([]);
  items$ = this.itemsSubject.asObservable();

  private isOpenSubject = new BehaviorSubject<boolean>(false);
  isOpen$ = this.isOpenSubject.asObservable();

  constructor() { }

  toggleCarrito(): void {
    this.isOpenSubject.next(!this.isOpenSubject.value);
  }

  abrirCarrito(): void {
    this.isOpenSubject.next(true);
  }

  cerrarCarrito(): void {
    this.isOpenSubject.next(false);
  }

  agregarProducto(producto: Producto, cantidad: number): void {
    const currentItems = this.itemsSubject.value;
    const existingItemIndex = currentItems.findIndex(item => item.producto.id === producto.id);

    if (existingItemIndex > -1) {
      currentItems[existingItemIndex].cantidad += cantidad;
      this.itemsSubject.next([...currentItems]);
    } else {
      this.itemsSubject.next([...currentItems, { producto, cantidad }]);
    }
    this.abrirCarrito(); // Abrir automáticamente al agregar
  }

  actualizarCantidad(productoId: number, nuevaCantidad: number): void {
    if (nuevaCantidad <= 0) {
      this.eliminarProducto(productoId);
      return;
    }

    const currentItems = this.itemsSubject.value;
    const itemIndex = currentItems.findIndex(item => item.producto.id === productoId);

    if (itemIndex > -1) {
      currentItems[itemIndex].cantidad = Math.min(nuevaCantidad, 10);
      this.itemsSubject.next([...currentItems]);
    }
  }

  getContadorTotal(): Observable<number> {
    return this.items$.pipe(
      map(items => items.reduce((acc, item) => acc + item.cantidad, 0))
    );
  }

  getPrecioTotal(): Observable<number> {
    return this.items$.pipe(
      map(items => items.reduce((acc, item) => acc + (item.producto.precio * item.cantidad), 0))
    );
  }

  eliminarProducto(productoId: number): void {
    const currentItems = this.itemsSubject.value;
    this.itemsSubject.next(currentItems.filter(item => item.producto.id !== productoId));
  }

  vaciarCarrito(): void {
    this.itemsSubject.next([]);
  }
}
