export interface Especie {
  id: number;
  nombre: string;
  nombreCientifico: string;
  descripcion: string;
  imagen: string;
  tipo: 'Flora' | 'Fauna';
  habitat: string;
  estadoConservacion: string;
}
