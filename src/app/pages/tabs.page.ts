import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
@Component({ standalone: true, imports: [RouterLink, RouterLinkActive, RouterOutlet], template: `<main><nav><a routerLink="/tabs/calculator" routerLinkActive="active">Kalkulačka</a><a routerLink="/tabs/history" routerLinkActive="active">Historie</a><a routerLink="/tabs/settings" routerLinkActive="active">Nastavení</a></nav><router-outlet /></main>`, styles: [`main{font-family:Arial,sans-serif;max-width:760px;margin:auto;padding:16px}nav{display:flex;gap:12px;padding:12px 0;border-bottom:1px solid #ccc}a{color:#2563eb;text-decoration:none}.active{font-weight:bold}`] })
export class TabsPage {}
