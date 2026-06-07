import { describe, it, expect, beforeEach } from 'vitest';
import { settingsService } from '../services/settingsService';
import { storageService } from '../services/storageService';

describe('settingsService', () => {
  beforeEach(() => {
    storageService.clear();
  });

  it('returns default settings', () => {
    const settings = settingsService.get();
    expect(settings.bodyWeight).toBeNull();
    expect(settings.splashShown).toBe(false);
  });

  it('updates settings', () => {
    const updated = settingsService.update({ splashShown: true });
    expect(updated.splashShown).toBe(true);
    expect(settingsService.get().splashShown).toBe(true);
  });

  it('sets body weight and history', () => {
    settingsService.setBodyWeight(80);
    expect(settingsService.get().bodyWeight).toBe(80);
    const history = settingsService.getBodyWeightHistory();
    expect(history.length).toBe(1);
    expect(history[0].weight).toBe(80);
  });

  it('updates body weight for same day', () => {
    settingsService.setBodyWeight(80);
    settingsService.setBodyWeight(82);
    const history = settingsService.getBodyWeightHistory();
    expect(history.length).toBe(1);
    expect(history[0].weight).toBe(82);
  });

  it('marks splash as shown', () => {
    settingsService.markSplashShown();
    expect(settingsService.get().splashShown).toBe(true);
  });
});
