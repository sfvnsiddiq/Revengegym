import { describe, it, expect, beforeEach } from 'vitest';
import {
  storageService,
  setStorageProvider,
  type IStorageProvider,
} from '../services/storageService';

class LocalStorageProvider implements IStorageProvider {
  private prefix = 'revenge_';
  get<T>(key: string): T | null {
    try {
      const raw = localStorage.getItem(this.prefix + key);
      return raw ? (JSON.parse(raw) as T) : null;
    } catch {
      return null;
    }
  }
  set<T>(key: string, value: T): void {
    localStorage.setItem(this.prefix + key, JSON.stringify(value));
  }
  remove(key: string): void {
    localStorage.removeItem(this.prefix + key);
  }
  clear(): void {
    const keys: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith(this.prefix)) keys.push(key);
    }
    keys.forEach((k) => localStorage.removeItem(k));
  }
}

describe('storageService', () => {
  beforeEach(() => {
    setStorageProvider(new LocalStorageProvider());
    storageService.clear();
  });

  it('stores and retrieves data', () => {
    storageService.set('testKey', { foo: 'bar' });
    expect(storageService.get('testKey')).toEqual({ foo: 'bar' });
  });

  it('returns null for missing keys', () => {
    expect(storageService.get('nonexistent')).toBeNull();
  });

  it('removes data', () => {
    storageService.set('testKey', 'value');
    storageService.remove('testKey');
    expect(storageService.get('testKey')).toBeNull();
  });

  it('clears all revenge-prefixed data', () => {
    storageService.set('key1', 'a');
    storageService.set('key2', 'b');
    storageService.clear();
    expect(storageService.get('key1')).toBeNull();
    expect(storageService.get('key2')).toBeNull();
  });

  it('handles complex objects', () => {
    const data = {
      workouts: [{ id: '1', date: '2025-01-01', totalVolume: 5000 }],
      settings: { bodyWeight: 80 },
    };
    storageService.set('complex', data);
    expect(storageService.get('complex')).toEqual(data);
  });

  it('supports swapping storage provider', () => {
    const memoryStore = new Map<string, string>();
    const mockProvider: IStorageProvider = {
      get: <T>(key: string) => {
        const val = memoryStore.get(key);
        return val ? (JSON.parse(val) as T) : null;
      },
      set: <T>(key: string, value: T) => {
        memoryStore.set(key, JSON.stringify(value));
      },
      remove: (key: string) => memoryStore.delete(key),
      clear: () => memoryStore.clear(),
    };

    setStorageProvider(mockProvider);
    storageService.set('api-test', { migrated: true });
    expect(storageService.get('api-test')).toEqual({ migrated: true });

    setStorageProvider(new LocalStorageProvider());
  });
});
