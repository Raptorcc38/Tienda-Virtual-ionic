import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'categorias',
    loadComponent: () => import('./pages/categorias/categorias.page').then((m) => m.CategoriasPage),
  },
  {
    path: 'productos/:categoria',
    loadComponent: () => import('./pages/productos/productos.page').then((m) => m.ProductosPage),
  },
  {
    path: 'detalle-producto/:id',
    loadComponent: () => import('./pages/detalle-producto/detalle-producto.page').then((m) => m.DetalleProductoPage),
  },
  {
    path: '',
    redirectTo: 'categorias',
    pathMatch: 'full',
  },
];
