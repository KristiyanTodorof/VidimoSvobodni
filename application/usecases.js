'use strict';

class ChangeAccessibilitySettingsUseCase {
  constructor({ settingsRepository, eventBus }) {
    this._repo = settingsRepository;
    this._bus  = eventBus;
  }

  _update(transformFn, messageFn) {
    const updated = transformFn(this._repo.load());
    this._repo.save(updated);
    this._bus.emit('settings:changed', updated);
    this._bus.emit('announce', messageFn(updated));
    return updated;
  }

  increaseFontSize()   { return this._update(s => s.withFontSize(s.fontSize + 10),   s => `Размер: ${s.fontSize}%`); }
  decreaseFontSize()   { return this._update(s => s.withFontSize(s.fontSize - 10),   s => `Размер: ${s.fontSize}%`); }
  toggleHighContrast() { return this._update(s => s.withHighContrast(!s.highContrast), s => s.highContrast ? 'Висок контраст включен' : 'Висок контраст изключен'); }
  toggleDyslexiaFont() { return this._update(s => s.withDyslexiaFont(!s.dyslexiaFont), s => s.dyslexiaFont ? 'Шрифт за дислексия включен' : 'Шрифт за дислексия изключен'); }
  toggleReadingGuide() { return this._update(s => s.withReadingGuide(!s.readingGuide), s => s.readingGuide ? 'Четящ ред включен' : 'Четящ ред изключен'); }
  toggleSlowSpeech()   { return this._update(s => s.withSpeechRate(s.speechRate === 1.0 ? 0.6 : 1.0), s => s.speechRate < 1.0 ? 'Бавен темп включен' : 'Нормален темп'); }
}

class SpeechUseCase {
  constructor({ speechService, settingsRepository, eventBus }) {
    this._speech = speechService;
    this._repo   = settingsRepository;
    this._bus    = eventBus;
  }

  _speak(text, announcement) {
    const { speechRate } = this._repo.load();
    this._speech.speak(text, speechRate, () => this._bus.emit('speech:stopped'));
    this._bus.emit('speech:started');
    this._bus.emit('announce', announcement);
  }

  readText(text) { this._speak(text, 'Четенето стартира'); }
  readPage(text) { this._speak(text, 'Четене на страницата стартира'); }
  stop()         { this._speech.stop(); this._bus.emit('speech:stopped'); this._bus.emit('announce', 'Четенето е спряно'); }
}

class SearchUseCase {
  constructor({ searchRepository, eventBus }) {
    this._search = searchRepository;
    this._bus    = eventBus;
  }

  execute(term) {
    const query = new SearchQuery(term);
    if (!query.isValid()) {
      this._bus.emit('announce', 'Въведете поне 2 символа.');
      return [];
    }
    const results = this._search.find(query.term);
    this._bus.emit('announce', `Намерени: ${results.length} резултата за „${query.term}"`);
    this._bus.emit('search:results', results);
    return results;
  }
}

class GetClockUseCase {
  constructor({ clockService }) { this._clock = clockService; }
  execute() { return this._clock.now(); }
}

class GetServicesUseCase {
  constructor({ servicesRepository }) { this._repo = servicesRepository; }
  execute() { return this._repo.getAll(); }
}

class TranslateToBrailleUseCase {
  constructor({ brailleTranslatorService, eventBus }) {
    this._translator = brailleTranslatorService;
    this._bus        = eventBus;
  }

  execute(text) {
    if (!text || !text.trim()) {
      this._bus.emit('announce', 'Няма текст за превод.');
      return null;
    }

    const brailleText = this._translator.translate(text);
    this._bus.emit('braille:ready', brailleText);
    this._bus.emit('announce', 'Текстът е преведен на Брайл.');
    return brailleText;
  }
}
