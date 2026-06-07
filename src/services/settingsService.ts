import type { AppSettings, BodyWeightEntry } from '../types';
import { getTodayDateString } from '../utils/dates';
import { STORAGE_KEYS, storageService } from './storageService';

const DEFAULT_SETTINGS: AppSettings = {
  bodyWeight: null,
  splashShown: false,
  lastQuoteDate: '',
  lastQuoteIndex: -1,
};

export const settingsService = {
  get(): AppSettings {
    return storageService.get<AppSettings>(STORAGE_KEYS.SETTINGS) ?? { ...DEFAULT_SETTINGS };
  },

  update(updates: Partial<AppSettings>): AppSettings {
    const current = this.get();
    const updated = { ...current, ...updates };
    storageService.set(STORAGE_KEYS.SETTINGS, updated);
    return updated;
  },

  setBodyWeight(weight: number): void {
    this.update({ bodyWeight: weight });
    const history = this.getBodyWeightHistory();
    const today = getTodayDateString();
    const existing = history.findIndex((e) => e.date.startsWith(today));
    const entry: BodyWeightEntry = { date: new Date().toISOString(), weight };

    if (existing >= 0) {
      history[existing] = entry;
    } else {
      history.push(entry);
    }
    storageService.set(STORAGE_KEYS.BODY_WEIGHT_HISTORY, history);
  },

  getBodyWeightHistory(): BodyWeightEntry[] {
    return storageService.get<BodyWeightEntry[]>(STORAGE_KEYS.BODY_WEIGHT_HISTORY) ?? [];
  },

  markSplashShown(): void {
    this.update({ splashShown: true });
  },
};
