import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SolicitudService } from '../../services/solicitud.service';

@Component({
  selector: 'app-formulario-solicitud',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './formulario-solicitud.component.html',
  styleUrl: './formulario-solicitud.component.css'
})
export class FormularioSolicitudComponent implements OnInit {
  solicitudForm!: FormGroup;
  enviado = false;
  mensajeExito = '';

  constructor(
    private fb: FormBuilder,
    private solicitudService: SolicitudService
  ) {}

  ngOnInit(): void {
    this.solicitudForm = this.fb.group({
      nombreCompleto: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      rut: ['', [Validators.required, Validators.pattern(/^\d{1,2}\.\d{3}\.\d{3}-[\dkK]{1}$/)]],
      telefono: ['', [Validators.required, Validators.pattern(/^\+?56\s?9\s?\d{8}$/)]],
      asunto: ['', Validators.required],
      mensaje: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  onSubmit(): void {
    if (this.solicitudForm.valid) {
      this.solicitudService.enviarSolicitud(this.solicitudForm.value).subscribe(success => {
        if (success) {
          this.enviado = true;
          this.mensajeExito = '¡Gracias! Tu solicitud ha sido enviada correctamente. Nos contactaremos contigo pronto.';
          this.solicitudForm.reset();
        }
      });
    } else {
      Object.keys(this.solicitudForm.controls).forEach(key => {
        const control = this.solicitudForm.get(key);
        control?.markAsTouched();
      });
    }
  }
}
