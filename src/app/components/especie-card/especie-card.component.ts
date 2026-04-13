import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Especie } from '../../models/especie.interface';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-especie-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './especie-card.component.html',
  styleUrl: './especie-card.component.css'
})
export class EspecieCardComponent {
  @Input() especie!: Especie;
}
