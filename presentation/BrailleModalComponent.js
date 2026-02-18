'use strict';

class BrailleModalComponent {
  constructor({ brailleUseCase, eventBus }) {
    this._useCase     = brailleUseCase;
    this._bus         = eventBus;
    this._brailleSize = 2.0;
    this._lastFocused = null;

    this._inject();       
    this._bindTrigger();   
    this._bindModal();     
    this._bindBus();       
  }

  _inject() {
    $('body').append(`
      <button id="btn-braille-open"
              aria-label="Преведи страницата на Брайл"
              title="Брайл превод">
        ⠿ Брайл
      </button>
    `);

    $('body').append(`
      <div id="braille-overlay" role="dialog"
           aria-modal="true"
           aria-labelledby="braille-modal-title"
           aria-describedby="braille-modal-desc"
           hidden>

        <div id="braille-modal">

          <header id="braille-modal-header">
            <div id="braille-modal-title-row">
              <span id="braille-modal-title">⠿ Брайл превод</span>
              <button id="btn-braille-close" aria-label="Затвори прозореца с Брайл превод">✕</button>
            </div>
            <p id="braille-modal-desc">
              Unicode Брайл символи (Grade 1). Използвайте бутона за копиране, за да ги прехвърлите в Брайлов дисплей.
            </p>

            <div id="braille-modal-controls" role="group" aria-label="Управление на Брайл изгледа">
              <button class="btn-braille-ctrl" id="btn-braille-smaller" aria-label="Намали Брайловия шрифт">А−</button>
              <span id="braille-size-label" aria-live="polite">2.0 rem</span>
              <button class="btn-braille-ctrl" id="btn-braille-larger"  aria-label="Увеличи Брайловия шрифт">А+</button>

              <button class="btn-braille-ctrl" id="btn-braille-copy"   aria-label="Копирай Брайловия текст в клипборда">⎘ Копирай</button>
              <button class="btn-braille-ctrl" id="btn-braille-print"  aria-label="Принтирай Брайловия текст">⎙ Принтирай</button>
            </div>
          </header>

          <div id="braille-output-wrap">
            <pre id="braille-output"
                 aria-label="Брайлов текст"
                 tabindex="0"></pre>
          </div>

        </div>
      </div>
    `);
  }

  _bindTrigger() {
    $('#btn-braille-open').on('click', () => {
      const text = $('main')
        .find('h1,h2,h3,p,li,span:not(.card-icon):not(.sr-only),a')
        .map((_, el) => $(el).text().trim())
        .get()
        .filter(Boolean)
        .join('\n');

      this._useCase.execute(text);
    });
  }

  _bindModal() {
    $('#btn-braille-close').on('click', () => this._close());

    $('#braille-overlay').on('click', e => {
      if ($(e.target).is('#braille-overlay')) this._close();
    });

    $(document).on('keydown.braille', e => {
      if (e.key === 'Escape' && !$('#braille-overlay').attr('hidden')) this._close();
    });

    $('#btn-braille-smaller').on('click', () => {
      this._brailleSize = Math.max(1.0, +(this._brailleSize - 0.25).toFixed(2));
      this._applySize();
    });
    $('#btn-braille-larger').on('click', () => {
      this._brailleSize = Math.min(5.0, +(this._brailleSize + 0.25).toFixed(2));
      this._applySize();
    });

    $('#btn-braille-copy').on('click', () => {
      const text = $('#braille-output').text();
      navigator.clipboard.writeText(text)
        .then(() => this._bus.emit('announce', 'Брайловият текст е копиран в клипборда.'))
        .catch(() => this._bus.emit('announce', 'Копирането не успя. Моля маркирайте ръчно.'));
    });

    $('#btn-braille-print').on('click', () => {
      const w = window.open('', '_blank', 'width=800,height=600');
      const content = $('#braille-output').text();
      w.document.write(`
        <html lang="bg"><head><title>Брайл превод</title>
        <style>
          body { font-family: monospace; font-size: 24pt; line-height: 2;
                 margin: 2cm; white-space: pre-wrap; word-break: break-all; }
        </style></head>
        <body>${content}</body></html>
      `);
      w.document.close();
      w.focus();
      w.print();
    });

    $('#braille-overlay').on('keydown', e => {
      if (e.key !== 'Tab') return;
      const focusable = $('#braille-overlay').find(
        'button:not([disabled]), [tabindex="0"]'
      ).filter(':visible').toArray();
      if (!focusable.length) { e.preventDefault(); return; }
      const first = focusable[0];
      const last  = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    });
  }

  _bindBus() {
    this._bus.on('braille:ready', brailleText => this._open(brailleText));
  }

  _open(brailleText) {
    this._lastFocused = document.activeElement;

    $('#braille-output').text(brailleText.braille);
    this._applySize();

    $('#braille-overlay').removeAttr('hidden').addClass('visible');
    $('body').addClass('modal-open');

    setTimeout(() => $('#btn-braille-close').focus(), 80);
  }

  _close() {
    $('#braille-overlay').attr('hidden', '').removeClass('visible');
    $('body').removeClass('modal-open');
    if (this._lastFocused) this._lastFocused.focus();
    this._bus.emit('announce', 'Прозорецът с Брайл превод е затворен.');
  }

  _applySize() {
    $('#braille-output').css('font-size', this._brailleSize + 'rem');
    $('#braille-size-label').text(this._brailleSize.toFixed(2) + ' rem');
  }
}
