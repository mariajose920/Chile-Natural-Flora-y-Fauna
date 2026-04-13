import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Producto } from '../../models/producto.interface';
import { ProductosService } from '../../services/productos.service';
import { ProductoCardComponent } from '../producto-card/producto-card.component';

@Component({
  selector: 'app-catalogo-productos',
  standalone: true,
  imports: [CommonModule, ProductoCardComponent],
  templateUrl: './catalogo-productos.component.html',
  styleUrl: './catalogo-productos.component.css'
})
export class CatalogoProductosComponent implements OnInit {
  productos: Producto[] = [];

  constructor(private productosService: ProductosService) {}

  ngOnInit(): void {
    this.productosService.getProductos().subscribe(data => {
      this.productos = data;
    });
  }
}
