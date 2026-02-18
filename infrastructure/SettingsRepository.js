'use strict';

class LocalStorageSettingsRepository {
  constructor(key = 'vidimo_a11y') {
    this._key = key;
  }

  save(settings) {
    try { localStorage.setItem(this._key, JSON.stringify(settings)); }
    catch (_) { /* storage quota or private mode */ }
  }

  load() {
    try {
      const raw = localStorage.getItem(this._key);
      if (raw) return new AccessibilitySettings(JSON.parse(raw));
    } catch (_) { /* corrupted data — fall through */ }
    return new AccessibilitySettings();
  }

  clear() {
    try { localStorage.removeItem(this._key); }
    catch (_) {}
  }
}

class InMemorySettingsRepository {
  constructor() { this._data = new AccessibilitySettings(); }
  save(s)  { this._data = s; }
  load()   { return this._data; }
  clear()  { this._data = new AccessibilitySettings(); }
}
