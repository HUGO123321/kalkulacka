import { Injectable, signal } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import type { CalculationRecord } from '../models/calculation.model';

const HISTORY_KEY = 'scientific-calculator.history';
const MAX_RECORDS = 100;

@Injectable({ providedIn: 'root' })
export class CalculationHistoryService {
  readonly records = signal<CalculationRecord[]>([]);
  readonly ready = signal(false);

  async initialize(): Promise<void> {
    if (this.ready()) return;
    try {
      const { value } = await Preferences.get({ key: HISTORY_KEY });
      if (value) {
        const parsed: unknown = JSON.parse(value);
        if (Array.isArray(parsed)) this.records.set(parsed as CalculationRecord[]);
      }
    } catch (error) {
      console.error('Historii se nepodařilo načíst:', error);
      this.records.set([]);
    } finally {
      this.ready.set(true);
    }
  }

  async add(record: CalculationRecord): Promise<void> {
    const updated = [record, ...this.records()].slice(0, MAX_RECORDS);
    this.records.set(updated);
    await this.persist(updated);
  }

  async remove(id: string): Promise<void> {
    const updated = this.records().filter((record) => record.id !== id);
    this.records.set(updated);
    await this.persist(updated);
  }

  async clear(): Promise<void> {
    this.records.set([]);
    await Preferences.remove({ key: HISTORY_KEY });
  }

  private async persist(records: CalculationRecord[]): Promise<void> {
    await Preferences.set({ key: HISTORY_KEY, value: JSON.stringify(records) });
  }
}
