'use strict';

class ReaderComponent {
  constructor({ speechUseCase, eventBus }) {
    const $play = $('#btn-read-text');
    const $stop = $('#btn-stop-text');

    $play.on('click', () => speechUseCase.readText($('#reader-text').text()));
    $stop.on('click', () => speechUseCase.stop());

    eventBus.on('speech:started', () => { $play.prop('disabled', true);  $stop.prop('disabled', false); });
    eventBus.on('speech:stopped', () => { $play.prop('disabled', false); $stop.prop('disabled', true);  });
  }
}

class ReadingGuidePresenter {
  constructor({ eventBus, readingGuideService }) {
    eventBus.on('settings:changed', s =>
      s.readingGuide
        ? readingGuideService.activate()
        : readingGuideService.deactivate()
    );
  }
}

class KeyboardShortcutsComponent {
  constructor({ eventBus }) {
    $(document).on('keydown', e => {
      if (e.altKey && e.key === '1') {
        $('#btn-font-up').focus();
        eventBus.emit('announce', 'Лента с инструменти за достъпност');
      }
    });
  }
}
