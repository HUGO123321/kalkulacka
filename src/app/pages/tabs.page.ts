import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IonIcon, IonLabel, IonRouterOutlet, IonTabBar, IonTabButton, IonTabs } from '@ionic/angular/standalone';

@Component({
  standalone: true,
  imports: [IonTabs, IonRouterOutlet, IonTabBar, IonTabButton, IonIcon, IonLabel, RouterLink, RouterLinkActive],
  template: `
    <ion-tabs>
      <ion-router-outlet />
      <ion-tab-bar slot="bottom">
        <ion-tab-button tab="calculator" [routerLink]="['/tabs/calculator']" routerLinkActive="tab-selected">
          <ion-icon name="calculator-outline" /><ion-label>Kalkulačka</ion-label>
        </ion-tab-button>
        <ion-tab-button tab="history" [routerLink]="['/tabs/history']" routerLinkActive="tab-selected">
          <ion-icon name="time-outline" /><ion-label>Historie</ion-label>
        </ion-tab-button>
        <ion-tab-button tab="settings" [routerLink]="['/tabs/settings']" routerLinkActive="tab-selected">
          <ion-icon name="settings-outline" /><ion-label>Nastavení</ion-label>
        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
  `,
})
export class TabsPage {}
