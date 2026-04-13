import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Especie } from '../../models/especie.interface';
import { EspeciesService } from '../../services/especies.service';

@Component({
  selector: 'app-detalle-especie',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './detalle-especie.component.html',
  styleUrl: './detalle-especie.component.css'
})
export class DetalleEspecieComponent implements OnInit {
  especie?: Especie;

  constructor(
    private route: ActivatedRoute,
    private especiesService: EspeciesService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.especiesService.getEspeciePorId(id).subscribe(data => {
        this.especie = data;
      });
    }
  }
}
