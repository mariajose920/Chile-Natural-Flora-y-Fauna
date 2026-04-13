import { Injectable } from '@angular/core';
import { Solicitud } from '../models/solicitud.interface';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SolicitudService {
  private solicitudes: Solicitud[] = [];

  constructor() { }

  enviarSolicitud(solicitud: Solicitud): Observable<boolean> {
    console.log('Solicitud recibida:', solicitud);
    this.solicitudes.push({
      ...solicitud,
      id: this.solicitudes.length + 1,
      fecha: new Date()
    });
    // Simulamos una respuesta exitosa del servidor
    return of(true);
  }

  getSolicitudes(): Observable<Solicitud[]> {
    return of(this.solicitudes);
  }
}
