import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home-page.component';
import { ArticlesPageComponent } from './pages/articles-page/articles-page.component';

export const routes: Routes = [
    {
    path: '',
    component: HomePageComponent
  },
  {
    path: 'articles',
    loadComponent: () =>
      import('./pages/articles-page/articles-page.component').then((m) => m.ArticlesPageComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
