import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Especie } from '../../models/especie.interface';
import { EspeciesService } from '../../services/especies.service';
import { EspecieCardComponent } from '../especie-card/especie-card.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-especie-listado',
  standalone: true,
  imports: [CommonModule, EspecieCardComponent, FormsModule],
  templateUrl: './especie-listado.component.html',
  styleUrl: './especie-listado.component.css'
})
export class EspecieListadoComponent implements OnInit {
  especies: Especie[] = [];
  especiesFiltradas: Especie[] = [];
  filtroTipo: string = 'Todas';
  orden: string = 'nombre';

  constructor(private especiesService: EspeciesService) {}

  ngOnInit(): void {
    this.especiesService.getEspecies().subscribe(data => {
      this.especies = data;
      this.aplicarFiltros();
    });
  }

  aplicarFiltros(): void {
    let resultado = [...this.especies];

    if (this.filtroTipo !== 'Todas') {
      resultado = resultado.filter(e => e.tipo === this.filtroTipo);
    }

    if (this.orden === 'nombre') {
      resultado.sort((a, b) => a.nombre.localeCompare(b.nombre));
    } else if (this.orden === 'categoria') {
      resultado.sort((a, b) => a.tipo.localeCompare(b.tipo));
    }

    this.especiesFiltradas = resultado;
  }
}
