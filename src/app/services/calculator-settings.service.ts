import { Injectable, signal } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import type { AngleMode } from '../models/calculation.model';

const MODE_KEY = 'calculator.angle-mode';
const HAPTICS_KEY = 'calculator.haptics';
const THEME_KEY = 'calculator.theme';

@Injectable({ providedIn: 'root' })
export class CalculatorSettingsService {
  readonly angleMode = signal<AngleMode>('DEG');
  readonly hapticsEnabled = signal(true);
  readonly darkTheme = signal(true);
  readonly ready = signal(false);

  async initialize(): Promise<void> {
    if (this.ready()) return;
    const [mode, haptics, theme] = await Promise.all([
      Preferences.get({ key: MODE_KEY }), Preferences.get({ key: HAPTICS_KEY }), Preferences.get({ key: THEME_KEY }),
    ]);
    if (mode.value === 'DEG' || mode.value === 'RAD') this.angleMode.set(mode.value);
    if (haptics.value !== null) this.hapticsEnabled.set(haptics.value === 'true');
    if (theme.value !== null) this.darkTheme.set(theme.value === 'dark');
    this.applyTheme();
    this.ready.set(true);
  }

  async setAngleMode(mode: AngleMode): Promise<void> {
    this.angleMode.set(mode);
    await Preferences.set({ key: MODE_KEY, value: mode });
  }

  async setHaptics(enabled: boolean): Promise<void> {
    this.hapticsEnabled.set(enabled);
    await Preferences.set({ key: HAPTICS_KEY, value: String(enabled) });
  }

  async setDarkTheme(enabled: boolean): Promise<void> {
    this.darkTheme.set(enabled);
    await Preferences.set({ key: THEME_KEY, value: enabled ? 'dark' : 'light' });
    this.applyTheme();
  }

  private applyTheme(): void {
    document.documentElement.classList.toggle('light-theme', !this.darkTheme());
  }
}
