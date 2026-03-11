import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'star-wars', pathMatch: 'full' },

  {
    path: 'google',
    loadChildren: () => import('./google/routes'),
  },
];
