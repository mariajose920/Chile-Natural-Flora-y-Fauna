import { Injectable } from '@angular/core';
import { Producto } from '../models/producto.interface';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductosService {
  private productos: Producto[] = [
    {
      "id": 1,
      "nombre": "Tapete Huemul",
      "precio": 24990,
      "imagen": "https://copilot.microsoft.com/th/id/BCO.c952c965-a570-433a-ac4f-82dc2aa7b211.png",
      "descripcion": "Tapete tejido a mano con diseño geométrico inspirado en el Huemul patagónico."
    },
    {
      "id": 2,
      "nombre": "Llavero Alerce",
      "precio": 4990,
      "imagen": "https://http2.mlstatic.com/D_NQ_NP_679259-MLC72900891541_112023-O.webp",
      "descripcion": "Llavero de madera noble de alerce con grabado láser del árbol milenario."
    },
    {
      "id": 3,
      "nombre": "Recordatorio Cóndor",
      "precio": 7900,
      "imagen": "https://copilot.microsoft.com/th/id/BCO.7459e769-d9dc-4918-9857-02472a40cfce.png",
      "descripcion": "Block de notas con portada del Cóndor Andino y frases inspiradoras de la naturaleza."
    },
    {
      "id": 4,
      "nombre": "Billetera Quillay",
      "precio": 18990,
      "imagen": "https://copilot.microsoft.com/th/id/BCO.ab443f26-c3d8-466c-b3d3-b809ac224df7.png",
      "descripcion": "billetera inspirada en el árbol Quillay, símbolo de la flora chilena y de la conexión con la tierra."
    },
    {
      "id": 5,
      "nombre": "Mousepad Gato Andino",
      "precio": 12990,
      "imagen": "https://cdnx.jumpseller.com/carpinterito/image/46562528/MousePad_Gato_Andino_Fauna_Chilena_www.carpinterito.cl.jpg?1710519971",
      "descripcion": "Mousepad ergonómico con ilustración de gato Andino."
    },
    {
      "id": 6,
      "nombre": "Agenda Guiña 2027",
      "precio": 21990,
      "imagen": "https://copilot.microsoft.com/th/id/BCO.881d5d24-8115-4bf9-bf0b-8ca0404464bb.png",
      "descripcion": "Agenda anual espiral con fotos mensuales de la Guiña y calendarios festivos chilenos."
    }
  ];

  constructor() { }

  getProductos(): Observable<Producto[]> {
    return of(this.productos);
  }
}
