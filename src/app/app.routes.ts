import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadChildren: () => import('./movie/routes').then((m) => m.default),
    },
];
