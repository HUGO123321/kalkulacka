import { Component, OnInit, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { AlertController, IonButton, IonContent, IonHeader, IonItem, IonLabel, IonList, IonNote, IonTitle, IonToolbar } from '@ionic/angular';
import { CalculationHistoryService } from '../../services/calculation-history.service';

/** Obrazovka zobrazující uložené výpočty a umožňující jejich mazání. */
@Component({
  standalone: true,
  imports: [DatePipe, IonButton, IonContent, IonHeader, IonItem, IonLabel, IonList, IonNote, IonTitle, IonToolbar],
  templateUrl: './history.page.html',
  styleUrl: './history.page.scss',
})
export class HistoryPage implements OnInit {
  // Historie je sdílená služba používaná také kalkulačkou.
  readonly history = inject(CalculationHistoryService);
  private readonly alertController = inject(AlertController);

  /** Zajistí načtení historie i při přímém otevření této záložky. */
  async ngOnInit(): Promise<void> { await this.history.initialize(); }

  /** Zobrazí potvrzovací dialog, aby uživatel historii nesmazal omylem. */
  async confirmClear(): Promise<void> {
    const alert = await this.alertController.create({
      header: 'Smazat historii?',
      message: 'Tuto akci nelze vrátit zpět.',
      buttons: [
        { text: 'Zrušit', role: 'cancel' },
        { text: 'Smazat', role: 'destructive', handler: () => { void this.history.clear(); } },
      ],
    });
    await alert.present();
  }
}
