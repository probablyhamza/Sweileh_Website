import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home-page.component';
import { ArticlesPageComponent } from './pages/articles-page/articles-page.component';
// Ensure these imports are correct:
import { AuthGuard, redirectUnauthorizedTo, redirectLoggedInTo } from '@angular/fire/auth-guard'; // <--- Make sure these are imported!

// 1. Define your redirect functions here (if not already done)
// These functions are what AuthGuardPipe uses to know where to go.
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
  {
    path: 'login',
    loadComponent: () =>
      import('./components/login/login.component').then((m) => m.LoginComponent),
    // 2. Add a guard to your login page to redirect already-logged-in users
    // Use AuthGuard (class) here:
    canActivate: [AuthGuard], // <--- CORRECTED: Use the AuthGuard class
    data: { authGuardPipe: redirectLoggedInToAdmin } // If user is logged in, send them to admin
  },
  {
    path: 'admin',
    loadComponent: () =>
      import('./pages/admin/admin.component').then((m) => m.AdminComponent),
    // 3. Use the AuthGuard (class) and specify the pipe
    // Use AuthGuard (class) here:
    canActivate: [AuthGuard], // <--- CORRECTED: Use the AuthGuard class
    data: {
      authGuardPipe: redirectUnauthorizedToLogin // <--- This now tells it where to go!
    }
  },
  // 4. Always place the wildcard route LAST
  {
    path: '**',
    redirectTo: ''
  },
];
