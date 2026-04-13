import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { EspecieListadoComponent } from './components/especie-listado/especie-listado.component';
import { DetalleEspecieComponent } from './components/detalle-especie/detalle-especie.component';
import { FormularioSolicitudComponent } from './components/formulario-solicitud/formulario-solicitud.component';
import { CatalogoProductosComponent } from './components/catalogo-productos/catalogo-productos.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'especies', component: EspecieListadoComponent },
  { path: 'especie/:tipo/:id', component: DetalleEspecieComponent },
  { path: 'formulario', component: FormularioSolicitudComponent },
  { path: 'catalogo', component: CatalogoProductosComponent },
  { path: '**', redirectTo: '' }
];
