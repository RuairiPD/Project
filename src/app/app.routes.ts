import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
    providers: []   
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'shopping-list',
    loadComponent: () => import('./shopping-list/shopping-list.page').then( m => m.ShoppingListPage)
  },
  {
    path: 'completed',
    loadComponent: () => import('./completed/completed.page').then( m => m.CompletedPage)
  },
  {
    path: 'settings',
    loadComponent: () => import('./settings/settings.page').then( m => m.SettingsPage)
  },
  {
    path: 'todo',
    loadComponent: () => import('./todo/todo.page').then( m => m.TodosPage)
  }
];
