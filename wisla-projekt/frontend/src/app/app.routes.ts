import { Routes } from '@angular/router';
import { canActivateHomeGuard as authGuard } from './guards/can-activate-home.guard';
import { LayoutComponent } from './components/layout/layout.component';
import { HomeComponent } from './pages/home/home.component';
import { EmptyLayoutComponent } from './components/empty-layout/empty-layout.component';
// import { ProfileComponent } from './pages/profile/profile.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { playerDataResolver } from './resolvers/player-data.resolver';
import { PlayerDetailComponent } from './pages/player-detail/player-detail.component';
export const routes: Routes = [
  {
    path: '',
    redirectTo: '/auth/login',
    pathMatch: 'full',
  },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: 'home', component: HomeComponent },
      {
        path: 'home/:playerId',
        component: PlayerDetailComponent,
        resolve: { playerData: playerDataResolver },
      },
      // { path: 'profile', component: ProfileComponent },
    ],
  },
  {
    path: 'auth',
    component: EmptyLayoutComponent,
    children: [
      { path: 'login', component: LoginComponent },
      { path: 'register', component: RegisterComponent },
    ],
  },
  {
    path: 'not-found',
    loadComponent: () => import('./pages/not-found/not-found.component').then((m) => m.NotFoundComponent),
  },
  {
    path: '**',
    redirectTo: '/not-found',
  },
];
