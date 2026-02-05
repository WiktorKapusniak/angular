import { Routes } from '@angular/router';

export const PROFILE_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('../../components/user-form/user-form.component').then((m) => m.UserFormComponent),
    data: { mode: 'edit' },
  },
];
