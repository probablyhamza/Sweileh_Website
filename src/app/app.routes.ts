import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home-page.component';
import { ArticlesPageComponent } from './pages/articles-page/articles-page.component';
import { AuthGuard, redirectUnauthorizedTo, redirectLoggedInTo } from '@angular/fire/auth-guard';
import { NewsDetailComponent } from './pages/news-detail/news-detail.component';

// Redirect functions
const redirectUnauthorizedToLogin = () => redirectUnauthorizedTo(['/login']);
const redirectLoggedInToAdmin = () => redirectLoggedInTo(['/admin']);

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
  // 🔹 All news page (paginated)
  {
    path: 'news',
    loadComponent: () =>
      import('./components/news-list/news-list.component').then((m) => m.NewsListComponent)
  },
   { path: 'news/:id', loadComponent: () => import('./pages/news-detail/news-detail.component').then(m => m.NewsDetailComponent) },
  // 🔹 Single article page
  { path: 'news/:id', component: NewsDetailComponent },
  {
    path: 'login',
    loadComponent: () =>
      import('./components/login/login.component').then((m) => m.LoginComponent),
    canActivate: [AuthGuard],
    data: { authGuardPipe: redirectLoggedInToAdmin }
  },
  {
    path: 'admin',
    loadComponent: () =>
      import('./pages/admin/admin.component').then((m) => m.AdminComponent),
    canActivate: [AuthGuard],
    data: {
      authGuardPipe: redirectUnauthorizedToLogin
    }
  },
  {
    path: '**',
    redirectTo: ''
  }
];
