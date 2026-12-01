import { Component, OnInit, inject } from '@angular/core';
import { IonContent, IonHeader, IonItem, IonLabel, IonList, IonNote, IonSegment, IonSegmentButton, IonTitle, IonToggle, IonToolbar } from '@ionic/angular/standalone';
import { CalculatorSettingsService } from '../../services/calculator-settings.service';
import type { AngleMode } from '../../models/calculation.model';

@Component({
  standalone: true,
  imports: [IonContent, IonHeader, IonItem, IonLabel, IonList, IonNote, IonSegment, IonSegmentButton, IonTitle, IonToggle, IonToolbar],
  templateUrl: './settings.page.html',
  styleUrl: './settings.page.scss',
})
export class SettingsPage implements OnInit {
  readonly settings = inject(CalculatorSettingsService);
  async ngOnInit(): Promise<void> { await this.settings.initialize(); }
  async changeAngle(event: CustomEvent): Promise<void> { await this.settings.setAngleMode(event.detail.value as AngleMode); }
  async changeHaptics(event: CustomEvent): Promise<void> { await this.settings.setHaptics(Boolean(event.detail.checked)); }
  async changeTheme(event: CustomEvent): Promise<void> { await this.settings.setDarkTheme(Boolean(event.detail.checked)); }
}
