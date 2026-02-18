'use strict';

class ToolbarComponent {
  constructor({ settingsUseCase, speechUseCase, settingsRepository, eventBus }) {
    this._uc     = settingsUseCase;
    this._speech = speechUseCase;
    this._repo   = settingsRepository;

    this._bindButtons();
    eventBus.on('settings:changed', s => this._syncDOM(s));

    this._syncDOM(this._repo.load());
  }

  _bindButtons() {
    $('#btn-font-up')      .on('click', () => this._uc.increaseFontSize());
    $('#btn-font-down')    .on('click', () => this._uc.decreaseFontSize());
    $('#btn-contrast')     .on('click', () => this._uc.toggleHighContrast());
    $('#btn-dyslexia')     .on('click', () => this._uc.toggleDyslexiaFont());
    $('#btn-reading-guide').on('click', () => this._uc.toggleReadingGuide());
    $('#btn-slow-read')    .on('click', () => this._uc.toggleSlowSpeech());

    $('#btn-tts').on('click', () => {
      const text = $('main').text().replace(/\s+/g, ' ').trim();
      this._speech.readPage(text);
    });
  }

  _syncDOM(s) {
    $('html').css('font-size', (s.fontSize / 100) * 1.2 + 'rem');
    $('#font-size-display').text(s.fontSize + '%');

    $('body').toggleClass('high-contrast', s.highContrast);
    $('#btn-contrast').attr('aria-pressed', s.highContrast).toggleClass('active', s.highContrast);

    $('body').toggleClass('dyslexia-mode', s.dyslexiaFont);
    $('#btn-dyslexia').attr('aria-pressed', s.dyslexiaFont).toggleClass('active', s.dyslexiaFont);

    $('#btn-reading-guide').attr('aria-pressed', s.readingGuide).toggleClass('active', s.readingGuide);

    const slow = s.speechRate < 1.0;
    $('#btn-slow-read').attr('aria-pressed', slow).toggleClass('active', slow);
  }
}
