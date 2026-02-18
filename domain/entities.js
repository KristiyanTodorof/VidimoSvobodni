'use strict';

class AccessibilitySettings {
  constructor({
    fontSize     = 100,
    highContrast = false,
    dyslexiaFont = false,
    readingGuide = false,
    speechRate   = 1.0,
  } = {}) {
    this.fontSize     = Math.min(200, Math.max(70, fontSize));
    this.highContrast = Boolean(highContrast);
    this.dyslexiaFont = Boolean(dyslexiaFont);
    this.readingGuide = Boolean(readingGuide);
    this.speechRate   = Math.min(2.0, Math.max(0.4, speechRate));
  }

  withFontSize(v)     { return new AccessibilitySettings({ ...this, fontSize: v }); }
  withHighContrast(v) { return new AccessibilitySettings({ ...this, highContrast: v }); }
  withDyslexiaFont(v) { return new AccessibilitySettings({ ...this, dyslexiaFont: v }); }
  withReadingGuide(v) { return new AccessibilitySettings({ ...this, readingGuide: v }); }
  withSpeechRate(v)   { return new AccessibilitySettings({ ...this, speechRate: v }); }
}

class ServiceCard {
  constructor({ id, icon, title, description, linkLabel, linkHref }) {
    if (!id || !title) throw new Error('ServiceCard requires id and title');
    Object.assign(this, { id, icon, title, description, linkLabel, linkHref: linkHref || '#' });
  }
}

class SearchQuery {
  constructor(term) { this.term = String(term || '').trim(); }
  isValid()         { return this.term.length >= 2; }
}

class BrailleText {
  constructor(original, braille) {
    if (typeof original !== 'string') throw new Error('BrailleText: original must be a string');
    if (typeof braille  !== 'string') throw new Error('BrailleText: braille must be a string');
    this.original = original;
    this.braille  = braille;
    Object.freeze(this);
  }

  isEmpty() { return this.braille.trim().length === 0; }
}
