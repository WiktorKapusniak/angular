import { Routes } from '@angular/router';
import { playerDataResolver } from '../../resolvers/player-data.resolver';

export const HOME_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./home.component').then((m) => m.HomeComponent),
  },
  {
    path: ':playerId',
    loadComponent: () =>
      import('../player-detail/player-detail.component').then((m) => m.PlayerDetailComponent),
    resolve: { playerData: playerDataResolver },
  },
];
