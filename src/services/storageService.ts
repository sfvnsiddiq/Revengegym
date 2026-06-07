/**
 * Abstract storage layer — swap LocalStorageProvider for ApiStorageProvider later.
 */
export interface IStorageProvider {
  get<T>(key: string): T | null;
  set<T>(key: string, value: T): void;
  remove(key: string): void;
  clear(): void;
}

const STORAGE_PREFIX = 'revenge_';

class LocalStorageProvider implements IStorageProvider {
  private prefixKey(key: string): string {
    return `${STORAGE_PREFIX}${key}`;
  }

  get<T>(key: string): T | null {
    try {
      const raw = localStorage.getItem(this.prefixKey(key));
      if (raw === null) return null;
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  }

  set<T>(key: string, value: T): void {
    localStorage.setItem(this.prefixKey(key), JSON.stringify(value));
  }

  remove(key: string): void {
    localStorage.removeItem(this.prefixKey(key));
  }

  clear(): void {
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith(STORAGE_PREFIX)) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach((k) => localStorage.removeItem(k));
  }
}

let provider: IStorageProvider = new LocalStorageProvider();

export function setStorageProvider(newProvider: IStorageProvider): void {
  provider = newProvider;
}

export function getStorageProvider(): IStorageProvider {
  return provider;
}

export const storageService = {
  get<T>(key: string): T | null {
    return provider.get<T>(key);
  },

  set<T>(key: string, value: T): void {
    provider.set(key, value);
  },

  remove(key: string): void {
    provider.remove(key);
  },

  clear(): void {
    provider.clear();
  },
};

export const STORAGE_KEYS = {
  WORKOUT_HISTORY: 'workoutHistory',
  EXERCISE_HISTORY: 'exerciseHistory',
  PERSONAL_RECORDS: 'personalRecords',
  EXERCISES: 'exercises',
  SETTINGS: 'settings',
  BODY_WEIGHT_HISTORY: 'bodyWeightHistory',
} as const;
