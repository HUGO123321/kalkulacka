import { Component } from '@angular/core';
import { IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel } from '@ionic/angular';

@Component({
  standalone: true,
  selector: 'app-tabs',
  imports: [IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel],
  template: `
    <ion-tabs>
      <ion-tab-bar slot="bottom">
        <ion-tab-button tab="calculator" href="/tabs/calculator">
          <ion-icon name="calculator-outline"></ion-icon>
          <ion-label>Kalkulačka</ion-label>
        </ion-tab-button>
        <ion-tab-button tab="history" href="/tabs/history">
          <ion-icon name="time-outline"></ion-icon>
          <ion-label>Historie</ion-label>
        </ion-tab-button>
        <ion-tab-button tab="settings" href="/tabs/settings">
          <ion-icon name="settings-outline"></ion-icon>
          <ion-label>Nastavení</ion-label>
        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }

    ion-tabs {
      display: block;
      width: 100%;
      height: 100%;
    }
  `],
})
export class TabsPage {}
