export interface Solicitud {
  id?: number;
  nombreCompleto: string;
  email: string;
  rut: string;
  telefono: string;
  asunto: string;
  mensaje: string;
  fecha?: Date;
}
