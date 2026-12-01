import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'tabs',
    loadComponent: () => import('./pages/tabs.page').then((m) => m.TabsPage),
    children: [
      { path: 'calculator', loadComponent: () => import('./pages/calculator/calculator.page').then((m) => m.CalculatorPage) },
      { path: 'history', loadComponent: () => import('./pages/history/history.page').then((m) => m.HistoryPage) },
      { path: 'settings', loadComponent: () => import('./pages/settings/settings.page').then((m) => m.SettingsPage) },
      { path: '', redirectTo: '/tabs/calculator', pathMatch: 'full' },
    ],
  },
  { path: '', redirectTo: '/tabs/calculator', pathMatch: 'full' },
  { path: '**', redirectTo: '/tabs/calculator' },
];
