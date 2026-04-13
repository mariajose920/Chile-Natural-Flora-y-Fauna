# Chile Natural: Flora & Fauna

Este proyecto es una aplicación web interactiva desarrollada con Angular que ofrece un catálogo detallado de la flora y fauna de Chile, junto con una tienda de productos relacionados.

## Características

- 🌿 **Catálogo de Especies**: Explora la diversidad biológica de Chile con descripciones detalladas e imágenes.
- 🛒 **Tienda Integrada**: Navega por un catálogo de productos inspirados en la naturaleza chilena.
- 🛍️ **Carrito de Compras**: Gestiona tus productos seleccionados de forma sencilla con una barra lateral interactiva.
- 📝 **Formulario de Solicitudes**: Sistema para realizar pedidos o consultas específicas.

## Componentes Principales

La aplicación está organizada en varios componentes modulares:

- `home`: Página de inicio con una visión general del proyecto.
- `navbar`: Barra de navegación global.
- `especie-listado` & `especie-card`: Visualización de la lista de especies disponibles.
- `detalle-especie`: Vista detallada con información específica de cada especie.
- `catalogo-productos` & `producto-card`: Interfaz de la tienda y visualización de productos.
- `cart-sidebar`: Panel lateral para gestionar el carrito de compras.
- `formulario-solicitud`: Interfaz para el envío de formularios.

## Tecnologías Utilizadas

- **Angular 19**: Framework principal.
- **TypeScript**: Lenguaje de programación.
- **CSS3**: Diseño y estilos (incluyendo efectos de Glassmorphism).

## Cómo Ejecutar el Proyecto

### Requisitos Previos

- Tener instalado [Node.js](https://nodejs.org/).
- Tener instalado el [Angular CLI](https://angular.dev/tools/cli) de forma global (`npm install -g @angular/cli`).

### Instalación

1. Clona el repositorio u obtén una copia de los archivos.
2. Abre una terminal en la carpeta raíz del proyecto.
3. Instala las dependencias necesarias:

   ```bash
   npm install
   ```

### Ejecutar Localmente

Para iniciar el servidor de desarrollo, ejecuta:

```bash
ng serve
```

Una vez que el servidor esté corriendo, abre tu navegador en `http://localhost:4200/`. La aplicación se recargará automáticamente cada vez que realices cambios en los archivos fuente.

### Construcción (Build)

Para compilar el proyecto para producción, ejecuta:

```bash
ng build
```

Los archivos generados se guardarán en el directorio `dist/`.

---

Generado por Chile Natural Team.
