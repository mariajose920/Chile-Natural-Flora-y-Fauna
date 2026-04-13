import { Injectable } from '@angular/core';
import { Especie } from '../models/especie.interface';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EspeciesService {
  private especies: Especie[] = [
    {
      id: 1,
      nombre: 'Araucaria',
      nombreCientifico: 'Araucaria araucana',
      descripcion: 'Árbol milenario de los Andes, sagrado para el pueblo Mapuche, conocida comúnmente como pehuén o pino araucano, es una conífera milenaria y majestuosa, nativa de los bosques subantárticos de Chile y Argentina. Es considerada un fósil viviente, ya que su familia ha habitado la Tierra por más de 200 millones de años',
      imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRytik-zaZ71sxy6_5NmYmHxT04suKoUgBggQ&s',
      tipo: 'Flora',
      habitat: 'Cordillera de los Andes y la Costa',
      estadoConservacion: 'Vulnerable'
    },
    {
      id: 2,
      nombre: "Roble",
      nombreCientifico: "Nothofagus obliqua",
      descripcion: "El roble chileno forma bosques puros impresionantes en la precordillera andina. Es una especie clave para la regeneración forestal y proporciona hábitat a numerosas especies nativas. Su madera es utilizada tradicionalmente en construcción.",
      imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5rSCwogiack8SunHDonmBZ7kI4LJuT0iWOg&s",
      tipo: "Flora",
      habitat: "Precordillera desde Coquimbo hasta La Araucanía",
      estadoConservacion: "Preocupación Menor"
    },
    {
      id: 3,
      nombre: 'Copihue',
      nombreCientifico: 'Lapageria rosea',
      descripcion: 'conocida popularmente como copihue, es la flor nacional de Chile y la única especie de su género. Es una planta trepadora perenne apreciada mundialmente por sus flores acampanadas de colores vibrantes y su gran valor cultural y simbólico.',
      imagen: 'https://pikirangi.co.nz/cdn/shop/products/PSX_20221215_003318.jpg?v=1771238496',
      tipo: 'Flora',
      habitat: 'Bosques esclerófilos y templados',
      estadoConservacion: 'Protegida'
    },
    {
      id: 4,
      nombre: 'Quillay',
      nombreCientifico: 'Quillaja saponaria',
      descripcion: 'conocido comúnmente como quillay, es un árbol siempreverde endémico de la zona central de Chile. Es una especie icónica del bosque esclerófilo, adaptada a climas mediterráneos con largos periodos de sequía y suelos pobres.',
      imagen: 'https://www.chileflora.com/Florachilena/ImagesHigh/IMG_0862.jpg',
      tipo: 'Flora',
      habitat: 'Zona central de Chile',
      estadoConservacion: 'Preocupación Menor'
    },
    {
      id: 5,
      nombre: "Lingue",
      nombreCientifico: "Persea lingue",
      descripcion: "Árbol perenne emblemático de los bosques mediterráneos chilenos. Su madera es muy apreciada en ebanistería por su durabilidad y belleza. Produce frutos comestibles y es clave para la biodiversidad de la zona central.",
      imagen: "https://fundacionphilippi.cl/wp-content/uploads/2018/10/023.persea-lingue.jpg",
      tipo: "Flora",
      habitat: "Zona central de Chile (Maule a Biobío)",
      estadoConservacion: "Preocupación Menor"
    },
    {
      id: 6,
      nombre: 'Canelo',
      nombreCientifico: 'Drimys winteri',
      descripcion: 'Árbol sagrado Mapuche que simboliza la paz y la justicia, conocido popularmente como canelo o foye (en mapudungun), es un árbol siempreverde nativo de los bosques templados de Chile y Argentina. Es una de las especies más emblemáticas y antiguas de la flora sudamericana, destacando tanto por su importancia ecológica como por su profundo valor espiritual y medicinal.',
      imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSudwiUXkR30918wUE0OX9i0_xqxjZSB84j9A&s',
      tipo: 'Flora',
      habitat: 'Desde Coquimbo hasta el Cabo de Hornos',
      estadoConservacion: 'Preocupación Menor'
    },
    {
      id: 7,
      nombre: 'Pudú',
      nombreCientifico: 'Pudu puda',
      descripcion: 'El ciervo más pequeño del mundo, muy tímido y veloz, Apenas alcanza los 40 centímetros de altura y pesa alrededor de 10 kilogramos en su etapa adulta.',
      imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6xtUZrTD3qJGUKLnMwiUhDmmyDHTob1iVcA&s',
      tipo: 'Fauna',
      habitat: 'Bosques densos del sur de Chile',
      estadoConservacion: 'Vulnerable'
    },
    {
      id: 8,
      nombre: 'Huemul',
      nombreCientifico: 'Hippocamelus bisulcus',
      descripcion: 'Ciervo emblema de Chile, presente en nuestro escudo nacional.Posee un cuerpo robusto y patas cortas, ideales para terrenos escarpados. Su pelaje es grueso y denso, de un tono pardo o beige que cambia según la estación para camuflarse',
      imagen: 'https://arauco.com/chile/wp-content/uploads/sites/14/2018/07/32-Hippocamelus-bisulcus-Huemul-Simon-Sandoval.jpg',
      tipo: 'Fauna',
      habitat: 'Cordillera de los Andes austral',
      estadoConservacion: 'En Peligro Crítico'
    },
    {
      id: 9,
      nombre: 'Cóndor Andino',
      nombreCientifico: 'Vultur gryphus',
      descripcion: 'El ave voladora más grande del mundo, guardián de los Andes.Su plumaje es mayoritariamente negro, con un característico collar de plumas blancas en la base del cuello.: El macho posee una cresta carnosa',
      imagen: 'https://cdn.download.ams.birds.cornell.edu/api/v2/asset/115347711/1200',
      tipo: 'Fauna',
      habitat: 'Desde Arica hasta el Tierra del Fuego',
      estadoConservacion: 'Vulnerable'
    },
    {
      id: 10,
      nombre: 'Chungungo',
      nombreCientifico: 'Lontra felina',
      descripcion: 'Nutria marina conocida como "gato de mar", habita en costas rocosas.Es considerada la nutria más pequeña del mundo y el mamífero marino más pequeño, con una longitud total que no supera los 90 cm y un peso de entre 3 y 5 kg.',
      imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEX9EwPlPSxh51h5DgfzJm5N5GxGf84kU0mg&s',
      tipo: 'Fauna',
      habitat: 'Litoral rocoso del Pacífico',
      estadoConservacion: 'En Peligro'
    },
    {
      id: 11,
      nombre: 'Guiña',
      nombreCientifico: 'Leopardus guigna',
      descripcion: 'El felino salvaje más pequeño de América. Es un excelente trepador que utiliza los árboles tanto para descansar como para desplazarse, aunque caza principalmente en el suelo.',
      imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROoCaGxC_nSdkc1o0A3fBxixl8Hp1LK4915Q&s',
      tipo: 'Fauna',
      habitat: 'Bosques del centro y sur de Chile',
      estadoConservacion: 'Vulnerable'
    },
    {
      id: 12,
      nombre: 'Flamenco Chileno',
      nombreCientifico: 'Phoenicopterus chilensis',
      descripcion: 'Ave elegante de color rosado que habita en lagunas y salares. A diferencia de otras especies, tiene patas grisáceas con rodillas y pies de color rosado intenso (rojizos) y un pico con la mitad terminal negra.',
      imagen: 'https://cdn.download.ams.birds.cornell.edu/api/v2/asset/116077031/1200',
      tipo: 'Fauna',
      habitat: 'Salar de Atacama y lagunas altoandinas',
      estadoConservacion: 'Casi Amenazada'
    }

  ];

  constructor() { }

  getEspecies(): Observable<Especie[]> {
    return of(this.especies);
  }

  getEspeciePorId(id: number): Observable<Especie | undefined> {
    const especie = this.especies.find(e => e.id === id);
    return of(especie);
  }

  getEspeciesPorTipo(tipo: 'Flora' | 'Fauna'): Observable<Especie[]> {
    return of(this.especies.filter(e => e.tipo === tipo));
  }
}
